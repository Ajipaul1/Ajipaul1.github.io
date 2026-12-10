// Six pages have a dark card whose heading kept the dark text colour, so it could not be read (full-site contrast scan,
// 10 Dec 2026). This makes those headings white.  Run: node scripts/seo/fix_dark_card_headings.js   (safe to run again)
const fs = require('fs');
const FIX = { 'ae/abu-dhabi/index.html': '.ads .col.yes h3', 'ae/erp/index.html': '.e5s .tp.hi h3', 'ae/erp/automotive/index.html': '.e7s.dark .tp h3',
  'ae/erp/construction/index.html': '.e6s.dark .tp h3', 'in/kolkata/index.html': '.kol .kol-col.r h3', 'in/mumbai/index.html': '.mum .mum-drawer.hi h3' };
for (const [f, sel] of Object.entries(FIX)) {
  let h = fs.readFileSync(f, 'utf8'); const nl = h.includes('\r\n') ? '\r\n' : '\n';
  h = h.replace(/<style id="tap-dark-h3">[\s\S]*?<\/style>\r?\n?/, '');
  const at = h.indexOf('</head>'); if (at < 0) throw new Error(f + ': no head');
  h = h.slice(0, at) + '<style id="tap-dark-h3">' + sel + '{color:#fff}</style>' + nl + h.slice(at);
  fs.writeFileSync(f, h); console.log(f + ' -> ' + sel);
}
