'use strict';
// Target: "local seo services" in the UK (6,600 a month, difficulty 28), numbers of 8 Dec 2026 from the owner's keyword research.
// UK SEO set. Angle: WHAT THE WORK IS: nine jobs a local SEO service should finish in its first three months, each with a
// proof the owner can check, plus the UK-only parts: shop front or service area under Google's guidelines, special hours for
// the 2027 bank holidays of each UK nation (tool), the details a limited company must show on its website, and the ban on
// fake reviews. Not repeated here: how to choose and contract an agency (sister page "local seo agency UK"), the year month
// by month (/blog/local-seo-services-usa/), who does which job (/blog/local-seo-services-australia/), and the step-by-step
// method (/blog/how-to-do-local-seo/, linked).
// Every rule below was read at support.google.com and gov.uk on 23 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/local-seo-services-uk/';

const MEET = {
  p: ['At our premises', 'Show your address.', 'Google asks for a precise, real address with a permanent sign that carries your business name. A PO box or a virtual office does not qualify.'],
  v: ['At their place', 'Hide your address and set a service area.', 'You are allowed one profile. Name the places you travel to, and keep the whole area within about two hours of driving from your base.'],
  b: ['Both', 'Show your address and add a service area.', 'Your premises must be staffed, and able to receive customers, during the hours you state.'],
};
// Bank holidays of 2027, read at gov.uk/bank-holidays on 23 Dec 2026.
const NY = ['Fri 1 Jan', 'New Year’s Day'], GF = ['Fri 26 Mar', 'Good Friday'], EM = ['Mon 29 Mar', 'Easter Monday'], MAY = ['Mon 3 May', 'Early May bank holiday'],
  SPR = ['Mon 31 May', 'Spring bank holiday'], AUG = ['Mon 30 Aug', 'Summer bank holiday'], XM = ['Mon 27 Dec', 'Christmas Day (substitute day)'], BX = ['Tue 28 Dec', 'Boxing Day (substitute day)'];
const HOL = {
  e: ['England or Wales', 'England and Wales', [NY, GF, EM, MAY, SPR, AUG, XM, BX]],
  s: ['Scotland', 'Scotland', [NY, ['Mon 4 Jan', '2nd January (substitute day)'], GF, MAY, SPR, ['Mon 2 Aug', 'Summer bank holiday'], ['Tue 30 Nov', 'St Andrew’s Day'], XM, BX]],
  n: ['Northern Ireland', 'Northern Ireland', [NY, ['Wed 17 Mar', 'St Patrick’s Day'], GF, EM, MAY, SPR, ['Mon 12 Jul', 'Battle of the Boyne (Orangemen’s Day)'], AUG, XM, BX]],
};
const TOOL = `
<style>
.hs{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.hs-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .hs-q b{ display:block; margin-bottom:10px; }
.hs-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .hs-o{ grid-template-columns:repeat(3,1fr); } }
.hs-o button{ min-height:48px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.hs-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .hs-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.hs-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .hs-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.hs-r p{ margin:10px 0 0; } .hs-r p strong{ color:#fff; } .hs-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:8px; }
@media (min-width:720px){ .hs-r ol{ grid-template-columns:1fr 1fr; } }
.hs-r ol li{ margin:0; padding:10px 14px; border-radius:10px; background:#17466b; color:#fff; } .hs-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
.hs-r p.pf{ padding-top:12px; border-top:1px solid #2b506e; }
</style>
<div class="hs" id="hs">
  <div class="hs-q"><b id="hs-a">Where do you meet your customers?</b><div class="hs-o" role="group" aria-labelledby="hs-a">${Object.keys(MEET).map((k) => `<button type="button" data-g="m" data-k="${k}" aria-pressed="false">${MEET[k][0]}</button>`).join('')}</div></div>
  <div class="hs-q"><b id="hs-b">Where in the UK are you?</b><div class="hs-o" role="group" aria-labelledby="hs-b">${Object.keys(HOL).map((k) => `<button type="button" data-g="h" data-k="${k}" aria-pressed="false">${HOL[k][0]}</button>`).join('')}</div></div>
  <div class="hs-r" id="hs-r" aria-live="polite"><b class="t">Two answers, one profile sheet.</b><p>Choose one in each row.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('hs'), out = document.getElementById('hs-r'), M = ${JSON.stringify(Object.fromEntries(Object.keys(MEET).map((k) => [k, [MEET[k][1], MEET[k][2]]])))}, H = ${JSON.stringify(Object.fromEntries(Object.keys(HOL).map((k) => [k, [HOL[k][1], HOL[k][2]]])))}, a = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    if (!a.m || !a.h) { out.innerHTML = '<b class="t">One more answer.</b><p>Choose one in the other row too.</p>'; return; }
    var m = M[a.m], h = H[a.h];
    out.innerHTML = '<b class="t">Your profile sheet for 2027.</b><p><strong>' + m[0] + '</strong> ' + m[1] + '</p><p><strong>' + h[0] + ': ' + h[1].length + ' bank holidays in 2027.</strong> Give each one its special hours.</p><ol>' + h[1].map(function (x) { return '<li><span>' + x[0] + '</span>' + x[1] + '</li>'; }).join('') + '</ol><p class="pf"><strong>Also:</strong> Christmas Day 2027 is a Saturday and Boxing Day a Sunday. If you close on those two days as well, add them. Confirm every date, even when your hours stay the same.</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/local-seo-services-uk/',
  title: 'Local SEO Services UK: The First 3 Months, Job by Job',
  description: 'What local SEO services should deliver in three months for a UK business: nine jobs. First 2 weeks of real SEO work cost nothing.',
  h1: 'Local SEO services in the UK: the first three months, job by job',
  lede: 'Local SEO is not a mystery. It is a short list of jobs, done in order, so that a customer nearby can find you, trust you and reach you. This guide names the nine jobs a local SEO service should finish in its first three months for a UK business, the proof you can check for each one, and the UK rules that apply.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Local SEO services in the UK: a florist in a crimson apron runs across an old stone bridge at golden hour with a bouquet for a customer.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What do local SEO services include?', 'Should we hide our address on Google?', 'Which bank holidays need special hours?', 'Are fake reviews illegal in the UK?'],
  llms: 'What local SEO services should deliver in the first three months for a UK business: nine jobs with a proof the owner can check (profile ownership, name and address, hours, matching website details, service and area pages, contact on a phone, a review habit, listings and local links, photos and a monthly page), Google\'s guidelines for a shop front, a service-area business and a mix of both, a profile sheet with the 2027 bank holidays of England and Wales, Scotland and Northern Ireland for special hours, the company details a UK limited company must show on its website, the UK ban on fake reviews (CMA guidance CMA208, April 2025), questions to ask each month, and three sample screens for a made-up Ludlow florist',

  hubPic: { src: IMG + 'lsu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'lsu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a florist in a crimson apron running across an old stone bridge at golden hour with a bouquet of crimson and cream flowers, a castle and a market town behind her.',
    caption: 'An AI-made picture. A delivery in the last light of a bank holiday. The customer found her because the hours were right.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Local SEO services help a business appear when people nearby search, in Google Search, on Maps and in AI answers. In the first three months a UK business should see nine jobs done: a verified Business Profile in its own account, a name, address and hours that follow Google's guidelines, special hours for every bank holiday, a website that states the same details, a habit of asking every customer for an honest review, and correct local listings. Nobody can buy a better local position, and fake reviews are banned in the UK.</p>`,

  sections: [
    {
      id: 'nine-jobs', toc: 'The nine jobs', h2: 'What do local SEO services include in the first three months?',
      html: `
<p>Google says local results rest mainly on three things. Relevance is how well your profile matches the search. Distance is how far away the searcher is. Prominence is how well known you are, and it draws on reviews and on links from other websites. You cannot move your shop, so a local SEO service works on the other two.</p>
<p>That work fits into nine jobs. A fair service finishes them in about three months and shows you each one.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Job</th><th scope="col">What the service does</th><th scope="col" class="us">What you can check yourself</th></tr></thead>
<tbody>
<tr><th scope="row">1. Profile ownership</th><td>Claims and verifies your Google Business Profile</td><td class="us">It sits in your own Google account</td></tr>
<tr><th scope="row">2. Name, address, category</th><td>Sets them the way Google's guidelines ask</td><td class="us">The name matches your shop sign, letter for letter</td></tr>
<tr><th scope="row">3. Hours and bank holidays</th><td>Enters normal hours, then special hours for the year</td><td class="us">Every bank holiday is already there</td></tr>
<tr><th scope="row">4. Matching details on the website</th><td>Puts the same name, address and phone number on every page</td><td class="us">The foot of your homepage, on your phone</td></tr>
<tr><th scope="row">5. Service and area pages</th><td>Writes one honest page for each main service and each place you truly serve</td><td class="us">Each page says something only you could say</td></tr>
<tr><th scope="row">6. Contact on a phone</th><td>Brings call button, map and hours within one tap</td><td class="us">Time it with your thumb</td></tr>
<tr><th scope="row">7. A review habit</th><td>Sets up a way to ask every customer, and drafts replies</td><td class="us">How many were asked, not only the stars</td></tr>
<tr><th scope="row">8. Listings and local links</th><td>Corrects old listings and asks real local partners for a link</td><td class="us">A list of each one, with its web address</td></tr>
<tr><th scope="row">9. Photos and the monthly page</th><td>Adds fresh photos and reports the numbers</td><td class="us">One page, with figures from your own accounts</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Jobs 1 to 3 belong to the first month, 4 to 6 to the second and 7 to 9 to the third. One job is missing because it does not exist. In Google's words, "There's no way to request or pay for a better local ranking on Google." For the method behind each job, our older guide on <a href="/blog/how-to-do-local-seo/">how to do local SEO</a> goes step by step.</p>`,
    },
    {
      id: 'profile-sheet', toc: 'Your profile sheet', h2: 'Shop front or service area: what should your profile say?',
      html: `
<p>Most profile trouble starts with one question: where do you meet your customers? Google's guidelines treat a shop, a business that travels and a mix of the two differently. The UK adds a second question, because England and Wales, Scotland and Northern Ireland keep different bank holidays. Answer both, then hand the sheet to whoever looks after your profile.</p>
${TOOL}
<p>The dates are the government's own, read at gov.uk on 23 December 2026. Google's help page adds three details. Special hours suit a change of up to six days in a row. A business that shuts for seven days or more should be marked as temporarily closed. And it is worth confirming holiday hours even when they stay the same, so customers can see somebody checked.</p>
<p>The same guidelines are strict about the name: the one on your sign, your website and your stationery. Adding a town, a service or a slogan, as in "Demo Flowers, Best Florist Ludlow", is not permitted and can get a profile suspended. Choose the fewest categories that describe the core of your business, and give a phone number that the business controls. Your answers in the tool stay in your browser.</p>`,
    },
    {
      id: 'website', toc: 'The website part', h2: 'What must your website say to match the profile?',
      html: `
<p>Google asks you to represent the business the way it is known in the real world, on signs, stationery and other branding. Your website is part of that picture. So month two is mostly careful copying: the same name, address or service area, phone number and hours, on every page.</p>
<p>A UK limited company has a legal list as well. The government's guidance says its website must show:</p>
<ul class="rwx-checks">
<li><strong>The registered number</strong><span>The number the company was given when it was registered.</span></li>
<li><strong>The registered office address</strong><span>It may differ from the shop address. Show both, each with its label.</span></li>
<li><strong>Where the company is registered</strong><span>England and Wales, Scotland or Northern Ireland.</span></li>
<li><strong>The fact that it is a limited company</strong><span>Usually by writing the full name with "Limited" or "Ltd".</span></li>
</ul>
<p>The company name also has to appear on its publicity. Most small sites put the list at the foot of every page. If you trade in another form, check the guidance for yours.</p>
<p>Notice the small trap. Your legal name may end in "Ltd", but Google treats legal terms in a profile name as unnecessary unless your sign and paperwork show them, consistently, as part of the name. So the foot of the website says Demo Buttercross Flowers Ltd, and the profile says what the sign says.</p>
<p>After the details come the pages for each service and place, written with somebody who knows the work. If the site itself is the obstacle, the job can become part of <a href="/uk/website-development/">a rebuilt website</a>.</p>`,
    },
    {
      id: 'reviews', toc: 'Reviews and the law', h2: 'How should a local SEO service handle reviews in the UK?',
      html: `
<p>Reviews feed prominence, so month three is where some services cut corners. Since changes to UK consumer law in April 2025, the Competition and Markets Authority's guidance names three kinds of banned content: fake reviews, reviews that hide a reward, and overall scores built on fake reviews. Writing fake reviews, or commissioning somebody to write them, is among the things a business must not do.</p>
<p>Many local businesses miss the second part. The guidance applies to any trader who publishes reviews, including reviews first gathered by someone else. On a plain reading, star ratings copied onto your own homepage make you a publisher. A publisher has to take reasonable and proportionate steps to prevent and remove banned content, and should publish a policy that clearly prohibits fake reviews and states its approach to rewarded ones.</p>
<p>So a lawful review job looks modest:</p>
<ol class="rwx-steps">
<li><strong>Ask everybody.</strong> A card by the till or a link in the thank-you message, for every customer and not only the cheerful ones.</li>
<li><strong>Reward nobody.</strong> It is the simplest policy to explain and to keep.</li>
<li><strong>Reply as yourself.</strong> The service may draft and you approve. Google's own tips say a reply shows that you value the feedback.</li>
<li><strong>Publish the policy.</strong> A few plain sentences on your website.</li>
</ol>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: three months of local SEO for a Ludlow florist',
      html: `
<p>Demo Buttercross Flowers is a florist in Ludlow, Shropshire, that we made up. Hannah sells from a small shop and delivers to four nearby towns, so her profile shows an address and a service area. In January the profile name carried a slogan, the Easter hours were last year's, and the website said nothing about the company behind it. Every screen says SAMPLE, and the numbers on them are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}lsu-desk.webp" alt="Sample local SEO log for a made-up Ludlow florist: nine dated jobs from Monday 4 January to Monday 22 March 2027, with calls and reviews before and after, and the hours for the next four bank holidays, already entered." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}lsu-tab.webp" alt="Sample bank holiday hours plan on a tablet: the seven remaining bank holidays of 2027 in England and Wales, each with the shop's hours and a tick, and a note about the Christmas weekend." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}lsu-phone.webp" alt="Sample florist website on a phone: open until 17:30, call and directions buttons, Easter hours, the towns it delivers to, and the limited company details at the foot of the page." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The log is the thing to ask any service for: a date, a job and a plain sentence. The tablet holds the bank holiday plan, and the phone shows a website that agrees with the profile.</figcaption>
</figure>
<p>None of it is glamorous. Nine dated lines, a list of holidays and a few lines at the foot of a page. That is three months of local SEO when somebody has done the work, and every line can be checked in a minute.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}lsu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/local-seo-services-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four local SEO jobs for UK businesses in 15 seconds: use your real name, set your bank holiday hours, show your company details and never fake a review. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask your local SEO service each month?',
      html: `
<p>These questions are about the work, not the sales talk. Ask them at the end of every month.</p>
<ol class="rwx-checks">
<li><strong>"Which of the nine jobs moved this month, and where can I see each one?"</strong><span>A link or a screenshot for every line. "Ongoing optimisation" is not an answer.</span></li>
<li><strong>"Did you change our name, address, category or hours anywhere?"</strong><span>These are the details Google is strict about, so every change needs your yes.</span></li>
<li><strong>"Which bank holidays come next, and are the hours in?"</strong><span>Compare the sheet above with your profile.</span></li>
<li><strong>"How many customers did we ask for a review, and how?"</strong><span>If the answer includes a reward or a ready-written review, stop the job.</span></li>
<li><strong>"What do our own numbers say?"</strong><span>Your profile counts calls, requests for directions and clicks to the website. Read them in your own account.</span></li>
<li><strong>"What comes next month, and what do you need from me?"</strong><span>Photos, opening hours and customer stories can only come from you.</span></li>
</ol>
<p>Our guide to <a href="/blog/what-should-an-seo-report-include.html">what an SEO report should include</a> helps you read the page you get back.</p>`,
    },
    {
      id: 'ai-answers', toc: 'AI answers', h2: 'Do AI answers change local SEO?',
      html: `
<p>People now ask an AI assistant what they used to type into a search box: "Which florist in Ludlow is open on Easter Monday?" The assistant has to find that answer somewhere, and the likely places are your profile, your website and what other people say about you.</p>
<p>Google's guidelines hint at how machines read a business: Google can pick up what kind of business you are from your website and from mentions of you across the web. So facts that agree everywhere help. A profile that says closed, a website that says open and an old listing with last year's phone number give a machine three answers to choose from.</p>
<p>So we treat AEO and GEO, the names given to work for AI answers, as the same nine jobs done carefully, plus plain sentences on the website that answer real questions. Our <a href="/blog/aeo-and-geo-explained.html">AEO and GEO guide</a> explains the two words.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Local SEO services with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the UK, and we would rather say so at the start. We work with UK businesses online, by video call, WhatsApp and email. Kochi is five and a half hours ahead of London in winter and four and a half in summer, so when your doors open at nine, much of our working day is already done.</p>
<p>We take the nine jobs in the order of this guide. Your profile, your website and your listings stay in your name, and we are added as users. We do not write reviews and we do not promise positions. Each month you receive one page that lists what was done, with the numbers from your own accounts. The same team builds websites and business software, so we can also repair the page a job depends on.</p>
<p>Read about the service on our <a href="/uk/seo-services/">SEO page for UK businesses</a>, see <a href="/uk/seo-pricing/">what it costs</a>, or begin with <a href="/seo-free-trial/">two weeks of real work</a> before you decide.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your business name and your town.', text: 'We reply by email or WhatsApp with the first three jobs we would do on your profile and your website.' },

  faq: [
    { q: 'What do local SEO services include?', a: 'Nine jobs in the first three months: a verified Business Profile in your own account, a correct name, address and category, hours with special hours for bank holidays, matching details on the website, service and area pages, easy contact on a phone, a review habit, correct listings with local links, and photos with a monthly page of numbers.' },
    { q: 'Can a local SEO service guarantee a place on the map?', a: 'No. Google states that nobody can request or pay for a better local ranking. Local results depend mainly on relevance, distance and prominence, so a service can improve your details and your reputation, and cannot promise a position.' },
    { q: 'Should a business that works from home show its address on Google?', a: 'If you travel to your customers and do not serve them at your address, Google\'s guidelines say to hide the address and set a service area. The whole area should reach no further than about two hours of driving from where the business is based.' },
    { q: 'Do we need special hours for bank holidays?', a: 'Yes, and it is worth confirming them even when your hours do not change. In 2027 there are 8 bank holidays in England and Wales, 9 in Scotland and 10 in Northern Ireland. Christmas Day 2027 is a Saturday, so the bank holidays fall on Monday 27 and Tuesday 28 December.' },
    { q: 'What must a UK limited company show on its website?', a: 'The government\'s guidance lists four things: the registered number, the registered office address, where the company is registered (England and Wales, Scotland or Northern Ireland) and the fact that it is a limited company, usually by giving the full name with Limited or Ltd.' },
    { q: 'May a local SEO service write or reward reviews for us?', a: 'It must not write them. Since April 2025, UK consumer law bans fake reviews, reviews that hide a reward, and totals built on them. A business that publishes reviews should also publish a policy that prohibits fake reviews. Ask every customer, and reply in your own name.' },
    { q: 'Is Demo Buttercross Flowers a real business?', a: 'No. We invented the florist, its owner and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four local SEO jobs for UK businesses, in 15 seconds',
    description: 'A 15-second film for UK businesses with four local SEO jobs on screen: use your real name on your Google profile, set special hours for bank holidays, show your limited company details on the website, and never fake a review, which UK law has banned since April 2025.',
    src: '/assets/videos/blog/local-seo-services-uk.mp4',
    poster: IMG + 'lsu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/how-to-do-local-seo/' },
    { tag: 'Guide', url: '/blog/ecommerce-seo-agency-uk/' },
    { tag: 'Guide', url: '/blog/what-are-seo-services-uk.html' },
    { tag: 'Guide', url: '/blog/how-long-does-seo-take-uk.html' },
    { tag: 'Service', url: '/uk/seo-services/', title: 'SEO, AEO and GEO for UK businesses' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177?hl=en-GB' },
    { label: 'Google Business Profile Help: How to set special hours', url: 'https://support.google.com/business/answer/6303076?hl=en-GB' },
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en-GB' },
    { label: 'GOV.UK: UK bank holidays', url: 'https://www.gov.uk/bank-holidays' },
    { label: 'GOV.UK: Running a limited company, signs, stationery and promotional material', url: 'https://www.gov.uk/running-a-limited-company/signs-stationery-and-promotional-material' },
    { label: 'Competition and Markets Authority: Fake reviews, CMA208 (April 2025)', url: 'https://www.gov.uk/government/publications/fake-reviews-cma208' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Buttercross Flowers is invented, and so are the numbers on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
