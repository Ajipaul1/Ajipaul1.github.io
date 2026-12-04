// One public address everywhere: "Kochi, Kerala, India" (owner's choice, 4 Dec 2026: asked whether to keep the
// street address in the page data or to show the city only, he chose the city only).
// Idempotent: run it again after any generator that rewrites pages.
//   node scripts/seo/one_address.js            changes the files and prints what is left
//   node scripts/seo/one_address.js --check    changes nothing
// In the page data every PostalAddress of ours becomes Kochi / Kerala / IN, with no street and no postal code.
// In the text the footer line, the contact block, the quote page (and its PDF) and a few sentences that named the
// registered town now say Kochi. District names used as places we serve are left alone.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const CHECK = process.argv.includes('--check');
const NOT_SERVED = /^(archive|scripts|ai_context|scratch|supabase|\.agents|\.qodo|\.github)\//;
const RULES = [
  ['footer line', /&middot; Ernakulam, Kerala 686671, India<\/p>/g, '&middot; Kochi, Kerala, India</p>'],
  ['contact block', /<p>📍 Tholanikunnel House, Ayankara, Pothanicad<br\/>Kothamangalam, Ernakulam, Kerala 686671, India<\/p>/g, '<p>📍 Kochi, Kerala, India</p>'],
  ['quote page', /<b>TechAuditPros<\/b> &middot; Tholanikunnel House, Ayankara, Pothanicad, Kothamangalam, Kerala 686671<br>/g, '<b>TechAuditPros</b> &middot; Kochi, Kerala, India<br>'],
  ['quote PDF', /'TechAuditPros  -  Tholanikunnel House, Ayankara, Pothanicad, Kothamangalam, Kerala 686671'/g, "'TechAuditPros  -  Kochi, Kerala, India'"],
  ['answer: where we are', /TechAuditPros is registered at Kothamangalam in Ernakulam district, the same district as Kochi, so a meeting in Kochi city is a drive rather than a flight\./g, 'TechAuditPros is based in Kochi, Kerala, so a meeting in Kochi city is easy to arrange.'],
  ['registered in the district', /Registered in Ernakulam district, Kerala/g, 'Based in Kochi, Kerala'],
  ['based in the district', /Based in Ernakulam district, Kerala/g, 'Based in Kochi, Kerala'],
  ['a business in the district', /a business in Ernakulam district, Kerala/g, 'a business in Kochi, Kerala'],
  ['built in the district', /built in Ernakulam district, Kerala, India/g, 'built in Kochi, Kerala, India'],
  ['an Ernakulam team', /by an Ernakulam team\./g, 'by a Kochi team.'],
  ['from the district', /makes the fixes itself, from Ernakulam district\./g, 'makes the fixes itself, from Kochi.'],
];
const LEFT = /Tholanikunnel|Pothanicad|Kothamangalam|Ayankara|686671|"streetAddress"|"postalCode"/i;

const tracked = execSync('git ls-files', { cwd: ROOT, encoding: 'utf8' }).split(/\r?\n/).filter(Boolean);
const files = tracked.filter((f) => !NOT_SERVED.test(f) && /\.(html|js|txt|xml|md)$/.test(f) && !/^(CLAUDE|README)\.md$/.test(f) && f !== 'outreach_templates.txt' && f !== 'api/_knowledge.js');
const counts = {}; let changedFiles = 0; const left = [];
const hit = (k) => { counts[k] = (counts[k] || 0) + 1; };
function fix(node) {
  let changed = false;
  if (Array.isArray(node)) { for (const x of node) if (fix(x)) changed = true; return changed; }
  if (!node || typeof node !== 'object') return false;
  if (node['@type'] === 'PostalAddress' && (/Tholanikunnel|Pothanicad|Ayankara/i.test(node.streetAddress || '') || /Kothamangalam/i.test(node.addressLocality || '') || node.postalCode === '686671')) {
    delete node.streetAddress; delete node.postalCode; node.addressLocality = 'Kochi'; node.addressRegion = 'Kerala'; if (!node.addressCountry) node.addressCountry = 'IN';
    hit('address in the data'); changed = true;
  }
  for (const k of Object.keys(node)) if (fix(node[k])) changed = true;
  return changed;
}
for (const f of files) {
  const file = path.join(ROOT, f);
  const before = fs.readFileSync(file, 'utf8');
  const eol = before.includes('\r\n') ? '\r\n' : '\n';
  let s = before;
  for (const [what, re, to] of RULES) s = s.replace(re, () => { hit(what); return to; });
  if (/\.html$/.test(f)) s = s.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, body, z) => {
    let data; try { data = JSON.parse(body); } catch (e) { left.push(f + ': a data block does not read as data'); return m; }
    if (!fix(data)) return m;
    const indent = (body.match(/\n([ \t]*)\S/) || [, ''])[1];
    return a + eol + JSON.stringify(data, null, 2).split('\n').map((l) => indent + l).join(eol) + eol + indent + z;
  });
  if (s !== before) { changedFiles++; if (!CHECK) fs.writeFileSync(file, s); }
  (CHECK ? before : s).split(/\r?\n/).forEach((line, i) => { if (LEFT.test(line)) left.push(f + ':' + (i + 1) + ': ' + line.trim().slice(0, 190)); });
}
console.log((CHECK ? 'CHECK ONLY. ' : '') + 'files looked at ' + files.length + ' · files ' + (CHECK ? 'that would change ' : 'changed ') + changedFiles);
console.log(Object.entries(counts).map(([k, v]) => k + ' ' + v).join(' · ') || 'no rule matched');
console.log('lines still to look at: ' + left.length);
left.slice(0, 30).forEach((l) => console.log(l));
