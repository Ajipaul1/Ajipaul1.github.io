// Wraps each blog post's <article> in <main>, so screen readers, Google and AI crawlers can tell the article from the
// menu and footer (PageSpeed finding of 10 Dec 2026: "Document does not have a main landmark").
// Run: node scripts/blog/main_landmark.js   (safe to run again)
const fs = require('fs');
const files = [...fs.readdirSync('blog').filter((f) => f.endsWith('.html') && f !== 'index.html').map((f) => 'blog/' + f),
  ...fs.readdirSync('blog', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => 'blog/' + d.name + '/index.html').filter((f) => fs.existsSync(f))];
let done = 0; const skipped = [];
for (const f of files) {
  let h = fs.readFileSync(f, 'utf8'); if (/<main[\s>]/.test(h) || /role="main"/.test(h)) continue;
  const nl = h.includes('\r\n') ? '\r\n' : '\n';
  const opens = [...h.matchAll(/<article[\s>]/g)], closes = [...h.matchAll(/<\/article>/g)];
  const cssMain = /(^|[\s,}>+~])main\s*[{,.:#\[]/.test((h.match(/<style[\s\S]*?<\/style>/g) || []).join(' '));
  if (opens.length !== 1 || closes.length !== 1 || cssMain) { skipped.push(f + (cssMain ? ' (has its own main styles)' : ' (' + opens.length + ' articles)')); continue; }
  const a = opens[0].index, b = closes[0].index + '</article>'.length;
  h = h.slice(0, a) + '<main id="main">' + nl + h.slice(a, b) + nl + '</main>' + h.slice(b);
  fs.writeFileSync(f, h); done++;
}
console.log('main landmark added on ' + done + ' posts | skipped: ' + (skipped.length ? skipped.join(', ') : 'none'));
