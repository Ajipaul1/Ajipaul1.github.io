'use strict';
// Target: "ecommerce website development" (Australia, 1.6K a month, difficulty 33, from the owner's keyword research) with
// "ecommerce web design company". Post 8 of the approved Australia set; third of the website design posts.
// Ranking pages read first (10 Dec 2026): two paid directories of Australian ecommerce developers (long lists of firms
// with filters, review scores, hourly rate bands and sponsored places, no guide content), an offshore agency's landing
// page with platform price bands, and one long Australian agency guide (about 4,000 words: platforms, features,
// integrations, testing, migration, launch). None covers the Australian rules a store must follow at the checkout (total
// price, GST, the card surcharge change of 1 October 2026, refunds and returns), PCI DSS beyond a mention, or shows any
// sample store screens.
// What this page adds: the four kinds of store as a table, a sample online store for a made-up Hobart coffee roaster on
// desktop, tablet and phone, a film, product pages and a checkout that sell, Australian pricing and GST (business.gov.au),
// payments, PCI DSS (PCI SSC) and the surcharge change (business.gov.au, RBA), delivery and returns pages from the
// shopper's side (Consumer Affairs Victoria), stock and accounting connections, a launch checklist and the numbers to
// watch. No prices of ours, no Australian office claim, no competitor or platform names. Different from the Brisbane
// post (homepage design, reviews, accessibility, privacy, spam, domains) and the web development post (design versus
// development, code ownership, services guarantees, website security, handover, pricing models).
// The sample store avoids a GST amount on purpose: coffee for making drinks generally carries no GST (ATO food guidance,
// seen in search results only), so the screens say "includes GST where it applies".
const IMG = '/assets/images/blog/ecommerce-website-development-australia/';

module.exports = {
  url: '/blog/ecommerce-website-development-australia/',
  title: 'Ecommerce Website Development: An Australian Guide',
  description: 'Ecommerce website development in Australia: platforms, payments, GST, a sample store. Get a written plan with a price before you commit.',
  h1: 'Ecommerce website development in Australia: how to build an online store that sells',
  lede: 'Your shop closes at five. A good online store keeps selling all night. This guide walks an Australian business owner through building one: the right kind of store, product pages and a checkout that sell, the Australian rules on prices, payments and refunds, and a launch checklist, with a working sample store to judge it all by.',
  datePublished: '2026-12-11',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Ecommerce website development in Australia, with a smiling coffee roaster packing coffee bags into delivery boxes in a small roastery' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Which kind of online store should I build?', 'Do my prices have to include GST?', 'Can I add a card surcharge?', 'What must my returns page say?'],
  llms: 'how an Australian business can plan ecommerce website development: four kinds of online store (hosted store builder, open-source on your own hosting, headless, fully custom) with who each suits, a sample online store for a made-up Hobart coffee roaster on desktop, tablet and phone, product pages that sell, Australian price display rules (business.gov.au: always show the total price, including all charges and taxes such as GST; optional delivery fees can sit outside it), GST registration at 75,000 Australian dollars turnover and tax invoices, payment gateways and PCI DSS (PCI Security Standards Council), the end of card surcharges from 1 October 2026 (business.gov.au and the Reserve Bank of Australia), a checkout people finish, delivery and returns pages under the consumer guarantees (Consumer Affairs Victoria: same refund rights as a physical shop, major and minor problems, change of mind, no-refund signs, items lost in transit, return postage), connecting the store to stock, accounting or an ERP, a launch checklist, the numbers to measure, and how TechAuditPros works with Australian businesses online from Kochi, India.',

  leadPic: { src: IMG + 'ec-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'Illustration of a smiling coffee roaster in an apron packing plain coffee bags into delivery boxes on a timber bench in a small Hobart roastery, with shelves of coffee bags behind',
    caption: 'An AI-made illustration: the orders came in overnight, and they are packed before the courier calls. A sample online store we built follows below.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Start with how you sell, not with the software. A hosted store builder suits most small shops; open-source, headless or fully custom builds suit bigger or unusual ones. Put your effort into clear product pages, a short checkout and accurate stock. In Australia, show the total price including GST and any compulsory charges, do not add card surcharges (not allowed since 1 October 2026), let your payment provider handle card data under PCI DSS, and write a returns page that respects the consumer guarantees. Test every order path on a phone before launch.</p>`,

  sections: [
    {
      id: 'what-is', toc: 'What it is', h2: 'What is ecommerce website development?',
      html: `
<p>Ecommerce website development is the work of planning, designing, building and testing an online store: the product pages, the cart and checkout, payments, delivery, tax, stock and the pages that set out your terms. You will also see it called ecommerce web development, e-commerce development or online store development. The names differ; the job is the same.</p>
<ol class="rwx-steps">
<li><strong>Discovery</strong>What you sell, who buys it, how it is delivered and which rules apply.</li>
<li><strong>The kind of store</strong>A hosted builder, open-source software, a headless store or a custom build.</li>
<li><strong>Design</strong>The product page, the category page and the checkout, on a phone first.</li>
<li><strong>Build</strong>Products loaded, payments and delivery connected, tax and stock set up.</li>
<li><strong>Testing</strong>Real orders, refunds and emails tried on phones before anyone else sees the store.</li>
<li><strong>Launch and care</strong>Go live, measure, fix the busiest exit, keep the software up to date.</li>
</ol>
<p>The rest of this guide follows that order.</p>`,
    },
    {
      id: 'which-store', toc: 'Which kind of store', h2: 'Which kind of online store should you build?',
      html: `
<p>Ecommerce website development starts with one decision that shapes everything after it: what the store is built on. There are four common routes, and the best one depends on your range, your selling rules and who will look after the store.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Kind of store</th><th scope="col">How it works</th><th scope="col">Suits</th><th scope="col">Watch for</th></tr></thead>
<tbody>
<tr><th scope="row">Hosted store builder</th><td>Store software and hosting rented on a monthly plan, extended with themes and apps</td><td>Most small and growing shops with a standard range</td><td>App and transaction fees that add up, and how easily you can export products, customers and orders</td></tr>
<tr><th scope="row">Open-source store on your own hosting</th><td>Store software installed on hosting you control, extended with plugins</td><td>Owners who want control and have someone to keep it updated</td><td>Security updates, backups and hosting quality become your job</td></tr>
<tr><th scope="row">Headless store</th><td>A store engine runs products and orders; a separate front end shows them</td><td>Brands that want top speed and distinctive design</td><td>Two systems to look after and a higher build cost</td></tr>
<tr><th scope="row">Fully custom build</th><td>Everything written for your business</td><td>Unusual rules, such as trade pricing or made-to-order products</td><td>The longest build and the most testing</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>If a hosted store builder already does most of what you need, start there and spend the difference on photos and marketing. Whichever route you take, settle in writing who owns the store and its data; our guide to <a href="/blog/web-development-company-australia/">hiring a web development company in Australia</a> covers code ownership and handover.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample store', h2: 'See it: a sample online store for a Hobart coffee roaster',
      html: `
<p>To show how the parts fit together, we built a small store for a made-up business, Demo Coffee Roasters in Hobart. It is a sample made for this guide and is marked as one on every screen; its names, orders and figures are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}ec-desk.webp" alt="Sample product page on a desktop for a made-up Hobart coffee roaster: a coffee bag picture, the price shown as a total price, size and grind choices, an add to cart button, a stock count from this week's roast, a delivery estimate for a Hobart postcode and a line about faulty or damaged bags" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}ec-tab.webp" alt="Sample owner dashboard on a tablet: orders today, sales, the share of visits that ordered and carts left; a list of orders to pack before the courier pick-up; roasted stock levels with a low stock alert; abandoned carts with reminders; and connections to accounting, delivery labels and the roast plan" width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}ec-phone.webp" alt="Sample checkout on a phone: a delivery address found as it was typed, three delivery choices with dates and prices, an order summary with items, delivery and a total that includes GST where it applies with no card surcharge, and a pay by card button with guest checkout" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>One order, three screens. The shopper sees the total price and delivery dates before paying, the order lands on the owner's packing list, and the stock count drops on its own. Nobody types the order twice.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}ec-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/ecommerce-website-development-australia.mp4" type="video/mp4" />
  </video>
  <figcaption>About 30 seconds. It opens on an AI-made scene at dusk: plain coffee bags lift off the shelves of a small roastery and fly out of the door like a flock of birds over a harbour town, and one lands gently on a doorstep, with the captions "Shop closes at five?" and "Your online store doesn't." It then shows the sample store on a desktop, a tablet and a phone.</figcaption>
</figure>
<p>Hold any proposal up against these screens. Where is the delivery estimate? Where is the stock count? Does the shopper see the full total before the pay button?</p>`,
    },
    {
      id: 'product-pages', toc: 'Product pages that sell', h2: 'What makes a product page sell?',
      html: `
<p>Shoppers cannot pick up your product, so the page has to answer every question they would ask in a shop.</p>
<ul class="rwx-checks">
<li><strong>Clear photos from several angles</strong><span>Front, back, in use and close up, sized to load quickly on a phone.</span></li>
<li><strong>Easy choices</strong><span>Sizes, colours or grinds as buttons, with the price updating as the shopper chooses.</span></li>
<li><strong>Honest stock levels</strong><span>Connected to your real stock count, so "in stock" always means in stock.</span></li>
<li><strong>A delivery estimate before the cart</strong><span>A date range for the shopper's postcode and the cut-off time for dispatch.</span></li>
<li><strong>Returns in one line</strong><span>A short, accurate line about faulty or damaged items, linked to your full returns page.</span></li>
<li><strong>Details search engines can read</strong><span>Price, availability and product details marked up as structured data, so search engines and AI answers show them correctly.</span></li>
</ul>`,
    },
    {
      id: 'prices-gst', toc: 'Prices and GST', h2: 'How must an Australian online store show its prices?',
      html: `
<p>Pricing is where many new stores slip. business.gov.au puts the rule plainly: <q>If you display or advertise prices, always include the total price.</q> It adds that <q>The total price must include all charges, taxes, duties, levies or fees (such as goods and services tax or airport tax).</q> Optional extras are different: the total <q>doesn't need to include optional charges such as delivery fees.</q></p>
<ul class="rwx-checks">
<li><strong>One clear total on every product</strong><span>A compulsory fee charged on every order, such as a packing fee, belongs in the price shown, not added at the checkout.</span></li>
<li><strong>Part prices only with the total beside them</strong><span>If you show a price in parts, the total price, as a single figure, must be as noticeable as the part price.</span></li>
<li><strong>Delivery shown before payment</strong><span>Delivery can sit outside the product price, but show each choice and its cost before the shopper pays.</span></li>
</ul>
<p>GST is part of that total. business.gov.au describes it as <q>a tax of 10% on most goods, services and other items sold or consumed in Australia</q>, and says you must register once your GST turnover is 75,000 Australian dollars or more. Registered businesses include GST in the price of most goods and services, and their tax invoices must show the GST for each item or state that the total includes GST.</p>
<p>Notice the word "most": GST does not apply to every product. A good store lets you set the tax on each product, so prices and invoices come out right. Set this up with your accountant before launch.</p>
<p class="rwx-hint">This is a checklist for setting up a store, not legal or tax advice. Check your own pricing and GST with an accountant or adviser.</p>`,
    },
    {
      id: 'payments', toc: 'Payments and surcharges', h2: 'How should an online store take payments?',
      html: `
<p>Most stores take cards through a payment gateway, a service that collects card details in a secure form and pays the money into your bank account. Card data has its own security standard. The PCI Security Standards Council says PCI DSS <q>provides a baseline of technical and operational requirements designed to protect payment account data</q>, and that it applies to entities that store, process or transmit cardholder data, which <q>includes all entities involved in payment card processing</q>. For a small store, the simplest path is to keep card numbers off your own website by using the gateway's hosted payment page or secure card fields, then ask your provider what it needs from you.</p>
<p>Card surcharges changed in 2026. business.gov.au says that <q>From 1 October 2026, businesses can no longer apply surcharges to card payments</q>, covering the main debit and credit card networks. The Reserve Bank of Australia adds that <q>Businesses can continue to offer discounts for particular payment methods.</q> Two jobs follow for an online store:</p>
<ul class="rwx-checks">
<li><strong>Switch off any automatic card surcharge</strong><span>business.gov.au asks businesses to make sure systems that automatically apply card surcharges have been updated. Check the checkout, the payment plugin and the order emails.</span></li>
<li><strong>Keep other compulsory fees inside the total</strong><span>The surcharge changes do not apply to booking or service fees, but a compulsory fee still has to be part of the total price you show.</span></li>
</ul>`,
    },
    {
      id: 'checkout', toc: 'A checkout people finish', h2: 'How do you build a checkout people actually finish?',
      html: `
<p>Every extra step is a chance for a shopper to leave. Aim for no surprises, little typing and a clear total before the pay button.</p>
<ul class="rwx-checks">
<li><strong>Guest checkout</strong><span>Let people pay without an account, and offer to save their details afterwards.</span></li>
<li><strong>Few steps, shown as progress</strong><span>Details, delivery, payment, with a bar that shows how close they are.</span></li>
<li><strong>Australian address lookup</strong><span>Suggest the address as the shopper types, with suburb, state and postcode filled in.</span></li>
<li><strong>Delivery choices with dates</strong><span>Standard, express and pick-up if you offer it, each with a price and an expected date.</span></li>
<li><strong>No new charges on the last screen</strong><span>Items, delivery and the total, shown before payment.</span></li>
<li><strong>Clear error messages</strong><span>Say what to fix in plain words, without clearing the form.</span></li>
</ul>
<p>A reminder email can bring back some shoppers who leave, but ask before you email: our <a href="/blog/web-design-company-brisbane/">Brisbane web design guide</a> covers the consent and unsubscribe rules for marketing emails.</p>`,
    },
    {
      id: 'delivery-returns', toc: 'Delivery and returns', h2: 'What should your delivery and returns pages say?',
      html: `
<p>Shoppers read these pages before they buy, and the Australian Consumer Law decides much of what goes on them. Consumer Affairs Victoria puts it simply: people buying from an Australian online business <q>have the same refund rights as they do when buying from a physical shop.</q></p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Situation</th><th scope="col">What the shopper is entitled to</th><th scope="col">What your page should say</th></tr></thead>
<tbody>
<tr><th scope="row">A major problem</th><td>Reject the product and choose a refund or replacement, or keep it and be compensated for any drop in value</td><td>How to tell you, and that you will put it right</td></tr>
<tr><th scope="row">A minor problem</th><td>The store chooses whether to repair it within a reasonable time, replace it or refund it</td><td>What you usually offer, and how quickly</td></tr>
<tr><th scope="row">Lost or damaged on the way</th><td>The seller resolves issues with the post or courier; if a paid-for product is never supplied, the shopper is entitled to a refund</td><td>Contact us, not the courier</td></tr>
<tr><th scope="row">Change of mind</th><td>No automatic right to return, but a store must keep to its own policy if it has one</td><td>Your policy: time limit, condition and who pays postage</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Leave "no refund" wording off your store. Consumer Affairs Victoria lists signs such as "No refund" and "No refunds after seven days" as generally against the law, and says this <q>also applies to an online store's refunds and returns policy.</q> "No refunds will be given if you have simply changed your mind" is acceptable. On postage, its general rule is that the shopper covers the initial cost of posting back a faulty item and can recover reasonable costs once the fault is confirmed.</p>
<p class="rwx-hint">This is a guide to writing store pages, not legal advice. Your state or territory consumer agency can answer questions about your own policies.</p>`,
    },
    {
      id: 'stock-orders', toc: 'Stock, orders and accounts', h2: 'How do stock, orders and accounting fit together?',
      html: `
<p>A store that sells well creates work: packing, labels, stock counts, refunds and bookkeeping. Plan the connections at the start, while they are cheap to add.</p>
<ul class="rwx-checks">
<li><strong>One stock count</strong><span>Sales in a shop, at markets and online all reduce the same number.</span></li>
<li><strong>Low stock alerts</strong><span>A warning before something sells out, like the decaf alert in the sample.</span></li>
<li><strong>Orders straight to accounting</strong><span>Each sale, refund and fee sent to your accounting software, with tax set per product.</span></li>
<li><strong>Labels and tracking</strong><span>Printed from the order, with tracking sent to the shopper automatically.</span></li>
</ul>
<p>When the store is one part of a bigger operation, such as a wholesaler, a warehouse or a business that makes its own products, it can connect to an ERP: one system for stock, purchasing, orders and accounts. Click through a working example in our <a href="/demo/tyre-erp/">ERP demo</a>.</p>`,
    },
    {
      id: 'launch', toc: 'Launch and measure', h2: 'Launch checklist for an Australian online store',
      html: `
<ol class="rwx-steps">
<li><strong>Products complete</strong>Photos, choices, delivery weight, stock and the right tax setting on every product.</li>
<li><strong>Prices checked</strong>Total prices everywhere, compulsory fees included, no card surcharge in the checkout.</li>
<li><strong>Policies published</strong>Delivery, returns, privacy and terms, linked from the footer and the checkout.</li>
<li><strong>Payments tested</strong>Real orders placed, refunded and traced to the bank account.</li>
<li><strong>Every order path tried on phones</strong>Guest and account checkout, each delivery choice, a discount code and a declined card.</li>
<li><strong>Emails read on a phone</strong>Confirmation, dispatch with tracking, refund and password reset.</li>
<li><strong>Security basics</strong>A second login step for every admin, backups running, software up to date.</li>
<li><strong>Tracking on</strong>Purchases recorded in analytics with the order value from the first day.</li>
</ol>
<p>Once the store is live, watch a small set of numbers every week:</p>
<ul class="rwx-checks">
<li><strong>Orders and sales</strong><span>Compared with the same period before.</span></li>
<li><strong>Conversion rate</strong><span>The share of visits that end in an order. Watch the trend, not one day.</span></li>
<li><strong>Average order value</strong><span>Total sales divided by orders. Bundles can lift it.</span></li>
<li><strong>Abandoned carts</strong><span>Where shoppers leave the checkout. Fix the busiest exit first.</span></li>
<li><strong>Repeat customers</strong><span>For products people use up, such as coffee, this is where a store grows.</span></li>
</ul>`,
    },
    {
      id: 'seo-built-in', toc: 'SEO in the build', h2: 'How do you build SEO into ecommerce development?',
      html: `
<p>An online store is found one product and one category at a time, so search has to be part of the build, not a job for later. Google publishes its own <a href="https://developers.google.com/search/docs/specialty/ecommerce" target="_blank" rel="noopener">guidance for ecommerce sites</a>; these are the points that matter most during development.</p>
<ul class="rwx-checks">
<li><strong>One address per product and category</strong><span>Short, readable and stable. Filters for size or colour should not create thousands of near-copies of the same page.</span></li>
<li><strong>A title and description for every page</strong><span>Written from what shoppers type, and editable by you without a developer.</span></li>
<li><strong>Product data search engines can read</strong><span>Name, price, stock and reviews marked up as structured data, so they can show in results.</span></li>
<li><strong>Sold-out products handled on purpose</strong><span>Keep the page and say when it is back, or send shoppers to the nearest match. Do not simply delete it.</span></li>
<li><strong>Links between related products and guides</strong><span>Category to product, product to its care guide, guide back to the category.</span></li>
<li><strong>Fast pages on a phone</strong><span>Compressed photos at the size shown, and no script the checkout does not need.</span></li>
</ul>
<p>Our guide to <a href="/blog/seo-friendly-web-design-guide/">SEO website design</a> covers page layout and speed in detail, and our <a href="/blog/ecommerce-seo-strategy/">ecommerce SEO strategy</a> guide covers product and category pages after launch.</p>`,
    },
    {
      id: 'moving-store', toc: 'Moving an old store', h2: 'How do you move an existing online store without losing sales?',
      html: `
<p>Many ecommerce projects are not new stores but moves from one platform to another. The risk in a move is not the new design. It is lost addresses, lost records and customers who cannot sign in.</p>
<ol class="rwx-steps">
<li><strong>Export everything first</strong>Products, photos, customers, orders, reviews and discount codes, saved somewhere safe.</li>
<li><strong>Keep the page addresses, or redirect each one</strong>Every old product and category address should lead to its new page, so search results and saved links keep working.</li>
<li><strong>Plan the customer accounts</strong>Passwords often cannot be moved between platforms. Tell customers before launch that they may need to set a new one.</li>
<li><strong>Carry over reviews and order history</strong>Shoppers trust the first, and your support team needs the second.</li>
<li><strong>Test with real orders</strong>Each payment method, each delivery choice and a refund, before the switch.</li>
<li><strong>Switch at a quiet time</strong>Then watch orders, search visits and error pages closely for the first month.</li>
</ol>`,
    },
    {
      id: 'choose-developer', toc: 'Choosing a developer', h2: 'How do you choose an ecommerce website developer in Australia?',
      html: `
<p>Whether you hire a local studio, a solo ecommerce developer or a team overseas, the same checks apply. Ask for each answer in writing.</p>
<ul class="rwx-checks">
<li><strong>Stores you can buy from</strong><span>Live online stores they built, that you can open on your phone and test up to the payment step.</span></li>
<li><strong>The reason for the platform</strong><span>Why this kind of store suits your range and your rules, not just the one they always use.</span></li>
<li><strong>A written price and what it covers</strong><span>Design, build, product loading, payment and delivery set-up, testing and training, with monthly fees listed separately.</span></li>
<li><strong>Australian rules understood</strong><span>Total prices with GST, no card surcharge at the checkout and returns wording that respects consumer guarantees.</span></li>
<li><strong>Who owns the store and its data</strong><span>The accounts, the design, the code and the customer list should be yours. Our <a href="/blog/web-development-company-australia/">web development hiring guide</a> covers ownership and handover.</span></li>
<li><strong>Care after launch</strong><span>Who applies updates, how fast problems are answered and what it costs.</span></li>
<li><strong>Working hours that overlap with yours</strong><span>A set time each week when you can talk to the person doing the work.</span></li>
</ul>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Australian businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We do not have an Australian office; we work with Australian businesses online, by video call, WhatsApp and email.</p>
<p>Every store starts with a short call about what you sell and how you deliver it. We send a written plan and price, design the key screens, such as the product page and the checkout, for your approval, and build on a private preview link you can test on your own phone. Your business owns the domain, hosting and content. Because we also build ERP systems, including for a tyre distributor and a shipyard, your store can later connect to the stock and accounts behind it. More detail is on our <a href="/au/website-development/">website development page for Australia</a> and our <a href="/website-design/">website design service</a>; getting found in search and AI answers is covered on our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Shop closes at five? Let us build the store that doesn\'t.', text: 'Tell us what you sell and how you deliver it. We will reply by email or WhatsApp and help you take the first step.' },

  faq: [
    { q: 'What does ecommerce website development include?', a: 'Choosing the kind of store, building the product pages, cart and checkout, connecting payments and delivery, setting up tax and stock, writing the delivery and returns pages, testing every order path and launching with tracking in place.' },
    { q: 'Which kind of online store suits a small Australian business?', a: 'A hosted store builder suits most small shops with a standard range. Open-source software on your own hosting gives more control but needs updates and backups; headless and fully custom builds suit brands with unusual needs and a developer on hand.' },
    { q: 'Do prices on my online store have to include GST?', a: 'business.gov.au says you must always include the total price, and the total must include all charges, taxes, duties, levies or fees, such as GST. Optional charges such as delivery fees do not have to be included. GST applies to most goods, not all, so set the tax per product with your accountant.' },
    { q: 'Can I add a card surcharge at my online checkout?', a: 'No. business.gov.au says that from 1 October 2026 businesses can no longer apply surcharges to card payments. The Reserve Bank of Australia notes that businesses can still offer discounts for particular payment methods.' },
    { q: 'Does my online store need to follow PCI DSS?', a: 'The PCI Security Standards Council says PCI DSS applies to entities that store, process or transmit cardholder data, including all entities involved in payment card processing. Ask your payment provider what it needs from you; a hosted payment page keeps card numbers off your website.' },
    { q: 'Do I have to give a refund if a customer changes their mind?', a: 'Not under the consumer guarantees, but if your store offers change-of-mind returns, you must keep to your own policy. Faulty products are different: buyers from an Australian online business have the same refund rights as in a physical shop.' },
    { q: 'Is ecommerce web development the same as online store development?', a: 'Yes. Ecommerce website development, ecommerce web development, e-commerce development and online store development all mean planning, designing, building and testing a website that takes orders and payments.' },
    { q: 'How long does ecommerce website development take?', a: 'It depends on the size of the range and how unusual the selling rules are. A small store on a hosted store builder is the quickest to launch; headless and fully custom builds take the longest. Ask for a written timeline with dates for design, build, testing and launch.' },
    { q: 'How do I choose an ecommerce website developer?', a: 'Ask for live stores you can test on your phone, the reason for the platform they recommend, a written price that lists what is included, proof they know the Australian rules on prices, GST, surcharges and returns, who owns the store and its data, and what care after launch costs.' },
    { q: 'Can I move my existing online store to a new platform?', a: 'Yes. Export products, customers, orders and reviews first, keep or redirect every page address, tell customers they may need to set a new password, test real orders before the switch and watch orders and search visits for the first month.' },
    { q: 'What should I measure after my online store launches?', a: 'Orders and sales, the conversion rate, average order value, abandoned carts and where shoppers leave, and repeat customers.' },
    { q: 'Is Demo Coffee Roasters a real business?', a: 'No. It is a made-up Hobart coffee roaster we built a sample online store for, to show the points in this guide. It is marked as a sample on every screen, and its names, orders and figures are invented.' },
  ],

  video: {
    name: 'Shop closes at five? Your online store doesn\'t: ecommerce for Australian businesses',
    description: 'A 30-second film. An AI-made opening scene at dusk shows plain coffee bags lifting off the shelves of a small roastery and flying out of the door like a flock of birds over a harbour city, landing gently on doorsteps, with the captions "Shop closes at five?" and "Your online store doesn\'t.", then a sample online store we built for a made-up Hobart coffee roaster on a desktop, a tablet and a phone.',
    src: '/assets/videos/blog/ecommerce-website-development-australia.mp4',
    poster: IMG + 'ec-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-11T11:00:00+05:30',
  },

  related: [
    { tag: 'Service', url: '/au/website-development/', title: 'Website development for Australian businesses' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO' },
    { tag: 'Guide', url: '/blog/seo-friendly-web-design-guide/', title: 'SEO website design: a practical guide' },
    { tag: 'Guide', url: '/blog/web-design-company-brisbane/', title: 'Web design company in Brisbane: a buyer\'s guide' },
    { tag: 'Guide', url: '/blog/web-development-company-australia/', title: 'Web development company in Australia: a hiring guide' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try our ERP demo' },
  ],

  sources: [
    { label: 'business.gov.au: Display prices', url: 'https://business.gov.au/legal/fair-trading/display-prices' },
    { label: 'business.gov.au: Register for goods and services tax (GST)', url: 'https://business.gov.au/registrations/register-for-taxes/register-for-goods-and-services-tax-gst' },
    { label: 'business.gov.au: Card payment surcharge changes', url: 'https://business.gov.au/news/card-payment-surcharge-changes' },
    { label: 'Reserve Bank of Australia: Frequently asked questions, removal of card payment surcharges from 1 October 2026', url: 'https://www.rba.gov.au/payments-and-infrastructure/review-of-retail-payments-regulation/2026-03/conclusions-paper/faqs/index.html' },
    { label: 'Google Search Central: Best practices for ecommerce in Google Search', url: 'https://developers.google.com/search/docs/specialty/ecommerce' },
    { label: 'PCI Security Standards Council: PCI DSS', url: 'https://www.pcisecuritystandards.org/standards/pci-dss/' },
    { label: 'Consumer Affairs Victoria: Buying from an Australian business online', url: 'https://www.consumer.vic.gov.au/products-and-services/online-shopping/buying-from-an-australian-seller-online' },
    { label: 'Consumer Affairs Victoria: Refunds, repairs and replacements', url: 'https://www.consumer.vic.gov.au/shopping/refunds-and-returns/refunds-repairs-and-replacements' },
    { label: 'Consumer Affairs Victoria: \'No refund\' signs', url: 'https://www.consumer.vic.gov.au/consumers-and-businesses/products-and-services/business-practices/store-policies/no-refund-signs' },
    { label: 'Consumer Affairs Victoria: Products missing or damaged in transit', url: 'https://www.consumer.vic.gov.au/shopping/refunds-and-returns/problems-with-a-product/items-missing-or-damaged-in-transit' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Demo Coffee Roasters is a made-up business; its sample online store was built by us for this guide on 10 December 2026, and its names, orders and figures are invented. Australian rules are linked to their official sources above; this guide is not legal or tax advice.',
};
