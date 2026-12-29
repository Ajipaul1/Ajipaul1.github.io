'use strict';
// Target: "website development company" in the UAE (about 590 searches a month, difficulty 28) and its twin "web development company"
// (590, difficulty 33), from the owner's keyword research. UAE set 2.
// Angle: the code is rarely what delays a UAE launch. The licence, the domain, the invoice and the keys are, so they go in the brief
// from day one: what development adds to design, what must be in place before selling online, the invoice rules with the 2027
// e-invoicing dates, a brief builder, and the hand-over list.
// Pages read first (23 Dec 2026): three agency service pages (about 930, 1,670 and 3,900 words; no table, no tool, no licence, VAT,
// invoice or data rule on any of them). Two paid directories answered 403 and were not read.
// Not repeated here: website or web app by phone calls and passkeys (UK page), code ownership and consumer guarantees (Australia page),
// booking and quote builds (Canada page), departments and scoring (India page), Arabic layouts and the 10-point checklist (UAE responsive page).
// Every rule below was read on 23 Dec 2026 at u.ae, tdra.gov.ae, tax.gov.ae, mof.gov.ae and developers.google.com. No competitor names.
const IMG = '/assets/images/blog/website-development-company-uae/';

const LIC = {
  m: ['On the mainland', 'Licence: ask your emirate\'s economic department to confirm that your commercial licence includes e-commerce activity.'],
  f: ['In a free zone', 'Licence: it comes from your free zone authority. Selling directly on the mainland may need a local distributor or further approvals.'],
  n: ['No licence yet', 'Licence first: selling online needs the appropriate licence. Some emirates issue a separate e-commerce licence.'],
};
// key, button, have in place first, write in the brief, take home at the end
const NEED = [
  ['pub', 'Sell to the public',
    'Arabic: product details, terms, payment and warranty are ready in Arabic as well as English.',
    'Every order produces a dated invoice in Arabic with our trade name, our address, the goods, the quantity and the price.',
    'Products and orders as files that open in a spreadsheet.'],
  ['trade', 'Take trade orders',
    'E-invoicing: ask your accountant which date is yours. Revenue under 50 million dirhams means an Accredited Service Provider by 31 March 2027 and e-invoices by 1 July 2027.',
    'Each trade customer has a login, a price list of their own and a button that repeats an order. Invoice data leaves the system as structured data, not only as a PDF.',
    'A written description of the invoice link, clear enough for another developer.'],
  ['pay', 'Take payment online',
    'Payment account: opened by you, in the name of the company.',
    'Card details are typed on the page of the payment provider. Our site never stores them.',
    'The owner login of the payment account, with the developer\'s access removed or reduced.'],
  ['login', 'Give customers a login',
    'Personal data: name the person who answers when a customer asks to correct their details or to stop their use.',
    'Each customer sees only their own orders and invoices. Test it by trying to open the order of another customer.',
    'A list of everybody with office access, and what each of them may do.'],
  ['sub', 'Repeat orders or subscriptions',
    'Terms: the subscription terms are written down in Arabic and English before the first charge.',
    'Customers can pause, skip or cancel by themselves, and they see the date and the amount of the next charge.',
    'The list of active subscriptions with their next dates, as a file.'],
  ['link', 'Talk to stock or accounts',
    'Systems: ask the maker of your stock or accounts program which connections it offers.',
    'Name the one system that is right about stock and prices, and say what the site shows when the link is down.',
    'Every connection described on one page: what it sends, how often, and where its keys are kept.'],
];
const TOOL = `
<style>
.bb{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.bb-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .bb-q b{ display:block; margin-bottom:10px; }
.bb-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .bb-o{ grid-template-columns:repeat(3,1fr); } }
.bb-o button{ min-height:48px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.bb-o button[aria-pressed=true]{ background:#9A3F1E; border-color:#9A3F1E; color:#fff; } .bb-o button:focus-visible, #bb-c:focus-visible{ outline:3px solid #2B8FD6; outline-offset:2px; }
.bb-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .bb-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.bb-r p{ margin:10px 0 0; } .bb-r h4{ margin:18px 0 0; font-size:.85rem; letter-spacing:.08em; text-transform:uppercase; color:#9BD6F7; }
.bb-r ul{ margin:8px 0 0; padding:0; list-style:none; display:grid; gap:8px; } .bb-r ul li{ margin:0; padding:11px 14px; border-radius:10px; background:#17466b; color:#fff; }
#bb-c{ margin-top:18px; min-height:48px; width:100%; padding:10px 16px; font:inherit; font-weight:700; border:0; border-radius:9px; background:#9BD6F7; color:#0B2036; cursor:pointer; }
</style>
<div class="bb" id="bb">
  <div class="bb-q"><b id="bb-a">Where is the company licensed?</b><div class="bb-o" role="group" aria-labelledby="bb-a">${Object.keys(LIC).map((k) => `<button type="button" data-l="${k}" aria-pressed="false">${LIC[k][0]}</button>`).join('')}</div></div>
  <div class="bb-q"><b id="bb-b">What must the website do? Tap all that apply.</b><div class="bb-o" role="group" aria-labelledby="bb-b">${NEED.map((x) => `<button type="button" data-n="${x[0]}" aria-pressed="false">${x[1]}</button>`).join('')}</div></div>
  <div class="bb-r" id="bb-r" aria-live="polite"><b class="t">Two answers, one page of brief.</b><p>Choose where you are licensed, then tap what the site must do.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('bb'), out = document.getElementById('bb-r'), L = ${JSON.stringify(Object.fromEntries(Object.keys(LIC).map((k) => [k, LIC[k][1]])))}, N = ${JSON.stringify(NEED.map((x) => [x[0], x[2], x[3], x[4]]))}, first = out.innerHTML, lic = '', on = {}, txt = '';
  function part(h, x) {
    txt += '\\n' + h.toUpperCase() + '\\n' + x.map(function (y) { return '- ' + y; }).join('\\n') + '\\n';
    return '<h4>' + h + '</h4><ul>' + x.map(function (y) { return '<li>' + y + '</li>'; }).join('') + '</ul>';
  }
  function draw() {
    var p = N.filter(function (x) { return on[x[0]]; });
    if (!lic && !p.length) { out.innerHTML = first; return; }
    if (!lic) { out.innerHTML = '<b class="t">One more answer.</b><p>Tell us where the company is licensed, in the first row.</p>'; return; }
    var sell = on.pub || on.trade || on.pay || on.sub, pre = [L[lic]], br = [], take = ['The complete code in a store that you own, with the steps to run it.', 'Hosting in your name, and a backup you have watched being restored.'];
    if (sell) pre.push('TDRA: ask for the no-objection certificate for online activity.');
    pre.push('Domain: registered to your company, with your own email address on the record.');
    if (sell) pre.push('VAT: registration is required once taxable supplies and imports pass 375,000 dirhams in twelve months. Ask for a checkout where VAT can be switched on.');
    p.forEach(function (x) { pre.push(x[1]); br.push(x[2]); take.push(x[3]); });
    br.push(p.length ? 'Names, prices and delivery terms are in the page the server sends, and every link is a real link.' : 'Pages in English and Arabic, and an enquiry form that says what happens to the details people send.');
    txt = 'BRIEF FOR OUR WEBSITE\\n';
    var h = part('Have in place first', pre) + part('Write in the brief', br) + part('Take home at the end', take), n = pre.length + br.length + take.length;
    out.innerHTML = '<b class="t">Your brief: ' + n + ' lines.</b><p>' + (sell ? 'You plan to sell online, so the licence and the invoice come before the design.' : p.length ? 'No selling yet. The working parts still need an owner for the data and for the keys.' : 'No working parts yet. A well-designed website with a clear enquiry form may be all you need.') + '</p>' + h + '<button type="button" id="bb-c">Copy my brief</button>';
  }
  function copy(b) {
    var done = function () { b.textContent = 'Copied. Paste it into an email or a message.'; };
    var old = function () { var t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (err) { b.textContent = 'Select the lines above and copy them.'; } document.body.removeChild(t); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, old); else old();
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'bb-c') { copy(b); return; }
    if (b.dataset.l) { lic = b.dataset.l; [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); }
    else if (b.dataset.n) { var k = b.dataset.n; if (on[k]) delete on[k]; else on[k] = 1; b.setAttribute('aria-pressed', !!on[k]); }
    draw();
  });
})();
</script>`;

module.exports = {
  url: '/blog/website-development-company-uae/',
  title: 'Website Development Company UAE: Brief Before You Build',
  description: 'How to brief a website development company in the UAE: licence, .ae domain, VAT, hand-over. Ask us for a written plan with a price.',
  h1: 'How to brief a website development company in the UAE, and what to take home',
  lede: 'A designer makes a website look right. A website development company makes it do part of your work: take an order, charge a card, send the invoice. In the UAE, the code is rarely what delays a launch. The licence, the domain, the invoice and the keys are. This guide puts all four in your brief from day one.',
  datePublished: '2026-12-24',
  region: 'United Arab Emirates',
  hreflang: 'en-ae',
  locale: 'en_AE',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Website development company in the UAE: a coffee roaster in a terracotta apron runs along a Dubai waterfront promenade at golden hour with a sky-blue coffee bag.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What does a website development company do?', 'Do I need a licence to sell online in the UAE?', 'When does e-invoicing start in the UAE?', 'Who should own our .ae domain?'],
  llms: 'How a UAE business should choose and brief a website development company: what development adds to design (logins, online payment, live stock, subscriptions, trade ordering, links to accounts or ERP), what must be in place before selling online (a licence with e-commerce activity, the TDRA no-objection certificate, the .ae domain registered to the company, VAT registration above 375,000 dirhams and voluntary above 187,500, Federal Decree-Law No. 45 of 2021 on personal data), the invoice rules (a dated invoice in Arabic for consumers, a digital invoice under Federal Decree-Law No. 14 of 2023, e-invoicing by 1 January 2027 or 1 July 2027 under Ministerial Decision No. 244 of 2025), a brief builder, a seven-point hand-over list, six questions for developers, Google\'s advice on sites built with JavaScript, and three sample screens for a made-up coffee roastery in Al Quoz, Dubai',

  hubPic: { src: IMG + 'wda-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wda-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a business founder in a sand-coloured blazer running across a wide stone plaza in Dubai at golden hour, seen from a low camera, with the city skyline small and far behind her under a clear sky.',
    caption: 'An AI-made picture. Getting ahead online in the UAE starts with a few things settled on paper, before a developer writes any code.' },

  answerHtml: `
<p><span class="tag">Short answer</span>A website development company in the UAE builds the working parts of a website: customer logins, online payment, live stock, subscriptions, and links to your accounts or ERP system. Before you hire one, settle what is not code: a licence that covers selling online, the TDRA's no-objection certificate, the domain registered to your company, a decision on VAT, a named person for personal data, and invoices in Arabic. If you sell to other businesses, ask about e-invoicing, which begins in 2027. At the end, take home the code, the logins and the data.</p>`,

  sections: [
    {
      id: 'what-it-adds', toc: 'What development adds', h2: 'What does a web development company add to a designed website?',
      html: `
<p>Design decides what a visitor sees. Development decides what the visitor can do. A web development company is the right hire as soon as the site has to remember somebody, take money or talk to another system. Each working part brings one question to settle before the first line of code.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Working part</th><th scope="col">What the customer can do</th><th scope="col">What it needs behind it</th><th scope="col" class="us">Settle first in the UAE</th></tr></thead>
<tbody>
<tr><th scope="row">Shop for the public</th><td>Buy, and receive a proper invoice</td><td>Product details, terms and an invoice for every order</td><td class="us">A licence that covers selling online</td></tr>
<tr><th scope="row">Online payment</th><td>Pay by card without ringing you</td><td>An account with a payment provider</td><td class="us">The account is opened by you, in the company's name</td></tr>
<tr><th scope="row">Customer login</th><td>See their own orders and invoices</td><td>A record of who may see what</td><td class="us">Who answers when a customer asks to correct their data</td></tr>
<tr><th scope="row">Subscription</th><td>Pause, skip or cancel a repeat order</td><td>Dates, reminders and a stored agreement</td><td class="us">Terms in Arabic and English before the first charge</td></tr>
<tr><th scope="row">Trade ordering</th><td>Order at their own prices, repeat last week</td><td>A price list per customer, and invoice data</td><td class="us">The e-invoicing date that applies to you</td></tr>
<tr><th scope="row">Live stock</th><td>See what is really available today</td><td>A link to the system that counts stock</td><td class="us">Which system is right when two disagree</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>If none of these lines is on your list, a well-designed website is enough, and our guide to <a href="/blog/responsive-web-design-company-uae/">choosing a responsive web design company in the UAE</a> is the better read.</p>`,
    },
    {
      id: 'in-place', toc: 'Before you sell online', h2: 'What must a UAE business have in place before it sells online?',
      html: `
<p>A developer can build a checkout in a few weeks. Whether you may switch it on is not the developer's question to answer. These five points come from the UAE's own published pages.</p>
<ul class="rwx-checks">
<li><strong>A licence that covers selling online</strong><span>The UAE Government portal says you must hold the appropriate licence for e-commerce. On the mainland that is a commercial licence that includes e-commerce activity, from your emirate's economic department. Some emirates issue a separate e-commerce licence. A free zone issues its own, and selling directly on the mainland may then need a local distributor or further approvals.</span></li>
<li><strong>The TDRA's no-objection certificate</strong><span>The portal adds that every e-commerce licence also needs approval from the TDRA, the telecoms and digital regulator. It <a href="https://tdra.gov.ae/en/services/noc-for-practicing-e-activity" rel="noopener">issues a no-objection certificate</a> for business done through a website, an app or a social media account, and its service page gives two working days.</span></li>
<li><strong>The domain in your company's name</strong><span>A registrar issues the licence for a .ae name to a registrant. The .ae Domain Administration says only your registrar may change the details, and only with your permission. So the registrant should be your company, with your email address on the record.</span></li>
<li><strong>A decision on VAT</strong><span>The Federal Tax Authority says a business must register once its taxable supplies and imports pass 375,000 dirhams in twelve months, or are expected to within 30 days. Voluntary registration opens above 187,500 dirhams. The <a href="https://mof.gov.ae/en/public-finance/tax/value-added-tax-vat/" rel="noopener">standard rate is 5 per cent</a>. Ask for a checkout where VAT can be switched on without a rebuild.</span></li>
<li><strong>Somebody responsible for personal data</strong><span>Federal Decree-Law No. 45 of 2021 came into force on 2 January 2022. In the <a href="https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws" rel="noopener">portal's summary</a>, it prohibits processing personal data without the owner's consent, with some exceptions, and lets people ask for corrections or for the processing to stop. The consumer protection law adds that suppliers must not use customers' data for marketing.</span></li>
</ul>
<p>Licensing differs from emirate to emirate, so ask your authority before you sign a development contract. What the shop itself should contain is on our page about <a href="/ae/ecommerce-website-development/">online shops for UAE businesses</a>.</p>`,
    },
    {
      id: 'brief-builder', toc: 'Build your brief', h2: 'What should your brief to a website development company say?',
      html: `
<p>A brief is one page. It says what the site must do, what has to exist first, and what you take home at the end. Two answers below write most of it.</p>
${TOOL}
<p>Copy the result into an email or a WhatsApp message, and send the same words to every company you speak to. Then the quotes describe the same job and can be compared line by line. Nothing you tap leaves your browser.</p>`,
    },
    {
      id: 'invoices', toc: 'Invoices and e-invoicing', h2: 'Which invoice rules should the build be ready for?',
      html: `
<p>An online order is finished when the customer holds a correct invoice, not when the money arrives. Three sets of UAE rules meet at that point, and all three belong in the brief.</p>
<ol class="rwx-steps">
<li><strong>An invoice in Arabic for consumers.</strong> The portal's summary of the consumer protection law says a supplier must give the consumer a dated invoice with the trade name, the address, the goods or service, the price and the quantity. It must be in Arabic, and you may add another language beside it.</li>
<li><strong>A digital invoice for every online sale.</strong> Federal Decree-Law No. 14 of 2023 on modern technology-based trade covers selling through websites, apps, social media and marketplaces. Among the trader's duties, the portal lists a clear digital invoice for every transaction. The consumer protection summary adds that e-commerce businesses must give the details of their licensing body, and information in Arabic about the product, the terms, payment and warranty.</li>
<li><strong>E-invoicing between businesses, from 2027.</strong> The Ministry of Finance defines an e-invoice as structured data that is exchanged electronically and reported to the Federal Tax Authority. A PDF, a scan or an email is not one. Ministerial Decision No. 244 of 2025, as amended in 2026, sets the dates. Businesses with revenue of 50 million dirhams or more start by 1 January 2027. Smaller ones appoint an Accredited Service Provider by 31 March 2027 and start by 1 July 2027. Sales to consumers stay outside the system until the Minister decides otherwise.</li>
</ol>
<p>So a roastery that supplies cafes should not order a portal that only prints PDFs. Ask for invoice data that can be passed to an Accredited Service Provider, and ask your accountant which date is yours. As we write, the first date has not arrived, so check the Ministry's page for changes. If invoices already live in an accounts or <a href="/ae/erp/">ERP system</a>, the website should feed it, not copy it.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a roastery in Al Quoz that sells to homes and to cafes',
      html: `
<p>Demo Al Quoz Coffee Roasters is a business that we made up. Mariam roasts in a converted warehouse in Al Quoz, Dubai, and sells in two directions: bags of beans to people at home, and kilos to cafes. Her old site showed pictures and a phone number, and every cafe order arrived as a voice note. Here are three screens a development company would build for her. Each screen is marked SAMPLE, and every number on it is invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wda-desk.webp" alt="Sample trade ordering screen of a made-up Dubai coffee roastery: a cafe's weekly order at its own prices per kilo, VAT at 5 per cent on its own line, a delivery date and a note that the invoice is in Arabic and English." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wda-tab.webp" alt="Sample subscription page on a tablet: choose the coffee, the bag and how often, see the next roast, delivery and charge, with buttons to pause, skip or cancel." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wda-phone.webp" alt="Sample order tracking on a phone: ordered, roasted, packed and out for delivery on Wednesday 14 April, with a button to download the invoice in Arabic and English." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The cafe sees its own prices and repeats last week's order with one button. The subscriber pauses without ringing anybody. The phone answers "where is my order?" before it is asked.</figcaption>
</figure>
<p>None of this is decoration. Each screen removes a call, a voice note or a retyped invoice. Look at the small lines too: VAT on a row of its own, an invoice in two languages, the next charge shown before it happens.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wda-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/website-development-company-uae.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checks before a UAE web build, in 15 seconds: the licence, the domain, the invoice in Arabic and the e-invoicing date. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'hand-over', toc: 'The hand-over', h2: 'What must a web development company hand over at the end?',
      html: `
<p>Whether you depend on one supplier for ever is decided by the hand-over. Put this list in the contract, not in a goodbye email.</p>
<ol class="rwx-checks">
<li><strong>The domain</strong><span>You are the registrant. The .ae Domain Administration says a registrant may move a name to another accredited registrar without losing the time left on the licence. The move needs an authorisation code, and a forgotten code is sent to the registered email address. Make that address yours.</span></li>
<li><strong>The hosting</strong><span>In your account, on your card. A .ae name is portable: the Administration says the site may sit on a server in the UAE or abroad.</span></li>
<li><strong>The code</strong><span>All of it, in a code store that you own, with written steps for running it on a new server.</span></li>
<li><strong>The data</strong><span>Customers, orders and invoices as files you can open, and a backup that you have watched being restored.</span></li>
<li><strong>The payment account</strong><span>The owner login is yours. The developer's access is removed or reduced on a named date.</span></li>
<li><strong>The connections</strong><span>One page for each link to stock, accounts or an invoicing provider: what it sends, how often, and where the keys are kept.</span></li>
<li><strong>The people</strong><span>A list of everybody who can log in on the office side, and what each of them may do.</span></li>
</ol>
<p>A company that is sure of its work agrees to this list on the first call. For the money side, see our page on <a href="/ae/website-design-cost/">website costs in the UAE</a>.</p>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask a website development company before you sign?',
      html: `
<ol class="rwx-checks">
<li><strong>"Whose name will be on the domain, the hosting and the payment account?"</strong><span>The only good answer is yours.</span></li>
<li><strong>"How does an order become an invoice in Arabic?"</strong><span>Ask to see one, with the trade name, the date, the quantity and the price.</span></li>
<li><strong>"Can invoice data leave the system as structured data?"</strong><span>A PDF alone will not serve e-invoicing between businesses.</span></li>
<li><strong>"How fast is the product page on a phone?"</strong><span>Google publishes <a href="https://developers.google.com/search/docs/appearance/core-web-vitals" rel="noopener">three targets</a>: the main content within 2.5 seconds, a response to a tap in under 200 milliseconds, and a layout shift score under 0.1.</span></li>
<li><strong>"Where will our customers' details be while you build?"</strong><span>A calm answer: made-up customers for testing, and the real ones in your own account.</span></li>
<li><strong>"May we see a hand-over pack from an earlier project?"</strong><span>With the names covered is fine. No pack at all is not.</span></li>
</ol>
<p>A company in Dubai, in Abu Dhabi or abroad should give the same answers. The address matters less than the list.</p>`,
    },
    {
      id: 'ai-answers', toc: 'Google and AI answers', h2: 'Can Google and AI assistants read a website built with JavaScript?',
      html: `
<p>Many modern sites draw their pages inside the visitor's browser, with a language called JavaScript. It feels quick, and it hides a risk. Google handles such pages in three steps: it crawls, it renders, and only then it indexes. Rendering waits in a queue, for seconds or for longer.</p>
<p>Google's advice to developers is that preparing pages on the server is still well worth doing: it is faster for people and for crawlers, and "not all bots can run JavaScript". That matters for AI answers too, because an assistant can only repeat what its crawler managed to read.</p>
<p>Three lines for the brief follow:</p>
<ul>
<li>Product names, prices, delivery terms and the answers to common questions are in the page the server sends, not added later by a script.</li>
<li>Every link is a real link. Google says it can only discover links written as proper link elements with an address.</li>
<li>Pages behind a login answer with the "sign in first" code, 401, so that private screens stay out of search.</li>
</ul>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Website development for UAE businesses with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the UAE, and we say so first. We work with businesses in the Emirates online, by video call, WhatsApp and email. Kochi is one and a half hours ahead of the UAE all year.</p>
<p>The same team builds websites and business software, so logins, orders, stock and invoices are familiar ground. Do not take that on trust: open our <a href="/demo/">live demos</a>, make a booking, send a quote, and see how the back office looks. Your domain, hosting and payment accounts stay in your name, and we are added as users. See also our guide to <a href="/blog/web-design-services-uae/">web design services in the UAE</a>.</p>
<p>Because we are outside the UAE, we suggest a simple arrangement: testing is done with made-up customers, and the real ones stay in your own account. The data law sets requirements for sending personal data across borders, so ask your adviser what applies to you.</p>
<p>Our pages for <a href="/ae/dubai/">Dubai</a> and <a href="/ae/abu-dhabi/">Abu Dhabi</a> show what we offer in each city, and the <a href="/website-design/">website design</a> page describes the service.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your brief, even a rough one.', text: 'Paste the lines from the brief builder into an email or a WhatsApp message. We reply with what we would build first, and what we would leave out.' },

  faq: [
    { q: 'What does a website development company do?', a: 'It builds the working parts of a website: customer logins, online payment, live stock, subscriptions, trade ordering and links to accounts or ERP software. In the UAE, a careful one asks about your licence, your domain and your invoices before it writes any code.' },
    { q: 'Do I need a licence to sell online in the UAE?', a: 'Yes. The UAE Government portal says you must hold the appropriate licence for e-commerce. On the mainland this is a commercial licence that includes e-commerce activity, from your emirate\'s economic department, with the approval of the TDRA. Free zones issue licences of their own.' },
    { q: 'Who should own the .ae domain name?', a: 'Your company. The registrant holds the licence for the name, and a move to another registrar needs an authorisation code, which is recovered through the registered email address. If the developer is the registrant, you depend on them for every change.' },
    { q: 'When must a UAE business register for VAT?', a: 'The Federal Tax Authority says registration is mandatory when taxable supplies and imports exceed 375,000 dirhams over the previous twelve months, or are expected to in the next 30 days. Voluntary registration is possible above 187,500 dirhams.' },
    { q: 'When does e-invoicing start in the UAE?', a: 'Under Ministerial Decision No. 244 of 2025, as amended in 2026, businesses with revenue of 50 million dirhams or more implement it by 1 January 2027. Smaller businesses appoint an Accredited Service Provider by 31 March 2027 and implement by 1 July 2027. Sales to consumers are not included for now.' },
    { q: 'Does an online shop need invoices in Arabic?', a: 'For consumers, yes. The government portal\'s summary of the consumer protection law says the supplier must give a dated invoice in Arabic with the trade name, the address, the goods, the price and the quantity. Another language may be added beside it.' },
    { q: 'Is Demo Al Quoz Coffee Roasters a real business?', a: 'No. We invented the roastery, its owner, its customers and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four checks before a UAE web build, in 15 seconds',
    description: 'A 15-second film for UAE businesses with four checks on screen before a website development company starts: a licence that covers selling online, the domain in the company\'s name, invoices in Arabic, and e-invoicing from 2027.',
    src: '/assets/videos/blog/website-development-company-uae.mp4',
    poster: IMG + 'wda-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-24T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/seo-services-uae/' },
    { tag: 'Guide', url: '/blog/seo-agency-dubai/' },
    { tag: 'Guide', url: '/blog/responsive-web-design-company-uae/' },
    { tag: 'Guide', url: '/blog/erp-software-uae/' },
    { tag: 'Guide', url: '/blog/web-development-company-uk/' },
    { tag: 'Service', url: '/ae/ecommerce-website-development/', title: 'Online shops for UAE businesses' },
    { tag: 'Service', url: '/ae/website-design-cost/', title: 'Website design cost in the UAE' },
    { tag: 'Live demo', url: '/demo/', title: 'Open our live demos' },
  ],

  sources: [
    { label: 'UAE Government portal (u.ae): eCommerce, licences and the duties of online traders', url: 'https://u.ae/en/information-and-services/business/Managing-and-growing-your-business/ecommerce' },
    { label: 'UAE Government portal (u.ae): Consumer protection', url: 'https://u.ae/en/information-and-services/justice-safety-and-the-law/consumer-protection' },
    { label: 'TDRA, .ae Domain Administration: Frequently asked questions', url: 'https://tdra.gov.ae/en/aeda/faq' },
    { label: 'Federal Tax Authority: Registration for VAT', url: 'https://tax.gov.ae/en/taxes/Vat/vat.topics/registration.for.vat.aspx' },
    { label: 'Ministry of Finance: eInvoicing, with Ministerial Decisions No. 243 and No. 244 of 2025 and their amendments', url: 'https://mof.gov.ae/en/about-us/initiatives/einvoicing/' },
    { label: 'Google Search Central: JavaScript SEO basics', url: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web development and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Al Quoz Coffee Roasters is invented, and so are the numbers on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
