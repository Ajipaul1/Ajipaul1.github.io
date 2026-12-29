'use strict';
// Target: "best web design company in uae" in the UAE (720 a month, difficulty 53), numbers from the owner's keyword research.
// UAE web set, page 4. Angle: no company is "best" for every business, so the owner scores three shortlisted companies
// on five things they can check themselves: speed in Google's public tool, the phone layout, the Arabic version,
// who owns the domain and accounts, and a written hand-over. We never call ourselves the best.
// Not repeated here: what a UAE site must include (web-design-services-uae), the brief before a build
// (website-development-company-uae), one site on three screens (responsive-web-design-company-uae), licence checks (Dubai page).
// Every rule below was read at developers.google.com, web.dev, tdra.gov.ae and u.ae on 23 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/best-web-design-company-uae/';

const CHECKS = [
  ['s', 'Speed', 'Two recent sites pass Google\'s speed test on the mobile tab.'],
  ['p', 'Phone layout', 'On your own phone you can read, tap and send an enquiry.'],
  ['a', 'Arabic version', 'Arabic pages have their own addresses and full Arabic text.'],
  ['o', 'Ownership', 'The domain and the accounts will be in your company\'s name.'],
  ['h', 'Hand-over', 'A written hand-over list is attached to the contract.'],
];
const CO = ['A', 'B', 'C'];
const MARK = [['0', 'No'], ['1', 'Partly'], ['2', 'Yes']];
const TOOL = `
<style>
.bwa{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.bwa-q{ padding:16px 18px; border-bottom:1px solid var(--line); } .bwa-q b{ display:block; font-size:1.05rem; } .bwa-d{ display:block; margin:2px 0 10px; color:#3d4b5a; line-height:1.4; }
.bwa-row{ display:grid; grid-template-columns:34px repeat(3,1fr); gap:8px; align-items:center; margin-top:8px; }
.bwa-row i{ font-style:normal; font-weight:700; color:#0B2036; text-align:center; }
.bwa-row button{ min-height:48px; padding:6px 4px; font:inherit; font-weight:600; line-height:1.2; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.bwa-row button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .bwa-row button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.bwa-r{ padding:22px 18px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .bwa-r b.t{ display:block; font-size:1.35rem; line-height:1.25; color:#fff; }
.bwa-r p{ margin:12px 0 0; } .bwa-r p.bwa-w{ padding-top:12px; border-top:1px solid #2b506e; } .bwa-r p strong{ color:#F6C945; }
.bwa-t{ display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-top:14px; }
.bwa-t div{ padding:12px 6px; border-radius:10px; background:#17466b; text-align:center; color:#fff; } .bwa-t div.lead{ background:#0f6b4f; outline:2px solid #F6C945; }
.bwa-t span{ display:block; font-size:.78rem; letter-spacing:.06em; text-transform:uppercase; color:#F6C945; } .bwa-t b{ display:block; font-size:1.9rem; line-height:1.1; } .bwa-t em{ font-style:normal; font-size:.8rem; color:#dbe6ef; }
</style>
<div class="bwa" id="bwa-card">
${CHECKS.map(([k, t, d]) => `  <div class="bwa-q"><b>${t}</b><span class="bwa-d">${d}</span>${CO.map((c) => `<div class="bwa-row" role="group" aria-label="${t}: company ${c}"><i aria-hidden="true">${c}</i>${MARK.map(([v, l]) => `<button type="button" data-c="${k}" data-k="${c}" data-v="${v}" aria-pressed="false" aria-label="Company ${c}: ${l}">${l}</button>`).join('')}</div>`).join('')}</div>`).join('\n')}
  <div class="bwa-r" id="bwa-r" aria-live="polite"><b class="t">Fifteen answers, one leader.</b><p>Mark companies A, B and C on each of the five checks. The totals appear here.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('bwa-card'), out = document.getElementById('bwa-r'), N = ['A', 'B', 'C'], T = ${JSON.stringify(Object.fromEntries(CHECKS.map((c) => [c[0], c[1].charAt(0) === 'A' ? c[1] : c[1].toLowerCase()])))}, K = Object.keys(T), a = {};
  function draw() {
    var t = { A: 0, B: 0, C: 0 }, n = 0, k, head, note, max = -1, L = [];
    for (k in a) { n++; t[k.charAt(1)] += a[k]; }
    if (n < 15) { head = n + ' of 15 answers in.'; note = 'Keep going. The card names the leader when every row is filled.'; }
    else {
      max = Math.max(t.A, t.B, t.C); L = N.filter(function (c) { return t[c] === max; });
      if (L.length === 1) {
        var weak = K.filter(function (q) { return a[q + L[0]] < 2; }).map(function (q) { return T[q]; });
        head = 'Company ' + L[0] + ' leads with ' + max + ' out of 10.';
        note = weak.length ? 'Before you sign, ask it again about: ' + weak.join(', ') + '.' : 'Full marks. Ask for every answer in writing.';
      } else {
        head = (L.length === 3 ? 'All three are' : 'Companies ' + L.join(' and ') + ' are') + ' level on ' + max + ' out of 10.';
        note = 'Let ownership and the hand-over decide. Those two are the hardest to put right later.';
      }
    }
    var stop = N.filter(function (c) { return a['o' + c] === 0; });
    out.innerHTML = '<b class="t">' + head + '</b><div class="bwa-t">' + N.map(function (c) { return '<div' + (L.length === 1 && L[0] === c ? ' class="lead"' : '') + '><span>Company ' + c + '</span><b>' + t[c] + '</b><em>out of 10</em></div>'; }).join('') + '</div><p>' + note + '</p>' +
      (stop.length ? '<p class="bwa-w"><strong>Stop sign:</strong> company ' + stop.join(' and ') + ' scored nothing on ownership. Leave it out, whatever the total.</p>' : '');
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-c]'); if (!b) return; a[b.dataset.c + b.dataset.k] = +b.dataset.v;
    [].forEach.call(b.parentNode.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b); });
    draw();
  });
})();
</script>`;

module.exports = {
  url: '/blog/best-web-design-company-uae/',
  title: 'Best Web Design Company in UAE: A Scoring Card',
  description: 'No web design company is best for every UAE business. Score three on speed and Arabic. Our starter price is published, domain included.',
  h1: 'Best web design company in UAE: score three before you choose',
  lede: 'Every list of the "best" web design companies in the UAE names a different winner, because best depends on the business that is asking. This guide gives you a fairer way to choose. Shortlist three companies, run five checks that you can do yourself in an afternoon, and add up the marks. The card below does the sums.',
  datePublished: '2026-12-24',
  region: 'United Arab Emirates',
  hreflang: 'en-ae',
  locale: 'en_AE',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Best web design company in UAE: a curtain maker runs along the Sharjah waterfront at golden hour with a roll of gold fabric.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Which web design company is best in the UAE?', 'How do I test a website\'s speed?', 'Who should own my .ae domain?', 'What is a website hand-over?'],
  llms: 'A scoring card for UAE business owners who are choosing between three shortlisted web design companies: five checks marked 0 to 2 (speed in Google PageSpeed Insights with the Core Web Vitals targets of 2.5 seconds, 200 milliseconds and 0.1; the phone layout and mobile-first indexing; the Arabic version on its own addresses with a visible language switch; the domain and accounts in the client\'s name, with the .ae WHOIS lookup; a written hand-over list), an interactive card that totals three companies out of 10 and names the leader, questions for the first call, and three sample screens for a made-up Sharjah curtain maker',

  hubPic: { src: IMG + 'bwa-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'bwa-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in an emerald green jacket running along the Sharjah waterfront at golden hour with a roll of soft gold fabric under her arm, seen from a low camera, palms and the skyline far behind her.',
    caption: 'An AI-made picture. The curtains are the part she knows. Choosing who builds the website is the part this guide helps with.' },

  answerHtml: `
<p><span class="tag">Short answer</span>There is no single best web design company in the UAE. The right one depends on your trade, your customers and your languages. Shortlist three, then mark each from 0 to 2 on five things you can check yourself: speed in Google's PageSpeed Insights, where the main content should appear within 2.5 seconds; the layout on your own phone; an Arabic version with its own addresses; the domain and accounts in your company's name; and a written hand-over. The highest total out of 10 leads. A zero on ownership rules a company out.</p>`,

  sections: [
    {
      id: 'no-best', toc: 'Why no company is "best"', h2: 'Is there one best web design company in the UAE?',
      html: `
<p>No, and the lists prove it. Search for the best web design company in the UAE and you will meet dozens of rankings, each with a different top ten. Most of them sort companies by things a list can count: how many reviews, how many staff, what hourly rate. A list is a good place to collect names.</p>
<p>What a list cannot know is your business. A furniture showroom in Abu Dhabi that takes orders in Arabic and English needs different strengths from a parts trader in Sharjah whose buyers send photos of what they want. A company that suits one can be wrong for the other.</p>
<p>So change the question. Not "who is best?" but "which of my three is best for us, on things I can test?" Take three names from any list, from a friend in your trade, or from our pages for <a href="/ae/abu-dhabi/">Abu Dhabi</a> and <a href="/ae/dubai/">Dubai</a>. Three is enough to compare and few enough to test properly. Then put all three through the same five checks.</p>`,
    },
    {
      id: 'five-checks', toc: 'The five checks', h2: 'What can you check yourself before you sign?',
      html: `
<p>Each check uses something public, or something you can ask for in one email. None of them needs you to read code. A company earns 2 marks for a clear pass, 1 for a partial pass and 0 for a fail.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Check</th><th scope="col">How you test it yourself</th><th scope="col" class="us">2 marks</th><th scope="col">0 marks</th></tr></thead>
<tbody>
<tr><th scope="row">Speed</th><td>Put two of the company's recent client sites into Google's PageSpeed Insights and read the mobile tab</td><td class="us">Both sites pass the Core Web Vitals assessment</td><td>Neither passes, or the company will not name two sites</td></tr>
<tr><th scope="row">Phone layout</th><td>Open the same two sites on your own phone and send an enquiry</td><td class="us">Everything from the big screen is there, and every button is easy to tap</td><td>Text you must pinch to read, or parts of the page missing</td></tr>
<tr><th scope="row">Arabic version</th><td>Tap the language switch and watch the address bar</td><td class="us">Arabic pages with their own addresses and fully translated text</td><td>Only the menu changes, or the switch leads nowhere</td></tr>
<tr><th scope="row">Ownership</th><td>Ask in whose name the domain and the accounts will be registered</td><td class="us">Your company's name, confirmed in writing</td><td>"We keep those safe for you"</td></tr>
<tr><th scope="row">Hand-over</th><td>Ask for the hand-over list before the contract</td><td class="us">A written list of what you receive, with a date</td><td>"We will sort that out at the end"</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>That makes 10 marks for each company.</p>`,
    },
    {
      id: 'score-card', toc: 'Your scoring card', h2: 'Which of your three companies leads?',
      html: `
<p>Call your companies A, B and C while you mark them. A famous name or a charming salesperson then counts for nothing, which is the idea.</p>
${TOOL}
<p>A total is a guide, not a verdict. Two rules keep it honest. Mark what you saw, not what you were promised. And treat a zero on ownership as a stop sign: a slow page can be made faster next month, but a domain held in somebody else's name is a much harder thing to put right. Your answers stay in your browser.</p>`,
    },
    {
      id: 'speed', toc: 'Test the speed', h2: 'How do you test a web design company\'s speed claims?',
      html: `
<p>Every company says that its websites are fast. You do not have to take that on trust, because Google runs a public tool called PageSpeed Insights. Ask each company for two websites that it finished in the last year. Then:</p>
<ol class="rwx-steps">
<li><strong>Paste one address.</strong> Open PageSpeed Insights, paste the address of a page and wait for the report.</li>
<li><strong>Read the mobile tab first.</strong> The tool reports on phones and on desktop computers separately. The next section explains why the phone comes first.</li>
<li><strong>Find the real-visitor result.</strong> The top of the report shows what real Chrome users experienced over the previous 28 days, sorted into good, needs improvement and poor, with green, amber and red bars. When one page has too few visitors, the tool falls back to figures for the whole site.</li>
<li><strong>Read the assessment.</strong> A page passes the Core Web Vitals assessment when all three measures below are good.</li>
</ol>
<ul class="rwx-checks">
<li><strong>The main content appears within 2.5 seconds</strong><span>Largest Contentful Paint: the wait before a visitor sees what they came for.</span></li>
<li><strong>The page answers a tap within 200 milliseconds</strong><span>Interaction to Next Paint. Above that, a button feels stuck.</span></li>
<li><strong>The layout shift score is 0.1 or less</strong><span>Cumulative Layout Shift. A high score means things jump while you try to tap them.</span></li>
</ul>
<p>Google sets each target at the 75th percentile, so about three visits in every four should meet it. Lower down, the report also shows a laboratory test: one simulated visit, which helps engineers to find faults. Mark the company on the real-visitor result when there is one.</p>
<p>Give 2 marks when both sites pass, 1 when one passes, and 0 when neither does. Then test your own website the same way. That result is the mark your new site has to beat.</p>`,
    },
    {
      id: 'phone-arabic', toc: 'Phone and Arabic', h2: 'What should the phone layout and the Arabic version look like?',
      html: `
<p>Google stores and ranks pages from the phone version of a site, which it reads with a crawler that behaves like a smartphone. Its guidance asks for the same content on the phone as on the desktop. So a design that hides half a page on a small screen hides it from Google as well.</p>
<ul class="rwx-checks">
<li><strong>The same words on both screens</strong><span>Compare one service page on a laptop and on your phone. Opening hours, the full service list and the enquiry form should all still be there.</span></li>
<li><strong>One thumb is enough</strong><span>Can you call, send a message and fill in the form without zooming?</span></li>
<li><strong>Arabic at its own address</strong><span>Google recommends a different address for each language version, not one page that changes language by cookie or browser setting.</span></li>
<li><strong>Real Arabic, all the way down</strong><span>Google works out a page's language from the words visitors can see. It advises against translating only the menus, and against two languages side by side.</span></li>
<li><strong>A switch that people can see</strong><span>Google also asks sites not to redirect visitors by a guess at their language. A plain link lets each person choose.</span></li>
</ul>
<p>If you do not need Arabic yet, mark this line on whether the company has built a two-language site before. Our guide to a <a href="/blog/responsive-web-design-company-uae/">responsive web design company in the UAE</a> shows one site on three screen sizes.</p>
<p>These two checks also matter for AI answers. An assistant can only repeat what a page says in plain text, so a page that is complete on a phone, in both languages, gives it something to quote. Our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a> explains those three terms.</p>`,
    },
    {
      id: 'ownership', toc: 'Ownership and hand-over', h2: 'Who should own the domain, the accounts and the hand-over?',
      html: `
<p>You should, from the first day. Nothing goes wrong here until the day you want to leave.</p>
<p><strong>The domain.</strong> The .ae Domain Administration, on the website of the Telecommunications and Digital Government Regulatory Authority (TDRA), offers a public WHOIS lookup for the current registration data of a .ae name. It also sets the rules on who may hold a .ae name and handles disputes. Ask in whose name yours will be registered. After the launch, look it up and compare the record with the promise.</p>
<p><strong>The accounts.</strong> Hosting, the website's own login, Google Search Console, visitor statistics, business email and any payment service. Each one should be opened in your company's name with your email address, and the web company added as a user. If you part ways, you remove a user. You do not have to ask for your own website back.</p>
<p><strong>The hand-over.</strong> Ask for the list in writing and attach it to the contract:</p>
<ul class="rwx-checks">
<li><strong>Logins</strong><span>Owner-level access to every account above.</span></li>
<li><strong>Files</strong><span>The site, its database, the design files and your original photos.</span></li>
<li><strong>A backup you can restore</strong><span>With the date it was last tested.</span></li>
<li><strong>A short guide</strong><span>How to change text, add a page and whom to call.</span></li>
<li><strong>Enquiry records</strong><span>Where the names and numbers from your forms are kept, and who can read them.</span></li>
</ul>
<p>The last line is more than tidiness. The UAE's Personal Data Protection Law, Federal Decree Law No. 45 of 2021, came into force on 2 January 2022. With some exceptions, it prohibits the processing of personal data without the consent of the person it belongs to. Know where your customers' details live.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a Sharjah curtain maker scores three companies',
      html: `
<p>Demo Al Majaz Curtains is a made-to-measure curtain and blind workshop in Sharjah that we made up. Its owner, Mariam, had three proposals on her desk and no fair way to compare them. She gave the five checks one afternoon. Every screen says SAMPLE, the companies are only called A, B and C, and the numbers are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}bwa-desk.webp" alt="Sample scoring card for a made-up Sharjah curtain maker: three companies marked on speed, phone layout, Arabic version, ownership and hand-over, with totals of 6, 9 and 4 out of 10 and company B in the lead." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}bwa-tab.webp" alt="Sample speed sheet on a tablet: six client sites tested on the mobile tab, with seconds to main content, response time and layout shift for each, five passes and one fail, and the owner's current site below them." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}bwa-phone.webp" alt="Sample phone layout for the made-up curtain maker: a language switch at the top, two large buttons to call or send a message, and a measuring visit offered on Thursday 18 March 2027." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The card on the left is the whole method: five lines, three columns and a total. Company C was the fastest talker and scored nothing on ownership.</figcaption>
</figure>
<p>Mariam did not find the best web design company in the UAE. She found the best of her three for a curtain workshop in Sharjah, and she can say why in one sentence.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}bwa-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/best-web-design-company-uae.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checks before you choose a web design company in the UAE, in 15 seconds: test the speed yourself, open it on your phone, look at the Arabic pages, and keep the domain and accounts in your name. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask each company on the first call?',
      html: `
<p>Ask all three the same questions, in the same order, and write down the answers while they speak.</p>
<ol class="rwx-checks">
<li><strong>"Which two sites from the last year may we test?"</strong><span>A confident company names them at once.</span></li>
<li><strong>"In whose name will the domain and the hosting be registered?"</strong><span>There is one right answer, and it is yours.</span></li>
<li><strong>"Who writes the Arabic, and who reads it before it goes live?"</strong><span>You want a person's name, not the name of a translation tool.</span></li>
<li><strong>"May we see the hand-over list from an earlier project?"</strong><span>If one exists, it takes a minute to send.</span></li>
<li><strong>"What happens to our website if we stop working with you?"</strong><span>Listen for "you keep everything".</span></li>
<li><strong>"What do you promise about Google?"</strong><span>Google itself tells businesses that nobody can guarantee first place. An honest company says the same.</span></li>
</ol>
<p>Cost belongs in the conversation as well, once the five checks are done. Our page on <a href="/ae/website-design-cost/">website design cost in the UAE</a> covers that side, and our older guide on <a href="/blog/how-to-choose-a-web-development-company.html">how to choose a web development company</a> goes wider.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Where does TechAuditPros fit on your card?',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the UAE, and we say so first. We work with UAE businesses online, by video call, WhatsApp and email. Kochi is one and a half hours ahead of the UAE all year, so your working day and ours run almost side by side.</p>
<p>We will not tell you that we are the best web design company in the UAE. We would rather be one of your three and take the same five checks as the other two. Ask us for sites to test. Ask us the ownership question: your accounts stay in your name, and we are added as users. We do not promise positions in Google. If you want to sit across a table from your web company, mark us down for that. It is a fair mark.</p>
<p>The same team builds websites and business software, and you can try the <a href="/demo/">live demos</a> yourself before any call. You can also read <a href="/website-design/">how we design websites</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your website address.', text: 'We reply by email or WhatsApp with what Google\'s speed tool says about it on a phone, and the first three things we would change.' },

  faq: [
    { q: 'Which is the best web design company in the UAE?', a: 'No single company is best for every business. The right one depends on your trade, your customers and your languages. Shortlist three, mark each from 0 to 2 on speed, phone layout, Arabic version, ownership and hand-over, and compare the totals out of 10.' },
    { q: 'How do I check whether a web design company builds fast websites?', a: 'Ask for two sites it finished in the last year and put each into Google\'s PageSpeed Insights. On the mobile tab, a page passes the Core Web Vitals assessment when the main content appears within 2.5 seconds, the page answers a tap within 200 milliseconds and the layout shift score is 0.1 or less.' },
    { q: 'Does my UAE website need an Arabic version?', a: 'That depends on who your customers are, and on any rules for your own trade, which your licensing authority can confirm. If you add Arabic, Google recommends a separate address for each language, fully translated text and a visible link to switch, with no automatic redirect.' },
    { q: 'Who should own the domain name and the hosting account?', a: 'Your company. Accounts should be opened in your name with your email address, and the web design company added as a user. For a .ae name, the .ae Domain Administration offers a public WHOIS lookup of the current registration data.' },
    { q: 'What should a website hand-over include?', a: 'Owner-level logins to every account, the site files and database, the design files and original photos, a backup that has been tested, a short guide to everyday changes, and a note of where enquiry records are kept. Ask for the list in writing before you sign.' },
    { q: 'Can a web design company guarantee first place on Google?', a: 'No. Google tells businesses that nobody can guarantee a number one ranking and warns against anybody who claims a special relationship with it.' },
    { q: 'Is Demo Al Majaz Curtains a real business?', a: 'No. We invented the workshop, its owner, the three companies and every number for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four checks before you choose a UAE web design company',
    description: 'A 15-second film for UAE business owners with four checks on screen: test a web design company\'s speed in Google\'s public tool, open its work on your phone, look at the Arabic pages, and keep the domain and accounts in your own name with a written hand-over.',
    src: '/assets/videos/blog/best-web-design-company-uae.mp4',
    poster: IMG + 'bwa-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-24T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/seo-services-uae/' },
    { tag: 'Guide', url: '/blog/digital-marketing-agency-uae/' },
    { tag: 'Guide', url: '/blog/responsive-web-design-company-uae/' },
    { tag: 'Guide', url: '/blog/how-to-choose-a-web-development-company.html' },
    { tag: 'Guide', url: '/blog/custom-website-vs-template.html' },
    { tag: 'UAE', url: '/ae/website-design-cost/' },
    { tag: 'UAE', url: '/ae/abu-dhabi/' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
  ],

  sources: [
    { label: 'Google for Developers: About PageSpeed Insights', url: 'https://developers.google.com/speed/docs/insights/v5/about' },
    { label: 'Google Search Central: Mobile-first indexing best practices', url: 'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing' },
    { label: 'Google Search Central: Managing multi-regional and multilingual sites', url: 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites' },
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'TDRA: .ae Domain Administration (.aeDA)', url: 'https://tdra.gov.ae/en/aeda/' },
    { label: 'UAE Government portal: Data protection laws', url: 'https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design company and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Al Majaz Curtains is invented, and so are the three companies and the numbers on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
