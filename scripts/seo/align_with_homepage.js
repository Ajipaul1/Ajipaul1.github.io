// Makes every page say the same about the company as the homepage (owner, 4 Dec 2026: "every page on the site should
// align with the information on the homepage ... every information should be the same everywhere").
// His answers the same day: no prices of ours anywhere; the button is "Start a Project" everywhere (no "free"
// offers); remove "GST-registered" and the GSTIN; the line under the logo is "Software . Web . Marketing".
// Idempotent: run it again after any generator that rewrites pages.
//   node scripts/seo/align_with_homepage.js            changes the files, prints counts and the lines still to look at
//   node scripts/seo/align_with_homepage.js --check    changes nothing
// Not touched on purpose: page titles and main headings (each page's own search words), and price ranges inside the
// blog guides that describe the market, not our prices.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const CHECK = process.argv.includes('--check');
const NOT_SERVED = /^(archive|scripts|ai_context|scratch|supabase|demo|\.agents|\.qodo|\.github)\//;
const TAGLINE = 'Get found. Sell more. Run smarter.';
const ABOUT = 'TechAuditPros is an AI-first tech consultancy that builds custom ERP software, designs and develops websites, and grows businesses in search with SEO, AEO and GEO. Based in Kochi, India, working with businesses worldwide.';
const FOOT = '<p>TechAuditPros is an AI-first tech consultancy. We build software, design websites and grow brands, so technology works for your business.</p>';
const BAR = 'AI-first tech consultancy &bull; ERP software &bull; Website design &bull; SEO, AEO &amp; GEO';
const OLD_TITLE = 'TechAuditPros | Your Dedicated Offshore Technical SEO &amp; Web Team';

const RULES = [
  ['logo line', /<span class="logo-tagline">(?!Software &bull; Web &bull; Marketing<)[^<]*<\/span>/g, '<span class="logo-tagline">Software &bull; Web &bull; Marketing</span>'],
  ['logo line, older pages', />Your Dedicated Offshore Technical Team<\/span>/g, '>Software &bull; Web &bull; Marketing</span>'],
  ['footer text', /<p>Your dedicated offshore technical team\. We run your ERP, web development and SEO operations every month so you don't have to\.<\/p>/g, FOOT],
  ['top bar', /Live shipyard ERP in Kerala &bull; GST-registered in India/g, BAR],
  ['button', /Book a Free Strategy Call/g, 'Start a Project'],
  ['button, in a sentence', /Book a free strategy call/g, 'Start a project'],
  ['button: audit', /(?:Get|Request) Free Audit/g, 'Start a Project'],
  ['heading: audit form', /Request Your Free Technical Audit/g, 'Start a Project'],
  ['footer: GSTIN', / &middot; GSTIN 32CXYPP6750P1ZC/g, ''],
  ['rotating line: GST', /\r?\n[ \t]*'GST-Registered in Kerala, India',?/g, ''],
  ['rotating line: AI-first', /'AI-Native Engineering Team — /g, "'AI-First Tech Consultancy — "],
  ['rotating word: AI-first', /'AI-Native Web Development\.'/g, "'AI-First Web Development.'"],
  ['figure: GST', /<div class="trust-item"><span class="num">GST<\/span><span class="lbl">Registered business, Kerala<\/span><\/div>/g, ''],
  ['figure: GST, list', /<li><b>GST<\/b> (?:<span>)?registered in Kerala(?:<\/span>)?<\/li>/g, ''],
  ['description: GST invoiced', /, GST invoiced/g, ''],
  ['description: rupees with GST', /invoiced in rupees with GST, /g, 'invoiced in rupees, '],
  ['package section', /[ \t]*(?:<!-- offers_v1:start -->\s*)?<section class="ofr-section ofr-mini" id="offers"[\s\S]*?<\/section>\s*(?:<!-- offers_v1:end -->)?\r?\n/g, ''],
  ['wording: AI-first', /AI-native/g, 'AI-first'],
  ['wording: AI-First', /AI-Native/g, 'AI-First'],
  ['wording: offshore team', /TechAuditPros is an offshore, AI-first technical team based in Kochi/g, 'TechAuditPros is an AI-first tech consultancy based in Kochi'],
  ['GST: in brackets', / \(GSTIN 32CXYPP6750P1ZC\)/g, ''],
  ['GST: registered sentence', / The business is registered for GST in Ernakulam district\./g, ''],
  ['GST: public footprint', / and a GST registration anyone can check: GSTIN 32CXYPP6750P1ZC, Ernakulam, Kerala\./g, '.'],
  ['GST: registered business', /a GST-registered business/g, 'a business'],
  ['GST: registered in', /GST-registered in Ernakulam district/g, 'Based in Ernakulam district'],
  ['GST: figure', /<div class="trust-item"><span class="num">GSTIN<\/span><span class="lbl">32CXYPP6750P1ZC, Kerala<\/span><\/div>/g, ''],
  ['free call', /With a free call in your morning\./g, 'With a call in your morning.'],
  ['scope and quote', /then send a written scope with a fixed price or a monthly fee\./g, 'then send a written scope and a quote.'],
  ['heading: free call', /<h4>Free Strategy Call<\/h4>/g, '<h4>Start a Project</h4>'],
  ['UK answer: fee', /ERP, web and search work are scoped on a call and put in writing as one agreed monthly fee in pounds[^<"]*/g, 'ERP, web and search work are scoped on a call and quoted in writing before anything starts.'],
  ['US: price line', /[ \t]*<li>Two fixed prices in writing: US\$4,500 site, US\$7,500 \+ US\$750\/mo ERP<\/li>\r?\n/g, ''],
  ['US: 30 days', /<span>30 days &middot; US\$7,500 \+ \$750\/mo<\/span>/g, '<span>30 days</span>'],
  ['US: 14 days', /<span>14 days &middot; US\$4,500<\/span>/g, '<span>14 days</span>'],
  ['US: price question on the page', /[ \t]*<div class="faq-item">\s*<button class="faq-trigger"><span>What do your fixed prices include, in US dollars\?<\/span>[^\n]*\n[^\n]*<div class="faq-content">[^\n]*<\/div>\s*<\/div>\r?\n/g, ''],
  ['Canada: price line', /<li>Fixed-price packages, or a flat retainer from \$1,200\/mo &mdash; no long contracts<\/li>/g, '<li>Quoted in writing before anything starts &mdash; no long contracts</li>'],
  ['heading: free consultation', /<h2>Get Your Free Consultation<\/h2>/g, '<h2>Start a Project</h2>'],
  ['free call before you commit', /Get a free strategy call before you commit to either model/g, 'Talk to us before you commit to either model'],
  ['free call below', /that's precisely what the free strategy call below is for\./g, "that's precisely what the call below is for."],
  ['homepage: company description in the data', /"description": "TechAuditPros builds custom ERP software, websites and SEO \(including AEO and GEO\) for businesses in the United States, Canada, Australia, the UAE, India and the UK, from Ernakulam, Kerala, India\."/g, '"description": "' + ABOUT + '"'],
  ['US: two prices sentence', / Two prices are fixed: a <strong>14-day website for US\$4,500<\/strong> and a <strong>30-day ERP for US\$7,500 plu[^<]*<\/strong>, both held until 31 March 2027\./g, ''],
  ['US: price date figure', /<div class="number-stat-item"><div class="num">31 Mar 2027<\/div><div class="label">Both fixed US-dollar prices are held until<\/div><\/div>/g, ''],
  ['US: rotating line', /\r?\n[ \t]*'Fixed US-Dollar Prices to 31 Mar 2027',?/g, ''],
  ['US: description', /Fixed US-dollar prices, no lock-in\./g, 'Quoted in writing, no lock-in.'],
  ['quote page: line under the name', /<span class="tag">Your Dedicated Offshore Technical Team &middot; India<\/span>/g, '<span class="tag">Software &middot; Web &middot; Marketing</span>'],
  ['quote PDF: line under the name', /doc\.text\('YOUR DEDICATED OFFSHORE TECHNICAL TEAM  -  INDIA'/g, "doc.text('SOFTWARE  -  WEB  -  MARKETING'"],
  ['quote PDF: GSTIN', /  -  GSTIN 32CXYPP6750P1ZC'/g, "'"],
];
const PAGE_RULES = {
  'api/tap-chat.js': [
    ['chat: who we are', 'You are TAP Assistant, the warm, sharp chat assistant on the website of TechAuditPros, a dedicated offshore technical team in Kochi, Kerala, India.', 'You are the TAP Sales Assistant, the warm, sharp chat assistant on the website of TechAuditPros, an AI-first tech consultancy in Kochi, Kerala, India. Its tagline is "' + TAGLINE + '".'],
    ['chat: no prices', /Most work is custom-quoted\.[^\n]*/, 'Never state a price, a fee or a monthly amount for our work, even if a website passage shows one: every job is quoted in writing after the team has understood the business.'],
    ['chat: next steps', '- Good next steps: book a free strategy call, the Get a quote page, or WhatsApp.', '- Good next steps: start a project through the enquiry form on the homepage, the Get a quote page, or WhatsApp. Never call anything "free".'],
  ],
};
// keys that carry a price of ours in the page data
const PRICE_KEYS = new Set(['price', 'priceCurrency', 'priceValidUntil', 'priceSpecification', 'lowPrice', 'highPrice', 'priceRange']);
const LEFT = /free (?:strategy|audit|consult)|Free Audit|offshore|AI-native|GST-?registered|registered for GST|GSTIN|taxID|"price"|ofr-|14-Day Site|30-Day System|fixed[- ]price|fixed fee|US\$ ?4,500|US\$ ?7,500/i;

function walk(node, hit) {                                   // returns true when something changed
  let changed = false;
  if (Array.isArray(node)) { for (const x of node) if (walk(x, hit)) changed = true; return changed; }
  if (!node || typeof node !== 'object') return false;
  for (const k of Object.keys(node)) {
    if (k === 'taxID') { delete node[k]; hit('data: tax number'); changed = true; continue; }
    if (PRICE_KEYS.has(k) && (node['@type'] === 'Offer' || node['@type'] === 'AggregateOffer' || node['@type'] === 'PriceSpecification' || k === 'priceRange')) { delete node[k]; hit('data: price'); changed = true; continue; }
    if (walk(node[k], hit)) changed = true;
  }
  if (typeof node.description === 'string' && /^TechAuditPros is an AI-native engineering team/.test(node.description)) {
    node.description = ABOUT; hit('data: company description'); changed = true;
    if (node.telephone && !node.slogan) { const out = {}; for (const k of Object.keys(node)) { out[k] = node[k]; if (k === 'name') out.slogan = TAGLINE; } for (const k of Object.keys(node)) delete node[k]; Object.assign(node, out); hit('data: tagline'); }
  }
  return changed;
}

const tracked = execSync('git ls-files', { cwd: ROOT, encoding: 'utf8' }).split(/\r?\n/).filter(Boolean);
const files = tracked.filter((f) => !NOT_SERVED.test(f) && /\.(html|js|txt|xml|md)$/.test(f) && !/^(CLAUDE|README)\.md$/.test(f) && f !== 'outreach_templates.txt' && f !== 'api/_knowledge.js');

const counts = {}; let changedFiles = 0; const left = [];
const hit = (k) => { counts[k] = (counts[k] || 0) + 1; };
for (const f of files) {
  const file = path.join(ROOT, f);
  const before = fs.readFileSync(file, 'utf8');
  const eol = before.includes('\r\n') ? '\r\n' : '\n';
  let s = before;
  for (const [what, re, to] of RULES) s = s.replace(re, () => { hit(what); return to; });
  for (const [what, re, to] of PAGE_RULES[f] || []) { const ok = typeof re === 'string' ? s.includes(re) : re.test(s); if (ok) { s = s.replace(re, () => to); hit('page: ' + what); } }
  if (/\.html$/.test(f)) {
    // the data blocks, read as data so nothing can be left half-cut
    s = s.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, body, z) => {
      let data; try { data = JSON.parse(body); } catch (e) { left.push(f + ': a data block does not read as data'); return m; }
      if (data && data['@type'] === 'OfferCatalog' && /Fixed-Price/i.test(data.name || '')) { hit('data: package block removed'); return '\u0000CUT\u0000'; }
      // a question that only states our prices leaves the page (rule above) and the data together
      if (data && data['@type'] === 'FAQPage' && Array.isArray(data.mainEntity)) {
        const keep = data.mainEntity.filter((q) => !/What do your fixed prices include/i.test(q.name || ''));
        if (keep.length !== data.mainEntity.length) { data.mainEntity = keep; hit('data: price question removed'); const ind = (body.match(/\n([ \t]*)\S/) || [, ''])[1]; walk(data, hit); return a + eol + JSON.stringify(data, null, 2).split('\n').map((l) => ind + l).join(eol) + eol + ind + z; }
      }
      if (!walk(data, hit)) return m;
      const indent = (body.match(/\n([ \t]*)\S/) || [, ''])[1];
      return a + eol + JSON.stringify(data, null, 2).split('\n').map((l) => indent + l).join(eol) + eol + indent + z;
    }).replace(/[ \t]*\u0000CUT\u0000\r?\n?/g, '');
    // twelve older blog posts shared one title: each gets its own, from its main heading
    if (s.includes('<title>' + OLD_TITLE + '</title>')) {
      const h1 = ((s.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      if (h1) { s = s.split(OLD_TITLE).join(h1 + ' | TechAuditPros'); hit('own title for an older post'); }
    }
  }
  if (s !== before && !CHECK) { fs.writeFileSync(file, s); changedFiles++; } else if (s !== before) changedFiles++;
  (CHECK ? before : s).split(/\r?\n/).forEach((line, i) => { if (LEFT.test(line)) left.push(f + ':' + (i + 1) + ': ' + line.trim().slice(0, 210)); });
}
console.log((CHECK ? 'CHECK ONLY. ' : '') + 'files looked at ' + files.length + ' · files ' + (CHECK ? 'that would change ' : 'changed ') + changedFiles);
console.log(Object.entries(counts).map(([k, v]) => k + ' ' + v).join(' · ') || 'no rule matched');
console.log('lines still to look at: ' + left.length);
left.forEach((l) => console.log(l));
