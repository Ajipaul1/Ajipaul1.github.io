'use strict';
// Target: "seo services" in the UK (22,200 a month, difficulty 39), numbers of 8 Dec 2026 from the owner's keyword research.
// UK SEO set. Angle: "SEO services" is a menu of eight jobs, and this page is about ORDER: a picker that names the first
// three to buy by kind of business and main problem, what each must leave in the client's hands, the Google spam policies
// each one must keep, and the UK advertising rule that an agency needs evidence for its own claims (CAP Code rule 3.7).
// Not repeated here: the plain definition and the split of hours (older article /blog/what-are-seo-services-uk.html,
// linked once), the timetable (/blog/how-long-does-seo-take-uk.html) and shop pages (/blog/ecommerce-seo-agency-uk/).
// Every rule below was read at developers.google.com and asa.org.uk on 23 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/seo-services-uk/';

const SVC = {
  t: ['Technical repair', 'a list of the pages Google cannot read or has not stored, each with its fix and a date.'],
  c: ['Content', 'the pages to be written, the customer question behind each one, and the name of the person who checks the facts.'],
  l: ['Local search', 'your Business Profile completed in your own account, and one spelling of your name, address and phone number everywhere.'],
  e: ['Shop pages', 'product and category names in buyers\' words, with price, stock and delivery sent to Google as product data.'],
  p: ['Links and digital PR', 'the story or resource to be offered, and the list of sites to be approached, before anything is sent.'],
  a: ['AI answers', 'the questions buyers put to AI tools, and plain, dated answers to them on your own pages.'],
  r: ['Reporting', 'one page a month from Search Console in your own account: showings, clicks and what was changed.'],
  m: ['Migration care', 'a map from every old address to its new one, tested before the new site opens.'],
};
const KIND = { loc: 'Local service', shop: 'Online shop', b2b: 'We sell to other firms' };
const PROB = {
  inv: ['Google barely shows us', 'Nothing else can work until Google can read and store your pages, so repair comes first.', { loc: 'tlr', shop: 'ter', b2b: 'tcr' }],
  beh: ['Rivals sit above us', 'You are already in the race. Now your pages have to be more useful than the ones above them.', { loc: 'lcp', shop: 'ecp', b2b: 'cpr' }],
  mov: ['We are rebuilding the site', 'Google says a great time to bring in help is while a redesign is still being planned, the earlier the better.', { loc: 'mtl', shop: 'mte', b2b: 'mtc' }],
  ai: ['AI answers leave us out', 'Google builds its AI answers from the same stored pages as its ordinary results, so the base work comes first.', { loc: 'lca', shop: 'eca', b2b: 'cap' }],
};
const TOOL = `
<style>
.sf{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.sf-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .sf-q b{ display:block; margin-bottom:10px; }
.sf-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .sf-o{ grid-template-columns:repeat(3,1fr); } .sf-o.sf-w{ grid-template-columns:repeat(2,1fr); } }
.sf-o button{ min-height:48px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.sf-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .sf-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.sf-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .sf-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.sf-r p{ margin:10px 0 0; } .sf-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.sf-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .sf-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
.sf-r p.sf-f{ padding-top:12px; border-top:1px solid #2b506e; } .sf-r p.sf-f strong{ color:#fff; }
</style>
<div class="sf" id="sf">
  <div class="sf-q"><b id="sf-a">What kind of business are you?</b><div class="sf-o" role="group" aria-labelledby="sf-a">${Object.keys(KIND).map((k) => `<button type="button" data-g="k" data-k="${k}" aria-pressed="false">${KIND[k]}</button>`).join('')}</div></div>
  <div class="sf-q"><b id="sf-b">What is the main problem?</b><div class="sf-o sf-w" role="group" aria-labelledby="sf-b">${Object.keys(PROB).map((k) => `<button type="button" data-g="p" data-k="${k}" aria-pressed="false">${PROB[k][0]}</button>`).join('')}</div></div>
  <div class="sf-r" id="sf-r" aria-live="polite"><b class="t">Two answers, three services.</b><p>Choose one in each row.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('sf'), out = document.getElementById('sf-r'), S = ${JSON.stringify(SVC)}, P = ${JSON.stringify(Object.fromEntries(Object.keys(PROB).map((k) => [k, [PROB[k][1], PROB[k][2]]])))}, N = ['First', 'Second', 'Third'], a = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    if (!a.k || !a.p) { out.innerHTML = '<b class="t">One more answer.</b><p>Choose one in the other row too.</p>'; return; }
    var j = P[a.p];
    out.innerHTML = '<b class="t">Buy these three, in this order.</b><p>' + j[0] + '</p><ol>' + j[1][a.k].split('').map(function (c, i) { return '<li><span>' + N[i] + '</span><strong>' + S[c][0] + '.</strong> Ask for ' + S[c][1] + '</li>'; }).join('') + '</ol><p class="sf-f"><strong>The other five can wait.</strong> Add one only when a real problem calls for it.</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/seo-services-uk/',
  title: 'SEO Services UK: Which One Should You Buy First?',
  description: 'SEO services in the UK: the eight you can buy, and a picker for your first three. Test us first: 2 weeks of real SEO work, no card.',
  h1: 'SEO services in the UK: eight on the menu, and which to buy first',
  lede: '"SEO services" is not one thing. It is a menu of eight different jobs sold under one name. Most businesses need two or three of them now, and the rest later or never. This guide lays out the menu, helps you choose your first three, and shows the rules that every one of them has to keep.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'SEO services in the UK: a tiler in a terracotta apron runs along a Cornish beach at golden hour with a tray of turquoise tiles.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Which SEO service should we buy first?', 'Is buying links against Google\'s rules?', 'Must an agency prove its claims?', 'Do we need a separate AI service?'],
  llms: 'The eight jobs sold as SEO services in the UK (technical repair, content, local search, shop pages, links and digital PR, AI answers, reporting, migration care), when to buy each and what each should leave in the client\'s hands, a picker that orders the first three by kind of business and main problem, the Google spam policies each service must keep (link spam, scaled content abuse, doorway abuse, keyword stuffing, hidden text), three things Google says are not worth paying for, the UK CAP Code rules on evidence for advertising claims (rules 3.7, 3.11 and 3.47), questions to ask based on Google\'s own advice, Google\'s guidance that work for AI answers is still SEO, and three sample screens for a made-up Falmouth tiling firm',

  hubPic: { src: IMG + 'ssu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'ssu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in a terracotta apron running along a Cornish beach at golden hour with a tray of turquoise tiles, a colleague jogging behind her.',
    caption: 'An AI-made picture. Laying the tiles is the part she knows. Choosing from an SEO menu is the part this guide is for.' },

  answerHtml: `
<p><span class="tag">Short answer</span>SEO services are the separate jobs that help a business to be found on Google and inside AI answers: technical repair, content, local search, shop pages, links and digital PR, AI answers, reporting, and care during a site move. You rarely need all eight at once. Begin with the one that fixes your biggest problem, which is usually repair, and ask for something you can check every month. Google says nobody can guarantee first place, and UK advertising rules expect an agency to hold evidence for its claims.</p>`,

  sections: [
    {
      id: 'menu', toc: 'The menu of eight', h2: 'What do SEO services include in the UK?',
      html: `
<p>Eight services are sold under the one name. Each fixes a different problem, and each should leave something in your hands that you can check.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Service</th><th scope="col">Buy it when</th><th scope="col" class="us">What you should hold afterwards</th></tr></thead>
<tbody>
<tr><th scope="row">Technical repair</th><td>Google shows few of your pages, or the site is slow on a phone</td><td class="us">A list of the pages Google could not read, each with its fix and the date</td></tr>
<tr><th scope="row">Content</th><td>Customers ask questions that no page of yours answers</td><td class="us">Pages tied to real questions, checked by somebody who knows the trade</td></tr>
<tr><th scope="row">Local search</th><td>You serve one area, and rivals appear on the map before you</td><td class="us">A complete Business Profile in your own account, and one name, address and phone number everywhere</td></tr>
<tr><th scope="row">Shop pages</th><td>You sell online, and product pages bring few visitors</td><td class="us">Product names in buyers' words, with price, stock and delivery sent to Google</td></tr>
<tr><th scope="row">Links and digital PR</th><td>Your pages are good and nobody else mentions them</td><td class="us">A story worth quoting, and the list of sites that chose to mention it</td></tr>
<tr><th scope="row">AI answers</th><td>Buyers ask AI tools about your trade and you are never named</td><td class="us">The questions people ask, with plain, dated answers on your own pages</td></tr>
<tr><th scope="row">Reporting</th><td>You pay every month and cannot say what was done</td><td class="us">One page a month, with showings and clicks from your own Search Console</td></tr>
<tr><th scope="row">Migration care</th><td>You are about to rebuild, rename or move the site</td><td class="us">A map from every old address to its new one, tested before launch</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Google's own page on hiring help lists much the same work, and it now includes work for generative AI. If the label itself is new to you, start with our plain-English piece on <a href="/blog/what-are-seo-services-uk.html">what SEO services are</a>, and the shop row has its own guide to <a href="/blog/ecommerce-seo-agency-uk/">what good ecommerce SEO looks like</a>. This page is about the order to buy them in.</p>`,
    },
    {
      id: 'first', toc: 'Which one first', h2: 'Which SEO service should you buy first?',
      html: `
<p>Not all eight, and not in menu order. Tell the picker what kind of business you run and what hurts most. It names three services, in order, and what to ask for with each.</p>
${TOOL}
<p>Two ideas explain most of the answers. Repair comes before promotion: new words and new links do nothing for a page that Google cannot read. And Google says a great time to hire help is when you plan a redesign or a new site, the earlier the better. Your answers stay in your browser.</p>
<p>You can test the first idea in a minute. Google's Starter Guide suggests typing site: followed by your web address into Google. The results are the pages it has stored. If your best pages are missing, repair is your first service.</p>
<p>How soon will a change show? The same guide says some changes take effect within hours and others take several months, so wait a few weeks before you judge one. Our guide to <a href="/blog/how-long-does-seo-take-uk.html">how long SEO takes</a> walks through the first year.</p>
<p>One honest note: Google adds that the owner of a small local business can probably do a good part of this work alone. A good agency will tell you which part.</p>`,
    },
    {
      id: 'rules', toc: 'Google\'s rules', h2: 'What rules must every SEO service keep?',
      html: `
<p>Google publishes them. They are called the Search Essentials, and the part that matters most to a buyer is the list of spam policies. A site that breaks them can be ranked lower or left out of the results altogether. Here is what they mean for five of the services.</p>
<ul class="rwx-checks">
<li><strong>Links and digital PR</strong><span>Paying for links to lift your position is link spam. So is swapping goods or services for links, or using a program to create them. A paid advert is fine when its link is marked as sponsored or nofollow.</span></li>
<li><strong>Content</strong><span>Scaled content abuse means many pages made mainly to move rankings and not to help readers, however they are made. Google's examples include AI tools used to turn out many pages that add nothing.</span></li>
<li><strong>Local search</strong><span>A page for every town, all sending visitors to the same place, is doorway abuse. A block of text that lists towns and counties is keyword stuffing.</span></li>
<li><strong>Technical repair</strong><span>Hidden text is out: white words on a white background, or text pushed off the screen. So is showing Google one page and visitors another.</span></li>
<li><strong>Reporting</strong><span>Ask for numbers from Search Console in your own account. The policies count automated queries sent to Google without its permission, for example to check positions, as a breach.</span></li>
</ul>
<p>The Starter Guide also names things that are not worth paying for. Google does not use the keywords meta tag. The length of a page alone does not matter for ranking, so there is no magic word count. And keywords in a domain name have hardly any effect.</p>
<p>Why care how an agency works? Because Google holds the site's owner responsible for what a hired company does in its name. If a rebuild is coming, read our guide to <a href="/blog/redesign-website-without-losing-seo.html">redesigning a website without losing SEO</a> before the work starts.</p>`,
    },
    {
      id: 'claims', toc: 'Claims and proof', h2: 'What must a UK agency be able to prove about its own claims?',
      html: `
<p>Agency websites are full of claims: a prize, a percentage, a place on page one. In the UK these are advertising, and advertising has rules. The CAP Code is the rule book the Advertising Standards Authority (ASA) uses when it rules on complaints. A company's own website falls under it, and it protects anybody likely to see the claim, in the course of business or not.</p>
<ol class="rwx-steps">
<li><strong>Evidence first.</strong> Rule 3.7 says an advertiser must hold documentary evidence, before publication, for any claim that readers would take as a fact that can be checked.</li>
<li><strong>No stretching.</strong> Rule 3.11 says an advert must not mislead by exaggerating what a product or service can do.</li>
<li><strong>Real testimonials.</strong> Rule 3.47 asks for proof that each testimonial is genuine, plus contact details for the person behind it.</li>
</ol>
<p>Obvious exaggeration that nobody takes literally is allowed if it does not mislead, and the ASA looks at the impression an advert creates, not at what the advertiser meant. Online, the Code reaches companies registered in the UK, websites ending in .uk, and paid adverts aimed at people in the UK.</p>
<p>So turn each claim into a question. "Award-winning": which award, and in which year? "Enquiries doubled": for which client, between which dates? "Top of Google in three months": here Google answers for you. "No one can guarantee a #1 ranking on Google." Wherever an agency is based, ours included, "May we see the evidence?" is a fair thing to ask.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: three SEO services, bought in order, for a small tiling firm',
      html: `
<p>Demo Quayside Tiling is a firm in Falmouth that we made up. Morwenna and two fitters tile kitchens and bathrooms around the town. Her new website looked lovely, and Google had stored only twelve of its thirty-four pages. For a local service with that problem, the picker names technical repair, local search and reporting. All three screens are marked SAMPLE, and every number on them is made up.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}ssu-desk.webp" alt="Sample plan for a made-up Falmouth tiling firm: three SEO services bought in order, technical repair, local search and reporting, each with its dates and proof, and five services left on the menu for later." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}ssu-tab.webp" alt="Sample claims check on a tablet: six claims from an agency's proposal with the evidence shown for each, and one warning where a promise of a date had no evidence and was removed." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}ssu-phone.webp" alt="Sample one-page report on a phone for February: 31 of 34 pages stored by Google, showings and clicks, four dated repairs and the next service to start." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>We designed these sample screens. The plan shows three services bought in order and five left for later. The tablet checks the agency's claims before anything is signed, and the phone holds a whole month on one page.</figcaption>
</figure>
<p>Look at what is missing: no content plan, no link campaign, no AI project. They can wait until Google can read the site.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}ssu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/seo-services-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checks before you buy SEO services, in 15 seconds: see whether Google has your pages, never pay for ranking links, ask to see the evidence, and treat AI answers as part of SEO. AI made the scenes, and we wrote the words.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask before you buy SEO services?',
      html: `
<p>Google has a page of advice for businesses that hire an SEO. Questions one to four come from it, and five to seven are ours.</p>
<ol class="rwx-checks">
<li><strong>"Do you follow Google's Search Essentials?"</strong><span>The answer should be a plain yes, written into the agreement.</span></li>
<li><strong>"Which official Google page supports that advice?"</strong><span>Google suggests checking whether an SEO cites its documents as evidence.</span></li>
<li><strong>"What do your tools really measure?"</strong><span>Google does not endorse outside SEO tools, and they cannot see its ranking data. A score from a tool is an estimate.</span></li>
<li><strong>"What do you want to know about us?"</strong><span>A good SEO asks what makes you different, who your rivals are and how customers find you.</span></li>
<li><strong>"Which three services first, and why in that order?"</strong><span>Compare it with the picker above.</span></li>
<li><strong>"What will we hold at the end of each month?"</strong><span>A list, a page, a map. Something you can open.</span></li>
<li><strong>"May we see the evidence behind the claims on your website?"</strong><span>Under the UK rule it should exist already.</span></li>
</ol>
<p>One more point from the same page: for a first check, let the agency read your Search Console and nothing more.</p>`,
    },
    {
      id: 'ai-answers', toc: 'AI answers', h2: 'Are AI answers a separate SEO service?',
      html: `
<p>They are often sold as one, under the names AEO and GEO. Google's guide to its AI features is blunt: from its side, working for AI answers is still SEO. AI Overviews and AI Mode draw on the same stored pages and ranking systems as the ordinary results. A page has to be stored by Google, and allowed to show a snippet, before it can appear in them.</p>
<p>The guide also lists things you need not buy for Google's sake.</p>
<ul class="rwx-checks">
<li><strong>Special AI files</strong><span>Google Search ignores files such as llms.txt. There they neither help nor harm, though other services may read them.</span></li>
<li><strong>Chopped-up pages</strong><span>There is no need to break your writing into tiny pieces, or to rewrite it in a special style for machines.</span></li>
<li><strong>A page for every phrasing</strong><span>Separate pages for each way of asking a question, made mainly to sway the answers, break the scaled content policy.</span></li>
<li><strong>Bought mentions</strong><span>Hunting for mentions that are not genuine does less good than it appears to.</span></li>
</ul>
<p>What does help is work you may already be paying for: pages built on first-hand knowledge, facts kept up to date, a complete Business Profile, and product data for shops. Search Console now reports on Google's AI features too. This is Google's view of its own search. Other AI assistants are separate products, so ask an agency which ones it means.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'SEO services with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. There is no UK office, so everything happens online: video calls, WhatsApp and email. London is five and a half hours behind Kochi in winter and four and a half in summer, which means the work of our morning is ready when your day begins.</p>
<p>We sell these services the way the picker suggests: the one that fits your problem first, then the next. Logins and accounts remain yours, with us added as users. Once a month you receive a single page: what we did, and the figures from your own accounts. Reviews are never written by us, and positions are never promised. Websites and business software come from the same team, so a repair to the site itself need not wait for somebody else.</p>
<p>Our <a href="/uk/seo-services/">SEO page for UK businesses</a> describes the service, and <a href="/uk/seo-pricing/">the pricing page</a> shows what it costs. Or let <a href="/seo-free-trial/">two weeks of real work</a> speak for us before you decide.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what hurts most.', text: 'Send your web address and one sentence about the problem. By email or WhatsApp, we answer with the three services we would begin with, and why.' },

  faq: [
    { q: 'What do SEO services include?', a: 'Eight separate jobs: technical repair, content, local search, shop pages, links and digital PR, AI answers, reporting and migration care. Most businesses need two or three at first, and each should leave something you can check.' },
    { q: 'Which SEO service should a small UK business buy first?', a: 'Usually technical repair, because new words and new links do nothing for a page that Google cannot read. A local firm normally adds local search next, a shop adds its product pages, and a firm that sells to other firms adds content.' },
    { q: 'Can an SEO company guarantee a top position on Google?', a: 'No. Google states plainly that a number one ranking cannot be guaranteed by anybody, and it tells businesses to walk away from such a promise.' },
    { q: 'Is buying links against Google\'s rules?', a: 'Paying for links in order to lift rankings is link spam under Google\'s spam policies, and so is exchanging goods or services for links. Paid adverts and sponsorships are allowed when the link is marked as sponsored or nofollow.' },
    { q: 'Do UK advertising rules apply to an SEO agency\'s website?', a: 'Yes, when the company is registered in the UK or the website ends in .uk. The CAP Code covers what a company claims on its own website, and rule 3.7 requires documentary evidence, held before publication, for claims that can be checked.' },
    { q: 'Do we need a separate service for AI answers?', a: 'Not for Google. Its guide says that working for its AI features is still SEO, and that special files, chopped-up pages and rewritten text are not needed. Useful first-hand pages and accurate business details do the work.' },
    { q: 'Is Demo Quayside Tiling a real business?', a: 'No. We made up the firm, Morwenna and every number for this guide, and the screens are our own design.' },
  ],

  video: {
    name: 'Four checks before you buy SEO services in the UK, in 15 seconds',
    description: 'A 15-second film for UK businesses that buy SEO services, with four checks on screen: see whether Google has stored your pages, never pay for ranking links, ask an agency for the evidence behind its claims, and remember that work for AI answers is still SEO.',
    src: '/assets/videos/blog/seo-services-uk.mp4',
    poster: IMG + 'ssu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/what-are-seo-services-uk.html' },
    { tag: 'Guide', url: '/blog/how-long-does-seo-take-uk.html' },
    { tag: 'Guide', url: '/blog/ecommerce-seo-agency-uk/' },
    { tag: 'Guide', url: '/blog/aeo-and-geo-explained.html' },
    { tag: 'Service', url: '/uk/seo-services/', title: 'SEO, AEO and GEO for UK businesses' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'Google Search Central: SEO Starter Guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
    { label: 'Google Search Central: Spam policies for Google web search (part of the Search Essentials)', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Search Central: Optimizing your website for generative AI features on Google Search', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'ASA and CAP: CAP Code, section 3, Misleading advertising (rules 3.7, 3.11 and 3.47)', url: 'https://www.asa.org.uk/type/non_broadcast/code_section/03.html' },
    { label: 'ASA and CAP: CAP Code, Scope of the Code', url: 'https://www.asa.org.uk/type/non_broadcast/code_folder/scope-of-the-code.html' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Quayside Tiling is invented, and so are the numbers on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
