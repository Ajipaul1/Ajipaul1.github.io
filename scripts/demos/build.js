'use strict';
// Live demo pages: /demo/ (the list) and /demo/<slug>/ (one product page per entry in demos.js, with the working app in a frame).
//   node scripts/demos/build.js
// Pictures first: node scripts/demos/shots.js (screens of the apps, cards and share pictures).
// Afterwards: node scripts/demos/links.js, add_clarity.js, page_health.py, duplicate_check.js.
const fs = require('fs'), path = require('path');
const REPO = path.resolve(__dirname, '..', '..').split('\\').join('/');
const SITE = 'https://techauditpros.com', DEMOS = require('./demos.js'), V = '1', IMG = '/assets/images/demo/';
const WA = 'https://wa.me/916282520339', ZOHO = 'https://forms.zohopublic.in/infotechau1/form/ContactUs/formperma/dbhRozkUnAh8YL0_CF5nUiAKfUFzPOL3FKmZnW6D0Fg';
const read = f => fs.readFileSync(f, 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ld = o => '<script type="application/ld+json">\n' + JSON.stringify(o, null, 2) + '\n</script>';
const plain = s => s.replace(/<sup>[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, '');
function guard(name, text) {
  for (const [re, what] of [[/(US\$|\$|£|€|₹|\bAED|\bRs\.?|\bINR)\s?\d/i, 'a price'], [/\bfree (audit|quote|consultation|strategy|call|trial)\b|\bfor free\b|\bfree of charge\b/i, 'a "free" offer'],
    [/aji\s*paul/i, "the owner's name"], [/appliance\s*kingdom|sherwood/i, 'a business that must not be named'], [/gst-?registered|gstin/i, 'GST wording'], [/kothamangalam/i, 'the old address'], [/[—–]/, 'a long dash']]) {
    const m = text.match(re); if (m) throw new Error(name + ': contains ' + what + ' ("' + m[0] + '")');
  }
}
const shell = read(REPO + '/blog/what-is-erp-software-plain-english.html').replace(/\r\n/g, '\n');
const HEAD = shell.slice(0, shell.indexOf('</head>')), BODY = shell.slice(shell.indexOf('<body'), shell.indexOf('<section class="article-hero">')), TAIL = shell.slice(shell.indexOf('<footer class="site-footer">'));

function page({ url, title, desc, img, alt, main, blocks }) {
  let head = HEAD; const full = SITE + url, pic = SITE + img;
  if (title.length > 60 || desc.length > 145) throw new Error(url + ': title or description too long');
  const set = (attr, key, val) => { const re = new RegExp('(<meta ' + attr + '="' + key.replace(/[:.]/g, '\\$&') + '" content=")[^"]*(")'); if (!re.test(head)) throw new Error('shell head: missing meta ' + key); head = head.replace(re, (m, a, b) => a + esc(val) + b); };
  head = head.replace(/<title>[\s\S]*?<\/title>/, '<title>' + esc(title) + '</title>');
  for (const [a, k, v] of [['name', 'description', desc], ['property', 'og:type', 'website'], ['property', 'og:url', full], ['property', 'og:title', title], ['property', 'og:description', desc], ['property', 'og:image', pic], ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'], ['property', 'og:image:alt', alt], ['property', 'og:image:type', 'image/jpeg'], ['property', 'og:locale', 'en_GB'], ['name', 'twitter:title', title], ['name', 'twitter:description', desc], ['name', 'twitter:image', pic], ['name', 'twitter:image:alt', alt]]) set(a, k, v);
  head = head.replace(/<link href="[^"]*" rel="canonical"\s*\/?>/, '<link href="' + full + '" rel="canonical"/>').replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>\s*/g, '')
    .replace(/[ \t]*<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, b => (b.match(/"@type":\s*"([A-Za-z]+)"/) || [])[1] === 'Organization' ? b : '');
  head += '<link rel="alternate" hreflang="en" href="' + full + '" />\n<link rel="alternate" hreflang="x-default" href="' + full + '" />\n<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:wght@400;500&amp;display=swap" rel="stylesheet"/>\n<link href="/assets/css/rich-post.css?v=4" rel="stylesheet"/>\n<link href="/assets/css/demo-pages.css?v=' + V + '" rel="stylesheet"/>\n' + blocks.map(ld).join('\n') + '\n';
  const out = head + '</head>\n' + BODY + main + TAIL.replace('</body>', '<script src="/assets/js/demo-pages.js?v=' + V + '" defer></script>\n</body>');
  if ((out.match(/<h1[\s>]/g) || []).length !== 1) throw new Error(url + ': not exactly one h1');
  for (const b of out.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(b[1]);
  for (const m of main.matchAll(/(?:src|href)="(\/[^"?#]*)/g)) { const f = REPO + m[1]; if (m[1] !== url && m[1] !== '/demo/' && !DEMOS.some(d => m[1] === '/demo/' + d.slug + '/') && !fs.existsSync(m[1].endsWith('/') ? f + 'index.html' : f)) throw new Error(url + ': missing ' + m[1]); }
  fs.mkdirSync(REPO + url, { recursive: true }); fs.writeFileSync(REPO + url + 'index.html', out.replace(/\r\n/g, '\n').replace(/\n/g, '\r\n'));
}
const ORG = { '@type': 'Organization', name: 'TechAuditPros', url: SITE + '/' };
const crumbs = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) });
const faqLd = list => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
const faqHtml = list => `<div class="rwx-faq">${list.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div>`;
const pic = (f, alt, w, h, eager) => `<img src="${IMG}${f}.webp" alt="${esc(alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'} />`;
const talk = (t, p) => `<section class="dm-talk" id="talk"><div class="dm-in"><div><p class="dm-tag">Get found. Sell more. Run smarter.</p><h2>${esc(t)}</h2><p>${esc(p)}</p></div><div class="dm-btns"><a class="dm-btn" href="${ZOHO}" target="_blank" rel="noopener">Start a Project</a><a class="dm-btn line" href="${WA}" target="_blank" rel="noopener">WhatsApp us</a></div></div></section>`;

// the tyre demo has its own app; it is listed here so that all demos can be found in one place
const TYRE = { name: 'Tyre distributor ERP', short: 'Trade and distribution', app: '/demo/tyre-erp/', url: '/erp-software/', img: 'tyre-erp-card', card: 'Sales today, tyres in stock, invoices, money to collect and money to pay, on one screen for the owner of a distribution business.', more: 'Read about our ERP' };
const LIST = DEMOS.map(d => ({ name: d.name, short: d.short, app: '/demo/' + d.slug + '/app/', url: '/demo/' + d.slug + '/', img: d.slug + '-poster', card: d.card, more: 'What it does' })).concat([TYRE]);
const card = c => `<article class="dm-card"><a class="dm-shot" href="${c.app}" target="_blank" rel="noopener" aria-label="Open the live demo: ${esc(c.name)}">${pic(c.img, 'Screen of the live demo: ' + c.name, 1440, 900)}</a><div><p class="dm-for">${esc(c.short)}</p><h3><a href="${c.url}">${esc(c.name)}</a></h3><p>${esc(c.card)}</p><p class="dm-btns"><a class="dm-btn" href="${c.app}" target="_blank" rel="noopener">Open the demo</a><a class="dm-more" href="${c.url}">${c.more}</a></p></div></article>`;
const HOW = [['Tell us about your business', 'By the enquiry form, WhatsApp or a Google Meet call.'], ['We learn how you work', 'What you have today, and what goes wrong.'], ['A written scope and price', 'You see what will be built and what it costs before any work starts.'], ['We build, you watch it grow', 'You tell us what to change while it is easy to change.'], ['Launch and training', 'We put it live and show your team how to use it.'], ['We stay with you', 'Changes, new parts and fixes when you need them.']];

for (const d of DEMOS) {
  guard(d.slug, JSON.stringify(d));
  const url = '/demo/' + d.slug + '/', app = url + 'app/', go = h => app + '#' + h, NT = 'target="_blank" rel="noopener"';
  const table = (heads, rows, cls) => `<div class="dm-tw"><table class="dm-table ${cls || ''}"><thead><tr>${heads.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td data-h="${esc(heads[i])}">${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const main = `
<main class="rwx dm" id="top" style="--ac:${d.accent};--wash:${d.wash}">
<section class="dm-hero"><div class="dm-in">
  <nav class="rwx-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/demo/">Live demos</a> / ${esc(d.name)}</nav>
  <h1>${esc(d.h1)}</h1>
  <p class="dm-lede">${esc(d.lede)}</p>
  <p class="dm-btns"><a class="dm-btn" href="${app}" data-demo="${d.start}" ${NT}>Open the live demo</a><a class="dm-more" href="#talk">Talk to us about yours</a></p>
  <p class="dm-note">No sign-up. Invented people and sample prices. Nothing you type leaves your browser.</p>
  <div class="dm-frame" id="demo" data-app="${app}"><a class="dm-poster" href="${app}" data-demo="${d.start}" ${NT}>${pic(d.slug + '-poster', d.shots.poster, 1440, 900, true)}<span>Start the demo</span></a></div>
</div></section>
<section class="dm-in dm-try"><h2>${esc(d.tryH)}</h2><ol>${d.steps.map(([h, t, g]) => `<li><a href="${go(g)}" data-demo="${g}" ${NT}><strong>${esc(h)}</strong><span>${esc(t)}</span></a></li>`).join('')}</ol></section>
<section class="dm-in dm-text"><h2 id="answer">${esc(d.q)}</h2><div class="rwx-answer"><span class="tag">Short answer</span><p>${esc(d.a)}</p></div></section>
<section class="dm-in dm-probs"><h2 id="problems">${esc(d.probH)}</h2>
${d.probs.map(p => `<article>${pic('p-' + p.img, p.alt, 1200, 800)}<div><h3>${esc(p.h)}</h3><p>${esc(p.p)}</p><p class="dm-fix"><strong>With the system:</strong> ${esc(p.f)}</p><a class="dm-more" href="${go(p.go)}" data-demo="${p.go}" ${NT}>${esc(p.l)}</a></div></article>`).join('\n')}
</section>
<section class="dm-scr"><div class="dm-in"><h2 id="screens">${esc(d.scrH)}</h2><div class="dm-screens">${d.screens.map(([k, h, t]) => `<figure><a href="${IMG}${d.slug}-${k}.webp" target="_blank" aria-label="See the picture of ${esc(h)} in full size">${pic(d.slug + '-' + k, 'Screen: ' + h, 1440, 900)}</a><figcaption><h3>${esc(h)}</h3><p>${esc(t)}</p></figcaption></figure>`).join('')}</div><p class="dm-alsoin">${esc(d.more)}</p></div></section>
<section class="dm-in dm-two"><div><h2 id="who">${esc(d.whoH)}</h2><ul class="dm-list">${d.who.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div><div><h2 id="extra">${esc(d.extraH)}</h2>${d.extra}</div></section>
<section class="dm-in dm-wide"><h2 id="tax">${esc(d.taxH)}</h2><p>${esc(d.taxP)}</p>${table(d.taxHeads, d.tax)}</section>
<section class="dm-in dm-wide"><h2 id="compare">${esc(d.cmpH)}</h2>${table(d.cmp[0], d.cmp.slice(1), 'cmp')}<p class="dm-honest">${d.cmpP}</p></section>
<section class="dm-in dm-wide"><h2 id="how">How we make it yours</h2><ol class="dm-how">${HOW.map(([h, t]) => `<li><strong>${h}</strong><span>${t}</span></li>`).join('')}</ol></section>
${talk(d.ctaH, d.ctaP)}
<section class="dm-in dm-text"><h2 id="questions">Questions people ask</h2>${faqHtml(d.faq)}
<h2>Read next</h2><ul class="dm-next">${d.guides.map(([u, t]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul>
<h2 id="sources">Sources</h2><ol class="rwx-sources">${d.sources.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ol>
<p class="rwx-note">The scenes with people are AI-made pictures. The businesses and people in the demo are invented. Tax rates are examples, not advice.</p></section>
<section class="dm-in dm-other"><h2>Other live demos</h2><div class="dm-cards">${LIST.filter(c => c.url !== url).map(card).join('')}</div></section>
</main>
`;
  page({
    url, title: d.title, desc: d.desc, img: IMG + d.slug + '-share.jpg', alt: d.name + ', a live demo by TechAuditPros', main, blocks: [
      { '@context': 'https://schema.org', '@type': 'WebApplication', '@id': SITE + url + '#app', name: d.name + ' (live demo)', url: SITE + app, mainEntityOfPage: SITE + url, description: d.a, applicationCategory: 'BusinessApplication', operatingSystem: 'Any, in a web browser', browserRequirements: 'Requires JavaScript', inLanguage: 'en', image: SITE + IMG + d.slug + '-share.jpg', screenshot: ['poster', ...d.screens.map(s => s[0])].map(k => SITE + IMG + d.slug + '-' + k + '.webp'), featureList: d.screens.map(s => s[1]).concat(d.steps.map(s => s[0])), creator: ORG, publisher: ORG },
      crumbs([['Home', '/'], ['Live demos', '/demo/'], [d.name, url]]), faqLd([[d.q, d.a], ...d.faq])],
  });
}

// ---------- the list ----------
const ANS = 'A live ERP demo is a working copy of business software filled with sample data. You press the same buttons your staff would press, so you can judge in minutes whether the screens make sense. TechAuditPros keeps its demos open to everyone, without an account.';
const hubFaq = [['Do I have to sign up to open a demo?', 'No. Each demo opens with one click. There is no form, no email and no call before you see it.'],
  ['Are these real systems?', 'They are working demos with sample data. The screens and the sums are real, the businesses and people in them are invented. A system for your business gets its own database, staff logins and backups.'],
  ['Can I see my own name in it?', 'Yes. In the hotel and the quote demo, press Make it yours, type your business name and choose a colour. Only your browser keeps it.'],
  ['My business is not in the list. Can you build it?', 'Probably, yes. The demos show how we think. Tell us how your day works, and we answer with a written scope and price before any work starts.']];
const hubDesc = 'Open working business software with one click: a hotel system, a quote desk for sales teams and a tyre distributor ERP. No sign-up.';
guard('hub', JSON.stringify([hubFaq, hubDesc, LIST, ANS]));
page({
  url: '/demo/', title: 'Live ERP Demos You Can Open Now | TechAuditPros', desc: hubDesc, img: IMG + 'live-demos-share.jpg', alt: 'Live business software demos by TechAuditPros', main: `
<main class="rwx dm" id="top">
<section class="dm-hub"><div class="dm-in">
  <nav class="rwx-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Live demos</nav>
  <h1>Business software you can open and try</h1>
  <p class="dm-lede">Many software companies ask for your phone number before you see a single screen. We leave the door open. Click around, make a mistake, send yourself an invoice.</p>
  <div class="dm-cards big">${LIST.map(card).join('')}</div>
</div></section>
<section class="dm-in dm-text"><h2 id="answer">What is a live ERP demo?</h2><div class="rwx-answer"><span class="tag">Short answer</span><p>${ANS}</p></div>
<h2>How to judge any demo, ours included</h2><ul class="dm-list"><li><strong>Do one real task.</strong> Register a guest, write a quote, find an unpaid bill. Count the clicks.</li><li><strong>Give it to the person who will use it.</strong> If the front desk understands it without you, that is a good sign.</li><li><strong>Make a mistake on purpose.</strong> Book a taken room. Give too much discount. See what the system says.</li><li><strong>Open it on a phone.</strong> Half of the work does not happen at a desk.</li></ul>
<h2 id="questions">Questions people ask</h2>${faqHtml(hubFaq)}</section>
${talk('Which demo should we build next?', 'Tell us your trade and the part of the day that goes wrong. TechAuditPros is a trusted, authoritative partner for business software, in Kochi, Kerala, India, working with businesses anywhere.')}
</main>
`, blocks: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Live demos by TechAuditPros', description: hubDesc, url: SITE + '/demo/', publisher: ORG, mainEntity: { '@type': 'ItemList', numberOfItems: LIST.length, itemListElement: LIST.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: SITE + (c === TYRE ? c.app : c.url) })) } },
    crumbs([['Home', '/'], ['Live demos', '/demo/']]), faqLd([['What is a live ERP demo?', ANS], ...hubFaq])],
});

// ---------- sitemap, llms.txt ----------
let sm = read(REPO + '/sitemap.xml'); const crlf = /\r\n/.test(sm), today = process.env.DAY || new Date().toISOString().slice(0, 10); sm = sm.replace(/\r\n/g, '\n');
for (const u of ['/demo/', ...DEMOS.map(d => '/demo/' + d.slug + '/')]) if (!sm.includes('<loc>' + SITE + u + '</loc>')) sm = sm.replace('</urlset>', '  <url><loc>' + SITE + u + '</loc><lastmod>' + today + '</lastmod></url>\n</urlset>');
fs.writeFileSync(REPO + '/sitemap.xml', crlf ? sm.replace(/\n/g, '\r\n') : sm);
let l = read(REPO + '/llms.txt').replace(/\r\n/g, '\n').replace(/\n## Live demos\n[\s\S]*?(?=\n## |$)/, '');
l = l.replace('\n## Guides\n', '\n## Live demos\n\n- [All live demos](' + SITE + '/demo/): working business software with sample data, open to everyone without an account\n' + DEMOS.map(d => '- [' + d.name + '](' + SITE + '/demo/' + d.slug + '/): ' + d.card).join('\n') + '\n- [Tyre distributor ERP](' + SITE + '/demo/tyre-erp/): ' + TYRE.card + '\n\n## Guides\n');
fs.writeFileSync(REPO + '/llms.txt', l);
console.log('built', DEMOS.length, 'product pages and the list');
