package cn.cloudcourier.ielts;

import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.util.Base64;

import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.ByteArrayOutputStream;
import java.io.Closeable;
import java.io.DataInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.TimeUnit;

import javax.net.ssl.HttpsURLConnection;
import javax.net.ssl.SSLHandshakeException;
import javax.net.ssl.SSLSession;
import javax.net.ssl.SSLSocket;
import javax.net.ssl.SSLSocketFactory;

/**
 * Native HTTPS/HTTP REST + RFC-6455 WSS/WS Online Client for Cloud Courier 7.0.
 * Strictly gated by user Privacy Policy consent (zero network traffic prior to consent).
 * WebView remains locked down to bundled local assets via AssetClient.
 */
final class CloudClient implements Closeable {
    interface HttpCallback { void done(int reqId, int status, String json); }
    interface WsCallback { void event(int generation, String eventJson); }

    private static final String WS_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
    private static final int MAX_FRAME = 65536;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private final HttpCallback httpCb;
    private final WsCallback wsCb;
    private volatile boolean consented = false;
    private volatile boolean destroyed = false;
    private volatile int wsGen = 0;
    private volatile WsSession wsSession = null;

    CloudClient(HttpCallback httpCb, WsCallback wsCb) {
        this.httpCb = httpCb;
        this.wsCb = wsCb;
    }

    void setConsent(boolean ok) { this.consented = ok; if (!ok) wsClose(); }
    boolean hasConsent() { return consented; }
    boolean wsCurrent(int token) { return wsGen == token; }

    private static String q(String s) {
        return JSONObject.quote(s == null ? "" : s).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029");
    }

    void httpRequest(final int reqId, final String method, final String urlStr, final String bearer, final String body) {
        if (destroyed || !consented) {
            postHttp(reqId, 0, "{\"ok\":false,\"error\":\"请先阅读并同意隐私政策后再使用联网功能\"}");
            return;
        }
        Thread t = new Thread(() -> {
            HttpURLConnection conn = null;
            try {
                if (urlStr == null || !(urlStr.startsWith("https://") || urlStr.startsWith("http://"))) {
                    postHttp(reqId, 0, "{\"ok\":false,\"error\":\"云服地址格式无效\"}");
                    return;
                }
                URL url = new URL(urlStr);
                conn = (HttpURLConnection) url.openConnection();
                conn.setConnectTimeout(15000);
                conn.setReadTimeout(45000);
                conn.setUseCaches(false);
                String m = (method == null || method.isEmpty()) ? "GET" : method.toUpperCase();
                conn.setRequestMethod(m);
                conn.setRequestProperty("Accept", "application/json");
                if (bearer != null && !bearer.isEmpty()) {
                    conn.setRequestProperty("Authorization", "Bearer " + bearer);
                }
                if ("POST".equals(m) && body != null) {
                    byte[] payload = body.getBytes(StandardCharsets.UTF_8);
                    conn.setDoOutput(true);
                    conn.setFixedLengthStreamingMode(payload.length);
                    conn.setRequestProperty("Content-Type", "application/json; charset=utf-8");
                    try (OutputStream os = conn.getOutputStream()) {
                        os.write(payload);
                        os.flush();
                    }
                }
                int code = conn.getResponseCode();
                InputStream is = (code >= 200 && code < 400) ? conn.getInputStream() : conn.getErrorStream();
                String respText = readBounded(is, 524288);
                if (respText.isEmpty()) respText = "{\"ok\":false,\"error\":\"云服返回空响应 (" + code + ")\"}";
                postHttp(reqId, code, respText);
            } catch (Exception ex) {
                postHttp(reqId, 0, "{\"ok\":false,\"offline\":true,\"error\":\"暂未连接在线云服，请检查网络或云服网关地址\"}");
            } finally {
                if (conn != null) conn.disconnect();
            }
        }, "cloud-http-" + reqId);
        t.setDaemon(true);
        t.start();
    }

    private void postHttp(final int reqId, final int status, final String json) {
        if (destroyed) return;
        ui.post(() -> { if (!destroyed) httpCb.done(reqId, status, json); });
    }

    private static String readBounded(InputStream is, int maxBytes) throws IOException {
        if (is == null) return "";
        try (InputStream in = new BufferedInputStream(is)) {
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            byte[] buf = new byte[4096];
            int n, total = 0;
            while ((n = in.read(buf)) != -1) {
                total += n;
                if (total > maxBytes) throw new IOException("Response too large");
                bos.write(buf, 0, n);
            }
            return new String(bos.toByteArray(), StandardCharsets.UTF_8);
        }
    }

    synchronized void wsConnect(String wsUrl) {
        if (destroyed || !consented) return;
        wsClose();
        final int token = ++wsGen;
        final WsSession sess = new WsSession(token, wsUrl);
        wsSession = sess;
        Thread t = new Thread(sess::run, "cloud-ws-" + token);
        t.setDaemon(true);
        t.start();
    }

    void wsSend(String json) {
        WsSession s = wsSession;
        if (s != null) s.send(json);
    }

    synchronized void wsClose() {
        ++wsGen;
        if (wsSession != null) {
            wsSession.stop();
            wsSession = null;
        }
    }

    @Override public synchronized void close() {
        destroyed = true;
        wsClose();
        ui.removeCallbacksAndMessages(null);
    }

    private final class WsSession {
        final int token;
        final String urlStr;
        final ArrayBlockingQueue<byte[]> queue = new ArrayBlockingQueue<>(128);
        final SecureRandom rng = new SecureRandom();
        volatile boolean stopped = false;
        volatile Socket socket = null;
        volatile Thread writerThread = null;

        WsSession(int token, String urlStr) {
            this.token = token;
            this.urlStr = urlStr;
        }

        void emit(String type, String extraJsonFields) {
            if (stopped || destroyed || !wsCurrent(token)) return;
            final String ev = "{\"type\":" + q(type) + extraJsonFields + "}";
            ui.post(() -> { if (!destroyed && wsCurrent(token)) wsCb.event(token, ev); });
        }

        void send(String text) {
            if (stopped || text == null || text.isEmpty()) return;
            byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
            if (bytes.length > MAX_FRAME) return;
            queue.offer(bytes);
        }

        synchronized void stop() {
            if (stopped) return;
            stopped = true;
            queue.clear();
            if (writerThread != null) writerThread.interrupt();
            if (socket != null) {
                try { socket.close(); } catch (IOException ignored) {}
                socket = null;
            }
        }

        void run() {
            try {
                Uri uri = Uri.parse(urlStr);
                String scheme = uri.getScheme();
                boolean tls = "wss".equalsIgnoreCase(scheme);
                if (!tls && !"ws".equalsIgnoreCase(scheme)) {
                    emit("error", ",\"reason\":\"无效的在线联机地址\"");
                    stop();
                    return;
                }
                String host = uri.getHost();
                int port = uri.getPort();
                if (port <= 0) port = tls ? 443 : 80;
                String path = uri.getEncodedPath();
                if (path == null || path.isEmpty()) path = "/ws";
                if (uri.getEncodedQuery() != null && !uri.getEncodedQuery().isEmpty()) {
                    path += "?" + uri.getEncodedQuery();
                }

                Socket raw = new Socket();
                raw.connect(new InetSocketAddress(host, port), 15000);
                raw.setTcpNoDelay(true);
                raw.setSoTimeout(75000);
                if (tls) {
                    SSLSocketFactory sf = (SSLSocketFactory) SSLSocketFactory.getDefault();
                    SSLSocket ssl = (SSLSocket) sf.createSocket(raw, host, port, true);
                    ssl.startHandshake();
                    SSLSession session = ssl.getSession();
                    if (!HttpsURLConnection.getDefaultHostnameVerifier().verify(host, session)) {
                        ssl.close();
                        throw new SSLHandshakeException("Hostname verification failed");
                    }
                    socket = ssl;
                } else {
                    socket = raw;
                }
                if (stopped) { stop(); return; }

                byte[] keyBytes = new byte[16];
                rng.nextBytes(keyBytes);
                String secKey = Base64.encodeToString(keyBytes, Base64.NO_WRAP);
                String expectedAccept = Base64.encodeToString(
                    MessageDigest.getInstance("SHA-1").digest((secKey + WS_GUID).getBytes(StandardCharsets.US_ASCII)),
                    Base64.NO_WRAP
                );

                OutputStream out = new BufferedOutputStream(socket.getOutputStream());
                DataInputStream in = new DataInputStream(new BufferedInputStream(socket.getInputStream()));

                String hostHdr = ((tls && port == 443) || (!tls && port == 80)) ? host : (host + ":" + port);
                String req = "GET " + path + " HTTP/1.1\r\n" +
                    "Host: " + hostHdr + "\r\n" +
                    "Upgrade: websocket\r\n" +
                    "Connection: Upgrade\r\n" +
                    "Sec-WebSocket-Key: " + secKey + "\r\n" +
                    "Sec-WebSocket-Version: 13\r\n\r\n";
                out.write(req.getBytes(StandardCharsets.US_ASCII));
                out.flush();

                String statusLine = readHeaderLine(in);
                if (statusLine == null || !statusLine.contains(" 101 ")) {
                    emit("error", ",\"reason\":\"在线房间鉴权失败，请重新登录云服\"");
                    stop();
                    return;
                }
                String acceptHdr = null;
                String line;
                while ((line = readHeaderLine(in)) != null && !line.isEmpty()) {
                    int idx = line.indexOf(':');
                    if (idx > 0 && "sec-websocket-accept".equalsIgnoreCase(line.substring(0, idx).trim())) {
                        acceptHdr = line.substring(idx + 1).trim();
                    }
                }
                if (!expectedAccept.equals(acceptHdr)) {
                    emit("error", ",\"reason\":\"WebSocket 握手校验异常\"");
                    stop();
                    return;
                }

                emit("open", "");
                writerThread = new Thread(() -> writeLoop(out), "cloud-ws-write-" + token);
                writerThread.setDaemon(true);
                writerThread.start();

                while (!stopped) {
                    int b1 = in.readUnsignedByte();
                    int b2 = in.readUnsignedByte();
                    int opcode = b1 & 0x0F;
                    boolean masked = (b2 & 0x80) != 0;
                    long len = b2 & 0x7F;
                    if (len == 126) len = in.readUnsignedShort();
                    else if (len == 127) len = in.readLong();
                    if (len < 0 || len > MAX_FRAME) throw new IOException("Frame overflow");
                    byte[] mask = new byte[4];
                    if (masked) in.readFully(mask);
                    byte[] payload = new byte[(int) len];
                    in.readFully(payload);
                    if (masked) {
                        for (int i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
                    }
                    if (opcode == 0x8) { // Close
                        emit("close", ",\"reason\":\"在线连接已断开\"");
                        stop();
                        return;
                    } else if (opcode == 0x9) { // Ping -> queue Pong
                        sendFrame(out, 0xA, payload);
                    } else if (opcode == 0x1) { // Text
                        String msg = new String(payload, StandardCharsets.UTF_8);
                        emit("message", ",\"data\":" + q(msg));
                    }
                }
            } catch (Exception ex) {
                if (!stopped) emit("close", ",\"reason\":\"在线连接已断开或服务器不可达\"");
            } finally {
                stop();
            }
        }

        private String readHeaderLine(InputStream in) throws IOException {
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            int prev = -1, cur;
            while ((cur = in.read()) != -1) {
                if (prev == '\r' && cur == '\n') {
                    byte[] arr = bos.toByteArray();
                    return new String(arr, 0, Math.max(0, arr.length - 1), StandardCharsets.ISO_8859_1);
                }
                bos.write(cur);
                if (bos.size() > 8192) throw new IOException("Header too long");
                prev = cur;
            }
            return null;
        }

        private synchronized void sendFrame(OutputStream out, int opcode, byte[] payload) throws IOException {
            byte[] mask = new byte[4];
            rng.nextBytes(mask);
            int len = payload.length;
            out.write(0x80 | (opcode & 0x0F));
            if (len < 126) {
                out.write(0x80 | len);
            } else {
                out.write(0x80 | 126);
                out.write((len >>> 8) & 0xFF);
                out.write(len & 0xFF);
            }
            out.write(mask);
            for (int i = 0; i < len; i++) {
                out.write(payload[i] ^ mask[i & 3]);
            }
            out.flush();
        }

        private void writeLoop(OutputStream out) {
            try {
                while (!stopped) {
                    byte[] body = queue.poll(18, TimeUnit.SECONDS);
                    if (body == null) {
                        sendFrame(out, 0x9, new byte[0]); // RFC-6455 Ping keepalive
                    } else {
                        sendFrame(out, 0x1, body);
                    }
                }
            } catch (InterruptedException ignored) {
                Thread.currentThread().interrupt();
            } catch (IOException ex) {
                if (!stopped) emit("close", ",\"reason\":\"在线连接已中断\"");
                stop();
            }
        }
    }
}
