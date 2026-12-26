package cn.cloudcourier.ielts;

import android.content.Context;
import android.net.wifi.WifiManager;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;

import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.Closeable;
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.IOException;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.MulticastSocket;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.SocketTimeoutException;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.util.HashSet;
import java.util.Set;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.TimeUnit;

/**
 * One local two-player room. The native bridge only transports bounded text.
 * Code exchange precedes gameplay. TCP frames are a big-endian byte count
 * followed by UTF-8 bytes. Empty frames are periodic keep-alives.
 * UDP discovery uses both subnet broadcast and link-local multicast with MulticastLock.
 */
final class LanRoom implements Closeable {
    interface Callback { void accept(int generation, String event); }
    private static final int PORT = 41673, PROTOCOL = 0x43435234;
    private static final int MAX = 16384, IDLE_MS = 15000;
    private static final String MCAST_GROUP = "239.255.67.73";
    private static final byte[] DISCOVER = "CloudCourier/4/find".getBytes(StandardCharsets.US_ASCII);
    private static final String OFFER_PREFIX = "CloudCourier/4/host";
    private static final String WIFI = "请先连接同一个 Wi-Fi 或手机热点";
    private static final String LOST = "对方已离开，或局域网连接中断";
    private final Context appContext;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private final Callback callback;
    private volatile int generation;
    private volatile Session session;
    private volatile String roomMeta = "";
    private boolean destroyed;

    LanRoom(Context context, Callback callback) {
        this.appContext = context != null ? context.getApplicationContext() : null;
        this.callback = callback;
    }
    boolean current(int token) { return generation == token; }
    void setMeta(String meta) {
        if (meta == null) { roomMeta = ""; return; }
        String clean = meta.replaceAll("[\\r\\n\\t|]", " ").trim();
        if (clean.length() > 36) clean = clean.substring(0, 36);
        roomMeta = clean;
    }
    private WifiManager.MulticastLock acquireMulticast() {
        if (appContext == null) return null;
        try {
            WifiManager wm = (WifiManager) appContext.getSystemService(Context.WIFI_SERVICE);
            if (wm == null) return null;
            WifiManager.MulticastLock lock = wm.createMulticastLock("CloudCourierLan");
            lock.setReferenceCounted(false);
            lock.acquire();
            return lock;
        } catch (RuntimeException ignored) { return null; }
    }
    private static void releaseMulticast(WifiManager.MulticastLock lock) {
        if (lock != null) {
            try { if (lock.isHeld()) lock.release(); } catch (RuntimeException ignored) {}
        }
    }
    synchronized void leave() {
        ++generation;
        if (session != null) session.stop();
        session = null;
        ui.removeCallbacksAndMessages(null);
    }
    @Override public synchronized void close() { destroyed = true; leave(); }
    private synchronized void launch(String role, String ip, String code) {
        if (destroyed) return;
        leave();
        session = new Session(generation);
        Session item = session;
        spawn("room-" + role, () -> item.start(role,ip,code));
    }
    void host() { launch("host",null,null); }
    void discover() { launch("discover",null,null); }
    void join(String ip, String code) { launch("join",ip,code); }
    void send(String json) {
        Session item = session;
        if (item != null) item.send(json);
    }
    private static void spawn(String name, Runnable body) {
        Thread t = new Thread(body,name);
        t.setDaemon(true);
        t.start();
    }
    private static String q(String s) {
        return JSONObject.quote(s).replace("\u2028","\\u2028").replace("\u2029","\\u2029");
    }
    private static boolean exact(DatagramPacket p, byte[] bytes) {
        if (p.getLength() != bytes.length) return false;
        for (int i=0;i<bytes.length;i++) if (p.getData()[i+p.getOffset()] != bytes[i]) return false;
        return true;
    }
    private static String parseOffer(DatagramPacket p) {
        if (p.getLength() < OFFER_PREFIX.length() || p.getLength() > 160) return null;
        String text = new String(p.getData(), p.getOffset(), p.getLength(), StandardCharsets.UTF_8);
        if (text.equals(OFFER_PREFIX)) return "";
        if (text.startsWith(OFFER_PREFIX + "|")) return text.substring(OFFER_PREFIX.length() + 1).trim();
        return null;
    }
    private static void shut(Closeable c) {
        try { c.close(); } catch (IOException | RuntimeException ignored) {}
    }

    private final class Session {
        final int token;
        final ArrayBlockingQueue<byte[]> sends = new ArrayBlockingQueue<>(128);
        final Set<Closeable> open = new HashSet<>();
        volatile boolean stopped, connected;
        volatile Thread writer;

        Session(int token) { this.token = token; }
        synchronized <T extends Closeable> T track(T socket) throws IOException {
            if (stopped) { shut(socket); throw new IOException("Room closed"); }
            open.add(socket);
            return socket;
        }
        synchronized void release(Closeable socket) {
            if (open.remove(socket)) shut(socket);
        }
        synchronized void stop() {
            if (stopped) return;
            stopped = true;
            for (Closeable socket : open) shut(socket);
            open.clear();
            if (writer != null) writer.interrupt();
            sends.clear();
        }
        synchronized void fail(String reason) {
            if (stopped) return;
            emit(connected ? "closed" : "error", ",\"reason\":" + q(reason));
            stop();
        }
        synchronized void emit(String type, String fields) {
            if (stopped || !current(token)) return;
            String event = "{\"type\":" + q(type) + fields + "}";
            ui.post(() -> { if (current(token)) callback.accept(token,event); });
        }
        void send(String message) {
            if (!connected || stopped) return;
            if (message == null || message.isEmpty() || message.length() > MAX) {
                fail("联机消息格式或长度不正确"); return;
            }
            byte[] b = message.getBytes(StandardCharsets.UTF_8);
            if (b.length > MAX) fail("单条联机消息超过 16 KB");
            else if (!sends.offer(b)) fail("连接拥堵，请重新联机");
        }
        void start(String role, String ip, String code) {
            try {
                boolean joining = role.equals("join");
                InetAddress peer = joining ? LanNetwork.parse(ip) : null;
                if (joining && peer == null) { fail("请输入房主的局域网 IPv4 地址"); return; }
                if (joining && (code == null || !code.matches("[0-9]{4}"))) {
                    fail("请输入 4 位房间码"); return;
                }
                LanNetwork lan = LanNetwork.select(peer);
                if (lan == null) {
                    if (role.equals("discover")) stop(); else fail(WIFI);
                    return;
                }
                if (stopped) return;
                if (joining) join(lan,peer,Integer.parseInt(code));
                else if (role.equals("host")) host(lan);
                else search(lan);
            } catch (SocketTimeoutException e) {
                fail(connected ? "连接超时，请检查 Wi-Fi" : "连接超时，请确认房主地址和 Wi-Fi");
            } catch (IOException | RuntimeException e) {
                if (role.equals("discover")) stop();
                else if (connected) fail(LOST);
                else fail(role.equals("host") ? "无法创建房间，请检查局域网权限或稍后再试" :
                          "未能加入，请检查房主地址、局域网权限和网络");
            }
        }
        void host(LanNetwork lan) throws IOException {
            int pin = 1000 + new SecureRandom().nextInt(9000);
            ServerSocket server = track(new ServerSocket());
            server.setReuseAddress(true);
            server.bind(new InetSocketAddress(lan.local, PORT), 3);
            DatagramSocket udp = null;
            try {
                MulticastSocket ms = new MulticastSocket(null);
                ms.setReuseAddress(true);
                ms.bind(new InetSocketAddress(PORT));
                try {
                    if (lan.nic != null) {
                        ms.setNetworkInterface(lan.nic);
                        ms.joinGroup(new InetSocketAddress(InetAddress.getByName(MCAST_GROUP), PORT), lan.nic);
                    }
                } catch (IOException | RuntimeException ignored) {}
                udp = track(ms);
                DatagramSocket sock = udp;
                spawn("room-advertise", () -> advertise(lan,sock));
            } catch (IOException | RuntimeException ignored) {
                if (udp != null) release(udp);
                try {
                    DatagramSocket fallback = new DatagramSocket(null);
                    fallback.setReuseAddress(true);
                    fallback.bind(new InetSocketAddress(PORT));
                    udp = track(fallback);
                    DatagramSocket sock = udp;
                    spawn("room-advertise", () -> advertise(lan,sock));
                } catch (IOException | RuntimeException ignored2) {
                    if (udp != null) release(udp);
                }
            }
            emit("host",",\"ip\":" + q(lan.local.getHostAddress()) + ",\"code\":" + q(Integer.toString(pin)));
            while (!stopped) {
                Socket s = track(server.accept());
                if (!lan.peer(s.getInetAddress())) { release(s); continue; }
                boolean accepted = false;
                DataInputStream in = null;
                DataOutputStream out = null;
                try {
                    s.setSoTimeout(3500);
                    s.setTcpNoDelay(true);
                    in = new DataInputStream(new BufferedInputStream(s.getInputStream()));
                    out = new DataOutputStream(s.getOutputStream());
                    if (in.readInt() == PROTOCOL) {
                        boolean correct = in.readUnsignedShort() == pin;
                        out.writeInt(PROTOCOL);
                        out.writeBoolean(correct);
                        out.flush();
                        accepted = correct;
                    }
                } catch (IOException ignored) { /* Continue waiting if a guest left during handshake. */ }
                if (!accepted) { release(s); SystemClock.sleep(350); continue; }
                release(server);
                if (udp != null) release(udp);
                exchange(s,in,out);
                return;
            }
        }
        void join(LanNetwork lan, InetAddress host, int pin) throws IOException {
            Socket s = track(new Socket());
            s.bind(new InetSocketAddress(lan.local,0));
            s.connect(new InetSocketAddress(host,PORT),5000);
            s.setSoTimeout(4500);
            s.setTcpNoDelay(true);
            DataInputStream in = new DataInputStream(new BufferedInputStream(s.getInputStream()));
            DataOutputStream out = new DataOutputStream(s.getOutputStream());
            out.writeInt(PROTOCOL);
            out.writeShort(pin);
            out.flush();
            if (in.readInt() != PROTOCOL) { fail("对方的游戏版本不同，请双方都升级到最新版"); return; }
            if (!in.readBoolean()) { fail("房间码不正确，请核对后重试"); return; }
            exchange(s,in,out);
        }
        void exchange(Socket s, DataInputStream in, DataOutputStream out) throws IOException {
            s.setSoTimeout(IDLE_MS);
            connected = true;
            emit("connected","");
            spawn("room-send", () -> write(out));
            while (!stopped) {
                int count = in.readInt();
                if (count == 0) continue;
                if (count < 0 || count > MAX) { fail("对方的联机消息长度异常"); return; }
                byte[] body = new byte[count];
                in.readFully(body);
                String json = StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(body)).toString();
                emit("data",",\"data\":" + q(json));
            }
        }
        void write(DataOutputStream out) {
            writer = Thread.currentThread();
            try {
                while (!stopped) {
                    byte[] body = sends.poll(3, TimeUnit.SECONDS);
                    if (body == null) out.writeInt(0);
                    else { out.writeInt(body.length); out.write(body); }
                    out.flush();
                }
            } catch (InterruptedException ignored) { Thread.currentThread().interrupt(); }
            catch (IOException | RuntimeException e) { fail(LOST); }
        }
        void advertise(LanNetwork lan, DatagramSocket socket) {
            WifiManager.MulticastLock lock = acquireMulticast();
            byte[] data = new byte[128];
            try {
                while (!stopped && !connected) {
                    DatagramPacket packet = new DatagramPacket(data,data.length);
                    socket.receive(packet);
                    if (!lan.peer(packet.getAddress()) || !exact(packet,DISCOVER)) continue;
                    String tag = roomMeta;
                    byte[] offer = (tag == null || tag.isEmpty() ? OFFER_PREFIX : OFFER_PREFIX + "|" + tag)
                        .getBytes(StandardCharsets.UTF_8);
                    socket.send(new DatagramPacket(offer,offer.length,packet.getAddress(),packet.getPort()));
                }
            } catch (IOException | RuntimeException ignored) { /* TCP remains usable. */ }
            finally {
                releaseMulticast(lock);
                release(socket);
            }
        }
        void search(LanNetwork lan) throws IOException {
            WifiManager.MulticastLock lock = acquireMulticast();
            DatagramSocket s = track(new DatagramSocket(new InetSocketAddress(lan.local,0)));
            try {
                s.setBroadcast(true);
                s.setSoTimeout(200);
                Set<InetAddress> targets = new HashSet<>();
                targets.add(InetAddress.getByAddress(new byte[]{-1,-1,-1,-1}));
                if (lan.broadcast != null) targets.add(lan.broadcast);
                try { targets.add(InetAddress.getByName(MCAST_GROUP)); } catch (IOException ignored) {}
                Set<InetAddress> found = new HashSet<>();
                byte[] buffer = new byte[192];
                long end = SystemClock.elapsedRealtime() + 3200L;
                long next = 0;
                while (!stopped && SystemClock.elapsedRealtime() < end) {
                    long now = SystemClock.elapsedRealtime();
                    if (now >= next) {
                        for (InetAddress target : targets) {
                            try { s.send(new DatagramPacket(DISCOVER,DISCOVER.length,target,PORT)); }
                            catch (IOException ignored) {}
                        }
                        next = now + 700;
                    }
                    DatagramPacket packet = new DatagramPacket(buffer,buffer.length);
                    try { s.receive(packet); } catch (SocketTimeoutException ignored) { continue; }
                    InetAddress peer = packet.getAddress();
                    String info = parseOffer(packet);
                    if (info != null && lan.peer(peer) && packet.getPort() == PORT && found.add(peer)) {
                        emit("found",",\"ip\":" + q(peer.getHostAddress()) +
                            (info.isEmpty() ? "" : ",\"info\":" + q(info)));
                    }
                }
            } finally {
                releaseMulticast(lock);
                stop();
            }
        }
    }
}
