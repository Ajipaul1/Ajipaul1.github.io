'use strict';
// Target: "ecommerce seo agency" in the UK (4,400 a month, difficulty 25), numbers of 8 Dec 2026 from the owner's keyword research.
// UK SEO set, page 1. Angle: judge the agency by the work on six kinds of shop page, with a first-90-days planner,
// the product data Google wants, and the UK ban on fake reviews. Not repeated here: the general method for product and
// category pages (older guide /blog/ecommerce-seo-strategy/, linked) and checkout rules (/blog/ecommerce-website-development-company-uk/).
// Every rule below was read at developers.google.com, support.google.com and gov.uk on 23 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/ecommerce-seo-agency-uk/';

const SIZE = {
  s: ['Under 100', 'With under 100 products, nobody needs a clever system. A person writes every page, starting with your ten best sellers.'],
  m: ['100 to 2,000', 'With 100 to 2,000 products, repair the page template once so that every product gains, then write the categories by hand.'],
  l: ['More than 2,000', 'With more than 2,000 products, begin with waste: filter, sort and search pages that hand Google thousands of near-copies.'],
};
const HURT = {
  f: ['People do not find us', [
    'List what Google has stored from your shop. Mark the pages that are missing and the pages that should not be there.',
    'Rename products and categories in the words buyers type. Add two helpful sentences to each category.',
    'Send complete product data: price with VAT, stock, delivery and returns. Ask suppliers and local press for the first links.',
  ], 'A list of pages with the date each one was changed.'],
  c: ['They see us but do not click', [
    'Rewrite the titles of the twenty pages that are shown most: what it is, one reason to choose it, your name.',
    'Get price, stock, delivery and returns to appear beside your result, from product data that matches the page.',
    'Show real reviews and mark the rewarded ones. Compare clicks for every hundred showings with month one.',
  ], 'Showings and clicks for those twenty pages, from Search Console in your own account.'],
  b: ['They click but do not buy', [
    'Open the five busiest landing pages on a phone. Put price, stock and delivery date where nobody has to scroll.',
    'Give every sold-out product a return date and a nearest alternative. Remove the dead ends.',
    'Answer the questions that become emails: size, care, returns. Then buy something yourself and time it.',
  ], 'Orders that began with a search, not only visits.'],
};
const TOOL = `
<style>
.pl{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.pl-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .pl-q b{ display:block; margin-bottom:10px; }
.pl-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .pl-o{ grid-template-columns:repeat(3,1fr); } }
.pl-o button{ min-height:48px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.pl-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .pl-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.pl-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .pl-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.pl-r p{ margin:10px 0 0; } .pl-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.pl-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .pl-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
.pl-r p.pf{ padding-top:12px; border-top:1px solid #2b506e; } .pl-r p.pf strong{ color:#fff; }
</style>
<div class="pl" id="pl">
  <div class="pl-q"><b id="pl-a">How many products do you sell?</b><div class="pl-o" role="group" aria-labelledby="pl-a">${Object.keys(SIZE).map((k) => `<button type="button" data-g="s" data-k="${k}" aria-pressed="false">${SIZE[k][0]}</button>`).join('')}</div></div>
  <div class="pl-q"><b id="pl-b">What hurts most today?</b><div class="pl-o" role="group" aria-labelledby="pl-b">${Object.keys(HURT).map((k) => `<button type="button" data-g="h" data-k="${k}" aria-pressed="false">${HURT[k][0]}</button>`).join('')}</div></div>
  <div class="pl-r" id="pl-r" aria-live="polite"><b class="t">Two answers, three months of work.</b><p>Choose one in each row.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('pl'), out = document.getElementById('pl-r'), S = ${JSON.stringify(Object.fromEntries(Object.keys(SIZE).map((k) => [k, SIZE[k][1]])))}, H = ${JSON.stringify(Object.fromEntries(Object.keys(HURT).map((k) => [k, [HURT[k][1], HURT[k][2]]])))}, a = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    if (!a.s || !a.h) { out.innerHTML = '<b class="t">One more answer.</b><p>Choose one in the other row too.</p>'; return; }
    var j = H[a.h][0];
    out.innerHTML = '<b class="t">Your first 90 days.</b><p>' + S[a.s] + '</p><ol>' + j.map(function (x, i) { return '<li><span>Month ' + (i + 1) + '</span>' + x + '</li>'; }).join('') + '</ol><p class="pf"><strong>Ask to see:</strong> ' + H[a.h][1] + '</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/ecommerce-seo-agency-uk/',
  title: 'Ecommerce SEO Agency UK: What Good Work Looks Like',
  description: 'How to judge an ecommerce SEO agency in the UK: six kinds of shop page, a 90-day planner. Try 2 weeks of real SEO work first, no card.',
  h1: 'Ecommerce SEO agency in the UK: what good work looks like',
  lede: 'An online shop is not one website. It is six kinds of page, and each kind fails in its own way. A good ecommerce SEO agency can tell you which kind it worked on this month, what changed, and why. This guide shows what to expect, page by page, with the UK rules where they apply.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Ecommerce SEO agency in the UK: a shop owner runs along a Lake District lane at golden hour with a parcel for a customer.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What does an ecommerce SEO agency do?', 'Should we delete sold-out product pages?', 'Are fake reviews illegal in the UK?', 'Do Google prices need VAT?'],
  llms: 'How to judge an ecommerce SEO agency in the UK by its work on six kinds of shop page (category, product, colour and size choices, sold out, sale and season, filters), a planner for the first 90 days by shop size and main problem, the product data Google can show beside a result (price with VAT for UK listings, stock, delivery, returns), the UK ban on fake reviews and concealed rewarded reviews (CMA guidance CMA208, April 2025), questions to ask an agency based on Google\'s own advice, and three sample screens for a made-up Kendal wool shop',

  hubPic: { src: IMG + 'esu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'esu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in a green jumper running along a Lake District lane at golden hour with a parcel tied in green ribbon, a border collie beside her.',
    caption: 'An AI-made picture. Carrying the parcel to the van is the easy part. First a buyer has to find the shop.' },

  answerHtml: `
<p><span class="tag">Short answer</span>An ecommerce SEO agency helps an online shop get found in Google and in AI answers, and helps the visit end in an order. Good work is visible: category pages with useful words, product names buyers actually type, sold-out pages that stay open, product data that shows price, stock, delivery and returns, and honest reviews. Ask for a dated list of changes every month. Nobody can guarantee first place, and in the UK fake reviews have been banned since April 2025.</p>`,

  sections: [
    {
      id: 'six-pages', toc: 'Six kinds of page', h2: 'What does an ecommerce SEO agency do, page by page?',
      html: `
<p>Ask any agency one thing before you sign: "Which pages will you touch first, and what will be different afterwards?" A clear answer sounds like the right-hand column below.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Kind of page</th><th scope="col">What usually goes wrong</th><th scope="col" class="us">What good work looks like</th></tr></thead>
<tbody>
<tr><th scope="row">Category, such as "wool throws"</th><td>A grid of pictures and almost no words</td><td class="us">Two or three useful sentences, clear sub-groups and links to the best sellers</td></tr>
<tr><th scope="row">Product</th><td>The maker's text, copied by fifty other shops</td><td class="us">Your own words, the plain name buyers type, size, care and delivery</td></tr>
<tr><th scope="row">Colour and size choices</th><td>Each choice sits behind a # in the address, which Google ignores</td><td class="us">One address per product, or readable ones such as ?colour=green, with one main version named</td></tr>
<tr><th scope="row">Sold out</th><td>The page is deleted and visitors meet an error</td><td class="us">The page stays, says when the item returns and offers the nearest thing</td></tr>
<tr><th scope="row">Sale and season</th><td>A new address every year, starting from nothing</td><td class="us">One address kept all year and refreshed each season</td></tr>
<tr><th scope="row">Filters and sorting</th><td>Thousands of near-copies for Google to wade through</td><td class="us">Session and tracking codes kept out of links, filter pages kept out of the way</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Two of these lines come straight from Google's guide to web addresses for shops: it does not use the part after a # when it stores pages, and it asks shops not to link to temporary codes such as session numbers. The rest is craft. For the method behind product and category pages, read our <a href="/blog/ecommerce-seo-strategy/">ecommerce SEO strategy guide</a>.</p>`,
    },
    {
      id: 'ninety-days', toc: 'Your first 90 days', h2: 'What should the first 90 days look like for your shop?',
      html: `
${TOOL}
<p>The order matters more than the speed. A shop that nobody finds does not need a prettier button yet, and a shop with plenty of visitors does not need more of them until the pages sell. Your answers stay in your browser.</p>`,
    },
    {
      id: 'product-data', toc: 'Product data', h2: 'What must Google be told about each product?',
      html: `
<p>Google can show more than a blue link for a shop. Its guide for merchants says a listing can carry the price, whether the item is in stock, and delivery and returns information. It takes these from product data: a short, hidden description of each product that your shop software writes into the page, or sends as a list.</p>
<ul class="rwx-checks">
<li><strong>The plain name</strong><span>"Grey wool throw, 150 by 200 cm" tells a buyer and a machine the same thing. "Skye 04" tells neither.</span></li>
<li><strong>The price, with VAT</strong><span>For UK listings, Google's rules say VAT belongs inside the price. It should be the same total that the page shows.</span></li>
<li><strong>Stock, kept honest</strong><span>In stock, sold out, or back on a date. If the data says yes and the page says no, the buyer blames you.</span></li>
<li><strong>Delivery</strong><span>What it costs and how long it takes, for the places you really send to.</span></li>
<li><strong>Returns</strong><span>How many days, and who pays for the journey back.</span></li>
</ul>
<p>This is dull work, and it is where many shops win. A result that already shows the price and "in stock" answers two questions before the click. The price rules themselves are in our guide to <a href="/blog/ecommerce-website-development-company-uk/">building a UK shop from the pay button backwards</a>.</p>`,
    },
    {
      id: 'reviews', toc: 'Reviews and the law', h2: 'What do UK rules say about reviews?',
      html: `
<p>Stars beside a product bring clicks, so reviews became something agencies offer to "sort out". Be careful here. Changes to UK consumer law in April 2025 banned three things, and the Competition and Markets Authority has written them down plainly:</p>
<ol class="rwx-steps">
<li><strong>Fake reviews.</strong> They look or claim to be genuine and are not.</li>
<li><strong>Hidden rewards.</strong> A review given for money, a discount or a gift, which does not say so.</li>
<li><strong>Misleading totals.</strong> An average score built on reviews like those.</li>
</ol>
<p>The guidance also says that a business which publishes reviews has to take reasonable steps to prevent and remove such content, and should publish a policy that prohibits fake reviews. Writing them, or paying somebody else to write them, is not allowed.</p>
<p>So the honest offer from an agency is small and practical: an email that asks every buyer for a review, a clear mark on rewarded ones, a short policy on your site, and no deleting of the unhappy ones. Google adds its own warning to businesses: you are responsible for what the companies you hire do in your name.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: one month of work for a small wool shop',
      html: `
<p>Demo Fellside Throws is a shop in Kendal that we made up. Ruth sells forty-two wool throws, woven a few miles away. Her best seller is sold out for half of every winter, and that page used to vanish with the stock. Every screen says SAMPLE, and the numbers on them are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}esu-desk.webp" alt="Sample work log for a made-up Kendal wool shop: six dated changes in one month, each with the page it touched, and the plan for next month." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}esu-tab.webp" alt="Sample product data check on a tablet: six throws, with ticks for name, price with VAT, stock, delivery and returns, and one warning where the page and the data disagree." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}esu-phone.webp" alt="Sample product page on a phone: a grey throw is sold out, the page says it is back on Monday 15 March, offers to send a reminder and shows the nearest throw in stock." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The work log is the thing to ask any agency for: a date, a page and a plain sentence. The phone shows a sold-out page that still does its job.</figcaption>
</figure>
<p>Nothing on these screens is clever. A log, a table of ticks and a page that refuses to disappear. That is what a month of ecommerce SEO looks like when it is done properly, and it is easy to check.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}esu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/ecommerce-seo-agency-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four search fixes for UK online shops in 15 seconds: name products the way buyers search, keep sold-out pages open, give Google price, stock and returns, and never use fake reviews. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask an ecommerce SEO agency?',
      html: `
<p>Google publishes its own advice on hiring an SEO. The first four questions follow it. The last two are for shops.</p>
<ol class="rwx-checks">
<li><strong>"Can you show us earlier work, and may we speak to that client?"</strong><span>A happy client will give you ten minutes.</span></li>
<li><strong>"What do you expect to happen, by when, and how will you measure it?"</strong><span>Listen for orders and clicks, not only positions.</span></li>
<li><strong>"Will you tell us every change you make, and why?"</strong><span>This is the monthly log. No log, no agency.</span></li>
<li><strong>"May we give you reading access first?"</strong><span>For a first check, Google suggests reading access to Search Console, not the right to change things.</span></li>
<li><strong>"What will you do with our sold-out pages?"</strong><span>If the answer is "delete them", keep looking.</span></li>
<li><strong>"Who writes the product words, and who approves them?"</strong><span>You know the product. They know the search. Both names belong on the plan.</span></li>
</ol>
<p>And three warning signs, also from Google: a promise of first place, a "special relationship" with Google, and secrecy about the method. In Google's words, "No one can guarantee a #1 ranking on Google."</p>
<p>If you are still deciding what kind of help you need, our plain guide to <a href="/blog/what-are-seo-services-uk.html">what SEO services include in the UK</a> comes first, and <a href="/blog/how-long-does-seo-take-uk.html">how long SEO takes</a> answers the question every owner asks next.</p>`,
    },
    {
      id: 'ai-answers', toc: 'AI answers', h2: 'Do AI answers change the work?',
      html: `
<p>Less than the headlines suggest. An AI assistant that recommends a grey wool throw has read the same pages and the same product data as Google. It prefers shops that state plain facts in full sentences: what the thing is made of, how big it is, what delivery costs, how returns work.</p>
<p>So the list above is also the list for AI answers, which people call AEO and GEO. Add a short block of questions and answers to your best product pages, written the way customers ask them. Be wary of anybody who sells a secret method. Google's advice is to check such claims against its own published guidance. Our <a href="/blog/aeo-and-geo-explained.html">AEO and GEO guide</a> explains the two words without the fog.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Ecommerce SEO with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no UK office, and we say so first. We work with UK shops online, by video call, WhatsApp and email. Kochi is five and a half hours ahead of London in winter and four and a half in summer, so a note you send at closing time is read at the start of our day.</p>
<p>We work in the order of this guide: what Google has stored, then names and category words, then product data, then the pages that sell. Your accounts stay in your name and we are added as users. We do not write reviews and we do not promise positions. Each month you get one page that lists what was done, with the numbers from your own accounts. Because we also build shops and the software behind them, the same team can repair the template the pages sit on.</p>
<p>You can see the service on our <a href="/uk/seo-services/">SEO page for UK businesses</a>, read <a href="/uk/seo-pricing/">what it costs</a>, or begin with <a href="/seo-free-trial/">two weeks of real work</a> before you decide.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us one product page.', text: 'Your best seller, or the one that should be. We reply by email or WhatsApp with the first three things we would change on it.' },

  faq: [
    { q: 'What does an ecommerce SEO agency do?', a: 'It helps an online shop get found in search and in AI answers, and helps visits end in orders. The work covers category and product pages, product data such as price and stock, sold-out and seasonal pages, the tidy handling of filters, and honest reviews. You should receive a dated list of changes every month.' },
    { q: 'How long does ecommerce SEO take to work?', a: 'Small repairs can show within weeks, once Google has read the pages again. Steady growth in orders takes months, and nobody can promise a date. Ask for the monthly list of changes, so that you can see the work while you wait for the result.' },
    { q: 'Can an agency guarantee first place on Google?', a: 'No. Google itself says that nobody can guarantee a number one ranking, and it tells businesses to avoid anybody who promises one or claims a special relationship with Google.' },
    { q: 'Are fake reviews illegal in the UK?', a: 'Yes. Changes to UK consumer law in April 2025 banned fake reviews, reviews that hide a reward, and misleading review totals. A business that publishes reviews must take reasonable steps to prevent and remove them, and should publish a policy that prohibits fake reviews.' },
    { q: 'Should we delete the page of a sold-out product?', a: 'Usually not. Keep the page, say when the item returns, offer the nearest alternative and let people ask for a reminder. Remove a page only when the product is gone for good, and then send visitors to the closest category.' },
    { q: 'Do product prices shown in Google need to include VAT?', a: 'For UK listings, yes. Google\'s product data rules say to include VAT in the price for every country except the United States and Canada. The price in the data should be the same total that your product page shows.' },
    { q: 'Is Demo Fellside Throws a real shop?', a: 'No. We invented the shop, its owner and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four search fixes for UK online shops, in 15 seconds',
    description: 'A 15-second film for UK online shops with four search fixes on screen: name products the way buyers search, keep sold-out pages open, give Google the price, stock and returns, and never use fake reviews, which UK law has banned since April 2025.',
    src: '/assets/videos/blog/ecommerce-seo-agency-uk.mp4',
    poster: IMG + 'esu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T15:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/ecommerce-seo-strategy/' },
    { tag: 'Guide', url: '/blog/ecommerce-website-development-company-uk/' },
    { tag: 'Guide', url: '/blog/what-are-seo-services-uk.html' },
    { tag: 'Guide', url: '/blog/how-long-does-seo-take-uk.html' },
    { tag: 'Service', url: '/uk/seo-services/', title: 'SEO, AEO and GEO for UK businesses' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'Google Search Central: Best practices for ecommerce sites in Google Search', url: 'https://developers.google.com/search/docs/specialty/ecommerce' },
    { label: 'Google Search Central: Merchant listing structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/merchant-listing' },
    { label: 'Google Search Central: Designing a URL structure for ecommerce sites', url: 'https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites' },
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Merchant Center Help: Price attribute', url: 'https://support.google.com/merchants/answer/7052112?hl=en-GB' },
    { label: 'Competition and Markets Authority: Fake reviews, CMA208 (April 2025)', url: 'https://www.gov.uk/government/publications/fake-reviews-cma208' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Fellside Throws is invented, and so are the numbers on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
