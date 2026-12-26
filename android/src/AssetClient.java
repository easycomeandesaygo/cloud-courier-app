package cn.cloudcourier.ielts;

import android.content.res.AssetManager;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.FilterInputStream;
import java.util.HashMap;
import java.util.Map;
import java.util.Locale;

/**
 * Offline HTTPS origin. All HTML, scripts and media come from this APK.
 * WebView networking is disabled. Only LanRoom uses local device sockets.
 */
final class AssetClient extends WebViewClient {
    static final String HOST = "appassets.androidplatform.net";
    static final String PAGE = "https://" + HOST + "/index.html";
    private final AssetManager assets;

    AssetClient(AssetManager assets) { this.assets = assets; }

    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        return !PAGE.equals(r.getUrl().toString());
    }

    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
        Uri u = r.getUrl();
        if (!HOST.equals(u.getAuthority()) || !"https".equals(u.getScheme()) ||
            !("GET".equals(r.getMethod()) || "HEAD".equals(r.getMethod()))) return missing();
        String path = u.getPath();
        if (path == null || !path.startsWith("/") || path.startsWith("//") ||
            path.contains("..") || path.indexOf('\\') >= 0 || path.indexOf('\0') >= 0) return missing();
        String asset = path.substring(1);
        InputStream input = null;
        try {
            input = assets.open(asset, AssetManager.ACCESS_RANDOM);
            // AssetInputStream.available() is the uncompressed remaining byte count.
            int size = input.available(), first = 0, last = size - 1;
            String type = mime(asset);
            boolean cacheable = type.startsWith("image/") || type.startsWith("font/") || type.startsWith("audio/");
            Map<String,String> headers = new HashMap<>();
            headers.put("Cache-Control", cacheable ? "public, max-age=86400" : "no-store");
            headers.put("Accept-Ranges", "bytes");
            String range = null;
            for (Map.Entry<String,String> h : r.getRequestHeaders().entrySet()) {
                if ("range".equalsIgnoreCase(h.getKey())) range = h.getValue();
            }
            boolean partial = range != null && range.matches("bytes=[0-9]+-[0-9]*");
            if (partial) {
                int sep = range.indexOf('-');
                first = Integer.parseInt(range.substring(6, sep));
                if (sep + 1 < range.length()) last = (int)Math.min(last, Long.parseLong(range.substring(sep+1)));
                if (first > last) {
                    input.close();
                    headers.put("Content-Range", "bytes */" + size);
                    return new WebResourceResponse("text/plain", "UTF-8", 416, "Range Not Satisfiable", headers, empty());
                }
                headers.put("Content-Range", "bytes " + first + "-" + last + "/" + size);
                if (first > 0 && input.skip(first) != first) throw new IOException("Range unavailable");
                if (last < size-1) input = new Limited(input, last-first+1);
            }
            if ("HEAD".equals(r.getMethod())) { input.close(); input = empty(); }
            headers.put("Content-Length", Integer.toString(last-first+1));
            String encoding = type.startsWith("text/") || type.equals("application/json") ? "UTF-8" : null;
            return new WebResourceResponse(type, encoding,
                partial ? 206 : 200, partial ? "Partial Content" : "OK", headers, input);
        } catch (IOException | RuntimeException ex) {
            if (input != null) try { input.close(); } catch (IOException ignored) {}
            return missing();
        }
    }
    private static ByteArrayInputStream empty() { return new ByteArrayInputStream(new byte[0]); }
    private static WebResourceResponse missing() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null, empty());
    }
    private static String mime(String name) {
        switch (name.substring(name.lastIndexOf('.')+1).toLowerCase(Locale.ROOT)) {
            case "html": return "text/html";
            case "css": return "text/css";
            case "js": case "mjs": return "text/javascript";
            case "json": return "application/json";
            case "svg": return "image/svg+xml";
            case "webp": return "image/webp";
            case "jpeg": case "jpg": return "image/jpeg";
            case "png": return "image/png";
            case "gif": return "image/gif";
            case "avif": return "image/avif";
            case "m4a": return "audio/mp4";
            case "mp3": return "audio/mpeg";
            case "aac": return "audio/aac";
            case "ogg": case "opus": return "audio/ogg";
            case "wav": return "audio/wav";
            case "mp4": return "video/mp4";
            case "webm": return "video/webm";
            case "ttf": return "font/ttf";
            case "otf": return "font/otf";
            case "woff": return "font/woff";
            case "woff2": return "font/woff2";
            default: return "application/octet-stream";
        }
    }

    private static final class Limited extends FilterInputStream {
        private int left;
        Limited(InputStream stream, int count) { super(stream); left = count; }
        @Override public int available() throws IOException { return Math.min(left, super.available()); }
        @Override public int read() throws IOException {
            if (left <= 0) return -1;
            int b = in.read();
            if (b >= 0) left--;
            return b;
        }
        @Override public int read(byte[] b, int off, int count) throws IOException {
            if (count == 0) return 0;
            if (left <= 0) return -1;
            int n = in.read(b, off, Math.min(left, count));
            if (n > 0) left -= n;
            return n;
        }
        @Override public long skip(long n) throws IOException {
            long k = in.skip(Math.min(n, left)); left -= (int)k; return k;
        }
    }
}
