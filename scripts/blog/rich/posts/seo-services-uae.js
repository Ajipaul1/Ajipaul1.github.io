'use strict';
// Target: "seo services" in the UAE (1.0K a month, difficulty 40), numbers from the owner's keyword research.
// UAE SEO set. Angle: SEO services as six pieces of work bought in order over the first six months (technical fixes, pages,
// the local business profile, Arabic and English, links, AI answers), with who does what, what the owner receives and how to check it.
// Not repeated here: prices (/ae/seo-pricing/), the UK menu of eight with its problem-led finder (/blog/seo-services-uk/), and the
// sister UAE pages of 28 Dec 2026 (agency proofs, how top-10 lists are made, which channel first, the agreement and first 90 days).
// Every rule below was read at developers.google.com, support.google.com and u.ae on 28 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/seo-services-uae/';

const KIND = {
  loc: 'Shop or clinic with a location',
  sab: 'Service-area business: we go to the customer',
  shop: 'Online shop',
  b2b: 'We sell to other businesses',
};
const SITE = {
  n: 'No website yet, or a new one is planned',
  o: 'Old or slow, and few pages are found',
  g: 'Works well, but found only by our name',
  l: 'Works well, but in one language only',
};
const NAME = { T: 'Technical fixes', P: 'Pages', L: 'Local business profile', A: 'Arabic and English', K: 'Links', I: 'AI answers' };
const LATER = { T: 'technical fixes', P: 'pages', L: 'the local business profile', A: 'Arabic and English', K: 'links', I: 'AI answers' };
const ORDER = {
  loc: { n: 'LTP', o: 'TLP', g: 'LPA', l: 'ALP' },
  sab: { n: 'LTP', o: 'TLP', g: 'LPK', l: 'ALK' },
  shop: { n: 'TPA', o: 'TPA', g: 'PAI', l: 'API' },
  b2b: { n: 'TPK', o: 'TPK', g: 'PKI', l: 'APK' },
};
const WHY = {
  T: {
    n: 'On a new site this piece is a plan, not a repair. Google itself says the earlier SEO help arrives, the better.',
    o: 'A page that Google cannot open or read cannot be found, so the repairs come before everything else.',
  },
  L: {
    loc: 'People look for a place like yours on the map. A verified, complete profile is where a nearby customer meets you first.',
    sab: 'You have no shop window, so the profile is your window. Complete it for the work you do and keep the phone number right.',
  },
  P: {
    loc: 'One page for each service or treatment, with your hours and the questions customers ask at the counter.',
    sab: 'One page for each job you do and for the areas you really cover, written from real visits.',
    shop: 'Category and product names in the words buyers type, with descriptions of your own and not the maker\'s.',
    b2b: 'One page for each product line or service, answering what a buyer asks before the first call.',
  },
  A: {
    loc: 'Your neighbours search in more than one language. Give Arabic and English their own addresses and a switch people can see.',
    sab: 'A call can begin with a search in either language. Each one needs its own pages and a visible switch.',
    shop: 'A shop in two languages needs every main product page in both, each at its own address and labelled for Google.',
    b2b: 'Your buyers may search in either language. Put the main pages in Arabic and English, each at its own address.',
  },
  K: {
    sab: 'Ask suppliers, building managers and local groups who know your work to mention you. Never pay for a link.',
    b2b: 'Trade bodies, suppliers and partners already know you. Ask them for a mention, and never pay for a link.',
  },
  I: {
    shop: 'Buyers ask AI tools what to buy. Answer the usual questions on your product pages, plainly and with dates.',
    b2b: 'Buyers ask AI tools to name suppliers. Plain, dated answers on your own pages give them something to draw on.',
  },
};
const TOOL = `
<style>
.wts{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.wts-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .wts-q b{ display:block; margin-bottom:10px; }
.wts-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .wts-o{ grid-template-columns:repeat(2,1fr); } }
.wts-o button{ min-height:48px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.wts-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .wts-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.wts-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .wts-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.wts-r p{ margin:10px 0 0; } .wts-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.wts-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .wts-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
.wts-r p.pf{ padding-top:12px; border-top:1px solid #2b506e; } .wts-r p.pf strong{ color:#fff; }
</style>
<div class="wts" id="wts">
  <div class="wts-q"><b id="wts-a">What kind of business is it?</b><div class="wts-o" role="group" aria-labelledby="wts-a">${Object.keys(KIND).map((k) => `<button type="button" data-g="k" data-k="${k}" aria-pressed="false">${KIND[k]}</button>`).join('')}</div></div>
  <div class="wts-q"><b id="wts-b">What state is the website in?</b><div class="wts-o" role="group" aria-labelledby="wts-b">${Object.keys(SITE).map((k) => `<button type="button" data-g="s" data-k="${k}" aria-pressed="false">${SITE[k]}</button>`).join('')}</div></div>
  <div class="wts-r" id="wts-r" aria-live="polite"><b class="t">Two taps, and a place to start.</b><p>Choose one answer in each row.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('wts'), out = document.getElementById('wts-r'), O = ${JSON.stringify(ORDER)}, N = ${JSON.stringify(NAME)}, L = ${JSON.stringify(LATER)}, W = ${JSON.stringify(WHY)}, a = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    if (!a.k || !a.s) { out.innerHTML = '<b class="t">One more tap.</b><p>Now choose an answer in the other row.</p>'; return; }
    var first = O[a.k][a.s].split(''), rest = 'TPLAKI'.split('').filter(function (x) { return first.indexOf(x) < 0; }).map(function (x) { return L[x]; });
    out.innerHTML = '<b class="t">Start with these three, in this order.</b><ol>' + first.map(function (x, i) { return '<li><span>' + ['First', 'Second', 'Third'][i] + '</span><strong>' + N[x] + '.</strong> ' + (W[x][a.k] || W[x][a.s]) + '</li>'; }).join('') + '</ol><p class="pf"><strong>After that:</strong> ' + rest.join(', then ') + '.</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/seo-services-uae/',
  title: 'SEO Services UAE: The First Six Months, Piece by Piece',
  description: 'SEO services in the UAE, piece by piece: six kinds of work and the order to buy them in. Try 2 weeks of real SEO work first, no card.',
  h1: 'SEO services in the UAE: the work list for your first six months',
  lede: 'Ask for "SEO services" and you may be handed a monthly fee with a fog around it. Underneath are six kinds of work, and each should leave something in your hands that you can check. This guide lays them out for a business in the UAE: what is done, the order to buy them in over six months, who does what, and what you receive.',
  datePublished: '2026-12-28',
  region: 'United Arab Emirates',
  hreflang: 'en-ae',
  locale: 'en_AE',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'SEO services in the UAE: a founder in an emerald green suit runs along the lagoon promenade in Sharjah at golden hour.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What do SEO services include?', 'Which SEO service comes first?', 'Does a UAE site need Arabic pages?', 'Can you pay Google to rank higher?'],
  llms: 'What SEO services are for a business in the UAE, in six pieces (technical fixes, pages, the local business profile, Arabic and English, links, AI answers), with a table of what is done, what the owner receives and how to check each piece; a picker that puts the first three pieces in order by kind of business and state of the website; a month-by-month work list for six months with who does what; Google guidance on language versions (one address per language, hreflang, no automatic redirects), on local ranking (relevance, distance and prominence, and no way to pay for a better local ranking), on link spam and on generative AI features (AEO and GEO are still SEO); the UAE Government portal on Arabic as the official language and .ae as the country domain; questions to ask before buying; and three sample screens for a made-up meal kitchen in Sharjah',

  hubPic: { src: IMG + 'sua-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'sua-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in an emerald green trouser suit and a warm white shirt running towards the camera on the pale stone promenade of the Sharjah lagoon at golden hour, with palm trees and white towers far behind across calm water.',
    caption: 'An AI-made picture. A good run has a route. So do six months of search work: one piece at a time, in an order that makes sense.' },

  answerHtml: `
<p><span class="tag">Short answer</span>SEO services in the UAE are six kinds of work: technical fixes, pages, the local business profile, Arabic and English versions, links, and AI answers. Buy them in that order, unless customers find you mainly on the map. Then the profile comes first. Each piece should leave you something to hold: a dated list of fixes, pages you approved, a verified profile in your own account. Nobody can pay Google for a better place, and nobody can promise first position.</p>`,

  sections: [
    {
      id: 'six-pieces', toc: 'The six pieces', h2: 'What do SEO services in the UAE include, piece by piece?',
      html: `
<p>Ask for the pieces, and each one becomes a job with an end. Something is done, something is handed to you, and you can check it without being an expert.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Service</th><th scope="col">What is done</th><th scope="col">What you receive</th><th scope="col" class="us">How to check it</th></tr></thead>
<tbody>
<tr><th scope="row">Technical fixes</th><td>Every page is tested: can Google open, read and store it? Broken addresses and slow phone pages are repaired.</td><td>A list of the pages that failed, each with its fix and the date</td><td class="us">Open three of them on your phone. Then find them in Search Console, in your own account.</td></tr>
<tr><th scope="row">Pages</th><td>Customer questions are matched to pages. Missing pages are written and weak ones rewritten, in the words buyers use.</td><td>Each new or rewritten page, approved by you before it goes live</td><td class="us">Read one aloud. Does it say something only your business could say?</td></tr>
<tr><th scope="row">Local business profile</th><td>Your Business Profile on Google is verified and completed: hours, category, photos, and the address if customers visit you. Reviews get replies.</td><td>The profile in your own Google account, with you as owner</td><td class="us">Search your business name on a phone. Check the hours, the number and the map pin.</td></tr>
<tr><th scope="row">Arabic and English</th><td>Each language gets its own page address, a label that tells Google which is which, and a switch visitors can see.</td><td>Both versions of every main page, read by a fluent Arabic speaker</td><td class="us">Tap the switch. The whole page should change, not only the menu.</td></tr>
<tr><th scope="row">Links</th><td>Suppliers, partners and trade groups that know you are asked to mention you. Nothing is paid for.</td><td>The list of sites that link to you, and the date each was asked</td><td class="us">Open five of them. Are they real sites that a customer might read?</td></tr>
<tr><th scope="row">AI answers</th><td>Questions people put to AI tools about your trade are collected and answered plainly on your pages.</td><td>The list of questions, and a dated note of which answers named you</td><td class="us">Ask two of the questions yourself, in Google and in an AI assistant.</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Google's guide to hiring an SEO names the useful services it sees: review of a site's content and structure, technical advice, content, keyword research, training, knowledge of a market, and now optimising for generative AI. The six pieces are that list, turned into things a UAE business can buy one at a time. What they cost is on our <a href="/ae/seo-pricing/">SEO pricing page for the UAE</a>.</p>`,
    },
    {
      id: 'where-to-start', toc: 'Where to start', h2: 'Where should your business start?',
      html: `
<p>Not every business should begin with the same piece. A dental clinic is often found on the map before anybody reads its website. A supplier of pumps is not. Answer two questions, and the picker puts three pieces in order.</p>
${TOOL}
<p>The picker gives a starting order, not a contract. A careful agency may move one piece after looking at your site. Ask why, and expect a plain reason. Your answers stay in your browser.</p>`,
    },
    {
      id: 'six-months', toc: 'Six months of work', h2: 'What does the work list look like for six months, and who does what?',
      html: `
<p>Six pieces, six months, one main piece a month. That pace suits a small business: every month ends with something finished. Here is the usual split of the work.</p>
<ol class="rwx-steps">
<li><strong>Month 1: technical fixes.</strong> They test every page and repair what Google cannot open or read. You add them as a user to your website and to Search Console, in accounts held in your name.</li>
<li><strong>Month 2: pages.</strong> They match customer questions to pages, then write. You answer their questions about the trade and approve every page, because nobody outside knows your business as you do.</li>
<li><strong>Month 3: the local business profile.</strong> They complete the profile and draft replies to reviews. You verify the business, which tells Google that you are authorised to represent it, and you send real photos and true opening hours.</li>
<li><strong>Month 4: Arabic and English.</strong> They build the second language at its own addresses. You have a fluent Arabic speaker read every page before it goes live.</li>
<li><strong>Month 5: links.</strong> They find a reason for others to mention you, and ask. You introduce them to suppliers, partners and trade groups who already know you.</li>
<li><strong>Month 6: AI answers.</strong> They collect the questions and write plain answers. For two weeks, you note what customers ask on the phone and on WhatsApp.</li>
</ol>
<p>Why this order? Each piece stands on the one before. A page that cannot be read cannot be found, so repairs come first. A translation of a weak page is two weak pages. Nobody links to an empty site. And Google says its AI features draw on the same stored pages as ordinary search, so that work pays off only when the rest is sound.</p>
<p>One timing note from Google: a good moment to bring in SEO help is when you plan a new site or a redesign, the earlier the better. If that is you, read our guide to <a href="/blog/website-development-company-uae/">briefing a website development company in the UAE</a> first.</p>`,
    },
    {
      id: 'two-languages', toc: 'Arabic and English', h2: 'How do SEO services handle Arabic and English in the UAE?',
      html: `
<p>The UAE Government portal states that Arabic is the official language, and that signs on commercial outlets are in Arabic and English. It lists Bengali, Farsi, Malayalam, Turkish and Urdu among other widely spoken languages. So your customers do not all type in one language, and Google tries to match a page to the language of the searcher.</p>
<p>Google's guidance for sites in two languages is short:</p>
<ul class="rwx-checks">
<li><strong>One address for each language</strong><span>Google recommends a separate address for each language version, not one page that changes with cookies or browser settings.</span></li>
<li><strong>A label on each pair</strong><span>A short hidden note, called hreflang, helps Google show the right version in its results.</span></li>
<li><strong>One language on a page</strong><span>Google works out the language from the words a visitor can see, not from hidden code, and advises against side-by-side translations.</span></li>
<li><strong>A switch, never a push</strong><span>Do not send visitors to a language automatically. Give them a link and let them choose.</span></li>
<li><strong>Signs that you serve the UAE</strong><span>Google reads a country domain as a strong sign, and .ae is the UAE's. A local address and phone number, the local currency and links from local sites count too.</span></li>
</ul>
<p>Google's spam rules cover pages made in large numbers mainly to move rankings, however they are made. Translate the pages that matter, and have a person read each one. How Arabic pages are built, from right to left, is in our guide to <a href="/blog/web-design-services-uae/">web design services in the UAE</a>.</p>`,
    },
    {
      id: 'not-for-sale', toc: 'What nobody can sell', h2: 'What can no SEO service sell you?',
      html: `
<p>Three of the six pieces attract offers that sound quicker than the honest work. Google's own pages settle each one.</p>
<ul class="rwx-checks">
<li><strong>A better place on the map</strong><span>Google's help page for businesses says: "There's no way to request or pay for a better local ranking on Google." Local results rest mainly on relevance, distance and how well known the business is. The honest work is a verified, complete profile, replies to reviews and real photos.</span></li>
<li><strong>Links by the dozen</strong><span>Google's spam rules list buying or selling links for ranking as link spam: links swapped for money, goods or services, heavy link exchanges, links made by automatic programmes. A paid advert is fine when its link is marked as sponsored.</span></li>
<li><strong>A secret for AI answers</strong><span>Google says that, from its side, work on AI answers is still SEO, because its AI features use the same stored pages. No special file or markup is needed.</span></li>
</ul>
<p>Two more things are not for sale. Google states that advertising with it has no effect on a site's place in the unpaid results. And you should never have to link to the company that does your SEO.</p>
<p>What can be bought is patience and care: pages with something of your own to say, kept accurate and up to date. Google's guide to AI features puts that above every other suggestion in it. Our <a href="/seo-aeo-geo/">SEO, AEO and GEO service</a> is built on that list.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: six months of SEO services for a small kitchen in Sharjah',
      html: `
<p>Demo Olive Grove Kitchen is a healthy meal kitchen with a small dining room in Sharjah, and we made it up. Mariam and her team cook grain bowls and salads. Her menu was a picture, which Google could not read, and the site spoke only English. Every screen says SAMPLE, and the numbers are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}sua-desk.webp" alt="Sample six-month work list for a made-up meal kitchen in Sharjah: one service a month from January to June 2027, with what was done, what the owner received and the status of each." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}sua-tab.webp" alt="Sample hand-over list on a tablet: six services, the thing the owner holds for each and how she checked it herself, with four ticks, one in progress and one still to come." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}sua-phone.webp" alt="Sample monthly page on a phone for March 2027: three numbers from the kitchen's own accounts, compared with February, and four dated changes to the business profile." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The work list shows one piece a month. The hand-over list is the part to copy: for every service, a thing you hold and a way to check it.</figcaption>
</figure>
<p>Look at what is missing: no promised positions and no mystery scores. A plan, a list of things received and one page of numbers. That is what SEO services look like when an owner can check them.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}sua-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/seo-services-uae.mp4" type="video/mp4" />
  </video>
  <figcaption>Four rules for buying SEO services in the UAE in 15 seconds: fix what Google cannot read, own your Business Profile, give Arabic and English their own addresses, and never buy links. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask before you buy SEO services in the UAE?',
      html: `
<p>Google's guide to hiring an SEO suggests questions for the first meeting. Three of the six below come from it.</p>
<ol class="rwx-checks">
<li><strong>"Which piece would you do first for a business like ours, and why?"</strong><span>Compare the answer with the picker above. A different order is fine. No reason is not.</span></li>
<li><strong>"What experience do you have in our country and our city?"</strong><span>On Google's list. A company outside the UAE, as we are, should say so plainly.</span></li>
<li><strong>"Have you built a site in more than one language?"</strong><span>Also on Google's list. Ask to see an Arabic page they made, and tap its switch.</span></li>
<li><strong>"Will you tell us every change you make, with the reason?"</strong><span>Close to Google's own question. The answer you want is a dated list.</span></li>
<li><strong>"Whose name will the accounts be in?"</strong><span>Yours. For a first look, Google suggests reading access to Search Console, not the right to change things.</span></li>
<li><strong>"What will we hold at the end of each month?"</strong><span>Use the third column of the table as your list.</span></li>
</ol>
<p>Google also names the warning signs: a guarantee of first place, a claimed special relationship with Google, secrecy about the method, and emails out of the blue. It does not evaluate or endorse outside SEO tools, so a score from a tool is an opinion, not a verdict.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'SEO services for the UAE from TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the UAE, and we would rather you heard it from us. We work with businesses across the Emirates online, by video call, WhatsApp and email. Kochi is an hour and a half ahead of the UAE in every season, because neither country moves its clocks, so your working day and ours almost match.</p>
<p>We work through the six pieces in the order that suits your business. Your accounts stay in your name and we are added as users. Each month you get one page that lists what was done, with numbers from your own accounts. We do not write reviews, and we do not promise positions.</p>
<p>The same team builds websites and business software, as our <a href="/demo/">live demos</a> show, so a technical fix does not wait for another company. Our work for the Emirates is on the <a href="/ae/">page for UAE businesses</a>, and you can begin with <a href="/seo-free-trial/">two weeks of real work</a> before you decide.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your web address and your emirate.', text: 'Add one line about the kind of business it is. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What do SEO services include in the UAE?', a: 'Six kinds of work: technical fixes, pages, the local business profile, Arabic and English versions, links, and AI answers. Each should end with something you hold, such as a dated list of fixes or a verified profile in your own account, and a simple way to check it.' },
    { q: 'Which SEO service should a UAE business buy first?', a: 'A site that Google reads badly starts with technical fixes. A business that customers visit, or one that travels to them, puts the local business profile first if the site is sound. Online shops and businesses that sell to businesses usually start with technical work and pages.' },
    { q: 'Does a UAE website need Arabic pages for SEO?', a: 'Google tries to match a page to the language of the searcher, and the UAE Government portal states that Arabic is the official language. Arabic pages are how you meet searches typed in Arabic. Google recommends a separate address for each language, with a visible link between them. Legal duties about language are a question for a UAE adviser.' },
    { q: 'Can we pay Google for a better place on the map or in search?', a: 'No. Google states that a better local ranking cannot be requested or paid for, that advertising with it has no effect on the unpaid results, and that it never accepts money to include or rank a site.' },
    { q: 'Is buying links allowed?', a: 'Not for ranking. Google\'s spam policies list buying or selling links for ranking purposes as link spam, including links exchanged for money, goods or services. Advertising and sponsorship links are acceptable when they are marked as sponsored or nofollow.' },
    { q: 'Do we need a separate service to appear in AI answers?', a: 'Google says that, from its perspective, optimising for generative AI search is still SEO. A page must be stored by Google and able to show a snippet before its AI features can use it. No special file or markup is required.' },
    { q: 'Is Demo Olive Grove Kitchen a real business?', a: 'No. We invented the kitchen, its owner and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four rules for buying SEO services in the UAE, in 15 seconds',
    description: 'A 15-second film for businesses in the UAE with four rules on screen: fix what Google cannot read first, own your Business Profile because nobody can pay for a better local ranking, give Arabic and English their own addresses, and never buy links.',
    src: '/assets/videos/blog/seo-services-uae.mp4',
    poster: IMG + 'sua-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-28T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/digital-marketing-agency-uae/' },
    { tag: 'Guide', url: '/blog/best-seo-agency-abu-dhabi/' },
    { tag: 'UAE', url: '/ae/seo-pricing/', title: 'SEO pricing in the UAE' },
    { tag: 'Guide', url: '/blog/web-design-services-uae/' },
    { tag: 'Guide', url: '/blog/website-development-company-uae/' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
    { tag: 'UAE', url: '/ae/', title: 'SEO, websites and ERP for the UAE' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Search Central: Managing multi-regional and multilingual sites', url: 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites' },
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en-GB' },
    { label: 'Google Search Central: Spam policies for Google web search', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
    { label: 'Google Search Central: Optimizing your website for generative AI features on Google Search', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'UAE Government portal: Fact sheet (official language, internet domain)', url: 'https://u.ae/en/about-the-uae/fact-sheet' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Olive Grove Kitchen is invented, and so are the numbers on its screens. This is general information, not legal advice for your case. Checked on 28 December 2026.',
};
