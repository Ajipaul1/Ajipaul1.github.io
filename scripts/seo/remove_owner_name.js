// Takes the owner's personal name off the site (owner's word, 4 Dec 2026: "the company should be recognised by the
// company name"). His answers the same day: remove it on the Privacy and Terms pages too; remove the certificate
// pictures AND the certification wording; blog author becomes "TechAuditPros" with the logo; the LinkedIn link goes to
// the company page.  Idempotent: run it again after any generator that rewrites pages.
//   node scripts/seo/remove_owner_name.js            changes the files and prints what is left to do by hand
//   node scripts/seo/remove_owner_name.js --check    changes nothing; prints every line that still carries the name
// The rules here cover what repeats on many pages. Sections that were written around the founder (the Kerala page,
// the results hub, why-us, the US hub, the Kochi audit page) were rewritten by hand in the same commit.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const CHECK = process.argv.includes('--check');
const NOT_SERVED = /^(archive|scripts|ai_context|scratch|supabase|\.agents|\.qodo|\.github)\//;
const SKIP = new Set(['CLAUDE.md', 'README.md', 'outreach_templates.txt']);            // not served (.vercelignore): internal notes
const GENERATORS = ['scripts/country-pages/identity.js', 'scripts/country-pages/social_links.js', 'scripts/country-pages/truth_pass.js', 'scripts/blog/make_post.js'];
const COMPANY_LINKEDIN = 'https://www.linkedin.com/company/techauditpro/';
const ORG = '{ "@type": "Organization", "name": "TechAuditPros", "url": "https://techauditpros.com/" }';
const LOGO_IMG = '<img src="/assets/logoonly.svg?v=3" alt="TechAuditPros" width="44" height="44" loading="lazy" decoding="async" style="object-fit:contain;background:#0B2036;padding:9px;box-sizing:border-box" />';

// [what, pattern, replacement]
const RULES = [
  ['footer: proprietor', / &middot; Proprietor: Aji Paul/g, ''],
  ['data: founder', /\r?\n[ \t]*"founder": \{\s*"@type": "Person",\s*"name": "Aji Paul"(?:,\s*"jobTitle": "[^"]*")?(?:,\s*"hasCredential": (?:\{[^{}]*\}|\[[^\[\]]*\]))?\s*\},?/g, ''],
  ['data: author with link', /\{ "@type": "Person", "name": "Aji Paul", "url": "https:\/\/linkedin\.com\/in\/ajipaul-officia\/" \}/g, ORG],
  ['data: author', /\{ "@type": "Person", "name": "Aji Paul" \}/g, ORG],
  ['data: personal LinkedIn in sameAs', /[ \t]*"https:\/\/linkedin\.com\/in\/ajipaul-officia\/",\r?\n/g, ''],
  ['data: GitHub in sameAs', /,\r?\n[ \t]*"https:\/\/github\.com\/Ajipaul1"/g, ''],
  ['links: LinkedIn', /https:\/\/(?:www\.)?linkedin\.com\/in\/ajipaul-officia\/?/g, COMPANY_LINKEDIN],
  ['meta: article author', /<meta property="article:author" content="Aji Paul" \/>/g, '<meta property="article:author" content="TechAuditPros" />'],
  ['blog: author photo', /<img src="\/assets\/images\/founder\/aji-paul\.webp" alt="Aji Paul" width="1536" height="1024" loading="lazy" decoding="async" \/>/g, LOGO_IMG],
  ['blog: author name', /<div class="article-author-name">Aji Paul<\/div>/g, '<div class="article-author-name">TechAuditPros</div>'],
  ['blog: author role', /<div class="article-author-role">Founder &amp; CEO, TechAuditPros<\/div>/g, '<div class="article-author-role">AI-first tech consultancy</div>'],
  ['footer: personal mail', /ajipaul96@gmail\.com/g, 'info@techauditpros.com'],
  ['byline', /By Aji Paul, Founder/g, 'By TechAuditPros'],
  ['byline with link', /By <a href="\/why-us\/">Aji Paul<\/a>/g, 'By <a href="/why-us/">TechAuditPros</a>'],
  ['hub lead', /, led by founder <strong>Aji Paul<\/strong> in /g, ', based in '],
  ['faq: run by', / and run by its founder, Aji Paul\./g, '.'],
  ['top bar: certificate claim', / &bull; Semrush-certified SEO lead/g, ''],
  ['data: person block', /[ \t]*<script type="application\/ld\+json">\s*\{\s*"@context": "https:\/\/schema\.org",\s*"@type": "Person",[\s\S]*?<\/script>\r?\n/g, ''],
  ['data: author, any form', /\{\s*"@type": "Person",\s*"name": "Aji Paul"(?:,\s*"[A-Za-z]+": "[^"]*")*\s*\}/g, ORG],
  ['rotating line: certificate claim', /\r?\n[ \t]*'Semrush-Certified SEO Lead',/g, ''],
  ['answer box: founded by', / Founded by Aji Paul, a mechanical engineer turned technical search specialist, holding Google Analytics, Google Ads and Semrush certifications\./g, ''],
];
// Sections written around the founder or the certificates: one page each.
const PAGE_RULES = {
  'in/kerala/index.html': [
    ['portrait', /[ \t]*<figure class="kf-portrait kf-r">[\s\S]*?<\/figure>\r?\n/, ''],
    ['section head', 'data-kf-label="The person" aria-label="The person behind the team">', 'data-kf-label="The team" aria-label="The team">'],
    ['one column', /(aria-label="The team">\r?\n[ \t]*)<div class="kf-wrap kf-two">/, '$1<div class="kf-wrap">'],
    ['slate', '02 &middot; The person you would actually talk to', '02 &middot; The team you would actually talk to'],
    ['heading', /<h2 class="kf-h2 kf-r">Aji Paul\. <em class="kf-it">A mechanical engineer first, then a technical search specialist\.<\/em><\/h2>/, '<h2 class="kf-h2 kf-r">Engineers first. <em class="kf-it">Then technical search specialists.</em></h2>'],
    ['lede', /Every page that ranks for &ldquo;SEO expert Kerala&rdquo; is built around a person, and rightly: you are about to trust someone with how your business is found\. So here is ours\. Aji trained as a mechanical engineer, spent years around production floors before he spent them around search consoles, and founded TechAuditPros in Kochi to do one thing the market was not doing/, 'You are about to trust someone with how your business is found, so here is who we are. TechAuditPros was founded in Kochi by a mechanical engineer who spent years around production floors before search consoles, to do one thing the market was not doing'],
    ['what you will find', 'What you will find is the founder&rsquo;s name on the work, the certificates as issued, and a phone number that reaches a person.', 'What you will find is work you can open and check, and a phone number that reaches a person.'],
    ['certificates', /[ \t]*<div class="kf-certs"[\s\S]*?<\/div>\r?\n/, ''],
    ['certificate note', /[ \t]*<p class="kf-note kf-r">Certificates prove training, not results\.[^<]*<\/p>\r?\n/, ''],
    ['button', 'Meet the person first &darr;', 'Meet the team first &darr;'],
    ['question in the data', /,\s*\{\s*"@type": "Question",\s*"name": "Are you certified\?",\s*"acceptedAnswer": \{[^\n]*\}\s*\}/, ''],
    ['question on the page', /[ \t]*<div class="faq-item">\s*<button class="faq-trigger"><span>Are you certified\?<\/span>[^\n]*\n[^\n]*<div class="faq-content">[^\n]*<\/div>\s*<\/div>\r?\n/, ''],
  ],
  // 4 Dec 2026, later the same day: "remove [his] photo too from everywhere". The film on /why-us/ shows his likeness.
  'why-us/index.html': [
    ['film section', /<section class="wu-film-section" id="film">[\s\S]*?<\/section>\r?\n/, ''],
    ['film in the data', /[ \t]*<script type="application\/ld\+json">\s*\{\s*"@context": "https:\/\/schema\.org",\s*"@type": "VideoObject",[\s\S]*?<\/script>\r?\n/, ''],
    ['film question in the data', /\{\s*"@type": "Question",\s*"name": "Is the video on this page real\?",\s*"acceptedAnswer": \{[^\n]*\}\s*\},\s*/, ''],
    ['film question on the page', /[ \t]*<div class="faq-item">\s*<button class="faq-trigger"><span>Is the video on this page real\?<\/span>[^\n]*\n[^\n]*<div class="faq-content">[^\n]*<\/div>\s*<\/div>\r?\n/, ''],
    ['share picture', /https:\/\/techauditpros\.com\/assets\/images\/why-us-film-poster\.jpg/g, 'https://techauditpros.com/assets/images/home9/og-share-tagline.jpg?v=2'],
    ['film button', '<a href="#film" class="wu-btn wu-btn-primary">Watch the film</a>', '<a href="/results/" class="wu-btn wu-btn-primary">See our work</a>'],
    ['share picture width', '<meta property="og:image:width" content="1920" />', '<meta property="og:image:width" content="1200" />'],
    ['share picture height', '<meta property="og:image:height" content="1080" />', '<meta property="og:image:height" content="630" />'],
    ['share picture words', /The opening frame of the TechAuditPros film: the founder seated in a book-lined room, captioned, with an AI-generated presentation label/g, 'TechAuditPros: Get found. Sell more. Run smarter. ERP software, website design, SEO, AEO and GEO.'],
  ],
  'us/seo-services/index.html': [
    ['figure card: certificate', /[ \t]*<div class="us-stat-card"><span class="num">Semrush<\/span>[^\n]*<\/div>\r?\n/, ''],
  ],
  'results/index.html': [
    ['check: certificates', /[ \t]*<li><b>Real certificates\.<\/b>[^\n]*<\/li>\r?\n/, ''],
    ['check: GitHub', '</a>, <a href="https://github.com/Ajipaul1" target="_blank" rel="noopener">GitHub</a>, and a GST registration', '</a> and a GST registration'],
    ['certificate pictures', /[ \t]*<div class="rs-certs" aria-label="Certificates">[\s\S]*?<\/div>\r?\n/, ''],
  ],
  'seo-audit-kochi/index.html': [
    ['certificates section', /<!-- CERTIFICATES SECTION -->\s*<section class="certificates-section">[\s\S]*?<\/section>\r?\n/, ''],
    ['GitHub tab', /<!-- Sticky Developer Profile -->\s*<a aria-label="View Developer Profile on GitHub"[\s\S]*?<\/a>\r?\n/, ''],
  ],
  'us/index.html': [
    ['who you talk to', /<p>The founder, Aji Paul, and the engineers writing your code &mdash; no account manager relaying messages\.[\s\S]*?<\/p>/, '<p>The engineers writing your code &mdash; no account manager relaying messages.</p>'],
  ],
  'quote/index.html': [
    ['a date', 'Say &ldquo;Aji will confirm the timeline&rdquo;', 'Say &ldquo;the office will confirm the timeline&rdquo;'],
    ['send it', 'Then send it to Aji.', 'Then send it to the office.'],
  ],
  'api/tap-chat.js': [
    ['chat: who runs it', ', run by founder Aji Paul.', '.'],
  ],
  'assets/images/hero-journey/README.md': [
    ['picture note', 'created by the owner (Aji Paul)', 'created by the owner'],
  ],
};
const LEFT = /aji[ \-]?paul|ajipaul|\baji\b|Semrush-certified|certificate issued|EducationalOccupationalCredential|likeness|why-us-film|href="#film"/i;

const tracked = execSync('git ls-files', { cwd: ROOT, encoding: 'utf8' }).split(/\r?\n/).filter(Boolean);
const served = tracked.filter((f) => !NOT_SERVED.test(f) && !SKIP.has(f) && /\.(html|js|json|txt|xml|md|css)$/.test(f));
const files = [...served, ...GENERATORS.filter((f) => tracked.includes(f))];

const counts = {}; let changed = 0; const left = [];
for (const f of files) {
  const file = path.join(ROOT, f);
  const before = fs.readFileSync(file, 'utf8');
  let s = before;
  for (const [what, re, to] of RULES) s = s.replace(re, () => { counts[what] = (counts[what] || 0) + 1; return to; });
  for (const [what, re, to] of PAGE_RULES[f] || []) {
    const hit = typeof re === 'string' ? s.includes(re) : re.test(s);
    if (hit) { s = s.replace(re, to); counts['page: ' + what] = (counts['page: ' + what] || 0) + 1; }
  }
  if (s !== before && !CHECK) { fs.writeFileSync(file, s); changed++; }
  const now = CHECK ? before : s;
  if (!GENERATORS.includes(f)) now.split(/\r?\n/).forEach((line, i) => { if (LEFT.test(line)) left.push(f + ':' + (i + 1) + ': ' + line.trim().slice(0, 200)); });
}
console.log((CHECK ? 'CHECK ONLY. ' : '') + 'files looked at ' + files.length + ' · files changed ' + changed);
console.log(Object.entries(counts).map(([k, v]) => k + ' ' + v).join(' · ') || 'no rule matched');
console.log('lines still to look at: ' + left.length);
left.forEach((l) => console.log(l));
