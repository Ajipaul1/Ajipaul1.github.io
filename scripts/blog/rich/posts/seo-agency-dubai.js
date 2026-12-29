'use strict';
// Target: "seo agency dubai" in the UAE (8.1K searches a month, difficulty 57), numbers from the owner's keyword research.
// UAE SEO set. Angle: hiring an SEO agency in Dubai by the AGREEMENT and the FIRST 90 DAYS: eight clauses the agreement
// should hold, an agreement checker that lists the missing clauses with a sentence to ask for, the access levels Google
// publishes for Search Console and Business Profile, Google's link spam list, and days 1 to 30, 31 to 60 and 61 to 90.
// Not repeated here: six proofs to ask for (best-seo-agency-abu-dhabi), how "top 10" lists are made (best-seo-agency-dubai),
// what the services include month by month (seo-services-uae), which channel first (digital-marketing-agency-uae).
// Every rule below was read at developers.google.com, support.google.com and tdra.gov.ae on 28 Dec 2026.
// tax.gov.ae could not be reached that day, so the page gives NO tax wording for the invoice. No competitor names.
const IMG = '/assets/images/blog/seo-agency-dubai/';

// key: [button, heading in the result, one sentence to ask for]
const CLAUSE = {
  own: ['Accounts stay in our name', 'Who owns the accounts', 'The client owns the domain name, the website, the Search Console property, the statistics account and the Business Profile. The agency is added as a user and is never the only owner.'],
  acc: ['A list of who has access', 'The access list', 'The agency keeps a list of each person with access, the account and the level, and sends the client a new list within two working days of any change.'],
  rep: ['A report every month', 'The monthly report', 'By the fifth working day of each month the agency sends one page: every change made, with its date and reason, and the numbers from the client\'s own accounts.'],
  ntc: ['A notice period', 'The notice period', 'Either side may end this agreement with thirty days of written notice by email. No fee is due for any time after the last day.'],
  wri: ['Who writes, who approves', 'Who writes and who approves', 'Nothing is published on the client\'s website or profiles until a person named by the client has approved it in writing.'],
  lnk: ['Rules on links', 'Rules on links', 'The agency does not buy, swap or automate links. Paid placements carry a sponsored or nofollow label, and every link it arranges is listed in the monthly report.'],
  hnd: ['Handover when we leave', 'Handover when you leave', 'Within seven days of the last day the agency hands over all files, text and logins, removes its own users and deletes its verification tokens.'],
  fee: ['What the fee covers', 'The fee and what it covers', 'The monthly fee covers the tasks listed in this agreement. Extra work starts only after the client has agreed to it, and to its cost, in writing.'],
};
const TOOL = `
<style>
.agc{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.agc-q{ padding:18px 22px 20px; } .agc-q b{ display:block; margin-bottom:12px; }
.agc-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .agc-o{ grid-template-columns:repeat(2,1fr); } }
.agc button{ min-height:52px; padding:8px 14px; font:inherit; font-weight:600; line-height:1.25; text-align:left; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.agc-o button{ display:flex; align-items:center; gap:12px; }
.agc-o button i{ flex:none; width:26px; height:26px; border-radius:6px; border:2px solid #63707f; display:grid; place-items:center; font-style:normal; font-size:17px; line-height:1; color:transparent; }
.agc-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .agc-o button[aria-pressed=true] i{ background:#F6C945; border-color:#F6C945; color:#0B2036; }
.agc button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.agc-x{ display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; } .agc-x button{ min-height:48px; font-weight:500; border-style:dashed; }
.agc-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .agc-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.agc-r p{ margin:10px 0 0; } .agc-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.agc-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .agc-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
.agc-r p.pf{ padding-top:12px; border-top:1px solid #2b506e; } .agc-r p.pf strong{ color:#fff; }
</style>
<div class="agc" id="agc">
  <div class="agc-q"><b id="agc-a">Which of these can you find in the draft? Tap each one that is there.</b>
    <div class="agc-o" role="group" aria-labelledby="agc-a">${Object.keys(CLAUSE).map((k) => `<button type="button" data-k="${k}" aria-pressed="false"><i aria-hidden="true">&#10003;</i>${CLAUSE[k][0]}</button>`).join('')}</div>
    <div class="agc-x"><button type="button" data-a="all">No draft yet? Show all eight</button><button type="button" data-a="clr">Clear</button></div>
  </div>
  <div class="agc-r" id="agc-r" aria-live="polite"><b class="t">Eight clauses, eight taps.</b><p>The missing ones appear here, each with one sentence to ask for.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('agc'), out = document.getElementById('agc-r'), C = ${JSON.stringify(Object.fromEntries(Object.keys(CLAUSE).map((k) => [k, [CLAUSE[k][1], CLAUSE[k][2]]])))};
  var btns = box.querySelectorAll('button[data-k]'), first = out.innerHTML;
  function setAll(v) { [].forEach.call(btns, function (x) { x.setAttribute('aria-pressed', v); }); }
  function show() {
    var miss = [];
    [].forEach.call(btns, function (x) { if (x.getAttribute('aria-pressed') !== 'true') miss.push(x.dataset.k); });
    var n = btns.length - miss.length;
    if (!miss.length) { out.innerHTML = '<b class="t">All eight are there.</b><p>Now read the numbers inside them: the days of notice, the days for the handover and the day the report arrives. Then sign.</p>'; return; }
    out.innerHTML = '<b class="t">' + (n ? n + ' of 8 found. Ask for ' + (miss.length === 1 ? 'this one' : 'these ' + miss.length) + '.' : 'Ask for all eight.') + '</b><ol>' + miss.map(function (k) { return '<li><span>Missing: ' + C[k][0] + '</span>' + C[k][1] + '</li>'; }).join('') + '</ol><p class="pf"><strong>Before you sign:</strong> send this list to the agency and ask for each sentence, or its own version of it, in the agreement.</p>';
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); show(); }
    else if (b.dataset.a === 'all') { setAll('false'); show(); }
    else { setAll('false'); out.innerHTML = first; }
  });
})();
</script>`;

module.exports = {
  url: '/blog/seo-agency-dubai/',
  title: 'SEO Agency Dubai: The Agreement and the First 90 Days',
  description: 'Hiring an SEO agency in Dubai? Eight clauses for the agreement and a first-90-days plan. Test us first: 2 weeks of real SEO work, no card.',
  h1: 'SEO agency in Dubai: the agreement and the first 90 days',
  lede: 'Before any work starts, the agreement with an SEO agency settles what matters later: who owns the accounts, what arrives each month and how you can leave. This guide gives a Dubai business owner eight clauses to look for, a checker for the draft on the desk, and a plain plan for the first 90 days.',
  datePublished: '2026-12-28',
  region: 'United Arab Emirates',
  hreflang: 'en-ae',
  locale: 'en_AE',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'SEO agency Dubai: a business owner in a linen suit runs along a beach walk in Dubai at golden hour, the sea and glass towers far behind.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What should an SEO agreement include?', 'Who should own our Google accounts?', 'What happens in the first 90 days?', 'Can an agency guarantee first place?'],
  llms: 'How to hire an SEO agency in Dubai by the agreement and the first 90 days: eight clauses the agreement should hold (who owns the accounts, the access list, the monthly report, the notice period, who writes and who approves, rules on links, handover, what the fee covers), an agreement checker that lists the missing clauses with a sentence to ask for, the access levels Google publishes for Search Console and Business Profile, the .ae domain licence, Google\'s link spam list, a table for days 1 to 30, 31 to 60 and 61 to 90, Google\'s own advice on choosing an SEO, and three sample screens for a made-up bakery near Dubai Marina',

  hubPic: { src: IMG + 'sad-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'sad-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a man in his forties in a sand-coloured linen suit, a turquoise shirt and a terracotta pocket square, running towards the camera along an open beach walk in Dubai at golden hour, with a calm sea and tall glass towers far behind.',
    caption: 'An AI-made picture. With the agreement settled, an owner can run at his own business and leave the search work in safe hands.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Before you hire an SEO agency in Dubai, read the agreement for eight clauses: your accounts stay in your name, a list of who has access, one report a month, a notice period, who writes and who approves, rules on links, a handover when you leave, and what the fee covers. Then expect three stages: days 1 to 30 for reading and planning, days 31 to 60 for repairs, and days 61 to 90 for new pages and a review. Google's own advice is to walk away from anybody who guarantees first place.</p>`,

  sections: [
    {
      id: 'clauses', toc: 'Eight clauses', h2: 'What should an agreement with an SEO agency in Dubai say?',
      html: `
<p>A good agreement is short. You can read it in ten minutes, and it answers eight questions. None of them costs an honest agency anything.</p>
<ol class="rwx-steps">
<li><strong>Who owns the accounts.</strong> The domain name, the website, Search Console, the statistics account and the Business Profile on Google Maps belong to your business. The agency is added as a user.</li>
<li><strong>The access list.</strong> One page that names each person at the agency, the account and the level of access. It is updated when their staff change.</li>
<li><strong>The monthly report.</strong> What was changed, on which date and why, with numbers taken from your own accounts. The day it arrives is named.</li>
<li><strong>The notice period.</strong> A number of days, the way notice is given, and what is paid up to the last day.</li>
<li><strong>Who writes and who approves.</strong> Nothing goes onto your site or your profile until a named person on your side has said yes.</li>
<li><strong>Rules on links.</strong> No bought links, no swapping schemes, and a list of every link the agency arranges.</li>
<li><strong>Handover when you leave.</strong> Files, words, logins and the list of changes come to you within a fixed number of days, and the agency's access ends.</li>
<li><strong>The fee and what it covers.</strong> The tasks inside the monthly fee, and a rule that extra work needs your written yes first.</li>
</ol>
<p>Why these eight? Google tells businesses plainly that they are responsible for what the companies they hire do in their name. It adds that if an SEO creates misleading content for you, it is your site that can be removed from its index. The agreement is where you keep control.</p>
<p>One thing is left out on purpose. This guide gives no tax wording for the invoice: ask your accountant what it must show. For the money itself, see <a href="/ae/seo-pricing/">what SEO costs in the UAE</a>.</p>`,
    },
    {
      id: 'checker', toc: 'Check your draft', h2: 'Does your draft agreement have all eight? Check it here',
      html: `
${TOOL}
<p>The sentences are plain English for a conversation, not legal drafting. The numbers in them, such as thirty days of notice and seven days for the handover, are our suggestions. Change them to suit your business, and have a lawyer in the UAE read the final agreement. Your taps stay in your browser.</p>`,
    },
    {
      id: 'access', toc: 'Access levels', h2: 'Which access should a Dubai SEO agency get, and at what level?',
      html: `
<p>"Access" is not one thing. Each account has levels, and the agreement should name the level, not only the account.</p>
<ul class="rwx-checks">
<li><strong>Search Console</strong><span>Google's report on how your site appears in search. It has owners, full users and restricted users. Only an owner can add or remove people, so the owner should be you. For a first audit, Google's advice is reading access only.</span></li>
<li><strong>Business Profile</strong><span>Your listing on Google Maps. It has owners and managers. A manager can edit details and reply to reviews, but cannot add or remove people or delete the profile. Manager is the right level for an agency.</span></li>
<li><strong>The .ae domain name</strong><span>In the UAE a .ae name is granted as a licence. The .ae Domain Administration at the TDRA publishes policies for moving a name to another holder, for changing registrar and for the domain password. Keep the licence and the password with your business.</span></li>
<li><strong>The website itself</strong><span>One login for each person, never a shared one, so that the list of changes can say who did what.</span></li>
</ul>
<p>Two details are worth knowing before day one. Somebody newly added to a Business Profile, as owner or manager, must wait seven days before they can remove other people or move the primary ownership. And when a verified owner is removed from Search Console, Google's help page says to delete that person's verification token too. With the token still on the site, they can make themselves an owner again.</p>
<p>That is why the handover clause names tokens, and why the access list should exist from the first week.</p>`,
    },
    {
      id: 'links', toc: 'Rules on links', h2: 'What should the agreement say about links?',
      html: `
<p>Google finds most new pages by following links, and its starter guide says that links from other sites come naturally over time. Shortcuts are where the risk sits. Google's spam policies list what it treats as link spam, and the agreement should rule these out by name:</p>
<ul class="rwx-checks">
<li><strong>Bought links</strong><span>Money, goods or services given in exchange for a link that is meant to lift your ranking.</span></li>
<li><strong>Swapping schemes</strong><span>Sites that agree to link to each other, done in bulk.</span></li>
<li><strong>Automatic links</strong><span>Programs or services that create links to your site.</span></li>
<li><strong>Weak directories</strong><span>Low-quality directory and bookmark sites.</span></li>
</ul>
<p>Advertising is allowed. Google accepts paid links when they carry a label in the code, rel="nofollow" or rel="sponsored", so that the link passes no ranking credit. So the clause can be short: no link spam as Google defines it, paid placements labelled, and every link the agency arranges listed in the monthly report with its address.</p>
<p>One more line from Google's advice on hiring belongs here: "You should never have to link to an SEO." If the draft asks for a credit link to the agency at the foot of your pages, strike it out.</p>`,
    },
    {
      id: 'ninety-days', toc: 'The first 90 days', h2: 'What should happen in the first 90 days with an SEO agency?',
      html: `
<p>Ninety days will not finish the job. It is long enough to see whether the agency works the way it promised. Each stage should leave something you can hold.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Stage</th><th scope="col">The agency does</th><th scope="col">You do</th><th scope="col" class="us">What you should see</th></tr></thead>
<tbody>
<tr><th scope="row">Days 1 to 30: reading and planning</th><td>Reads your site and accounts with reading access. Lists what Google has stored and what is broken. Writes down the starting numbers.</td><td>Add them as users. Name the person who approves. Answer their questions about your customers.</td><td class="us">The access list, the starting numbers and a dated plan of the first changes</td></tr>
<tr><th scope="row">Days 31 to 60: repairs</th><td>Makes the agreed repairs, rewrites the main pages and tidies your Business Profile. Notes every change with its date.</td><td>Approve words within the agreed days. Send real photographs and facts.</td><td class="us">The first monthly report, and your changed pages live on the site</td></tr>
<tr><th scope="row">Days 61 to 90: new pages and review</th><td>Adds pages that answer buyers' questions. Asks suppliers and local press for the first honest links.</td><td>Tell them what customers ask at the counter. Read each report against the starting numbers.</td><td class="us">The second report, and at day 90 a review with a clear choice: continue, change or stop</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Notice what the last column does not hold: a position in Google. The starter guide says a change can take from a few hours to several months to show, and that in general you should wait a few weeks before judging it. So judge the first 90 days by the work you can see, and the numbers by their direction.</p>
<p>If your site is about to be rebuilt, bring the agency in early. Google calls a redesign a great time to hire, because search can then be planned into the new site from the start. Our guide to choosing a <a href="/blog/web-design-company-dubai/">web design company in Dubai</a> covers that side.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a bakery near Dubai Marina signs with an agency',
      html: `
<p>Demo Marina Bakehouse is a business we made up. Karim bakes sourdough and croissants a short walk from Dubai Marina, and most new customers find him on a phone map. He holds a draft agreement from an agency, with a start date of Monday 4 January 2027. Every screen says SAMPLE, and the numbers are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}sad-desk.webp" alt="Sample agreement check for a made-up Dubai bakery: eight clauses in a list, six found and two missing, each missing one with a sentence to ask for, beside tiles for 30 days of notice and 7 days for the handover." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}sad-tab.webp" alt="Sample 90-day plan on a tablet: three stages from Monday 4 January to Saturday 3 April 2027, each with what the agency does, what the owner does and what he should see." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}sad-phone.webp" alt="Sample first monthly report on a phone, sent on Wednesday 3 February 2027: dated changes, January numbers from the bakery's own Search Console and an access list with no change." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. Desktop: the draft agreement checked against the eight clauses. Tablet: the first 90 days in three stages. Phone: the first monthly report, on one screen.</figcaption>
</figure>
<p>Two clauses were missing from Karim's draft: the handover and the rules on links. He asked for both before he signed. That is the whole point of checking first: a missing clause is cheap to add on day zero and awkward to add on day 200.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}sad-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/seo-agency-dubai.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checks before you sign with an SEO agency in Dubai, in 15 seconds: keep every account in your name, give reading access first, rule out bought links, and plan days 1 to 90. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What does Google advise you to ask before you choose an SEO agency?',
      html: `
<p>Google publishes a page of advice on hiring an SEO. It is short, and worth ten minutes before any meeting. These six questions follow it, in our words.</p>
<ol class="rwx-checks">
<li><strong>"May we see earlier work, and speak to one of those clients?"</strong><span>Google suggests asking past clients whether the service was useful and easy to work with.</span></li>
<li><strong>"What do you expect to happen, by when, and how will you measure it?"</strong><span>Listen for realistic estimates, with the work behind them.</span></li>
<li><strong>"What is your experience in our trade, and in Dubai?"</strong><span>Google lists industry, country and city as fair things to ask about.</span></li>
<li><strong>"Will you tell us every change you make, and why?"</strong><span>This is the monthly report, clause three.</span></li>
<li><strong>"Which Google guidance supports this recommendation?"</strong><span>Google does not endorse outside SEO tools, and says to check their findings against its own documents.</span></li>
<li><strong>"What do you want to know about us?"</strong><span>A good agency asks what makes you different, who you compete with and how customers find you.</span></li>
</ol>
<p>The warning signs are just as clear: a guarantee of first place, a claimed special relationship with Google, emails out of the blue, and secrecy about the method.</p>
<p>The same page now covers AI answers. It lists optimising for generative AI among the services an SEO may offer, and it tells businesses to check any advice sold as AEO or GEO against Google's official guidance. So ask for that work inside the same agreement and the same monthly report: no second contract and no secret method. Our own service is on the <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'How does TechAuditPros work with businesses in Dubai?',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in Dubai or anywhere else in the UAE, and we say so first. We work with businesses in the Emirates online, by video call, WhatsApp and email. Kochi is one and a half hours ahead of the UAE all year, as neither country changes its clocks, so the two working days sit almost on top of each other.</p>
<p>Hold us to this guide. Your accounts stay in your name and we are added as users. Each month you get one page that lists what was done, with the numbers from your own accounts. We do not write reviews and we do not promise positions. Ask us for the other clauses in writing before any work begins, as you would ask anybody else.</p>
<p>The same team builds websites and business software, and you can open our <a href="/demo/">live demos</a> today. Our work for the city is on the <a href="/ae/dubai/">page for Dubai businesses</a>, the company in plain facts is on <a href="/facts/">one page</a>, and you can begin with <a href="/seo-free-trial/">two weeks of real work</a> before you decide.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your website address.', text: 'We reply within 1 working day to book a 30-minute call about your first 30 days.' },

  faq: [
    { q: 'What should an agreement with an SEO agency in Dubai include?', a: 'Eight clauses: who owns the accounts, a list of who has access, a monthly report, a notice period, who writes and who approves, rules on links, a handover when you leave, and what the fee covers. Ask for any missing clause before you sign, and have a UAE lawyer read the final text.' },
    { q: 'What should an SEO agency do in the first 90 days?', a: 'Days 1 to 30 are for reading your site and accounts, writing down the starting numbers and agreeing a dated plan. Days 31 to 60 are for repairs and rewritten main pages. Days 61 to 90 bring new pages, the first honest links and a review where you choose to continue, change or stop.' },
    { q: 'How long does SEO take to show results?', a: 'Google\'s starter guide says a change can take from a few hours to several months to show, and that in general you should wait a few weeks before judging it. Nobody can promise a date. Ask for the monthly list of changes, so that you can see the work while you wait.' },
    { q: 'Can an SEO agency in Dubai guarantee first place on Google?', a: 'No. Google says that nobody can guarantee a number one ranking, and it tells businesses to find someone else when an SEO promises first place, and to beware of any claim of a special relationship with Google.' },
    { q: 'Who should own the Google accounts and the domain name?', a: 'Your business. In Search Console only an owner can add or remove people, so the owner should be you. On a Business Profile a manager cannot add or remove people or delete the profile, which makes manager the right level for an agency. A .ae domain name is granted as a licence: keep it in your business name.' },
    { q: 'Can an agency outside the UAE do SEO for a Dubai business?', a: 'Yes. We are one: TechAuditPros works from Kochi, India, one and a half hours ahead of the UAE, by video call, WhatsApp and email. Wherever the agency sits, keep every account in your own name and ask for the same eight clauses.' },
    { q: 'Is Demo Marina Bakehouse a real business?', a: 'No. We invented the bakery, its owner and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four checks before you sign with an SEO agency in Dubai, in 15 seconds',
    description: 'A 15-second film for business owners in Dubai with four checks on screen before signing with an SEO agency: keep every account in your own name, give reading access first, rule out bought links, and plan days 1 to 90, because Google says to wait a few weeks before judging a change.',
    src: '/assets/videos/blog/seo-agency-dubai.mp4',
    poster: IMG + 'sad-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-28T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/best-seo-agency-dubai/' },
    { tag: 'Guide', url: '/blog/seo-services-uae/' },
    { tag: 'UAE', url: '/ae/seo-pricing/', title: 'SEO pricing in the UAE' },
    { tag: 'UAE', url: '/ae/dubai/', title: 'TechAuditPros for Dubai businesses' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
    { tag: 'Guide', url: '/blog/web-design-company-dubai/' },
    { tag: 'Guide', url: '/blog/website-development-company-uae/' },
  ],

  sources: [
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Search Central: Spam policies for Google web search (link spam)', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
    { label: 'Google Search Central: SEO Starter Guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
    { label: 'Search Console Help: Managing owners, users and permissions', url: 'https://support.google.com/webmasters/answer/7687615' },
    { label: 'Google Business Profile Help: Manage your Business Profile owners and managers', url: 'https://support.google.com/business/answer/3403100' },
    { label: 'TDRA, .ae Domain Administration: .aeDA policies', url: 'https://tdra.gov.ae/en/aeda/ae-policies' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Marina Bakehouse is invented, and so are the numbers on its screens. This is general information, not legal advice for your case. Checked on 28 December 2026.',
};
