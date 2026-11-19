'use strict';
// LOGO ON EVERY PAGE (owner, 2026-11-19: the new logo "A, Blocks" on the website everywhere, the favicon too).
// In every page's header and footer:
//   - the mark is the three TAP blocks (drawn in tap_mark.js), inline so it can move; T and P take the page's navy;
//   - a thin line, then the name "TechAuditPros" in one colour, as outlines (no font to load; a screen reader still
//     reads "TechAuditPros"). A page holds the outline once: the footer's name points at the header's;
//   - only the mark moves: when the page opens the three blocks slide into place once, and the orange A lifts a
//     little when the logo is pointed at; people who ask their device for less motion get it still;
//   - the icon links carry ?v=3, so a browser that kept the old icon fetches the new one.
// It also still upgrades the two older logos it finds: the "TA" box (before 2026-10-15) and the laptop screen face
// (2026-10-15 to 2026-11-19).
// The favicon files, logoonly.svg (also the logo Google reads) and favicon.ico come from build_kit.js.
//
//   node scripts/brand/apply_logo.js           update the pages
//   node scripts/brand/apply_logo.js --check   only count what would change
//
// Safe to run again at any time (it only changes what is still old). Run it after any generator that writes a
// header from an old copy. archive/in-kerala-pre-film/index.html is included on purpose: in_kerala_film.js rebuilds
// /in/kerala/ from it, so it must carry the new logo too.
const fs = require('fs'), path = require('path');
const M = require('./tap_mark');

const ROOT = path.resolve(__dirname, '..', '..');
const CHECK = process.argv.includes('--check');
const SKIP = /^(archive|node_modules|\.git|scripts|test-results|playwright-report|tools)$/;
const EXTRA = ['archive/in-kerala-pre-film/index.html'];
const ICON_V = 3;

const TA_BOX = '<span class="logo-mark">TA</span>';
const NEW_MARK = '<span class="logo-mark tap-mark" aria-hidden="true"><svg viewBox="' + [M.TIGHT.x, M.TIGHT.y, M.TIGHT.w, M.TIGHT.h].join(' ')
  + '" focusable="false">' + M.parts('inline') + '</svg></span>';
const ANY_MARK_RE = /<span class="logo-mark tap-mark" aria-hidden="true"><svg[\s\S]*?<\/svg><\/span>/g;
// the name in a logo link: plain text, the two-colour split of 2026-10-15, or outlines already
const NAME_RE = /<span class="logo-text">(?:TechAuditPros|<span class="lt-t">Tech<\/span>AuditPros|<svg class="tap-word"[\s\S]*?<\/svg>)<\/span>/;
const newName = (first) => '<span class="logo-text">' + M.wordInline(first) + '</span>';

const CSS = [
  '<!-- brand-logo:start -->',
  '<style>',
  '/* the TAP blocks logo (scripts/brand/apply_logo.js): the mark, a thin line, the name as outlines; only the mark moves */',
  // mark and name on one row, the small tagline (where a page has one) under both: narrower than beside the mark, so the menu keeps its room
  '.header-logo{display:grid;grid-template-columns:auto 1fr;justify-content:start;align-items:center;column-gap:14px;row-gap:6px}',
  '.header-logo .header-logo-text-wrap{display:contents}',
  '.header-logo .logo-tagline{grid-column:1 / -1}',
  '@media (min-width:1200px){.header-logo .logo-tagline{white-space:nowrap}}',
  '/* the one page with a dark header and footer (/in/kerala/, body.kf): white blocks and a lighter line, like its white name */',
  'body.kf .header-logo .logo-mark.tap-mark{color:#fff}',
  'body.kf .header-logo .logo-mark.tap-mark::after{background:rgba(255,255,255,.3)}',
  '.header-logo .logo-mark.tap-mark{position:relative;width:74px;height:28px;margin-right:13px;background:none!important;border-radius:0!important;overflow:visible;color:var(--navy-deep,#0B2036)}',
  '.header-logo .logo-mark.tap-mark::after{content:"";position:absolute;right:-14px;top:50%;width:1px;height:30px;margin-top:-15px;background:var(--line-strong,#C3CDCA)}',
  '.tap-mark svg{display:block;width:100%;height:100%;overflow:visible}',
  '.header-logo .logo-text{display:block;color:var(--navy-deep,#0B2036);line-height:0}',
  '.header-logo .logo-text .tap-word{display:block;height:' + M.WORD_EM + 'em;width:auto;overflow:visible}',
  '.tap-mark .tm-a{transition:transform .25s cubic-bezier(.2,.8,.2,1)}',
  '.header-logo:hover .tap-mark .tm-a,.header-logo:focus-visible .tap-mark .tm-a{transform:translateY(-4px)}',
  '.site-header .tap-mark path,header .tap-mark path{animation:tm-in .5s cubic-bezier(.2,.8,.2,1) backwards}',
  '.site-header .tap-mark .tm-t,header .tap-mark .tm-t{--tm-x:0px;--tm-y:-12px;animation-delay:.2s}',
  '.site-header .tap-mark .tm-a,header .tap-mark .tm-a{--tm-x:0px;--tm-y:12px;animation-delay:.32s}',
  '.site-header .tap-mark .tm-p,header .tap-mark .tm-p{--tm-x:12px;--tm-y:0px;animation-delay:.44s}',
  '@keyframes tm-in{from{opacity:0;transform:translate(var(--tm-x),var(--tm-y))}to{opacity:1;transform:none}}',
  '@media (max-width:640px){.header-logo .logo-mark.tap-mark{width:58px;height:22px;margin-right:11px}.header-logo .logo-mark.tap-mark::after{right:-13px;height:24px;margin-top:-12px}}',
  '@media (prefers-reduced-motion:reduce){.tap-mark path{animation:none!important;transition:none!important}}',
  '</style>',
  '<!-- brand-logo:end -->'
];
const BLOCK_RE = /<!-- brand-logo:start -->[\s\S]*?<!-- brand-logo:end -->\r?\n?/;
const ICON_RE = /(<link href="[^"?]*?(?:favicon-(?:16|32|48|64)\.png|logoonly\.svg|apple-touch-icon\.png))(?:\?v=\d+)?(" rel="(?:icon|apple-touch-icon)")/g;
const TOUCH_RE = /<link (?:href="([^"]*?)favicon-64\.png" rel="apple-touch-icon"|rel="apple-touch-icon" href="([^"]*?)favicon-64\.png")\s*\/?>/g;

function pages() {
  const out = [];
  (function walk(d) {
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f), s = fs.statSync(p);
      if (s.isDirectory()) { if (!SKIP.test(f)) walk(p); } else if (f.endsWith('.html')) out.push(p);
    }
  })(ROOT);
  return out.concat(EXTRA.map((r) => path.join(ROOT, r)).filter((p) => fs.existsSync(p)));
}

const tally = { files: 0, marks: 0, names: 0, css: 0, touch: 0, iconv: 0 };
for (const file of pages()) {
  const before = fs.readFileSync(file, 'utf8');
  let h = before;
  const nl = h.includes('\r\n') ? '\r\n' : '\n';
  // the mark: the old "TA" box and the laptop screen face both become the TAP blocks
  const boxes = h.split(TA_BOX).length - 1;
  if (boxes) { h = h.split(TA_BOX).join(NEW_MARK); tally.marks += boxes; }
  h = h.replace(ANY_MARK_RE, function (m) { if (m === NEW_MARK) return m; tally.marks++; return NEW_MARK; });
  // the name: only inside a logo link that has the new mark (older blog templates keep their own style);
  // the first one on a page carries the outline, the others point at it
  let seen = 0;
  h = h.replace(/<a class="header-logo"[^>]*>[\s\S]*?<\/a>/g, function (a) {
    if (a.indexOf('tap-mark') < 0 || !NAME_RE.test(a)) return a;
    const b = a.replace(NAME_RE, newName(seen === 0));
    seen++;
    if (b !== a) tally.names++;
    return b;
  });
  if (h.indexOf('tap-mark') >= 0) {
    const block = CSS.join(nl) + nl;
    if (BLOCK_RE.test(h)) h = h.replace(BLOCK_RE, block);
    else {
      // before </head>; a page that never closes its head (quote/) gets it before its site_header block (outside it,
      // so a quote_header.js run cannot wipe it), else before <body> or its first <header>, still read as head
      const at = [/<\/head>/i, /<!-- site_header:start -->/, /<body[\s>]/i, /<header[\s>]/i].map((re) => h.search(re)).find((i) => i >= 0);
      if (at === undefined) throw new Error('no place for the logo styles in ' + file);
      h = h.slice(0, at) + block + h.slice(at); tally.css++;
    }
  }
  h = h.replace(TOUCH_RE, function (m, a, b) { tally.touch++; return '<link href="' + (a || b) + 'apple-touch-icon.png" rel="apple-touch-icon"/>'; });
  // the icon links carry ?v=<ICON_V>: a browser that kept the old favicon fetches the new one
  h = h.replace(ICON_RE, function (m, a, b) { const n = a + '?v=' + ICON_V + b; if (n !== m) tally.iconv++; return n; });
  if (h !== before) {
    tally.files++;
    if (!CHECK) fs.writeFileSync(file, h);
  }
}
console.log((CHECK ? '[check] ' : '') + 'pages changed: ' + tally.files + ' | marks: ' + tally.marks + ' | names: ' + tally.names
  + ' | style blocks added: ' + tally.css + ' | home-screen icon links: ' + tally.touch + ' | icon links refreshed: ' + tally.iconv);
