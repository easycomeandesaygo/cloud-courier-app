package cn.cloudcourier.ielts.wxapi;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;

import cn.cloudcourier.ielts.MainActivity;

/**
 * Standard WeChat Open Platform SDK callback entry activity:
 * cn.cloudcourier.ielts.wxapi.WXEntryActivity
 * Forwards WeChat SendAuth.Resp authorization code / result cleanly back to MainActivity.
 */
public final class WXEntryActivity extends Activity {
    @Override protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        forward(getIntent());
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        forward(intent);
    }

    private void forward(Intent src) {
        Intent dst = new Intent(this, MainActivity.class);
        dst.setAction("cn.cloudcourier.ielts.WX_AUTH_CALLBACK");
        dst.addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        if (src != null) {
            Bundle extras = src.getExtras();
            if (extras != null) {
                String code = extras.getString("_wxapi_sendauth_resp_token", "");
                int errCode = extras.getInt("_wxapi_baseresp_errcode", 0);
                String state = extras.getString("_wxapi_sendauth_resp_state", "");
                dst.putExtra("oauth_provider", "wechat");
                dst.putExtra("oauth_code", code);
                dst.putExtra("oauth_err", errCode);
                dst.putExtra("oauth_state", state);
            }
            if (src.getData() != null) {
                dst.setData(src.getData());
            }
        }
        startActivity(dst);
        finish();
        overridePendingTransition(0, 0);
    }
}
