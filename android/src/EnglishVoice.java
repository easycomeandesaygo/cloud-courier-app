package cn.cloudcourier.ielts;

import android.content.Context;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;

import java.util.Locale;
import java.util.Set;
import java.util.function.Consumer;

final class EnglishVoice {
    private final Handler ui = new Handler(Looper.getMainLooper());
    private final Consumer<String> reply;
    private TextToSpeech tts;
    private boolean initializing = true, closed;
    private volatile boolean ready;
    private String pending, speaking;
    private float rate;
    private long serial;

    EnglishVoice(Context context, Consumer<String> callback) {
        reply = callback;
        try {
            tts = new TextToSpeech(context, result -> ui.post(() -> configure(result)));
            ui.postDelayed(() -> { if (initializing) configure(TextToSpeech.ERROR); }, 8000);
        } catch (RuntimeException unsupported) {
            initializing = false;
        }
    }
    private static int rank(Voice voice) {
        if (voice == null || voice.isNetworkConnectionRequired()) return -1;
        Set<String> features = voice.getFeatures();
        if (features == null || features.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) return -1;
        Locale lang = voice.getLocale();
        if (lang == null || !"en".equalsIgnoreCase(lang.getLanguage())) return -1;
        String region = lang.getCountry();
        int preference = "GB".equalsIgnoreCase(region) ? 3 : "US".equalsIgnoreCase(region) ? 2 : 1;
        return preference * 1000 + Math.min(900, Math.max(0,voice.getQuality()));
    }
    private void configure(int status) {
        if (!initializing || closed) return;
        initializing = false;
        if (status == TextToSpeech.SUCCESS && tts != null) {
            try {
                Set<Voice> voices = tts.getVoices();
                Voice best = null;
                int priority = -1;
                if (voices != null) {
                    for (Voice v : voices) {
                        int score = rank(v);
                        if (score > priority) { best = v; priority = score; }
                    }
                }
                if (best != null && tts.setVoice(best) == TextToSpeech.SUCCESS && rank(tts.getVoice()) >= 0) {
                    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                        @Override public void onStart(String id) { event(id,"start"); }
                        @Override public void onDone(String id) { event(id,"end"); }
                        @Override public void onError(String id) { event(id,"error"); }
                        @Override public void onError(String id, int code) { event(id,"error"); }
                        @Override public void onStop(String id, boolean interrupted) { event(id,"end"); }
                    });
                    ready = true;
                }
            } catch (RuntimeException ignored) { ready = false; }
        }
        if (pending != null) {
            String text = pending;
            pending = null;
            say(text, rate);
        }
    }
    private void event(String id, String state) {
        ui.post(() -> {
            if (!closed && id != null && id.equals(speaking)) {
                if (!"start".equals(state)) speaking = null;
                reply.accept(state);
            }
        });
    }
    boolean available() { return ready; }
    @SuppressWarnings("deprecation")
    void say(String text, float speed) {
        if (closed) return;
        hush();
        if (text == null || text.trim().isEmpty() || text.length() > TextToSpeech.getMaxSpeechInputLength()) {
            reply.accept("error"); return;
        }
        rate = Float.isFinite(speed) && speed > 0 ? Math.max(0.5f,Math.min(2f,speed)) : 1f;
        if (initializing) { pending = text; return; }
        if (!ready) { reply.accept("missing"); return; }
        try {
            if (rank(tts.getVoice()) < 0) { ready = false; reply.accept("missing"); return; }
            tts.setSpeechRate(rate);
            Bundle params = new Bundle();
            params.putString(TextToSpeech.Engine.KEY_FEATURE_EMBEDDED_SYNTHESIS,"true");
            params.putString(TextToSpeech.Engine.KEY_FEATURE_NETWORK_SYNTHESIS,"false");
            speaking = "prompt" + (++serial);
            if (tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, speaking) == TextToSpeech.SUCCESS) return;
        } catch (RuntimeException ignored) { }
        speaking = null;
        reply.accept("error");
    }
    void hush() {
        pending = null;
        if (speaking != null) {
            speaking = null;
            try { tts.stop(); } catch (RuntimeException ignored) {}
        }
    }
    void close() {
        closed = true;
        ready = false;
        hush();
        ui.removeCallbacksAndMessages(null);
        if (tts != null) { try { tts.shutdown(); } catch (RuntimeException ignored) {} }
    }
}
