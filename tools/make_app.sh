#!/usr/bin/env bash
# make_app.sh <dir> <appId> <appName> <url> <host> <letter> <bg> <accent>
set -e
DIR=$1 APPID=$2 NAME=$3 URL=$4 HOST=$5 LETTER=$6 BG=$7 ACC=$8
mkdir -p "$DIR/www" "$DIR/assets" && cd "$DIR"
cat > package.json <<J
{
  "name": "$(echo $DIR | tr 'A-Z' 'a-z')",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "assets": "capacitor-assets generate --iconBackgroundColor '$BG' --splashBackgroundColor '$BG' --iconBackgroundColorDark '$BG' --splashBackgroundColorDark '$BG'",
    "sync": "cap sync",
    "android": "cap open android",
    "ios": "cap open ios"
  }
}
J
cat > capacitor.config.json <<J
{
  "appId": "$APPID",
  "appName": "$NAME",
  "webDir": "www",
  "server": {
    "url": "$URL",
    "hostname": "$HOST",
    "androidScheme": "https",
    "cleartext": false,
    "errorPath": "offline.html",
    "allowNavigation": ["$HOST", "*.base44.app", "base44.app", "app.base44.com", "*.base44.com"]
  },
  "backgroundColor": "$BG",
  "android": { "allowMixedContent": false, "captureInput": true, "webContentsDebuggingEnabled": false },
  "ios": { "contentInset": "never", "scrollEnabled": true, "limitsNavigationsToAppBoundDomains": false },
  "plugins": {
    "SplashScreen": { "launchShowDuration": 1500, "launchAutoHide": true, "backgroundColor": "$BG", "showSpinner": false, "androidScaleType": "CENTER_CROP" },
    "StatusBar": { "style": "DARK", "backgroundColor": "$BG", "overlaysWebView": false }
  }
}
J
cat > www/index.html <<H
<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>$NAME</title><style>html,body{margin:0;height:100%;background:$BG;color:$ACC;font-family:-apple-system,Roboto,sans-serif;display:flex;align-items:center;justify-content:center}</style>
<script>location.replace("$URL");</script></head><body><p>Loading $NAME…</p></body></html>
H
cat > www/offline.html <<H
<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>$NAME – offline</title><style>
html,body{margin:0;height:100%;background:$BG;color:#fff;font-family:-apple-system,Roboto,sans-serif}
.w{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:32px;box-sizing:border-box}
.l{width:96px;height:96px;border-radius:50%;border:3px solid $ACC;color:$ACC;font-size:44px;font-weight:700;display:flex;align-items:center;justify-content:center;margin-bottom:24px}
h1{font-size:22px;margin:0 0 8px}p{opacity:.8;margin:0 0 28px;max-width:320px;line-height:1.5}
button{background:$ACC;color:$BG;border:0;border-radius:24px;padding:14px 32px;font-size:16px;font-weight:700}
</style></head><body><div class="w"><div class="l">$LETTER</div><h1>You're offline</h1>
<p>$NAME needs an internet connection. Check your Wi-Fi or mobile data, then try again.</p>
<button onclick="location.replace('$URL')">Try again</button></div>
<script>window.addEventListener('online',function(){location.replace('$URL')});</script></body></html>
H
python3 ../tools/make_icon.py assets "$LETTER" "$BG" "$ACC" "$NAME"
npm i --silent @capacitor/core@^8 @capacitor/android@^8 @capacitor/ios@^8 @capacitor/app@^8 @capacitor/splash-screen@^8 @capacitor/status-bar@^8 @capacitor/browser@^8
npm i --silent -D @capacitor/cli@^8 @capacitor/assets@^3
