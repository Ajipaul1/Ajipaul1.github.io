'use strict';
// Target: "ecommerce website development" (2,400 a month, difficulty 34) and "ecommerce web design company" (1,300, difficulty 28) in the UK,
// numbers of 8 Dec 2026 from the owner's keyword research. UK website set, page 3 of 4. Plan shown 16 Dec 2026.
// Angle: work backwards from the pay button: what UK law wants on screen before the order, and what makes a buyer stop.
// Not repeated here: what a build contains, platforms and where the money goes (older article /blog/ecommerce-website-development-uk.html, linked).
// Every rule below was read at gov.uk on 16 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/ecommerce-website-development-company-uk/';

const R = [
  ['law', 'The price on the product page already includes VAT and every charge nobody can avoid.', 'Move VAT and unavoidable fees into the first price people see.'],
  ['law', 'Delivery choices and their cost are visible before the last step.', 'Show delivery choices and cost before the last step.'],
  ['law', 'The last button clearly says that the buyer will pay, such as "Pay now".', 'Rename the last button so that it says the buyer pays.'],
  ['law', 'Extras start empty. The buyer ticks them, we never tick them for anybody.', 'Untick every optional extra.'],
  ['law', 'A buyer can see and correct mistakes before paying.', 'Add a summary where the order can be corrected.'],
  ['law', 'Our email address, and our VAT number if we have one, are easy to find.', 'Put your email address, and your VAT number if you have one, where buyers can see them.'],
  ['law', 'We say before the order that people may cancel, and how.', 'Explain the right to cancel before the order, in two sentences.'],
  ['sale', 'You can buy without opening an account.', 'Let people buy as a guest.'],
  ['sale', 'On a phone, the right keyboard opens for numbers and email.', 'Set the correct keyboard for each field on phones.'],
  ['sale', 'After an error, everything already typed is still there.', 'Keep what the buyer typed when something goes wrong.'],
];
const TOOL = `
<style>
.ck{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.ck-h{ padding:20px 22px; background:var(--paper-alt); } .ck-l{ list-style:none; margin:0; padding:0; }
.ck-l li{ display:grid; grid-template-columns:1fr; gap:10px; padding:14px 22px; border-top:1px solid var(--line); margin:0; line-height:1.4; }
@media (min-width:720px){ .ck-l li{ grid-template-columns:1fr 190px; align-items:center; gap:22px; } }
.ck-b{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.ck-b button{ min-height:46px; font:inherit; font-weight:600; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.ck-b button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .ck-b button:last-child[aria-pressed=true]{ background:#A8330C; border-color:#A8330C; }
.ck-b button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.ck-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .ck-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; } .ck-r p{ margin:10px 0 0; } .ck-r ul{ margin:6px 0 0; padding-left:1.15em; } .ck-r li{ margin:4px 0; color:#fff; }
.ck-bar{ height:10px; border-radius:5px; background:#2b506e; margin-top:14px; overflow:hidden; } .ck-bar i{ display:block; height:100%; width:0; background:#F6C945; transition:width .3s; }
</style>
<div class="ck" id="ck">
  <div class="ck-h"><strong>Buy one thing in your own shop, on your phone.</strong> Answer as you go. It takes five minutes.</div>
  <ul class="ck-l">${R.map(([, t], i) => `<li><span id="ck-t${i}">${t}</span><span class="ck-b" role="group" aria-labelledby="ck-t${i}"><button type="button" data-i="${i}" data-v="1" aria-pressed="false">Yes</button><button type="button" data-i="${i}" data-v="0" aria-pressed="false">No</button></span></li>`).join('')}</ul>
  <div class="ck-r" id="ck-r" aria-live="polite"><b class="t">Ten answers, one to-do list.</b><p>Start with the first line.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('ck'), out = document.getElementById('ck-r'), R = ${JSON.stringify(R.map((x) => [x[0], x[2]]))}, a = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return; a[b.dataset.i] = +b.dataset.v;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var k = Object.keys(a), law = [], sale = []; k.forEach(function (i) { if (!a[i]) (R[i][0] === 'law' ? law : sale).push(R[i][1]); });
    var li = function (x) { return '<ul>' + x.map(function (y) { return '<li>' + y + '</li>'; }).join('') + '</ul>'; }, h;
    if (k.length < 10 && !law.length && !sale.length) h = '<b class="t">Good so far.</b><p>' + (10 - k.length) + ' to go.</p>';
    else if (!law.length && !sale.length) h = '<b class="t">A shop people can trust.</b><p>Nothing to fix on this list. Now ask a stranger to buy something while you watch.</p>';
    else h = '<b class="t">' + (law.length ? 'Fix ' + (law.length === 1 ? 'this' : 'these ' + law.length) + ' first.' : 'The rules are fine. The sale is not.') + '</b>' + (law.length ? '<p>UK rules ask for it:</p>' + li(law) : '') + (sale.length ? '<p>This costs you orders:</p>' + li(sale) : '');
    out.innerHTML = h + '<div class="ck-bar"><i style="width:' + k.length * 10 + '%"></i></div>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/ecommerce-website-development-company-uk/',
  title: 'Ecommerce Website Development UK: Pay Button First',
  description: 'Ecommerce website development in the UK, planned back from the pay button: the rules, a ten-point checkout check and a sample shop.',
  h1: 'Ecommerce website development in the UK: start at the pay button',
  lede: 'Most online shops are planned from the front: logo, banner, categories. The money changes hands at the other end. So this guide walks backwards, from the moment somebody pays to the moment they first hear of you, with the UK rules placed exactly where they apply.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Ecommerce website development in the UK: a watchmaker and his granddaughter run up a golden hill above Edinburgh with two customers.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What must a UK checkout show?', 'What is drip pricing?', 'How long can customers cancel an online order?', 'How do we sell a limited edition online?'],
  llms: 'Ecommerce website development in the UK planned backwards from the pay button: what must be on screen before an order under UK rules, total price up front and the ban on drip pricing (CMA guidance CMA209, fines up to 10 percent of turnover or 300,000 pounds, whichever is greater), the 14-day right to cancel and refund timing, a ten-point checkout checker, how to plan a limited edition launch, five questions for an ecommerce web design company, and three sample screens for a made-up Edinburgh watchmaker',

  hubPic: { src: IMG + 'ecu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'ecu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman in a yellow raincoat running along a golden ridge above Edinburgh at sunrise with two dogs, the castle in mist behind.',
    caption: 'An AI-made picture. Isla has an idea on the hill above Edinburgh: sell fifty watches to the whole world, from one small workshop.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Ecommerce website development in the UK should start with the checkout. Before anybody orders, UK rules want the total price with unavoidable charges, the delivery cost, a button that clearly says the buyer pays, a chance to correct mistakes, and your contact details. Optional extras need the buyer's own consent. Online customers can usually cancel within 14 days of receiving the item. Build that part first, test it on a phone, then design the rest of the shop around it.</p>`,

  sections: [
    {
      id: 'backwards', toc: 'Plan it backwards', h2: 'Why plan an online shop backwards?',
      html: `
<p>In October 2026, 29.2 percent of retail sales in Great Britain were made online, according to the Office for National Statistics. Your customers know how to buy. They have done it this week. They will not learn a new way for your sake.</p>
<p>So walk the road from its end, and write one line for each stop:</p>
<ol class="rwx-steps">
<li><strong>The parcel arrives.</strong> What does the buyer feel, and what do they need in their hand if it is wrong?</li>
<li><strong>The confirmation.</strong> One email that a tired person understands: what, when, how to change it.</li>
<li><strong>The payment.</strong> One page, no surprise.</li>
<li><strong>The basket.</strong> The full sum, before anybody asks for an address.</li>
<li><strong>The product page.</strong> Every question that would otherwise become an email.</li>
<li><strong>The first click.</strong> The sentence in Google, or in an AI answer, that brought them.</li>
</ol>
<p>When the six lines are written, the rest of the project is mostly drawing. The parts of a build, the choice of platform and where the money goes are in our older guide to <a href="/blog/ecommerce-website-development-uk.html">what an ecommerce build contains</a>.</p>`,
    },
    {
      id: 'checkout-check', toc: 'Check your checkout', h2: 'Is your checkout ready? Ten things to test on your phone',
      html: `
${TOOL}
<p>The first seven lines follow the government's rules for selling online. The last three are manners. Your answers stay in your browser.</p>`,
    },
    {
      id: 'price', toc: 'Show the full price', h2: 'What price must a UK online shop show first?',
      html: `
<p>The total one. The Competition and Markets Authority says it clearly: traders must give their total prices up front, and it is illegal to hide charges that the buyer has to pay until later in the purchase. The usual name is drip pricing. A fine can reach 10 percent of turnover or 300,000 pounds, whichever is greater.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">The charge</th><th scope="col">Can the buyer say no?</th><th scope="col" class="us">Where it belongs</th></tr></thead>
<tbody>
<tr><th scope="row">VAT for a private customer</th><td>No</td><td class="us">Inside the first price</td></tr>
<tr><th scope="row">A packing or handling fee on every order</th><td>No</td><td class="us">Inside the first price. Better still, delete it</td></tr>
<tr><th scope="row">Gift wrapping</th><td>Yes</td><td class="us">An empty box to tick in the basket</td></tr>
<tr><th scope="row">Delivery that depends on the address</th><td>Not really</td><td class="us">Beside the price: what it costs, or how to work it out</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>It is good business as well. A buyer who meets the real sum on the first page has already said yes to it by the last one.</p>`,
    },
    {
      id: 'returns', toc: 'Cancel and return', h2: 'What are the rules when an online customer changes their mind?',
      html: `
<p>Somebody who buys online has not held the thing. That is why the law gives them time:</p>
<ul class="rwx-checks">
<li><strong>14 days to tell you</strong><span>Counted from the day they receive the item. They do not have to say why.</span></li>
<li><strong>14 more days to send it back</strong><span>After they have told you.</span></li>
<li><strong>14 days to refund</strong><span>From the day you have the item again, including the cost of standard delivery if they paid it.</span></li>
<li><strong>They may look at it properly</strong><span>As they would in a shop. Trying on is fine. If it was used or damaged, you may take something off the refund.</span></li>
<li><strong>Some things are different</strong><span>Made to order, perishable, or sealed for hygiene and then opened. Say so on the product page, before the order.</span></li>
</ul>
<p>In the software, this is one button: "I have changed my mind". It should create the label, tell the warehouse and remind accounts. Shops that hide it get the same returns, with angrier letters.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: fifty watches and one fair queue',
      html: `
<p>Demo Corrie Watches is a workshop in Edinburgh that we made up. Alasdair makes fifty watches a year, by hand. He used to sell them across the counter, to whoever walked past in the rain. A limited edition is the hardest test for an online shop, because everybody arrives in the same minute, and number fifty-one must be told kindly. Every screen says SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}ecu-desk.webp" alt="Sample shop of a made-up Edinburgh watchmaker: a blue dial with fifty numbered marks, the sold ones dark, number seven chosen in yellow, with the full price, VAT and delivery included." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}ecu-tab.webp" alt="Sample workshop screen on a tablet: five watches on the bench today, each with its next step, one coming back because the buyer changed their mind." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}ecu-phone.webp" alt="Sample checkout on a phone: number seven is held for nine minutes, the total is clear, the extras are empty boxes and the last button says pay now." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The dial is the stock list: fifty marks, fifty watches, and you pick your number. On the phone, count the surprises. There are none.</figcaption>
</figure>
<p>The trick is in the stock. When a buyer opens the checkout, that one watch is set aside for ten minutes, for them alone. No two people can pay for number seven. Nobody types a card number and then reads "sorry". This is ordinary software, but it has to be asked for.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}ecu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/ecommerce-website-development-company-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checkout rules for UK online shops in 15 seconds: the total price first, no surprise at the pay button, 14 days to cancel, and a refund within 14 days. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'five-questions', toc: 'Five questions', h2: 'What should you ask an ecommerce web design company?',
      html: `
<ol class="rwx-checks">
<li><strong>"May we buy something in a shop you built?"</strong><span>Then send it back. You will learn more from the refund than from the presentation.</span></li>
<li><strong>"What happens when two people want the last one?"</strong><span>Listen for how stock is held, and for how long.</span></li>
<li><strong>"What do we do on our busiest day?"</strong><span>They should name a number of visitors they have tested, and who is awake.</span></li>
<li><strong>"Which screens does our warehouse see?"</strong><span>If the answer is an email, somebody will be copying addresses by hand.</span></li>
<li><strong>"How do we change a price at ten in the evening?"</strong><span>Ask to do it yourself, in the meeting.</span></li>
</ol>
<p>Ownership, contracts and the general UK rules for company websites are in our guide to <a href="/blog/web-design-company-uk/">choosing a web design company in the UK</a>. If you are not sure that you need a new shop at all, start with <a href="/blog/web-design-services-uk/">which service you need first</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we build shops', h2: 'Ecommerce development with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We build the shop and the part behind it: stock, orders, returns and invoices that your team works with every day. If you want to see how we think about that second half, open the <a href="/demo/">live demos</a> and click around. Nothing to install.</p>
<p>We begin with the checkout, on a phone, with real products and test payments. You buy from yourself until it feels easy. Only then do we draw the homepage. Bring your accountant for the VAT questions and, for a large range, a solicitor for the terms. Then everybody does what they are good at.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Show us your checkout.', text: 'Send the address of your shop, or a photo of what you want to sell. We reply by email or WhatsApp with the first three things we would change.' },

  faq: [
    { q: 'What does ecommerce website development include?', a: 'The shop people see, and the work behind it: product pages, basket, checkout, payments, delivery choices, returns, stock, order screens for your team, and the emails in between. Search work and care after launch are often separate, so ask.' },
    { q: 'What must a UK online shop show before an order?', a: 'Among other things: a description of the product, the total price or how it is worked out, the delivery options and cost, how to pay, the steps of the order, a way to correct mistakes, your email address, and your VAT number if you are registered. The button must make clear that the buyer pays.' },
    { q: 'What is drip pricing, and is it legal in the UK?', a: 'Drip pricing means showing a low price first and adding charges that the buyer cannot avoid later. The Competition and Markets Authority says it is illegal. The total price has to be up front.' },
    { q: 'How long can a customer cancel an online order in the UK?', a: 'Usually 14 days from receiving the item, without giving a reason. Then they have another 14 days to send it back, and you must refund within 14 days of getting it. Some goods, such as personalised or perishable items, are exceptions.' },
    { q: 'Can an online shop tick extras for the customer?', a: 'No. The buyer must agree to optional extras, for example by ticking a box. Start with every extra empty.' },
    { q: 'How do you sell a limited edition online without overselling?', a: 'Set the item aside for a few minutes when the buyer opens the checkout, show how many are left honestly, and let people join a waiting list when it is sold out. Test it with many buyers at once before the launch.' },
    { q: 'Is Demo Corrie Watches a real company?', a: 'No. We invented the workshop, the watches and the people for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four checkout rules for UK online shops, in 15 seconds',
    description: 'A 15-second film for UK online shops with four checkout rules on screen: show the total price first, no surprise charges at the pay button, 14 days to cancel, and a refund within 14 days of the item coming back.',
    src: '/assets/videos/blog/ecommerce-website-development-company-uk.mp4',
    poster: IMG + 'ecu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T12:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/ecommerce-website-development-uk.html' },
    { tag: 'Guide', url: '/blog/web-design-company-uk/' },
    { tag: 'Guide', url: '/blog/web-design-services-uk/' },
    { tag: 'Guide', url: '/blog/ecommerce-website-development-canada/' },
    { tag: 'Service', url: '/uk/website-development/', title: 'Website development for UK businesses' },
    { tag: 'Live demo', url: '/demo/', title: 'Open our live demos' },
  ],

  sources: [
    { label: 'GOV.UK: Online selling, what to show before and after an order', url: 'https://www.gov.uk/online-and-distance-selling-for-businesses/online-selling' },
    { label: 'GOV.UK: Accepting returns and giving refunds', url: 'https://www.gov.uk/accepting-returns-and-giving-refunds' },
    { label: 'Competition and Markets Authority: prices, summary of CMA209 (January 2026)', url: 'https://www.gov.uk/government/publications/price-transparency-cma209/providing-clear-and-accurate-information-about-prices-summary' },
    { label: 'Office for National Statistics: Retail sales, October 2026', url: 'https://www.ons.gov.uk/businessindustryandtrade/retailindustry/bulletins/retailsales/october2026' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Corrie Watches is invented. This is general information, not legal advice for your case. Checked on 16 December 2026.',
};
