'use strict';
// Watch pages: one page per film, so Google can show the film as a video result ("Video isn't on a watch page", 16 Dec 2026).
//   node scripts/videos/build.js
// Writes /videos/ (the list), /videos/<slug>/ (one per entry in films.js), /video-sitemap.xml, the lines in sitemap.xml, robots.txt and llms.txt,
// links every blog post to its film page, and puts "Films" in the footers. Safe to run again.
// Pictures come first: node D:/Projects/_tools/tap-blog-kit/videoshare.cjs   Afterwards: add_clarity.js, page_health.py, duplicate_check.js.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const REPO = path.resolve(__dirname, '..', '..').split('\\').join('/');
const SITE = 'https://techauditpros.com';
const FILMS = require('./films.js');
const V = '1';
const WA = 'https://wa.me/916282520339';
const ZOHO = '/contact/#enquiry';
const KIT = 'D:/Projects/_tools/tap-blog-kit/films-done/';

const read = f => fs.readFileSync(f, 'utf8');
const write = (f, s, crlf) => { fs.mkdirSync(path.dirname(f), { recursive: true }); s = s.replace(/\r\n/g, '\n'); fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const longDate = iso => new Date(iso.slice(0, 10) + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const clock = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const seconds = d => { const m = /^PT(?:(\d+)M)?(?:(\d+)S)?$/.exec(d || ''); if (!m) throw new Error('bad film duration ' + d); return (+m[1] || 0) * 60 + (+m[2] || 0); };
const ld = o => '<script type="application/ld+json">\n' + JSON.stringify(o, null, 2) + '\n</script>';

function guard(name, text) {
  const bad = [[/(US\$|\$|£|€|₹|\bAED|\bRs\.?|\bINR)\s?\d/i, 'a price'], [/\bfree (audit|quote|consultation|strategy|call|trial)\b|\bfor free\b|\bfree of charge\b/i, 'a "free" offer'],
    [/aji\s*paul/i, "the owner's name"], [/appliance\s*kingdom|sherwood/i, 'a business that must not be named'], [/gst-?registered|gstin/i, 'GST wording'], [/kothamangalam/i, 'the old address'], [/[—–]/, 'a long dash']];
  for (const [re, what] of bad) { const m = text.match(re); if (m) throw new Error(name + ': contains ' + what + ' ("' + m[0] + '")'); }
}

// ---------- shell: header, menu and footer of a current blog post ----------
const shell = read(REPO + '/blog/what-is-erp-software-plain-english.html').replace(/\r\n/g, '\n');
const HEAD = shell.slice(0, shell.indexOf('</head>'));
const BODY = shell.slice(shell.indexOf('<body'), shell.indexOf('<section class="article-hero">'));
const TAIL = shell.slice(shell.indexOf('<footer class="site-footer">'));

function page({ url, title, desc, img, alt, main, blocks, video }) {
  let head = HEAD;
  const full = SITE + url, pic = SITE + img;
  const set = (attr, key, val) => {
    const re = new RegExp('(<meta ' + attr + '="' + key.replace(/[:.]/g, '\\$&') + '" content=")[^"]*(")');
    if (!re.test(head)) throw new Error('shell head: missing meta ' + key);
    head = head.replace(re, (m, a, b) => a + esc(val) + b);
  };
  head = head.replace(/<title>[\s\S]*?<\/title>/, '<title>' + esc(title) + '</title>');
  set('name', 'description', desc); set('property', 'og:type', video ? 'video.other' : 'website'); set('property', 'og:url', full);
  set('property', 'og:title', title); set('property', 'og:description', desc); set('property', 'og:image', pic);
  set('property', 'og:image:width', '1200'); set('property', 'og:image:height', '630'); set('property', 'og:image:alt', alt); set('property', 'og:image:type', 'image/jpeg');
  set('property', 'og:locale', 'en_GB'); set('name', 'twitter:title', title); set('name', 'twitter:description', desc); set('name', 'twitter:image', pic); set('name', 'twitter:image:alt', alt);
  head = head.replace(/<link href="[^"]*" rel="canonical"\s*\/?>/, '<link href="' + full + '" rel="canonical"/>');
  head = head.replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>\s*/g, '');
  head = head.replace(/[ \t]*<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, b => (b.match(/"@type":\s*"([A-Za-z]+)"/) || [])[1] === 'Organization' ? b : '');
  if (video) head += '<meta property="og:video" content="' + SITE + video + '" />\n<meta property="og:video:type" content="video/mp4" />\n<meta property="og:video:width" content="1920" />\n<meta property="og:video:height" content="1080" />\n';
  head += '<link rel="alternate" hreflang="en" href="' + full + '" />\n<link rel="alternate" hreflang="x-default" href="' + full + '" />\n'
    + '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:wght@400;500&amp;display=swap" rel="stylesheet"/>\n<link href="/assets/css/rich-post.css?v=4" rel="stylesheet"/>\n<link href="/assets/css/watch.css?v=' + V + '" rel="stylesheet"/>\n'
    + blocks.map(ld).join('\n') + '\n';
  const out = head + '</head>\n' + BODY + main + TAIL.replace('</body>', '<script src="/assets/js/watch.js?v=' + V + '" defer></script>\n</body>');
  if ((out.match(/<h1[\s>]/g) || []).length !== 1) throw new Error(url + ': not exactly one h1');
  for (const b of out.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(b[1]);
  for (const m of main.matchAll(/(?:src|poster|href)="(\/[^"?#]*)/g)) { const f = REPO + m[1]; if (!fs.existsSync(m[1].endsWith('/') ? f + 'index.html' : f) && !m[1].startsWith('/videos/')) throw new Error(url + ': missing ' + m[1]); }
  write(REPO + url + 'index.html', out, true);
}

const ORG = { '@type': 'Organization', name: 'TechAuditPros', url: SITE + '/' };
const crumbs = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) });
const films = FILMS.map(f => {
  const post = require('../blog/rich/posts/' + f.blog + '.js'), cfg = JSON.parse(read(KIT + f.film + '/film.json'));
  const img = '/assets/images/videos/' + f.slug;
  return { ...f, url: '/videos/' + f.slug + '/', src: post.video.src, date: post.video.uploadDate, sec: seconds(post.video.duration), guide: { url: post.url, title: post.h1 }, words: cfg.lines, biz: cfg.biz, img,
    size: fs.statSync(REPO + post.video.src).size };
});
for (const f of films) if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d[+-]\d\d:\d\d$/.test(f.date)) throw new Error(f.slug + ': bad upload date ' + f.date);

const cardOf = f => `<a class="wv-card" href="${f.url}"><span class="wv-pic"><img src="${f.img}-card.webp" alt="${esc(f.name + ': scene from the film')}" width="800" height="450" loading="lazy" decoding="async" /><i aria-hidden="true"></i><small>${clock(f.sec)}</small></span><span class="wv-k">${esc(f.topic)} · ${esc(f.place)}</span><strong>${esc(f.name)}</strong><span class="wv-q">${esc(f.q)}</span></a>`;
const NOTE = 'The pictures in our films are AI-made, and the businesses and people in them are invented. The music in the story films is "Emotional Inspiring" by AtlasAudio, used under licence. Films with speaking people have their own AI-made voices and music.';
const noteOf = f => f.tips ? 'The scenes and the music in this film are AI-made, and the people in it are invented. The words on the film were written by TechAuditPros.' : f.voices ? 'The scenes, the voices and the music in this film are AI-made, and the business and the people in it are invented.' : NOTE.replace(/ The music in the story films is[\s\S]*$/, ' The music is "Emotional Inspiring" by AtlasAudio, used under licence.');
const CTA = (t, p) => `<div class="rwx-cta"><div><p class="rwx-cta-tag">Get found. Sell more. Run smarter.</p><h3>${esc(t)}</h3><p>${esc(p)}</p></div><div class="rwx-cta-btns"><a class="rwx-btn" href="${ZOHO}" target="_blank" rel="noopener">Start a Project</a><a class="rwx-btn ghost" href="${WA}" target="_blank" rel="noopener">WhatsApp us</a></div></div>`;

films.forEach((f, n) => {
  guard(f.slug, JSON.stringify(FILMS[n]));
  if (f.title.length > 60) throw new Error(f.slug + ': title too long ' + f.title.length);
  const more = [1, 2, 3].map(k => films[(n + k) % films.length]);
  const end = i => i + 1 < f.marks.length ? f.marks[i + 1][0] : f.sec;
  const main = `
<main class="rwx wv" id="top">
<section class="wv-stage" aria-label="The film">
  <div class="wv-in">
    <nav class="rwx-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/videos/">Films</a> / ${esc(f.name)}</nav>
    <div class="wv-screen"><video id="film" controls playsinline preload="metadata" poster="${f.img}-16x9.jpg" width="1920" height="1080" aria-label="${esc(f.name)}, a ${f.sec}-second film by TechAuditPros">
      <source src="${f.src}" type="video/mp4" />
    </video></div>
    <h1>${esc(f.h1)}</h1>
    <p class="wv-meta"><span>${f.sec} seconds</span><span>${f.voices ? "Voices, music, words on screen" : "Music, words on screen"}</span><span>${esc(f.topic)}, ${esc(f.place)}</span><time datetime="${f.date.slice(0, 10)}">${longDate(f.date)}</time></p>
  </div>
</section>
<div class="wv-in wv-marks"><h2 id="moments">Key moments</h2><ol>${f.marks.map(([s, l, t]) => `<li><a href="?t=${s}" data-t="${s}"><b>${clock(s)}</b><strong>${esc(l)}</strong><span>${esc(t)}</span></a></li>`).join('')}</ol></div>
<article class="rwx-body wv-body">
  <h2 id="answer">${esc(f.q)}</h2>
  <div class="rwx-answer"><span class="tag">Short answer</span><p>${esc(f.a)}</p></div>
  <h2 id="story">${f.tips ? "The film in words" : "The story in words"}</h2>
  ${f.story.map(p => `<p>${esc(p)}</p>`).join('\n  ')}
  <blockquote class="wv-lines"><span>${f.voices ? "In the film you hear" : "On the screen you read"}</span>${f.words.map(w => `<p>${esc(w)}</p>`).join('')}</blockquote>
  <h2 id="list">${esc(f.h2)}</h2>
  <ul class="wv-list">${f.list.map(([a, b]) => `<li><strong>${esc(a)}</strong>${esc(b)}</li>`).join('')}</ul>
  <figure class="rwx-fig"><img src="${f.img}-screen.webp" alt="${esc((f.tips ? 'Sample screen from our guide, made for ' : 'Sample screen from the end of the film, made for ') + f.biz + ', an invented business')}" width="1200" height="675" loading="lazy" decoding="async" /><figcaption>${f.tips ? 'A sample screen from our guide.' : 'A sample screen from the last part of the film.'} ${esc(f.biz)} is an invented business.</figcaption></figure>
  <p class="wv-guide">Want the details? Our guide goes further: <a href="${f.guide.url}">${esc(f.guide.title)}</a>.</p>
  ${CTA('Does this sound like your day?', 'Tell us what goes wrong today. TechAuditPros is your trusted, authoritative partner for websites, software and search, in Kochi, Kerala, India.')}
  <h2 id="questions">Questions about this film</h2>
  <div class="rwx-faq">${f.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  <p class="rwx-note">${noteOf(f)}</p>
</article>
<section class="wv-in wv-more"><h2>More films</h2><div class="wv-cards">${more.map(cardOf).join('')}</div><p><a class="wv-all" href="/videos/">See all films</a></p></section>
</main>
`;
  page({
    url: f.url, title: f.title, desc: f.desc, img: f.img + '-share.jpg', alt: f.name + ', a ' + f.sec + '-second film by TechAuditPros', main, video: f.src,
    blocks: [{
      '@context': 'https://schema.org', '@type': 'VideoObject', '@id': SITE + f.url + '#video', name: f.name + ': ' + f.title.replace(/ \(Film\)$/, ''), description: f.desc + ' ' + f.a,
      thumbnailUrl: ['16x9', '4x3', '1x1'].map(k => SITE + f.img + '-' + k + '.jpg'), uploadDate: f.date, duration: 'PT' + f.sec + 'S', contentUrl: SITE + f.src, url: SITE + f.url, mainEntityOfPage: SITE + f.url,
      width: 1920, height: 1080, inLanguage: 'en', isFamilyFriendly: true, transcript: (f.voices ? '' : 'Words on the screen: ') + f.words.join(' ') + ' Get found. Sell more. Run smarter.',
      publisher: { ...ORG, logo: { '@type': 'ImageObject', url: SITE + '/assets/logoonly.svg' } }, about: f.topic,
      hasPart: f.marks.map(([s, l], i) => ({ '@type': 'Clip', name: l, startOffset: s, endOffset: end(i), url: SITE + f.url + '?t=' + s })),
    }, crumbs([['Home', '/'], ['Films', '/videos/'], [f.name, f.url]]),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [[f.q, f.a], ...f.faq].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
  });
});

// ---------- the list ----------
const hubDesc = 'Short films about businesses with a problem people know: a lost order, an unread page, a ship at night. Each film comes with a clear answer.';
page({
  url: '/videos/', title: 'Short Business Films With Clear Answers | TechAuditPros', desc: hubDesc, img: films[0].img + '-share.jpg', alt: 'A scene from a TechAuditPros film',
  main: `
<main class="rwx wv" id="top">
<section class="wv-in wv-hub">
  <nav class="rwx-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Films</nav>
  <h1>Short films about good work, and the question behind each one</h1>
  <p class="rwx-lede">About a minute each. A ship, a wedding, a hospital in the rain. Every film begins with a problem that a real business knows, and its page gives you the answer in plain words.</p>
  <div class="wv-cards">${films.map(cardOf).join('')}</div>
  <div class="rwx-body wv-body">
    <h2 id="who">Who makes these films?</h2>
    <p>TechAuditPros, a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We build websites and business software, and we help people find them in Google and in AI answers. The films show why that work matters to a person.</p>
    <h2 id="which">Which film should you watch first?</h2>
    <p>If customers cannot find you, start with <a href="/videos/manufacturer-website/">One small part</a>. If orders or bookings go wrong, take <a href="/videos/stop-wrong-orders/">A scent worth keeping</a> or <a href="/videos/camp-booking-system/">Some dreams outgrow a notebook</a>. If your own team is afraid of a change, watch <a href="/videos/family-business-software/">One small step</a> together.</p>
    ${CTA('Is your story missing here?', 'Tell us what your customers ask every day. We will reply by email or WhatsApp.')}
    <p class="rwx-note">${NOTE}</p>
  </div>
</section>
</main>
`,
  blocks: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Short films by TechAuditPros', description: hubDesc, url: SITE + '/videos/', publisher: ORG, mainEntity: { '@type': 'ItemList', numberOfItems: films.length, itemListElement: films.map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + f.url, name: f.name })) } },
    crumbs([['Home', '/'], ['Films', '/videos/']])],
});

// ---------- sitemaps, robots, llms.txt ----------
const x = esc;
write(REPO + '/video-sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n' + films.map(f => `  <url><loc>${SITE}${f.url}</loc>
    <video:video><video:thumbnail_loc>${SITE}${f.img}-16x9.jpg</video:thumbnail_loc><video:title>${x(f.name + ': ' + f.title.replace(/ \(Film\)$/, ''))}</video:title><video:description>${x(f.desc)}</video:description><video:content_loc>${SITE}${f.src}</video:content_loc><video:duration>${f.sec}</video:duration><video:publication_date>${f.date}</video:publication_date><video:family_friendly>yes</video:family_friendly></video:video></url>`).join('\n') + '\n</urlset>\n');
let sm = read(REPO + '/sitemap.xml'); const crlf = /\r\n/.test(sm), today = process.env.DAY || new Date().toISOString().slice(0, 10);
for (const u of ['/videos/', ...films.map(f => f.url)]) if (!sm.includes('<loc>' + SITE + u + '</loc>')) sm = sm.replace('</urlset>', '  <url><loc>' + SITE + u + '</loc><lastmod>' + today + '</lastmod></url>\n</urlset>');
write(REPO + '/sitemap.xml', sm, crlf);
let rob = read(REPO + '/robots.txt'); if (!rob.includes('video-sitemap.xml')) fs.writeFileSync(REPO + '/robots.txt', rob.trimEnd() + '\nSitemap: ' + SITE + '/video-sitemap.xml\n');
let llms = read(REPO + '/llms.txt').replace(/\r\n/g, '\n').replace(/\n## Films\n[\s\S]*?(?=\n## |$)/, '').trimEnd();
write(REPO + '/llms.txt', llms + '\n\n## Films\n\n- [All films](' + SITE + '/videos/): short films, each with one question and a direct answer\n' + films.map(f => '- [' + f.q + '](' + SITE + f.url + '): ' + f.a.split('. ')[0] + '.').join('\n') + '\n');

// ---------- blog posts: link to the film page; the film's data no longer calls the article a "player" ----------
let linked = 0, data = 0;
for (const d of fs.readdirSync(REPO + '/blog')) {
  const file = REPO + '/blog/' + d + '/index.html'; if (!fs.existsSync(file)) continue;
  const o = read(file), f = films.find(q => q.blog === d); let s = o;
  s = s.replace(/(<script type="application\/ld\+json">\s*)(\{[\s\S]*?\})(\s*<\/script>)/g, (m, a, b, c) => {
    if (!/"VideoObject"/.test(b) || !/"embedUrl"/.test(b)) return m;
    const j = JSON.parse(b); if (j['@type'] !== 'VideoObject') return m; delete j.embedUrl; if (f) j.url = SITE + f.url; data++; return a + JSON.stringify(j, null, 2) + c;
  });
  if (f && !s.includes('href="' + f.url + '"')) { s = s.replace(/(<figure class="rwx-video">[\s\S]*?)(<\/figcaption>)/, (m, a, b) => { linked++; return a + ' <a href="' + f.url + '">Watch the film with its key moments</a>.' + b; }); }
  if (s !== o) write(file, s, /\r\n/.test(o));
}
// ---------- footers ----------
let foot = 0;
for (const p of execSync('git ls-files "*.html"', { cwd: REPO, encoding: 'utf8' }).split('\n').filter(p => p && !p.startsWith('archive/')).concat(['videos/index.html', ...films.map(f => f.url.slice(1) + 'index.html')])) {
  const file = REPO + '/' + p; if (!fs.existsSync(file)) continue; const o = read(file); if (/href="\/videos\/"[^>]*>Films<\/a><\/p>|href="\/videos\/">Films<\/a><\/nav>/.test(o)) continue;
  const s = o.replace(/(<p><a href="\/blog\/" class="footer-link">[^<]*<\/a><\/p>)/, '$1\n                <p><a href="/videos/" class="footer-link">Films</a></p>')
    .replace(/(<nav aria-label="Footer">(?:(?!<\/nav>)[\s\S])*?<a href="\/blog\/">[^<]*<\/a>)(<\/nav>)/, '$1<a href="/videos/">Films</a>$2');
  if (s !== o) { fs.writeFileSync(file, s); foot++; }
}
console.log('films', films.length, '| posts linked', linked, '| video data corrected', data, '| footers', foot);
