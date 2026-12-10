'use strict';
// Target: "web design company brisbane" (post 5 of the approved Australia set; first of the website design posts the
// owner moved forward on 10 Dec 2026). Ranking pages read first (10 Dec 2026): a paid agency directory with many pages of
// Brisbane listings (reviews, filters, sponsored entries), and local agency homepages (portfolio, office address, reviews).
// What this page adds: an honest buyer's guide, the Australian rules a business website must respect, each with its
// official source (ACCC on online reviews, the Human Rights Commission on digital accessibility, OAIC privacy for small
// business, ACMA unsubscribe rules, auDA com.au eligibility), a fair local-or-remote comparison (Queensland keeps one
// time zone all year), a sample homepage we designed for a made-up Brisbane plumber on desktop and phone, a film,
// questions and red flags. We do not claim a Brisbane office. No competitor names.
const IMG = '/assets/images/blog/web-design-company-brisbane/';

module.exports = {
  url: '/blog/web-design-company-brisbane/',
  title: 'Web Design Company Brisbane: A Buyer\'s Guide | TechAuditPros',
  description: 'Choosing a web design company in Brisbane: what a good site must do, the Australian rules it must follow, a sample design on phone and desktop, and red flags.',
  h1: 'Web design company in Brisbane: how to choose one that gets you found',
  lede: 'Brisbane has hundreds of web design companies, and most of their websites say the same things. This guide helps a Brisbane business owner tell them apart: what a good website must do, the Australian rules it has to respect, a sample homepage you can judge for yourself, and the questions and red flags that matter before you sign.',
  datePublished: '2026-12-10',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web design company in Brisbane, with a smiling plumber reading a new job on his phone beside his van' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'How do I choose a web designer?', 'Who should own my domain?', 'Does my website need to be accessible?', 'What should a homepage show first?'],
  llms: 'how a Brisbane business can choose a web design company: what the website must deliver, a sample homepage for a made-up Brisbane plumber on desktop and phone, the Australian rules a business website must respect (ACCC online reviews, Human Rights Commission digital accessibility guidelines and WCAG level AA, OAIC privacy for small business, ACMA spam and unsubscribe rules, auDA com.au eligibility), local studio versus remote team (Queensland has no daylight saving), questions to ask, red flags and how TechAuditPros works with Brisbane businesses online from Kochi, India.',

  leadPic: { src: IMG + 'bw-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'Illustration of a smiling plumber sitting in the open door of his white van reading a new job on his phone, a timber Queenslander house and a purple jacaranda behind him',
    caption: 'An AI-made illustration: the job came in while he was on the road. A sample homepage we designed follows below.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Choose a Brisbane web design company on what it will deliver, not on how its own website looks. A good one builds a site that works on a phone first, loads fast, makes calling or booking one tap away, has a page for the services and suburbs you cover, and respects Australian rules on reviews, accessibility, privacy and email. Make sure your business owns the domain, the hosting account and the content, ask to click through live sites the company has built, and get a written plan and price before any work begins.</p>`,

  sections: [
    {
      id: 'what-you-get', toc: 'What you should get', h2: 'What should a Brisbane web design company deliver?',
      html: `
<p>A website is not a brochure any more. For most Brisbane businesses it is the place a customer decides to call, book or move on. Whoever builds yours should deliver all of this, in writing:</p>
<ul class="rwx-checks">
<li><strong>Built for phones first</strong><span>Most local searches happen on a phone, often in a hurry. The first screen on a phone should say what you do, where, and how to reach you.</span></li>
<li><strong>One tap to act</strong><span>A call button, a quote or booking form and directions, placed where a thumb can reach them.</span></li>
<li><strong>Pages for your services and suburbs</strong><span>A page for each main service, and clear mention of the suburbs you actually serve, so search engines and AI answers can match you to the right searches.</span></li>
<li><strong>Fast pages</strong><span>Images sized properly and code kept lean, so the site opens quickly on a mobile signal in a car park.</span></li>
<li><strong>Search basics done properly</strong><span>Unique page titles and descriptions, structured data for your business, a sitemap, and a link to your Google Business Profile.</span></li>
<li><strong>Accessible to everyone</strong><span>Readable contrast, proper headings, labelled forms and buttons that work with a keyboard and a screen reader.</span></li>
<li><strong>Tracking that counts enquiries</strong><span>Analytics that show calls, forms and bookings, not only visits.</span></li>
<li><strong>Ownership and a handover</strong><span>Your business owns the domain, the hosting account and the content, with logins handed over at launch.</span></li>
</ul>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a sample homepage for a Brisbane tradie',
      html: `
<p>To show what the list above looks like in practice, we designed a homepage for a made-up business, Demo Plumbing Co., serving Brisbane's north side. It is a sample made for this guide, marked as one on every screen, and it has no reviews because a made-up business has no customers. The photo in it is AI-made.</p>
<figure class="rwx-fig">
  <div class="rwx-devices two">
    <div class="rwx-dev desk"><img src="${IMG}bw-desk.webp" alt="Sample homepage for a made-up Brisbane plumber on a desktop: headline about blocked drains sorted today, call and text a photo buttons, three promises, a photo of a plumber at work and a next free slot card" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}bw-phone.webp" alt="The same sample homepage on a phone, with the headline and buttons stacked and a bar fixed to the bottom of the screen with call and get a quote buttons" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>The first screen answers three questions before any scrolling: what is fixed, where, and how to get help now. On the phone, the call and quote buttons stay fixed at the bottom of the screen.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}bw-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-design-company-brisbane.mp4" type="video/mp4" />
  </video>
  <figcaption>About 30 seconds. It opens on an AI-made scene of a dark street where one shop lights up and the streetlights form a path to its door, then shows the sample homepage on a desktop and a phone.</figcaption>
</figure>
<figure class="rwx-fig">
  <div class="rwx-devices two">
    <div class="rwx-dev desk"><img src="${IMG}bw-desk-quote.webp" alt="Lower part of the sample homepage on a desktop: a list of north side suburbs covered, three steps of how it works, and a quote form with name, mobile, suburb, the problem and an added photo" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}bw-phone-quote.webp" alt="The quote form of the sample homepage on a phone, with fields stacked one above the other and a photo already added" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Suburbs named in plain text, three steps that set expectations, and a short quote form that asks for a photo, so the plumber brings the right parts on the first visit.</figcaption>
</figure>
<p>None of this needs to be fancy. It needs to be clear, quick and honest. Hold any web design company's proposal up against these screens and ask where each piece is.</p>`,
    },
    {
      id: 'australian-rules', toc: 'Australian rules', h2: 'What Australian rules must a business website respect?',
      html: `
<p>A good web design company builds these in without being asked. Each is linked to its official source at the end of this guide.</p>
<ul class="rwx-checks">
<li><strong>Reviews must be genuine</strong><span>The ACCC says businesses must not post fake reviews, and must not suppress or remove genuine negative reviews or edit them to change their meaning. A review section that shows only five-star quotes picked by hand can mislead.</span></li>
<li><strong>Accessible to people with disability</strong><span>The Australian Human Rights Commission's guidelines on equal access to digital goods and services point businesses to the latest version of the Web Content Accessibility Guidelines, at level AA as a minimum, under the Disability Discrimination Act.</span></li>
<li><strong>A privacy policy if the Privacy Act covers you</strong><span>The OAIC explains that most businesses with an annual turnover of 3 million Australian dollars or less are not covered, but some are, such as private health service providers. A contact form still collects personal information, so say plainly what you do with it.</span></li>
<li><strong>Email sign-ups need consent and an easy way out</strong><span>ACMA's spam rules require consent before sending marketing emails or texts, and a working unsubscribe in every message, acted on within five working days.</span></li>
<li><strong>A .com.au domain needs an Australian connection</strong><span>auDA requires a com.au holder to have an Australian presence and be a commercial entity, most often shown with an ABN. Register it in your business's name, not the designer's.</span></li>
</ul>
<p class="rwx-hint">This is a checklist for choosing a web designer, not legal advice. Check your own obligations with an adviser.</p>`,
    },
    {
      id: 'local-or-remote', toc: 'Local or remote?', h2: 'Should you hire a local Brisbane studio or a remote team?',
      html: `
<p>Both can build an excellent website. The right choice depends on how you like to work.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col"></th><th scope="col">Brisbane studio</th><th scope="col">Remote team</th></tr></thead>
<tbody>
<tr><th scope="row">Meetings</th><td>In person if you want them</td><td>Video calls, WhatsApp and email</td></tr>
<tr><th scope="row">Local knowledge</th><td>Knows the suburbs and the market</td><td>Learns it from you and from research</td></tr>
<tr><th scope="row">Choice of skills</th><td>Limited to who is in the city</td><td>Wider, including software and search skills under one roof</td></tr>
<tr><th scope="row">Time difference</th><td>None</td><td>Depends on the country; plan the overlap</td></tr>
<tr><th scope="row">What to check</th><td>Live sites they built, who does the work</td><td>Live sites they built, how they communicate, who owns what</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>One local detail helps with remote work: Queensland does not use daylight saving, so Brisbane's time difference with any other place stays the same all year. Brisbane is four and a half hours ahead of India, so a Kochi morning is a Brisbane afternoon, every month of the year.</p>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'Ten questions to ask a web design company before you sign',
      html: `
<ol class="rwx-checks">
<li><strong>Can I click through three live sites you built?</strong><span>Live links, not only pictures, and ideally for businesses like yours.</span></li>
<li><strong>Who will own the domain, the hosting and the content?</strong><span>The answer should be your business, in writing.</span></li>
<li><strong>What will the first screen show on a phone?</strong><span>Ask for a sketch before design starts.</span></li>
<li><strong>How will you make it fast?</strong><span>Ask them to open one of their live sites on your phone in front of you.</span></li>
<li><strong>How do you check accessibility?</strong><span>Which guidelines, at which level, and who tests it.</span></li>
<li><strong>What search work is included at launch?</strong><span>Titles, descriptions, structured data, a sitemap and a Google Business Profile link.</span></li>
<li><strong>Who writes the words?</strong><span>And who checks that every claim on the site is true.</span></li>
<li><strong>Can I edit text and photos myself?</strong><span>Without paying for every small change.</span></li>
<li><strong>What happens after launch?</strong><span>Updates, backups, fixes, and how fast they reply.</span></li>
<li><strong>If we part ways, what do I take with me?</strong><span>Files, logins and the domain, with no fee to release them.</span></li>
</ol>`,
    },
    {
      id: 'red-flags', toc: 'Red flags', h2: 'Red flags when choosing a web design company',
      html: `
<ul>
<li><strong>A promise of the number one spot on Google.</strong> Nobody controls the rankings, so nobody can promise them.</li>
<li><strong>The domain registered in their name.</strong> If the relationship ends, you may lose your own address.</li>
<li><strong>No live sites to click.</strong> Pictures of designs prove less than working websites.</li>
<li><strong>A template sold as custom.</strong> Templates are fine if the price says so; ask which one it is.</li>
<li><strong>Hosting you cannot leave.</strong> Locked platforms with no export make every future change their decision.</li>
<li><strong>An offer to write reviews for you.</strong> That is exactly what the ACCC warns against.</li>
<li><strong>A very low price tied to a long contract.</strong> Add up every month of the contract before you compare.</li>
</ul>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros builds websites for Brisbane businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We do not have a Brisbane office; we work with Brisbane businesses online, by video call, WhatsApp and email, across the four and a half hour gap.</p>
<p>Every site starts with a short call about your customers and how they reach you. We send a written plan and price, design the first screen on phone and desktop for your approval, then build on a private preview link you can check at any time. Your business owns the domain, hosting and content from day one. Because we also build software and do search work, the site can grow into bookings, quotes or a full system later. More detail is on our <a href="/au/website-development/">website development page for Australia</a> and our <a href="/website-design/">website design service</a>; search work is covered on our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Want to be the shop that lights up? Let us build it.', text: 'Tell us about your business and the customers you want to reach. We will reply by email or WhatsApp and help you take the first step.' },

  faq: [
    { q: 'How do I choose a web design company in Brisbane?', a: 'Judge it on what it will deliver: a phone-first, fast site with one-tap calling or booking, pages for your services and suburbs, accessibility and search basics. Click through live sites it has built, make sure your business will own the domain, hosting and content, and get a written plan and price first.' },
    { q: 'Do I need a Brisbane-based web designer?', a: 'Not necessarily. A local studio can meet in person and knows the market; a remote team can offer a wider mix of skills. Queensland does not use daylight saving, so the time difference with a remote team stays the same all year.' },
    { q: 'Who should own my website domain?', a: 'Your business. auDA requires a com.au holder to have an Australian presence and be a commercial entity, usually shown with an ABN, and the domain should be registered in your business\'s name, not the designer\'s.' },
    { q: 'Does my business website have to be accessible?', a: 'The Australian Human Rights Commission\'s guidelines on equal access to digital goods and services point businesses to the latest Web Content Accessibility Guidelines at level AA as a minimum, under the Disability Discrimination Act.' },
    { q: 'Can I show customer reviews on my website?', a: 'Yes, if they are genuine. The ACCC says businesses must not post fake reviews or suppress or edit genuine negative reviews to change their meaning.' },
    { q: 'Does my small business website need a privacy policy?', a: 'The OAIC explains that most businesses with an annual turnover of 3 million Australian dollars or less are not covered by the Privacy Act, but some are. Even when not required, saying plainly what you do with details from your contact form builds trust.' },
    { q: 'What should the first screen of a homepage show?', a: 'What you do, where you do it and how to get in touch, with a call or booking button that works with one tap on a phone.' },
    { q: 'Is the sample homepage in this guide a real business?', a: 'No. Demo Plumbing Co. is a made-up business we designed a homepage for, to show the points in this guide. It is marked as a sample on every screen and shows no reviews.' },
  ],

  video: {
    name: 'Hard to find? Not any more: web design for Brisbane businesses',
    description: 'A 30-second film. An AI-made opening scene shows a dark subtropical street at dusk where one small shop lights up and the streetlights switch on one by one, forming a path that leads people to its door, then a sample homepage we designed for a made-up Brisbane plumber on a desktop and a phone.',
    src: '/assets/videos/blog/web-design-company-brisbane.mp4',
    poster: IMG + 'bw-video-poster.jpg',
    duration: 'PT30S',
    uploadDate: '2026-12-10T22:00:00+05:30',
  },

  related: [
    { tag: 'Service', url: '/au/website-development/', title: 'Website development for Australian businesses' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO' },
    { tag: 'Guide', url: '/blog/web-design-company-near-me-usa/', title: 'Five checks before you hire a web design company' },
    { tag: 'Guide', url: '/blog/erp-software-australia/', title: 'ERP software in Australia: a buyer\'s guide' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try our ERP demo' },
  ],

  sources: [
    { label: 'ACCC: Online reviews for products and services (business guidance)', url: 'https://www.accc.gov.au/business/advertising-and-promotions/online-reviews-for-product-and-services' },
    { label: 'Australian Human Rights Commission: Guidelines on equal access to digital goods and services', url: 'https://humanrights.gov.au/resource-hub/resources-for-organisations-businesses/disability-resources-employers/guidelines-equal-access-digital-goods-and-services' },
    { label: 'OAIC: Privacy for small business', url: 'https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business' },
    { label: 'ACMA: Email and SMS unsubscribe rules (fact sheet)', url: 'https://www.acma.gov.au/sites/default/files/2024-05/Fact%20sheet%20-%20email%20and%20SMS%20unsubscribe%20rules.pdf' },
    { label: 'auDA: com.au domain names', url: 'https://www.auda.org.au/au-domain-names/the-different-au-domain-names/com-au-domain-names/' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Demo Plumbing Co. is a made-up business; its sample homepage was designed by us for this guide on 10 December 2026, its photo is AI-made, and it shows no reviews. Australian rules are linked to their official sources above; this guide is not legal advice.',
};
