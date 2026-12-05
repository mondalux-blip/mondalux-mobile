package com.mondalux.infraguard;

import android.os.Bundle;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

public class MainActivity extends BridgeActivity {
    private String shellScript;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try (InputStream in = getAssets().open("public/shell-inject.js")) {
            byte[] buf = new byte[in.available()];
            int n = in.read(buf);
            shellScript = new String(buf, 0, Math.max(n, 0), StandardCharsets.UTF_8);
        } catch (Exception e) {
            shellScript = null;
        }
        if (shellScript != null && bridge != null) {
            bridge.addWebViewListener(new WebViewListener() {
                @Override
                public void onPageLoaded(WebView webView) {
                    webView.evaluateJavascript(shellScript, null);
                }
            });
        }
    }
}
