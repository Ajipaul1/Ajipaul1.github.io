'use strict';
// Duplicate-text check: how much of a page's own text (inside <main>, or the body without menu and footer)
// also stands word for word on other pages of the site. Run it before any new page goes live.
//   node scripts/seo/duplicate_check.js in/website-design-kochi erp-software      (named pages, no leading slash needed)
//   node scripts/seo/duplicate_check.js --all                                     (every page, worst first)
//   add --show to list the repeated and the unique blocks of the named pages
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..').split(path.sep).join('/');
const args = process.argv.slice(2), SHOW = args.includes('--show'), ALL = args.includes('--all');
const SKIP = ['node_modules', 'archive', 'scripts', 'tools', 'ai_context', 'assets', 'api', 'tyre-erp', 'oneiro-interiors', 'app', 'kit'];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  if (e.name.startsWith('.') || SKIP.includes(e.name)) return [];
  const p = d + '/' + e.name; return e.isDirectory() ? walk(p) : (e.name.endsWith('.html') ? [p] : []);
});
const blocks = (file) => {
  let h = fs.readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<svg[\s\S]*?<\/svg>/g, ' ');
  const m = h.match(/<main[\s\S]*?<\/main>/i); h = m ? m[0] : (h.match(/<body[\s\S]*<\/body>/i) || [h])[0];
  h = h.replace(/<header[\s\S]*?<\/header>|<footer[\s\S]*?<\/footer>|<nav[\s\S]*?<\/nav>|<dialog[\s\S]*?<\/dialog>/gi, ' ');
  return h.replace(/<\/?(p|li|h[1-6]|div|section|summary|details|td|th|tr|figcaption|blockquote|dt|dd|br|a|button|span)[^>]*>/gi, (t) => (/^<\/?(a|span)/i.test(t) ? '' : '\n'))
    .replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;|&#160;/g, ' ').replace(/&[a-z#0-9]+;/g, ' ')
    .split('\n').map((s) => s.replace(/\s+/g, ' ').trim()).filter((s) => s.split(' ').length >= 6);
};
const rel = (f) => f.replace(ROOT, '').replace(/index\.html$/, '');
const all = walk(ROOT), index = new Map(), cache = new Map();
for (const f of all) { const bs = blocks(f); cache.set(f, bs); for (const b of new Set(bs)) { if (!index.has(b)) index.set(b, new Set()); index.get(b).add(f); } }
const measure = (f) => {
  let words = 0, dup = 0; const by = {}, uniq = [], rep = [];
  for (const b of cache.get(f)) {
    const w = b.split(' ').length; words += w;
    const others = [...index.get(b)].filter((p) => p !== f);
    if (others.length) { dup += w; rep.push(b); for (const o of others) by[rel(o)] = (by[rel(o)] || 0) + w; } else uniq.push(b);
  }
  return { page: rel(f), words, dup, pct: words ? Math.round(100 * dup / words) : 0, top: Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 3), uniq, rep };
};
if (ALL) {
  const rows = all.map(measure).filter((r) => r.words >= 80).sort((a, b) => b.pct - a.pct || b.dup - a.dup);
  const over = (n) => rows.filter((r) => r.pct >= n).length;
  console.log(`pages checked: ${rows.length} | 50% or more repeated: ${over(50)} | 30% or more: ${over(30)} | under 10%: ${rows.filter((r) => r.pct < 10).length}`);
  for (const r of rows.slice(0, 30)) console.log(`${String(r.pct).padStart(3)}%  ${String(r.words).padStart(5)} words  ${r.page}   <- ${r.top.slice(0, 2).map(([p, w]) => p + ' ' + w).join(' ; ')}`);
} else {
  for (const a of args.filter((x) => !x.startsWith('--'))) {
    const f = ROOT + '/' + a.replace(/^\/+|\/+$/g, '') + (a.endsWith('.html') ? '' : '/index.html');
    if (!cache.has(f)) { console.log('not found: ' + a); continue; }
    const r = measure(f);
    console.log(`\n${r.page}\n  words in the page body: ${r.words} | repeated word for word elsewhere: ${r.dup} (${r.pct}%)\n  shares most with: ${r.top.map(([p, w]) => p + ' ' + w).join(' ; ') || 'nothing'}`);
    if (SHOW) { console.log('  UNIQUE:'); r.uniq.forEach((u) => console.log('   + ' + u.slice(0, 140))); console.log('  REPEATED:'); r.rep.forEach((u) => console.log('   = ' + u.slice(0, 140))); }
  }
}
