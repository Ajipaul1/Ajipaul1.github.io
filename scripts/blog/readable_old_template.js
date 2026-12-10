// The 12 oldest blog posts were drawn for a dark page. The page is white now, so their title, headings and bold words
// were white on white (found 10 Dec 2026 with PageSpeed "contrast" and a live picture). This adds a small style block
// that makes them dark and readable.  Run: node scripts/blog/readable_old_template.js   (safe to run again)
const fs = require('fs');
const CSS = ['.blog-post-content h1,.blog-post-content h4{color:#0B2036 !important}', '.blog-post-body{color:#42546A}',
  '.blog-post-body h2,.blog-post-body h3,.blog-post-body strong,.blog-post-body th{color:#0B2036}', '.blog-post-body h3{font-size:1.25rem;margin:28px 0 10px}',
  '.blog-post-meta-strip{color:#566B82}', '.blog-post-header{border-bottom-color:#E3E8EF}', '.blog-post-header>span{color:#0F766E !important}',
  '.blog-post-body a{color:#4338CA !important}', '.blog-post-body blockquote,.blog-post-body p[style*="--text-secondary"]{color:#42546A !important}',
  '.blog-post-content [style*="var(--border-light)"]{border-color:#E3E8EF !important}', '.blog-post-content .table-of-contents{background:#F4F6F9 !important}', '@media(max-width:768px){.main-header-bar .desktop-nav{display:none}}'].join('');
const files = fs.readdirSync('blog').filter((f) => f.endsWith('.html')).map((f) => 'blog/' + f).filter((f) => /class="blog-post-content"/.test(fs.readFileSync(f, 'utf8')));
let n = 0;
for (const f of files) {
  let h = fs.readFileSync(f, 'utf8'); const nl = h.includes('\r\n') ? '\r\n' : '\n';
  h = h.replace(/<style id="tap-readable">[\s\S]*?<\/style>\r?\n?/, '');
  const at = h.indexOf('</head>'); if (at < 0) throw new Error(f + ': no head');
  h = h.slice(0, at) + '<style id="tap-readable">' + CSS + '</style>' + nl + h.slice(at);
  fs.writeFileSync(f, h); n++;
}
console.log('readable colours set on ' + n + ' old posts: ' + files.map((f) => f.slice(5, -5)).join(', '));
