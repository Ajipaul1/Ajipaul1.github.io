// Screens of the demos and the share cards, for the pages under /demo/.  node scripts/demos/shots.js [shots|cards]
// Needs the local server of the site on http://localhost:8935 and the ChatGPT cover pictures in D:/Projects/_tools/demo-pictures/gpt.
const { chromium } = require('D:/Projects/GitHub/Ajipaul1.github.io/scripts/verify/node_modules/playwright-core');
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const REPO = path.resolve(__dirname, '..', '..').replace(/\\/g, '/'), OUT = REPO + '/assets/images/demo/', B = 'http://localhost:8935/demo/', G = 'D:/Projects/_tools/demo-pictures/gpt/';
const ff = a => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a]);
const SHOTS = {
  'hotel-management-software': { tz: 'Asia/Kolkata', s: { poster: 'desk', calendar: 'calendar', stock: 'stock', bill: async p => { await p.evaluate(() => { K.go('desk'); document.querySelector('[data-act=bill]').click(); }); } } },
  'quotation-software': { tz: 'Europe/London', s: { poster: 'board', calls: 'calls', make: async p => { await p.evaluate(() => { K.go('make'); ['k1', 'k2', 'k2', 'k3', 'k8'].forEach(k => document.querySelector('[data-act=qty][data-p=' + k + ']').click()); }); },
    customer: async (p, c) => { const [q] = await Promise.all([c.waitForEvent('page'), p.evaluate(() => { K.go('board'); document.querySelector('.kc[data-st=sent] .kd').click(); document.querySelector('[data-act=cust]').click(); })]); await q.waitForLoadState('load'); await q.waitForTimeout(700); return q; } } },
};
const CARDS = { 'hotel-management-software': ['tapdemo-h4.png', 'LIVE DEMO', 'Every room,|every bill,|one screen.', 'dark', '40%'], 'quotation-software': ['tapdemo-q4.png', 'LIVE DEMO', 'Say the price|while they are|still listening.', 'dark', '40%'] };
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Users/marke/AppData/Local/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe', headless: true, args: ['--disable-gpu', '--allow-file-access-from-files'] });
  const tmp = path.resolve('_shot.png');
  if (process.argv[2] !== 'cards') for (const [slug, o] of Object.entries(SHOTS)) {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.25, timezoneId: o.tz }), p = await c.newPage();
    p.on('pageerror', e => console.log('ERR', slug, e.message));
    for (const [name, go] of Object.entries(o.s)) {
      await p.goto(B + slug + '/app/', { waitUntil: 'load' }); await p.evaluate(() => { K.close(); K.draw(); }); let pg = p;
      if (typeof go === 'string') await p.evaluate(g => K.go(g), go); else pg = (await go(p, c)) || p;
      await pg.evaluate(() => { document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }); const t = document.getElementById('toasts'); if (t) t.innerHTML = ''; return document.fonts.ready; }); await pg.waitForTimeout(900);
      await pg.screenshot({ path: tmp }); ff(['-i', tmp, '-vf', 'scale=1440:900:flags=lanczos', '-c:v', 'libwebp', '-quality', '86', OUT + slug + '-' + name + '.webp']); console.log(slug, name); if (pg !== p) await pg.close();
    }
    await c.close();
  }
  if (process.argv[2] !== 'cards') { const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.25 }); await p.goto(B + 'tyre-erp/', { waitUntil: 'load' }); await p.waitForTimeout(1500); await p.screenshot({ path: tmp }); ff(['-i', tmp, '-vf', 'scale=1440:900:flags=lanczos', '-c:v', 'libwebp', '-quality', '86', OUT + 'tyre-erp-card.webp']); await p.close(); }
  if (process.argv[2] !== 'shots') {
    const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1.5 });
    for (const [slug, [png, k, t, tone, y]] of Object.entries(CARDS).concat([['live-demos', [null, 'LIVE DEMOS', 'Business software|you can open|and try.', 'light', '']]])) {
      const c = tone === 'light' ? '#fff' : '#0E2036', url = f => `url('file:///${f}')`;
      const bg = png ? `<div style="position:absolute;top:0;left:255px;width:945px;height:630px;background:${url(G + png)} 0 0/945px 630px"></div><div style="position:absolute;top:0;left:0;width:256px;height:630px;transform:scaleX(-1);background:${url(G + png)} 0 0/945px 630px"></div>` : `<div class=bg style="background:#0B2036"></div><img class=s1 src="file:///${OUT}hotel-management-software-poster.webp"><img class=s2 src="file:///${OUT}quotation-software-poster.webp">`;
      const h = `<!doctype html><meta charset=utf-8><style>@font-face{font-family:O;src:url('file:///D:/Projects/_tools/tap-blog-kit/film1/Outfit-SemiBold.ttf')}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;font-family:O;color:${c};position:relative}.bg{position:absolute;inset:0}.s1,.s2{position:absolute;width:760px;border-radius:14px}.s1{left:640px;top:52px}.s2{left:720px;top:330px}
.t{position:absolute;left:54px;top:44px}.l{display:flex;align-items:center;gap:13px}.l svg{height:32px}.l i{width:2px;height:30px;background:currentColor;opacity:.3}.l b{font-size:28px;font-weight:600}.k{margin-top:40px;font-size:21px;letter-spacing:.2em;color:${tone === 'light' ? '#FFD9A8' : '#B8400F'}}h1{margin-top:12px;font-size:64px;line-height:1.04;letter-spacing:-1.4px;font-weight:600;white-space:nowrap}</style>${bg}
<div class=t><div class=l><svg viewBox="0 0 126 48"><path fill="currentColor" d="M0 0H44V14H29V48H15V14H0Z"/><path fill="#E8612C" d="M42 48L66 0L90 48H74L66 32L58 48Z"/><path fill="currentColor" d="M97 0H111A15 15 0 0 1 111 30V48H97Z"/></svg><i></i><b>TechAuditPros</b></div><div class=k>${k}</div><h1>${t.split('|').join('<br>')}</h1></div>`;
      const f = path.resolve('_card.html'); fs.writeFileSync(f, h); await p.goto('file:///' + f.replace(/\\/g, '/')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); await p.screenshot({ path: tmp });
      ff(['-i', tmp, '-vf', 'scale=1200:630:flags=lanczos', '-q:v', '2', OUT + slug + '-share.jpg']); console.log(slug, 'card', await p.evaluate(() => Math.round(document.querySelector('h1').getBoundingClientRect().right))); fs.unlinkSync(f);
    }
  }
  if (fs.existsSync(tmp)) fs.unlinkSync(tmp); await b.close();
})();
