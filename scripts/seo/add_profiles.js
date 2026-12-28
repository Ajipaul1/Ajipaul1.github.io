// The company's official profiles, the same on every served page (idempotent). A post-pass: run it again after
// any generator that rewrites pages.   node scripts/seo/add_profiles.js   (--check changes nothing, it only counts)
// Owner's list of 7 Dec 2026, eleven live profiles, Trustburn added 16 Dec 2026: five social (Facebook, Instagram, LinkedIn, X, YouTube) and six
// listings (Clutch, GoodFirms, DesignRush, AgencyList, Peerlist, Railway).
// 1. Page data: every "sameAs" list of ours becomes the full list, in one fixed order (search engines and AI
//    assistants read it to tie the profiles to the company).
// 2. Shared footer that has the social row (.footer-social-icons): a second row "Also on" with the six listings.
// 3. Shared footer without the social row: both rows are added at the end of the footer's first column.
// 4. New-look footer (.foot: homepage and main service pages): two rows after "Where we work", "Follow us" and
//    "Find us on". The homepage's own build (parts8/sections.html in the preview project) holds the same two rows.
// 5. llms.txt: an "Official profiles" list.
// Pages with a footer of their own (old flat blog posts, the demos, the quote page) get the page data only.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const CHECK = process.argv.includes('--check');
const SOCIAL = [
  ['Facebook', 'https://www.facebook.com/techauditpros/'],
  ['Instagram', 'https://www.instagram.com/techauditpros/'],
  ['LinkedIn', 'https://www.linkedin.com/company/techauditpro/'],
  ['X', 'https://x.com/techauditpros'],
  ['YouTube', 'https://www.youtube.com/@TechAuditPros'],
];
const LISTINGS = [
  ['Clutch', 'https://clutch.co/profile/techauditpros'],
  ['GoodFirms', 'https://www.goodfirms.co/company/techauditpros-technical-seo-audits'],
  ['DesignRush', 'https://www.designrush.com/agency/profile/techauditpros'],
  ['Trustburn', 'https://trustburn.com/reviews/techauditpros-com'],
  ['AgencyList', 'https://agencylist.com/agencies/techauditpros/'],
  ['Peerlist', 'https://peerlist.io/techauditpros'],
  ['Railway', 'https://railway.com/u/techauditpros'],
];
const SAME_AS = [...SOCIAL, ...LISTINGS].map(([, url]) => url);
const link = ([name, url], extra = '') => `<a href="${url}" target="_blank" rel="noopener"${extra}>${name}</a>`;

const NOT_SERVED = /^(archive|scripts|ai_context|scratch|supabase)\//;
const pages = execSync('git ls-files "*.html"', { cwd: ROOT, encoding: 'utf8' }).split(/\r?\n/).filter((f) => f && !NOT_SERVED.test(f));

// ---- 1. page data ----
function fullSameAs(html, problems, name) {
  let lists = 0;
  const out = html.replace(/(<script[^>]*application\/ld\+json[^>]*>)([\s\S]*?)(<\/script>)/gi, (all, open, block, close) => {
    const next = block.replace(/("sameAs"\s*:\s*\[)([^\]]*)(\])/g, (list, start, inner, end) => {
      const urls = [...inner.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
      if (!urls.some((u) => /techauditpro/i.test(u))) return list; // someone else's profiles
      if (urls.length === SAME_AS.length && urls.every((u, i) => u === SAME_AS[i])) return list;
      lists++;
      if (!/\n/.test(inner)) return start + SAME_AS.map((u) => JSON.stringify(u)).join(/,\s/.test(inner) ? ', ' : ',') + end;
      const eol = inner.includes('\r\n') ? '\r\n' : '\n';
      const entryIndent = (inner.match(/\n([ \t]*)"/) || ['', ''])[1];
      const closeIndent = (inner.match(/\n([ \t]*)$/) || ['', ''])[1];
      return start + eol + SAME_AS.map((u) => entryIndent + JSON.stringify(u)).join(',' + eol) + eol + closeIndent + end;
    });
    if (next !== block) {
      try { JSON.parse(next); } catch (error) { problems.push(`${name}: page data would not parse (${error.message})`); return all; }
    }
    return open + next + close;
  });
  return [out, lists];
}

// ---- 1b. the ways people write the name (added 28 Dec 2026) ----
// The company node (the one that carries the tagline) and the WebSite node also list "Tech Audit Pros" and the other
// spellings, so search engines and AI assistants tie a name typed with spaces to this company. Safe to repeat.
const ALT_NAMES = ['Tech Audit Pros', 'TechAudit Pros', 'Tech Audit Pro', 'TechAuditPro'];
function brandNames(html, problems, name) {
  let nodes = 0;
  const out = html.replace(/(<script[^>]*application\/ld\+json[^>]*>)([\s\S]*?)(<\/script>)/gi, (all, open, block, close) => {
    const pretty = /\n/.test(block.trim());
    const entry = pretty ? '"alternateName": [' + ALT_NAMES.map((n) => JSON.stringify(n)).join(', ') + ']' : '"alternateName":' + JSON.stringify(ALT_NAMES);
    const add = (all2, head, lead) => { nodes++; return head + ',' + (lead || '') + entry; };
    let next = block.replace(/((\r?\n[ \t]*)?"slogan"\s*:\s*"Get found\. Sell more\. Run smarter\.")(?!\s*,\s*"alternateName")/g, add);
    next = next.replace(/("@type"\s*:\s*"WebSite"[^{}\[\]]*?(\r?\n[ \t]*)?"name"\s*:\s*"TechAuditPros")(?!\s*,\s*"alternateName")/g, add);
    if (next !== block) {
      try { JSON.parse(next); } catch (error) { problems.push(`${name}: page data would not parse after the names (${error.message})`); return all; }
    }
    return open + next + close;
  });
  return [out, nodes];
}

// ---- 2 to 4. the visible rows ----
const ROW_STYLE = 'style="display: flex; gap: 14px; margin-top: 10px; flex-wrap: wrap;"';
function sharedRows(indent, eol, withSocial, linkClass) {
  const extra = linkClass ? ` class="${linkClass}"` : '';
  const row = (label, items, style) => [
    `${indent}<div class="footer-social-icons footer-profile-links" ${style}>`,
    ...(label ? [`${indent}    <span style="font-size: 0.82rem; font-weight: 600;">${label}</span>`] : []),
    ...items.map((item) => `${indent}    ${link(item, extra)}`),
    `${indent}</div>`,
  ].join(eol);
  const rows = [];
  if (withSocial) rows.push(row('Follow us:', SOCIAL, 'style="display: flex; gap: 14px; margin-top: 16px; flex-wrap: wrap;"'));
  rows.push(row('Also on:', LISTINGS, ROW_STYLE));
  return rows.join(eol);
}
const FOOT_ROWS = (indent, eol) => [
  `${indent}<div class="w8 foot__regions foot__profiles"><span>Follow us</span>${SOCIAL.map((item) => link(item)).join('')}</div>`,
  `${indent}<div class="w8 foot__regions foot__profiles"><span>Find us on</span>${LISTINGS.map((item) => link(item)).join('')}</div>`,
].join(eol);

const count = { pages: pages.length, names: 0, namePages: 0, dataLists: 0, dataPages: 0, alsoOn: 0, bothRows: 0, footRows: 0, alreadyVisible: 0, ownFooter: [] };
const problems = [];
for (const f of pages) {
  const file = path.join(ROOT, f);
  const before = fs.readFileSync(file, 'utf8');
  const eol = before.includes('\r\n') ? '\r\n' : '\n';
  let [html, lists] = fullSameAs(before, problems, f);
  if (lists) { count.dataLists += lists; count.dataPages++; }
  const named = brandNames(html, problems, f);
  html = named[0];
  if (named[1]) { count.names += named[1]; count.namePages++; }

  if (html.includes('footer-profile-links') || html.includes('foot__profiles')) {
    count.alreadyVisible++;
  } else if (html.includes('<footer class="foot"') && !f.startsWith('demo/')) {
    const regions = html.match(/([ \t]*)<div class="w8 foot__regions" id="regions">[\s\S]*?<\/div>/);
    if (regions) { html = html.replace(regions[0], () => regions[0] + eol + FOOT_ROWS(regions[1], eol)); count.footRows++; }
    else count.ownFooter.push(f);
  } else if (html.includes('<div class="footer-social-icons"')) {
    const row = html.match(/([ \t]*)<div class="footer-social-icons"[^>]*>[\s\S]*?<\/div>/);
    html = html.replace(row[0], () => row[0] + eol + sharedRows(row[1], eol, false, ''));
    count.alsoOn++;
  } else if (html.includes('class="site-footer"')) {
    const column = html.match(/(<footer class="site-footer"[\s\S]*?<div class="footer-column">)([\s\S]*?)(\r?\n[ \t]*<\/div>)/);
    const indent = column ? (column[2].match(/\n([ \t]*)<p/) || ['', ''])[1] : '';
    if (column && indent) { html = html.replace(column[0], () => column[1] + column[2] + eol + sharedRows(indent, eol, true, 'footer-link') + column[3]); count.bothRows++; }
    else count.ownFooter.push(f);
  } else {
    count.ownFooter.push(f);
  }
  if (html !== before && !CHECK) fs.writeFileSync(file, html);
}

// ---- 5. llms.txt ----
const llmsFile = path.join(ROOT, 'llms.txt');
let llms = fs.readFileSync(llmsFile, 'utf8');
let llmsChanged = false;
if (!llms.includes('## Official profiles')) {
  const eol = llms.includes('\r\n') ? '\r\n' : '\n';
  const section = ['## Official profiles', '', ...[...SOCIAL, ...LISTINGS].map(([name, url]) => `- ${name}: ${url}`), '', ''].join(eol);
  const at = llms.indexOf('## Where we work');
  llms = at >= 0 ? llms.slice(0, at) + section + llms.slice(at) : llms.replace(/\s*$/, '') + eol + eol + section;
  llmsChanged = true;
  if (!CHECK) fs.writeFileSync(llmsFile, llms);
}

console.log(`${CHECK ? 'CHECK ONLY, nothing written. ' : ''}pages ${count.pages} · page data: ${count.dataLists} lists on ${count.dataPages} pages · "Also on" row added ${count.alsoOn} · both rows added ${count.bothRows} · new-look footer rows ${count.footRows} · already there ${count.alreadyVisible} · llms.txt ${llmsChanged ? 'updated' : 'already has the profiles'}`);
console.log(`other spellings of the name: added to ${count.names} nodes on ${count.namePages} pages`);
console.log(`own footer, visible rows not added (${count.ownFooter.length}): ${count.ownFooter.join(' ')}`);
if (problems.length) { console.log('PROBLEMS:\n' + problems.join('\n')); process.exitCode = 1; }
