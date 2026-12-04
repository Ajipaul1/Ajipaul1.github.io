// Puts the company tagline in the footer of every served page (idempotent). A post-pass: run it again after any
// generator that rewrites pages.   node scripts/seo/add_tagline.js
// The tagline (owner's choice, 4 Dec 2026): "Get found. Sell more. Run smarter." Use it word for word everywhere.
// - Pages whose footer ends with the older line "Built with care in India for the world": that line becomes the tagline.
// - Other pages with the shared footer: the tagline is added as the last line of the footer's bottom row.
// - The homepage carries the tagline in its own footer design and is left alone.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const TAGLINE = 'Get found. Sell more. Run smarter.';
const OLD = '<p>Built with care in India for the world</p>';
const NEW = '<p>' + TAGLINE + '</p>';
const NOT_SERVED = /^(archive|scripts|ai_context|scratch|supabase)\//;
const pages = execSync('git ls-files "*.html"', { cwd: ROOT, encoding: 'utf8' }).split(/\r?\n/).filter((f) => f && !NOT_SERVED.test(f));

let swapped = 0, added = 0, already = 0, noFooter = 0;
for (const f of pages) {
  const file = path.join(ROOT, f);
  const html = fs.readFileSync(file, 'utf8');
  if (html.includes(TAGLINE)) { already++; continue; }
  if (html.includes(OLD)) { fs.writeFileSync(file, html.split(OLD).join(NEW)); swapped++; continue; }
  const row = html.indexOf('class="footer-bottom"');
  const end = row < 0 ? -1 : html.indexOf('</div>', row);
  const lastP = end < 0 ? -1 : html.lastIndexOf('</p>', end);
  if (lastP < row || lastP < 0) { noFooter++; continue; }
  const eol = html.includes('\r\n') ? '\r\n' : '\n';
  const lineStart = html.lastIndexOf('\n', html.lastIndexOf('<p', lastP)) + 1;
  const indent = (html.slice(lineStart).match(/^[ \t]*/) || [''])[0];
  const at = lastP + 4;
  fs.writeFileSync(file, html.slice(0, at) + eol + indent + NEW + html.slice(at));
  added++;
}
console.log(`pages ${pages.length} · old line replaced ${swapped} · tagline added ${added} · already there ${already} · no shared footer ${noFooter}`);
