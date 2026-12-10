// Adds a "Keep reading" box of related guides to the older blog posts, so every guide is linked from
// several other pages (pages linked only from the blog hub are slow to be indexed).
// Run: node scripts/blog/related_box.js   (safe to run again; it rebuilds the box between its markers)
const fs = require('fs');
const hub = fs.readFileSync('blog/index.html', 'utf8');
const cards = [...hub.matchAll(/<a class="post-card"([^>]*)>([\s\S]*?)<\/a>/g)].map(m => {
  const at = k => (m[1].match(new RegExp(k + '="([^"]*)"')) || [])[1] || '';
  const title = ((m[2].match(/<h3[^>]*>([\s\S]*?)<\/h3>/) || [])[1] || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  return { url: at('href'), cat: at('data-cat'), title };
}).filter(c => c.url && c.title);
const STOP = new Set('a an the and or of for to in on with what is are how why your you it its vs from by do does at as that this guide explained 2026 india uk us usa canada uae australia'.split(' '));
const words = t => new Set(t.toLowerCase().replace(/&[a-z#0-9]+;/g, ' ').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP.has(w)));
cards.forEach((c, i) => { c.w = words(c.title); c.i = i; c.inb = 0; });
const SERVICE = { erp: ['/erp-software/', 'ERP software by TechAuditPros'], web: ['/website-design/', 'Website design by TechAuditPros'], seo: ['/seo-aeo-geo/', 'SEO, AEO and GEO by TechAuditPros'] };
const serviceFor = c => SERVICE[c.cat] || (/web|site|develop|software/i.test(c.title) && !/seo/i.test(c.title) ? SERVICE.web : SERVICE.seo);
const fileOf = u => { let p = u.replace(/^\//, ''); if (p.endsWith('/')) p += 'index.html'; return p; };
const CSS = '.tap-related{background:#F4F6F9;padding:52px 24px 60px}.tap-related-in{max-width:1100px;margin:0 auto}.tap-related h2{font-size:1.4rem;line-height:1.25;margin:0 0 6px;color:#0B2036}.tap-related p{margin:0 0 20px;color:#566B82;font-size:.95rem}.tap-related ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}.tap-related li{margin:0;padding:0}.tap-related a{display:block;height:100%;box-sizing:border-box;padding:16px 18px;border:1px solid #DCE3EB;border-radius:12px;background:#fff;color:#0B2036;text-decoration:none;font-weight:600;font-size:.98rem;line-height:1.35}.tap-related a:hover{border-color:#D9531E}.tap-related a span{display:block;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:#D9531E;margin-bottom:6px;font-weight:700}';
let done = 0; const skipped = [];
for (const c of cards) {
  const f = fileOf(c.url); if (!fs.existsSync(f)) { skipped.push(c.url + ' (no file)'); continue; }
  let h = fs.readFileSync(f, 'utf8');
  if (h.includes('rwx-')) continue;                                   // rich posts carry their own related list
  const pool = cards.filter(x => x.cat === c.cat && x.url !== c.url);
  const score = x => [...x.w].filter(w => c.w.has(w)).length;
  const picks = [];
  pool.slice().sort((a, b) => score(b) - score(a) || a.inb - b.inb || a.i - b.i).filter(x => score(x) > 0).slice(0, 2).forEach(x => picks.push(x));
  pool.filter(x => !picks.includes(x)).sort((a, b) => a.inb - b.inb || ((a.i - c.i + cards.length) % cards.length) - ((b.i - c.i + cards.length) % cards.length)).slice(0, 4 - picks.length).forEach(x => picks.push(x));
  picks.forEach(x => x.inb++);
  const sv = serviceFor(c); const nl = h.includes('\r\n') ? '\r\n' : '\n';
  let box = ['<!-- related:start -->', '<nav class="tap-related" aria-label="Related guides">', '<style>' + CSS + '</style>', '<div class="tap-related-in">', '<h2>Keep reading</h2>', '<p>More plain guides on the same subject, and the service behind them.</p>', '<ul>',
    ...picks.map(x => '<li><a href="' + x.url + '"><span>Guide</span>' + x.title + '</a></li>'), '<li><a href="' + sv[0] + '"><span>Service</span>' + sv[1] + '</a></li>', '</ul>', '</div>', '</nav>', '<!-- related:end -->'].join(nl) + nl;
  h = h.replace(/<!-- related:start -->[\s\S]*?<!-- related:end -->\r?\n?/, '');
  let at = h.lastIndexOf('<footer');
  if (at < 0) { const e = h.lastIndexOf('</article>'); at = e < 0 ? -1 : e + '</article>'.length; if (at > 0 && !/^\r?\n/.test(h.slice(at))) box = nl + box; else if (at > 0) { at += h.slice(at).match(/^\r?\n/)[0].length; } }   // older template: no footer, the box goes after the article
  if (at < 0) { skipped.push(c.url + ' (no footer or article)'); continue; }
  fs.writeFileSync(f, h.slice(0, at) + box + h.slice(at)); done++;
}
const low = cards.filter(x => x.inb < 2).map(x => x.url + ' (' + x.inb + ')');
console.log('related box written on ' + done + ' posts | skipped: ' + (skipped.join(', ') || 'none') + ' | guides receiving fewer than 2 new links: ' + (low.join(', ') || 'none'));
