'use strict';
// Target: "seo services" in India (18,100 searches a month, difficulty 33) from the owner's keyword research.
// Own-site check 29 Dec 2026: no India page on this phrase (the UK and UAE have their own; India had only local SEO services and
// the new "SEO company" guide). Search Console, 3 months, India: we show for city and cost searches, not for "seo services".
// Shape of its own: Google's own list of eight kinds of SEO service, each put in plain words, a picker that orders them for one
// business, a three-month view, what is not an SEO service, generative AI, and three choices a business in India has to make.
// India rules: no SEO trial, the word for a paid check-up of a site is not used as a service word, no prices, no competitor names.
// Every line in quotation marks was read at Google's own pages on 29 Dec 2026 (notes in tap-blog-kit/in11/src and in10/src).
// Five pictures, no film, redone 29 Dec on the owner's word: candid and ordinary, nobody looks at the camera, plain real rooms, the owner in her own office, and a business that can afford real marketing: a brass lamp manufacturing and export company in Chennai. Contact with our team shown as an email, a video-call grid and a phone call.
const IMG = '/assets/images/blog/seo-services-india/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}ssi-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const PICK = [
  'Customers come to our shop, office or clinic, or we travel to them',
  'Our website is new, or is being rebuilt this year',
  'We sell or take bookings on the website itself',
  'Our customers search in more than one language, or in several cities',
  'Our customers have started asking AI assistants what to buy',
  'Someone on our own team will write or update the pages',
];

const TOOL = `
<style>
.ssi-t{ margin:22px 0 10px; border:1.5px solid #d5dbe3; border-radius:16px; background:#fff; overflow:hidden; }
.ssi-row{ display:flex; align-items:center; gap:14px; min-height:56px; padding:8px 16px; border-bottom:1px solid #e3e8ee; color:#0B2036; font-weight:600; line-height:1.35; cursor:pointer; }
.ssi-row input{ flex:0 0 auto; width:24px; height:24px; accent-color:#D9531E; cursor:pointer; }
.ssi-row input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.ssi-r{ margin:0; padding:18px; background:#0E3350; color:#dbe6ef; line-height:1.5; }
.ssi-r b{ display:block; font-size:1.2rem; line-height:1.3; color:#fff; }
.ssi-r ol{ margin:10px 0 0; padding-left:22px; }
.ssi-r li{ margin:4px 0; }
.ssi-r span{ display:block; margin-top:8px; }
.ssi-us{ margin:20px 0; padding:13px 16px; border-left:4px solid #D9531E; border-radius:0 10px 10px 0; background:#FDF3EE; color:#22364a; line-height:1.55; }
</style>
<div class="ssi-t">
${PICK.map((q, i) => `<label class="ssi-row" for="ssi-${i + 1}"><input type="checkbox" id="ssi-${i + 1}" /> ${q}</label>`).join('\n')}
<div class="ssi-r" id="ssi-r" aria-live="polite"></div>
</div>
<script>
(function () {
  var r = document.getElementById('ssi-r');
  var S = {
    1: 'Local work: your Google Business Profile, listings and reviews',
    2: 'Technical advice before the build, so the new site is easy to read from the first day',
    3: 'Content development for the pages that sell or take bookings',
    4: 'Market and language work: a plan for each city or language',
    5: 'Optimising for generative AI, so AI answers can quote your pages',
    6: 'SEO training for the person who will update the pages'
  };
  function on(n) { return document.getElementById('ssi-' + n).checked; }
  function run() {
    var list = [], ticks = 0, i;
    for (i = 1; i <= 6; i++) if (on(i)) ticks++;
    if (!ticks) { r.innerHTML = '<b>Tick what is true for your business.</b><span>Every plan starts with the same two jobs: a review of your site, and keyword research in the words your customers use.</span>'; return; }
    if (on(2)) list.push(S[2]);
    list.push('A review of your site content and structure');
    list.push('Keyword research in the words your customers use');
    [1, 3, 4, 5, 6].forEach(function (n) { if (on(n)) list.push(S[n]); });
    r.innerHTML = '<b>Your order: ' + list.length + ' kinds of SEO service, in this sequence.</b><ol>' + list.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><span>' + (list.length > 4 ? 'That is too much for one month. A written plan spreads it over the first three to six months.' : 'Small enough to start at once. Ask for it as a written plan, month by month.') + '</span>';
  }
  for (var k = 1; k <= 6; k++) document.getElementById('ssi-' + k).addEventListener('change', run);
  run();
})();
</script>
`;

const US = (s) => `<p class="ssi-us"><strong>With us:</strong> ${s}</p>`;

module.exports = {
  url: '/blog/seo-services-india/',
  title: 'SEO Services in India: A Written Plan With a Price First',
  description: "What SEO services in India include: Google's own list of eight and a picker for where to start. Get a written plan with a price.",
  h1: 'SEO services in India: the eight kinds of work, and which to start with',
  lede: 'Ask ten firms in India what "SEO services" means and you will get ten package tables. Google gives a shorter answer: on its page for owners who are thinking of hiring an SEO, it lists eight kinds of useful service. This guide puts each of the eight in plain words, shows which ones a business like yours should start with, and says what is sold as SEO but is not.',
  datePublished: '2026-12-29',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'SEO services in India: the owner of a brass lamp manufacturing and export company in Chennai reads her order book at her office desk, a small brass lamp in her hand.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What do SEO services include?', 'Which SEO service should I start with?', 'Are Google Ads part of SEO services?', 'Is AEO or GEO an SEO service?'],
  llms: 'What SEO services in India include, for a business owner. Google, on its page "Do you need an SEO?", lists eight kinds of useful service: review of your site content or structure; technical advice on website development; content development; management of online business development campaigns; keyword research; SEO training; expertise in specific markets and geographies; and optimizing for generative AI. Every plan starts with a review of the site and keyword research. A business with a shop or service area adds local work on its Google Business Profile. A new or rebuilt site needs technical advice before the build. Advertising is not an SEO service: Google says advertising has no effect on a site\'s presence in its search results. Bought links and promised positions are not SEO services either. TechAuditPros is a small team in Kochi, Kerala that works online, keeps accounts in the client\'s name and sends a written plan with a price first.',

  hubPic: { src: IMG + 'ssi-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'ssi-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in a printed cotton kurta at her office desk in a brass lamp manufacturing and export company in Chennai, reading an order book with a small brass lamp in her hand, a laptop and a tumbler of coffee beside her.',
    caption: 'An AI-made picture. The orders are steady. The question in the office: how do more of the right buyers find the company?' },

  answerHtml: `
<p><span class="tag">Short answer</span> SEO services are the kinds of work that help a website be found in search. Google's own list has eight: a review of your site content or structure, technical advice on website development, content development, management of online business development campaigns, keyword research, SEO training, expertise in specific markets and geographies, and optimizing for generative AI. Most businesses in India should start with two, the review and the keyword research, and add the others in an order that fits how they sell.</p>`,

  sections: [
    { id: 'eight', toc: "Google's list of eight", h2: "What SEO services include: Google's own list", html: `
<p>Google Search Central has a page for owners called "Do you need an SEO?". It says that many SEOs and agencies "provide useful services for website owners", and lists them. The left column below is Google's wording. The other two are ours.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">Google's words</th><th scope="col">In plain words</th><th scope="col">You need it when</th></tr></thead>
<tbody>
<tr><th scope="row">"Review of your site content or structure"</th><td class="us">Someone reads every important page and writes down what is missing, unclear or broken</td><td>Always. It is the first job</td></tr>
<tr><th scope="row">"Technical advice on website development: for example, hosting, redirects, error pages, use of JavaScript"</th><td class="us">Making sure search engines can open, read and trust the pages</td><td>The site is new, slow, or being rebuilt</td></tr>
<tr><th scope="row">"Content development"</th><td class="us">Writing the pages your customers are looking for, in their words</td><td>You have fewer pages than you have things to sell</td></tr>
<tr><th scope="row">"Management of online business development campaigns"</th><td class="us">Planned work to earn mentions and visits from other real sites</td><td>The site itself is in good order</td></tr>
<tr><th scope="row">"Keyword research"</th><td class="us">Finding the exact phrases people type, and how many type them</td><td>Always. It decides which pages to write</td></tr>
<tr><th scope="row">"SEO training"</th><td class="us">Teaching your own staff to write and update pages well</td><td>Your team will edit the site themselves</td></tr>
<tr><th scope="row">"Expertise in specific markets and geographies"</th><td class="us">Knowing a city, a State, a language or a trade</td><td>You sell in several places or languages</td></tr>
<tr><th scope="row">"Optimizing for generative AI"</th><td class="us">Writing clear, checkable answers that AI assistants can quote</td><td>Your customers ask AI assistants before they buy</td></tr>
</tbody></table></div>
<p class="rwx-hint">Swipe sideways on a phone to see all three columns.</p>
<p>Two things are worth noticing. The list is about work, not about packages or positions. And the newest entry, optimizing for generative AI, sits on Google's own list: what many firms sell as AEO and GEO is now part of ordinary SEO services.</p>
${US('your written plan uses these same eight names, so you can hold it against Google\'s list line by line.')}` },

    { id: 'picker', toc: 'Which to start with', h2: 'Which SEO services should your business start with?', html: `
<p>Nobody needs all eight in the first month. Tick what is true for your business and the picker puts the services in order. Nothing you tick leaves this page.</p>
${TOOL}
<p>The order follows one rule from Google's page: "a great time to hire is when you're considering a site redesign (the earlier, the better), or planning to launch a new site." So technical advice comes first when a build is planned, and the review and the keyword research lead every other plan.</p>
${fig(2, 'AI-made picture of the company owner typing on her laptop at her office desk, a notebook and pen beside her, absorbed in what she is writing.', 'It starts with two or three lines in an email: the town, what you sell, what you have tried.')}
${US('you send us what you ticked. We reply within 1 working day to book a 30-minute call, and the order becomes a written plan with a price.')}` },

    { id: 'months', toc: 'The first three months', h2: 'What the first three months of SEO services look like', html: `
<p>This is the usual order of work for a small or mid-sized business site. The plan for your business will differ in the details, not in the sequence.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">Month</th><th scope="col">The work</th><th scope="col">What you hold at the end</th></tr></thead>
<tbody>
<tr><th scope="row">1</th><td class="us">Review of the site. Keyword research. Search Console opened in your name</td><td>A written list of fixes in order, and the list of phrases to aim at</td></tr>
<tr><th scope="row">2</th><td class="us">Technical fixes. The first new or rewritten pages. Business Profile put in order, if you have a location</td><td>Pages you can read, and a profile that matches your real name and address</td></tr>
<tr><th scope="row">3</th><td class="us">More pages. The first earned mentions. Answers written so AI assistants can quote them</td><td>A report from your own Search Console: what is shown, what is clicked</td></tr>
</tbody></table></div>
<p class="rwx-hint">Swipe sideways on a phone to see all three columns.</p>
<p>Notice what the third column does not contain: a position. Google's own advice says "No one can guarantee a #1 ranking on Google." What a service can promise is the work, and the proof that it was done. Our guide to <a href="/blog/local-seo-services-india/">local SEO services in India</a> lists a proof for each monthly job.</p>
${fig(3, 'AI-made picture of the company owner at her office desk on a video call, holding a small brass lamp towards her laptop: the screen shows a call grid of four tiles, three members of a small marketing team each at their own desk and her own face in the fourth.', 'A monthly call: she shows what is new in the workshop, and the team shows what was done on the site.')}
${US('each month ends with a short call and a short report, taken from your own Search Console, which you can open at any time.')}` },

    { id: 'not', toc: 'What is not SEO', h2: 'Three things sold as SEO services that are not', html: `
<ol class="rwx-steps">
<li><strong>Advertising.</strong> Ads are a separate service with a separate bill. Google's page is direct: "Advertising with Google won't have any effect on your site's presence in our search results." It adds that Google "never accepts money to include or rank sites in our search results".</li>
<li><strong>Bought links.</strong> Google's spam policies give "buying or selling links for ranking purposes" as an example of link spam, and say that sites which break the policies "may rank lower in results or not appear in results at all".</li>
<li><strong>A promised position.</strong> A place on the first page cannot be sold, because nobody outside Google controls it. A firm that sells one is selling something it does not own.</li>
</ol>
<p>If you are comparing firms, our guide to <a href="/blog/seo-company-india/">choosing an SEO company in India</a> gives nine questions to ask and a scorecard for three firms.</p>
${US('ads, if you want them, are quoted as a separate line, and nothing in the plan is counted in links.')}` },

    { id: 'ai', toc: 'Generative AI', h2: 'Optimizing for generative AI: the newest service on the list', html: `
<p>Google's list ends with "Optimizing for generative AI". In the trade this work goes by two names: AEO, for answer engines, and GEO, for generative engines. The names sound new. The work is plain, and most of it is good writing.</p>
<ol class="rwx-steps">
<li><strong>The answer comes first.</strong> Each page opens with a short, direct answer to the question it is about, before any story.</li>
<li><strong>Facts that can be checked.</strong> Names, dates, sizes and rules are written as plain sentences, with a link to where each one comes from.</li>
<li><strong>One name everywhere.</strong> The same business name, address and description on your site, your Business Profile and your listings.</li>
<li><strong>Pages a machine can open.</strong> Nothing important sits behind a login, a pop-up or a script that may fail.</li>
</ol>
<p>None of this replaces the other seven services. It rests on them: an assistant can only quote a page that exists, loads and says something clear. A firm that sells AEO or GEO as a separate package should be able to tell you what is in it that is not already on Google's list. Our guide to <a href="/blog/aeo-and-geo-explained.html">AEO and GEO</a> goes further.</p>
${US('every page we write opens with the answer and names its sources, the way this guide does.')}` },

    { id: 'india', toc: 'Three choices in India', h2: 'SEO services for a business in India: three choices to make', html: `
<ol class="rwx-steps">
<li><strong>Local or national.</strong> A clinic, a showroom or a service business mostly needs to be found nearby. Google says local results are "mainly based on relevance, distance, and popularity", and that "There's no way to request or pay for a better local ranking on Google." A business that ships across India needs pages for what it sells, more than pages for where it is.</li>
<li><strong>One language or several.</strong> Many customers in India search in their own language, or in a mix of it and English. If yours do, the keyword research must be done in those languages, by someone who reads them.</li>
<li><strong>Your team or an outside team.</strong> If your own staff will update the site, buy training and a review, not a monthly package. If nobody has the time, an outside team does the work and your accounts still stay in your name. Our guide to <a href="/blog/seo-cost-in-india-what-drives-the-price.html">what drives the cost of SEO in India</a> explains how each choice changes the hours.</li>
</ol>
${fig(4, 'AI-made picture of the company owner on a phone call in the packing room, the phone at her ear, looking at a packing list while a staff member wraps a brass lamp and places it in a plain carton.', 'Orders from other cities and other countries: the reason a workshop in one street needs to be found far beyond it.')}
${US('we ask these three questions on the first call, before any plan is written.')}` },

    { id: 'our-work', toc: 'How we work', h2: 'How we deliver SEO services', html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We work with businesses across India online, by video call, WhatsApp and email. We are a small team, and the people you meet on the first call are the people who do the work.</p>
<ol class="rwx-steps">
<li><strong>Questions first.</strong> You tell us your town, what you sell and what you have tried.</li>
<li><strong>A written plan with a price.</strong> The jobs are named month by month, in the plain words used in this guide.</li>
<li><strong>Work in your accounts.</strong> Your accounts stay in your name, and we are added as users.</li>
<li><strong>A report you can check.</strong> The figures come from your own Search Console.</li>
</ol>
<p>The same team builds websites and business software, so the technical advice on Google's list is given by people who can also carry it out. The aim is a long partnership: we do the patient work, your business grows, and we grow with it.</p>
${fig(5, 'AI-made picture of the workshop floor of the brass lamp company, artisans at their benches and cartons stacked on pallets, the owner showing a finished lamp to two visiting buyers.', 'The aim: bigger buyers a year on, and the same small team still working beside the company.')}
{{CTA}}` },
  ],

  cta: { title: 'Tell us your town, what you sell, and what you have tried so far.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call, and the written plan with a price follows it.' },

  faq: [
    { q: 'What do SEO services include?', a: 'Google lists eight kinds of useful service: a review of your site content or structure, technical advice on website development, content development, management of online business development campaigns, keyword research, SEO training, expertise in specific markets and geographies, and optimizing for generative AI.' },
    { q: 'Which SEO service should a business start with?', a: 'Start with a review of the site and keyword research. They decide everything else. If the site is new or being rebuilt, take technical advice before the build. If customers come to a location, add local work on your Google Business Profile.' },
    { q: 'Are Google Ads part of SEO services?', a: 'No. Ads are a separate service. Google says that advertising with Google has no effect on a site\'s presence in its search results, and that it never accepts money to include or rank sites in them.' },
    { q: 'Is AEO or GEO a separate service from SEO?', a: 'Not really. Google\'s own list of SEO services now includes optimizing for generative AI. The work is the same in kind: clear, checkable answers on pages that search engines and AI assistants can read.' },
    { q: 'Can SEO services guarantee a ranking?', a: 'No. Google says no one can guarantee a number 1 ranking on Google. A service can promise the work and show proof that it was done, with figures from your own Search Console.' },
    { q: 'Do I need all eight SEO services?', a: 'No. Most businesses need three or four in the first months. The picker in this guide orders them for your business, and a written plan spreads the rest over later months.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/seo-company-india/' },
    { tag: 'Guide', url: '/blog/local-seo-services-india/' },
    { tag: 'Guide', url: '/blog/seo-cost-in-india-what-drives-the-price.html', title: 'SEO cost in India: what drives the price' },
    { tag: 'Guide', url: '/blog/aeo-and-geo-explained.html', title: 'AEO and GEO explained' },
    { tag: 'Kerala', url: '/in/kerala/', title: 'Our work in Kerala' },
    { tag: 'India', url: '/in/', title: 'ERP, websites and SEO in India' },
  ],

  sources: [
    { label: 'Google Search Central: Do you need an SEO? (the list of useful services; advertising has no effect on search results; a great time to hire)', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Search Central: Spam policies for Google web search (link spam; sites may rank lower or not appear)', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google (relevance, distance and popularity; no way to pay for a better local ranking)', url: 'https://support.google.com/business/answer/7091?hl=en' },
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google (real-world name and address)', url: 'https://support.google.com/business/answer/3038177?hl=en' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency ourselves, with the help of AI tools. The pictures are AI-made, and the Chennai brass lamp company is an example, not a client. The lines in quotation marks come from Google\'s own pages, read on 29 December 2026. The plain-word column, the picker and the three-month table are our own reading of that list, not Google\'s. Pages change, so open the sources below before you rely on a line.',
};
