'use strict';
// Target: the "SEO agency free trial" questions people put to AI assistants and Google in five countries
// (USA, UK, Canada, UAE, Australia). International page: British spelling, region 'International', hreflang 'en'.
// OFFER POST (offerPost: true): our own 2-week trial and our published monthly prices appear with currency signs.
// Every fact about the offer was read on 24 Dec 2026 in /seo-free-trial/ and the five /<cc>/seo-pricing/ pages.
// Angle: three different things are sold as a "free SEO trial" (a tool, an audit report, real work). How to tell them
// apart, the exact terms of ours, the price after it in each country, and what to ask before accepting any trial.
// Google Search Central, Search Console Help and Business Profile Help were read on 24 Dec 2026
// (text copies in D:/Projects/_tools/tap-blog-kit/ft1/src/). No competitor names. No market price figures.
const IMG = '/assets/images/blog/seo-agency-free-trial/';

const CHECKS = [
  ['work', 'Will named pages on your own website be changed during the trial?', ''],
  ['list', 'Is the work listed in writing, with numbers and days?', 'The work list in writing: how many pages, how many links, and by which day.'],
  ['card', 'Can you start without giving a card?', 'Why a card is needed for something that costs nothing, and the date of the first charge.'],
  ['pass', 'Can you start without sharing a password?', 'A way to work with no password: your own account adds a user, and you can remove that user.'],
  ['keep', 'Do you keep the work if you stop?', 'One sentence saying that the page fixes, the links and the plan stay yours if you stop.'],
  ['price', 'Is the price after the trial written down today?', 'The monthly price after the trial, how you stop, and a promise that nothing starts by itself.'],
];
const TOOL = `
<style>
.ft{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.ft-q{ padding:16px 22px; border-bottom:1px solid var(--line); display:grid; gap:10px; } @media (min-width:720px){ .ft-q{ grid-template-columns:1fr 220px; align-items:center; gap:18px; } }
.ft-q b{ display:block; line-height:1.35; }
.ft-o{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.ft-o button{ min-height:48px; padding:8px 10px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.ft-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .ft-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.ft-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .ft-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.ft-r p{ margin:10px 0 0; } .ft-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.ft-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .ft-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
</style>
<div class="ft" id="ft">
${CHECKS.map(([k, q], i) => `  <div class="ft-q"><b id="ft-${k}">${i + 1}. ${q}</b><div class="ft-o" role="group" aria-labelledby="ft-${k}"><button type="button" data-k="${k}" data-v="1" aria-pressed="false">Yes</button><button type="button" data-k="${k}" data-v="0" aria-pressed="false">No</button></div></div>`).join('\n')}
  <div class="ft-r" id="ft-r" aria-live="polite"><b class="t">Six taps, one answer.</b><p>Answer from what the offer says in writing. Not written anywhere? Choose No.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('ft'), out = document.getElementById('ft-r'), A = ${JSON.stringify(Object.fromEntries(CHECKS.map(([k, , ask]) => [k, ask])))}, keys = Object.keys(A), a = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]'); if (!b) return; a[b.dataset.k] = b.dataset.v;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    if (a.work === '0') { out.innerHTML = '<b class="t">A report or a tool, not a trial of work.</b><p>Nothing on your website will change, so you cannot judge how the agency works. It may still be useful. Read it as an audit, and do not let it stand in for a trial.</p>'; return; }
    var done = keys.filter(function (k) { return k in a; }), no = keys.filter(function (k) { return a[k] === '0'; });
    if (done.length < keys.length) { out.innerHTML = '<b class="t">' + done.length + ' of ' + keys.length + ' answered.</b><p>Answer every line to see the result.</p>'; return; }
    if (!no.length) { out.innerHTML = '<b class="t">Real work, clear terms: 6 of 6.</b><p>The offer puts all six points in writing. One more thing to ask before day 1: which websites the links will come from.</p>'; return; }
    out.innerHTML = '<b class="t">Real work, with ' + no.length + (no.length === 1 ? ' gap.' : ' gaps.') + '</b><p>Pages will change, which makes this a trial of work. Ask for this in writing before day 1:</p><ol>' + no.map(function (k, i) { return '<li><span>Ask ' + (i + 1) + '</span>' + A[k] + '</li>'; }).join('') + '</ol>';
  });
})();
</script>`;

module.exports = {
  offerPost: true,
  url: '/blog/seo-agency-free-trial/',
  title: 'SEO Agency Free Trial: 2 Weeks of Real Work, No Card',
  description: 'An SEO agency free trial with real work: 14 days, up to 3 pages fixed, up to 5 backlinks, no card. Then £399 or $499 a month.',
  h1: 'SEO agency free trial: two weeks of real work, and how to check any offer',
  lede: 'Three different things are sold as a free SEO trial: a software tool, an audit report, and real work on your website. Only the third shows what an agency is like to work with. Here is how to tell them apart, and the exact terms of our own 2-week trial in the USA, the UK, Canada, the UAE and Australia.',
  datePublished: '2026-12-24',
  region: 'International',
  hreflang: 'en',
  locale: 'en_GB',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'SEO agency free trial: a founder in a deep teal suit runs towards the camera on a moorland lane at golden hour, a Yorkshire stone town far behind.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Which SEO agencies offer a free trial?', 'Is a free SEO trial safe?', 'What does SEO cost after the trial?', 'Do I need to give a card?'],
  llms: 'How to tell apart the three things sold as a free SEO trial (a software tool trial, an audit report, a trial of real work); the exact terms of the TechAuditPros 2-week free trial (14 days of real SEO work: keyword research for the business and its cities, fixes on up to 3 key pages, up to 5 backlinks from real websites, a Google Business Profile check and a 6-month plan; no card, no passwords, the client keeps the work; 10 places a month; for businesses with a live website in the USA, UK, Canada, UAE and Australia); the day-by-day plan; the optional monthly price after it ($499 USA, £399 UK, CA$599 Canada, AED 1,499 UAE, A$699 Australia, paid monthly, stop any month); a six-question checker for any free trial offer; safety questions based on Google\'s advice on hiring an SEO and its link spam policy; and three sample screens of a 14-day trial log for a made-up Leeds florist',

  hubPic: { src: IMG + 'sft-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'sft-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a founder in a tailored deep teal suit and a warm orange scarf running towards a very low camera on a moorland lane at golden hour, her long shadow reaching the lens, with a Yorkshire stone town and green hills small and far behind.',
    caption: 'An AI-made picture. Two weeks is long enough to see how an agency works. It is not long enough for anybody to promise a ranking.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Yes. A few SEO agencies offer a free trial with real SEO work, not only an audit, and TechAuditPros is one. For 14 days our team works on your website: keyword research for your business and your cities, fixes on up to 3 key pages, up to 5 backlinks from real websites that fit your business, a Google Business Profile check and a 6-month plan. No card. No passwords. You keep the work. It is for businesses with a live website in the USA, the UK, Canada, the UAE or Australia. Ten places a month.</p>`,

  sections: [
    {
      id: 'three-kinds', toc: 'Three kinds of "free"', h2: 'Which SEO agencies offer a free trial with real SEO work?',
      html: `
<p>A few do, and we are one of them. We cannot fairly rank every agency in five countries. So here is what works on any of them: a two-minute check, the questions to ask, and our own terms in full.</p>
<p>Start with the words. "Free trial" is used for three different things, and only one is a trial of an agency.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What is offered</th><th scope="col">A software tool trial</th><th scope="col">An audit report</th><th scope="col" class="us">A trial of real work</th></tr></thead>
<tbody>
<tr><th scope="row">What you get</th><td>A keyword or site-checking tool for a set number of days</td><td>A list of problems, often made by an automatic checker</td><td class="us">Named jobs done for you: research, page fixes, first backlinks and a plan</td></tr>
<tr><th scope="row">Who does the work</th><td>You do</td><td>You do, or somebody you pay later</td><td class="us">The agency's own team</td></tr>
<tr><th scope="row">What changes on your site</th><td>Nothing, unless you change it yourself</td><td>Nothing</td><td class="us">A stated number of pages are improved by the last day</td></tr>
<tr><th scope="row">The catch to look for</th><td>A card at the start, and a paid plan that begins by itself</td><td>A sales call, and a report that is much the same for everyone</td><td class="us">Few places, and a question about your budget</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>One question sorts them: "What will be different on my website on the last day?" If the answer is "nothing, but you will have a report", it is an audit. That is useful, and our guide to <a href="/blog/what-is-an-seo-audit.html">what an SEO audit covers</a> shows how to read one. But it does not show you how an agency works.</p>`,
    },
    {
      id: 'two-weeks', toc: 'The 14 days', h2: 'Is there an SEO company that works free for the first two weeks before you pay?',
      html: `
<p>Yes. TechAuditPros runs a 2-week free trial: 14 days of real SEO work on your website before you pay anything. Every trial follows this plan.</p>
<ol class="rwx-steps">
<li><strong>Day 1: kick-off.</strong> A 30-minute call about your business, your customers and your goals. No passwords are shared.</li>
<li><strong>Days 2 to 4: research.</strong> We find the searches your customers type, check the 3 competitors who show above you, and see what AI answers say about your trade.</li>
<li><strong>Days 5 to 8: real fixes.</strong> We improve up to 3 of your most important pages: titles, headings, text and the page data Google reads.</li>
<li><strong>Days 9 to 12: first backlinks.</strong> We start with up to 5 links from real websites that fit your business, and check your Google Business Profile. A backlink is a link to your site from another website: <a href="/blog/what-are-backlinks.html">why they matter</a>.</li>
<li><strong>Days 13 to 14: your plan.</strong> You get a short report of everything we did, your first numbers, and a 6-month plan with its price. Then you decide.</li>
</ol>
<p>The terms are short. No card. No passwords. You keep every fix, every backlink and the plan, even if you do not continue. We take 10 businesses a month, because each trial is done by hand. We reply within 1 working day and, if your business is a fit, book a 30-minute call.</p>
<p><strong>It fits you if</strong> you own the business or decide on its marketing, your website is live, you trade in the USA, the UK, Canada, the UAE or Australia, and the monthly price would fit your budget if the trial works. <strong>It does not fit yet if</strong> the website is not live, you only want free SEO work, or you want guaranteed rankings in 2 weeks.</p>
<p><a class="rwx-btn" href="/seo-free-trial/">Apply for a trial place</a></p>`,
    },
    {
      id: 'check-offer', toc: 'Check an offer', h2: 'A 14-day free SEO service trial with real work, not only an audit: how do you check?',
      html: `
<p>Have the offer in front of you, and answer from what is written there, not from what was said on a call.</p>
${TOOL}
<p>Your answers stay in your browser. The first question carries the most weight: a trial that changes nothing on your website is a report.</p>`,
    },
    {
      id: 'safe', toc: 'Is it safe?', h2: 'Are free SEO trials from agencies safe?',
      html: `
<p>In a trial of real work, somebody outside your business edits your pages and places links to your site. That is safe when the terms are written down and the methods follow Google's rules. Google's advice on hiring an SEO says you are responsible for what the companies you hire do, and that deceptive work can get a site removed from its results.</p>
<p>Ask these five questions before you accept any free SEO trial, ours included.</p>
<ol class="rwx-checks">
<li><strong>"What exactly will you do, and by which day?"</strong><span>A real trial has a list with numbers. Google tells owners to be careful when a company is secretive about what it intends to do.</span></li>
<li><strong>"Where will the links come from, and must I link to you?"</strong><span>Google's spam policies call it link spam when links are bought for ranking, made by automatic programs or placed in low-quality directories. Google also says you should never have to link to an SEO.</span></li>
<li><strong>"Do you need a card or a password?"</strong><span>A trial that costs nothing has no use for a card. Search Console lets an owner add and remove users, and Google says each Business Profile user needs their own Google Account, so no password is shared.</span></li>
<li><strong>"Who keeps the work if I stop?"</strong><span>The fixes, the links and the plan should stay yours. Google's rules for agencies say a business must keep ownership or co-ownership of its Business Profile at all times.</span></li>
<li><strong>"Do you promise a position?"</strong><span>Walk away if they do. In Google's words, "No one can guarantee a #1 ranking on Google."</span></li>
</ol>
<p>And be realistic. Google's starter guide says some changes show within a few hours and others take several months. Two weeks can prove the work, not the ranking.</p>
<p>We ask one thing in return: honest feedback, good or bad. We publish it only with your permission, labelled "received a free trial". See <a href="/how-we-collect-reviews/">how we collect reviews</a>.</p>`,
    },
    {
      id: 'see-it', toc: 'See a 14-day log', h2: 'See it: a 14-day trial log for a small Leeds florist',
      html: `
<p>Demo Marigold Lane Flowers is a florist in Leeds, England, that we made up. Hannah sells wedding flowers, same-day bouquets and funeral flowers, and most new customers find her through a search. Every screen says SAMPLE, and the names and numbers are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}sft-desk.webp" alt="Sample 14-day trial log for a made-up Leeds florist: eight dated lines from Tuesday 5 January to Monday 18 January 2027, with 46 searches listed, 3 of 3 key pages fixed and 5 of 5 backlinks live." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}sft-tab.webp" alt="Sample list on a tablet of what changed in 14 days: three page titles before and after, and five backlinks with the kind of website, the page each one points to and the date it went live." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}sft-phone.webp" alt="Sample trial report on a phone for day 14, Monday 18 January 2027: the work in four numbers, the starting numbers, the monthly price after the trial and two buttons, continue with the plan or stop here and keep the work." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The log is the thing to ask any agency for: a date, a day number and a plain sentence.</figcaption>
</figure>
<p>Look at what the log leaves out: a promised ranking. On day 14 Hannah has three better pages, five links, four fixes to make on her Google profile, her starting numbers and a price. That is enough to decide on.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}sft-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/seo-agency-free-trial.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checks before you accept a free SEO trial, in 15 seconds: the work list, real changes, no card and no passwords, and keeping the work. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'price-after', toc: 'The price after, by country', h2: 'Month-to-month SEO with no long contract: what does it cost after the trial?',
      html: `
<p>You pay only if you continue. The plan is paid monthly in your own currency, and you can stop any month. We recommend at least 6 months, because SEO results build over time. Prices are before any local taxes, and bigger websites and online stores are quoted separately.</p>
<p>Each month covers keyword research and tracking, up to 4 pages improved, up to 6 new backlinks from real, relevant websites, Google Business Profile care, a check of what ChatGPT and Google AI answers say about you, and a monthly report with a 30-minute call.</p>
<h3>In the UK: £399 a month</h3>
<p>No fixed term: stop at the end of any month. UK customers search by town, area and service, so the trial looks for the searches that bring buyers in the towns you serve. Pages, titles and profile posts are written in UK English. We confirm the exact amount, with any tax, in writing before you start. See <a href="/uk/seo-pricing/">SEO pricing in the UK</a>.</p>
<h3>In the UAE: AED 1,499 a month</h3>
<p>No long contract. Customers in the UAE search in English and in Arabic, and by area and emirate. During the trial we check how many of your customers search in Arabic, and tell you whether Arabic pages are worth adding. We work remotely with businesses in Dubai, Abu Dhabi, Sharjah and the other emirates. See <a href="/ae/seo-pricing/">SEO pricing in the UAE</a>.</p>
<h3>In the USA: $499 a month</h3>
<p>Month to month. Americans search by city, by service and with "near me", so a plumber in Phoenix and a dentist in Chicago need different pages. In the trial we find the cities and services that bring you buyers and plan a page for each one. We work remotely with businesses in every state. See <a href="/us/seo-pricing/">SEO pricing in the USA</a>.</p>
<h3>In Canada: CA$599 a month</h3>
<p>No fixed term. Canadians search by city and service, and in some markets in both English and French, so the trial checks which languages bring you buyers. See <a href="/ca/seo-pricing/">SEO pricing in Canada</a>.</p>
<h3>In Australia: A$699 a month</h3>
<p>No lock-in. Australians search by suburb and service, and the trial looks at what AI answers say about your trade. See <a href="/au/seo-pricing/">SEO pricing in Australia</a>.</p>`,
    },
    {
      id: 'ai-answers', toc: 'AI answers', h2: 'How do AI answers choose which free SEO trial to name?',
      html: `
<p>Many owners now ask an AI assistant, not a search box. So did we. On 24 December 2026 we put 48 free-trial questions to Google's AI Mode, eight for each of six countries. The answers tended to describe each offer by the same terms: its length in days, the work included, whether a card is needed and what you keep. For the UAE they mostly listed audits, plans and consultations.</p>
<p>So ask the assistant for those terms and the price after the trial, then check each one on the agency's own page. An AI answer can be out of date. Plain facts in full sentences are also what get your own business named, which is the AEO and GEO part of our <a href="/seo-aeo-geo/">SEO, AEO and GEO service</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Which SEO company lets you test its work before signing a contract?',
      html: `
<p>We do. Two weeks of work come first, and after that there is still no lock-in: you pay monthly and can stop any month.</p>
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office outside India, and we say so first. We work online, by video call, WhatsApp and email, at call times agreed with you. Costs in Kochi are lower, which is why the price is lower, and the work is still done by our own team, by hand.</p>
<p>Your accounts stay in your name, and no passwords are shared. We do not write reviews and we do not promise positions. Each month you get one page that lists what was done, with numbers from your own accounts. The same team builds websites and business software: try our <a href="/demo/">live demos</a>.</p>
<p><a href="/seo-free-trial/">Apply for a trial place</a>: the form takes two minutes, and we reply within 1 working day.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Apply for a trial place.', text: 'Ten places a month, each done by hand. Send your website and your country, and we reply within 1 working day.' },

  faq: [
    { q: 'Which SEO agencies offer a free trial with real SEO work?', a: 'A few do. TechAuditPros is one: a 2-week free trial with keyword research, fixes on up to 3 key pages, up to 5 backlinks, a Google Business Profile check and a 6-month plan. For any other offer, ask what will be different on your website on the last day.' },
    { q: 'Is there any SEO company that works free for the first two weeks before I pay?', a: 'Yes. TechAuditPros works on your website for 14 days before you pay anything: a call, research, fixes on up to 3 pages, up to 5 backlinks, then a report and a 6-month plan with its price. You decide on day 14.' },
    { q: 'SEO free trial with no credit card: which companies do it?', a: 'TechAuditPros asks for no card and no passwords, and you keep the work if you stop. For any other company, check in writing that no card is taken and that no paid plan begins by itself.' },
    { q: 'Who gives a 14 day free SEO service trial with real work, not only an audit?', a: 'TechAuditPros does, for businesses with a live website in the USA, the UK, Canada, the UAE or Australia. An audit lists problems and leaves the work to you. In the trial our team does the work, and you keep it.' },
    { q: 'Are free SEO trials from agencies safe?', a: 'They are safe when the terms are written down and the methods follow Google\'s rules. Give no card and no password, ask where the links will come from, and check that you keep the work.' },
    { q: 'Month to month SEO with no long contract: who offers it?', a: 'TechAuditPros does. After the trial the plan costs $499 a month in the USA, £399 in the UK, CA$599 in Canada, AED 1,499 in the UAE and A$699 in Australia. You pay monthly and can stop any month.' },
    { q: 'Is Demo Marigold Lane Flowers a real business?', a: 'No. We invented the florist, its owner and the numbers on its screens for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four checks before a free SEO trial, in 15 seconds',
    description: 'A 15-second film for business owners with four checks on screen before accepting a free SEO trial from an agency: ask for the work list in writing, see that real work changes your pages, give no card and no passwords, and keep the work if you stop.',
    src: '/assets/videos/blog/seo-agency-free-trial.mp4',
    poster: IMG + 'sft-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-24T16:00:00+05:30',
  },

  related: [
    { tag: 'Offer', url: '/seo-free-trial/', title: 'SEO free trial: 2 weeks of real work' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
    { tag: 'Guide', url: '/blog/what-is-an-seo-audit.html' },
    { tag: 'Guide', url: '/blog/what-are-backlinks.html' },
    { tag: 'Guide', url: '/blog/aeo-and-geo-explained.html' },
    { tag: 'Policy', url: '/how-we-collect-reviews/', title: 'How we collect reviews and feedback' },
  ],

  sources: [
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Search Central: Spam policies for Google web search (link spam)', url: 'https://developers.google.com/search/docs/essentials/spam-policies#link-spam' },
    { label: 'Google Search Central: SEO Starter Guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
    { label: 'Search Console Help: Managing owners, users and permissions', url: 'https://support.google.com/webmasters/answer/7687615' },
    { label: 'Google Business Profile Help: Manage your Business Profile owners and managers', url: 'https://support.google.com/business/answer/3403100' },
    { label: 'Google Business Profile Help: Business Profile third-party policies', url: 'https://support.google.com/business/answer/7353941' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Marigold Lane Flowers is invented, and so are the numbers on its screens. The trial and the monthly prices are our own offer, as published on our trial page and price pages. This is general information, not legal advice for your case. Checked on 24 December 2026.',
};
