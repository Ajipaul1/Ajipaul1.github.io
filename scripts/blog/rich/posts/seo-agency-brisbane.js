'use strict';
// Target: "seo agency brisbane" (Australia), post 12 of the approved Australia set of 14 (plan approved 10 Dec 2026).
// Angle: local office or remote team, decided job by job; how Brisbane itself searches (the river, the neighbouring
// cities, storm season, one clock all year, the 2032 Games); a one-evening shortlist; six checks for a first call;
// the 90-day plan to ask for in writing.
// Ranking pages read first (14 Dec 2026): agency directories with budgets and star ratings, and Brisbane agency
// service pages that lead on awards, review counts, case studies and "no lock-in" claims. They show who is nearby.
// None explains how the city searches, none says which jobs truly need someone in Brisbane, none gives the owner a
// scoring sheet for the first call, and none shows a written first quarter.
// What this page adds: a Brisbane facts table tied to search work, a job-by-job local-or-remote table, Google's own
// hiring advice quoted, six checks with what a good answer sounds like, a 90-day table, three sample screens for a
// made-up balloon flight business and a short story film. No prices of ours, no Australian office claim, no agency,
// directory or tool-vendor names.
// Different from /blog/web-design-company-brisbane/ (websites) and /blog/ai-seo-agency-australia/ (testing AI claims).
const IMG = '/assets/images/blog/seo-agency-brisbane/';

module.exports = {
  url: '/blog/seo-agency-brisbane/',
  title: 'SEO Agency Brisbane: Local Office or Remote? | TechAuditPros',
  description: 'Choosing an SEO agency in Brisbane: how the river city searches, which jobs need a local team, six checks for the first call and a written 90-day plan.',
  h1: 'SEO agency Brisbane: local office or remote team, and how to choose',
  lede: 'Search for an SEO agency in Brisbane and you get a long page of offices, awards and star ratings. They tell you who is nearby. They do not tell you who will do good work for a business like yours. This guide is written for the owner, by a team that is open about being a long way away: how Brisbane searches, which jobs truly need someone in town, six checks for a first call, and the 90-day plan to ask for in writing.',
  datePublished: '2026-12-14',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'seo',
  catLabel: 'SEO & AI Search',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'SEO agency Brisbane, local or remote, with a balloon pilot smiling beside her basket at sunrise.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Do I need an SEO agency based in Brisbane?', 'How is search different in Brisbane?', 'What should I ask on the first call?', 'What should the first 90 days include?'],
  llms: 'a guide to choosing an SEO agency for a Brisbane business, by a team in Kochi, India with no Australian office: what an agency does and the four outcomes that matter; how Brisbane searches (north side and south side of the river, neighbouring cities, visitors and the 2032 Games, storm season, one clock all year); a job-by-job table of what needs someone in Brisbane and what does not; how to shortlist three agencies in one evening; six checks for the first call with Google\'s own hiring advice quoted; a 90-day plan in three parts; fees and contract terms to ask about; what to count each month; three sample screens for a made-up balloon flight business',

  hubPic: { src: IMG + 'sab-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'sab-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a balloon pilot standing beside a wicker basket at sunrise, smiling, with a hot-air balloon filling behind her and misty hills beyond.',
    caption: 'An AI-made picture of the idea behind this guide: a good morning starts long before sunrise, with being found. Scroll down for the sample screens and a short film.' },

  answerHtml: `
<p><span class="tag">Short answer</span>An SEO agency for a Brisbane business does not have to be in Brisbane, but it does have to understand how Brisbane searches: by side of the river, by suburb, and from the cities around it. Most of the work, such as your Google Business Profile, your pages and your reports, can be done well from anywhere. Photos, face-to-face meetings and local sponsorships are easier with someone in town. Shortlist three agencies, put the same six checks to each on a first call, and ask the one you choose for a 90-day plan in writing before you pay.</p>`,

  sections: [
    {
      id: 'what-it-does', toc: 'What an agency does', h2: 'What does an SEO agency do for a Brisbane business?',
      html: `
<p>Strip away the jargon and an SEO agency does one thing: it helps the right people find you when they search, and makes it easy for them to choose you once they do.</p>
<p>Google's own guide to hiring this kind of help lists what an SEO may offer. The list includes <q>Review of your site content or structure</q>, <q>Keyword research</q>, <q>Expertise in specific markets and geographies</q> and, more recently, <q>Optimizing for generative AI</q>. That is a fair menu. For a Brisbane owner it comes down to four outcomes you can see for yourself.</p>
<ul class="rwx-checks">
<li><strong>You appear on the map</strong><span>When someone nearby searches for what you do, your Business Profile shows, with the right hours and a phone number that works.</span></li>
<li><strong>You appear for your suburbs</strong><span>A search with a place name in it, such as a service plus Chermside or Carindale, finds a page of yours that truly talks about that place.</span></li>
<li><strong>AI assistants get you right</strong><span>When someone asks an assistant to suggest a business like yours, it names you and the facts are correct.</span></li>
<li><strong>Visitors become calls</strong><span>The people who arrive can ring, book or ask a question within a few seconds, on a phone.</span></li>
</ul>
<p>Everything an agency sends you each month should connect to one of those four. If a report is full of charts and none of them is about calls, bookings or enquiries, ask what it is for.</p>`,
    },
    {
      id: 'how-brisbane-searches', toc: 'How Brisbane searches', h2: 'How is search in Brisbane different from other cities?',
      html: `
<p>Every city has habits, and search follows them. An agency that knows Brisbane, or is willing to learn it from you, plans for five things.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Brisbane fact</th><th>What it means for your search work</th></tr></thead>
<tbody>
<tr><td>The river splits the city into a north side and a south side</td><td>People search by side and by suburb, and many will not cross the river at peak hour. Say plainly which side you are on and which suburbs you serve.</td></tr>
<tr><td>Ipswich, Logan, Moreton Bay and Redland sit right beside it</td><td>Each is its own market with its own searches. A page about Brisbane does not cover them. Decide which ones you truly serve.</td></tr>
<tr><td>The Gold Coast and Sunshine Coast are about an hour away</td><td>Visitors search from there for day trips and experiences. If you welcome them, tell them how long the drive is and where to park.</td></tr>
<tr><td>Summer brings storms, and the city flooded in 2011 and 2022</td><td>Hours and notices must change within minutes. You need the keys to your own profile and website, and someone who answers quickly.</td></tr>
<tr><td>Queensland keeps one clock all year</td><td>In summer Brisbane runs an hour behind Sydney and Melbourne. Check that your hours display correctly for southern customers, and agree call times with care.</td></tr>
</tbody>
</table>
</div>
<p>There is a sixth, slower one. Brisbane will host the Olympic and Paralympic Games in 2032, and visitor searches for the city will grow in the years before. A business that has clear pages for visitors by then will have had years of head start.</p>
<p>Why does the river matter so much? Because of how local results are chosen. Google's help page says: <q>Local results are mainly based on relevance, distance, and popularity.</q> Distance is measured from the person searching. A plumber in Aspley is simply closer to a search made in Chermside than one in Sunnybank is. No agency can change that, and an honest one will tell you so. What can be changed is relevance: saying clearly what you do and where.</p>
<p class="rwx-hint">A quick test for any agency: ask how they would treat the north side and the south side for your business. A thoughtful answer takes a minute. A blank look tells you just as much.</p>`,
    },
    {
      id: 'local-or-remote', toc: 'Local or remote?', h2: 'Does your SEO agency need to be in Brisbane?',
      html: `
<p>We should be open about our own position first. TechAuditPros is in Kochi, India, so we are a remote team for every Brisbane client. We have an interest in the answer. That is why this section goes job by job, so you can judge it for yourself.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Job</th><th>Needs someone in Brisbane?</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Photos and short videos of your premises and team</td><td>Yes</td><td>Someone has to stand there with a camera. It can be you, a staff member or a local photographer.</td></tr>
<tr><td>Meeting across a table</td><td>Only if you want it</td><td>Some owners decide better in person. That is a fair reason to stay local.</td></tr>
<tr><td>Links and mentions from local clubs, schools and business groups</td><td>Easier locally</td><td>These come from real relationships. You hold most of them already; an agency helps you ask.</td></tr>
<tr><td>Knowing the suburbs</td><td>Helps, but you are the expert</td><td>Nobody knows your service area like you do. A good agency, near or far, writes down what you tell it.</td></tr>
<tr><td>Google Business Profile work</td><td>No</td><td>It is done online. You stay the owner and add the agency as a manager.</td></tr>
<tr><td>Website repairs and new pages</td><td>No</td><td>Done online, and checked on a phone anywhere.</td></tr>
<tr><td>Review method and replies</td><td>No</td><td>You ask customers face to face. The agency sets up the cards and links and helps with replies.</td></tr>
<tr><td>Monthly counting and reports</td><td>No</td><td>The numbers are the same from any desk.</td></tr>
</tbody>
</table>
</div>
<p>So an office in Fortitude Valley is a convenience and a comfort. It is not evidence of skill. And a remote team can do most of the work well, but it cannot photograph your workshop or shake hands at the chamber breakfast.</p>
<p><strong>Choose local if</strong> you want regular meetings in person, you need photography and video as part of the service, or your growth depends on local partnerships that someone must go out and build.</p>
<p><strong>Choose remote if</strong> you are comfortable on video calls, you can supply your own photos, and what you want most is careful, steady work on your profile, pages and reports.</p>
<p>Either way, the six checks further down matter more than the postcode.</p>`,
    },
    {
      id: 'shortlist', toc: 'Shortlist three', h2: 'How do you shortlist three agencies in one evening?',
      html: `
<p>You do not need a month of research. One quiet evening and a notepad will do.</p>
<ol class="rwx-steps">
<li><strong>Write your goal in one line.</strong> For example: more weekday bookings from the north side. An agency that hears a clear goal gives a clear answer.</li>
<li><strong>Collect ten names.</strong> Take a few from the search results, a few from an agency directory, and ask two owners you trust who they use. Mix local and remote.</li>
<li><strong>Open each website on your phone.</strong> Is it quick? Can you tell within a minute what they do and for whom? Are real people named, or only a brand?</li>
<li><strong>Look for a sample report and plain terms.</strong> An agency proud of its reports shows one. An agency with fair terms states them.</li>
<li><strong>Cut to three and book the calls for the same week.</strong> Half an hour each. Close together, so you can compare while it is fresh.</li>
</ol>
<p>One warning from Google's own guide belongs here: <q>Be wary of SEO firms and web consultants or agencies that email you out of the blue.</q> The agency that reaches you with a cold email about errors on your site did not earn a place on your list by sending it.</p>
<p class="rwx-hint">Stars and awards are a starting point, nothing more. They tell you an agency has pleased someone. They do not tell you it suits you.</p>`,
    },
    {
      id: 'first-call', toc: 'Six checks for the call', h2: 'What should you check on the first call?',
      html: `
<p>Put the same six checks to each agency and write down what you hear. Six is enough to separate them, and few enough to remember.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Check</th><th>What to ask</th><th>A good answer sounds like</th></tr></thead>
<tbody>
<tr><td>1. Who does the work</td><td>Can I meet the person who will work on my account?</td><td>They are on the call, or you get a name and a time to meet them this week.</td></tr>
<tr><td>2. A real report</td><td>Can you show me a report you sent a client last month?</td><td>A report with names removed, in plain words, built around calls and bookings.</td></tr>
<tr><td>3. The first month in writing</td><td>What exactly will you do in the first thirty days?</td><td>A short list of jobs, each one something you could check yourself.</td></tr>
<tr><td>4. No promised position</td><td>Can you guarantee the top spot?</td><td>No. Google says it plainly: <q>No one can guarantee a #1 ranking on Google.</q></td></tr>
<tr><td>5. Fair terms</td><td>How do I leave if it is not working?</td><td>Month to month, or a short notice period, stated without fuss.</td></tr>
<tr><td>6. You keep the keys</td><td>Who owns the logins, the pages and the profile?</td><td>You do. They work as a manager on accounts in your name.</td></tr>
</tbody>
</table>
</div>
<p>Google's guide suggests questions of its own, and two fit a Brisbane call well: <q>What's your experience in my country/city?</q> and <q>How can I expect to communicate with you?</q> For a remote agency, the honest answer to the first may be that they have not worked in your suburb before. That is acceptable if they then ask you good questions about it. The same guide adds a caution worth keeping beside the phone: <q>Be careful if a company is secretive or won't clearly explain what they intend to do.</q></p>
<p>Score each agency out of six straight after the call, before the warm feeling of a friendly voice fades. If you would like a fuller test of claims about AI search, our guide to <a href="/blog/ai-seo-agency-australia/">choosing an AI SEO agency in Australia</a> has one you can run in a week.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a balloon flight business picks its agency',
      html: `
<p>Here is the method on three screens. Demo First Light Balloon Flights is a made-up business that flies hot-air balloons at sunrise over the Scenic Rim, south-west of Brisbane. It does not exist. We invented it, its details are made up to show the method, and every screen is marked SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}sab-desk.webp" alt="Sample search map for a made-up balloon flight business on a desktop: six places customers search from, what they type in each, and the page each search lands on, with four pages live, one being written and one place the business chose not to claim." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}sab-tab.webp" alt="Sample 90-day plan for the made-up balloon business on a tablet, in three parts: days 1 to 30 fix what is already there, days 31 to 60 build what is missing, days 61 to 90 prove it and plan the next quarter." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}sab-phone.webp" alt="Sample notes on a phone after three first calls with made-up agencies, each scored on the same six checks: one scores two of six, one six of six and one four of six." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: where customers search from and the page each search lands on. Middle: the first 90 days on one page. Right: three first calls scored on the same six checks.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}sab-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/seo-agency-brisbane.mp4" type="video/mp4" />
  </video>
  <figcaption>This 42-second film is a short story told in AI-made pictures and music: a balloon pilot waits in an empty field before dawn, a granddaughter looks for a birthday surprise on her phone, and by sunrise two people are floating over misty hills. It ends with three sample screens of the work behind a morning like that. Turn the sound on to hear it.</figcaption>
</figure>
<p>Two things to notice. On the first screen the business chose not to make a page for the Sunshine Coast, because it does not serve it. Saying no to a place is part of good local work. On the third screen the agency that scored six of six was the remote one, and the city office scored two. It could just as easily have gone the other way. The checks decide, not the address.</p>`,
    },
    {
      id: 'ninety-days', toc: 'The first 90 days', h2: 'What should the first 90 days look like?',
      html: `
<p>Ask for this before you sign, on one page. A good agency has written it many times and will be glad you asked.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>When</th><th>The work</th><th>What you can check yourself</th></tr></thead>
<tbody>
<tr><td>Days 1 to 30: fix</td><td>Business Profile checked line by line. Phone, hours and address made the same everywhere. Slow pages and broken links repaired. Counting of calls and bookings switched on.</td><td>Search your own name on a phone. Are the hours right? Does the call button work?</td></tr>
<tr><td>Days 31 to 60: build</td><td>One real page for each place you serve. Answers to the ten questions customers ask most. A simple way to ask every customer for a review.</td><td>Read each new page. Does it say something true about that place that the others do not?</td></tr>
<tr><td>Days 61 to 90: prove</td><td>A report in calls, bookings and reviews. A check of what AI assistants say about you. A fresh list for the next quarter.</td><td>Compare this month's calls with the first month's. Ask what the agency learned.</td></tr>
</tbody>
</table>
</div>
<p>The order matters. Repairs come first because new pages on a broken base are wasted. Building comes second. Proof comes third, and it should be in the things you can bank: calls, bookings, enquiries.</p>
<p>Be patient with rankings and impatient with effort. You cannot hold an agency to a position on a date, but you can hold it to its list. If the jobs for days 1 to 30 are not done by day 30, that tells you what the rest of the year will be like. The jobs themselves are set out one by one in our guide to <a href="/blog/local-seo-services-australia/">local SEO services in Australia</a>.</p>`,
    },
    {
      id: 'fees-and-contracts', toc: 'Fees and contracts', h2: 'What should you ask about fees and contracts?',
      html: `
<p>Agency directories publish starting budgets, and the spread between agencies is wide. A higher fee is not proof of better work, and a low one is not proof of a bargain. What you can compare is what each fee buys.</p>
<ul class="rwx-checks">
<li><strong>What does the monthly fee buy?</strong><span>Ask for it in jobs or hours, not in adjectives. "Four pages, profile care and a report" can be checked. "Full-service optimisation" cannot.</span></li>
<li><strong>Is advertising money separate?</strong><span>If you also run ads, the money paid to the ad platform and the agency's fee should be two clear lines.</span></li>
<li><strong>How long am I committed?</strong><span>Month to month is common. A long fixed term should come with a reason and a way out.</span></li>
<li><strong>Who owns the work?</strong><span>Pages, photos, logins and the profile should be yours, during the contract and after it.</span></li>
<li><strong>What happens when I leave?</strong><span>A fair agency hands over every login and a note of what was done, within days.</span></li>
</ul>
<p>Get the answers in an email, not only on the call. People are careful with what they put in writing.</p>`,
    },
    {
      id: 'measure', toc: 'Is it working?', h2: 'How do you know it is working?',
      html: `
<p>Count the things your business runs on, in this order.</p>
<p><strong>Calls, direction requests and bookings.</strong> Your Business Profile and your booking system both keep these. Write the monthly totals in one place and watch the line over a quarter, not a week. Brisbane trade moves with school holidays and the weather, so compare with the same month last year where you can.</p>
<p><strong>Clicks to your suburb pages.</strong> Search Console shows which pages people arrive on and what they typed. If the page for the north side gets searches from the north side, the search map is doing its job.</p>
<p><strong>What AI features show.</strong> Search Console now has a report for Google's AI features. Its help page explains: <q>Impressions are how many times links to your site were shown to a user in a generative AI feature on Google Search.</q> It covers Google only, so once a month also ask two or three assistants the questions your customers ask, and note what they say. Our guide to <a href="/blog/llm-seo-australia/">LLM SEO in Australia</a> shows how to keep that record.</p>
<p>If the calls rise and the reports are plain, keep going. If three months pass with the list undone and the numbers flat, you have your answer, and with fair terms you can act on it.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Brisbane businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We do not have an Australian office; we work with Australian businesses online, by video call, WhatsApp and email. Brisbane is four and a half hours ahead of India all year, since Queensland does not use daylight saving, so a Brisbane afternoon is our morning and calls fit easily after your lunch.</p>
<p>We would put ourselves through the same six checks. You meet the person doing the work. You see a sample report. You get the first thirty days in writing, then the 90-day page. We promise effort and a clear list, never a position. You keep every login. And we will ask you a great many questions about your suburbs, because you know them and we want to get them right. Because we also build websites, the same team can repair and write the pages. More detail is on our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a> and our page for <a href="/au/">Australian businesses</a>. If your website itself needs work, see our guide to <a href="/blog/web-design-company-brisbane/">choosing a web design company in Brisbane</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Somewhere in Brisbane, someone is searching for what you do. Let us help them find you.', text: 'Tell us your business name and suburb. We will reply by email or WhatsApp with what we would do in your first thirty days.' },

  faq: [
    { q: 'Do I need an SEO agency based in Brisbane?', a: 'Not for most of the work. Your Google Business Profile, your pages and your reports can be handled well from anywhere. A local team is easier for photos, meetings in person and local partnerships. Decide by the six checks in this guide, then by distance.' },
    { q: 'How much does an SEO agency in Brisbane charge?', a: 'Fees vary widely, and agency directories publish starting budgets you can compare. Ask each agency what its monthly fee buys in jobs or hours. We quote after looking at your website and your goal, so the figure matches the work.' },
    { q: 'How long does SEO take to work in Brisbane?', a: 'Repairs show quickly in your own counts: correct hours, a working call button, faster pages. Rankings for competitive searches take months and depend on your rivals as well as on you. Nobody can promise a date, so judge the first quarter by whether the agreed jobs were done.' },
    { q: 'Should I have a page for every Brisbane suburb?', a: 'Only for places you truly serve and can say something particular about, such as travel time, parking or the work you do there. A hundred near-identical suburb pages help nobody. A handful of real ones do.' },
    { q: 'Can an agency overseas manage my Google Business Profile?', a: 'Yes. You remain the owner and add the agency as a manager, which you can remove at any time. Never hand over ownership, and never let an agency create the profile in its own account.' },
    { q: 'What should an SEO agency report each month?', a: 'Calls, direction requests, bookings and reviews first. Then which pages people arrived on, what was done this month and what is planned next. One page in plain words is better than forty pages of charts.' },
    { q: 'Is Demo First Light Balloon Flights a real business?', a: 'No. We invented Demo First Light Balloon Flights for this guide and built the screens ourselves. Each screen carries a SAMPLE label, and the three agencies on the phone screen are made up as well.' },
  ],

  video: {
    name: 'Rise and be found: a short story for Brisbane business owners',
    description: 'In 42 seconds, told in AI-made pictures and music: a balloon pilot waits in an empty field before dawn, a granddaughter searches on her phone for a birthday surprise, and by sunrise she and her grandmother are floating over misty hills. On-screen words: "Some mornings, nobody books. Then someone looks you up. And the day takes off. Rise, and be found." Three sample screens of the work follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/seo-agency-brisbane.mp4',
    poster: IMG + 'sab-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-14T16:00:00+05:30',
  },

  related: [
    { tag: 'Australia', url: '/au/', title: 'TechAuditPros for Australian businesses' },
    { tag: 'Guide', url: '/blog/local-seo-services-australia/', title: 'Local SEO services in Australia: the twelve jobs, and who should do each one' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-australia/', title: 'AI SEO agency in Australia: ask for proof before you pay' },
    { tag: 'Guide', url: '/blog/llm-seo-australia/', title: 'LLM SEO in Australia: teach AI the right facts about your business' },
    { tag: 'Guide', url: '/blog/web-design-company-brisbane/', title: 'Web design company in Brisbane: how to choose' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
  ],

  sources: [
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en' },
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177?hl=en' },
    { label: 'Search Console Help: Generative AI performance report (Search)', url: 'https://support.google.com/webmasters/answer/16984139?hl=en' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film is made from AI-made pictures. Its music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo First Light Balloon Flights and the three agencies on its screens are made up, and the screens are samples we built. Quotations from Google were checked against the linked pages in December 2026. We are in Kochi, India and say so plainly; nothing here is a promise of a ranking.',
};
