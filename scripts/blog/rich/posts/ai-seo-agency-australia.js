'use strict';
// Target: "ai seo agency" (Australia), post 9 of the approved Australia set of 14 (plan approved 10 Dec 2026).
// Angle: proof first. A 20-minute question check the owner runs before calling anyone, the four jobs worth paying
// for, the proof to ask for (and the weak kind), Australian rules on reviews and claims, near or far, what decides
// the cost, what the agency needs from the owner.
// Ranking pages read first (14 Dec 2026): agency directories (lists by city, minimum budgets, ratings), agency
// service pages ("we get you cited by AI"), a government directory of AI suppliers and paid news features. They lead
// on lists, logos and budgets. None gives the owner a check to run alone, none says what proof looks like, none
// covers the Australian rules on reviews, and none shows a sample report.
// What this page adds: the question sheet method, a good-proof / weak-proof table, Google and OpenAI wording quoted,
// the ACCC position on reviews linked, a near-or-far table, three sample screens for a made-up Melbourne florist and
// a short story film. No prices of ours, no Australian office claim, no agency, directory or tool-vendor names.
// Different from the US guide (/blog/ai-seo-agency-usa/: eight hiring questions, three proposals compared, first 90 days).
const IMG = '/assets/images/blog/ai-seo-agency-australia/';

module.exports = {
  url: '/blog/ai-seo-agency-australia/',
  title: 'AI SEO Agency in Australia: Ask for Proof First | TechAuditPros',
  description: 'How to choose an AI SEO agency in Australia: a 20-minute check to run yourself, the four jobs worth paying for, the proof to ask for and the rules on reviews.',
  h1: 'AI SEO agency in Australia: ask for proof before you pay',
  lede: 'More Australians now ask an AI assistant where to buy, who to call and which business to trust. An AI SEO agency promises to make your business the one that gets named. Some can show how. Many cannot. This guide gives you a check to run on your own in twenty minutes, the four jobs worth paying for, and the proof to ask for before any money changes hands.',
  datePublished: '2026-12-14',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'seo',
  catLabel: 'SEO & AI Search',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'How to choose an AI SEO agency in Australia, with a florist smiling in her shop doorway in the evening sun.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What does an AI SEO agency do?', 'How do I check if AI names my business?', 'What proof should an agency show?', 'Are paid reviews allowed in Australia?'],
  llms: 'a proof-first guide to choosing an AI SEO agency for Australian business owners, by a team in Kochi, India with no Australian office: what an AI SEO agency is; a 20-minute check an owner can run alone (ten customer questions asked in four assistants, counted on one sheet); the four jobs worth paying for (be readable by crawlers, be correct everywhere, be the answer on your own pages, be mentioned by others); good proof against weak proof; Australian rules on reviews and claims with the ACCC guidance linked; whether the agency needs to be in your city; what decides the cost without quoting prices; what the agency needs from the owner; three sample screens for a made-up Melbourne florist',

  leadPic: { src: IMG + 'aia-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a florist in her fifties in a green apron standing in her shop doorway in warm evening light, smiling as customers walk away with flowers.',
    caption: 'An AI-made picture of the idea behind this guide: the right people found the shop today. Scroll down for the sample screens and a short film.' },

  answerHtml: `
<p><span class="tag">Short answer</span>An AI SEO agency helps your business get named when people ask Google's AI features, ChatGPT and other assistants for a recommendation. Before you hire one in Australia, write down ten questions your customers ask, put them to four assistants and count how often you are named. Then ask each agency how it would change that count, what it will fix first and what proof it will show each month. Choose the one that explains its work plainly, leaves every account in your name and promises effort and reporting, not positions.</p>`,

  sections: [
    {
      id: 'what-it-is', toc: 'What it is', h2: 'What is an AI SEO agency?',
      html: `
<p>An AI SEO agency is a search agency that also works on the answers written by AI. Ordinary search work aims at a list of links. AI search work aims at a sentence: the short answer an assistant writes when someone asks "who delivers flowers in Northcote today?" The goal is for that sentence to name you, correctly.</p>
<p>The two kinds of work are closer than the sales pages suggest. Google says so in its own guide for site owners: <q>To be eligible to be shown in generative AI features on Google Search, a page must be indexed and eligible to be shown in Google Search with a snippet</q>. In plain words, if Google cannot find and show your page in the normal results, its AI features will not use it either. The same guide adds: <q>You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search</q>.</p>
<p>So a good AI SEO agency does not sell a secret. It does careful search work and then adds three things that matter more for AI answers:</p>
<ul class="rwx-checks">
<li><strong>Clear facts</strong><span>Who you are, what you sell, where and when, written so plainly that a machine cannot get them wrong.</span></li>
<li><strong>Direct answers</strong><span>Pages that answer real customer questions in the first two sentences.</span></li>
<li><strong>Agreement elsewhere</strong><span>The same facts on your profiles, in reviews and wherever else your business is mentioned.</span></li>
</ul>
<p>If the wider idea is new to you, our plain guide to <a href="/blog/aeo-and-geo-explained.html">AEO and GEO</a> explains the terms. This page stays on one question: how to pick the people who will do the work.</p>`,
    },
    {
      id: 'check-first', toc: 'The 20-minute check', h2: 'What should you check yourself before you call an agency?',
      html: `
<p>Run this check first. It costs nothing but twenty minutes, and it changes every sales call that follows, because you will arrive with your own numbers.</p>
<ol class="rwx-steps">
<li><strong>Write ten questions.</strong> Use the words your customers use. Mix three kinds: who ("best florist near Northcote"), how ("how late can I order flowers for today?") and which ("which florist delivers to Preston on Sunday?").</li>
<li><strong>Pick four assistants.</strong> Google's AI answer at the top of a search, ChatGPT, Gemini and Copilot are a fair set. Use a private window so your own history does not colour the result.</li>
<li><strong>Ask each question in each one.</strong> That is forty answers. Do not rephrase to get a better result. Customers will not.</li>
<li><strong>Mark each answer.</strong> Named, named with a wrong fact, or not named. A wrong opening hour counts as a problem, not a win.</li>
<li><strong>Note who is named instead.</strong> Two or three businesses will keep appearing. Open their websites and look at what they state clearly that you do not.</li>
<li><strong>Keep the sheet.</strong> Date it. This is your starting line, and it belongs to you, not to any agency.</li>
</ol>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>What your sheet shows</th><th>What it usually means</th><th>What to ask an agency</th></tr></thead>
<tbody>
<tr><td>Named in most answers, facts correct</td><td>Your basics are sound</td><td>Where is the next gain: more questions, more suburbs, more products?</td></tr>
<tr><td>Named, but hours, suburb or phone are wrong</td><td>Your details disagree across the web</td><td>How will you find and fix every copy of the wrong detail?</td></tr>
<tr><td>Named for your own name only</td><td>Machines know you exist, not what you do</td><td>Which pages would you write or rewrite first, and why those?</td></tr>
<tr><td>Almost never named</td><td>Pages are hard to read or facts are thin</td><td>What will you check in the first two weeks, in order?</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">Answers change from day to day and from person to person. One check is a snapshot. The same ten questions asked every month show a direction.</p>`,
    },
    {
      id: 'four-jobs', toc: 'The four jobs', h2: 'What should an AI SEO agency in Australia actually do?',
      html: `
<p>Strip away the new words and the work comes down to four jobs. Ask any agency to tell you what it would do under each one for your business.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Job</th><th>The work</th><th>How you can see it was done</th></tr></thead>
<tbody>
<tr><td>1. Be readable</td><td>Make sure search engines and AI crawlers are allowed in and can read the page without tricks</td><td>A short list of which crawlers are allowed, and a test of three key pages</td></tr>
<tr><td>2. Be correct</td><td>One true set of details: name, address, suburb, phone, hours, service area, ABN</td><td>A details sheet with every place checked and every mismatch fixed</td></tr>
<tr><td>3. Be the answer</td><td>Pages that answer customer questions in the first lines, with facts a machine can lift</td><td>The pages themselves, with the questions they answer listed beside them</td></tr>
<tr><td>4. Be mentioned</td><td>Honest reviews, local groups, suppliers and news that name you</td><td>New mentions listed by month, each with a link</td></tr>
</tbody>
</table>
</div>
<p>Job one is where owners are most often misled, so a little detail helps. The AI companies publish how their crawlers work. OpenAI, for example, runs separate ones for separate purposes: <q>OAI-SearchBot is used to surface websites in search results in ChatGPT's search features.</q> A different crawler gathers training material, and the two can be set apart: <q>a webmaster can allow OAI-SearchBot in order to appear in search results while disallowing GPTBot</q>. An agency that blocks or allows "AI bots" as one group has not read the manuals. Our guide to <a href="/blog/llm-seo-usa/">how AI crawlers read a website</a> goes through each one.</p>
<p>Job three is the slow one, and the one that lasts. It is ordinary good writing with the answer moved to the top. We show the method, with before and after examples, in <a href="/blog/answer-engine-optimization-usa/">write the answer first</a>.</p>`,
    },
    {
      id: 'proof', toc: 'Proof to ask for', h2: 'What proof should an AI SEO agency show you?',
      html: `
<p>Every agency says it gets results. Proof is something you can open, read and check without the agency in the room. Here is the difference.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>You ask for</th><th>Good proof</th><th>Weak proof</th></tr></thead>
<tbody>
<tr><td>A starting point</td><td>A dated question sheet like yours, with the exact questions and assistants used</td><td>A single "AI visibility score" with no method behind it</td></tr>
<tr><td>Google's own numbers</td><td>The generative AI report inside your own Search Console account</td><td>Screenshots from an account you cannot open</td></tr>
<tr><td>Work done</td><td>A list of pages changed, with the old and new first paragraph</td><td>"Ongoing optimisation" with no list</td></tr>
<tr><td>Past clients</td><td>A business you may phone, and the questions it is now named for</td><td>Logos on a slide</td></tr>
<tr><td>A forecast</td><td>What will be done by week 4, 8 and 12</td><td>A promised position or a promised number of AI mentions</td></tr>
</tbody>
</table>
</div>
<p>The second row matters because the numbers now exist. Google added generative AI performance reports to Search Console in 2026 and states: <q>As of August 31, 2026, we've rolled out these insights to all websites worldwide.</q> The help page explains what is counted: <q>Impressions are how many times links to your site were shown to a user in a generative AI feature on Google Search.</q> It also names a limit: <q>It also doesn't include data from the Gemini app or other non-Search Google products.</q> So an honest report uses two sources: Google's numbers for Google, and the question sheet for everything else.</p>
<p>On forecasts, Google's advice to anyone hiring search help has not changed: <q>No one can guarantee a #1 ranking on Google.</q> The same is true of AI answers, which shift even more from day to day. An agency can promise the work and the reporting. It cannot promise the sentence.</p>`,
    },
    {
      id: 'au-rules', toc: 'Australian rules', h2: 'Which Australian rules should the agency respect?',
      html: `
<p>Search work touches your reviews, your claims and your business details. In Australia each of those has rules, and a breach lands on the business, not only on the agency it hired.</p>
<ul class="rwx-checks">
<li><strong>Reviews must be real</strong><span>The ACCC's guidance for businesses is direct: it is against the law to write fake or misleading reviews or to arrange for others to do so. An agency that offers a "review package" is offering you a risk.</span></li>
<li><strong>Rewards must be even-handed</strong><span>If you thank customers for a review with a discount or a gift, the ACCC expects the offer to apply whether the review is good or bad, and to be disclosed.</span></li>
<li><strong>Hiding the bad ones can mislead</strong><span>Showing only the five-star reviews on your site can give a false picture. Ask the agency how it selects the reviews it displays.</span></li>
<li><strong>Claims must be true</strong><span>"Melbourne's number one florist" needs something behind it. Australian Consumer Law does not allow misleading claims, and AI assistants repeat what your pages say.</span></li>
<li><strong>Your business name stays your business name</strong><span>Adding suburbs or keywords to the name on your profile breaks Google's rules: <q>Including unnecessary information in your business name isn't permitted, and could result in the suspension of your Business Profile.</q></span></li>
</ul>
<p>Two smaller Australian details are worth a question too. First, your ABN: showing it on your website is a simple trust signal, and anyone can confirm it on the government's ABN Lookup. You can check an Australian agency's ABN the same way. Second, spelling and place names. A page that writes "optimization", "neighborhood" and the wrong suburb reads as foreign to your customers. Ask who writes the pages and who checks them.</p>
<p class="rwx-hint">This section is general information, not legal advice. The ACCC page is linked in the sources below.</p>`,
    },
    {
      id: 'near-or-far', toc: 'Near or far?', h2: 'Does the agency need to be in your city?',
      html: `
<p>No, and it is fair for us to say why, because we are not in your city either. Search work is done on your website, your profiles and your pages. None of it needs a desk near yours. What it does need is knowledge of your customers and easy contact. Weigh the three choices like this.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Where the agency is</th><th>What you gain</th><th>What to check</th></tr></thead>
<tbody>
<tr><td>In your city</td><td>Meetings in person, a feel for your suburbs</td><td>Whether the people you meet are the people who do the work</td></tr>
<tr><td>Elsewhere in Australia</td><td>The same laws, spelling and business hours</td><td>Whether they have worked in your trade, not only your state</td></tr>
<tr><td>Overseas</td><td>Often a wider team for the same budget</td><td>Hours that overlap with yours, written English, and who signs the agreement</td></tr>
</tbody>
</table>
</div>
<p>Whichever you choose, ask three questions. Who will I speak to each month? Who writes the words on my site, and may I see something they wrote? How fast do you reply on a working day? The answers tell you more than the address does.</p>
<p>Be careful with one habit that crosses every border. Google warns: <q>Be wary of SEO firms and web consultants or agencies that email you out of the blue.</q> A stranger who emails to say your site "has errors" and "is missing from AI" is selling, not auditing.</p>`,
    },
    {
      id: 'cost', toc: 'Cost and paperwork', h2: 'What decides the cost, and what should be in writing?',
      html: `
<p>We do not print prices here, ours or anyone else's, because a figure without a scope tells you nothing. What you can compare is the scope. Five things decide most of the cost.</p>
<ul class="rwx-checks">
<li><strong>Pages</strong><span>How many pages need to be written or rewritten. This is usually the largest part.</span></li>
<li><strong>Locations</strong><span>One shop is simple. Four shops means four sets of details and four local pages.</span></li>
<li><strong>Repairs</strong><span>A slow or tangled website needs fixing before the writing can work.</span></li>
<li><strong>Questions tracked</strong><span>Ten questions a month is light. A hundred across several assistants is real labour.</span></li>
<li><strong>Reporting</strong><span>A one-page monthly report costs less than a weekly call. Decide which you will really read.</span></li>
</ul>
<p>Agencies bill in three ways: a monthly fee, a fixed fee for a defined project, or by the hour. For a first engagement, a defined project with an end date is the easiest to judge. If the agency is Australian and registered for GST, ask whether the quote includes it.</p>
<p>Before you sign, get these points on paper:</p>
<ol class="rwx-steps">
<li><strong>Ownership.</strong> Your domain, website, Business Profile, Search Console and analytics stay in your name. The agency is added as a user.</li>
<li><strong>The work.</strong> A list for the first three months, not a description of a philosophy.</li>
<li><strong>The report.</strong> What it contains and the day of the month it arrives.</li>
<li><strong>Notice.</strong> How either side ends the agreement, and how many days it takes. A month is common and fair.</li>
<li><strong>The exit.</strong> Everything written for you stays with you, and all access is handed back on the last day.</li>
</ol>
<p>Our guide for United States readers compares <a href="/blog/ai-seo-agency-usa/">three sample proposals side by side</a>. The method works the same way in Australia.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a Melbourne florist, twelve weeks apart',
      html: `
<p>Here is the method on three screens. Demo Wattle Lane Flowers is a made-up florist in Northcote, Melbourne. It does not exist. We invented it, its numbers are made up to show the method, and every screen is marked SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}aia-desk.webp" alt="Sample question sheet for a made-up Melbourne florist on a desktop: ten customer questions down the side, the count of assistants that named the shop in week 0 and in week 12, and what was fixed for each question." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}aia-tab.webp" alt="Sample delivery and hours page for the made-up florist on a tablet, with six numbered parts: a one-sentence answer, suburbs delivered, the same-day cut-off time, opening hours, the ABN line and three short questions and answers." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}aia-phone.webp" alt="Sample monthly report for the made-up florist on a phone: questions named, visits from AI assistants, calls and online orders for the month, the work done and the plan for next month." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: the same ten questions asked in four assistants, at the start and twelve weeks later. Middle: one page that states the facts assistants need. Right: the monthly report, with work and counts but no promised position.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}aia-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/ai-seo-agency-australia.mp4" type="video/mp4" />
  </video>
  <figcaption>This 39-second film is a short story told in AI-made pictures and music. A florist waits through a quiet morning. A man nearby searches on his phone, walks in and leaves with a bouquet for his grandmother. By evening the shop is full. Turn the sound on to hear it.</figcaption>
</figure>
<p>What to notice on the first screen: the questions did not change between the two checks. Only the pages and details behind them did. The biggest gains came from plain facts, the delivery suburbs and the cut-off time for same-day orders, not from anything clever.</p>`,
    },
    {
      id: 'your-part', toc: 'Your part', h2: 'What will the agency need from you?',
      html: `
<p>An agency cannot invent your business. The owners who get the most from this work give four things, and none takes long.</p>
<ul class="rwx-checks">
<li><strong>Access in the first week</strong><span>Website, Business Profile and Search Console. Add the agency as a user. Do not hand over your own password.</span></li>
<li><strong>The true facts, once</strong><span>Hours, suburbs, services, what you do not do. Twenty minutes on a call saves months of small errors.</span></li>
<li><strong>Your customers' real questions</strong><span>The ones asked at the counter and on the phone. Staff know them by heart. Write down twenty.</span></li>
<li><strong>Half an hour a month</strong><span>Read the report, approve the next pages, and say what changed in the business: a new service, new hours, a new suburb.</span></li>
</ul>
<p>Run your own ten-question check every three months as well, without telling the agency which day. If your sheet and their report agree, you have the right partner.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Australian businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We do not have an Australian office; we work with Australian businesses online, by video call, WhatsApp and email. Melbourne is four and a half hours ahead of India, or five and a half in daylight saving, so a Kochi morning is a Melbourne afternoon.</p>
<p>Our search work follows the order on this page. We start with a question sheet for your business and your suburbs, fix access and details first, then write the pages that answer your customers, and report each month with the sheet and the Search Console numbers side by side. Every account stays in your name. Because we also build websites and business software, the same team can repair the site the pages sit on. More detail is on our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a> and our page for <a href="/au/">Australian businesses</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Somebody nearby is asking right now. Be the business they find.', text: 'Tell us what you sell and where. We will reply by email or WhatsApp with the first questions we would check for your business.' },

  faq: [
    { q: 'What does an AI SEO agency do?', a: 'It does search work with extra attention to AI answers. In practice that is four jobs: making sure crawlers can read your site, keeping your business details correct everywhere, writing pages that answer customer questions in the first lines, and earning honest mentions and reviews.' },
    { q: 'How do I know if AI assistants already name my business?', a: 'Write ten questions your customers ask and put each one to four assistants, such as Google\'s AI answer, ChatGPT, Gemini and Copilot. Mark each of the forty answers as named, named with a wrong fact, or not named. Date the sheet and repeat it with the same questions.' },
    { q: 'Can an agency guarantee that AI will recommend my business?', a: 'No. Google says no one can guarantee a number one ranking, and AI answers change even more often than rankings. An agency can promise the work it will do and the report it will send. Be careful with anyone who promises a position or a number of mentions.' },
    { q: 'Do I need a special AI file on my website?', a: 'Not for Google. Its guide for site owners says you do not need new machine readable files, AI text files, markup or Markdown to appear in Google Search. A page has to be indexed and able to show a snippet. Clear facts and direct answers matter more.' },
    { q: 'Is it legal to pay for reviews in Australia?', a: 'Fake or misleading reviews are against the law in Australia, and that includes arranging for others to write them. The ACCC says any reward for a review should be offered whether the review is good or bad and should be disclosed. This is general information, not legal advice.' },
    { q: 'Does an AI SEO agency have to be based in Australia?', a: 'No. The work is done on your website and profiles. What matters is that the agency understands your customers, writes in Australian English, replies during your working day and leaves every account in your name. We are in Kochi, India and work with Australian businesses online.' },
    { q: 'Is Demo Wattle Lane Flowers a real business?', a: 'No. We invented Demo Wattle Lane Flowers for this guide and built the screens ourselves. Each screen carries a SAMPLE label, and the numbers are made up to show the method.' },
  ],

  video: {
    name: 'Be the business they find: a short story for Australian business owners',
    description: 'In 39 seconds, told in AI-made pictures and music: a florist waits through a quiet morning, a man nearby searches on his phone and walks into her shop, his grandmother receives the flowers, and by evening the shop is full. On-screen words: "Some mornings are quiet. Then someone nearby searches. And finds you. Be the business they find." It ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/ai-seo-agency-australia.mp4',
    poster: IMG + 'aia-video-poster.jpg',
    duration: 'PT39S',
    uploadDate: '2026-12-14T10:00:00+05:30',
  },

  related: [
    { tag: 'Australia', url: '/au/', title: 'TechAuditPros for Australian businesses' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
    { tag: 'Guide', url: '/blog/answer-engine-optimization-usa/', title: 'Answer engine optimization: how to write the answer first' },
    { tag: 'Guide', url: '/blog/llm-seo-usa/', title: 'How AI crawlers read your website, and how to let the right ones in' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-usa/', title: 'AI SEO agency: three sample proposals compared' },
    { tag: 'Guide', url: '/blog/web-design-services-australia/', title: 'Web design services in Australia: what you get' },
  ],

  sources: [
    { label: 'Google Search Central: Google\'s Guide to Optimizing for Generative AI Features on Google Search', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Search Console Help: Generative AI performance report (Search)', url: 'https://support.google.com/webmasters/answer/16984139?hl=en' },
    { label: 'Google Search Central Blog: Introducing Search Generative AI performance reports in Search Console', url: 'https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports' },
    { label: 'OpenAI: Overview of OpenAI Crawlers', url: 'https://developers.openai.com/api/docs/bots' },
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177?hl=en' },
    { label: 'ACCC: Online reviews for product and services', url: 'https://www.accc.gov.au/business/advertising-and-promotions/online-reviews-for-product-and-services' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film is made from AI-made pictures. Its music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo Wattle Lane Flowers is a made-up business; its three sample screens were designed by us for this guide on 14 December 2026 and its numbers are invented to show the method. Quotes from Google and OpenAI were checked against their pages on 11 December 2026. Australian guidance is linked to its official source above; this guide is not legal advice.',
};
