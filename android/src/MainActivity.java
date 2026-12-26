package cn.cloudcourier.ielts;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.PackageInfo;
import android.content.pm.Signature;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.media.MediaRecorder;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Gravity;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.TextView;
import android.window.OnBackInvokedDispatcher;

import org.json.JSONObject;

import java.io.File;
import java.io.IOException;
import java.security.MessageDigest;

@SuppressWarnings("deprecation")
public final class MainActivity extends Activity {
    private static final int AUDIO_PERMISSION = 981;
    private WebView page;
    private EnglishVoice speech;
    private LanRoom room;
    private CloudClient cloud;
    private volatile String pendingOAuthJs;
    private volatile int topDp;
    private boolean foreground, awaitingPermission, shouldStart;
    private MediaRecorder recorder;
    private MediaPlayer player;
    private File clip;

    @Override protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        Window w = getWindow();
        w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        FrameLayout host = new FrameLayout(this);
        host.setBackgroundColor(0xff037fb3);
        if (Build.VERSION.SDK_INT >= 30) {
            WindowManager.LayoutParams attrs = w.getAttributes();
            attrs.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS;
            w.setAttributes(attrs);
            w.setDecorFitsSystemWindows(false);
            host.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets safe = insets.getInsets(
                    WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                int cutout = insets.getInsets(WindowInsets.Type.displayCutout()).top;
                topDp = (int)Math.ceil(cutout / getResources().getDisplayMetrics().density);
                v.setPadding(safe.left, 0, safe.right, safe.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        page = new WebView(this);
        page.setBackgroundColor(0xff037fb3);
        page.setVerticalScrollBarEnabled(false);
        page.setHorizontalScrollBarEnabled(false);
        page.setOverScrollMode(View.OVER_SCROLL_NEVER);
        PackageInfo webRuntime = WebView.getCurrentWebViewPackage();
        if (webRuntime != null && webRuntime.versionName != null &&
            webRuntime.versionName.matches("[0-9]{1,2}[.].*") &&
            Integer.parseInt(webRuntime.versionName.split("[.]")[0]) < 92) {
            // On old WebViews a syntax error would otherwise leave a blank screen.
            TextView message = new TextView(this);
            message.setText("云海信使\n\n请先更新 Android 系统 WebView 或 Chrome 浏览器，然后重新打开游戏。");
            message.setTextColor(0xffffffff);
            message.setTextSize(19);
            int padding = (int)(28 * getResources().getDisplayMetrics().density);
            message.setPadding(padding, padding, padding, padding);
            message.setGravity(Gravity.CENTER);
            host.addView(message, new FrameLayout.LayoutParams(-1,-1));
            page.destroy();
            page = null;
            setContentView(host);
            return;
        }
        WebSettings s = page.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setBlockNetworkLoads(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        page.setWebChromeClient(new WebChromeClient());
        page.setWebViewClient(new AssetClient(getAssets()));
        clip = new File(getCacheDir(), "practice.m4a");
        clip.delete();
        speech = new EnglishVoice(this, state -> {
            if (page != null && !isFinishing() && !isDestroyed())
                page.evaluateJavascript("if(typeof window.speechEvent==='function')window.speechEvent('" + state + "')", null);
        });
        room = new LanRoom(this, (token,event) -> {
            if (page != null && !isFinishing() && !isDestroyed()) {
                // The bridge rechecks the token in case JS changed rooms after this
                // script was queued but before the WebView's renderer received it.
                page.evaluateJavascript("if(typeof window.roomEvent==='function' && Native.roomCurrent(" +
                    token + "))window.roomEvent(" + event + ");", null);
            }
        });
        cloud = new CloudClient(
            (reqId, status, json) -> {
                if (page != null && !isFinishing() && !isDestroyed()) {
                    page.evaluateJavascript("if(typeof window.cloudHttpDone==='function')window.cloudHttpDone(" +
                        reqId + "," + status + "," + JSONObject.quote(json) + ");", null);
                }
            },
            (token, eventJson) -> {
                if (page != null && !isFinishing() && !isDestroyed()) {
                    page.evaluateJavascript("if(typeof window.cloudWsEvent==='function' && Native.cloudWsCurrent(" +
                        token + "))window.cloudWsEvent(" + eventJson + ");", null);
                }
            }
        );
        captureOAuthIntent(getIntent());
        page.addJavascriptInterface(new Bridge(), "Native");
        host.addView(page, new FrameLayout.LayoutParams(-1, -1));
        setContentView(host);
        immerse();
        if (Build.VERSION.SDK_INT >= 33)
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::onBackPressed);
        // A layout pass populates topDp before the first front-end script reads it.
        host.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
            @Override public void onLayoutChange(View v, int left, int top, int right, int bottom,
                                                  int oldL, int oldT, int oldR, int oldB) {
                if (right <= left || bottom <= top) return;
                v.removeOnLayoutChangeListener(this);
                if (page != null) page.loadUrl(AssetClient.PAGE);
            }
        });
        host.requestLayout();
    }

    private void immerse() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                c.hide(WindowInsets.Type.systemBars());
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY |
                View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION);
        }
    }
    @Override public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (focused) immerse();
    }
    @Override public void onBackPressed() {
        if (page == null) { finish(); return; }
        page.evaluateJavascript("(function(){if(typeof window.gameBack==='function'){window.gameBack();return true;}return false;})()",
            result -> { if (!"true".equals(result)) finish(); });
    }
    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        captureOAuthIntent(intent);
        flushOAuthToJs();
    }
    private void captureOAuthIntent(Intent intent) {
        if (intent == null) return;
        try {
            Uri u = intent.getData();
            if (u != null && "cloudcourier".equals(u.getScheme()) && "oauth".equals(u.getHost())) {
                JSONObject obj = new JSONObject();
                obj.put("provider", u.getQueryParameter("provider") != null ? u.getQueryParameter("provider") : "");
                obj.put("token", u.getQueryParameter("token") != null ? u.getQueryParameter("token") : "");
                obj.put("code", u.getQueryParameter("code") != null ? u.getQueryParameter("code") : "");
                obj.put("error", u.getQueryParameter("error") != null ? u.getQueryParameter("error") : "");
                pendingOAuthJs = obj.toString();
            } else if ("cn.cloudcourier.ielts.WX_AUTH_CALLBACK".equals(intent.getAction())) {
                JSONObject obj = new JSONObject();
                obj.put("provider", intent.getStringExtra("oauth_provider"));
                obj.put("code", intent.getStringExtra("oauth_code"));
                obj.put("errCode", intent.getIntExtra("oauth_err", 0));
                pendingOAuthJs = obj.toString();
            }
        } catch (Exception ignored) {}
    }
    private void flushOAuthToJs() {
        final String payload = pendingOAuthJs;
        if (payload == null || page == null || isFinishing() || isDestroyed()) return;
        pendingOAuthJs = null;
        page.evaluateJavascript("if(typeof window.onNativeOAuth==='function')window.onNativeOAuth(" + payload + ");", null);
    }
    @Override protected void onResume() {
        super.onResume();
        if (page == null) return;
        foreground = true;
        page.onResume();
        immerse();
        flushOAuthToJs();
        if (shouldStart && !awaitingPermission) begin();
    }
    @Override protected void onPause() {
        if (page == null) { super.onPause(); return; }
        foreground = false;
        speech.hush();
        if (!awaitingPermission) {
            stopCapture();
            endPlayback(true);
            page.evaluateJavascript("if(typeof window.gamePause==='function')window.gamePause()", null);
        }
        page.onPause();
        super.onPause();
    }
    @Override protected void onDestroy() {
        if (page == null) { super.onDestroy(); return; }
        foreground = false;
        speech.close();
        room.close();
        if (cloud != null) cloud.close();
        shouldStart = false;
        stopCapture();
        endPlayback(false);
        clip.delete();
        page.removeJavascriptInterface("Native");
        ((FrameLayout)page.getParent()).removeView(page);
        page.destroy();
        page = null;
        super.onDestroy();
    }

    public final class Bridge {
        @JavascriptInterface public void hostRoom() { if (cloud != null && cloud.hasConsent()) room.host(); }
        @JavascriptInterface public void joinRoom(String ip, String pin) { if (cloud != null && cloud.hasConsent()) room.join(ip, pin); }
        @JavascriptInterface public void findRooms() { if (cloud != null && cloud.hasConsent()) room.discover(); }
        @JavascriptInterface public void sendRoom(String json) { room.send(json); }
        @JavascriptInterface public void leaveRoom() { room.leave(); }
        @JavascriptInterface public void roomMeta(String info) { room.setMeta(info); }
        @JavascriptInterface public void setConsent(boolean ok) {
            if (cloud != null) cloud.setConsent(ok);
            if (ok) runOnUiThread(MainActivity.this::flushOAuthToJs);
        }
        @JavascriptInterface public void cloudHttp(int reqId, String method, String url, String token, String body) {
            if (cloud != null) cloud.httpRequest(reqId, method, url, token, body);
        }
        @JavascriptInterface public void cloudWsOpen(String wsUrl) {
            if (cloud != null) cloud.wsConnect(wsUrl);
        }
        @JavascriptInterface public void cloudWsSend(String json) {
            if (cloud != null) cloud.wsSend(json);
        }
        @JavascriptInterface public void cloudWsClose() {
            if (cloud != null) cloud.wsClose();
        }
        @JavascriptInterface public boolean cloudWsCurrent(int token) {
            return cloud != null && cloud.wsCurrent(token);
        }
        @JavascriptInterface public boolean hasSocialApp(String kind) {
            if (cloud == null || !cloud.hasConsent()) return false;
            String pkg = "wechat".equals(kind) ? "com.tencent.mm" : "qq".equals(kind) ? "com.tencent.mobileqq" : "";
            if (pkg.isEmpty()) return false;
            try {
                getPackageManager().getPackageInfo(pkg, 0);
                return true;
            } catch (Exception e) { return false; }
        }
        @JavascriptInterface public String appSigMd5() {
            try {
                PackageInfo pi;
                byte[] certBytes;
                if (Build.VERSION.SDK_INT >= 28) {
                    pi = getPackageManager().getPackageInfo(getPackageName(), PackageManager.GET_SIGNING_CERTIFICATES);
                    Signature[] sigs = pi.signingInfo.getApkContentsSigners();
                    certBytes = sigs[0].toByteArray();
                } else {
                    pi = getPackageManager().getPackageInfo(getPackageName(), PackageManager.GET_SIGNATURES);
                    certBytes = pi.signatures[0].toByteArray();
                }
                byte[] digest = MessageDigest.getInstance("MD5").digest(certBytes);
                StringBuilder sb = new StringBuilder(32);
                for (byte b : digest) sb.append(String.format("%02x", b & 0xff));
                return sb.toString();
            } catch (Exception e) { return ""; }
        }
        @JavascriptInterface public boolean openAuthUrl(String url) {
            if (cloud == null || !cloud.hasConsent() || url == null) return false;
            if (!(url.startsWith("https://") || url.startsWith("http://"))) return false;
            try {
                Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(i);
                return true;
            } catch (Exception e) { return false; }
        }
        @JavascriptInterface public void haptic(int kind) {
            runOnUiThread(() -> {
                if (page == null || !foreground) return;
                int code = kind == 2 ? android.view.HapticFeedbackConstants.LONG_PRESS
                    : kind == 1 ? android.view.HapticFeedbackConstants.KEYBOARD_TAP
                    : android.view.HapticFeedbackConstants.CLOCK_TICK;
                page.performHapticFeedback(code, android.view.HapticFeedbackConstants.FLAG_IGNORE_VIEW_SETTING);
            });
        }
        @JavascriptInterface public boolean roomCurrent(int token) { return room.current(token); }
        @JavascriptInterface public int topInset() { return topDp; }
        @JavascriptInterface public boolean canSpeak() { return speech.available(); }
        @JavascriptInterface public void say(String text, double speed) {
            runOnUiThread(() -> {
                if (foreground && recorder == null) speech.say(text, (float)speed);
            });
        }
        @JavascriptInterface public void hush() { runOnUiThread(speech::hush); }
        @JavascriptInterface public void barColor(String color) {
            if (color == null || !color.matches("#[a-fA-F0-9]{6}")) return;
            runOnUiThread(() -> {
                if (page != null && page.getParent() instanceof FrameLayout)
                    ((FrameLayout)page.getParent()).setBackgroundColor(android.graphics.Color.parseColor(color));
            });
        }
        @JavascriptInterface public void quit() { runOnUiThread(() -> finishAndRemoveTask()); }
        @JavascriptInterface public void record() { runOnUiThread(MainActivity.this::requestCapture); }
        @JavascriptInterface public void finish() {
            runOnUiThread(() -> { shouldStart = false; stopCapture(); });
        }
        @JavascriptInterface public void play() { runOnUiThread(MainActivity.this::playClip); }
        @JavascriptInterface public void stop() { runOnUiThread(() -> endPlayback(true)); }
    }
    private void emit(String state) {
        if (page != null && !isFinishing() && !isDestroyed())
            page.evaluateJavascript("if(typeof window.recordEvent==='function')window.recordEvent('" + state + "')", null);
    }

    private void requestCapture() {
        if (!foreground || recorder != null || awaitingPermission) return;
        speech.hush();
        endPlayback(false);
        shouldStart = true;
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED)
            begin();
        else {
            awaitingPermission = true;
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, AUDIO_PERMISSION);
        }
    }
    @Override public void onRequestPermissionsResult(int req, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(req, permissions, results);
        if (req != AUDIO_PERMISSION) return;
        awaitingPermission = false;
        if (!shouldStart) return;
        if (results.length == 0 || results[0] != PackageManager.PERMISSION_GRANTED) {
            shouldStart = false;
            emit("denied");
        } else if (foreground) begin();
    }
    private void begin() {
        shouldStart = false;
        if (!foreground || recorder != null) return;
        clip.delete();
        try {
            final MediaRecorder r = Build.VERSION.SDK_INT >= 31 ? new MediaRecorder(this) : new MediaRecorder();
            recorder = r;
            r.setAudioSource(MediaRecorder.AudioSource.MIC);
            r.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
            r.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
            r.setAudioSamplingRate(44100);
            r.setAudioEncodingBitRate(96000);
            r.setOutputFile(clip.getAbsolutePath());
            r.setMaxDuration(300000);
            r.setOnErrorListener((m,w,x) -> { if (m == recorder) captureFailed(); });
            r.setOnInfoListener((m,w,x) -> {
                if (m == recorder && w == MediaRecorder.MEDIA_RECORDER_INFO_MAX_DURATION_REACHED) stopCapture();
            });
            r.prepare();
            r.start();
            emit("recording");
        } catch (IOException | RuntimeException ex) { captureFailed(); }
    }
    private void captureFailed() {
        if (recorder != null) recorder.release();
        recorder = null;
        clip.delete();
        emit("error");
    }
    private void stopCapture() {
        if (recorder == null) return;
        try { recorder.stop(); }
        catch (RuntimeException ex) { captureFailed(); return; }
        recorder.release();
        recorder = null;
        if (clip.length() > 0) emit("ready");
        else captureFailed();
    }
    private void playClip() {
        if (!foreground || recorder != null || !clip.isFile()) { emit("error"); return; }
        speech.hush();
        endPlayback(false);
        try {
            MediaPlayer p = new MediaPlayer();
            player = p;
            p.setDataSource(clip.getAbsolutePath());
            p.setOnErrorListener((m,w,x) -> {
                if (m == player) { endPlayback(false); emit("error"); }
                return true;
            });
            p.setOnCompletionListener(m -> { if (m == player) endPlayback(true); });
            p.setOnPreparedListener(m -> {
                if (m != player || !foreground) return;
                try { m.start(); emit("playing"); }
                catch (RuntimeException ex) { endPlayback(false); emit("error"); }
            });
            p.prepareAsync();
        } catch (IOException | RuntimeException ex) { endPlayback(false); emit("error"); }
    }
    private void endPlayback(boolean notify) {
        if (player == null) return;
        player.release();
        player = null;
        if (notify) emit("ended");
    }
}
