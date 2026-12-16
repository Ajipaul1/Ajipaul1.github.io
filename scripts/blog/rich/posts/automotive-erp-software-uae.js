'use strict';
// Target: "automotive erp software" (UAE, 590 a month, difficulty 12), from the owner's keyword research of 8 Dec 2026.
// UAE ERP set, post 2 of 5. Buyer's guide; the service page is /ae/erp/automotive/ and must not be repeated here.
// Ranking pages read first (15 Dec 2026): generic checklists and vendor pages, 1,100 to 2,300 words. Good: one has a tidy
// checklist of buying criteria, one lists what UAE dealers need. Missing in all: a job with numbers, the UAE repair rules,
// the used-car VAT sum, any cost method, a film. Rules read in the official texts: Cabinet Decision 66 of 2023 (ministry PDF)
// and the FTA guide VATGPM1 of January 2026. No product or competitor names.
const IMG = '/assets/images/blog/automotive-erp-software-uae/';

const MARGIN = `
<style>
.pms{ border:1px solid var(--line); border-radius:18px; padding:22px; background:var(--paper-alt); margin:22px 0 10px; }
.pms-in{ display:grid; gap:14px; }
@media (min-width:700px){ .pms-in{ grid-template-columns:repeat(3,1fr); } }
.pms label{ display:block; font-size:.92rem; font-weight:600; line-height:1.3; }
.pms input{ width:100%; box-sizing:border-box; margin-top:8px; padding:11px 12px; border:1px solid var(--line); border-radius:10px; font:inherit; font-size:1.05rem; background:#fff; color:inherit; }
.pms input:focus{ outline:2px solid #F08A4B; outline-offset:1px; }
.pms-out{ display:grid; gap:12px; margin-top:16px; }
@media (min-width:700px){ .pms-out{ grid-template-columns:1fr 1fr; } }
.pms-out div{ border-radius:14px; padding:16px 18px; background:#fff; border:1px solid var(--line); font-size:.94rem; line-height:1.4; }
.pms-out div.dk{ background:#0B2036; border-color:#0B2036; color:#cfd8e3; }
#pms .pms-out strong{ display:block; font-size:1.6rem; line-height:1.2; margin-top:4px; }
#pms .pms-out .dk strong{ color:#fff; }
</style>
<div class="pms" id="pms">
  <div class="pms-in">
    <label for="pms-b">You paid for the car<input id="pms-b" type="number" inputmode="numeric" min="0" step="500" value="90000" /></label>
    <label for="pms-c">Costs of buying it, such as transport<input id="pms-c" type="number" inputmode="numeric" min="0" step="100" value="3000" /></label>
    <label for="pms-s">You sell it for, VAT included<input id="pms-s" type="number" inputmode="numeric" min="0" step="500" value="114000" /></label>
  </div>
  <div class="pms-out" aria-live="polite">
    <div class="dk">VAT under the margin scheme<strong id="pms-m">1,000 dirhams</strong><span id="pms-mt">5/105 of a margin of 21,000</span></div>
    <div>VAT on the full price, for comparison<strong id="pms-f">5,429 dirhams</strong><span>5/105 of the selling price</span></div>
  </div>
</div>
<script>
(function () {
  var g = function (i) { return document.getElementById(i); }, f = function (n) { return Math.round(n).toLocaleString('en-US'); };
  function run() {
    var b = Math.max(0, +g('pms-b').value || 0), c = Math.max(0, +g('pms-c').value || 0), s = Math.max(0, +g('pms-s').value || 0), m = s - b - c;
    g('pms-m').textContent = (m > 0 ? f(m / 21) : '0') + ' dirhams';
    g('pms-mt').textContent = m > 0 ? '5/105 of a margin of ' + f(m) : 'No profit on this car, so no VAT under the scheme';
    g('pms-f').textContent = f(s * 5 / 105) + ' dirhams';
  }
  ['pms-b', 'pms-c', 'pms-s'].forEach(function (i) { g(i).addEventListener('input', run); }); run();
})();
</script>`;

module.exports = {
  url: '/blog/automotive-erp-software-uae/',
  title: 'Automotive ERP Software UAE: How to Choose | TechAuditPros',
  description: 'How to choose automotive ERP software in the UAE: one job card in numbers, the repair rules and fines, a used-car VAT calculator, and a 30-minute demo test.',
  h1: 'Automotive ERP software: how to choose for a UAE workshop or dealer',
  lede: 'A customer hands you the keys and a hope. Good software makes sure neither is forgotten. This guide shows what one job card should tell you, what UAE law asks before and after a repair, how VAT works on a used car, and how to test a system in thirty minutes.',
  datePublished: '2026-12-15',
  region: 'United Arab Emirates',
  hreflang: 'en-ae',
  locale: 'en_AE',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'How to choose automotive ERP software in the UAE, with a workshop owner and a technician smiling over a tablet.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is automotive ERP software?', 'What must a UAE repair invoice show?', 'How is VAT worked out on a used car?', 'Garage app or ERP?'],
  llms: 'Buyer\'s guide to automotive ERP software for UAE workshops, parts traders and used-car dealers: four kinds of system compared, one job card worked through with cost and profit, the repair rules and fines in Cabinet Decision 66 of 2023 (consent before repair, parts marked new, used or renovated, 15-day minimum guarantee), a used-car VAT margin scheme calculator from the FTA guide VATGPM1 of January 2026, a 30-minute demo test, a way to compare costs over three years, and three sample screens for a made-up Dubai workshop',

  hubPic: { src: IMG + 'aeu-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'aeu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a classic-car restorer and a technician laughing over a tablet on the bare metal bonnet of a convertible.',
    caption: 'An AI-made picture of the idea behind this guide: hands on the car, and nothing forgotten. The sample screens and a short film are further down.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Automotive ERP software runs a car business on one record: the job card, the parts store, the cars for sale and the accounts. A workshop with two bays and no parts counter is usually fine with a garage app. Choose an ERP when parts, labour, branches or used-car sales have to agree with the money. In the UAE, test three things before you buy: written customer approval before a repair, an invoice that marks each part as new, used or renovated, and VAT on the margin for used cars.</p>`,

  sections: [
    {
      id: 'what-it-is', toc: 'What it is', h2: 'What is automotive ERP software?',
      html: `
<p>It is one system in which a part leaving the shelf, an hour worked on a car and a line on an invoice are the same event, seen from three sides. Four kinds of software are sold to car businesses, and the names overlap. This is the difference in plain words.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Kind</th><th scope="col">What it does well</th><th scope="col">Where it stops</th><th scope="col">Who should start here</th></tr></thead>
<tbody>
<tr><th scope="row">Garage app</th><td>Bookings, job cards, reminders</td><td>Stock value, branches, accounts</td><td>One workshop, few parts held</td></tr>
<tr><th scope="row">Dealer management system</th><td>New car sales, warranty claims to the maker</td><td>Often tied to one maker's way of working</td><td>Franchised dealers, when the brand requires it</td></tr>
<tr><th scope="row">General ERP</th><td>Accounts, buying, stock, staff</td><td>Knows nothing of a chassis number until someone adds it</td><td>Groups that already run one</td></tr>
<tr><th scope="row"><strong>Automotive ERP</strong></th><td>All of the workshop, parts and car sales, joined to the accounts</td><td>Takes weeks or months to set up properly</td><td>Independent workshops, parts traders and dealers with more than one activity</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>So the first question is not "which brand?" It is "how many of my activities have to agree with each other?" If the answer is one, stay simple and spend the money on good tools.</p>`,
    },
    {
      id: 'one-job', toc: 'One job, in numbers', h2: 'What should one job card tell you?',
      html: `
<p>Take a real-sized job. A 1964 convertible comes in for brakes, a carburettor and some chrome. The customer pays 7,455 dirhams, VAT included. Did the workshop do well?</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Line</th><th scope="col">Billed</th><th scope="col">What it cost you</th><th scope="col" class="us">What is left</th></tr></thead>
<tbody>
<tr><th scope="row">Parts</th><td>4,200</td><td>2,940</td><td class="us">1,260</td></tr>
<tr><th scope="row">Labour</th><td>2,400 (8 hours at 300)</td><td>570 (9.5 hours at 60)</td><td class="us">1,830</td></tr>
<tr><th scope="row">Chrome</th><td>500 (sent out)</td><td>350</td><td class="us">150</td></tr>
<tr><th scope="row"><strong>Before VAT</strong></th><td><strong>7,100</strong></td><td><strong>3,860</strong></td><td class="us"><strong>3,240, about 46%</strong></td></tr>
</tbody>
</table>
</div>
<p>All amounts are in dirhams and invented for the example. Rent, tools and the front desk still have to be paid out of the 3,240.</p>
<p>Now look at the labour line. Eight hours were billed and nine and a half were worked. On one job that is nothing. On every job it is nearly a day a week, for each technician, that nobody pays for, and it never shows in an accounting report, because the invoice looks perfectly healthy. <strong>A system that records hours worked beside hours billed is worth more than any dashboard.</strong></p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a workshop that keeps its promises',
      html: `
<p>Here is that same job in a system. Demo Saffron Motor Atelier is a business we made up for this guide. It does not exist, the numbers are invented, and every screen is marked SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}aeu-desk.webp" alt="Sample workshop board for a made-up Dubai workshop: five cars with the work, the promised day and the progress of each, and below them a call to make, a low part, a repair guarantee and old parts kept for a customer." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}aeu-tab.webp" alt="Sample invoice for job 318 marking two parts as new and one as renovated, with a total of 7,455 dirhams, and a private panel showing 3,240 dirhams left for the business." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}aeu-phone.webp" alt="Sample phone screen asking the customer to approve a repair: photos on arrival, the suggested work, cost with VAT, ready date and a six-month guarantee, with a button that says Yes, please start." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: every car with its promised day. Middle: the invoice, and what the job earned. Right: what the customer agrees to before anyone lifts a spanner.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}aeu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/automotive-erp-software-uae.mp4" type="video/mp4" />
  </video>
  <figcaption>A 42-second story in AI-made pictures and music: Karim is losing track of his jobs, until Maya brings him her grandfather's old car. Three sample screens follow. It is best with the sound on.</figcaption>
</figure>
<p>The board is sorted by promise, not by job number. That one choice changes how a team talks in the morning. If you would like to try a working system, our <a href="/demo/tyre-erp/">tyre business demo</a> is open to everyone, with sample data.</p>`,
    },
    {
      id: 'repair-rules', toc: 'UAE repair rules', h2: 'What does UAE law ask of a repair workshop?',
      html: `
<p>More than most owners think. The rules are in <a href="https://www.moet.gov.ae/documents/20121/0/CabinetDecision_66_2023_pdf.pdf/01f05bd9-a15b-b353-b297-f834152e1c3a?t=1715053584650" rel="noopener">Cabinet Decision 66 of 2023</a>, the regulation behind the consumer protection law. Article 26 covers repairs, and it reads almost like a specification for a job card.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">When</th><th scope="col">What the rule says</th><th scope="col" class="us">What your system should do</th><th scope="col">Listed fine</th></tr></thead>
<tbody>
<tr><th scope="row">On arrival</th><td>Record the car's condition and the customer's remarks</td><td class="us">Photos and notes on the job card at check-in</td><td>Part of the next duty</td></tr>
<tr><th scope="row">Before work</th><td>Tell the customer in a documented way, and get consent to the cost, the repair period and the warranty period</td><td class="us">An approval the customer taps, with the time saved. No approval, no parts issued</td><td>200,000 dirhams</td></tr>
<tr><th scope="row">After work</th><td>Give an invoice with the replaced parts, their prices, and whether each is new, used or renovated</td><td class="us">A condition field on every part, filled in when it leaves the shelf</td><td>100,000 dirhams</td></tr>
<tr><th scope="row">After pick-up</th><td>Guarantee the repair and the parts for at least 15 days, longer where the work needs it</td><td class="us">A guarantee end date on every job, easy to find by chassis number</td><td>Ask your adviser</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The decision says a penalty is doubled if the violation is repeated, and it also allows a warning, or a closure of up to 90 days. Article 18 adds one more duty for periodic servicing of goods under warranty: keep the replaced parts and hand them over before the customer pays, unless they tell you to destroy them.</p>
<p>A message on WhatsApp can carry the approval. What matters is that it is kept with the job, not on one adviser's phone. We read the English text on the ministry's website on 15 December 2026. Please check the current Arabic text with a legal adviser before you rely on it.</p>`,
    },
    {
      id: 'used-cars', toc: 'VAT on used cars', h2: 'How is VAT worked out on a used car in the UAE?',
      html: `
<p>If you sell used cars, ask about this first. Under the profit margin scheme you can pay VAT on your margin instead of the full price. The <a href="https://tax.gov.ae/Datafolder/Files/Pdf/2026/Guide/Profit%20Margin-Scheme-EN-02-01-2026-re.pdf" rel="noopener">Federal Tax Authority's guide of January 2026</a> gives the sum: selling price, minus purchase price and the costs of buying, divided by 21. Try it with your own car.</p>
${MARGIN}
<p>The scheme is a choice, made car by car, and needs no approval in advance. It comes with conditions that your system has to handle for you:</p>
<ul class="rwx-checks">
<li><strong>The car must qualify</strong><span>It was subject to VAT before, and you bought it from someone not registered for VAT, or from a seller who used the scheme too. Keep the proof.</span></li>
<li><strong>The invoice is different</strong><span>It must say that VAT was charged on the profit margin, and it must not show the VAT amount. Show the amount, and you lose the scheme for that car.</span></li>
<li><strong>A stock book is required</strong><span>Each car bought and sold under the scheme, with its purchase invoice. If the seller is a private person, you write that invoice and they sign it.</span></li>
<li><strong>Losses stay where they are</strong><span>A car sold at a loss has no VAT under the scheme, and the loss cannot reduce the VAT on another car.</span></li>
</ul>
<p>That last line is why a monthly total is not good enough. The sum has to be done for each car, and that is work for a system rather than a tired person at the end of a quarter.</p>`,
    },
    {
      id: 'by-business', toc: 'What you need first', h2: 'Which parts of an automotive ERP do you need first?',
      html: `
<p>Not everything. The right first step depends on where your day goes wrong.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Your business</th><th scope="col" class="us">Start with</th><th scope="col">Leave for later</th><th scope="col">The number to watch</th></tr></thead>
<tbody>
<tr><th scope="row">Service workshop</th><td class="us">Job cards, approvals, hours worked</td><td>Online booking</td><td>Cars ready on the promised day</td></tr>
<tr><th scope="row">Body and paint shop</th><td class="us">Estimates with photos, insurance approvals, stages</td><td>Parts forecasting</td><td>Days a car waits between stages</td></tr>
<tr><th scope="row">Parts and tyre trader</th><td class="us">Stock by branch, replaced part numbers, counter sales</td><td>Job cards</td><td>Stock not sold for six months</td></tr>
<tr><th scope="row">Used car dealer</th><td class="us">One record per car with every cost, the VAT margin sum</td><td>Workshop planning</td><td>Days from buying to selling</td></tr>
<tr><th scope="row">Restorer or custom builder</th><td class="us">Long jobs in stages, deposits, photos for the owner</td><td>Barcode counters</td><td>Hours worked against hours quoted</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Pick the row that is yours, and say no to the rest for the first three months. A small system used by everyone beats a large one used by the office.</p>`,
    },
    {
      id: 'demo-test', toc: 'The 30-minute test', h2: 'How do you test a system in thirty minutes?',
      html: `
<p>Do not watch the prepared demo. Bring one finished job from last week, with its papers, and ask the supplier to run it in front of you.</p>
<ol class="rwx-steps">
<li><strong>Check the car in, on a phone.</strong> Four photos, mileage, the customer's words. It should take about two minutes.</li>
<li><strong>Send the estimate and approve it.</strong> Then try to issue a part on a job without approval. The system should stop you.</li>
<li><strong>Issue a part that has a replaced number.</strong> Type the old number and see whether the new one appears.</li>
<li><strong>Take the last one from another branch.</strong> Both counts should change at once.</li>
<li><strong>Clock two technicians on the same car.</strong> Ask to see hours worked beside hours billed.</li>
<li><strong>Print the invoice.</strong> New, used or renovated on each part, the guarantee, and Arabic.</li>
<li><strong>Sell one used car under the margin scheme.</strong> Check that the VAT amount is not on the invoice.</li>
<li><strong>Ask for the profit on that job.</strong> If the answer is "we can build you a report", write that down.</li>
</ol>
<p>Count the steps that needed an explanation instead of a click. One or two is normal. Four or more means you are buying a plan, not a product, and the price and the dates should say so. If you are comparing sellers as well as systems, our guide on <a href="/blog/how-to-choose-erp-software.html">how to choose ERP software</a> has the questions to ask about the company.</p>`,
    },
    {
      id: 'cost', toc: 'What it costs', h2: 'What does automotive ERP software cost in the UAE?',
      html: `
<p>Few suppliers publish a figure, because the same product costs very different amounts in a four-bay workshop and a three-branch dealer. So compare totals over three years, using the same five lines for everyone.</p>
<ol class="rwx-checks">
<li><strong>The right to use it</strong><span>Per user, per branch, or owned outright. Count technicians as users if they clock in on it.</span></li>
<li><strong>Setting it up</strong><span>Design, changes and training. Ask for a fixed sum with a written list.</span></li>
<li><strong>Cleaning your data</strong><span>Ten thousand part numbers with duplicates is real work. Someone will do it, and it may be you.</span></li>
<li><strong>Links</strong><span>The accredited e-invoicing provider, your accounts, the bank, WhatsApp messages.</span></li>
<li><strong>Looking after it</strong><span>Support, hosting and updates from the second year.</span></li>
</ol>
<p>The first line grows quietly. Suppose a product charges 150 dirhams a user each month. That is an invented figure, only to show the sum. Twelve users for 36 months is 64,800 dirhams. Give eight technicians a login as well, and it is 108,000. Work out that line for the team you expect to have, not the team you have today.</p>
<p>E-invoicing has its own dates in 2027, and they apply to car businesses that sell to companies. Our guide to <a href="/blog/erp-and-accounting-software-uae/">ERP and accounting software in the UAE</a> has a small checker that shows yours.</p>`,
    },
    {
      id: 'start', toc: 'Start with one bay', h2: 'How do you start without stopping the workshop?',
      html: `
<p>Begin with one bay and one good technician.</p>
<ul class="rwx-checks">
<li><strong>Week one: new jobs only</strong><span>Open every new job for that bay in the system. Leave the cars already in progress on paper.</span></li>
<li><strong>Week two: approvals</strong><span>Every estimate goes out from the system. Your advisers will feel the calls drop first.</span></li>
<li><strong>Week three: the parts you use most</strong><span>Count and enter the two hundred fastest parts. The slow shelves can wait.</span></li>
<li><strong>Week four: the rest of the bays</strong><span>Let the first technician teach the others. They will listen to a colleague before they listen to us.</span></li>
</ul>
<p>Two warning signs are worth acting on early. If people write on paper first and type later, the screen is too slow, so shorten it. If the parts count is wrong in the second week, stop and find out why before adding a branch.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'Where TechAuditPros fits in',
      html: `
<p>We are a software development company, web design company and digital marketing agency in Kochi, Kerala, India, and we work with UAE businesses online. There is no office of ours in the Emirates, and we say so at the start. Our TAP ERP already runs stock, sales and accounts for a tyre distributor, which is the closest cousin a workshop has.</p>
<p>We begin by following one car through your business, from the gate to the paid invoice. After that you get a plan and a price in writing. If a garage app is enough for you, that will be the advice. What we build for dealers, workshops and parts traders is described on our page about <a href="/ae/erp/automotive/">automotive ERP for the UAE</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'People trust you with the car they love. Never let a promise slip.', text: 'Tell us how a car moves through your workshop today, from the gate to the invoice. We will reply by email or WhatsApp with where things get lost, and what we would fix first.' },

  faq: [
    { q: 'What is automotive ERP software?', a: 'It is one system for a car business that joins job cards, parts stock, car sales and accounts. A part used on a job leaves the stock, appears on the invoice and reaches the ledger in one step, so the workshop, the parts counter and the accountant see the same numbers.' },
    { q: 'What is the difference between a dealer management system and an automotive ERP?', a: 'A dealer management system is built around selling new cars and claiming warranty work from one maker. An automotive ERP is built around the whole business, including independent workshops, parts trading, used cars and the accounts. Franchised dealers often have to use the system their brand names.' },
    { q: 'Does a small garage in the UAE need an ERP?', a: 'Usually not. With one workshop, a few bays and little stock, a garage app and accounting software are enough. Look again when you hold a lot of parts, open a second branch, sell used cars, or cannot say what a job earned.' },
    { q: 'What must a repair invoice show in the UAE?', a: 'Under Article 26 of Cabinet Decision 66 of 2023, it must show the parts that were replaced, their price, and whether each one is new, used or renovated. The listed fine for not issuing that invoice is 100,000 dirhams.' },
    { q: 'Does a customer have to approve a repair before it starts?', a: 'Yes. The same article says the workshop must advise the customer in a documented way and get consent to the cost, the repair period and the warranty period before repairing. The listed fine is 200,000 dirhams, and penalties are doubled for a repeat.' },
    { q: 'How long must a repair be guaranteed in the UAE?', a: 'At least 15 days from the day the car is handed back, for the repair and the replaced parts. It is longer if the nature of the parts or the work requires it. Problems caused by the customer are not covered.' },
    { q: 'How do I calculate VAT on a used car under the margin scheme?', a: 'Take the selling price, subtract what you paid and the costs of buying the car, and divide the result by 21. A car bought for 90,000 with 3,000 of transport and sold for 114,000 has a margin of 21,000, so the VAT is 1,000 dirhams. The car has to meet the conditions of the scheme.' },
    { q: 'Is Demo Saffron Motor Atelier a real workshop?', a: 'No. We made it up for this guide and built the screens ourselves. Each screen is marked SAMPLE, and the cars, prices and hours are invented.' },
  ],

  video: {
    name: 'Nothing forgotten: a short story for people who care for cars',
    description: 'In 42 seconds, told in AI-made pictures and music: Karim restores classic cars in Dubai and is losing track of his jobs. Maya and Leo bring him her grandfather\'s old green convertible, and this time every part is in its place, the car is ready, and they drive it through the dunes. On-screen words: "Some days, a promise gets lost. Then someone trusts you with a treasure. This time, nothing is forgotten. Run smarter." Three sample screens of the work follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/automotive-erp-software-uae.mp4',
    poster: IMG + 'aeu-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-15T20:00:00+05:30',
  },

  related: [
    { tag: 'UAE', url: '/ae/erp/automotive/', title: 'Automotive ERP for UAE dealers, workshops and parts traders' },
    { tag: 'Guide', url: '/blog/erp-and-accounting-software-uae/' },
    { tag: 'Guide', url: '/blog/erp-implementation-uae/' },
    { tag: 'Guide', url: '/blog/erp-software-uae/' },
    { tag: 'Guide', url: '/blog/erp-software-companies-in-dubai/' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Open the tyre business ERP demo' },
    { tag: 'Guide', url: '/blog/how-to-choose-erp-software.html' },
    { tag: 'UAE', url: '/ae/erp/', title: 'ERP for UAE businesses' },
    { tag: 'Service', url: '/erp-software/', title: 'ERP software by TechAuditPros' },
  ],

  sources: [
    { label: 'UAE Ministry of Economy and Tourism: Cabinet Decision No. 66 of 2023, executive regulation of the consumer protection law (Articles 16, 18 and 26, and the fines in the addendum)', url: 'https://www.moet.gov.ae/documents/20121/0/CabinetDecision_66_2023_pdf.pdf/01f05bd9-a15b-b353-b297-f834152e1c3a?t=1715053584650' },
    { label: 'UAE Federal Tax Authority: VAT guide on the profit margin scheme, VATGPM1, January 2026', url: 'https://tax.gov.ae/Datafolder/Files/Pdf/2026/Guide/Profit%20Margin-Scheme-EN-02-01-2026-re.pdf' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is AI-made and labelled, and the film is built from AI-made pictures with the music "Emotional Inspiring" by AtlasAudio, used under licence. Demo Saffron Motor Atelier is made up, and its screens are samples we built. The repair and VAT rules were read in the two official documents listed above on 15 December 2026. This is general information, not legal or tax advice.',
};
