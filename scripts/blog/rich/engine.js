'use strict';
// Rich blog post builder: one long-form guide per run, in the "contents rail + floating search" layout.
// Usage: node scripts/blog/rich/engine.js <post-file-name-without-.js> [--check]
// It takes the header, menu, footer and scripts from a current blog post, so the site chrome stays the same.
const fs = require('fs');
const path = require('path');
const REPO = path.resolve(__dirname, '..', '..', '..').split('\\').join('/');
const SITE = 'https://techauditpros.com';
const SHELL = REPO + '/blog/what-is-erp-software-plain-english.html';
const ZOHO = '/contact/#enquiry';
const WA = 'https://wa.me/916282520339';
const V = '4';

const name = process.argv[2];
if (!name) { console.error('usage: node scripts/blog/rich/engine.js <post>'); process.exit(1); }
const post = require('./posts/' + name + '.js');
const CHECK = process.argv.includes('--check');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const read = f => fs.readFileSync(f, 'utf8');
const write = (f, s, crlf) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, crlf ? s.replace(/\r?\n/g, '\r\n') : s); };
const longDate = iso => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const usDate = iso => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// ---------- guards: house rules for anything this script publishes ----------
function guard(text, offer) {   // offer = a post about our own published trial or prices (post.offerPost)
  const bad = [
    [/(US\$|\$|£|€|₹|\bAED|\bRs\.?|\bINR)\s?\d/i, 'a price'],   // \b so "hours 30 minutes" is not read as "Rs 3"
    [/\bfree (audit|quote|consultation|strategy|call|trial)\b|\bfor free\b|\bfree of charge\b/i, 'a "free" offer'],
    [/aji\s*paul/i, "the owner's name"],
    [/appliance\s*kingdom|sherwood/i, 'a business that must not be named'],
    [/gst-?registered|gstin/i, 'GST wording'],
    [/kothamangalam/i, 'the old address'],
  ];
  for (const [re, what] of (offer ? bad.slice(2) : bad)) { const m = text.match(re); if (m) throw new Error('Guard: the post contains ' + what + ' ("' + m[0] + '")'); }
}

// ---------- shell ----------
const shell = read(SHELL);
const cut = (s, a, b) => { const i = s.indexOf(a); if (i < 0) throw new Error('shell: missing ' + a); const j = b ? s.indexOf(b, i) : s.length; if (j < 0) throw new Error('shell: missing ' + b); return s.slice(i, j); };
let head = shell.slice(0, shell.indexOf('</head>'));
const bodyTop = cut(shell, '<body', '<section class="article-hero">');
let tail = cut(shell, '<footer class="site-footer">');

const url = SITE + post.url;
const shareImg = SITE + post.share.image;
const setMeta = (attr, key, val) => {
  const re = new RegExp('(<meta ' + attr + '="' + key.replace(/[:.]/g, '\\$&') + '" content=")[^"]*(")');
  if (!re.test(head)) throw new Error('shell head: missing meta ' + key);
  head = head.replace(re, (m, a, b) => a + esc(val) + b);
};
head = head.replace(/<title>[\s\S]*?<\/title>/, '<title>' + esc(post.title) + '</title>');
setMeta('name', 'description', post.description);
setMeta('property', 'og:type', 'article');
setMeta('property', 'og:url', url);
setMeta('property', 'og:title', post.title);
setMeta('property', 'og:description', post.description);
setMeta('property', 'og:image', shareImg);
setMeta('property', 'og:image:width', String(post.share.w));
setMeta('property', 'og:image:height', String(post.share.h));
setMeta('property', 'og:image:alt', post.share.alt);
setMeta('property', 'og:image:type', 'image/jpeg');
setMeta('property', 'og:locale', post.locale || 'en_GB');
setMeta('name', 'twitter:title', post.title);
setMeta('name', 'twitter:description', post.description);
setMeta('name', 'twitter:image', shareImg);
setMeta('name', 'twitter:image:alt', post.share.alt);
if (!/<link href="[^"]*" rel="canonical"\s*\/?>/.test(head)) throw new Error('shell head: missing canonical');
head = head.replace(/<link href="[^"]*" rel="canonical"\s*\/?>/, '<link href="' + url + '" rel="canonical"/>');
head = head.replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>\s*/g, '');
// drop the shell post's own page data (keep the Organization block)
head = head.replace(/[ \t]*<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, block => {
  const first = (block.match(/"@type":\s*"([A-Za-z]+)"/) || [])[1];
  return first === 'Organization' ? block : '';
});

// ---------- content ----------
const wordsAll = strip(post.answerHtml + post.sections.map(s => s.html).join(' ') + post.faq.map(f => f.q + ' ' + f.a).join(' '));
const wordCount = wordsAll.split(' ').length;
const readMins = post.readMins || Math.max(3, Math.round(wordCount / 210));
guard(strip(post.title + ' ' + post.description + ' ' + post.h1 + ' ' + post.lede + ' ' + wordsAll + ' ' + (post.note || '')), post.offerPost === true);

const cta = c => `
<div class="rwx-cta">
  <div><p class="rwx-cta-tag">Get found. Sell more. Run smarter.</p><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>
  <div class="rwx-cta-btns">
    <a class="rwx-btn" href="${ZOHO}" target="_blank" rel="noopener">Start a Project</a>
    <a class="rwx-btn ghost" href="${WA}" target="_blank" rel="noopener">WhatsApp us</a>
  </div>
</div>`;

const titleOf = href => {
  const clean = href.replace(/#.*$/, '');
  const f = REPO + (clean.endsWith('/') ? clean + 'index.html' : clean);
  if (!fs.existsSync(f)) throw new Error('related link does not exist: ' + href);
  const t = (read(f).match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
  return t.replace(/\s*\|\s*TechAuditPros.*$/i, '').replace(/&amp;/g, '&').trim();
};
// every internal link in the post must point at a real file
const internal = [...(post.answerHtml + post.sections.map(s => s.html).join(' ')).matchAll(/href="(\/[^"#]*)(#[^"]*)?"/g)].map(m => m[1]);
for (const h of internal) {
  const f = REPO + (h.endsWith('/') ? h + 'index.html' : h);
  if (!fs.existsSync(f)) throw new Error('internal link does not exist: ' + h);
}

const toc = [...post.sections.map(s => ({ id: s.id, label: s.toc })), { id: 'questions', label: 'Questions and answers' }];
const tocList = '<ol>' + toc.map(t => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('') + '</ol>';
const sectionsHtml = post.sections.map(s => `<h2 id="${s.id}">${esc(s.h2)}</h2>\n${s.html.replace('{{CTA}}', post.cta ? cta(post.cta) : '').trim()}`).join('\n\n');
const faqHtml = post.faq.map((f, i) => `<details id="q${i + 1}"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n');
const relatedHtml = post.related.map(r => `<a href="${r.url}"><small>${esc(r.tag)}</small>${esc(r.title || titleOf(r.url))}</a>`).join('\n');
const sourcesHtml = post.sources.map(s => `<li><a href="${s.url}" rel="noopener">${esc(s.label)}</a></li>`).join('\n');
const enc = encodeURIComponent;
const ICON = {
  link: '<svg class="ln" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0zM3.3 8.4h3.4V20H3.3zM9.2 8.4h3.26v1.58h.05c.45-.86 1.56-1.77 3.22-1.77 3.44 0 4.07 2.26 4.07 5.2V20h-3.4v-5.86c0-1.4-.03-3.2-1.95-3.2s-2.25 1.52-2.25 3.1V20H9.2z"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78zm-1.08 16.17h1.7L7.4 4.74H5.58z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5zm0 1.8a7.7 7.7 0 1 1-3.9 14.3l-.4-.2-2.6.7.7-2.5-.3-.4A7.7 7.7 0 0 1 12 4.3zM9 7.6c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.100 0 1.200.9 2.400 1 2.600.2.2 1.800 2.800 4.400 3.900 2.200.9 2.600.7 3.100.6.5 0 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3l-1.800-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.9-.4-1.900-1.100-2.700-2.500-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.1-.5l-.8-2c-.2-.4-.4-.4-.6-.4z"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5" stroke-linecap="round"/></svg>',
  ...require('./social.js').ICON,
};
// the company's own profiles (not share links): see social.js
const follow = require('./social.js').followRow('rwx-follow', 'Follow us');
const share = `
<aside class="rwx-share" aria-label="Share this guide">
  <button type="button" data-share="copy" aria-label="Copy link">${ICON.link}</button>
  <a href="https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}" target="_blank" rel="noopener" aria-label="Share on LinkedIn">${ICON.linkedin}</a>
  <a href="https://twitter.com/intent/tweet?url=${enc(url)}&amp;text=${enc(post.h1)}" target="_blank" rel="noopener" aria-label="Share on X">${ICON.x}</a>
  <a href="https://wa.me/?text=${enc(post.h1 + ' ' + url)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp">${ICON.wa}</a>
</aside>`;

const lp = post.leadPic;
const leadPic = lp ? `<figure class="rwx-pic"><img src="${lp.src}" alt="${esc(lp.alt)}" width="${lp.w}" height="${lp.h}" decoding="async" /><figcaption>${lp.ai ? '<span class="rwx-ai">AI-made picture</span>' : ''}${esc(lp.caption)}</figcaption></figure>` : '';

const main = `
<main class="rwx" id="top">
<div class="rwx-wrap">
  <div class="rwx-top">
    <nav class="rwx-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blog</a> / ${esc(post.catLabel)}</nav>
    <p class="rwx-meta"><time datetime="${post.datePublished}">${longDate(post.datePublished)}</time><i></i><span>${readMins} min read</span>${post.region ? '<i></i><span>' + esc(post.region) + '</span>' : ''}</p>
    <h1>${esc(post.h1)}</h1>
    <p class="rwx-lede">${esc(post.lede)}</p>
    <div class="rwx-by"><img src="/assets/logoonly.svg" alt="" width="44" height="44" /><div><strong>TechAuditPros</strong><span>Software · Web · Marketing. Kochi, Kerala, India</span></div>${follow}</div>
  </div>
  <div class="rwx-grid">
    <aside class="rwx-toc" aria-label="On this page"><p>On this page</p>${tocList}</aside>
    <article class="rwx-body">
      <details class="rwx-toc-m"><summary>On this page</summary>${tocList}</details>
      <div class="rwx-answer">${post.answerHtml.trim()}</div>
${leadPic}

${sectionsHtml}

<h2 id="questions">Questions and answers</h2>
<div class="rwx-faq">
${faqHtml}
</div>

<h2 id="related">Related guides and pages</h2>
<div class="rwx-related">
${relatedHtml}
</div>

<h2 id="sources">Sources</h2>
<ul class="rwx-sources">
${sourcesHtml}
</ul>
<p class="rwx-note">${post.note}</p>
    </article>
${share}
  </div>
</div>
</main>
<div class="rwx-search" role="search" data-index="/assets/js/blog-search-index.json?v=${post.datePublished}" data-ask="${WA}" data-prompts="${esc(JSON.stringify(post.prompts))}">
  <div class="rwx-results" aria-live="polite"></div>
  <form autocomplete="off"><input type="search" name="q" aria-label="Search this guide and our blog" placeholder="${esc(post.prompts[0])}" /><button type="submit" aria-label="Search">${ICON.search}</button></form>
</div>
`;

// ---------- page data ----------
const ld = o => '<script type="application/ld+json">\n' + JSON.stringify(o, null, 2) + '\n</script>';
const org = { '@type': 'Organization', name: 'TechAuditPros', url: SITE + '/' };
const blocks = [
  ld({
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.h1, description: post.description,
    image: [shareImg], datePublished: post.datePublished, dateModified: post.dateModified || post.datePublished,
    author: org, publisher: { ...org, logo: { '@type': 'ImageObject', url: SITE + '/assets/logoonly.svg' } },
    mainEntityOfPage: url, inLanguage: 'en', articleSection: post.catLabel, wordCount,
  }),
  ld({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog/' },
      { '@type': 'ListItem', position: 3, name: post.h1, item: url },
    ],
  }),
  ld({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: post.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }),
];
if (post.video) blocks.push(ld({
  '@context': 'https://schema.org', '@type': 'VideoObject', name: post.video.name, description: post.video.description,
  thumbnailUrl: [SITE + post.video.poster], uploadDate: post.video.uploadDate, duration: post.video.duration,
  contentUrl: SITE + post.video.src, ...(post.video.watch ? { url: SITE + post.video.watch } : {}), // film page under /videos/, see scripts/videos/
}));

head += [
  '<link rel="alternate" hreflang="' + (post.hreflang || 'en') + '" href="' + url + '" />',
  '<link rel="alternate" hreflang="x-default" href="' + url + '" />',
  '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:wght@400;500&amp;display=swap" rel="stylesheet"/>',
  '<link href="/assets/css/rich-post.css?v=' + V + '" rel="stylesheet"/>',
  ...blocks,
].join('\n') + '\n';

tail = tail.replace('</body>', '<script src="/assets/js/rich-post.js?v=' + V + '" defer></script>\n</body>');
const page = head + '</head>\n' + bodyTop + main + tail;

// ---------- checks on the finished page ----------
const h1s = (page.match(/<h1[\s>]/g) || []).length;
if (h1s !== 1) throw new Error('page has ' + h1s + ' h1 elements');
for (const b of page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(b[1]);
for (const m of main.matchAll(/(?:src|poster)="(\/assets\/[^"?]+)/g)) if (!fs.existsSync(REPO + m[1])) throw new Error('missing file: ' + m[1]);
const report = { url: post.url, words: wordCount, readMins, sections: post.sections.length, questions: post.faq.length, titleLength: post.title.length, descriptionLength: post.description.length };
if (CHECK) { console.log('CHECK ok', JSON.stringify(report)); process.exit(0); }

write(REPO + post.url + 'index.html', page, true);

// ---------- blog list: card + list data ----------
let hub = read(REPO + '/blog/index.html');
if (!hub.includes('href="' + post.url + '"')) {
  const card = `<a class="post-card" data-cat="${post.cat}" data-sub="${esc(post.catLabel)}" data-date="${post.datePublished}" href="${post.url}">
                <div class="post-media"><img src="${post.card.image}" alt="${esc(post.h1)}" width="${post.card.w}" height="${post.card.h}" loading="lazy" decoding="async" /></div>
                <div class="post-card-body">
                    <span class="post-tag">${esc(post.catLabel)}</span>
                    <h3>${esc(post.h1)}</h3>
                    <p>${esc(post.description)}</p>
                    <span class="post-meta"><span>${usDate(post.datePublished)}</span><span>&bull;</span><span>${readMins} min read</span></span>
                </div>
            </a>
            `;
  const at = hub.indexOf('<a class="post-card"');
  if (at < 0) throw new Error('blog list: no post-card found');
  hub = hub.slice(0, at) + card + hub.slice(at);
  const n = Number((hub.match(/"numberOfItems":\s*(\d+)/) || [])[1]);
  if (n) {
    const lastRe = new RegExp('(\\{\\s*"@type":\\s*"ListItem",\\s*"position":\\s*' + n + ',\\s*"url":\\s*"[^"]+"\\s*\\})');
    if (lastRe.test(hub)) {
      hub = hub.replace(lastRe, '$1,\n        { "@type": "ListItem", "position": ' + (n + 1) + ', "url": "' + url + '" }');
      hub = hub.replace(/("numberOfItems":\s*)\d+/, '$1' + (n + 1));
    }
  }
  write(REPO + '/blog/index.html', hub, true);
}

// ---------- search list for the floating search (all posts on the blog list) ----------
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, "'").replace(/&mdash;|&ndash;/g, ' - ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
const seen = new Set(), index = [];
for (const m of hub.matchAll(/<a class="post-card"[^>]*href="([^"]+)"[^>]*>[\s\S]*?<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)) {
  if (seen.has(m[1])) continue; seen.add(m[1]);
  index.push({ t: decode(strip(m[2])), u: m[1], d: decode(strip(m[3])) });
}
write(REPO + '/assets/js/blog-search-index.json', JSON.stringify(index), false);

// ---------- blog hub: redraw the featured block and the topic counts from the cards now in the page ----------
require('../hub/build_hub.js').build();

// ---------- sitemap + llms.txt ----------
let sm = read(REPO + '/sitemap.xml');
if (!sm.includes('<loc>' + url + '</loc>')) {
  const line = '  <url><loc>' + url + '</loc><lastmod>' + post.datePublished + '</lastmod></url>';
  const lines = sm.split(/\r?\n/);
  let at = lines.findIndex(l => { const u = (l.match(/<loc>([^<]+)<\/loc>/) || [])[1]; return u && u > url; });
  if (at < 0) at = lines.findIndex(l => l.includes('</urlset>'));
  lines.splice(at, 0, line);
  write(REPO + '/sitemap.xml', lines.join('\n'), /\r\n/.test(sm));
}
let llms = read(REPO + '/llms.txt');
if (post.llms && !llms.includes(url)) {
  const lines = llms.split(/\r?\n/);
  const g = lines.findIndex(l => /^## Guides/.test(l));
  if (g < 0) throw new Error('llms.txt: no Guides section');
  let end = lines.findIndex((l, i) => i > g && /^## /.test(l));
  if (end < 0) end = lines.length;
  while (end > g && lines[end - 1].trim() === '') end--;
  lines.splice(end, 0, '- [' + post.h1 + '](' + url + '): ' + post.llms);
  write(REPO + '/llms.txt', lines.join('\n'), /\r\n/.test(llms));
}
console.log('BUILT', JSON.stringify({ ...report, searchList: index.length }));
