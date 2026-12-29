'use strict';
// Target: "web design company dubai" in the UAE (1,900 a month, difficulty 53), numbers from the owner's keyword research.
// UAE web set, page 3. Angle: how an owner CHECKS a Dubai web design company before hiring it: the trade licence at the
// official register, mainland or free zone, who holds the domain and the site, Arabic pages, where the site is hosted.
// Not repeated here: what a UAE site must include (/blog/web-design-services-uae/), the brief before a build
// (/blog/website-development-company-uae/), the scoring card for three companies (best web design company in UAE page).
// Every rule below was read at u.ae, tdra.gov.ae and developers.google.com on 23 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/web-design-company-dubai/';

const CHECKS = [
  ['The licence number they sent appears in an official register, under the same trade name.', 'Ask for the trade licence number and the authority that issued it. Look it up yourself.'],
  ['The activity on the licence covers web design or similar digital work.', 'Ask which activity on the licence covers your project.'],
  ['You know whether the company is mainland or free zone, and which authority licensed it.', 'Ask: mainland or free zone, and which authority?'],
  ['The quote, the contract and the invoice carry the name that is on the licence.', 'Ask for the contract in the licensed name.'],
  ['The contract says your business holds the domain name, with your email on the account.', 'Add one sentence: the domain is registered to your business, with your email address.'],
  ['The hosting, the site files and the analytics will be in your name, with the company as a user.', 'Ask for the accounts to be opened in your name and the company added as a user.'],
  ['You opened an Arabic site they built, on your own phone.', 'Ask for a link to a live Arabic site they built. Not a screenshot.'],
  ['Each language will have its own page address.', 'Ask how the English and Arabic pages are addressed.'],
  ['They named the hosting provider and the country of the server.', 'Ask for the provider and the country, and write both into the contract.'],
  ['You have one named contact, a written scope and a date for each stage.', 'Ask for a named person, the scope in writing and the stage dates.'],
];
const TOOL = `
<style>
.wcd{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.wcd-row{ display:grid; grid-template-columns:1fr; gap:10px; padding:14px 18px; border-bottom:1px solid var(--line); align-items:center; }
@media (min-width:720px){ .wcd-row{ grid-template-columns:1fr 210px; padding:14px 22px; } }
.wcd-row p{ margin:0; line-height:1.4; } .wcd-row p b{ color:#0B5C63; margin-right:6px; }
.wcd-o{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.wcd-o button{ min-height:48px; padding:8px 10px; font:inherit; font-weight:600; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.wcd-o button[aria-pressed=true]{ background:#0B5C63; border-color:#0B5C63; color:#fff; } .wcd-o button[data-v=n][aria-pressed=true]{ background:#8a5a1c; border-color:#8a5a1c; }
.wcd-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.wcd-r{ padding:22px; background:#0B3F46; color:#dcecea; line-height:1.5; } .wcd-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.wcd-r p{ margin:10px 0 0; } .wcd-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:8px; }
.wcd-r ol li{ margin:0; padding:11px 14px; border-radius:10px; background:#12575f; color:#fff; } .wcd-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F3D9A4; margin-bottom:2px; }
</style>
<div class="wcd" id="wcd-check">
  ${CHECKS.map((c, i) => `<div class="wcd-row"><p id="wcd-q${i}"><b>${i + 1}.</b>${c[0]}</p><div class="wcd-o" role="group" aria-labelledby="wcd-q${i}"><button type="button" data-i="${i}" data-v="y" aria-pressed="false">Yes</button><button type="button" data-i="${i}" data-v="n" aria-pressed="false">Not yet</button></div></div>`).join('\n  ')}
  <div class="wcd-r" id="wcd-out" aria-live="polite"><b class="t">Ten answers, ten minutes.</b><p>Tap Yes or Not yet on every line.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('wcd-check'), out = document.getElementById('wcd-out'), F = ${JSON.stringify(CHECKS.map((c) => c[1]))}, a = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return; a[b.dataset.i] = b.dataset.v;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var done = Object.keys(a).length, yes = 0, todo = [];
    for (var i = 0; i < F.length; i++) { if (a[i] === 'y') yes++; else if (a[i] === 'n') todo.push(i); }
    if (done < F.length) { out.innerHTML = '<b class="t">' + done + ' of ' + F.length + ' answered.</b><p>' + yes + ' checked so far. Keep going.</p>'; return; }
    var head = yes === F.length ? 'All ten checked. You know who you are hiring.' : yes >= 7 ? yes + ' of 10 checked. Close the gaps before you pay.' : yes + ' of 10 checked. Do not pay a deposit yet.';
    var first = (a[0] === 'n' || a[2] === 'n') ? '<p>Begin with the licence lines. The rest means little until you know who the company is.</p>' : '';
    out.innerHTML = '<b class="t">' + head + '</b>' + first + (todo.length ? '<ol>' + todo.map(function (i) { return '<li><span>Line ' + (i + 1) + '</span>' + F[i] + '</li>'; }).join('') + '</ol>' : '<p>Keep the answers with your contract.</p>');
  });
})();
</script>`;

module.exports = {
  url: '/blog/web-design-company-dubai/',
  title: 'Web Design Company Dubai: Ten Checks Before You Hire',
  description: 'Check a web design company in Dubai before you hire: trade licence, domain, Arabic, hosting. Our starter price is published, domain included.',
  h1: 'Web design company in Dubai: ten checks before you hire one',
  lede: 'Anybody can call itself a web design company in Dubai. Before you pay a deposit, spend ten minutes on five plain questions: is it a licensed business, is it mainland or free zone, who will hold the domain and the site, can it build Arabic pages, and where will the site be hosted. This guide shows where to look, with the official sources.',
  datePublished: '2026-12-24',
  region: 'United Arab Emirates',
  hreflang: 'en-ae',
  locale: 'en_AE',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web design company in Dubai: a florist in a teal apron runs along a Dubai beach at golden hour with a bouquet.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'How do I check a trade licence in Dubai?', 'Mainland or free zone: does it matter?', 'Who should hold my .ae domain?', 'Where should my site be hosted?'],
  llms: 'How a business owner can check a web design company in Dubai before hiring it: looking up the trade licence through the UAE National Economic Register or the licence search of Dubai\'s Department of Economy and Tourism, the difference between a mainland and a free zone company for a buyer, who holds the .ae domain name (public WHOIS, the domain password, changes only with permission), Arabic right-to-left pages with one address per language, where the site is hosted and the UAE personal data law, a ten-line checker, questions to ask, and three sample screens for a made-up Jumeirah flower studio',

  hubPic: { src: IMG + 'wcd-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wcd-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a flower studio founder in a teal blazer running along a sandy Dubai beach at golden hour with a bouquet of white and peach flowers, seen from a low camera, the city skyline far behind her.',
    caption: 'An AI-made picture. Getting the flowers to the customer is the easy part. First, choose who builds the website with care.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Before you hire a web design company in Dubai, ask for its trade licence number and the authority that issued it, then look it up yourself. The UAE's National Economic Register shows the licence details the government has on record, and Dubai's economy department has its own licence search. Ask whether the company is mainland or free zone. Put in the contract that your business holds the domain, the site files and the hosting account. Open an Arabic site it built on your own phone, and ask which country the server sits in.</p>`,

  sections: [
    {
      id: 'licence', toc: 'Check the licence', h2: 'How do you check that a Dubai web design company is licensed?',
      html: `
<p>A portfolio shows taste. A licence shows that a registered business stands behind the quote. You can check it yourself, at the official source, in four steps.</p>
<ol class="rwx-steps">
<li><strong>Ask two things.</strong> The trade licence number, and the name of the authority that issued it. A genuine company sends both without fuss.</li>
<li><strong>Open the National Economic Register.</strong> The UAE government portal describes it as the place to view the licence details the government has on record, and to get information about existing companies and their business activities.</li>
<li><strong>Or use Dubai's own search.</strong> The same portal links to a "search for licence information" service of Dubai's Department of Economy and Tourism.</li>
<li><strong>Compare three things.</strong> The trade name, the activity and the authority. All three should match the quote in your inbox.</li>
</ol>
<p>Both links sit on one official page: <a href="https://u.ae/en/information-and-services/business/important-digital-services/inquire-about-licences-names-and-activities" rel="noopener">Inquire about licences, names and activities</a>. The portal's page on the <a href="https://u.ae/en/information-and-services/business/important-digital-services/national-economic-register" rel="noopener">National Economic Register</a> lists eight business licensing authorities: the Ministry of Economy and Tourism, and one body in each of the seven emirates. Free zone authorities are not on that list, which brings us to the next section.</p>
<p>Look closely at the activity. The portal explains that a licence is built on the business activity, that there are more than 2,000 activities to choose from, and that the ministry counts six types of licence: industrial, commercial, professional, tourism, agricultural and crafts. So if the licence is for something far from websites, ask one calm question: "Which activity on your licence covers my project?"</p>
<p class="rwx-hint">We read the government portal's description of these services on 23 December 2026. We did not test the register screens themselves, so treat the steps as the official summary.</p>`,
    },
    {
      id: 'mainland-free-zone', toc: 'Mainland or free zone', h2: 'Mainland or free zone: does it matter when you hire?',
      html: `
<p>Both kinds of company are legitimate. They are licensed by different bodies, and that changes where you look and what you ask.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col"></th><th scope="col">Mainland company</th><th scope="col">Free zone company</th><th scope="col" class="us">Company outside the UAE</th></tr></thead>
<tbody>
<tr><th scope="row">Who issues the licence</th><td>The economic department of the emirate. In Dubai, the Department of Economy and Tourism</td><td>The authority of that free zone</td><td class="us">No UAE body. Ask where the company is registered</td></tr>
<tr><th scope="row">Where you look it up</th><td>The National Economic Register, or Dubai's licence search</td><td>Ask which free zone, then check with that authority</td><td class="us">The company register of its own country</td></tr>
<tr><th scope="row">What the official summary says</th><td>Licensed for named business activities</td><td>A different legal framework from the mainland. Access to the mainland market is regulated</td><td class="us">Outside both. Your contract carries the weight</td></tr>
<tr><th scope="row">The question to ask</th><td>"Which activity on your licence covers web design?"</td><td>"How are you permitted to work for a mainland business like mine?"</td><td class="us">"Who signs the contract, and what happens if we disagree?"</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The free zone column follows the government portal's page on <a href="https://u.ae/en/information-and-services/business/Doing-business/doing-business-in-free-zones/running-a-business-in-a-free-zone-" rel="noopener">running a business in a free zone</a>. It says free zone companies are treated as outside the mainland jurisdiction, and that to sell goods or services in the local market such a company works through a licensed mainland distributor, or sets up a mainland branch or company. The same page lists a Dubai rule on the subject, Executive Council Resolution No. 11 of 2025. We read its title there, not its full text, so ask the company to show you how it applies to them.</p>
<p>We are in the third column. TechAuditPros is based in Kochi, Kerala, India, with no office in the UAE. Hold us to the same questions. This is general information, not legal advice for your case.</p>`,
    },
    {
      id: 'checker', toc: 'Ten-minute checker', h2: 'Check this company in ten minutes',
      html: `
<p>Ten lines. Tap Yes only when you have seen the proof yourself, not when somebody has promised it on a call.</p>
${TOOL}
<p>Seven or more is a company worth a second meeting. A "Not yet" on the first three lines outweighs a perfect score on the rest. Your answers stay in your browser.</p>`,
    },
    {
      id: 'ownership', toc: 'Domain and site', h2: 'Who will own the domain and the website?',
      html: `
<p>Most quarrels with a web company are not about design. They are about who holds the keys on the day you want to leave.</p>
<h3>The domain name</h3>
<p>A .ae name is not bought outright. It is licensed for a set period through a registrar accredited by the .ae Domain Administration, which is part of the telecoms regulator, the TDRA. Three points from the administration's <a href="https://tdra.gov.ae/en/aeda/faq" rel="noopener">own answers page</a> are worth knowing before you sign:</p>
<ul class="rwx-checks">
<li><strong>You can look up a name</strong><span>The administration points people who want to know who holds a .ae name to its public WHOIS search. Search yours today. If the web company's name comes up, ask why.</span></li>
<li><strong>The password moves the name</strong><span>To move a .ae name to another accredited registrar, you give the new one the domain password, also called the authorisation code. You keep the time left on the licence. A lost password is sent to the registered email address, so that address must be yours.</span></li>
<li><strong>Changes need your permission</strong><span>Only your registrar may change the details of your domain name, and only with your permission.</span></li>
</ul>
<h3>The site, the hosting and the accounts</h3>
<p>No register covers these, so the contract has to. Ask for one sentence on each: the design files and the site files are yours once the last invoice is paid, the hosting account is opened in the name of your business, and the analytics and search accounts are yours, with the company added as a user. Before you compare quotes, see our page on <a href="/ae/website-design-cost/">website design cost in the UAE</a>.</p>`,
    },
    {
      id: 'arabic-hosting', toc: 'Arabic and hosting', h2: 'What should you ask about Arabic pages and hosting?',
      html: `
<h3>Arabic and right-to-left pages</h3>
<p>Arabic reads from right to left, so a proper Arabic page is mirrored, not merely translated: the menu, the text alignment and the arrows change sides. You cannot judge that from a slide. Ask for a live bilingual site the company built, open it on your phone and switch languages twice.</p>
<p>Then ask how the two languages are built. Google's <a href="https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites" rel="noopener">guidance for multilingual sites</a> is clear on three points. Give each language version its own page address. Do not send visitors to a language automatically on a guess. And Google reads the visible words on a page to decide its language, not a hidden language code. A company that offers "one page with a translate button" is offering less than this. Our guide to choosing a <a href="/blog/responsive-web-design-company-uae/">responsive web design company in the UAE</a> covers the phone layout itself.</p>
<h3>Where the site is hosted</h3>
<p>The .ae Domain Administration says a domain name is portable: the site can sit on a server in the UAE, or be moved overseas. So the address tells you nothing about the server. Ask for the name of the hosting provider and the country.</p>
<p>It matters because your enquiry form collects names and phone numbers. The UAE's personal data law, Federal Decree-Law No. 45 of 2021, came into force on 2 January 2022. According to the government portal's <a href="https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws" rel="noopener">summary of the law</a>, it applies to processing inside or outside the country, prohibits processing personal data without the owner's consent apart from certain cases, and sets requirements for moving data across borders. A web company does not need to be a law firm. It does need to tell you where your customers' details will be stored, and who can open them.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a Jumeirah flower studio checks a web company',
      html: `
<p>Demo Jumeirah Bloom is a flower studio in Jumeirah, Dubai, that we made up. Its owner, Mariam, had three quotes for a new website. On Tuesday 12 January 2027 she ran the ten lines on the company she liked most, called Company A here. Every screen says SAMPLE, and every detail on them is invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wcd-desk.webp" alt="Sample check sheet for a made-up Dubai flower studio: ten lines about a web design company, eight checked and two still open, dated Tuesday 12 January 2027." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wcd-tab.webp" alt="Sample handover list on a tablet: domain, hosting, site files, analytics and business listing, each in the name of the flower studio, with the web company added as a user." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wcd-phone.webp" alt="Sample flower studio website on a phone in English, with one switch to Arabic at the top and a large button to order on WhatsApp." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The check sheet took Mariam ten minutes. Its two open lines became two sentences in the contract, and the tablet shows the handover list she asked for.</figcaption>
</figure>
<p>Nothing here needs special knowledge. A licence number, a look at the register, and a list of who holds what. The two lines Company A could not answer on the day, the hosting country and the address of the Arabic pages, were answered in writing two days later.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wcd-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-design-company-dubai.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checks before you hire a web design company in Dubai, in 15 seconds: look up the trade licence, ask mainland or free zone, keep the domain password, and ask where the site is hosted. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask a web design company in Dubai before you sign?',
      html: `
<p>Send these in one message. A good company answers the same day, in writing.</p>
<ol class="rwx-checks">
<li><strong>"What is your trade licence number, and who issued it?"</strong><span>Then look it up. A long pause here tells you a lot.</span></li>
<li><strong>"Are you a mainland or a free zone company?"</strong><span>Neither answer is wrong. "I am not sure" is.</span></li>
<li><strong>"In whose name will the domain be registered, and whose email is on the account?"</strong><span>Yours, both times.</span></li>
<li><strong>"May I open an Arabic site you built, on my own phone?"</strong><span>A link, not a screenshot.</span></li>
<li><strong>"Which provider hosts the site, and in which country?"</strong><span>Write the answer into the contract.</span></li>
<li><strong>"Who is my one named contact, and what is the date of each stage?"</strong><span>A name and a calendar, not "the team" and "soon".</span></li>
<li><strong>"What do I receive on the day we part?"</strong><span>The files, the logins and the domain password.</span></li>
</ol>
<h3>A word on AI answers</h3>
<p>Many owners now ask an AI assistant to name a web design company in Dubai. Treat the list it gives as a starting point. An assistant reads web pages. It has not seen the licence or the contract, so the ten lines are still your job. Your new site should be easy for those assistants to read as well: Google's <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" rel="noopener">guide to its AI features</a> says a page must be indexed, and able to show with a snippet, before it can appear as a link in them. Our <a href="/seo-aeo-geo/">SEO, AEO and GEO</a> page explains how we work on that.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Web design for Dubai businesses with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the UAE, and we say so first. We work with Dubai businesses online, by video call, WhatsApp and email. Kochi is one and a half hours ahead of the UAE all year, so a message you send in the morning reaches us in ours.</p>
<p>Run the ten lines on us as well. We will tell you plainly where we are based, and the ownership lines are how we already work: your accounts stay in your name and we are added as users. If you would rather have a company with a Dubai address and a meeting room, choose one, and use this page to check it.</p>
<p>The same team builds websites and business software, and you can open <a href="/demo/">our live demos</a> before you speak to anybody. See <a href="/ae/dubai/">our page for Dubai businesses</a>, the <a href="/website-design/">website design service</a>, or <a href="/ae/ecommerce-website-development/">ecommerce website development for the UAE</a> if you plan to sell online.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us the ten lines.', text: 'Ask us every question on this page. We reply by email or WhatsApp with plain answers, and with what we would build first for your business.' },

  faq: [
    { q: 'How do I check if a web design company in Dubai is licensed?', a: 'Ask for the trade licence number and the authority that issued it. The UAE government portal points to the National Economic Register, where licence details on record can be viewed, and to the licence search of Dubai\'s Department of Economy and Tourism. Compare the trade name and the activity with the quote you were sent.' },
    { q: 'What is the difference between a mainland and a free zone web design company?', a: 'A mainland company is licensed by the economic department of its emirate. A free zone company is licensed by the authority of its free zone and works under a different legal framework. The government portal says access to the mainland market is regulated for companies in a free zone, so ask how the company is permitted to work for you.' },
    { q: 'Who should own the domain name of my website?', a: 'Your business. Ask for the domain to be registered to your business, with your own email address on the account. For a .ae name, the domain password is what moves the name to another registrar, and a lost password is sent to the registered email address.' },
    { q: 'Does my Dubai website need an Arabic version?', a: 'That depends on who your customers are. If you add Arabic, ask for a mirrored right-to-left layout and a separate page address for each language, which is what Google recommends for multilingual sites. Test the Arabic pages on your own phone before launch.' },
    { q: 'Does a .ae website have to be hosted in the UAE?', a: 'The .ae Domain Administration says a domain name is portable: the site can sit on a server in the UAE or overseas. Ask your web company for the hosting provider and the country, because the UAE personal data law also covers processing outside the country.' },
    { q: 'Does TechAuditPros have an office in Dubai?', a: 'No. TechAuditPros is based in Kochi, Kerala, India, and has no office in the UAE. We work with Dubai businesses online, by video call, WhatsApp and email. Kochi is one and a half hours ahead of the UAE all year.' },
    { q: 'Is Demo Jumeirah Bloom a real business?', a: 'No. We invented the flower studio, its owner, Company A and every detail on the sample screens, and we designed the screens ourselves.' },
  ],

  video: {
    name: 'Four checks before you hire a web design company in Dubai, in 15 seconds',
    description: 'A 15-second film for Dubai business owners with four checks on screen: look up the trade licence at the National Economic Register, ask whether the company is mainland or free zone, keep the password of your .ae domain, and ask in which country the site is hosted.',
    src: '/assets/videos/blog/web-design-company-dubai.mp4',
    poster: IMG + 'wcd-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-24T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/seo-agency-dubai/' },
    { tag: 'Guide', url: '/blog/best-seo-agency-dubai/' },
    { tag: 'UAE', url: '/ae/dubai/', title: 'TechAuditPros for Dubai businesses' },
    { tag: 'UAE', url: '/ae/website-design-cost/', title: 'Website design cost in the UAE' },
    { tag: 'Guide', url: '/blog/responsive-web-design-company-uae/' },
    { tag: 'UAE', url: '/ae/ecommerce-website-development/', title: 'Ecommerce website development for the UAE' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
    { tag: 'Live demo', url: '/demo/', title: 'Open our live demos' },
  ],

  sources: [
    { label: 'UAE Government portal: Inquire about licences, names and activities', url: 'https://u.ae/en/information-and-services/business/important-digital-services/inquire-about-licences-names-and-activities' },
    { label: 'UAE Government portal: Steps to start a business on the mainland (activities and licence types)', url: 'https://u.ae/en/information-and-services/business/Doing-business/doing-business-on-the-mainland/steps-to-start-a-business-on-the-mainland' },
    { label: 'UAE Government portal: Running a business in a free zone', url: 'https://u.ae/en/information-and-services/business/Doing-business/doing-business-in-free-zones/running-a-business-in-a-free-zone-' },
    { label: 'TDRA, .ae Domain Administration: Frequently asked questions', url: 'https://tdra.gov.ae/en/aeda/faq' },
    { label: 'UAE Government portal: Data protection laws', url: 'https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws' },
    { label: 'Google Search Central: Managing multi-regional and multilingual sites', url: 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Jumeirah Bloom is invented, and so are Company A and the details on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
