// Removes the claims the owner asked to take off the site (4 Dec 2026: he was shown seventeen claims, each with its
// page count, and answered "remove all"): one agreed monthly fee, flat rate, no upfront fee, month to month / no
// long-term contract, percent cheaper than a local agency, the 14-day website, the 30-day ERP, the shipyard ERP in
// 45 days, 19 role desks, 3 client systems live, you own the code, dedicated engineering team, NDA protected,
// WCAG 2.1 AA, data in AWS Sydney, "audit first, you keep it either way", reply-time promises.
// Idempotent: run it again after any generator that rewrites pages.
//   node scripts/seo/remove_claims.js            changes the files, prints counts and the lines still to look at
//   node scripts/seo/remove_claims.js --check    changes nothing
// How: (1) small page parts that only state a claim (figures, badges, rotating lines) are removed; (2) in running
// text the whole sentence that carries a claim is removed, in paragraphs, list items, answers and descriptions;
// a question whose answer is then empty leaves the page and the data together. On blog guides only sentences in
// which we speak about ourselves are touched, so the guides keep their market facts. The homepage is built
// elsewhere (the preview project) and is not touched here.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const CHECK = process.argv.includes('--check');
const NOT_SERVED = /^(archive|scripts|ai_context|scratch|supabase|demo|\.agents|\.qodo|\.github)\//;
const GENERIC = 'TechAuditPros is an AI-first tech consultancy for ERP software, website design, SEO, AEO and GEO.';

const CLAIM = new RegExp([
  'one agreed (?:monthly )?fee', 'one monthly fee', 'flat[- ]rate', 'flat rate', 'no upfront', '(?<!compare )month[- ]to[- ]month', 'no long-term contract', 'no lock-in', 'no minimum term',
  '\\d+\\s*% less', '57%', '14[- ]day (?:site|website)', '14 working days', '30[- ]day (?:erp|system)', '45[- ]days?', '19 (?:role )?desks', 'role desks', 'client systems live',
  'own the code', 'code is yours', 'you own (?:100% of |all (?:of )?|every line of )?(?:the |your )?(?:source )?code', 'own 100%', 'Code\\s*(?:&amp;|&|and)?\\s*Repo Ownership', 'Source Code Ownership', 'zero proprietary lock-in', 'you keep everything', 'you keep every', 'dedicated engineering team', 'NDA[- ]protected', 'under (?:an |a )?(?:mutual )?NDA', 'Non-Disclosure Agreement', 'mutual NDA',
  'WCAG 2\\.\\d', 'AWS Sydney', 'audit is yours', 'keep it either way', 'findings are yours', 'picked up the same day',
].join('|'), 'i');
const FIRST_PERSON = /\b(?:[Ww]e|[Oo]urs?|us|TechAuditPros)\b/;        // case matters: "US" is a country, not us
const ALWAYS_OURS = /findings are yours|audit is yours|keep it either way|dedicated engineering team|one agreed (?:monthly )?fee|TechAuditPros/i;   // about us wherever they stand

// ---------- (1) page parts that only state a claim ----------
const PARTS = [
  ['figure', /<div class="trust-item"><span class="num">(?:one agreed monthly fee|45 days|19|3|40&ndash;57%)<\/span><span class="lbl">[^<]*<\/span><\/div>/g, ''],
  ['hero badge', /[ \t]*<div class="hero-feature-item">[^<]*(?:No Long-Term Contract|You Own the Code|Dedicated Engineering Team|NDA Protected|Flat[- ]Rate)[^<]*<\/div>\r?\n?/gi, ''],
  ['number', /<div class="number-stat-item"><div class="num">(?:45 days|19|3)<\/div><div class="label">[^<]*<\/div><\/div>/g, ''],
  ['case figure', /<div class="case-stat-row"><span>(?:Built in|Role desks)<\/span><strong>[^<]*<\/strong><\/div>/g, ''],
  ['list figure', /<li><b>(?:45 days|19|3)<\/b>\s*(?:<span>)?[^<]*(?:shipyard ERP|role desks|client systems)[^<]*(?:<\/span>)?<\/li>/gi, ''],
  ['rotating line', /\r?\n[ \t]*'(?:45-Day Shipyard ERP, Live|3 Client Systems Live Today)',?/g, ''],
  ['table cell', />one agreed fee<\/td>/g, '>quoted in writing</td>'],
  ['cost figure', /<span class="us-cost-num">one agreed fee<\/span>/g, '<span class="us-cost-num">Quoted in writing</span>'],
  ['cost line', /[ \t]*<p class="us-cost-sub">(?:Flat, all-in, month to month|Audit first, then one agreed monthly fee)<\/p>\r?\n?/g, ''],
  ['button line', / &middot; (?:the audit is yours to keep|The findings are yours to keep|No long-term contract|USD pricing)/g, ''],
  ['live line', /(LIVE: Viraat Marine ERP at a Kerala shipyard), 45 days from first line to live/g, '$1'],
  ['list line', /[ \t]*<li>Dedicated engineering team from discovery through support<\/li>\r?\n?/g, ''],
  ['heading: desks', /<h2>One system, 19 desks\. Each written for the person who sits at it\.<\/h2>/g, '<h2>One system. Each desk written for the person who sits at it.</h2>'],
  ['heading: Sydney', /From Figma Blueprint to AWS Sydney Edge: How We Code/g, 'From Figma Blueprint to the Edge: How We Code'],
  ['heading: flat rate', /<h4>Flat-Rate, Not Hourly<\/h4>/g, '<h4>Quoted in Writing</h4>'],
  ['any hero badge', /[ \t]*<div class="hero-feature-item">([^<]*)<\/div>\r?\n?/g, (m, x) => (CLAIM.test(plain(x)) ? '' : m)],
  ['any figure', /<div class="(?:trust-item|us-stat-card|number-stat-item)">(?:<(?:span|div)[^>]*>[^<]*<\/(?:span|div)>){1,3}<\/div>/g, (m) => (CLAIM.test(plain(m)) ? '' : m)],
  ['label and value', /<div><span>[^<]*<\/span><span>[^<]*<\/span><\/div>/g, (m) => (CLAIM.test(plain(m)) ? '' : m)],
  ['case figure, any', /<div class="case-stat-row"><span>[^<]*<\/span><strong>(?:45 days|19)<\/strong><\/div>/g, ''],
  ['authority figure', /<div class="authority-number">(?:45 days|19|3)<\/div>\s*<div class="authority-text">[^<]*<\/div>/g, ''],
  ['authority text', /<div class="authority-number">[^<]*<\/div>\s*<div class="authority-text">[^<]*(?:Role desks|Client systems)[^<]*<\/div>/g, ''],
  ['heading: fee', / &mdash; one agreed monthly fee<\/h4>/g, '</h4>'],
  ['calculator line', /<span class="au-calc-metric-sub">[^<]*one agreed monthly fee<\/span>/g, ''],
  ['calculator value', />One Agreed Monthly Fee<\/strong>/g, '>Quoted in Writing</strong>'],
  ['button line: lock-in', / &middot; No lock-in contract/g, ''],
  ['rotating line: 45', /\r?\n[ \t]*'Viraat Marine ERP: Live in 45 Days',?/g, ''],
  ['case study: desks', /on all 19 desks/g, 'on every desk'],
  ['Sydney: live render', / \(AWS Sydney Edge &bull; 28ms TTFB\)/g, ''],
  ['Sydney: cloud edge', /AWS Sydney Cloud Edge \(ap-southeast-2\)/g, 'Cloud Edge'],
  ['Sydney: account', /AWS Sydney account \(ap-southeast-2\)/g, 'cloud account'],
  ['Sydney: edge', /AWS Sydney (Live )?Edge(?: \(ap-southeast-2\))?/g, (m, live) => (live || '') + 'Edge'],
  ['Sydney: region', /AWS Sydney \(ap-southeast-2\)/g, 'the cloud'],
  ['Sydney: bullet', / &bull; AWS Sydney/g, ''],
  ['Sydney', /AWS Sydney/g, 'the cloud'],
  ['WCAG badge', /<span class="live-inspect-link">WCAG 2\.2 AA Verified<\/span>/g, ''],
  ['WCAG bullet', / &bull; WCAG 2\.2 AA/g, ''],
  ['card: code ownership', /[ \t]*<div class="highlight-item">\s*<strong>Complete Source Code Ownership<\/strong>\s*<span>[^<]*<\/span>\s*<\/div>\r?\n?/g, ''],
  ['blog: own and NDA', / You own the source code\. We sign an NDA\./g, ''],
  ['picture words: team', /alt="A dedicated engineering team reviewing/g, 'alt="A team reviewing'],
  ['Kerala step: you keep everything', /<li class="kf-glass kf-step kf-r"><i>4<\/i><h3>You keep everything<\/h3><p>[\s\S]*?<\/p><\/li>/g, ''],
];

const plain = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const key = (s) => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, '');

// splits running text (with inline tags) into sentences; a full stop inside a tag or a number is not an end
function sentences(html) {
  const out = []; let start = 0, inTag = false;
  for (let i = 0; i < html.length; i++) {
    const ch = html[i];
    if (ch === '<') inTag = true; else if (ch === '>') inTag = false;
    else if (!inTag && (ch === '.' || ch === '!' || ch === '?')) {
      let j = i + 1;
      while (j < html.length && /["'’”)\]]/.test(html[j])) j++;                      // closing quotes belong to the sentence
      while (html.startsWith('</', j)) { const k = html.indexOf('>', j); if (k < 0) break; j = k + 1; }   // closing tags too
      if (j >= html.length || /\s/.test(html[j])) { out.push(html.slice(start, j)); start = j; i = j - 1; }
    }
  }
  if (start < html.length) out.push(html.slice(start));
  return out;
}
function drop(html, firstPersonOnly, hit) {
  if (!CLAIM.test(plain(html))) return html;
  const kept = sentences(html).filter((s) => { const p = plain(s); const bad = CLAIM.test(p) && (!firstPersonOnly || FIRST_PERSON.test(p) || ALWAYS_OURS.test(p)); if (bad) hit('sentence'); return !bad; });
  return kept.join('').replace(/^\s+/, '').replace(/\s+$/, '');
}

const tracked = execSync('git ls-files "*.html"', { cwd: ROOT, encoding: 'utf8' }).split(/\r?\n/).filter(Boolean);
const files = tracked.filter((f) => !NOT_SERVED.test(f) && f !== 'index.html');
const counts = {}; let changedFiles = 0; const left = [];
const hit = (k) => { counts[k] = (counts[k] || 0) + 1; };

for (const f of files) {
  const file = path.join(ROOT, f);
  const before = fs.readFileSync(file, 'utf8');
  const eol = before.includes('\r\n') ? '\r\n' : '\n';
  const blog = /^blog\//.test(f);
  let s = before;
  for (const [what, re, to] of PARTS) s = s.replace(re, (...m) => { const out = typeof to === 'function' ? to(...m) : to.replace('$1', m[1] || ''); if (out !== m[0]) hit(what); return out; });
  // table rows that state a claim of ours
  s = s.replace(/[ \t]*<tr\b[^>]*>(?:(?!<tr\b)[\s\S])*?<\/tr>\r?\n?/g, (m) => { const p = plain(m); if (!CLAIM.test(p) || (blog && !ALWAYS_OURS.test(p))) return m; hit('table row'); return ''; });

  // ---------- (2) running text: paragraphs and list items that hold no other block ----------
  const removedQuestions = new Set();
  for (const tag of ['p', 'li']) {                        // the innermost block of each kind, paragraphs first
    const re = new RegExp('([ \\t]*)<' + tag + '\\b([^>]*)>((?:(?!<' + tag + '\\b|</' + tag + '>)[\\s\\S])*?)</' + tag + '>(\\r?\\n)?', 'g');
    s = s.replace(re, (m, lead, attrs, inner, nl) => {
      if (/<(?:p|li|ul|ol|div|table|section|h[1-6])\b/i.test(inner) || !CLAIM.test(plain(inner))) return m;
      const out = drop(inner, blog, hit);
      if (out === inner) return m;
      if (!plain(out)) { hit('whole ' + (tag === 'p' ? 'paragraph' : 'list item')); return ''; }
      return lead + '<' + tag + attrs + '>' + out + '</' + tag + '>' + (nl || '');
    });
  }
  // a question whose answer is now empty leaves the page
  s = s.replace(/[ \t]*<div class="faq-item">\s*<button class="faq-trigger"><span>([\s\S]*?)<\/span>[\s\S]*?<\/button>\s*<div class="faq-content">\s*<\/div>\s*<\/div>\r?\n?/g, (m, q) => { removedQuestions.add(key(q)); hit('question on the page'); return ''; });

  // ---------- descriptions in the head ----------
  s = s.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")([^"]*)(")/g, (m, a, text, z) => {
    if (!CLAIM.test(plain(text))) return m;
    let out = drop(text, false, hit);
    if (plain(out).length < 60) out = (out ? out + ' ' : '') + GENERIC;
    hit('description'); return a + out + z;
  });

  // ---------- the data blocks ----------
  s = s.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, body, z) => {
    let data; try { data = JSON.parse(body); } catch (e) { left.push(f + ': a data block does not read as data'); return m; }
    let changed = false;
    (function walk(node) {
      if (Array.isArray(node)) { node.forEach(walk); return; }
      if (!node || typeof node !== 'object') return;
      if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
        const keep = [];
        for (const q of node.mainEntity) {
          const ans = q && q.acceptedAnswer;
          if (removedQuestions.has(key(q.name || ''))) { changed = true; hit('question in the data'); continue; }
          if (ans && typeof ans.text === 'string' && CLAIM.test(plain(ans.text))) {
            const out = drop(ans.text, blog, hit);
            if (out !== ans.text) { changed = true; if (!plain(out)) { removedQuestions.add(key(q.name || '')); hit('question in the data'); continue; } ans.text = out; }
          }
          keep.push(q);
        }
        node.mainEntity = keep;
      }
      for (const k of Object.keys(node)) {
        if (k === 'description' && typeof node[k] === 'string' && CLAIM.test(plain(node[k]))) {
          const out = drop(node[k], blog, hit);
          if (out !== node[k]) { changed = true; if (plain(out).length < 40) { if (node['@type'] === 'Organization' || node['@type'] === 'WebPage' || node['@type'] === 'Service' || node['@type'] === 'ProfessionalService') node[k] = (out ? out + ' ' : '') + GENERIC; else if (out) node[k] = out; else delete node[k]; } else node[k] = out; hit('description in the data'); }
        } else walk(node[k]);
      }
    })(data);
    if (!changed) return m;
    const indent = (body.match(/\n([ \t]*)\S/) || [, ''])[1];
    return a + eol + JSON.stringify(data, null, 2).split('\n').map((l) => indent + l).join(eol) + eol + indent + z;
  });
  // questions removed from the data leave the page too (their answer may have been wrapped differently)
  if (removedQuestions.size) s = s.replace(/[ \t]*<div class="faq-item">\s*<button class="faq-trigger"><span>([\s\S]*?)<\/span>[\s\S]*?<\/button>\s*<div class="faq-content">[\s\S]*?<\/div>\s*<\/div>\r?\n?/g, (m, q) => { if (!removedQuestions.has(key(q))) return m; hit('question on the page'); return ''; });

  if (s !== before) { changedFiles++; if (!CHECK) fs.writeFileSync(file, s); }
  (CHECK ? before : s).split(/\r?\n/).forEach((line, i) => {
    if (!CLAIM.test(line) || /^\s*[.#@a-z0-9_, >:\-\[\]="'()]*\{[^<]*$/i.test(line) || /^\s*\/[/*]/.test(line)) return;
    const p = plain(line); if (!CLAIM.test(p) || (blog && !FIRST_PERSON.test(p) && !ALWAYS_OURS.test(p))) return;
    left.push(f + ':' + (i + 1) + ': ' + line.trim().slice(0, 190));
  });
}
console.log((CHECK ? 'CHECK ONLY. ' : '') + 'pages looked at ' + files.length + ' · pages ' + (CHECK ? 'that would change ' : 'changed ') + changedFiles);
console.log(Object.entries(counts).map(([k, v]) => k + ' ' + v).join(' · ') || 'no rule matched');
console.log('lines still to look at: ' + left.length);
left.forEach((l) => console.log(l));
