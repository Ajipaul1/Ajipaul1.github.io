'use strict';
// Target: "technical seo agency" in the UK, with the question "how to choose the right technical seo agency"
// (210 a month, difficulty 6), numbers of 8 Dec 2026 from the owner's keyword research.
// UK SEO set. Angle: judge a technical SEO agency by the audit it hands you. Six chapters a technical audit must have
// according to Google's documentation, four lines per finding, a sorter (urgent, soon or harmless), Google's published numbers.
// Not repeated here: what technical SEO is (/blog/what-is-technical-seo.html, linked), technical against on-page
// (/blog/technical-seo-vs-on-page-seo-explained.html, linked), outsourcing for agencies (/blog/outsourcing-technical-seo-agency-guide.html, linked),
// AI robots (/blog/ai-seo-agency-uk/, linked) and shop pages (/blog/ecommerce-seo-agency-uk/, linked).
// Every rule and number below was read at developers.google.com, support.google.com and web.dev on 23 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/technical-seo-agency-uk/';

const LEVEL = { u: 'Urgent', s: 'Soon', h: 'Harmless' };
// n: the finding as an audit names it. y: the page should be found. x: it should not, or it is gone. b: same verdict either way. q: what to ask.
const FIND = {
  se: { n: 'Server error (5xx)',
    y: ['u', 'Googlebot asked for the page and the server failed, so the request was abandoned. While that lasts, the page cannot be read. Check the hosting, and check that a firewall is not turning Googlebot away.'],
    x: ['s', 'One failing page that nobody needs can wait. Still ask why the server failed, because the same fault may touch pages that matter.'],
    q: 'How often does it happen, on which pages, and what does the hosting company say?' },
  ni: { n: 'Marked noindex',
    y: ['u', 'The page carries an instruction that tells Google not to store it. Until the instruction is removed, the page stays out of search. This often happens after a rebuild.'],
    x: ['h', 'The instruction is doing its job. Thank-you pages, print pages and test pages belong outside Google.'],
    q: 'Which pages carry noindex, and was each one a decision or a leftover?' },
  rb: { n: 'Blocked by robots.txt',
    y: ['u', 'A rule in the robots.txt file forbids Google to open the page. Find the rule and remove it.'],
    x: ['h', 'The block is probably deliberate, and that is fine. One catch: robots.txt does not keep a page out of Google for certain. To hide a page for sure, Google says to remove the block and use noindex.'],
    q: 'May we see the robots.txt file with every rule explained in one line?' },
  nf: { n: 'Not found (404)',
    y: ['u', 'A page that should be there answers "not found". Put it back. If it has moved, add a permanent 301 redirect to its new address.'],
    x: ['h', 'Google says a 404 is not necessarily a problem when a page was removed and has no replacement. It recommends fixing only the ones you link to yourself or list in a sitemap.'],
    q: 'Which of these addresses do our own pages or our sitemap still point to?' },
  sf: { n: 'Soft 404',
    y: ['u', 'The server says the page is fine, but to Google it looks like a "not found" page. Old addresses that all forward to the home page can be treated this way too. Look at the page as Google rendered it.'],
    x: ['s', 'A page that is really gone should answer with a real 404 code. It is a small repair, worth doing in the next round.'],
    q: 'What did Google see when it rendered this page? Please show us the picture.' },
  re: { n: 'Redirect error',
    y: ['u', 'Google could not reach the end of the redirect. The chain was too long, went round in a loop, or held a bad address. Point the old address straight at the final page.'],
    x: ['s', 'Nobody is waiting for this page, but a loop or a long chain usually comes from a rule that touches other addresses too. Have the rule checked.'],
    q: 'How many hops does each old address take to reach its final page?' },
  pr: { n: 'Page with redirect',
    b: ['h', 'This is an old address that forwards to another page. It is not stored itself, and that is how a redirect should work. Check only that it forwards to the right page.'],
    q: 'Does every old address forward straight to its closest new page?' },
  cn: { n: 'Crawled, currently not indexed',
    y: ['s', 'Google read the page and has not stored it. Google calls this common and says it does not always need attention. For a page that matters, have it inspected in Search Console to rule out a block.'],
    x: ['h', 'Google does not store every page on the web, and says you should not expect it to. For a page of little value, nothing needs doing.'],
    q: 'Which of these pages bring enquiries, and what does URL Inspection say about each?' },
  dp: { n: 'Duplicate without user-selected canonical',
    y: ['s', 'Google found copies of this page and picked a main version itself. It says this is working as intended. Check which address it picked. If it is the wrong one, name the right one.'],
    x: ['h', 'Copies made by filters and sorting are normal. Google has chosen one main version and left the others out, which is what you want.'],
    q: 'For our ten most important pages, which address has Google chosen as the main one?' },
  al: { n: 'Alternate page with proper canonical tag',
    b: ['h', 'This copy points correctly to its main version, and the main version is stored. Google says there is nothing you need to do.'],
    q: 'Nothing. If an audit lists this as an error, ask why.' },
  cp: { n: 'Core Web Vitals: Poor',
    y: ['s', 'The page works, but at least one visit in four is slower than Google\'s Poor mark: an LCP over 4 seconds, an INP over 500 milliseconds or a CLS over 0.25. Google advises fixing Poor pages first, so this goes to the front of the speed queue.'],
    x: ['h', 'Speed on a page that few people visit can wait. Spend the effort on the pages that earn enquiries.'],
    q: 'Which groups of pages are Poor on phones, and what is the largest single cause?' },
  cm: { n: 'Core Web Vitals: Need improvement',
    y: ['s', 'Between Good and Poor. Google says these pages could be improved but are less important than Poor ones. Plan the work after the Poor pages are done.'],
    x: ['h', 'Leave it. Even Google puts these behind the Poor pages, and nobody is looking for this one.'],
    q: 'How far is each number from the Good mark, in seconds or milliseconds?' },
  sd: { n: 'Structured data: required field missing',
    y: ['s', 'Structured data is the hidden label that can earn a richer listing, with review stars for example. With a required field missing, Google says the item is not eligible for that listing. Fill the field with what the page really shows.'],
    x: ['h', 'A richer listing for a page nobody searches for is worth little. Leave it until the page matters.'],
    q: 'Does the labelled information match what a visitor can see on the page?' },
  ts: { n: 'Low score in a crawler tool',
    b: ['h', 'A score is not a finding. Google does not evaluate or endorse outside SEO tools, and they have no access to its internal ranking data. Ask what stands behind the number.'],
    q: 'Which warnings behind this score are supported by a page of Google\'s documentation?' },
};
const TOOL = `
<style>
.ax{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.ax-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .ax-q b{ display:block; margin-bottom:10px; }
.ax-o{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } @media (min-width:720px){ .ax-o{ grid-template-columns:repeat(3,1fr); } .ax-o.ax-two{ grid-template-columns:1fr 1fr; } }
.ax-o button{ min-height:56px; padding:8px 10px; font:inherit; font-size:.95rem; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.ax-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .ax-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.ax-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .ax-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.ax-r p{ margin:10px 0 0; } .ax-r p.pf{ padding-top:12px; border-top:1px solid #2b506e; } .ax-r p.pf strong{ color:#fff; }
.ax-lv{ display:inline-block; margin-bottom:10px; padding:5px 14px; border-radius:99px; font-size:.85rem; font-weight:700; letter-spacing:.08em; text-transform:uppercase; }
.ax-u{ background:#ffd9d2; color:#7a1505; } .ax-s{ background:#F6C945; color:#0B2036; } .ax-h{ background:#c9f0d8; color:#0b4a2a; }
</style>
<div class="ax" id="ax">
  <div class="ax-q"><b id="ax-a">1. What does the finding say?</b><div class="ax-o" role="group" aria-labelledby="ax-a">${Object.keys(FIND).map((k) => `<button type="button" data-g="f" data-k="${k}" aria-pressed="false">${FIND[k].n}</button>`).join('')}</div></div>
  <div class="ax-q"><b id="ax-b">2. Is it a page you want customers to find?</b><div class="ax-o ax-two" role="group" aria-labelledby="ax-b"><button type="button" data-g="p" data-k="y" aria-pressed="false">Yes, it should be found</button><button type="button" data-g="p" data-k="x" aria-pressed="false">No, or the page is gone</button></div></div>
  <div class="ax-r" id="ax-r" aria-live="polite"><b class="t">Two answers, one verdict.</b><p>Choose the finding, then say whether the page matters.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('ax'), out = document.getElementById('ax-r'), F = ${JSON.stringify(FIND)}, L = ${JSON.stringify(LEVEL)}, a = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var f = F[a.f]; if (!f) { out.innerHTML = '<b class="t">One more answer.</b><p>Choose the finding in the first row too.</p>'; return; }
    var r = f.b || f[a.p]; if (!r) { out.innerHTML = '<b class="t">One more answer.</b><p>Now say whether customers should find the page.</p>'; return; }
    out.innerHTML = '<span class="ax-lv ax-' + r[0] + '">' + L[r[0]] + '</span><b class="t">' + f.n + '</b><p>' + r[1] + '</p><p class="pf"><strong>Ask the agency:</strong> ' + f.q + '</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/technical-seo-agency-uk/',
  title: 'Technical SEO Agency UK: How to Choose by the Audit',
  description: 'How to choose a technical SEO agency in the UK: six audit chapters, Google\'s pass marks. First 2 weeks of real SEO work cost nothing.',
  h1: 'Technical SEO agency in the UK: how to choose the right one by its audit',
  lede: 'A technical SEO agency sells work that most owners cannot see: the plumbing under a website. So judge it by the one thing you can read, the audit. This guide sets out what a technical audit must contain according to Google\'s own documentation, how to tell an urgent finding from a harmless one, and what to ask before you sign.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Technical SEO agency in the UK: a cottage owner in a navy jumper and a sunflower-yellow scarf runs along a Tenby beach at golden hour, holding up a key.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What must a technical audit contain?', 'Are 404 errors always a problem?', 'When is page speed Poor?', 'How long must redirects stay?'],
  llms: 'How to choose a technical SEO agency in the UK by the audit it writes: the six chapters a technical audit needs according to Google\'s documentation (crawling and robots.txt, indexing and canonical pages, redirects and site moves, Core Web Vitals, JavaScript rendering, structured data), the four lines every finding needs, a sorter that marks fourteen named findings as urgent, soon or harmless, Google\'s published numbers (Core Web Vitals good and poor marks for 75% of real visits over 28 days, permanent redirects kept at least a year, up to ten redirect hops), six questions to ask before signing, and three sample screens for a made-up Tenby holiday cottage business',

  hubPic: { src: IMG + 'tsu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'tsu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in a navy jumper and a sunflower-yellow scarf running along a sandy beach at golden hour, holding up a key on a yellow ribbon, with two children running behind her and a harbour town on the cliff.',
    caption: 'An AI-made picture. The key is ready for the guests. A technical audit checks that Google can get through the door as well.' },

  answerHtml: `
<p><span class="tag">Short answer</span>To choose the right technical SEO agency, ask to see an audit before you sign, and read it against Google's own documentation. A good technical audit has six chapters: crawling and robots.txt, indexing and canonical pages, redirects and site moves, Core Web Vitals, JavaScript rendering, and structured data. Every finding names the pages, the work and a realistic gain. Expect a short urgent list and a long harmless one. Google's pass marks for speed are 2.5 seconds, 200 milliseconds and 0.1, and nobody can promise first place.</p>`,

  sections: [
    {
      id: 'six-chapters', toc: 'Six audit chapters', h2: 'What should a technical SEO agency put in its audit?',
      html: `
<p>Google's advice on hiring an SEO names the technical side plainly: hosting, redirects, error pages and the use of JavaScript. Its documentation gives each subject a page of its own, and together they make six chapters. If one is missing from an audit, ask why.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Chapter</th><th scope="col">What Google's documentation says</th><th scope="col" class="us">What the audit should show you</th></tr></thead>
<tbody>
<tr><th scope="row">1. Crawling and robots.txt</th><td>The robots.txt file controls what Google may open. It is the wrong tool for hiding a page: a blocked address can still be stored</td><td class="us">The file with each rule explained, and every blocked page you want found</td></tr>
<tr><th scope="row">2. Indexing and canonical pages</th><td>Not every address should be stored. The aim is the main version of every important page</td><td class="us">Your important pages, each marked stored or not, with Search Console's reason</td></tr>
<tr><th scope="row">3. Redirects and site moves</th><td>A moved page needs a permanent redirect straight to its new address, kept for at least a year</td><td class="us">A tested map of old addresses to new ones, with chains and dead ends listed</td></tr>
<tr><th scope="row">4. Core Web Vitals</th><td>Three speed measures, taken from real visits over 28 days, with published pass marks</td><td class="us">The three numbers for each group of pages, on phones and on desktops</td></tr>
<tr><th scope="row">5. JavaScript rendering</th><td>Three phases: crawl, render, index. Links must be ordinary links, and words missing from the rendered page cannot be stored</td><td class="us">What a visitor sees beside what Google rendered, for one page of each kind</td></tr>
<tr><th scope="row">6. Structured data</th><td>The hidden labels must describe what is visible on the page. Correct labels never guarantee a richer listing</td><td class="us">Which kinds of page carry which labels, with the test result for each</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>A <em>canonical</em> page is the main version when the same content sits at several addresses. <em>Rendering</em> means running a page's JavaScript to build the finished page. Our guide to <a href="/blog/what-is-technical-seo.html">what technical SEO is</a> explains the rest, so this page will not repeat it.</p>`,
    },
    {
      id: 'four-lines', toc: 'How a finding should read', h2: 'How should each finding in the audit be written?',
      html: `
<p>Most audits begin inside a crawler, a program that walks through a site and prints a list of warnings with a score on top. A fair place to start, a poor place to stop. Google says two things about such tools: it does not evaluate or endorse them, and they have no access to its internal ranking data. A score of 61 out of 100 is the tool's opinion, not Google's.</p>
<p>Google also says what an audit is for: realistic estimates of improvement, and an estimate of the work involved. And it offers one test for any recommendation: does the agency cite official Google documentation as its evidence? So every finding in a good audit has four lines.</p>
<ol class="rwx-steps">
<li><strong>What and where.</strong> The problem in one sentence, and the pages it touches, by address or by count.</li>
<li><strong>Google's page.</strong> A link to the official documentation that makes it a problem.</li>
<li><strong>The work.</strong> Who has to do it, and roughly how long it takes.</li>
<li><strong>The realistic gain.</strong> What should change afterwards, said without a promise.</li>
</ol>
<p>A finding with only the first line is a warning from a tool, not yet advice. Line three is easier to judge once you know which jobs need a developer: our page on <a href="/blog/technical-seo-vs-on-page-seo-explained.html">technical SEO and on-page SEO</a> draws that border.</p>`,
    },
    {
      id: 'sorter', toc: 'Sort a finding', h2: 'Is this finding urgent, soon or harmless? Sort it here',
      html: `
<p>The same label can be an emergency on one page and good news on another. Choose the finding as the audit names it, then say whether the page matters to customers.</p>
${TOOL}
<p>The verdicts follow Google's help pages for two Search Console reports, Page indexing and Core Web Vitals. One is cheerful. About a page marked noindex, Google writes: "If you do not want this page indexed, congratulations!" Your choices stay in your browser.</p>
<p><strong>Urgent</strong>: a page customers need cannot be opened or stored. <strong>Soon</strong>: the page works, but worse than it should. <strong>Harmless</strong>: Google says it is working as intended. A long audit with a short urgent list is a good sign. One where everything is red is a sales letter. Shops have findings of their own, such as filters and sold-out products, and our guide to <a href="/blog/ecommerce-seo-agency-uk/">choosing an ecommerce SEO agency</a> deals with those.</p>`,
    },
    {
      id: 'numbers', toc: 'Numbers to check', h2: 'Which numbers should a technical audit quote?',
      html: `
<p>Technical SEO has few hard numbers, and Google publishes the ones that matter. An audit that quotes others should say where they came from.</p>
<ul class="rwx-checks">
<li><strong>Good</strong><span>The three Core Web Vitals are LCP (how soon the main content shows), INP (how quickly the page answers a tap) and CLS (how much the layout jumps). Good is 2.5 seconds, 200 milliseconds and 0.1, or less.</span></li>
<li><strong>Poor</strong><span>An LCP over 4 seconds, an INP over 500 milliseconds or a CLS over 0.25. Anything in between is labelled Need improvement.</span></li>
<li><strong>75 visits in 100, over 28 days</strong><span>Search Console shows the figure that 75% of real visits matched or beat in the last 28 days, phones and desktops apart. One test run in an office is not that number.</span></li>
<li><strong>Poor first</strong><span>Google advises fixing everything labelled Poor before the rest.</span></li>
<li><strong>301 or 308, for a year</strong><span>When addresses change, Google recommends permanent redirects, kept for as long as possible and generally at least one year.</span></li>
<li><strong>Ten hops, but aim for one</strong><span>Googlebot can follow up to ten redirects in a chain. Google still advises pointing each old address straight at the final one, with ideally no more than three in any chain.</span></li>
</ul>
<p>The same speed marks are published at web.dev, Google's site for developers. One caution: Google's page-experience guide says that good results in these reports do not guarantee a top position, and that chasing a perfect score only for SEO may not be the best use of your time. An agency that sells a score of 100 is selling the wrong thing.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: one audit for a made-up holiday cottage business',
      html: `
<p>Demo Gorse Cottages is a business in Tenby, Pembrokeshire, that we made up. Megan lets 38 holiday cottages. On Monday 11 January 2027 her website moved to a new booking system, every cottage page got a new address, and visits from Google fell. A crawler gave the site 61 out of 100 and listed 480 warnings. Each of the three screens carries the word SAMPLE, and none of the numbers is real.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}tsu-desk.webp" alt="Sample audit summary for a made-up Tenby holiday cottage business: 480 warnings sorted into three urgent findings, three for soon and four harmless groups, each with a page count and a plain sentence." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}tsu-tab.webp" alt="Sample speed sheet on a tablet: Core Web Vitals from real visits for three groups of pages, with the cottage pages marked Poor for an LCP of 4.6 seconds, beside Google's pass marks." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}tsu-phone.webp" alt="Sample finding on a phone: 38 old cottage addresses answer not found, written in four lines with the pages, Google's rule, the work and the realistic gain, and the date of the proof." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>We designed these sample screens ourselves. The summary is the page to ask any agency for: every warning sorted, with a count. The phone shows one finding written in four lines.</figcaption>
</figure>
<p>See what the audit did with the tool's list. Of 480 warnings, 58 pages needed work that week: old addresses with no redirect, six cottage pages still marked noindex from the rebuild, and a robots.txt rule that shut Google out of the local guides. Another 59 could wait a month. The other 363 were Google working as intended, including 38 print pages marked noindex on purpose. Same label, opposite verdict.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}tsu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/technical-seo-agency-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checks on a technical SEO audit in 15 seconds: read access only, Poor speed first, redirects for a year, harmless 404s left alone. AI made the scenes, and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask a technical SEO agency before you sign?',
      html: `
<p>Six questions. The first three rest on Google's published advice.</p>
<ol class="rwx-checks">
<li><strong>"May we see an audit you wrote for somebody else, with the names removed?"</strong><span>Look for the four lines and for a harmless list.</span></li>
<li><strong>"Which page of Google's documentation supports each recommendation?"</strong><span>Google itself suggests this check.</span></li>
<li><strong>"What access do you need for the audit?"</strong><span>Reading rights to Search Console are enough at first, says Google.</span></li>
<li><strong>"Where do your speed numbers come from?"</strong><span>Real visits over 28 days, or one test on one machine?</span></li>
<li><strong>"Who makes the changes, and how is a bad one undone?"</strong><span>An audit that nobody carries out changes nothing.</span></li>
<li><strong>"If the site moves, what will you hand us before the day?"</strong><span>A tested map of every old address to its new one, and a plan that changes one thing at a time.</span></li>
</ol>
<p>Listen for what is not promised. After a move, Google expects positions to wobble for a while, and says most pages of a small or medium site take a few weeks to settle at their new addresses. An agency that promises first place, or a move with no dip at all, is promising more than Google does. If you run an agency and want a partner for this work, our <a href="/blog/outsourcing-technical-seo-agency-guide.html">guide to outsourcing technical SEO</a> covers test copies, backups and the change log.</p>`,
    },
    {
      id: 'ai-answers', toc: 'AI answers', h2: 'Does a technical audit cover AI answers too?',
      html: `
<p>Mostly yes, and without a new chapter. An AI assistant can only use a page that a robot was able to open and read, so the first two chapters already serve it. The fifth matters even more. Google can run JavaScript, but its own guide adds that not all bots can, and it still calls building pages on the server a great idea. If your prices, dates or product details appear only after a script has run, some readers of the web will never see them.</p>
<p>So ask the agency one plain question: with JavaScript switched off, which words on our main pages are still there? Be wary of an extra "AI technical audit" sold on top. Google's hiring advice now mentions AEO and GEO services by name, and says to check such advice against its official guidance. Which AI robots you let in is a separate decision, written in the robots.txt file, and our page on <a href="/blog/ai-seo-agency-uk/">picking an AI SEO agency</a> walks through it.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Technical SEO with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We keep no office in the UK, and you should know that before the first call. Everything is handled online through video calls, WhatsApp and email. In winter Kochi's clocks run five and a half hours in front of London's, and in summer four and a half, so a note sent late in your afternoon is on our desks first thing.</p>
<p>We work the way this guide describes: the six chapters, four lines to a finding, and the harmless list written down beside the urgent one. Every account remains yours, with our people added as users. Reviews are not something we write, and positions are not something we promise. Once a month a single page reaches you, listing the work done with figures drawn from your own accounts. Websites and business software are built by this same team, so a finding that calls for a developer need not wait for another company.</p>
<p>The <a href="/uk/seo-services/">SEO page for UK businesses</a> sets out the service, and <a href="/uk/seo-pricing/">the pricing page</a> gives the cost. You can also try <a href="/seo-free-trial/">two weeks of real work</a> first, and judge us by what we hand you.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us one finding.', text: 'Copy a line from an audit that worries you and add your web address. We answer by email or WhatsApp: urgent, soon or harmless, and why.' },

  faq: [
    { q: 'What does a technical SEO agency do?', a: 'It finds and repairs whatever stops search engines from opening, storing and understanding a website: blocked pages, missing redirects, copies with no main version, slow pages, content that depends on JavaScript and faulty structured data. The work starts with an audit.' },
    { q: 'How do I choose the right technical SEO agency?', a: 'Ask for a sample audit before you sign. It should cover six chapters, give every finding its pages, the Google documentation behind it, the work and a realistic gain, and separate urgent findings from harmless ones. Give reading access only at first, and walk away from any promise of first place.' },
    { q: 'Does a low score in an SEO tool mean Google thinks less of our site?', a: 'No. Google says it does not evaluate or endorse outside SEO tools, and that they have no access to its internal ranking data. Ask which warnings behind the score are supported by Google\'s documentation.' },
    { q: 'Are 404 errors always a problem?', a: 'No. Google says a 404 is not necessarily a problem when a page was removed and has no replacement, and it recommends fixing only the ones you link to yourself or list in a sitemap. A page that has moved is different: it needs a 301 redirect to its new address.' },
    { q: 'When does Google call the speed of a page Poor?', a: 'When the LCP is over 4 seconds, the INP is over 500 milliseconds or the CLS is over 0.25, taking the figure that 75% of real visits match or beat. Good means 2.5 seconds, 200 milliseconds and 0.1 or less. Google advises fixing Poor pages first.' },
    { q: 'How long should redirects stay after a site move?', a: 'As long as possible, and generally for at least one year, says Google. Use permanent redirects, 301 or 308, from each old address straight to its new one. Googlebot can follow up to ten hops in a chain, but Google advises going direct.' },
    { q: 'Is Demo Gorse Cottages a real business?', a: 'No. We invented the business, its owner and every number on the sample screens, and designed the screens ourselves.' },
  ],

  video: {
    name: 'Four checks on a technical SEO audit, in 15 seconds',
    description: 'A 15-second film for UK website owners with four checks on a technical SEO audit: give read access only, fix Poor Core Web Vitals first, keep redirects for at least a year after a site move, and leave harmless 404 pages alone.',
    src: '/assets/videos/blog/technical-seo-agency-uk.mp4',
    poster: IMG + 'tsu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/what-is-technical-seo.html' },
    { tag: 'Guide', url: '/blog/what-is-an-seo-audit.html' },
    { tag: 'Guide', url: '/blog/outsourcing-technical-seo-agency-guide.html' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-uk/' },
    { tag: 'Service', url: '/uk/seo-services/', title: 'SEO, AEO and GEO for UK businesses' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Search Console Help: Page indexing report', url: 'https://support.google.com/webmasters/answer/7440203?hl=en-GB' },
    { label: 'Google Search Central: How to move a site with URL changes', url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
    { label: 'Search Console Help: Core Web Vitals report', url: 'https://support.google.com/webmasters/answer/9205520?hl=en-GB' },
    { label: 'Google Search Central: Understand the JavaScript SEO basics', url: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics' },
    { label: 'Google Search Central: General structured data guidelines', url: 'https://developers.google.com/search/docs/appearance/structured-data/sd-policies' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Gorse Cottages is invented, and so are the numbers on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
