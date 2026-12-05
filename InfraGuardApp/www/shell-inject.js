/* Mondalux native shell helper: injected by the iOS/Android app only (not the website).
   1) Adds an "Account & privacy" menu (store requirement: in-app account deletion + policies).
   2) Hides Google sign-in inside the app, because Google blocks sign-in in embedded web views. */
(function () {
  if (window.__mdlxShell) return; window.__mdlxShell = true;
  if (/(apple\.com|microsoftonline\.com|live\.com|facebook\.com)$/.test(location.hostname)) return;
  var APP_NAME = "InfraGuard AI", ACCENT = "#2FD3A6", BG = "#0A1F1C";
  var LINKS = [
    ["Privacy policy", "https://mondalux.wordpress.com/app-privacy/"],
    ["Terms of use", "https://mondalux.wordpress.com/app-terms/"],
    ["Help & support", "https://mondalux.wordpress.com/app-support/"],
    ["Delete my account", "https://mondalux.wordpress.com/delete-account/", true]
  ];
  function openUrl(u) {
    try { var B = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser;
      if (B && B.open) { B.open({ url: u, toolbarColor: BG }); return; } } catch (e) {}
    window.open(u, "_blank");
  }
  function hideGoogle(root) {
    var els = (root || document).querySelectorAll('button, a, [role="button"]');
    for (var i = 0; i < els.length; i++) {
      var t = (els[i].textContent || "").trim();
      if (t.length < 48 && /google/i.test(t) && /(sign|log|continue|with)/i.test(t)) els[i].style.display = "none";
    }
  }
  function addMenu() {
    if (!document.body || document.getElementById("mdlx-acct-btn")) return;
    var css = document.createElement("style");
    css.textContent =
      "#mdlx-acct-btn{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483646;width:40px;height:40px;border-radius:20px;border:1px solid " + ACCENT + ";background:" + BG + "E6;color:" + ACCENT + ";font:600 18px -apple-system,Roboto,sans-serif;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.35);padding:0}" +
      "#mdlx-sheet{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.5);display:none;align-items:flex-end}" +
      "#mdlx-sheet.on{display:flex}#mdlx-sheet .p{width:100%;background:" + BG + ";color:#fff;border-radius:16px 16px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));font-family:-apple-system,Roboto,sans-serif}" +
      "#mdlx-sheet h3{margin:4px 4px 12px;font-size:17px;color:" + ACCENT + "}#mdlx-sheet button{display:block;width:100%;text-align:left;background:transparent;color:#fff;border:0;border-top:1px solid rgba(255,255,255,.12);padding:15px 4px;font-size:16px;min-height:48px}" +
      "#mdlx-sheet button.d{color:#ff6b6b}#mdlx-sheet button.c{text-align:center;color:" + ACCENT + ";font-weight:600}";
    document.head.appendChild(css);
    var btn = document.createElement("button");
    btn.id = "mdlx-acct-btn"; btn.setAttribute("aria-label", "Account and privacy"); btn.textContent = "⚙";
    var sheet = document.createElement("div"); sheet.id = "mdlx-sheet";
    var p = document.createElement("div"); p.className = "p";
    var h = document.createElement("h3"); h.textContent = APP_NAME + " — Account & privacy"; p.appendChild(h);
    LINKS.forEach(function (l) { var b = document.createElement("button"); b.textContent = l[0]; if (l[2]) b.className = "d";
      b.onclick = function () { sheet.classList.remove("on"); openUrl(l[1]); }; p.appendChild(b); });
    var c = document.createElement("button"); c.className = "c"; c.textContent = "Close"; c.onclick = function () { sheet.classList.remove("on"); }; p.appendChild(c);
    sheet.appendChild(p); sheet.onclick = function (e) { if (e.target === sheet) sheet.classList.remove("on"); };
    btn.onclick = function () { sheet.classList.add("on"); };
    document.body.appendChild(btn); document.body.appendChild(sheet);
  }
  function run() { hideGoogle(); addMenu(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  new MutationObserver(function () { hideGoogle(); addMenu(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
