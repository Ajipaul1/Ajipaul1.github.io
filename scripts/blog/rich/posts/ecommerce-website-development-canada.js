'use strict';
// Target: "ecommerce website development" (Canada, 720 a month, difficulty 41). Page 6 of the approved 6-page Canada set.
// Ranking pages read first (11 Dec 2026): a paid directory of Canadian ecommerce developers (hundreds of listing cards
// with ratings, minimum project sizes, hourly rate bands and sponsored places; no guide text, no FAQ), a logistics
// vendor's "15 best companies" list (about 2,000 words of firm profiles and one table, no rules, no FAQ) and a Toronto
// agency's 16 ecommerce design practices (about 2,000 words: images, navigation, checkout, mobile, social proof,
// hosting; no prices, no process, no FAQ, no table). They do well at choice (lists of firms with reviews and rates)
// and at general design advice. None mentions GST/HST or provincial sales tax by the customer's province, the small
// supplier threshold, a province's rules for online sales contracts, what must be shown before payment, duties on
// parcels to the United States after the August 2025 change, privacy policies, sale price claims or product
// structured data, and none shows sample store screens.
// What this page adds: the eight jobs of a small Canadian store, a sample online store for a made-up Vancouver
// pottery studio on desktop, tablet and phone, a film, a table of what a store must show before the customer pays
// (Consumer Protection BC, the regulator's own wording), tax by delivery province and the small supplier rule (CRA,
// three pages), product pages with sale price claims (Competition Bureau) and merchant listing data (Google Search
// Central), a short checkout, payments and order emails, shipping across Canada and to the United States (Trade
// Commissioner Service, CBSA), French for Quebec in one paragraph, returns, stock and privacy policies (OPC), eight
// build steps and a launch checklist. No prices of ours, no Canadian office claim, no competitor, platform, carrier
// or card brand names. Different from the Australian ecommerce post (kinds of store, Australian price and surcharge
// rules, PCI DSS, consumer guarantees, numbers to watch) and from Canada pages 1, 2 and 4 (no shared quotes).
// Sample cart: GST 5% and PST 7% are worked out on goods plus shipping (CAD 144.00) for a British Columbia address.
// BC Bulletin PST 302 says PST generally applies to delivery charges on taxable goods (seen in search results only;
// gov.bc.ca refused automated reading), so the page tells readers to confirm tax on shipping with an accountant.
const IMG = '/assets/images/blog/ecommerce-website-development-canada/';

module.exports = {
  url: '/blog/ecommerce-website-development-canada/',
  title: 'Ecommerce Website Development in Canada: A Maker\'s Guide | TechAuditPros',
  description: 'Ecommerce website development for Canadian makers and small shops: tax by province, what to show before payment, shipping, US duties and a sample store.',
  h1: 'Ecommerce website development in Canada: build a store that works from coast to coast',
  lede: 'You make good things. An online store has to do the rest: show the whole cost before anyone pays, charge the right tax for each province, get a fragile parcel across a very large country and keep its word on returns. This guide walks a Canadian maker or small retailer through ecommerce website development, with the official rules quoted and a sample store to compare against.',
  datePublished: '2026-12-11',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Ecommerce website development in Canada, with a potter at her wheel on a small wooden floor floating above the clouds as wrapped parcels drift down on tiny parachutes' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What must my store show before payment?', 'Which tax do I charge in each province?', 'Will US customers pay duty?', 'What goes on a returns page?'],
  llms: 'how a Canadian maker or small retailer can plan ecommerce website development: the eight jobs of an online store, a sample store for a made-up Vancouver pottery studio on desktop, tablet and phone, a table of what a store must show before the customer pays under British Columbia\'s distance sales rules (Consumer Protection BC: legal name, description, delivery, itemized price, taxes and shipping, total, return and refund policies, a copy of the contract within 15 days, cancellation and refund within 15 days), GST/HST and provincial sales tax by the place of supply and the small supplier threshold of 30,000 Canadian dollars (Canada Revenue Agency), product pages, sale price claims (Competition Bureau) and merchant listing structured data (Google Search Central), a three-step checkout, payments through a payment provider, order emails and CASL, shipping zones across Canada, duties on low-value parcels to the United States since 29 August 2025 (Trade Commissioner Service) and export declarations (CBSA), French for Quebec customers, returns pages, stock counts, privacy policies (Office of the Privacy Commissioner of Canada), eight build steps from catalogue to first order, a launch checklist, and how TechAuditPros works with Canadian businesses online from Kochi, India.',

  leadPic: { src: IMG + 'ecc-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a potter in an apron shaping a bowl at her wheel on a small round wooden floor that floats above a sea of clouds at sunrise, while parcels wrapped in brown paper drift down on tiny white parachutes toward the land and water below',
    caption: 'An AI-made picture, taken from our short film: one small studio, and parcels on their way to customers far below. A sample online store we built follows below.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Ecommerce website development in Canada is more than a catalogue and a cart. A store that works shows each price, shipping, the taxes and the total before the customer pays, and charges GST/HST, plus provincial sales tax where it applies, by the province the parcel goes to. It states its returns policy up front and emails a copy of the order. Add true stock counts, a three-step checkout, payments handled by a payment provider, clear rates for Canada and the United States and a plain privacy policy, then place real test orders on a phone before launch.</p>`,

  sections: [
    {
      id: 'eight-jobs', toc: 'What a store has to do', h2: 'What does ecommerce website development involve for a small Canadian shop?',
      html: `
<p>Ecommerce website development is the work of turning a list of products into a store that takes an order with nobody on the phone, and still makes sense to a customer three provinces away. For a maker or small retailer it comes down to eight jobs.</p>
<ul class="rwx-checks">
<li><strong>A catalogue people can browse</strong><span>Types, colours and a filter.</span></li>
<li><strong>Product pages that answer questions</strong><span>Photos, measurements, care, stock and a shipping estimate.</span></li>
<li><strong>A cart that adds up in the open</strong><span>Items, shipping and each tax on its own line.</span></li>
<li><strong>Tax by province</strong><span>GST/HST and provincial sales tax for where the parcel is going.</span></li>
<li><strong>Payments you never handle</strong><span>Card details typed on a payment provider's secure page.</span></li>
<li><strong>Shipping rules</strong><span>Rates by region, a cut-off time and a plan for the United States border.</span></li>
<li><strong>Promises in writing</strong><span>Returns, delivery dates and who the customer is buying from.</span></li>
<li><strong>Messages that close the loop</strong><span>Order confirmation, tracking and refund emails.</span></li>
</ul>
<p>The sections below follow that order, with the Canadian rules attached. Still choosing a builder? Code ownership, hosting and handover are covered in <a href="/blog/web-development-company-canada/">our Canadian web development company guide</a>.</p>`,
    },
    {
      id: 'sample-store', toc: 'The sample store', h2: 'The sample: a Vancouver pottery store on three screens',
      html: `
<p>We built a small online shop for Demo Clay Studio, a made-up pottery studio in Vancouver, British Columbia. Every screen is marked SAMPLE; the pots are drawn in code, and the names, prices, stock and shipping rates are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}ecc-desk.webp" alt="Sample shop page on a desktop for a made-up Vancouver pottery studio: a grid of eight drawn mugs, bowls and vases with prices such as CAD 38.00 and stock notes, a filter for type, glaze, price and availability, a ship-to box with a postal code prefix, and a top bar that says Ships across Canada beside a SAMPLE label" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}ecc-tab.webp" alt="Sample product page on a tablet for a mug priced at CAD 38.00: four glaze choices, 7 in stock, an Add to cart button, a shipping estimate for the postal code prefix V8W with rates, arrival times and taxes for British Columbia, Alberta, Ontario and the United States, a returns line, and a list of what the buyer will see before paying" width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}ecc-phone.webp" alt="Sample cart and checkout summary on a phone: two mugs and a serving bowl shipping to Victoria, BC, with separate lines for subtotal CAD 130.00, shipping CAD 14.00, GST 5% CAD 7.20 and PST 7% CAD 10.08, a total of CAD 161.28, a short returns line, an unticked box for studio news and a Review and pay button" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>One store, three moments: browsing with prices and stock in view, checking shipping to your own postal code, and seeing every tax as its own line before paying.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}ecc-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/ecommerce-website-development-canada.mp4" type="video/mp4" />
  </video>
  <figcaption>About 29 seconds. It opens on an AI-made scene: a potter works at her wheel on a small wooden floor floating above the clouds, and parcels wrapped in brown paper drift down on tiny parachutes toward the land below, while a voice says "What you make with your hands deserves to travel. Send it from coast to coast." The three sample screens and the tagline card follow.</figcaption>
</figure>
<p>Three choices worth copying:</p>
<ul class="rwx-checks">
<li><strong>Shipping answered on the product page</strong><span>Three characters of a postal code give a rate and an arrival window.</span></li>
<li><strong>Tax named, not hidden</strong><span>GST and PST on separate lines for a British Columbia address; a single HST line for Ontario.</span></li>
<li><strong>The returns rule beside the pay button</strong><span>One plain sentence, placed where the decision is made.</span></li>
</ul>`,
    },
    {
      id: 'before-they-pay', toc: 'Before the customer pays', h2: 'What your store must show before the customer pays',
      html: `
<p>Sell online to someone in British Columbia and the sale is a distance sales contract. Consumer Protection BC, the province's regulator, is clear about reach: <q>The distance sales rules apply to BC-based businesses and any business dealing with a BC customer.</q> A set list of details must be on screen first: <q>This information must be provided clearly, at no cost and before the consumer enters into a contract.</q> It is a sound model for any Canadian store.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What to show</th><th scope="col">The regulator's wording</th><th scope="col">Where it lives in your store</th></tr></thead>
<tbody>
<tr><th scope="row">Who is selling</th><td><q>Your legal name and, if different, your business name</q></td><td>Footer, checkout, order email</td></tr>
<tr><th scope="row">What is being bought</th><td><q>A detailed description of the goods or services to be supplied</q></td><td>Product page</td></tr>
<tr><th scope="row">Delivery</th><td><q>the method of delivery</q> and <q>the delivery location</q>, plus the supply date</td><td>Shipping choice with an arrival window</td></tr>
<tr><th scope="row">Each price</th><td><q>An itemized purchase price</q></td><td>Cart lines</td></tr>
<tr><th scope="row">Taxes and shipping</th><td><q>Any additional costs which can be determined in advance, including taxes and shipping charges</q></td><td>Separate lines above the pay button</td></tr>
<tr><th scope="row">Costs not known in advance</th><td>Such as <q>customs duties</q> and <q>brokerage fees</q></td><td>A note on cross-border orders</td></tr>
<tr><th scope="row">The total</th><td><q>The total price, including any cost of credit</q></td><td>In bold, with the currency</td></tr>
<tr><th scope="row">Returns and refunds</th><td><q>Return, exchange, cancellation and refund policies, or a statement that your business does not have these policies</q></td><td>One line at checkout, linked to the full page</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Two more duties shape the checkout. You must <q>give consumers an opportunity to review the full contract before the sale is completed</q>, hence the sample's "Review and pay" button. And <q>Businesses must provide customers with a copy of the contract within 15 days of entering the contract.</q> An order email that repeats every line does that within a minute.</p>
<p>Leave something out and the sale can be undone. If the details shown before purchase are missing or do not match the contract, <q>the customer may have the right to cancel within seven days of receiving a copy of the contract</q>. Late parcels count too: <q>If the goods or services are not provided within 30 days after the supply date stated in the contract, the consumer may cancel the contract.</q> Either way, <q>you must refund them without any deductions within 15 days</q>.</p>
<p>The Competition Bureau's drip pricing guidance points the same way: a fee every customer must pay belongs in the first price they see, as our <a href="/blog/web-development-company-canada/#full-price">web development guide</a> explains. Other provinces have their own rules for internet sales, so check each province you sell to.</p>
<p class="rwx-hint">A plain summary of what the regulator publishes, not legal advice. Consumer Protection BC itself recommends having a lawyer review your contracts.</p>`,
    },
    {
      id: 'tax-by-province', toc: 'GST/HST and PST', h2: 'GST/HST and provincial sales tax: charge by where the parcel lands',
      html: `
<p>An online store may charge a different set of taxes on every parcel, because Canadian sales tax follows the customer. The Canada Revenue Agency (CRA) says: <q>The rate of tax to charge depends on the place of supply.</q> Its example is a Winnipeg retailer shipping a laptop to Halifax: <q>The place of supply is Nova Scotia because the laptop is delivered in Nova Scotia.</q> The customer pays Nova Scotia's HST, not Manitoba's taxes.</p>
<p>On the CRA's rate table, that means:</p>
<ul class="rwx-checks">
<li><strong>A British Columbia address</strong><span>GST 5% and PST 7%, on two lines.</span></li>
<li><strong>An Alberta address</strong><span>GST 5% only.</span></li>
<li><strong>An Ontario address</strong><span>One HST line at 13%.</span></li>
<li><strong>A Nova Scotia address</strong><span>One HST line at 14%.</span></li>
</ul>
<p>Where PST applies, the CRA says to <q>calculate the GST on the price without the PST</q>, so the two taxes sit side by side. For the provincial tax itself, the rate table says: <q>For more information on the PST, go to the respective province's website.</q> Ask your accountant which provincial taxes your store must collect, and whether tax applies to the shipping charge.</p>
<p>Must you charge GST/HST at all? Perhaps not at first. The CRA treats a business as a small supplier until its revenue from worldwide taxable sales passes 30,000 Canadian dollars in a single calendar quarter or over four consecutive calendar quarters. Below that line, registering is a choice: <q>You may choose to register voluntarily if you make taxable sales, leases, or other supplies in Canada.</q> Cross it inside one quarter and you charge GST/HST starting with the sale that took you over, so build the store so tax can be switched on quickly.</p>
<p class="rwx-hint">General information to help you plan, not tax advice. Confirm your registration date, rates and provincial taxes with an accountant.</p>`,
    },
    {
      id: 'product-pages', toc: 'Product pages', h2: 'Product pages that sell handmade work',
      html: `
<p>A customer in Moncton cannot pick up your mug to feel its weight. The page has to do the lifting.</p>
<ul class="rwx-checks">
<li><strong>Photos that show scale</strong><span>In a hand, close up and from below, compressed for mobile data.</span></li>
<li><strong>Measurements a buyer can use</strong><span>Size and volume in metric, and whether it is dishwasher and microwave safe.</span></li>
<li><strong>Variation, said plainly</strong><span>Handmade pieces differ. Say so beside the photo.</span></li>
<li><strong>A shipping estimate on the page</strong><span>From the first three characters of the postal code.</span></li>
</ul>
<p>Planning a sale? The Competition Bureau's rule is short: <q>When promoting a sale, the regular price must be a price the item is genuinely sold at, and businesses must be able to prove it.</q> It also tells businesses to <q>Keep detailed records of promotions, including dates, discounts and regular prices</q>. So have the store keep a price history, and strike through only a price you really charged.</p>
<p>Then make the page readable by machines. Google Search Central says <q>Merchant listings can highlight more specific data about a product, such as its price, availability, and shipping and return information.</q> One condition: <q>Only pages where a shopper can purchase a product are eligible for merchant listing experiences, not pages with links to other sites that sell the product</q>. So each product page carries structured data for the name, image, price in Canadian dollars, availability, shipping and returns, generated from the same record the shopper sees.</p>`,
    },
    {
      id: 'checkout-payments', toc: 'Checkout, payments, emails', h2: 'A checkout with few steps, safe payments and the right emails',
      html: `
<p>Keep the path short and the arithmetic visible.</p>
<ul class="rwx-checks">
<li><strong>Three steps, no account</strong><span>Cart, delivery, pay. Offer to save details after the order.</span></li>
<li><strong>Postal code first</strong><span>It sets shipping and tax at once, so the total is real from the start.</span></li>
<li><strong>A review screen before the charge</strong><span>The whole order, with one clear button to accept it.</span></li>
</ul>
<p>For payments, let a payment provider carry the risk: its hosted page or secure fields keep card numbers off your website and out of your inbox. Offer the ways your customers already pay, such as credit cards, debit and phone wallets, in Canadian dollars. Before launch, follow one real order and one real refund to the bank statement.</p>
<p>Order emails and marketing emails are different under Canada's anti-spam legislation (CASL). A message that only confirms an order or gives tracking needs no separate consent, though it must still name the sender and offer a way to unsubscribe. A newsletter or a "you left something in your cart" nudge needs consent, which is why the news box in the sample starts unticked. The table in our <a href="/blog/web-development-company-canada/#reminders-casl">web development guide</a> shows where the line falls.</p>`,
    },
    {
      id: 'shipping', toc: 'Shipping: Canada and the US', h2: 'Shipping across Canada and into the United States',
      html: `
<p>Canada spans six time zones, so decide the shipping rules before the design.</p>
<ul class="rwx-checks">
<li><strong>Rates by region, shown early</strong><span>Group postal code prefixes into zones, and show the rate on the product page and in the cart.</span></li>
<li><strong>A cut-off time with a time zone</strong><span>"Order by 1 pm Pacific" means something in Halifax. "Order by 1 pm" does not.</span></li>
<li><strong>Weight and box size on every product</strong><span>Rates depend on them, and fragile pieces need padding.</span></li>
</ul>
<p>Selling to the United States changed in 2025. Canada's Trade Commissioner Service explains that on August 29, 2025 the U.S. suspended its duty exemption for commercial shipments worth 800 US dollars or less: <q>Canadian exporters shipping small-value goods to the U.S. may be required to pay duties on shipments that were previously exempt.</q> Goods certified under the Canada-United States-Mexico Agreement (CUSMA) may avoid some tariffs, but carriers using the international postal network <q>are required to collect and remit duties to the U.S. Customs and Border Protection (CBP) at the time of importation regardless of CUSMA-compliance status</q>.</p>
<p>On the Canadian side, the Canada Border Services Agency (CBSA) lists <q>goods exported for consumption in the United States (some goods require additional documentation)</q> among the common exceptions to its export declaration rule, and reminds exporters: <q>Ensure the goods are allowed entry into the destination country.</q></p>
<p>For the store, that means a United States zone with its own rates, a checkout line saying whether duties are collected in the total or due on delivery, and a customs description and country of origin saved on each product.</p>
<p>Quebec adds a language question. Its Charter of the French language covers businesses operating in the province, and the government's list of things to offer in French includes websites, invoices and receipts. If Quebec is a real market for you, plan French product pages, checkout and order emails from the start; our <a href="/blog/website-designer-near-me-canada/#quebec-french">guide for owners looking for a designer nearby</a> explains what Quebec expects.</p>`,
    },
    {
      id: 'returns-stock-data', toc: 'Returns, stock, customer data', h2: 'Returns, stock counts and customer data: the quiet work behind a store',
      html: `
<p>British Columbia leaves your returns policy to you, on one condition. Consumer Protection BC: <q>By law, you must tell your customers about your policies before they make the purchase.</q> A good returns page answers five questions:</p>
<ul class="rwx-checks">
<li><strong>How long do I have?</strong><span>A number of days from delivery.</span></li>
<li><strong>In what condition?</strong><span>Unused, in its packing, with any different rule for made-to-order pieces.</span></li>
<li><strong>Who pays the postage back?</strong><span>And whether you send a label.</span></li>
<li><strong>What if it arrives broken?</strong><span>A photo, then a replacement or a refund.</span></li>
<li><strong>How is the refund paid?</strong><span>To the original payment method, within a stated time.</span></li>
</ul>
<p>Stock should be one number per item, wherever it sells. When a mug sells at a weekend market, the website count should drop before the next online order. Add low-stock alerts and a rule for one-of-a-kind pieces, so two people can never buy the same vase.</p>
<p>Every order leaves a name, an address and a purchase history in your care. The Office of the Privacy Commissioner of Canada (OPC) wants a privacy policy written for your shop: <q>Avoid templates and boiler-plate language.</q> Name your helpers too: <q>If you disclose personal information to “third parties”, explain who those parties are, or what services they provide.</q> For a store, those are the payment provider, the carrier and the email service. Put privacy contact details in <q>one or more prominent locations on your site</q>, and decide with your accountant how long to keep order records.</p>`,
    },
    {
      id: 'build-and-launch', toc: 'Build steps and launch', h2: 'From catalogue to first order: the build, step by step',
      html: `
<ol class="rwx-steps">
<li><strong>Catalogue</strong>One spreadsheet row per product: name, choices, price, weight, box size, stock and tax setting.</li>
<li><strong>Rules</strong>Shipping zones and rates, the cut-off time, the returns policy and the provinces you charge tax for.</li>
<li><strong>Design</strong>Approve the shop page, product page, cart and checkout on a phone first.</li>
<li><strong>Build</strong>Products loaded, payments connected in test mode, taxes and shipping set by postal code, order emails written.</li>
<li><strong>Content</strong>Photos, descriptions, policy pages and structured data on every product.</li>
<li><strong>Test orders</strong>Real orders to several provinces and the United States, then a refund, a cancellation and a sold-out item.</li>
<li><strong>Soft launch</strong>Open to your mailing list or market regulars for a week, and fix what they find.</li>
<li><strong>First order</strong>Pack it, send the tracking email and read the whole trail: order, payment, tax, stock.</li>
</ol>
<p><strong>Launch checklist</strong>, before you announce the store:</p>
<ul class="rwx-checks">
<li><strong>Totals checked in four provinces</strong><span>British Columbia, Alberta, Ontario and Nova Scotia addresses show the right tax lines.</span></li>
<li><strong>Every row of the table is on screen</strong><span>Seller, description, delivery, prices, taxes, shipping, total and returns, ahead of the pay button.</span></li>
<li><strong>The order email carries the whole order</strong><span>Sent within a minute, with the lines the customer agreed to.</span></li>
<li><strong>Fast on an ordinary phone</strong><span>Pages open quickly on mobile data, with photos compressed.</span></li>
<li><strong>Marketing box unticked</strong><span>News goes only to people who chose it.</span></li>
<li><strong>Product data validates</strong><span>Structured data passes a rich results test.</span></li>
</ul>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Canadian businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in Canada; Canadian shops reach us by video call, email and WhatsApp. Kochi is 12.5 hours ahead of Vancouver all year, so 8 am at your studio is 8:30 pm for us, and a request sent at closing time can be picked up during your night.</p>
<p>A store project starts from your catalogue sheet and your shipping and returns rules. You get a written plan and price, approve the key screens as designs, then place test orders yourself on a private preview link. The domain, the hosting, the store and its customer list belong to your business. Because we also build business software such as ERP systems, the shop can be joined to stock and bookkeeping software as you grow; one such system is open to try in our <a href="/demo/tyre-erp/">live ERP demo</a>. Our <a href="/ca/website-development/">Canada website development page</a> and <a href="/ca/seo-services/">Canada SEO services page</a> have more.</p>
{{CTA}}`,
    },
  ],


  cta: { title: 'Ready to send your work from one coast to the other?', text: 'Tell us what you make and where you want to ship it. We will reply by email or WhatsApp and suggest a first step.' },

  faq: [
    { q: 'What is included in ecommerce website development for a Canadian store?', a: 'The catalogue and product pages, cart and checkout, payments through a payment provider, tax settings by province, shipping zones and rates, returns and privacy pages, order emails, stock counts, product structured data and testing with real orders before launch.' },
    { q: 'Do I have to charge GST/HST on my online store from the first sale?', a: 'Not always. The Canada Revenue Agency treats a business as a small supplier until its revenue from worldwide taxable supplies passes 30,000 Canadian dollars in one calendar quarter or over four consecutive calendar quarters. You may register voluntarily before then. Ask an accountant about your own dates.' },
    { q: 'Which sales tax do I charge when I ship to another province?', a: 'The CRA says the rate depends on the place of supply. In its example, a laptop delivered in Nova Scotia is taxed at Nova Scotia\'s rate although the seller is in Winnipeg. Provincial sales taxes follow each province\'s own rules, so confirm those with an accountant.' },
    { q: 'What must an online store show a British Columbia customer before payment?', a: 'Consumer Protection BC lists, among other things, the seller\'s legal name, a detailed description, delivery details, an itemized price, taxes and shipping charges, the total price, and the return, exchange, cancellation and refund policies, all provided clearly, at no cost and before the customer enters the contract.' },
    { q: 'Can a customer cancel an online order in British Columbia?', a: 'In certain cases. Examples are when required details were not disclosed or do not match the contract, when no copy of the contract arrives within 15 days, or when goods are not supplied within 30 days of the stated date. The business must then refund without deductions within 15 days.' },
    { q: 'Will my US customers pay duty on a small order?', a: 'They may. Canada\'s Trade Commissioner Service notes that on August 29, 2025 the U.S. suspended its exemption for commercial shipments worth 800 US dollars or less, so Canadian exporters may have to pay duties on parcels that were previously exempt. Ask your carrier how duties are collected.' },
    { q: 'Do order confirmation emails need consent under CASL?', a: 'A message that only confirms or completes a purchase the customer made does not need separate consent, but it must identify your business and include a way to unsubscribe. Newsletters and promotions need consent, so leave the marketing box unticked by default.' },
    { q: 'Is Demo Clay Studio a real business?', a: 'No. Demo Clay Studio is a made-up Vancouver pottery studio. Its online store is a sample we built for this guide, labelled SAMPLE on each screen, and its names, prices, stock counts and shipping rates are invented.' },
  ],

  video: {
    name: 'Made by hand, sent coast to coast: ecommerce website development for Canadian makers',
    description: 'A 29-second film. It opens on an AI-made scene of a potter at her wheel on a small wooden floor floating above the clouds at sunrise, with wrapped parcels drifting down on tiny parachutes, the spoken line "What you make with your hands deserves to travel. Send it from coast to coast." and the on-screen words "Made with your hands." and "Sent from coast to coast." It then shows the shop page, product page and checkout of a sample online store we built for a made-up Vancouver pottery studio, and ends on the TechAuditPros tagline.',
    src: '/assets/videos/blog/ecommerce-website-development-canada.mp4',
    poster: IMG + 'ecc-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-11T10:00:00+05:30',
  },

  related: [
    { tag: 'Service', url: '/ca/website-development/', title: 'Website design and development for Canadian businesses' },
    { tag: 'Guide', url: '/blog/web-development-company-canada/', title: 'Web development company in Canada: when you need one' },
    { tag: 'Guide', url: '/blog/website-designer-near-me-canada/', title: 'Website designer near me: what Canadian owners really need' },
    { tag: 'Guide', url: '/blog/web-design-company-canada/', title: 'Web design company in Canada: what you should get' },
    { tag: 'Service', url: '/ca/seo-services/', title: 'SEO, AEO and GEO for Canadian businesses' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try our ERP demo' },
  ],

  sources: [
    { label: 'Consumer Protection BC: Selling online or over the phone (distance sales contract rules for businesses)', url: 'https://consumerprotectionbc.ca/for-businesses/selling-online-or-over-the-phone' },
    { label: 'Canada Revenue Agency: Charge and collect the GST/HST, which rate to charge', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate.html' },
    { label: 'Canada Revenue Agency: GST/HST calculator (and rates)', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html' },
    { label: 'Canada Revenue Agency: When to register for and start charging the GST/HST', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html' },
    { label: 'Competition Bureau Canada: Ordinary selling price', url: 'https://competition-bureau.canada.ca/en/deceptive-marketing-practices/types-deceptive-marketing-practices/ordinary-selling-price' },
    { label: 'Trade Commissioner Service: Resources and tools for Canadian exporters facing U.S. tariffs', url: 'https://www.tradecommissioner.gc.ca/en/market-industry-info/search-country-region/country/canada-united-states-export/us-tariffs/supporting-exporters-through-tariff-challenges.html' },
    { label: 'Canada Border Services Agency: Exporters\' guide to reporting', url: 'https://www.cbsa-asfc.gc.ca/export/guide-eng.html' },
    { label: 'Office of the Privacy Commissioner of Canada: Ten tips for a better online privacy policy and improved privacy practice transparency', url: 'https://www.priv.gc.ca/en/privacy-topics/collecting-personal-information/02_05_d_56_tips2/' },
    { label: 'Google Search Central: Merchant listing (Product, Offer) structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/merchant-listing' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Demo Clay Studio is a made-up business; its sample online store was built by us for this guide on 11 December 2026, and its names, prices, stock counts and shipping rates are invented. Canadian rules are linked to their official sources above; this guide is not legal or tax advice.',
};
