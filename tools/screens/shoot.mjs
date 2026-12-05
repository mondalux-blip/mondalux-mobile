import { chromium } from 'playwright';
import fs from 'fs';
const tokens = JSON.parse(fs.readFileSync('tokens.json', 'utf8'));
const apps = {
  mondalux: { base: 'https://mondalux-ai-hub.base44.app', pages: ['/', '/Sectors', '/Insights', '/Portfolio'] },
  infraguard: { base: 'https://smart-infra-shield.base44.app', pages: ['/', '/map', '/assets', '/alerts', '/propshield'] },
};
const devices = {
  'ios-6.9': { viewport: { width: 440, height: 956 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148' },
  'android-phone': { viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36' },
};
fs.mkdirSync('screens', { recursive: true });
const report = [];
const browser = await chromium.launch();
// 1) spend both single-use tokens right away, keep the signed-in state
const states = {};
await Promise.all(Object.keys(apps).filter(a => tokens[a]).map(async (app) => {
  const ctx = await browser.newContext(devices['ios-6.9']); const page = await ctx.newPage();
  try {
    await page.goto(tokens[app], { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(6000);
    report.push(`signin ${app}: landed on ${page.url().replace(/ott=[^&]+/, 'ott=***')}`);
    states[app] = await ctx.storageState();
  } catch (e) { report.push(`signin FAIL ${app}: ${e.message.split('\n')[0]}`); }
  await ctx.close();
}));
// 2) screenshots
for (const [app, cfg] of Object.entries(apps)) for (const [dev, opts] of Object.entries(devices)) {
  if (!states[app]) continue;
  const ctx = await browser.newContext({ ...opts, storageState: states[app] }); const page = await ctx.newPage();
  let i = 1;
  for (const p of cfg.pages) {
    try {
      await page.goto(cfg.base + p, { waitUntil: 'networkidle', timeout: 45000 });
      await page.waitForTimeout(5000);
      const file = `screens/${app}_${dev}_${String(i).padStart(2,'0')}${p.replace(/\W+/g,'_')}.png`;
      await page.screenshot({ path: file });
      report.push(`${file}  url=${page.url()}`); i++;
    } catch (e) { report.push(`FAIL ${app} ${dev} ${p}: ${e.message.split('\n')[0]}`); }
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync('screens/REPORT.txt', report.join('\n') + '\n');
console.log(report.join('\n'));
