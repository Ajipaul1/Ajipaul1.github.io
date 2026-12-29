'use strict';
// Target: "web design services" in the UAE (about 110 searches a month, difficulty 10; the wider phrase "website design" has 1.9K),
// numbers from the owner's keyword research. UAE website set, page 1.
// Angle: the eight pieces a UAE business should receive, and beside each one what the UAE itself asks of a business website:
// Arabic for consumers, seller details, VAT in the advertised price, consent for personal data, the .ae domain licence,
// and how the Arabic version is built so that Google and AI answers can read it. Tool: a list of UAE points that builds from seven taps.
// Not repeated here: choosing a company, the phone test and the speed targets (responsive-web-design-company-uae, linked),
// design stages and the brief (Australia page), the quotation line by line (India page), which service first (UK page).
// Read on 23 Dec 2026 at u.ae, moet.gov.ae (the Ministry of Economy and Tourism, where moec.gov.ae now leads), tdra.gov.ae,
// developers.google.com and w3.org. uaelegislation.gov.ae answered 403 and was not used. No competitor names.
const IMG = '/assets/images/blog/web-design-services-uae/';

const ASK = [
  ['lic', 'We hold a UAE trade licence, mainland or free zone'],
  ['sell', 'People can book, order or pay on the site'],
  ['price', 'The site shows prices'],
  ['data', 'A form or WhatsApp collects names and numbers'],
  ['ar', 'We want pages in Arabic'],
  ['ae', 'We want a .ae address'],
  ['out', 'A company outside the UAE will build or host it'],
];
// [title, text or [text with a UAE licence, text without one], source]
const RULE = {
  lic: [['Give consumers their information in Arabic', 'The consumer protection law covers goods and services across the UAE, free zones included. Data, advertisements and contracts meant for consumers are to be in Arabic, and other languages may be added.', 'Federal Law No. 15 of 2020, Articles 3 and 26']],
  sell: [
    ['Say who is selling', 'Show your name, legal status, address and licensing body. Describe the product, the terms, the payment and the warranty in Arabic as well.', 'Federal Law No. 15 of 2020, Article 25'],
    ['Settle the licence before the checkout', ['Your licence has to include ecommerce activity, and that also needs approval from the TDRA. Every sale gets a digital invoice.', 'Selling online in the UAE needs a licence that includes ecommerce activity, with approval from the TDRA. Settle this before any design work. Every sale gets a digital invoice.'], 'UAE Government portal, eCommerce page'],
  ],
  price: [['Show the price people pay', 'If you charge VAT, the advertised price includes it. The rate is 5 per cent. Price advertising must not mislead, and the customer is entitled to the declared price.', 'Federal Decree-Law No. 8 of 2017, Article 38. Federal Law No. 15 of 2020, Articles 2 and 8']],
  data: [['Ask before you collect', 'Personal data may not be processed without the consent of its owner, apart from some cases set out in the law. People may ask you to correct their data or to stop using it, and customer details are not for marketing.', 'Federal Decree-Law No. 45 of 2021. Federal Law No. 15 of 2020, Article 4']],
  ar: [['Build Arabic as pages of its own', 'Set the right-to-left direction in the page itself. Give each language its own address, make the two versions name each other, and put a visible switch on every page. No automatic redirects.', 'W3C. Google Search Central']],
  ae: [['Hold the domain yourself', ['You may choose .ae or .co.ae. The second is kept for businesses with a UAE trade licence, a free zone licence or a UAE trade mark. Either way it is a licence of one to five years, so your business must be the named holder.', 'A plain .ae name is open to any applicant. A .co.ae name needs a UAE trade licence, a free zone licence or a UAE trade mark. Either way it is a licence of one to five years, so your business must be the named holder.'], '.ae Domain Name Policy, .aeDA']],
  out: [['Keep real customer data at home', 'The data protection law sets requirements for moving personal data across the border. Ask the builder to work with made-up customers, and keep the hosting and form accounts in your own name.', 'Federal Decree-Law No. 45 of 2021']],
};
const TOOL = `
<style>
.ua{ border:1px solid var(--line); border-radius:18px; overflow:hidden; margin:22px 0 10px; display:grid; grid-template-columns:1fr; background:#fff; }
@media (min-width:860px){ .ua{ grid-template-columns:1fr 1.15fr; } }
.ua-l{ padding:22px; } .ua-l > strong{ display:block; font-size:1.1rem; margin-bottom:14px; }
.ua-l button{ display:flex; align-items:center; gap:12px; width:100%; min-height:52px; margin-top:8px; padding:10px 14px; text-align:left; font:inherit; font-weight:600; line-height:1.3; border:1.5px solid #63707f; border-radius:10px; background:#fff; color:#0B2036; cursor:pointer; }
.ua-l button::before{ content:""; flex:none; width:22px; height:22px; border-radius:6px; border:2px solid #63707f; background:#fff; font-size:15px; line-height:18px; text-align:center; color:#0B5A66; }
.ua-l button[aria-pressed=true]{ background:#0B5A66; border-color:#0B5A66; color:#fff; } .ua-l button[aria-pressed=true]::before{ content:"✓"; border-color:#fff; }
.ua-l button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.ua-r{ background:#0A4450; color:#d9ecef; padding:24px 22px; line-height:1.5; } .ua-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.ua-r p{ margin:10px 0 0; } .ua-r ol{ margin:14px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.ua-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#12606e; color:#fff; } .ua-r ol li strong{ display:block; font-size:1.05rem; margin-bottom:2px; }
.ua-r ol li span{ display:block; margin-top:6px; font-size:.8rem; letter-spacing:.03em; color:#FFC9BE; }
.ua-r p.pf{ padding-top:12px; border-top:1px solid #2f7480; font-size:.95rem; }
</style>
<div class="ua" id="ua">
  <div class="ua-l"><strong id="ua-q">Tap everything that is true for your business.</strong><div role="group" aria-labelledby="ua-q">${ASK.map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="false">${t}</button>`).join('')}</div></div>
  <div class="ua-r" id="ua-r" aria-live="polite"><b class="t">Seven taps, one list.</b><p>The list on this side builds itself as you tap, and every point names its source.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('ua'), out = document.getElementById('ua-r'), O = ${JSON.stringify(ASK.map((x) => x[0]))}, R = ${JSON.stringify(RULE)}, on = {}, first = out.innerHTML;
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]'); if (!b) return; var k = b.dataset.k; if (on[k]) delete on[k]; else on[k] = 1; b.setAttribute('aria-pressed', !!on[k]);
    var keys = O.filter(function (x) { return on[x]; }); if (!keys.length) { out.innerHTML = first; return; }
    var c = []; keys.forEach(function (x) { R[x].forEach(function (r) { c.push([r[0], typeof r[1] === 'string' ? r[1] : r[1][on.lic ? 0 : 1], r[2]]); }); });
    var lead = on.sell ? 'You take bookings or payment, so begin with the licence and the seller details. The design comes after.' : on.lic ? 'You trade under a UAE licence without selling online, so the language rule comes first.' : on.data ? 'No licence and no selling ticked. The form is where your duties begin.' : 'A short list. Most of your project is craft, not rules.';
    if (on.lic && !on.ar) lead += ' You did not tick Arabic pages, but your licence brings Arabic with it.';
    if (on.out && on.data) lead += ' The builder is abroad, so agree where form details are kept before the first design.';
    out.innerHTML = '<b class="t">Your UAE list: ' + c.length + (c.length === 1 ? ' point' : ' points') + '</b><p>' + lead + '</p><ol>' + c.map(function (r) { return '<li><strong>' + r[0] + '</strong>' + r[1] + '<span>Source: ' + r[2] + '</span></li>'; }).join('') + '</ol><p class="pf">Take this list to every designer you ask. It is general information, not legal advice.</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/web-design-services-uae/',
  title: 'Web Design Services UAE: What Your Site Must Include',
  description: 'Web design services in the UAE: Arabic pages, a .ae domain, prices with VAT, consent forms. Our starter price is published, domain included.',
  h1: 'Web design services in the UAE: what your website must include',
  lede: 'A business website in the UAE has two readers. One is the customer with a phone in her hand. The other is the country it trades in, with its own rules on language, prices, personal data and domain names. Good web design services deliver for both. This guide lists each piece you should receive, with the UAE rule beside it.',
  datePublished: '2026-12-23',
  region: 'United Arab Emirates',
  hreflang: 'en-ae',
  locale: 'en_AE',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web design services in the UAE: a dive instructor in a coral rash vest runs along an east coast beach at golden hour carrying a pair of fins.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What do web design services include?', 'Does a UAE website need Arabic?', 'Who can register a .ae domain?', 'Must prices include VAT?'],
  llms: 'What web design services should include for a business in the UAE, in eight pieces with the rule beside each: consumer information in Arabic and seller details (Federal Law No. 15 of 2020, Articles 25 and 26), VAT inside the advertised price (Federal Decree-Law No. 8 of 2017, Article 38), consent for personal data (Federal Decree-Law No. 45 of 2021, in force since 2 January 2022), the licence needed to sell online (Federal Decree-Law No. 14 of 2023), the .ae domain as a licence of one to five years held by the registrant (.aeDA policy), right-to-left Arabic pages (W3C) with one address per language and hreflang (Google), a tool that builds a list of UAE points from seven taps, six questions for a designer, and three sample screens for a made-up dive centre in Fujairah',

  hubPic: { src: IMG + 'wsa-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wsa-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a dive instructor in a coral rash vest running along a quiet beach on the east coast of the UAE at golden hour with a pair of fins, while a colleague in a headscarf walks behind with a diving mask.',
    caption: 'An AI-made picture. The reef needs no introduction. The website does, and in the UAE it should make one in two languages.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Web design services for a UAE business should deliver eight things: page designs made for the phone first, words in English and Arabic, a mirrored right-to-left Arabic layout, a .ae domain held in your own name, forms that ask for consent, prices that include VAT, clear seller details, and a search set-up that Google and AI answers can read. Some of these are law, not taste. UAE consumer law asks for consumer information in Arabic, the VAT law puts the tax inside the advertised price, and the data protection law starts from consent.</p>`,

  sections: [
    {
      id: 'whats-included', toc: 'What is included', h2: 'What do web design services in the UAE include?',
      html: `
<p>Ask three companies what their web design services include and you will get three lists. Here is the one we would hold any of them to. The right-hand column makes it a UAE list.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Piece of the service</th><th scope="col">What you should receive</th><th scope="col" class="us">What the UAE adds</th></tr></thead>
<tbody>
<tr><th scope="row">Page designs</th><td>The phone layout of every page type first, then the wide one</td><td class="us">No rule. This is craft</td></tr>
<tr><th scope="row">Words in two languages</th><td>English and Arabic text for every page, written for the reader</td><td class="us">Consumer law: consumer information in Arabic, other languages beside it</td></tr>
<tr><th scope="row">Arabic layout</th><td>A mirrored right-to-left template for each page type</td><td class="us">No UAE rule on the method. The W3C standard gives one</td></tr>
<tr><th scope="row">Domain name</th><td>A .ae or .com address with your business as the named holder</td><td class="us">.aeDA policy: a .ae name is a licence of one to five years</td></tr>
<tr><th scope="row">Forms and WhatsApp</th><td>An enquiry form, a WhatsApp link, consent wording and a privacy page</td><td class="us">Data protection law: consent before personal data is used, with some exceptions</td></tr>
<tr><th scope="row">Prices</th><td>Price display that shows the full amount to pay</td><td class="us">VAT law: an advertised price includes the tax</td></tr>
<tr><th scope="row">Seller details and selling pages</th><td>Who you are, in the footer and at the checkout. Booking or shop pages if you sell</td><td class="us">Consumer law: name, legal status, address and licensing body. Ecommerce law: the right licence</td></tr>
<tr><th scope="row">Search set-up</th><td>Page titles, language labels, a site map and fast pages</td><td class="us">Google: one address for each language, and each version names the other</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The pieces lean on each other: Arabic text needs an Arabic layout, and a price needs a seller. Buy them from people who talk to each other. How to test a phone layout, and the speed targets for a contract, are in our guide to <a href="/blog/responsive-web-design-company-uae/">choosing a responsive web design company in the UAE</a>.</p>`,
    },
    {
      id: 'uae-asks', toc: 'Your UAE list', h2: 'What does the UAE ask of your website?',
      html: `
${TOOL}
<p>A café that only shows its menu gets a short list. A shop that takes payment gets the longest. Your taps stay in your browser. Treat the result as the start of a talk with your designer and your legal adviser, not as a ruling.</p>`,
    },
    {
      id: 'show-and-ask', toc: 'What the pages must show', h2: 'What must a UAE business website show, and what may it ask?',
      html: `
<h3>Who is selling</h3>
<p>Federal Law No. 15 of 2020 on Consumer Protection covers goods and services across the UAE, free zones included, and online selling when the supplier is registered in the country. Article 25 asks such sellers to give consumers their name, legal status, address and licensing body. On a website, that means a footer and a checkout that say plainly who you are.</p>
<p>One step comes earlier. The UAE Government portal's <a href="https://u.ae/en/information-and-services/business/Managing-and-growing-your-business/ecommerce" rel="noopener">eCommerce page</a> says that selling online needs a licence that includes ecommerce activity, with approval from the TDRA, and that every sale gets a digital invoice. The law behind it, Federal Decree-Law No. 14 of 2023, covers websites, apps, social media and marketplaces. Planning a shop? See our page on <a href="/ae/ecommerce-website-development/">ecommerce website development for the UAE</a>.</p>
<h3>The price</h3>
<p>VAT in the UAE is 5 per cent and has applied since 1 January 2018. Article 38 of the VAT law, Federal Decree-Law No. 8 of 2017, says that for taxable supplies the advertised price includes the tax. Its regulation sets a few exceptions, so check with your accountant. Registration is compulsory once taxable supplies and imports pass 375,000 dirhams a year. The consumer law adds that price advertising must not mislead, and that invoices are in Arabic, with any other language beside it.</p>
<h3>Arabic for consumers</h3>
<p>Article 26 of the consumer law says that data, advertisements and contracts meant for consumers are to be in Arabic, and that other languages may be used as well. Article 25 asks online sellers for adequate information in Arabic about the product, the contract terms, payment and warranty. How far this reaches into each page is a question for a UAE legal adviser. The design answer is the same either way: plan for Arabic from day one.</p>
<h3>What the form may ask</h3>
<p>The Personal Data Protection Law, Federal Decree-Law No. 45 of 2021, came into force on 2 January 2022. As the UAE Government portal sums it up, it prohibits processing personal data without the owner's consent, apart from some cases it sets out. People may ask for wrong data to be corrected and for processing to be restricted or stopped. Under the consumer law, a customer's data is not to be used for promotion and marketing. The DIFC financial centre has its own data protection law.</p>
<ul class="rwx-checks">
<li><strong>Ask for less</strong><span>A name and a number are enough for an enquiry.</span></li>
<li><strong>Two separate boxes</strong><span>One to arrange the booking, one for offers. Leave the second one empty.</span></li>
<li><strong>A way back</strong><span>Say on the page how a person can have their details corrected or removed.</span></li>
</ul>`,
    },
    {
      id: 'arabic', toc: 'Building the Arabic version', h2: 'How is the Arabic version built so that Google and AI answers can read it?',
      html: `
<p>An Arabic page is not the English page with the words swapped. Arabic runs from right to left, so the whole layout turns: the menu starts on the right, arrows point the other way, and table columns run right to left. The W3C, the standards body of the web, gives three instructions in its article on <a href="https://www.w3.org/International/questions/qa-html-dir" rel="noopener">right-to-left pages</a>.</p>
<ol class="rwx-steps">
<li><strong>Set the direction in the page itself.</strong> One short attribute on the opening tag turns the whole page.</li>
<li><strong>Do not leave it to the style sheet.</strong> The direction has to survive when the styling does not load.</li>
<li><strong>Design with "start" and "end", not "left" and "right".</strong> Then one style sheet mirrors itself for Arabic.</li>
</ol>
<p>Google has to find both versions. Its guidance for multilingual sites asks for four things.</p>
<ul class="rwx-checks">
<li><strong>One address for each language</strong><span>Not one address that changes with a cookie or a browser setting.</span></li>
<li><strong>Each version names the other</strong><span>Through <a href="https://developers.google.com/search/docs/specialty/international/localized-versions" rel="noopener">hreflang labels</a>. Every version lists itself and all the others. If two pages do not point at each other, Google ignores the labels.</span></li>
<li><strong>One language on a page</strong><span>Google works out the language from the words people can see, not from code. Avoid English and Arabic side by side.</span></li>
<li><strong>A switch, not a push</strong><span>Put a link to the other language on every page, and do not redirect visitors by guessing their language.</span></li>
</ul>
<p>AI answers travel the same road. In its <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" rel="noopener">guide to generative AI features</a>, updated on 2 December 2026, Google says that optimising for AI search is still SEO, and that no special files or markup are needed. A clear Arabic page and a clear English page, each stating plain facts in full sentences, give an assistant something to quote. One last step is not technical: have an Arabic speaker you trust read every Arabic page before it goes live. Our <a href="/seo-aeo-geo/">SEO, AEO and GEO service</a> takes over from there.</p>`,
    },
    {
      id: 'domain', toc: 'Your .ae domain', h2: 'Who should hold your .ae domain name?',
      html: `
<p>You should, and the reason is in the rulebook. Names ending in .ae are run by the .ae Domain Administration (.aeDA), a department of the TDRA, the UAE's telecoms and digital government regulator. Its Domain Name Policy says: "A Registrant does not own a Domain Name". What you hold is an exclusive licence to use the name, for one to five years at a time. So the name on that licence matters more than anything else in the project.</p>
<ul class="rwx-checks">
<li><strong>.ae is open, .co.ae is not</strong><span>Any applicant may register a plain .ae name, and no documents are asked for. A .co.ae name is for businesses with a UAE trade licence, a free zone licence or a UAE trade mark.</span></li>
<li><strong>First come, first served</strong><span>A name has 2 to 63 letters, numbers or dashes. Look yours up in the public WHOIS search on the TDRA site.</span></li>
<li><strong>You can move it</strong><span>You may move the name to another accredited registrar at any time and keep the period you have paid for. The policy forbids a fee for the transfer itself. Keep the domain password, because a transfer needs it.</span></li>
<li><strong>The domain is priced apart</strong><span>The <a href="https://tdra.gov.ae/en/aeda/faq" rel="noopener">.aeDA's answers page</a> says a registrar that sells a domain together with web design has to state the cost of the domain clearly.</span></li>
</ul>
<p>In practice, your business is the registrant, the contact email is one you read, and the designer gets access, not the licence. Hosting is a separate choice: the .aeDA notes that a .ae site may sit on a server in the UAE or abroad, and Google treats a country domain as a clear sign of the country you serve, wherever the server is.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a dive centre in Fujairah, on three screens',
      html: `
<p>Demo Coral Bay Dive Centre is a business we made up. It stands on a beach in Fujairah, on the east coast, where the mountains come down to the sea. Half of its guests book in English. The other half ask in Arabic, by WhatsApp. The old site had one language and no prices. Here is what good web design services would hand over. Every screen says SAMPLE, and the numbers are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wsa-desk.webp" alt="Sample homepage of a made-up Fujairah dive centre in English, with an Arabic switch in the menu, three trips with prices that include VAT, seller details in the footer and a list of six pieces the design delivers." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wsa-tab.webp" alt="Sample booking page on a tablet: three days in January 2027, three trips, a total of 840 dirhams that includes 40 dirhams of VAT, one consent box ticked and one left empty, and the seller's name and licence below." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wsa-phone.webp" alt="Sample Arabic version of the same site on a phone, laid out from right to left, with a WhatsApp button, a call button, opening hours for every day and three trips from Friday 15 January 2027." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. Desktop: the English homepage with its Arabic switch. Tablet: a booking with the full price and two consent boxes. Phone: the Arabic version, mirrored from right to left.</figcaption>
</figure>
<p>Look at the small things. Every price is the price the guest pays. The box for offers stays empty until the guest ticks it. The footer names the seller. And the Arabic page is no smaller copy: it has its own headline, buttons and address.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wsa-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-design-services-uae.mp4" type="video/mp4" />
  </video>
  <figcaption>Four web design checks for UAE firms in 15 seconds: add Arabic for consumers, show prices with VAT, ask before you collect, and hold your own .ae domain. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask before you buy web design services?',
      html: `
<p>Six questions. A good company answers them in the first meeting.</p>
<ol class="rwx-checks">
<li><strong>"Whose name will be on the domain licence?"</strong><span>The only right answer is your business, with your email address.</span></li>
<li><strong>"Can we see an Arabic page you built, on a phone?"</strong><span>Look for a mirrored menu and natural Arabic.</span></li>
<li><strong>"What address will each language have?"</strong><span>Two addresses and a switch. Not one page that guesses.</span></li>
<li><strong>"Where do the form details go, and who can read them?"</strong><span>You want a short list of people, and a way to delete an entry.</span></li>
<li><strong>"Will the prices on the page include VAT?"</strong><span>The answer should come at once.</span></li>
<li><strong>"What do we hold on the last day?"</strong><span>The logins, the design files, the domain password and a page of instructions.</span></li>
</ol>
<p>Then ask what is not included. Photography, Arabic writing and care after launch are easy to leave out, so ask for each as its own line. For the money side, read <a href="/ae/website-design-cost/">what a website costs in the UAE</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'How does TechAuditPros deliver web design services to the UAE?',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the UAE, and we say so first. We work with businesses in the Emirates online, by video call, WhatsApp and email. Kochi is one and a half hours ahead of the UAE all year, as neither country changes its clocks, so our working days overlap almost completely.</p>
<p>We work in the order of this guide: phone pages, the two languages, forms and prices, then the search set-up. Your domain and your accounts stay in your name, and we are added as users. We do not promise positions in Google.</p>
<p>The same team builds business software, so a booking page can later grow into a system for orders, stock and invoices. Try that today in our <a href="/demo/">live demos</a>. The service is on our <a href="/website-design/">website design page</a>, and our work for the Emirates is on the <a href="/ae/">page for UAE businesses</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your homepage address.', text: 'Or the name you would like for a new one. We reply by email or WhatsApp with the pieces we would start with, and the ones that can wait.' },

  faq: [
    { q: 'What do web design services include in the UAE?', a: 'Eight pieces: phone-first page designs, words in English and Arabic, a right-to-left Arabic layout, a domain in your name, forms with consent wording, prices that include VAT, seller details, and a search set-up with language labels. Ask for each as a separate line in the quotation.' },
    { q: 'Does a business website in the UAE have to be in Arabic?', a: 'Federal Law No. 15 of 2020 on Consumer Protection says that data, advertisements and contracts for consumers are to be in Arabic, and that other languages may be added. It covers suppliers in the UAE, free zones included, and online sellers registered in the country. Ask a UAE legal adviser how it applies to your pages.' },
    { q: 'Who can register a .ae domain name?', a: 'Any applicant can register a plain .ae name, and no documents are asked for. A .co.ae name is kept for businesses with a UAE trade licence, a free zone licence or a UAE trade mark. Names are licensed for one to five years, so your business should be the named holder.' },
    { q: 'Must prices on a UAE website include VAT?', a: 'For taxable supplies, yes. Article 38 of Federal Decree-Law No. 8 of 2017 says the advertised price includes the tax, and its regulation sets a few exceptions. The VAT rate is 5 per cent. Show the full amount on the page, and the same amount at the checkout.' },
    { q: 'Do website forms need consent in the UAE?', a: 'The Personal Data Protection Law, Federal Decree-Law No. 45 of 2021, has been in force since 2 January 2022. It prohibits processing personal data without the consent of its owner, apart from some cases set out in the law. Keep a separate, empty box for marketing messages.' },
    { q: 'Can a company outside the UAE provide our web design services?', a: 'Yes. We are one: TechAuditPros works from Kochi, India, one and a half hours ahead of the UAE. Keep the domain, the hosting and the form accounts in your own name. The data protection law also sets requirements for sending personal data abroad.' },
    { q: 'Is Demo Coral Bay Dive Centre a real business?', a: 'No. We invented the dive centre, its trips and its prices for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four web design checks for UAE firms, in 15 seconds',
    description: 'A 15-second film for businesses in the UAE with four web design checks on screen: add Arabic for consumers, show prices with VAT included, ask for consent before you collect personal data, and hold your own .ae domain, which is a licence of one to five years.',
    src: '/assets/videos/blog/web-design-services-uae.mp4',
    poster: IMG + 'wsa-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/best-seo-agency-abu-dhabi/' },
    { tag: 'Guide', url: '/blog/digital-marketing-agency-uae/' },
    { tag: 'Guide', url: '/blog/responsive-web-design-company-uae/' },
    { tag: 'UAE', url: '/ae/website-design-cost/', title: 'Website design cost in the UAE' },
    { tag: 'UAE', url: '/ae/ecommerce-website-development/', title: 'Ecommerce website development for the UAE' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
    { tag: 'UAE', url: '/ae/', title: 'SEO, websites and ERP for the UAE' },
    { tag: 'Live demo', url: '/demo/', title: 'Open our live demos' },
  ],

  sources: [
    { label: 'Ministry of Economy and Tourism: Consumer protection legislation (Federal Law No. 15 of 2020)', url: 'https://www.moet.gov.ae/en/consumer-protection-legislations' },
    { label: 'UAE Government portal: Data protection laws (Federal Decree-Law No. 45 of 2021)', url: 'https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws' },
    { label: 'UAE Government portal: Value added tax, with Federal Decree-Law No. 8 of 2017', url: 'https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/valueaddedtaxvat' },
    { label: 'TDRA, .ae Domain Administration: .aeDA policies', url: 'https://tdra.gov.ae/en/aeda/ae-policies' },
    { label: 'Google Search Central: Managing multi-regional and multilingual sites', url: 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites' },
    { label: 'W3C: Structural markup and right-to-left text in HTML', url: 'https://www.w3.org/International/questions/qa-html-dir' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Coral Bay Dive Centre is invented, and so are the numbers on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
