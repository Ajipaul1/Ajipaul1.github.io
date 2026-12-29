'use strict';
// Target: "ecommerce website development" in the United States (4,400 a month, difficulty 41), from the owner's keyword research.
// US web set. Angle: what a US online store must get right by rule and by build BEFORE launch: the federal shipping-time rule
// (16 CFR Part 435), state sales tax thresholds (Vermont as the worked example), card numbers left with the payment provider,
// and ADA accessibility. With a "ready to launch?" check. Not repeated here: local or remote designer (/blog/web-design-company-near-me-usa/),
// contracts and code ownership, agency scorecards, and the checkout-first plan of the UK ecommerce page.
// Every rule and number below was read on 23 Dec 2026 at ecfr.gov / govinfo.gov, tax.vermont.gov, ada.gov, sba.gov,
// developers.google.com and web.dev. ftc.gov refused automated reading, so the rule text was read in the Code of Federal Regulations.
const IMG = '/assets/images/blog/ecommerce-website-development-usa/';

const CHECKS = [
  ['Shipping promise', [
    ['Every product page states a shipping time we can keep', 'Put a shipping time on every product page. With no time stated, the federal rule expects shipment within 30 days.'],
    ['A delay email is written, with "wait" and "cancel" buttons', 'Write the delay email now: a new shipping date, and a choice to wait or to cancel for a refund.'],
    ['We can refund a canceled order within seven working days', 'Test a refund from the order screen. The rule expects most refunds within seven working days.'],
  ]],
  ['Prices and sales tax', [
    ['The cart shows tax and shipping before the pay button', 'Show tax and shipping in the cart, before the pay button, so the total is never a surprise.'],
    ['We know which states we must collect sales tax in', 'List the states you ship to and read each state tax agency\'s rule for sellers from outside the state.'],
    ['A report shows our sales and order count for each state', 'Ask for a report of sales and order counts by state. Thresholds count both.'],
  ]],
  ['Payments', [
    ['The payment provider takes the card number, not our server', 'Let the payment provider\'s secure fields take the card number. Your own server should never store it.'],
    ['A real order was paid, emailed and refunded as a test', 'Place one real order with a real card, read the emails, then refund it.'],
    ['Each person has their own admin login, with a second step', 'Give each person a named admin login with a second step, and remove the shared one.'],
  ]],
  ['Access and speed', [
    ['The whole checkout works with a keyboard alone', 'Buy something using only the Tab and Enter keys. Fix every place where you get stuck.'],
    ['Pictures have alt text and every form box has a label', 'Add short alt text to product pictures and a visible label to every box in the checkout.'],
    ['Product pages show their main content within 2.5 seconds', 'Shrink the big pictures until the main content of a product page shows within 2.5 seconds on a phone.'],
  ]],
];
const TOOL = `
<style>
.rl{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.rl-g{ padding:16px 20px; border-bottom:1px solid var(--line); } .rl-g b{ display:block; margin-bottom:10px; }
.rl-o{ display:grid; grid-template-columns:1fr; gap:8px; }
.rl-o button{ min-height:52px; padding:10px 14px 10px 46px; position:relative; text-align:left; font:inherit; font-weight:600; line-height:1.3; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.rl-o button::before{ content:""; position:absolute; left:14px; top:50%; width:20px; height:20px; margin-top:-11px; border:2px solid #63707f; border-radius:5px; background:#fff; }
.rl-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; }
.rl-o button[aria-pressed=true]::before{ content:"\\2713"; border-color:#F6C945; background:#F6C945; color:#0B2036; font-size:15px; line-height:20px; text-align:center; }
.rl-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.rl-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .rl-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.rl-r p{ margin:10px 0 0; } .rl-r ul{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:8px; }
.rl-r ul li{ margin:0; padding:11px 14px; border-radius:10px; background:#17466b; color:#fff; } .rl-r ul li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
</style>
<div class="rl" id="ecs-ready">
${CHECKS.map((g, i) => `  <div class="rl-g"><b id="ecs-g${i}">${g[0]}</b><div class="rl-o" role="group" aria-labelledby="ecs-g${i}">${g[1].map((c, j) => `<button type="button" data-i="${i}-${j}" aria-pressed="false">${c[0]}</button>`).join('')}</div></div>`).join('\n')}
  <div class="rl-r" id="ecs-ready-out" aria-live="polite"><b class="t">0 of 12 ready.</b><p>Tap each line that is already true for your store. The list of what to fix appears here.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('ecs-ready'), out = document.getElementById('ecs-ready-out'), G = ${JSON.stringify(CHECKS.map((g) => [g[0], g[1].map((c) => c[1])]))};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return;
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    var done = 0, todo = [];
    [].forEach.call(box.querySelectorAll('button[data-i]'), function (x) {
      var k = x.dataset.i.split('-');
      if (x.getAttribute('aria-pressed') === 'true') done++; else todo.push('<li><span>' + G[k[0]][0] + '</span>' + G[k[0]][1][k[1]] + '</li>');
    });
    if (!todo.length) { out.innerHTML = '<b class="t">12 of 12. Ready to launch.</b><p>Place one last order from a phone, then open the doors. Check the list again after the first hundred orders.</p>'; return; }
    out.innerHTML = '<b class="t">' + done + ' of 12 ready.</b><p>' + (done >= 9 ? 'Nearly there. Finish these before launch day:' : 'Not yet. Work through these first:') + '</p><ul>' + todo.slice(0, 4).join('') + '</ul>' + (todo.length > 4 ? '<p>And ' + (todo.length - 4) + ' more after these. Tap a line when it is done.</p>' : '');
  });
})();
</script>`;

module.exports = {
  url: '/blog/ecommerce-website-development-usa/',
  title: 'Ecommerce Website Development: A US Launch Checklist',
  description: 'Ecommerce website development for US stores: shipping rule, sales tax, cards, ADA. Get a written plan with a price before you commit.',
  h1: 'Ecommerce website development in the USA: what to get right before launch',
  lede: 'Most guides to ecommerce website development talk about themes and features. This one starts on launch day. A US online store makes promises the moment it opens: when the box ships, what the total is, who holds the card number, and who can use the checkout. Here is what the rules say, and where each one lives in the build.',
  datePublished: '2026-12-24',
  region: 'United States',
  hreflang: 'en-us',
  locale: 'en_US',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Ecommerce website development in the USA: a store owner in a berry red jacket runs along the Burlington waterfront at golden hour with a cream parcel.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What must a US online store do before launch?', 'How fast must an online store ship an order?', 'When do I collect sales tax in another state?', 'Does the ADA cover an online store?'],
  llms: 'What a US online store must get right before launch, by rule and by build: the federal Mail, Internet, or Telephone Order Merchandise Rule (16 CFR Part 435: ship within the stated time or within 30 days, offer a new date or a refund when late, most refunds within seven working days, keep records), state sales tax with Vermont as the worked example (6 percent state rate; sellers from outside the state register at 100,000 dollars of sales or 200 transactions in twelve months), card numbers left with the payment provider, ADA web accessibility for businesses open to the public, Google product data and Core Web Vitals targets, a twelve-point "ready to launch?" check, questions to ask a development company, and three sample screens for a made-up candle shop in Burlington, Vermont',

  hubPic: { src: IMG + 'ecs-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'ecs-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a store owner in a berry red blazer running along a lakeside boardwalk at golden hour with a cream parcel tied in red ribbon, seen from a low camera, red maples and low mountains behind her.',
    caption: 'An AI-made picture. Running the parcel to the carrier is the last step. The promise about when it ships was made on the product page.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Ecommerce website development is the work of building an online store: product pages, cart, checkout, payments, tax, shipping and the emails after an order. In the United States, four things must be right before launch. Ship within the time you state, or within 30 days, and offer a refund when you cannot. Collect sales tax where a state requires it. Let the payment provider hold card numbers. Make the store usable by people with disabilities. Test all four with one real order.</p>`,

  sections: [
    {
      id: 'four-gates', toc: 'Rules and the build', h2: 'What must a US online store get right before launch?',
      html: `
<p>A store can look finished and still not be ready. The parts that cause trouble later are quiet ones: a shipping line nobody wrote, a tax setting left on its default, a checkout that only works with a mouse. The table puts each rule beside the place where a developer has to build it.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Before launch</th><th scope="col">What the rule or official guide says</th><th scope="col" class="us">Where it lives in the build</th></tr></thead>
<tbody>
<tr><th scope="row">Shipping time</th><td>Ship within the time you state, or within 30 days if you state none</td><td class="us">A shipping-time field on every product, shown on the page and in the cart</td></tr>
<tr><th scope="row">A late order</th><td>Offer a new date or a refund before the promised time runs out</td><td class="us">A delay email with two buttons, sent from the order screen</td></tr>
<tr><th scope="row">Refunds</th><td>Most refunds go out within seven working days</td><td class="us">A refund button that sends money back the way it came</td></tr>
<tr><th scope="row">Sales tax</th><td>Each state sets its own rate, and its own threshold for outside sellers</td><td class="us">Tax by destination state, plus a count of sales for each state</td></tr>
<tr><th scope="row">Card numbers</th><td>Cards need a bank merchant account or a payment processing company</td><td class="us">The provider's secure fields take the card; your server never stores it</td></tr>
<tr><th scope="row">Accessibility</th><td>The ADA covers businesses open to the public, online as well</td><td class="us">Contrast, alt text, labels, captions and keyboard use, all tested</td></tr>
<tr><th scope="row">Being found</th><td>Google can show price, stock, shipping and returns beside a result</td><td class="us">Product data inside every product page, and pages that load fast</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>All of it is easier to build in than to bolt on. If you are still choosing who will build the store, our <a href="/blog/web-design-company-near-me-usa/">guide to finding a web design company in the US</a> covers that choice.</p>`,
    },
    {
      id: 'launch-check', toc: 'Ready to launch?', h2: 'Is your store ready to launch? A twelve-point check',
      html: `
${TOOL}
<p>Twelve lines in four groups. Ten ticks means two jobs are left, and now you know which. Your answers stay in your browser.</p>`,
    },
    {
      id: 'shipping-rule', toc: 'The shipping rule', h2: 'How fast must an online store ship, and what if it cannot?',
      html: `
<p>The Federal Trade Commission has a rule for goods ordered by mail, phone or the internet. It sits in the Code of Federal Regulations as 16 CFR Part 435. In plain words:</p>
<ol class="rwx-steps">
<li><strong>Promise only what you can keep.</strong> When you advertise a product, you need a reasonable basis to expect that you can ship within the time you state. If you state no time, the rule gives you 30 days from a properly completed order.</li>
<li><strong>Shipping means the carrier has it.</strong> The clock stops when the box is handed to the carrier, not when a label is printed.</li>
<li><strong>If you will be late, speak first.</strong> Before the promised time runs out, you must offer the buyer a choice, in the rule's words "without prior demand": agree to a new shipping date, or cancel for a prompt refund.</li>
<li><strong>Silence has a meaning.</strong> If the new date is 30 days or less after the old one, your notice must say that a buyer who does not answer is treated as agreeing to wait. If the delay is longer, or you cannot give a date, the order is treated as canceled unless the buyer agrees or you ship within 30 days.</li>
<li><strong>Make it easy to answer.</strong> The buyer must be able to reply at your expense. A button in the email does that.</li>
<li><strong>Refund promptly.</strong> For most payments that means within seven working days. Where the store itself gave the credit, it means one billing cycle.</li>
</ol>
<p>One more line matters to builders. If the FTC brings a case, a seller with no records of how it ships on time is presumed to have had no reasonable basis for its promise. So the order log is not paperwork. It is your proof.</p>
<p>The rule does not cover every sale: seeds and growing plants, cash-on-delivery orders and magazine-style subscriptions after the first issue are left out. State law can add to it.</p>
<p>In the build this becomes three small things: a shipping-time field that prints on the product page, the cart and the order email; a "delayed" status that sends the notice with both choices; and a log that keeps the dates.</p>`,
    },
    {
      id: 'sales-tax', toc: 'Sales tax by state', h2: 'When does an online store have to collect sales tax?',
      html: `
<p>There is no single answer for the whole country, and that is the first thing to know. The Small Business Administration says tax laws vary by location, and tells owners to check with state and local governments. A store answers to its home state first, and then to other states once it sells enough there.</p>
<p>Vermont makes a clear example, because its tax department writes the numbers on one page:</p>
<ul class="rwx-checks">
<li><strong>At home</strong><span>Vermont sales tax is charged on retail sales of physical goods unless the law exempts them. The state rate is 6 percent.</span></li>
<li><strong>Sellers from outside</strong><span>A vendor from another state must register and collect Vermont tax after sales of at least 100,000 dollars, or 200 separate transactions, in any preceding twelve months.</span></li>
<li><strong>Two counters, not one</strong><span>Note the word "or". A shop that sells many small items can reach 200 orders long before it reaches the dollar figure.</span></li>
</ul>
<p>Other states write their own rules and numbers, so we print no fifty-state chart here. Read the tax agency page of each state where your sales are growing, or ask a certified public accountant, which the SBA also suggests.</p>
<p>What a developer can do is make the answer visible. Ask for two things: tax worked out by the state the parcel goes to, shown in the cart before the pay button; and a report of sales and order counts for each state over the last twelve months. Our page on <a href="/us/website-development/">website development for US businesses</a> shows how we plan that kind of build.</p>`,
    },
    {
      id: 'cards-access', toc: 'Cards and accessibility', h2: 'Who should hold card numbers, and who must be able to use the store?',
      html: `
<p><strong>Card numbers.</strong> The SBA's advice is simple: to take credit and debit cards you need a merchant account with a bank, or an account with a payment processing company. It also notes that taking cards brings a risk of fraud, and that an online payment service needs a cart which works out the total, the tax and the shipping.</p>
<p>The safest build follows from that. Let the payment provider's own secure fields take the card number, so that it never rests on your server, in your email or in a spreadsheet. Your store keeps the order; the provider keeps the card.</p>
<p><strong>Accessibility.</strong> The Department of Justice says the Americans with Disabilities Act applies to businesses that are open to the public, and that this includes what they offer on the web. There is no detailed federal rulebook for private stores. The technical rule published in 2024 is for state and local governments. Businesses have room to choose how they comply, but they do have to comply. Among the barriers the Department lists:</p>
<ul class="rwx-checks">
<li><strong>Poor color contrast</strong><span>Light gray text on a pale background cannot be read by many people.</span></li>
<li><strong>Pictures without alt text</strong><span>A short description tells a blind shopper what the product picture shows.</span></li>
<li><strong>Videos without captions</strong><span>A product film needs accurate captions.</span></li>
<li><strong>Forms without labels</strong><span>Every box in the checkout needs a label, clear instructions and a clear error message.</span></li>
<li><strong>Mouse-only pages</strong><span>The whole purchase must work from a keyboard.</span></li>
</ul>
<p>The same guidance points to the Web Content Accessibility Guidelines, known as WCAG, as a helpful standard. Ask your developer to build to it and to show you the keyboard test.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a candle shop in its launch week',
      html: `
<p>Demo Birchwick Candles is a shop in Burlington, Vermont, that we made up. Nora pours thirty-six kinds of soy candle and opens her store on Monday, March 1, 2027. The first screen is her board from the Friday before. The other two come from the first week. Every screen says SAMPLE, and the numbers on them are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}ecs-desk.webp" alt="Sample launch board for a made-up Burlington candle shop: twelve checks in four groups, eleven ready and one to fix, with the launch date of Monday, March 1, 2027." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}ecs-tab.webp" alt="Sample shipping log on a tablet: six orders with the date promised and the date handed to the carrier, one marked late with a new date, and sales counted by state." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}ecs-phone.webp" alt="Sample delay email on a phone: a candle order is late, the new shipping date is Tuesday, March 16, 2027, with one button to keep the order and one to cancel for a refund." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The board is the launch check from this page. The log shows the date promised beside the date shipped. The phone shows the delay email, with both choices.</figcaption>
</figure>
<p>Look at the phone. A wax delivery was late, so one order could not leave on time. The email went out before the promised day ended. It gives a new date, says what happens if the buyer does nothing, and puts "cancel and refund" one tap away.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}ecs-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/ecommerce-website-development-usa.mp4" type="video/mp4" />
  </video>
  <figcaption>Four launch rules for US online stores in 15 seconds: promise a shipping time you can keep, offer a choice when an order is late, watch each state's sales tax threshold, and make the store usable by everyone. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask an ecommerce website development company?',
      html: `
<p>Six questions, each with an answer you can check on a screen.</p>
<ol class="rwx-checks">
<li><strong>"Where do I type the shipping time, and where does it appear?"</strong><span>Product page, cart and order email. One field, three places.</span></li>
<li><strong>"Show me the delay email."</strong><span>It should exist before launch, with a new date and both choices.</span></li>
<li><strong>"How will I see my sales by state?"</strong><span>Dollars and order counts for the last twelve months, in one report.</span></li>
<li><strong>"Where does the card number go?"</strong><span>The right answer is "to the payment provider, never to us or to you".</span></li>
<li><strong>"Can you buy something using only the keyboard?"</strong><span>Ask them to do it on a call while you watch.</span></li>
<li><strong>"What will Google read on a product page?"</strong><span>Price, availability, shipping and returns, written into the page as product data.</span></li>
</ol>
<p>The last question matters for AI answers too. Google's guide for merchants says a listing can show price, availability, and shipping and return information taken from product data. AI assistants read the same pages. A store that states plain facts in full sentences, and repeats them in its product data, is easier for both to quote.</p>
<p>Speed belongs on the list as well. Google's Web Vitals guidance sets three targets for a good page: the main content appears within 2.5 seconds, the page responds to a tap within 200 milliseconds, and the layout shift score stays at 0.1 or less. Ask to see those numbers for a product page on a phone. For the budget side, see <a href="/us/website-design-cost/">what a website costs in the US</a>, and for traffic after launch, our <a href="/us/seo-services/">SEO services for US businesses</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Ecommerce website development with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the United States, and we say so first. We work with US stores online, by video call, WhatsApp and email. Kochi is nine and a half hours ahead of New York in summer and ten and a half in winter, so a note you send in the evening is read at the start of our day.</p>
<p>We build in the order of this guide: the shipping promise, tax and totals, payments, access, then the pages that sell. Your store, payment and analytics accounts stay in your name and we are added as users. Each month you get one page that lists what was done, with numbers from your own accounts. We are builders, not lawyers or tax advisers, so we build what your accountant and your state require and show you where each setting lives.</p>
<p>The same team builds business software. If orders and stock should flow into one system, look at our <a href="/us/erp/">ERP software for US businesses</a> or open the <a href="/demo/">live demos</a> and click around.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what you sell and when you want to open.', text: 'Send your product list or your current store address. We reply by email or WhatsApp with the first three things we would build or fix before launch.' },

  faq: [
    { q: 'What is ecommerce website development?', a: 'It is the work of building an online store: product and category pages, a cart, a checkout, payments, tax and shipping settings, order emails and the reports behind them. Good development also covers the rules a store must follow, such as shipping times, refunds and accessibility.' },
    { q: 'How long does a US online store have to ship an order?', a: 'Under the federal rule in 16 CFR Part 435, a seller must be able to ship within the time it states. If the store states no time, it has 30 days from a properly completed order. Shipping means handing the goods to the carrier.' },
    { q: 'What must a store do when an order will be late?', a: 'Before the promised time ends, it must offer the buyer a choice without being asked: agree to a new shipping date, or cancel for a prompt refund. For most payments a prompt refund means within seven working days. The buyer must be able to answer at the store\'s expense.' },
    { q: 'Does a small online store have to collect sales tax in every state?', a: 'Not automatically. Each state sets its own rules. Vermont, for example, asks sellers from outside the state to register once they reach 100,000 dollars of sales or 200 transactions in any preceding twelve months. Check the tax agency of each state you sell into, or ask an accountant.' },
    { q: 'Does the ADA apply to an online store?', a: 'The Department of Justice says the ADA applies to businesses open to the public, including the goods and services they offer on the web. It has no detailed technical rule for private businesses, and points to WCAG as helpful guidance. Contrast, alt text, captions, form labels and keyboard use are the places to start.' },
    { q: 'Should an online store keep its customers\' card numbers?', a: 'No. Let the payment provider take and hold the card number through its own secure fields. Your store keeps the order and the provider keeps the card. This is our build advice.' },
    { q: 'Is Demo Birchwick Candles a real shop?', a: 'No. We invented the shop, its owner and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four launch rules for US online stores, in 15 seconds',
    description: 'A 15-second film for US online stores with four launch rules on screen: promise a shipping time you can keep (30 days if none is stated), offer a new date or a refund when an order is late, watch each state\'s sales tax threshold, and make the store usable by everyone.',
    src: '/assets/videos/blog/ecommerce-website-development-usa.mp4',
    poster: IMG + 'ecs-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-24T16:00:00+05:30',
  },

  related: [
    { tag: 'Service', url: '/us/website-development/', title: 'Website design and development for US businesses' },
    { tag: 'Guide', url: '/blog/web-design-company-near-me-usa/' },
    { tag: 'Service', url: '/us/website-design-cost/', title: 'What a website costs in the US' },
    { tag: 'Service', url: '/us/seo-services/', title: 'SEO, AEO and GEO for US businesses' },
    { tag: 'Guide', url: '/blog/local-seo-services-usa/' },
    { tag: 'Live demo', url: '/demo/', title: 'Open our live demos' },
  ],

  sources: [
    { label: 'Code of Federal Regulations, 16 CFR Part 435: Mail, Internet, or Telephone Order Merchandise (Federal Trade Commission rule)', url: 'https://www.govinfo.gov/content/pkg/CFR-2025-title16-vol1/pdf/CFR-2025-title16-vol1-part435.pdf' },
    { label: 'Vermont Department of Taxes: Sales and Use Tax', url: 'https://tax.vermont.gov/business/sales-and-use-tax' },
    { label: 'ADA.gov (U.S. Department of Justice): Guidance on Web Accessibility and the ADA', url: 'https://www.ada.gov/resources/web-guidance/' },
    { label: 'U.S. Small Business Administration: Manage your business (state and local taxes, accepting payments)', url: 'https://www.sba.gov/business-guide/manage-your-business/pay-taxes' },
    { label: 'Google Search Central: Merchant listing structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/merchant-listing' },
    { label: 'web.dev: Web Vitals', url: 'https://web.dev/articles/vitals' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software development and web design company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Birchwick Candles is invented, and so are the numbers on its screens. This is general information, not legal or tax advice for your case. Checked on 23 December 2026.',
};
