'use strict';
// Target: "ecommerce website development mumbai" (1,300 a month, difficulty 11, September number), from the owner's keyword research.
// India website set, post 3 of 6. Big-business angle (a large online fashion store with its own warehouse). Approved plan of 15 Dec 2026.
// Pages read first (15 Dec 2026): four Mumbai agency pages of 1,117 to 3,765 words. Good: feature lists, platform choice, steps, ownership on one.
// Missing in all four: how the stock count stays true between two updates, what the consumer rules ask a store to show, the RBI rule on
// card numbers, returns as a path, a tool, a film. No competitor names. No Mumbai office is claimed.
// Not repeated here: platform choice and fees (/blog/ecommerce-website-development-india-shopify-woocommerce-custom.html) is linked instead.
const IMG = '/assets/images/blog/ecommerce-website-development-mumbai/';

const TOOL = `
<style>
.sc{ border:1px solid var(--line); border-radius:18px; padding:22px; background:var(--paper-alt); margin:22px 0 10px; }
.sc-in{ display:grid; gap:14px; margin-top:14px; }
@media (min-width:760px){ .sc-in{ grid-template-columns:repeat(3,1fr); } }
.sc label{ display:flex; flex-direction:column; justify-content:space-between; gap:10px; background:#fff; border:1px solid var(--line); border-radius:12px; padding:14px 16px; line-height:1.35; }
.sc input{ width:100%; box-sizing:border-box; font:inherit; font-size:1.35rem; font-weight:600; color:#0B2036; padding:10px 12px; min-height:48px; border:1px solid #8794a5; border-radius:8px; background:#fff; }
.sc input:focus-visible{ outline:2px solid #0B2036; outline-offset:2px; }
.sc-r{ margin-top:18px; padding:20px; border-radius:14px; background:#0B2036; color:#cfd8e3; line-height:1.5; }
.sc-r b{ display:block; color:#fff; font-size:1.55rem; line-height:1.25; }
.sc-r p{ margin:8px 0 0; }
.sc-bar{ display:flex; height:16px; border-radius:8px; overflow:hidden; margin:16px 0 4px; background:#33465c; }
.sc-bar i{ display:block; background:#5CC28E; }
.sc-bar em{ display:block; background:#F0803C; }
</style>
<div class="sc" id="sc">
  <p style="margin:0"><strong>Take your best-selling item and its busiest hour.</strong> Change the three numbers.</p>
  <div class="sc-in">
    <label><span>Pieces really on the shelf</span><input type="number" inputmode="numeric" min="0" max="100000" value="40" id="sc-s" /></label>
    <label><span>Orders for it in the busiest hour, from every place you sell</span><input type="number" inputmode="numeric" min="0" max="100000" value="36" id="sc-o" /></label>
    <label><span>Minutes between two stock updates</span><input type="number" inputmode="numeric" min="0" max="1440" value="15" id="sc-m" /></label>
  </div>
  <div class="sc-r" id="sc-r" aria-live="polite"><b>Show 31 of your 40 pieces.</b><p>About 9 more orders can arrive before the website hears about them.</p></div>
</div>
<script>
(function () {
  var g = function (i) { return document.getElementById(i); }, out = g('sc-r');
  function n(i, max) { var v = Math.floor(Number(g(i).value)); return isFinite(v) ? Math.min(max, Math.max(0, v)) : 0; }
  function p(x) { return x === 1 ? '1 piece' : x.toLocaleString('en-IN') + ' pieces'; }
  function run() {
    var s = n('sc-s', 100000), o = n('sc-o', 100000), m = n('sc-m', 1440), hold = Math.ceil(o * m / 60), show = Math.max(0, s - hold), h, t;
    if (!s) { h = 'Nothing on the shelf.'; t = 'Let people ask for a message when it is back, and do not take money for it today.'; }
    else if (!hold) { h = 'Show all ' + p(s) + '.'; t = m ? 'With no orders in that hour, nothing can be sold twice.' : 'The count changes with every order, so it can be trusted to the last piece.'; }
    else if (!show) { h = 'This gap is too long for this item.'; t = 'About ' + hold.toLocaleString('en-IN') + (hold === 1 ? ' order' : ' orders') + ' can arrive between two updates, and you have ' + p(s) + '. Holding some back will not save you. The website and the shelf must share one live count.'; }
    else { h = 'Show ' + show.toLocaleString('en-IN') + ' of your ' + p(s) + '.'; t = 'About ' + hold.toLocaleString('en-IN') + (hold === 1 ? ' more order' : ' more orders') + ' can arrive before the website hears about the last ones. Those pieces sit on the shelf and wait, every busy hour, until the count is live.'; }
    var w = s ? Math.round(show / s * 100) : 0;
    out.innerHTML = '<b>' + h + '</b>' + (s && hold ? '<div class="sc-bar" aria-hidden="true"><i style="width:' + w + '%"></i><em style="width:' + (100 - w) + '%"></em></div>' : '') + '<p>' + t + '</p>';
  }
  g('sc').addEventListener('input', run); run();
})();
</script>`;

module.exports = {
  url: '/blog/ecommerce-website-development-mumbai/',
  title: 'Ecommerce Website Development in Mumbai: Get 4 Things Right',
  description: 'Ecommerce website development in Mumbai: true stock counts, the right GST bill, a test plan. Ask us for a written plan with a price.',
  h1: 'Ecommerce website development in Mumbai: the store, the stock and the bill as one',
  lede: 'A customer sees one page and one button. Behind that button are a shelf in Bhiwandi, a bank, a tax bill, a van and a promise. A good store is the one where all five agree, on the busiest night of the year, for the last piece on the shelf.',
  datePublished: '2026-12-16',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Ecommerce website development in Mumbai: a mother in a red silk sari laughs with her daughter, an airline captain, at sunrise.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'How do we stop selling the same item twice?', 'What must an online store show in India?', 'Can our store save card numbers?', 'How do we prepare for a festival sale?'],
  llms: 'Ecommerce website development for larger stores in Mumbai: what must happen behind one order from button to return, an interactive calculator for how many pieces are safe to show between two stock updates, the Consumer Protection (E-Commerce) Rules 2020 as a checklist (grievance officer, 48 hours, one month, total price with break-up, no pre-ticked consent), the RBI rule against storing card numbers, GST rates that change on a date, a festival rehearsal plan, and three sample screens for a made-up silk store',

  hubPic: { src: IMG + 'ewm-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'ewm-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a very large warehouse near Mumbai in the festival rush, with conveyor belts full of parcels and two managers walking through the middle.',
    caption: 'An AI-made picture of a festival week. Somewhere on these shelves is one red sari, and the short film below is about the person who is looking for it.' },

  answerHtml: `
<p><span class="tag">Short answer</span>For ecommerce website development in Mumbai, choose a company that starts with your stock, not with your home page. The website, the warehouse and the billing should share one live count, so the last piece is never sold twice. The store must also show the details Indian consumer rules ask for, never keep card numbers, and print the right GST on every bill. Rehearse it all before the festival rush.</p>`,

  sections: [
    {
      id: 'one-order', toc: 'Behind one order', h2: 'What has to happen when one person presses "Buy"?',
      html: `
<p>Six things, in a fixed order. Read the table with your own store in mind and ask who does each step today. Wherever the answer is "somebody types it again", you have found the place where the next mistake will happen.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Moment</th><th scope="col">What the customer sees</th><th scope="col" class="us">What must happen behind it</th></tr></thead>
<tbody>
<tr><th scope="row">Looks</th><td>"1 left"</td><td class="us">The website reads the same count the warehouse uses</td></tr>
<tr><th scope="row">Goes to pay</th><td>"Kept for you for 10 minutes"</td><td class="us">That piece is held, in every place you sell</td></tr>
<tr><th scope="row">Pays</th><td>A thank-you, at once</td><td class="us">The bank's confirmation is matched to the order, even if the phone loses signal</td></tr>
<tr><th scope="row">Waits</th><td>"Packed", then "on its way"</td><td class="us">The bill, the label and the picking list come from the same record</td></tr>
<tr><th scope="row">Receives</th><td>The right parcel</td><td class="us">The courier's scan closes the order, not a phone call</td></tr>
<tr><th scope="row">Sends it back</th><td>"Refund on its way"</td><td class="us">The piece is checked, returned to the shelf and the tax is corrected</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The third row is the one to ask about. A customer pays by UPI, the train enters a tunnel, and the page never loads. The money has left their account. Does your store know? A careful builder checks with the payment company again a few minutes later, and does not wait for an angry message.</p>
<p>Which platform should do all this is a separate question, and it depends on your catalogue. We compared the choices and their fees in <a href="/blog/ecommerce-website-development-india-shopify-woocommerce-custom.html">our guide to online stores in India</a>.</p>`,
    },
    {
      id: 'true-stock', toc: 'A true stock count', h2: 'How do you stop selling the same piece twice?',
      html: `
<p>Most large stores sell in several places: their own website, two or three marketplaces, a shop in Dadar, a phone. Each place keeps its own idea of the stock, and somebody or something updates them every few minutes. Between two updates, all of them are guessing.</p>
<p>Here is how big the guess is.</p>
${TOOL}
<p>It uses a simple average: orders in the hour, shared equally over the minutes. Real buyers arrive in a crowd when a sale opens, so hold back more in the first minutes. Nothing you type leaves your browser.</p>
<p><strong>The lasting cure is one count.</strong> Every place you sell asks the same record before it says "yes", and a piece in somebody's basket is marked as held. If your stock already lives in an ERP, the store should read from it and write back to it. If it lives in a spreadsheet, fix that first. A new website on top of a doubtful count only sells the doubt faster. Our page on <a href="/blog/manufacturing-erp-india-mrp-gst-einvoicing-eway-bills.html">ERP and stock for Indian companies</a> explains that side.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample store', h2: 'See it: the last red sari, on three screens',
      html: `
<p>Demo Utsav Silks is a store we made up. We gave it a large warehouse, many thousand orders a day and one problem every real store knows: a single piece left, and somebody who wants it very much. Every screen says SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}ewm-desk.webp" alt="Sample product page of a made-up silk store: a red and gold sari, one piece left, counted two minutes ago, with the total price including tax and delivery." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}ewm-tab.webp" alt="Sample warehouse screen: one order with its shelf, the held piece, the bill and the parcel label ticked one after the other." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}ewm-phone.webp" alt="Sample phone page that follows the parcel: paid, found on the shelf, packed, on its way, with a button to talk to a person." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: the page says when the piece was last counted. Middle: the warehouse team sees the shelf, the bill and the label on one screen. Right: the buyer follows the parcel, and can reach a person.</figcaption>
</figure>
<p>Notice the small line under the price: "Counted 2 minutes ago". Many stores write "Only 1 left!" to push people. This one says it because it is true, and shows how it knows.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}ewm-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/ecommerce-website-development-mumbai.mp4" type="video/mp4" />
  </video>
  <figcaption>A 42-second film in AI-made pictures and music. A mother in Mumbai once sold her wedding sari to pay for school. Years later her daughter finds the same one in an online store, with one piece left. Sample screens close the film.</figcaption>
</figure>`,
    },
    {
      id: 'payment', toc: 'Price and payment', h2: 'What does the law say about the price and the payment?',
      html: `
<p>Two rules shape every checkout in India, and both make stores better.</p>
<p><strong>One price, then the parts.</strong> The <a href="https://ibclaw.in/consumer-protection-e-commerce-rules-2020/" rel="noopener">Consumer Protection (E-Commerce) Rules, 2020</a> ask a store that sells its own goods to show the total price in a single figure, together with a break-up of every charge, such as delivery, handling and tax. A fee that first appears on the last page breaks the spirit of that, and it is also where people close the window.</p>
<p><strong>Your store may not keep card numbers.</strong> The Reserve Bank's <a href="https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12159" rel="noopener">directions on storing card data</a> say that nobody in the payment chain except the card's bank and the card network may store the real card details. For matching payments you may keep the last four digits and the name of the bank. The "saved card" a customer sees is a token, made by the network. So if you are taking over an older store, ask one question early: is there a table of card numbers anywhere? It has to go.</p>`,
    },
    {
      id: 'gst-bill', toc: 'The GST bill', h2: 'How do you keep the GST bill right on every order?',
      html: `
<p>By keeping tax out of the product page and inside one list that your accountant controls. Three things change the tax on a bill: what the item is, where it is going, and the date.</p>
<ul class="rwx-checks">
<li><strong>What it is</strong><span>Each product carries its HSN code. A gift box with two kinds of goods inside needs a decision from your accountant, before the first one is sold.</span></li>
<li><strong>Where it goes</strong><span>A parcel inside Maharashtra and a parcel to Goa are split differently on the bill. The store should work that out from the delivery address.</span></li>
<li><strong>When it was sold</strong><span>On 22 September 2025 many rates changed on a single day. The <a href="https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf" rel="noopener">GST Council's answers</a> explain how that was handled. A rate should have a start date in your system, so the next change is typed in the week before and nobody stays up at midnight.</span></li>
</ul>
<p>If you also sell to shops and companies, their bills may need to be registered on the government portal. That is a separate path with its own limits, and we explain it in the <a href="/blog/gst-e-invoicing-and-your-erp-india.html">guide to GST e-invoicing</a>. Your accountant should sign off the list. We build the store; we do not give tax advice.</p>`,
    },
    {
      id: 'store-rules', toc: 'What the store must show', h2: 'What must an online store show its customers in India?',
      html: `
<p>The same 2020 rules are not only for the giants. Here are the parts that belong on the website itself. Open your own store on a phone and see how many you can find in two minutes.</p>
<ul class="rwx-checks">
<li><strong>Who you are</strong><span>Legal name, main address and branches, and the details of customer care.</span></li>
<li><strong>A grievance officer with a name</strong><span>Name, contact details and designation on the website. Complaints are to be acknowledged within 48 hours and settled within one month.</span></li>
<li><strong>A number for every complaint</strong><span>So the customer can follow it without explaining everything again.</span></li>
<li><strong>Returns, refunds and delivery, in plain words</strong><span>Including who pays for sending it back.</span></li>
<li><strong>A clear yes from the buyer</strong><span>Consent must be an action they take. A box that is already ticked does not count.</span></li>
<li><strong>The importer's details</strong><span>If you sell imported goods.</span></li>
</ul>
<p>The rules also say a store may not write reviews of its own goods while pretending to be a customer, and may not refuse to take back something faulty or different from what was shown. This is our summary. Ask your legal team to read the full text with you.</p>`,
    },
    {
      id: 'returns', toc: 'Returns', h2: 'Why should you design the return before the sale?',
      html: `
<p>Because a return touches everything a sale touches, backwards, and almost nobody draws it on the plan. The parcel comes in, and for a few days it belongs to no one: not on the shelf, not with the customer, not in the count.</p>
<ol class="rwx-steps">
<li><strong>Give it a place.</strong> A returned piece is "being checked", with a date, so it cannot vanish.</li>
<li><strong>Give it a decision.</strong> Back to the shelf, to repair, or out. One person, one tap, a photo if it is damaged.</li>
<li><strong>Let the decision do the rest.</strong> The count goes up, the refund starts, and the accounts get the matching credit note.</li>
</ol>
<p>Then read the reasons once a month. "Colour different from the photo", forty times, is not a returns problem. It is a photography problem, and it is cheaper to fix.</p>`,
    },
    {
      id: 'festival', toc: 'Before the rush', h2: 'How do you get ready for the festival rush?',
      html: `
<p>Rehearse it. A large store earns a big part of its year in a few weeks, and those weeks are a poor time to learn something new.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">When</th><th scope="col" class="us">What to do</th><th scope="col">You are ready when</th></tr></thead>
<tbody>
<tr><th scope="row">Eight weeks before</th><td class="us">Send pretend crowds to a copy of the store</td><td>It stays quick at three times your best hour</td></tr>
<tr><th scope="row">Six weeks before</th><td class="us">Count the shelves for your fifty best sellers</td><td>Shelf and screen agree on all fifty</td></tr>
<tr><th scope="row">Four weeks before</th><td class="us">Switch off one payment company for an hour</td><td>Orders go through the second one</td></tr>
<tr><th scope="row">Two weeks before</th><td class="us">Stop changing the website</td><td>Only prices, pictures and notices move</td></tr>
<tr><th scope="row">On the day</th><td class="us">One person decides, one page shows the numbers</td><td>Everybody knows that person's name</td></tr>
</tbody>
</table>
</div>
<p>The times are our suggestion for a store with its own warehouse. Put the rehearsals in the agreement with whoever builds it, with dates.</p>`,
    },
    {
      id: 'in-mumbai', toc: 'Must they be in Mumbai?', h2: 'Does your ecommerce company have to be in Mumbai?',
      html: `
<p>Somebody has to stand in your warehouse at least once, watch how a parcel is really packed, and ask why. That visit matters more than where the office is. We are in Kochi, so weigh our opinion with that in mind.</p>
<p><strong>Prefer a company in the city</strong> if you need a team in the building during the sale season, or photography of new stock every week. <strong>Distance matters less</strong> if your warehouse and accounts each have one person who can answer questions, and the builder shows you working pieces every week on a private link.</p>
<p>From anyone, ask for two live stores with a warehouse behind them. Order something small from each. Then send it back, and watch what happens.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros builds a store',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in Mumbai. We work by video call, WhatsApp and email.</p>
<p>We build ERP systems as well as websites, so we begin with the count and the bill, and design the pages once those are clear. The <a href="/results/viraat-marine-erp/">shipyard ERP case</a> shows how we handle stock and orders in a large operation. You can read more about <a href="/website-design/">our website work</a> and <a href="/in/mumbai/">what we do for Mumbai businesses</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'One piece left? Make sure it is there.', text: 'TechAuditPros is a trusted, authoritative partner for online stores because we build the stock and billing side as well as the pages. Tell us what you sell, where you sell it and how you count it today. We will reply by email or WhatsApp with first thoughts, and say so if the count should be fixed before the website.' },

  faq: [
    { q: 'How much does ecommerce website development cost in Mumbai?', a: 'It depends on the number of products, the places you sell, and what must be connected: stock, billing, couriers. Ask for separate figures for design, for each connection, and for yearly running costs including payment fees. A low price that leaves out the stock connection usually costs more by the first festival season.' },
    { q: 'How long does it take to build an online store?', a: 'A small store with a ready-made design can open in a few weeks. A store connected to a warehouse and accounts needs months, because the connections must be tested with real orders. Plan backwards from your busiest season, and leave at least eight weeks for rehearsals.' },
    { q: 'How do we stop overselling on our website and marketplaces?', a: 'Use one stock record that every place asks before it accepts an order, and hold the piece while the customer pays. If updates still run every few minutes, show fewer pieces than you have. The calculator on this page gives a starting number from your stock, your busiest hour and the gap between updates.' },
    { q: 'Does an online store in India need a grievance officer?', a: 'Yes. The Consumer Protection (E-Commerce) Rules, 2020 ask ecommerce businesses to appoint a grievance officer and show the name, contact details and designation on the website. Complaints are to be acknowledged within 48 hours and settled within one month of receiving them.' },
    { q: 'Can our store save customers\' card details?', a: 'Not the real card number. Under the Reserve Bank\'s directions only the card\'s bank and the card network may store it. A store may keep the last four digits and the bank\'s name to match payments. A saved card works through a token that the network creates with the customer\'s consent.' },
    { q: 'Should we build our own store or sell on marketplaces?', a: 'Large brands usually do both. Marketplaces bring buyers who do not know you yet. Your own store keeps the relationship: the customer\'s details, the way the product is shown, and the second order. What matters is that both sell from the same stock count.' },
    { q: 'Is Demo Utsav Silks a real store?', a: 'No. We invented the store, its sari and its numbers for this guide, and designed the sample screens ourselves. The rules we link to are real.' },
  ],

  video: {
    name: 'One left: a short story about a red sari',
    description: 'In 42 seconds, told in AI-made pictures and music: in Mumbai, Lakshmi sells her red wedding sari so that her little girl Asha can go to a good school. Twenty years later Asha is an airline captain. One night at the airport she sees the same sari in an online store, with one piece left. In a huge warehouse in the festival rush, Maya and Leo find it on its shelf, exactly where the screen says. On Diwali morning Lakshmi opens the box. On-screen words: "She sold her wedding sari for a school bag. Years later: one left. And it was really there. One left. One very big day." Three sample screens follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/ecommerce-website-development-mumbai.mp4',
    poster: IMG + 'ewm-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-16T10:45:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/ecommerce-website-development-india-shopify-woocommerce-custom.html' },
    { tag: 'Guide', url: '/blog/wordpress-website-development-mumbai/' },
    { tag: 'Guide', url: '/blog/gst-e-invoicing-and-your-erp-india.html' },
    { tag: 'Mumbai', url: '/in/mumbai/', title: 'Websites, SEO and ERP for Mumbai businesses' },
    { tag: 'Guide', url: '/blog/web-design-company-pune/' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
  ],

  sources: [
    { label: 'Consumer Protection (E-Commerce) Rules, 2020 (full text, copy on IBC Laws)', url: 'https://ibclaw.in/consumer-protection-e-commerce-rules-2020/' },
    { label: 'Reserve Bank of India: restriction on storage of actual card data', url: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12159' },
    { label: 'GST Council: questions and answers on the rate changes of 22 September 2025', url: 'https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design and software company ourselves, with the help of AI tools. The picture at the top and the pictures in the film are AI-made. The music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo Utsav Silks is invented. This is general information, not legal or tax advice for your case. Checked on 15 December 2026.',
};
