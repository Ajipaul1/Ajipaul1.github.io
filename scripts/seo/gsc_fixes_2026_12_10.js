// Search Console pass of 10 Dec 2026: (1) old general addresses now land on the general service pages, not on the
// Canada pages, and the missing /au/seo-services/ address gets a redirect; (2) every page changed today gets today's
// date in the sitemap so Google comes back for it.  Run: node scripts/seo/gsc_fixes_2026_12_10.js  (safe to run again)
const fs = require('fs'), { execSync } = require('child_process');
const TODAY = '2026-12-10';
let v = fs.readFileSync('vercel.json', 'utf8'); const nl = v.includes('\r\n') ? '\r\n' : '\n';
const MOVE = { '/seo-aeo-geo/': ['white-label-seo-services-for-agencies', 'healthcare-seo-services', 'shopify-seo-company', 'technical-seo-audit', 'local-seo-services', 'international-seo', 'website-seo-audit', 'b2b-seo-strategy', 'off-page-seo', 'on-page-seo', 'seo-services'],
  '/website-design/': ['website-design-development'], '/erp-software/': ['saas-app-development'] };
let moved = 0;
for (const [dest, list] of Object.entries(MOVE)) for (const s of list) {
  const re = new RegExp('("source": "/' + s + '(?:/|/\\(\\.\\*\\))?",\\r?\\n\\s*"destination": ")[^"]*(")', 'g');
  v = v.replace(re, (m, a, b) => { if (!m.includes('"' + dest + '"')) moved++; return a + dest + b; });
}
let added = 0;
if (!v.includes('"/au/seo-services"')) {
  const block = ['', '/', '/(.*)'].map((x) => ['    {', '      "source": "/au/seo-services' + x + '",', '      "destination": "/seo-aeo-geo/",', '      "permanent": true', '    },'].join(nl)).join(nl) + nl;
  const at = v.indexOf('    {', v.indexOf('"redirects"')); v = v.slice(0, at) + block + v.slice(at); added = 3;
}
JSON.parse(v); fs.writeFileSync('vercel.json', v);
const changed = execSync('git diff --name-only', { encoding: 'utf8' }).split(/\r?\n/).filter((f) => f.endsWith('.html'));
let sm = fs.readFileSync('sitemap.xml', 'utf8'), dated = 0;
for (const f of changed) {
  const url = 'https://techauditpros.com/' + f.replace(/(^|\/)index\.html$/, '$1');
  const re = new RegExp('(<loc>' + url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '</loc><lastmod>)[^<]*(</lastmod>)');
  if (re.test(sm)) { sm = sm.replace(re, '$1' + TODAY + '$2'); dated++; }
}
fs.writeFileSync('sitemap.xml', sm);
console.log('redirects re-pointed: ' + moved + ' | redirects added: ' + added + ' | sitemap dates set to ' + TODAY + ': ' + dated + ' of ' + changed.length + ' changed pages');
