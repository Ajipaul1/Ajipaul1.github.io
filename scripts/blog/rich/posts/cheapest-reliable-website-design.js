'use strict';
// Target: the "cheapest reliable website design" questions people put to AI assistants and Google in six countries
// (India, USA, UK, Canada, UAE, Australia). International page: British spelling, region 'International', hreflang 'en'.
// OFFER POST (offerPost: true): our published starter prices appear with currency signs. Every fact about the offer and
// every "lowest" wording was read on 24 Dec 2026 in /website-design-pricing/ and the six /<cc>/website-design-cost/ pages
// (text copies in D:/Projects/_tools/tap-blog-kit/cw1/src/own-*.txt). India: we do NOT claim the lowest price.
// Angle: cheap is easy to find, reliable is not. Seven checks (ownership, fixed written price, date, rounds of changes,
// phones, HTTPS, Google) with ICANN, Google Search Central and web.dev read on 24 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/cheapest-reliable-website-design/';

const CHECKS = [
  ['own', 'Will the domain be registered in your name?', 'The domain registered in your name, with your email address on the record.'],
  ['price', 'Is there one fixed price in writing, with what it includes?', 'One fixed price and the list of what it includes, in a single written message.'],
  ['date', 'Is there a go-live date, and what starts the clock?', 'The go-live date, and what must arrive from you before the days are counted.'],
  ['rounds', 'Are the rounds of changes counted?', 'The number of rounds of changes inside the price, and the cost of one more.'],
  ['phone', 'Can you test every page on your own phone first?', 'A private link, so that you can open every page on your own phone first.'],
  ['https', 'Will every page open with https?', 'HTTPS on every page from the first day, and who renews it each year.'],
  ['google', 'Will Google be able to read every page?', 'A promise that no page is blocked from Google, and the search phrases the titles use.'],
];
const TOOL = `
<style>
.rc{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.rc-q{ padding:16px 22px; border-bottom:1px solid var(--line); display:grid; gap:10px; } @media (min-width:720px){ .rc-q{ grid-template-columns:1fr 300px; align-items:center; gap:18px; } }
.rc-q b{ display:block; line-height:1.35; }
.rc-o{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.rc-o button{ min-height:48px; padding:8px 10px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.rc-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .rc-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.rc-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .rc-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.rc-r p{ margin:10px 0 0; } .rc-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.rc-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .rc-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
.rc-r p.pf{ padding-top:12px; border-top:1px solid #2b506e; } .rc-r p.pf strong{ color:#fff; }
</style>
<div class="rc" id="rc">
${CHECKS.map(([k, q], i) => `  <div class="rc-q"><b id="rc-${k}">${i + 1}. ${q}</b><div class="rc-o" role="group" aria-labelledby="rc-${k}"><button type="button" data-k="${k}" data-v="1" aria-pressed="false">Yes</button><button type="button" data-k="${k}" data-v="0" aria-pressed="false">No</button></div></div>`).join('\n')}
  <div class="rc-r" id="rc-r" aria-live="polite"><b class="t">Seven taps, one answer.</b><p>Answer each line from what the offer says in writing.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('rc'), out = document.getElementById('rc-r'), A = ${JSON.stringify(Object.fromEntries(CHECKS.map(([k, , ask]) => [k, ask])))}, keys = Object.keys(A), a = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]'); if (!b) return; a[b.dataset.k] = b.dataset.v;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var done = keys.filter(function (k) { return k in a; }), no = keys.filter(function (k) { return a[k] === '0'; }), yes = done.length - no.length;
    if (done.length < keys.length) { out.innerHTML = '<b class="t">' + done.length + ' of ' + keys.length + ' answered.</b><p>Answer every line to see the result.</p>'; return; }
    var head = !no.length ? 'Reliable on paper: 7 of 7.' : no.length < 3 ? 'Nearly reliable: ' + yes + ' of 7.' : 'Not reliable yet: ' + yes + ' of 7.';
    var text = !no.length ? 'The offer puts all seven points in writing. Keep the message, and check each point again on the day the site goes live.' : no.length < 3 ? 'A good offer with a gap or two. Ask for this in writing before you pay:' : 'The price may be low, but too much is left unsaid. Ask for all of this in writing before you pay:';
    out.innerHTML = '<b class="t">' + head + '</b><p>' + text + '</p>' + (no.length ? '<ol>' + no.map(function (k, i) { return '<li><span>Ask ' + (i + 1) + '</span>' + A[k] + '</li>'; }).join('') + '</ol>' : '') + (a.own === '0' ? '<p class="pf"><strong>Begin with the domain.</strong> While it sits in the name of the seller, you cannot move it without them.</p>' : '');
  });
})();
</script>`;

module.exports = {
  offerPost: true,
  url: '/blog/cheapest-reliable-website-design/',
  title: 'Cheapest Reliable Website Design: Prices in 6 Countries',
  description: 'Cheapest reliable website design in 2026: starter sites from ₹7,999, $399, £299, CA$399, AED 1,199 or A$499, plus 7 checks.',
  h1: 'Cheapest reliable website design: prices in six countries and seven checks',
  lede: 'Cheap is easy to find. Reliable is not. Here are the prices you will meet in six countries in 2026, our own fixed starter price in each, and seven checks that show whether a low price leaves you with a working website that you own.',
  datePublished: '2026-12-24',
  region: 'International',
  hreflang: 'en',
  locale: 'en_GB',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Cheapest reliable website design: a founder in a royal blue coat runs towards the camera on a prairie path at golden hour, a city and foothills far behind.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is the cheapest reliable website design?', 'How much is a 5 page website in 2026?', 'Who should own my domain name?', 'Website builder or website designer?'],
  llms: 'What the cheapest reliable website design costs in 2026 in six countries (India, USA, UK, Canada, UAE, Australia); the TechAuditPros starter website price in each (from ₹7,999, $399, £299, CA$399, AED 1,199 and A$499 for up to 5 pages, one-off, ready in 7 working days, 2 rounds of changes, domain and hosting paid by the client and kept in the client\'s name); how each price compares with published prices, country by country, including that it is not the lowest in India; seven checks that make a cheap website reliable (ownership of the domain and website, a fixed written price, a go-live date, counted rounds of changes, phones, HTTPS, Google) with ICANN, Google Search Central and web.dev sources; a seven-question checker for any cheap website offer; when a do-it-yourself website builder is cheaper and when to pay more than a starter price; and three sample screens of a one-week build for a made-up Calgary honey shop',

  hubPic: { src: IMG + 'crw-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'crw-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a founder in a tailored royal blue coat and a yellow scarf running towards a very low camera on a path through golden prairie grass at golden hour, her long shadow reaching the lens, with a city skyline and snowy foothills small and far behind.',
    caption: 'An AI-made picture. A low price gets you to the start line. The seven checks below decide whether you finish with a website that is yours.' },

  answerHtml: `
<p><span class="tag">Short answer</span>The cheapest reliable website design is the lowest fixed price that still leaves the domain and the website in your name, with the date and the rounds of changes in writing. In 2026, published guides put a small business website at ₹10,000 to ₹50,000 in India, $700 to $2,000 for a budget package in the USA and £1,500 to £3,000 from an independent designer in the UK. Our starter website (up to 5 pages) starts at ₹7,999, $399, £299, CA$399, AED 1,199 or A$499: one-off, and live 7 working days after your text and photos arrive.</p>`,

  sections: [
    {
      id: 'prices', toc: 'Six prices', h2: 'How much does a small business website cost in 2026?',
      html: `
<p>It depends on the country and on who builds it. The table sets our starter price beside a going rate in six countries. The going rates come from price guides we read for our country pages, so treat them as a guide.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Country</th><th scope="col" class="us">Our starter price</th><th scope="col">What is included</th><th scope="col">How the price compares</th><th scope="col">Full guide</th></tr></thead>
<tbody>
<tr><th scope="row">India</th><td class="us"><strong>from ₹7,999</strong></td><td>Up to 5 pages, with search phrases for your own city</td><td>Not the lowest in India: listings from ₹1,999 are advertised, with features often extra. Usual price: ₹10,000 to ₹50,000.</td><td><a href="/in/website-design-cost/">Website cost in India</a></td></tr>
<tr><th scope="row">USA</th><td class="us"><strong>from $399</strong></td><td>Up to 5 pages, with search phrases for your town and state</td><td>One of the lowest one-off prices we found for a proper business website. Budget packages: $699 to $1,999.</td><td><a href="/us/website-design-cost/">Website cost in the USA</a></td></tr>
<tr><th scope="row">UK</th><td class="us"><strong>from £299</strong></td><td>Up to 5 pages, with search phrases for your town and county</td><td>Lower than most UK quotes, with no monthly fee to us. Budget 5-page packages: £499 to £999 plus VAT.</td><td><a href="/uk/website-design-cost/">Website cost in the UK</a></td></tr>
<tr><th scope="row">Canada</th><td class="us"><strong>from CA$399</strong></td><td>Up to 5 pages, with search phrases for your city and province</td><td>Lower than every published Canadian price for a 5-page website that we found in December 2026. Template sites: CA$500 to CA$1,500.</td><td><a href="/ca/website-design-cost/">Website cost in Canada</a></td></tr>
<tr><th scope="row">UAE</th><td class="us"><strong>from AED 1,199</strong></td><td>Up to 5 pages, with search phrases for Dubai, Abu Dhabi or your emirate</td><td>One of the lowest company prices we found. Starter agency websites: AED 1,500 to AED 4,000.</td><td><a href="/ae/website-design-cost/">Website cost in the UAE</a></td></tr>
<tr><th scope="row">Australia</th><td class="us"><strong>from A$499</strong></td><td>Up to 5 pages, with search phrases for your suburb and city</td><td>Lower than every published Australian price for a 5-page website that we found in December 2026. Template builds: A$1,000 to A$3,000.</td><td><a href="/au/website-design-cost/">Website cost in Australia</a></td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Each one is a one-off build price for the same work: basic keyword research (up to 10 search phrases), a phones-first layout, an enquiry form, 2 rounds of changes, and go-live 7 working days after your text and photos reach us. Domain and hosting are not in the price: you pay for those directly, so they stay in your name. Prices are shown before any local taxes that may apply.</p>`,
    },
    {
      id: 'countries', toc: 'Your country', h2: 'Which is the cheapest reliable website design company in your country?',
      html: `
<p>Nobody can answer that for every town. Here is where our price sits, country by country.</p>
<h3>India: from ₹7,999, and not the lowest</h3>
<p>Cheaper offers are advertised in India. On 24 December 2026 we saw a build-it-yourself website plan at ₹999 a year plus GST, and a complete website at ₹3,800 with a yearly renewal of ₹1,500. Ours is a one-off build price for up to 5 pages, with keyword research, and the website is yours.</p>
<h3>USA: from $399</h3>
<p>The lowest five-page listings sit at about $300 to $500, and often leave the writing and the search work to you. Kochi is 9.5 to 13.5 hours ahead of US time zones, so much of the building happens while you sleep.</p>
<h3>UK: from £299</h3>
<p>Be careful with plans that cost about £199 to set up and then charge every month: within a year or two they can pass a one-off build. An independent designer usually asks £1,500 to £3,000 for a 5-page brochure website.</p>
<h3>Canada: from CA$399</h3>
<p>A custom website of 5 to 10 pages costs CA$1,500 to CA$3,500, and a monthly plan at about CA$100 passes CA$2,000 within two years. French pages for Quebec can be added and are quoted separately.</p>
<h3>UAE: from AED 1,199</h3>
<p>Independent designers advertise templates at AED 300 to AED 1,500, with little or no search work. Arabic pages, laid out right to left, are quoted separately, and Kochi is only 1.5 hours ahead of the UAE.</p>
<h3>Australia: from A$499</h3>
<p>Starter 5-page packages there begin at about A$788, and a custom business website costs A$3,000 to A$15,000. Kochi is 2.5 hours behind Perth and 4.5 to 5.5 hours behind Sydney and Melbourne.</p>`,
    },
    {
      id: 'checks', toc: 'Seven checks', h2: 'What makes a cheap website reliable? Seven checks',
      html: `
<p>A low price is only cheap if the website still works, and is still yours, a year later. These seven checks cost nothing to ask. The rules behind them come from ICANN, which accredits domain registrars, and from Google's documentation.</p>
<ol class="rwx-checks">
<li><strong>The domain and the website are in your name</strong><span>ICANN calls whoever registers a domain name the registrant, and says a move to another registrar must be started by the registrant of record or the administrative contact. If the seller is on the record, the seller decides. Ask for the hosting and the logins on the same terms.</span></li>
<li><strong>The price is fixed and written</strong><span>One number, with a list of what it buys: how many pages, who writes the words, what is extra.</span></li>
<li><strong>There is a go-live date</strong><span>A date, and the thing that starts the clock.</span></li>
<li><strong>The rounds of changes are counted</strong><span>A number in writing protects you and the builder.</span></li>
<li><strong>It works on a phone</strong><span>Google uses the phone version of a site for indexing and ranking. Open every page on your own phone before go-live.</span></li>
<li><strong>It runs on HTTPS</strong><span>Google's page experience guidance asks whether pages are served in a secure fashion. Look for https at the start of every address.</span></li>
<li><strong>Google can read it</strong><span>Google names three basics: its crawler is not blocked, the page works, and it has content Google can store. Storing is never guaranteed, so no honest seller promises a position.</span></li>
</ol>
<p>When somebody wants a fee to put your site on Google, remember Google's own line: "It costs nothing to get your page in search results".</p>
<p>Speed belongs on the list too. web.dev, where members of Google's Chrome team write for developers, sets three targets: main content within 2.5 seconds, an answer to a tap within 200 milliseconds, and a layout shift score of 0.1 or less. Ask for the PageSpeed Insights report for a phone.</p>`,
    },
    {
      id: 'offer-check', toc: 'Test an offer', h2: 'Is this cheap website offer reliable?',
      html: `
<p>Have the offer in front of you: the advert, the message or the quotation. If it does not say, tap No.</p>
${TOOL}
<p>Your answers stay in your browser. A no is simply one more thing to get in writing before you pay.</p>`,
    },
    {
      id: 'see-it', toc: 'See a one-week build', h2: 'Which company can build a business website in one week?',
      html: `
<p>Many can, if the job is small and the words are ready. The better question is: one week from when? Our rule is 7 working days, counted from the day your text and photos reach us.</p>
<p>Demo Blue Hive Honey is a honey shop in Calgary, Canada, that we made up. Hana sells honey from her own hives, and gift boxes to offices. Every screen says SAMPLE, and the names, dates and details on them are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}crw-desk.webp" alt="Sample build board for a made-up Calgary honey shop: seven working days from Monday 11 to Tuesday 19 January 2027, one task for each day, and five points agreed in writing." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}crw-tab.webp" alt="Sample list of changes on a tablet: six changes on Friday 15 January and three on Monday 18 January 2027, all ticked, with two of two rounds used." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}crw-phone.webp" alt="Sample hand-over screen on a phone: day 7 of 7, the site is live on Tuesday 19 January 2027, with ticks for domain, hosting, website, HTTPS, enquiry form and phone test." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. Ask any builder for a board like this: one line for each day, the rounds of changes counted, and a hand-over at the end.</figcaption>
</figure>
<p>The week works because the words and photos arrived before day 1, and the price, the date and the rounds were already in writing.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}crw-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/cheapest-reliable-website-design.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checks before you buy a cheap website, in 15 seconds: the domain, the written price and date, the rounds of changes, and the phone test. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'builder', toc: 'Builder or designer', h2: 'Website designer or website builder: which is cheaper?',
      html: `
<p>At the start, a website builder that you run yourself usually costs less. Over two or three years the answer can turn round, because a builder is rented: you pay every month or year, and you do the work.</p>
<ul>
<li><strong>A builder is the cheaper choice</strong> when you need one to three simple pages, have the hours to learn the tool, or are testing an idea.</li>
<li><strong>A designer is the cheaper choice</strong> when your hours are worth more than the fee, and you want pages built on the words your customers search.</li>
</ul>
<p>One figure from our India page shows the sum: a do-it-yourself builder there costs ₹5,000 to ₹30,000 a year. So compare three years, not the first month. Our older guide sets a <a href="/blog/custom-website-vs-template.html">custom website, a template and a builder</a> side by side.</p>
<p>And when should you pay more than a starter price? When the job is bigger than five pages: an online store, bookings, a page for every city or product, a second language, or links to your other software. An honest seller quotes those separately, and so do we.</p>`,
    },
    {
      id: 'fixed-prices', toc: 'Fixed prices', h2: 'Which web design companies show fixed prices on their website?',
      html: `
<p>Fewer than you would hope. On 24 December 2026 we measured five pages about low-cost websites in India, the USA, the UAE and the UK. Two put a price in the page title, and three give a starting price or a range further down. Only one says in writing whose name the domain will be in.</p>
<p>A price on a page is a good sign, because the seller cannot change it for each caller. Still, ask these five questions in writing.</p>
<ol class="rwx-checks">
<li><strong>"Whose name will be on the domain and the hosting account?"</strong><span>The only good answer is yours.</span></li>
<li><strong>"Is this the whole build price, and what does year two cost?"</strong><span>Renewals and monthly plans change the sum.</span></li>
<li><strong>"How many rounds of changes are inside the price?"</strong><span>Ask what one more round would cost.</span></li>
<li><strong>"Who writes the words, and which search phrases will you use?"</strong><span>A low price often leaves both to you.</span></li>
<li><strong>"If I leave, what do I take with me?"</strong><span>Domain, hosting, files and logins.</span></li>
</ol>
<p>The same holds for AI answers. On 24 December 2026 we put 36 cheap-website questions to Google's AI Mode across these six countries. The pages it leaned on had a price near the top, a list of what is included, and a named country. So open the page an AI answer names, and read it yourself.</p>`,
    },
    {
      id: 'our-offer', toc: 'Our starter website', h2: 'Low-cost website design where you fully own the website: how we do it',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the USA, the UK, Canada, the UAE or Australia, and we say so first. We work online, by video call, WhatsApp and email.</p>
<p>The starter website is one fixed offer: up to 5 pages, basic keyword research built into your titles and headings, a phones-first layout, an enquiry form that sends every enquiry to you, 2 rounds of changes, and go-live 7 working days after we get your text and photos. Domain and hosting are paid by you, directly, so they stay in your name. We set them up, and the website is yours.</p>
<p>We do not promise positions in Google. The starter price is the minimum for a website from us, and bigger projects get their own written quote. The same team builds business software, and you can open our <a href="/demo/">live demos</a> before you decide.</p>
<p>See <a href="/website-design-pricing/">all six starter prices in your currency</a>, read how we approach <a href="/website-design/">website design</a>, or send the enquiry below.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what your business sells.', text: 'Send your country, your trade and the pages you need. We reply by email or WhatsApp with a written price and what it includes.' },

  faq: [
    { q: 'What is the cheapest reliable website design company in my country?', a: 'Nobody can name one winner for every town. A reliable low price is fixed in writing, has a go-live date and counted changes, and leaves the domain and website in your name. Our starter website costs from ₹7,999 in India, $399 in the USA, £299 in the UK, CA$399 in Canada, AED 1,199 in the UAE and A$499 in Australia.' },
    { q: 'Who can build a 5 page small business website at the lowest price?', a: 'It differs by country. In Canada and Australia our price is lower than every published price for a 5-page website that we found in December 2026. In the USA and the UAE it is one of the lowest we found, and in the UK it is lower than most quotes. In India it is not the lowest.' },
    { q: 'How much does a small business website cost in 2026?', a: 'Published guides put it at ₹10,000 to ₹50,000 in India, $700 to $2,000 for a budget package in the USA, £1,500 to £3,000 from an independent designer in the UK, CA$500 to CA$1,500 for a template site in Canada, AED 1,500 to AED 4,000 from a starter agency in the UAE, and A$1,000 to A$3,000 for a template build in Australia.' },
    { q: 'Website designer or website builder: which is cheaper?', a: 'A builder that you run yourself usually costs less at the start, but you pay every month or year and do the work. A one-off price from a designer can cost less over three years, so compare the three-year total.' },
    { q: 'Which company can build a business website in one week?', a: 'Many can, when the website is small and your words and photos are ready. Ask what starts the clock. Our starter website is ready 7 working days after your text and photos reach us, and that includes 2 rounds of changes.' },
    { q: 'Which low cost website design lets the client fully own the website?', a: 'Ask whose name goes on the domain, the hosting account and the logins. ICANN says a move to another registrar must be started by the registrant of record or the administrative contact. With our starter website, domain and hosting stay in your name, and the website is yours.' },
    { q: 'Is Demo Blue Hive Honey a real business?', a: 'No. We invented the shop, its owner and the dates and details on its screens, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four checks before you buy a cheap website, in 15 seconds',
    description: 'A 15-second film for small business owners with four checks on screen before buying a low-cost website: put the domain in your own name, get the price and the go-live date in writing, count the rounds of changes, and test every page on your own phone.',
    src: '/assets/videos/blog/cheapest-reliable-website-design.mp4',
    poster: IMG + 'crw-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-24T16:00:00+05:30',
  },

  related: [
    { tag: 'Prices', url: '/website-design-pricing/', title: 'Starter website prices in your currency' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
    { tag: 'Guide', url: '/blog/custom-website-vs-template.html' },
    { tag: 'Guide', url: '/blog/how-to-make-a-website-mobile-friendly.html' },
    { tag: 'Guide', url: '/blog/how-to-choose-a-web-design-company-canada/' },
    { tag: 'Guide', url: '/blog/calgary-web-design-company/' },
  ],

  sources: [
    { label: 'ICANN: Information for Domain Name Registrants', url: 'https://www.icann.org/registrants' },
    { label: 'ICANN: Transferring Your Domain Name', url: 'https://www.icann.org/resources/pages/transferring-your-domain-name-2017-10-10-en' },
    { label: 'Google Search Central: Mobile site and mobile-first indexing best practices', url: 'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing' },
    { label: 'Google Search Central: Understanding page experience in Google Search results', url: 'https://developers.google.com/search/docs/appearance/page-experience' },
    { label: 'Google Search Central: Google Search technical requirements', url: 'https://developers.google.com/search/docs/essentials/technical' },
    { label: 'web.dev: Web Vitals', url: 'https://web.dev/articles/vitals' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design company and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Blue Hive Honey is invented, and so are the dates and details on its screens. Our own prices are the ones on our price pages, and the going rates come from price guides and price lists published in 2026, so treat them as a guide. This is general information, not legal advice for your case. Checked on 24 December 2026.',
};
