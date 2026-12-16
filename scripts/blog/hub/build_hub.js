'use strict';
// Blog hub builder: redraws /blog/index.html in the same family as the rich blog posts.
// Usage: node scripts/blog/hub/build_hub.js        (safe to run again; it rebuilds from the cards already in the page)
//
// What it keeps: the site header, menu and footer, the head (title, share tags, page data for Google) and every
// post card (<a class="post-card" ...>), so scripts/blog/rich/engine.js can go on adding a card before the first one.
// What it draws: headline, the three newest guides as a featured block, topic tabs with counts, the card grid
// (12 at a time, "Show more"), a floating search, the "Start here" row, the follow row and the Start a Project band.
// The rich post builder calls build() after it adds a card, so the featured block and the counts stay right.
const fs = require('fs');
const path = require('path');
const REPO = path.resolve(__dirname, '..', '..', '..').split('\\').join('/');
const HUB = REPO + '/blog/index.html';
const POSTS = REPO + '/scripts/blog/rich/posts';
const ZOHO = 'https://forms.zohopublic.in/infotechau1/form/ContactUs/formperma/dbhRozkUnAh8YL0_CF5nUiAKfUFzPOL3FKmZnW6D0Fg';
const WA = 'https://wa.me/916282520339';
const V = '2';
const START = '<!-- hubx:start -->', END = '<!-- hubx:end -->';
const PAGE = 12, FEATURED = 3;
const SOCIAL = require('../rich/social.js');

const TOPICS = [
  ['all', 'All'],
  ['erp', 'ERP & Software'],
  ['web', 'Web Development'],
  ['seo', 'SEO & AI Search'],
  ['out', 'Outsourcing & Agencies'],
];
// The three beginner guides, with a real link up to the service page each one belongs to.
const STARTERS = [
  { tag: 'ERP & Software', url: '/blog/what-is-erp-software-plain-english.html', title: 'What Is ERP Software? A Plain-English Guide',
    text: 'One system for inventory, orders, finance and people: what ERP replaces, and the honest signs you need one.', service: ['/erp-software/', 'Our ERP service'] },
  { tag: 'Web Development', url: '/blog/website-design-vs-development.html', title: 'Website Design vs. Development: The Difference',
    text: 'Two disciplines, priced differently, and how to buy both without a three-vendor headache.', service: ['/website-design/', 'Our website service'] },
  { tag: 'SEO & AI Search', url: '/blog/what-is-seo.html', title: 'What Is SEO and How Does It Work?',
    text: 'How Google and AI engines find, understand and recommend a site: the three types of SEO, what it costs, how long it takes.', service: ['/seo-aeo-geo/', 'Our SEO service'] },
];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attr = (s, n) => (s.match(new RegExp('\\b' + n + '="([^"]*)"')) || [])[1] || '';
const SEARCH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5" stroke-linecap="round"/></svg>';

function richPosts() {
  const map = {};
  if (!fs.existsSync(POSTS)) return map;
  for (const f of fs.readdirSync(POSTS)) if (f.endsWith('.js')) { const p = require(POSTS + '/' + f); if (p && p.url) map[p.url] = p; }
  return map;
}

function build() {
  let h = fs.readFileSync(HUB, 'utf8').replace(/\r\n/g, '\n');

  // ---------- the cards already in the page ----------
  const cards = [...h.matchAll(/<a class="post-card"([^>]*)>([\s\S]*?)<\/a>/g)].map((m, i) => {
    const a = m[1].replace(/\s*data-first="[^"]*"/, ''), inner = m[2];
    const c = {
      i, cat: attr(a, 'data-cat'), sub: attr(a, 'data-sub'), date: attr(a, 'data-date'), href: attr(a, 'href'),
      img: (inner.match(/<img[^>]*>/) || [''])[0],
      tag: ((inner.match(/<span class="post-tag">([\s\S]*?)<\/span>/) || [])[1] || '').trim(),
      h3: ((inner.match(/<h3>([\s\S]*?)<\/h3>/) || [])[1] || '').trim(),
      p: ((inner.match(/<\/h3>\s*<p>([\s\S]*?)<\/p>/) || [])[1] || '').trim(),
      meta: [...((inner.match(/<span class="post-meta">([\s\S]*?)<\/span>\s*<\/div>/) || [])[1] || '').matchAll(/<span>([\s\S]*?)<\/span>/g)].map(x => x[1].trim()).filter(t => !/^(&bull;|•|·)$/.test(t)),
    };
    for (const k of ['cat', 'date', 'href', 'img', 'h3', 'p']) if (!c[k]) throw new Error('hub: card ' + (i + 1) + ' has no ' + k + ' (' + c.href + ')');
    return c;
  });
  if (cards.length < 20) throw new Error('hub: only ' + cards.length + ' cards found; refusing to rebuild');
  const seen = new Set();
  for (const c of cards) { if (seen.has(c.href)) throw new Error('hub: card twice: ' + c.href); seen.add(c.href); }
  cards.sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : x.i - y.i));   // newest first, same-day order kept
  // covers waiting for a new premium picture are never in the big block (owner's word 16-12-2026); empty this list when the new covers are in
  const HOLD = ['/blog/website-development-company-india/', '/blog/web-design-services-india/'];
  { const held = HOLD.map(u => cards.findIndex(c => c.href === u)).filter(i => i >= 0 && i < FEATURED + HOLD.length).sort((x, y) => y - x).map(i => cards.splice(i, 1)[0]); cards.splice(FEATURED, 0, ...held.reverse()); }
  const n = cards.length;
  const count = {}; for (const c of cards) count[c.cat] = (count[c.cat] || 0) + 1;
  for (const k of Object.keys(count)) if (!TOPICS.some(t => t[0] === k)) throw new Error('hub: unknown topic "' + k + '"');

  // ---------- pieces ----------
  const rich = richPosts();
  const metaLine = c => '<p class="hubx-meta">' + c.meta.map(t => '<span>' + t + '</span>').join('<i></i>') + '</p>';
  const pic = (c, big) => {
    const lp = (rich[c.href] || {}).hubPic || (rich[c.href] || {}).leadPic;   // hubPic: the magazine-cover photo, cropped wide
    if (lp) return `<img src="${lp.src}" alt="" width="${lp.w}" height="${lp.h}" ${big ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />`;
    let t = c.img.replace(/\salt="[^"]*"/, ' alt=""').replace(/\ssizes="[^"]*"/, ' sizes="(max-width:960px) 100vw, ' + (big ? 760 : 470) + 'px"');
    if (big) t = t.replace(/\sloading="lazy"/, ' fetchpriority="high"');
    return t;
  };
  const feat = cards.slice(0, FEATURED);
  const featured = `
  <section class="hubx-featured" aria-label="Latest guides">
    <a class="hubx-feat-main" href="${feat[0].href}">
      <div class="hubx-pic">${pic(feat[0], true)}</div>
      <p class="hubx-kicker"><b>Latest</b><i></i>${feat[0].tag || feat[0].sub}</p>
      <h2>${feat[0].h3}</h2>
      <p class="hubx-ex">${feat[0].p}</p>
      ${metaLine(feat[0])}
    </a>
    <div class="hubx-feat-side">
${feat.slice(1).map(c => `      <a class="hubx-feat-item" href="${c.href}">
        <div class="hubx-pic">${pic(c, false)}</div>
        <p class="hubx-kicker">${c.tag || c.sub}</p>
        <h3>${c.h3}</h3>
        ${metaLine(c)}
      </a>`).join('\n')}
    </div>
  </section>`;

  const tabs = TOPICS.filter(([k]) => k === 'all' || count[k]).map(([k, name], i) =>
    `<button type="button" data-topic="${k}" data-name="${esc(k === 'all' ? 'All guides' : name)}" aria-pressed="${i === 0}"${i === 0 ? ' class="on"' : ''}>${esc(name)} <sup>${k === 'all' ? n : count[k]}</sup></button>`).join('\n      ');

  const grid = cards.map((c, i) => {
    const first = i < FEATURED ? ' data-first="feat"' : i >= FEATURED + PAGE ? ' data-first="more"' : '';
    return `<a class="post-card" data-cat="${c.cat}" data-sub="${c.sub}" data-date="${c.date}"${first} href="${c.href}">
      <div class="post-media">${c.img}</div>
      <div class="post-card-body">
        <span class="post-tag">${c.tag || c.sub}</span>
        <h3>${c.h3}</h3>
        <p>${c.p}</p>
        <span class="post-meta">${c.meta.map(t => '<span>' + t + '</span>').join('<span>&bull;</span>')}</span>
      </div>
    </a>`;
  }).join('\n    ');

  const starters = STARTERS.map(s => {
    if (!fs.existsSync(REPO + s.url)) throw new Error('hub: starter guide missing: ' + s.url);
    if (!fs.existsSync(REPO + s.service[0] + 'index.html')) throw new Error('hub: service page missing: ' + s.service[0]);
    return `      <div class="hubx-start-card">
        <small>${esc(s.tag)}</small>
        <h3><a href="${s.url}">${esc(s.title)}</a></h3>
        <p>${esc(s.text)}</p>
        <div class="hubx-start-links"><a href="${s.url}">Read the guide &rarr;</a><a href="${s.service[0]}">${esc(s.service[1])}</a></div>
      </div>`;
  }).join('\n');

  const prompts = ['Search ' + n + ' guides', 'Try: cloud ERP', 'Try: website cost', 'Try: local SEO', 'Try: AI search'];
  const main = `${START}
<main class="hubx" id="top">
<div class="hubx-wrap">
  <div class="hubx-top">
    <nav class="hubx-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Blog</nav>
    <div class="hubx-head">
      <h1>Ideas to help you get found, sell more and <em>run smarter.</em></h1>
      <p class="hubx-lede">Plain-English guides on ERP software, websites and search on Google and AI. ${n} guides so far, written to be used, not just read.</p>
    </div>
  </div>
${featured}

  <div class="hubx-bar" id="all-posts">
    <h2>All guides</h2>
    <div class="hubx-tabs" role="group" aria-label="Topics">
      ${tabs}
    </div>
  </div>
  <div class="hubx-grid" id="postGrid">
    ${grid}
  </div>
  <p class="hubx-empty" hidden>No guide matches that yet. Try a shorter word, or <a href="${WA}" target="_blank" rel="noopener">ask us on WhatsApp</a>.</p>
  <div class="hubx-more"><button type="button">Show more guides</button><p class="hubx-count" aria-live="polite"></p></div>

  <section class="hubx-start" aria-labelledby="start-h">
    <h2 id="start-h">New to a topic? Start here.</h2>
    <p>Three guides that explain the basics in plain English.</p>
    <div class="hubx-start-grid">
${starters}
    </div>
  </section>

  <section class="hubx-end">
    ${SOCIAL.followRow('hubx-follow', 'Follow TechAuditPros')}
    <div class="hubx-cta" id="contact">
      <div><p class="hubx-cta-tag">Get found. Sell more. Run smarter.</p><h2>Reading is the first step. Building is the next.</h2><p>Tell us what you are working on. We will reply by email or WhatsApp and help you take the next step.</p></div>
      <div class="hubx-cta-btns">
        <a class="hubx-btn" href="${ZOHO}" target="_blank" rel="noopener">Start a Project</a>
        <a class="hubx-btn ghost" href="${WA}" target="_blank" rel="noopener">WhatsApp us</a>
      </div>
    </div>
  </section>
</div>
<div class="hubx-search" data-prompts="${esc(JSON.stringify(prompts))}">
  <form role="search" action="/blog/" autocomplete="off">
    <input type="search" name="q" aria-label="Search the guides" placeholder="${esc(prompts[0])}" />
    <button type="button" data-clear aria-label="Clear the search" hidden>&times;</button>
    <button type="submit" aria-label="Search">${SEARCH_ICON}</button>
  </form>
</div>
</main>
${END}
`;

  // ---------- put it in the page ----------
  const foot = h.indexOf('<footer class="site-footer"');
  if (foot < 0) throw new Error('hub: footer not found');
  let from = h.indexOf(START);
  if (from < 0) from = h.indexOf('<section class="tap-new-hero');
  if (from < 0 || from > foot) throw new Error('hub: could not find where the page body starts');
  h = h.slice(0, from) + main + '\n' + h.slice(foot);

  // ---------- head: old hub styles out, new stylesheet in, guide count kept right ----------
  h = h.replace(/<style[^>]*>\s*\/\* -+ BLOG HUB -+ \*\/[\s\S]*?<\/style>\s*/, '');
  const links = [
    '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:ital,wght@0,400;0,500;1,400&amp;display=swap" rel="stylesheet"/>',
    '<link href="/assets/css/blog-hub.css?v=' + V + '" rel="stylesheet"/>',
    '<script>document.documentElement.classList.add("hubx-js")</script>',
  ].join('\n');
  h = h.replace(/<!-- hubx:head -->[\s\S]*?<!-- \/hubx:head -->\n?/, '');
  h = h.replace('</head>', '<!-- hubx:head -->\n' + links + '\n<!-- /hubx:head -->\n</head>');
  h = h.replace(/(<meta name="description" content="[^"]*?)\d+ guides and growing\./, '$1' + n + ' guides and growing.');

  // ---------- scripts: the old hero and old list scripts out, the new one in ----------
  h = h.replace(/<script>(?:(?!<\/script>)[\s\S])*?getElementById\('heroCanvas'\)(?:(?!<\/script>)[\s\S])*?<\/script>\s*/, '');
  h = h.replace(/<script>(?:(?!<\/script>)[\s\S])*?querySelectorAll\('\.bloghub-pill'\)(?:(?!<\/script>)[\s\S])*?<\/script>\s*/, '');
  h = h.replace(/<script src="\/assets\/js\/blog-hub\.js[^"]*" defer><\/script>\n?/, '');
  h = h.replace('</body>', '<script src="/assets/js/blog-hub.js?v=' + V + '" defer></script>\n</body>');

  // ---------- checks ----------
  const h1s = (h.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) throw new Error('hub: ' + h1s + ' h1 elements');
  const after = (h.match(/<a class="post-card"/g) || []).length;
  if (after !== n) throw new Error('hub: ' + after + ' cards after the rebuild, ' + n + ' before');
  for (const b of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(b[1]);
  for (const m of main.matchAll(/href="(\/[^"#?]*)/g)) {
    const f = REPO + (m[1].endsWith('/') ? m[1] + 'index.html' : m[1]);
    if (!fs.existsSync(f)) throw new Error('hub: link does not exist: ' + m[1]);
  }
  for (const m of main.matchAll(/\ssrc="(\/assets\/[^"?]+)/g)) if (!fs.existsSync(REPO + m[1])) throw new Error('hub: missing file: ' + m[1]);
  if (/id="contact"/.test(h.slice(0, from))) { /* the menu links to #contact; the band above carries that id */ }

  fs.writeFileSync(HUB, h.replace(/\n/g, '\r\n'));
  return { cards: n, topics: count, featured: feat.map(c => c.href) };
}

module.exports = { build };
if (require.main === module) console.log('HUB BUILT', JSON.stringify(build()));
