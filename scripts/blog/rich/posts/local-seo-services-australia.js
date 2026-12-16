'use strict';
// Target: "local seo services" (Australia), post 11 of the approved Australia set of 14 (plan approved 10 Dec 2026).
// Angle: the twelve jobs inside a local SEO service and who should do each one (owner, service or either); shopfront
// or service-area business; suburb pages done properly; reviews under Australian rules; seasons and visitors; how to
// read a package; the first thirty days.
// Ranking pages read first (14 Dec 2026): agency directories with budgets and ratings, agency package pages with
// tiers and prices, and tool-vendor guides. They lead on packages, prices and case studies. None splits the work
// between owner and service, none covers service-area rules for trades, none deals with visitor and seasonal trade,
// and none shows what the first month should look like.
// What this page adds: a twelve-job table with "who does it", Google's Business Profile wording quoted, a real and
// copied suburb page compared, the ACCC position on reviews linked, a week-by-week first month, three sample screens
// for a made-up Cairns dive centre and a short story film. No prices of ours, no Australian office claim, no agency,
// directory or tool-vendor names.
// Different from the US guide (/blog/local-seo-services-usa/: what is included, month by month for a year, the FTC rule).
const IMG = '/assets/images/blog/local-seo-services-australia/';

module.exports = {
  url: '/blog/local-seo-services-australia/',
  title: 'Local SEO Services Australia: 12 Jobs to Pay For | TechAuditPros',
  description: 'Local SEO services in Australia, job by job: the twelve tasks, who should do each, rules for shopfronts and trades, suburb pages, reviews and the first 30 days.',
  h1: 'Local SEO services in Australia: the twelve jobs, and who should do each one',
  lede: 'Local SEO services are sold as packages with friendly names. Inside every package are the same twelve jobs. Some are best done by you, because nobody else knows your business. Some are best done by a service, because they are slow and technical. This guide opens the box: each job, how often it comes round, who should do it, and what the first thirty days should look like.',
  datePublished: '2026-12-14',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'seo',
  catLabel: 'SEO & AI Search',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Local SEO services in Australia, the twelve jobs, with a dive skipper smiling on his boat above a turquoise reef.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What do local SEO services include?', 'Which local SEO jobs can I do myself?', 'Do I need a page for every suburb?', 'What should happen in the first month?'],
  llms: 'a guide to local SEO services for Australian business owners, by a team in Kochi, India with no Australian office: what local SEO services are and the three moments they serve (map results, suburb searches, AI questions); a table of the twelve jobs inside any package with how often each comes round and who should do it; rules for shopfronts and for trades that travel, with Google Business Profile wording quoted; how to write a suburb page that is not a copy; asking for and answering reviews under Australian rules; seasons, school holidays and visitors; how to read a package and what to refuse; a week-by-week first month; three sample screens for a made-up Cairns dive centre',

  hubPic: { src: IMG + 'lsau-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'lsau-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a dive skipper on the deck of his small boat in golden evening light, smiling, with happy divers in wetsuits behind him.',
    caption: 'An AI-made picture of the idea behind this guide: a full boat, because the right people found it. Scroll down for the sample screens and a short film.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Local SEO services help nearby customers find your business on the map, in suburb searches and in AI answers. Every package is made of the same twelve jobs: setting up and checking your Google Business Profile, keeping hours and photos current, asking for and answering reviews, writing a page for each place you serve, keeping your details the same everywhere, and counting calls and bookings each month. Do the jobs that need your knowledge yourself, pay for the slow technical ones, and ask any service to show you its list for the first thirty days.</p>`,

  sections: [
    {
      id: 'what-they-are', toc: 'What they are', h2: 'What are local SEO services?',
      html: `
<p>They are the regular jobs that keep a business visible to people nearby. "Nearby" is the important word. A national shop competes on products. A local business competes on being the obvious choice within a few kilometres, or for a visitor, within a short drive of the hotel.</p>
<p>Local customers find you at three moments:</p>
<ul class="rwx-checks">
<li><strong>On the map</strong><span>A search such as "dive shop near me" brings up a map with three or four businesses. Your Google Business Profile decides whether you are one of them.</span></li>
<li><strong>In a suburb search</strong><span>"Learn to dive Cairns" brings up ordinary website results. Your own pages do the work here.</span></li>
<li><strong>In an AI answer</strong><span>"Which dive centre in Cairns takes beginners?" is answered in a sentence. The assistant builds it from your profile, your pages and your reviews.</span></li>
</ul>
<p>Google is open about how the map part is decided. It names three things and defines each: <q>Relevance is how well a Business Profile matches what someone is searching for.</q> <q>Distance refers to how far each business is from the customer who's searching.</q> <q>Prominence means how well-known a business is.</q> You cannot move your shop, so a local service works on the other two: making the profile and pages match what people ask for, and helping the business become better known.</p>
<p>It also says one thing every buyer should remember: <q>There's no way to request or pay for a better local ranking on Google.</q> A service is paid for work, not for a position.</p>`,
    },
    {
      id: 'twelve-jobs', toc: 'The twelve jobs', h2: 'What are the twelve jobs, and who should do each?',
      html: `
<p>Whatever a package is called, this is what is inside it. The last column is our honest view of who does each job best.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Job</th><th>How often</th><th>Who should do it</th></tr></thead>
<tbody>
<tr><td>1. Claim and verify the Business Profile</td><td>Once</td><td><strong>You.</strong> It must sit in your own account</td></tr>
<tr><td>2. Choose categories and list services</td><td>Once, then yearly</td><td>Service, with your approval</td></tr>
<tr><td>3. Keep hours right, public holidays included</td><td>Whenever they change</td><td><strong>You.</strong> Only you know</td></tr>
<tr><td>4. Add fresh photos</td><td>Monthly</td><td>You take them; either can post them</td></tr>
<tr><td>5. Ask customers for reviews</td><td>Every week</td><td><strong>You</strong> and your staff</td></tr>
<tr><td>6. Answer every review</td><td>Every week</td><td>Either. Your voice is better</td></tr>
<tr><td>7. Write a page for each place you serve</td><td>Once for each place</td><td>Service, from your notes</td></tr>
<tr><td>8. Make your details match everywhere</td><td>Quarterly</td><td>Service</td></tr>
<tr><td>9. Add structured data to the site</td><td>Once, then when details change</td><td>Service</td></tr>
<tr><td>10. Post news and offers on the profile</td><td>Fortnightly</td><td>Either</td></tr>
<tr><td>11. Count calls, direction requests and bookings</td><td>Monthly</td><td>Service, in a one-page report</td></tr>
<tr><td>12. Check what AI assistants say about you</td><td>Monthly</td><td>Service, and you now and then</td></tr>
</tbody>
</table>
</div>
<p>Count the column. Three jobs are yours alone, three are shared, and six belong to a service. That is the fair shape of the deal: you bring the truth about the business, they bring patience and method.</p>
<p class="rwx-hint">If a package leaves out jobs 7, 8 or 11, it is a profile clean-up, not a local SEO service. That may be all you need at first, as long as you both know which one you are buying.</p>`,
    },
    {
      id: 'shopfront-or-van', toc: 'Shopfront or van?', h2: 'Does it change if customers come to you, or you go to them?',
      html: `
<p>Yes, and getting this wrong is the most common reason a profile is suspended. Google allows both kinds of business: <q>If your business either has a physical location that customers can visit, or travels to customers where they are, you can create a Business Profile on Google.</q> But it treats them differently.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th></th><th>Customers visit you</th><th>You travel to customers</th></tr></thead>
<tbody>
<tr><td>Examples</td><td>Cafe, dive centre, clinic, showroom</td><td>Plumber, electrician, mobile groomer, cleaner</td></tr>
<tr><td>Address on the profile</td><td>Shown, exactly as on your signage</td><td>Hidden, if you do not serve customers there</td></tr>
<tr><td>What you list instead</td><td>Opening hours and what is on site</td><td>The suburbs you serve</td></tr>
<tr><td>How many profiles</td><td>One for each real premises</td><td>One, with a service area</td></tr>
<tr><td>Pages on your site</td><td>One for each premises</td><td>One for each area you really work in</td></tr>
</tbody>
</table>
</div>
<p>The rule for trades is written plainly: <q>Service-area businesses, or businesses that serve customers at their locations, should have one profile for the central office or location with a designated service area.</q> So a plumber who covers ten suburbs has one profile, not ten. A service that offers to "set you up in every suburb" with borrowed addresses is offering you a suspension.</p>
<p>Many businesses are both. A dive centre has a shop people walk into and a boat that leaves from a marina. Show the shop address, and explain the departure point in words on your site and in your profile description.</p>`,
    },
    {
      id: 'suburb-pages', toc: 'Suburb pages', h2: 'Do you need a page for every suburb?',
      html: `
<p>You need a page for each place you can say something true and different about. That is usually fewer than a service will propose, and each one is worth more.</p>
<p>The bad kind is easy to spot: fifty pages with the same text and one word changed. Google's guidance on AI-written pages names the risk: <q>using generative AI tools or other similar tools to generate many pages without adding value for users may violate Google's spam policy on scaled content abuse.</q> Copies do not rank for long, and they teach AI assistants nothing.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>A real suburb page says</th><th>A copied page says</th></tr></thead>
<tbody>
<tr><td>How long it takes you to get there, and on which days</td><td>"We proudly serve [suburb]"</td></tr>
<tr><td>What kind of job is common there and why</td><td>The same list of services as every other page</td></tr>
<tr><td>A job you did there, with a photo</td><td>A stock photo</td></tr>
<tr><td>Parking, access or meeting-point details</td><td>Nothing a local would recognise</td></tr>
<tr><td>What a customer from there said</td><td>The same three reviews as the home page</td></tr>
</tbody>
</table>
</div>
<p>A good test: read the page aloud to someone who lives in that suburb. If they nod, it is a real page. If it could be about anywhere, do not publish it. Five real pages beat fifty copies, and a service that writes them will ask you a lot of questions first. That is a good sign.</p>`,
    },
    {
      id: 'reviews', toc: 'Reviews', h2: 'How should reviews be handled in Australia?',
      html: `
<p>Reviews are the part of local search that no service can do for you, and the part where the law is clearest. The ACCC's guidance for businesses says it is against the law to write fake or misleading reviews or to arrange for others to do so. That leaves one honest method: ask real customers, every week, and answer what they write.</p>
<ol class="rwx-steps">
<li><strong>Ask at the happy moment.</strong> For a dive centre that is back on the dock, wetsuits half off, everyone talking at once. Every trade has its own version.</li>
<li><strong>Make it one tap.</strong> A small card with a QR code, or a text message with the link, sent the same day.</li>
<li><strong>Ask everyone.</strong> Not only the customers you expect to be kind. Choosing who to ask is a way of shaping the result, and the ACCC warns that leaving out negative reviews can mislead.</li>
<li><strong>Offer nothing, or offer it to all.</strong> If you thank reviewers with a discount, it must apply whether the review is good or bad, and it should be disclosed.</li>
<li><strong>Answer within a week.</strong> Thank the good ones by name. Answer the bad ones once, calmly, with what you did about it.</li>
</ol>
<p>What a service can do is set this up: print the cards, write the text message, build a simple routine for your staff, and report the count each month. What it must not do is write the reviews, buy them, or filter who is asked.</p>
<p class="rwx-hint">General information, not legal advice. The ACCC page is linked in the sources below.</p>`,
    },
    {
      id: 'seasons', toc: 'Seasons and visitors', h2: 'What about seasons, school holidays and visitors?',
      html: `
<p>Much of Australia's local trade is seasonal, and a good deal of it comes from people who do not live nearby at all. Local SEO services written for a city accountant miss both. If your business depends on weather, holidays or tourists, check that the service plans for these four things.</p>
<ul class="rwx-checks">
<li><strong>Hours that change with the season</strong><span>Update the profile before the change, not after the first complaint. Set special hours for every public holiday in your state.</span></li>
<li><strong>School holidays by state</strong><span>They differ from state to state. If families from Victoria and New South Wales fill your January, your pages should speak to them in November.</span></li>
<li><strong>Visitors who search before they arrive</strong><span>A traveller in Melbourne types "Cairns dive trips for beginners" weeks ahead. Distance matters less for that search; clear pages and reviews matter more.</span></li>
<li><strong>Questions only a visitor asks</strong><span>Where do we meet? Is there pick-up from hotels? What if the weather turns? Answer each one in a sentence on your site.</span></li>
</ul>
<p>Assistants are especially useful to visitors, because a visitor does not know the area. "Is it safe to snorkel in Cairns in January?" is a real question with a real local answer. The business that answers it plainly on its own page is the one that gets quoted. Our guide to <a href="/blog/llm-seo-australia/">teaching AI the right facts</a> shows how to write those answers.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: the twelve jobs at a Cairns dive centre',
      html: `
<p>Here is the method on three screens. Demo Coral Coast Dive Centre is a made-up dive centre in Cairns, Queensland. It does not exist. We invented it, its numbers are made up to show the method, and every screen is marked SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}lsau-desk.webp" alt="Sample job board for a made-up Cairns dive centre on a desktop: the twelve local SEO jobs in three columns, yours, shared and the service's, each with how often it comes round and whether it is done this month." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}lsau-tab.webp" alt="Sample page for visitors on a tablet: where the boat leaves from, hotel pick-up, what happens in bad weather, who can dive and the season's hours, each as a short question and answer." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}lsau-phone.webp" alt="Sample first-month report for the made-up dive centre on a phone: calls, direction requests, bookings and new reviews, the jobs finished and the plan for next month." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: the twelve jobs, split between the owner and the service. Middle: a page that answers what visitors ask. Right: the report after the first month, with counts and work but no promised position.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}lsau-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/local-seo-services-australia.mp4" type="video/mp4" />
  </video>
  <figcaption>This 42-second film is a short story told in AI-made pictures and music: a dive boat waits at the dock on a quiet morning, two travellers search on a phone, and by afternoon they are under water above a reef. It ends with three sample screens of the work behind it. Turn the sound on to hear it.</figcaption>
</figure>
<p>What to notice on the first screen: the owner's column is short but nothing in it can be handed over. Hours, photos and asking for reviews stay with the people on the boat.</p>`,
    },
    {
      id: 'packages', toc: 'Reading a package', h2: 'How do you read a local SEO package?',
      html: `
<p>Hold the twelve jobs beside it and ask five questions. We do not quote prices here, ours or anyone's; the scope is what you can compare.</p>
<ol class="rwx-steps">
<li><strong>Which of the twelve are included?</strong> Ask for the numbers. "Profile optimisation" might mean job 2 alone.</li>
<li><strong>How many pages will be written, and who writes them?</strong> Ask to read one they wrote for another business.</li>
<li><strong>What does the monthly report show?</strong> It should count calls, direction requests and bookings, not only impressions.</li>
<li><strong>Whose accounts are they?</strong> The profile, the website and the analytics stay in your name. The service is added as a manager.</li>
<li><strong>How do we stop?</strong> A month's notice is common and fair. Everything written for you stays with you.</li>
</ol>
<p>And three things to refuse, whoever offers them:</p>
<ul class="rwx-checks">
<li><strong>A guaranteed place on the map</strong><span>Google says ranking cannot be requested or bought. Anyone who guarantees it is guessing or bending the rules.</span></li>
<li><strong>Extra profiles at addresses you do not occupy</strong><span>They work for a few weeks and then take your real profile down with them.</span></li>
<li><strong>Reviews as a line item</strong><span>"Twenty reviews a month" can only be delivered by breaking the law.</span></li>
</ul>
<p>If you are choosing between agencies and not only packages, our guide to <a href="/blog/ai-seo-agency-australia/">asking an agency for proof</a> gives you a check to run before the first call.</p>`,
    },
    {
      id: 'first-month', toc: 'The first 30 days', h2: 'What should the first thirty days look like?',
      html: `
<p>Busy, and visible. The first month is when most of the one-off jobs are done, so you should see more activity than in any month after it.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Week</th><th>The service does</th><th>You do</th></tr></thead>
<tbody>
<tr><td>1</td><td>Checks the profile, the website and every listing; writes down the starting numbers</td><td>Add them as a manager; give the true hours, services and areas</td></tr>
<tr><td>2</td><td>Fixes categories, services and details on the profile; lists every mismatch found elsewhere</td><td>Approve the changes; take ten new photos</td></tr>
<tr><td>3</td><td>Writes the first two place pages; adds structured data; corrects the mismatches</td><td>Read the pages aloud; correct anything a local would not say</td></tr>
<tr><td>4</td><td>Sets up the review routine and the monthly report; sends the first one</td><td>Start asking every customer; answer the reviews you have</td></tr>
</tbody>
</table>
</div>
<p>At the end of the month you should hold four things: the starting numbers, a list of what was changed, two pages you are happy to put your name to, and a date for the next report. Results in calls and bookings usually take longer, often two to three months, and nobody can promise them. But the work itself should be plain to see from the first week.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Australian businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We do not have an Australian office; we work with Australian businesses online, by video call, WhatsApp and email. Queensland is four and a half hours ahead of India all year, since it does not use daylight saving, so a Kochi morning is a Cairns afternoon.</p>
<p>We work to the twelve-job list on this page. In the first week we agree which jobs are yours and which are ours, and we write it down. Every account stays in your name. You get a one-page report each month with calls, direction requests and bookings beside the work done. Because we also build websites and booking software, the same team can fix the site or add online booking when the enquiries grow. More detail is on our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a> and our page for <a href="/au/">Australian businesses</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'The people you are looking for are already searching nearby. Make it easy for them to find you.', text: 'Tell us what you do and which suburbs or visitors you serve. We will reply by email or WhatsApp with the jobs we would start on.' },

  faq: [
    { q: 'What do local SEO services include?', a: 'Twelve regular jobs: claiming and setting up your Google Business Profile, keeping hours and photos current, asking for and answering reviews, writing a page for each place you serve, keeping your details the same everywhere, adding structured data, posting updates, counting calls and bookings each month, and checking what AI assistants say about you.' },
    { q: 'Which local SEO jobs should I do myself?', a: 'The ones that need your knowledge: owning the Business Profile account, keeping opening hours right, taking photos and asking customers for reviews. A service is better for the slow technical jobs, such as place pages, matching your details across the web, structured data and the monthly report.' },
    { q: 'Can a tradie who travels to customers have a Google Business Profile?', a: 'Yes. Google allows businesses that travel to customers. It asks for one profile for the central location with a service area, and the address can be hidden if customers do not visit it. One profile for every suburb is against the rules.' },
    { q: 'Do I need a separate page for every suburb I serve?', a: 'Only where you can say something true and different: travel time, common jobs there, a job you did, access details. Many copies with one word changed add no value and can fall under Google\'s spam policy on scaled content. Five real pages are worth more than fifty copies.' },
    { q: 'Can a local SEO service get me more reviews?', a: 'It can set up the routine: cards, a text message and a weekly reminder for staff. It must not write, buy or filter reviews. In Australia fake or misleading reviews are against the law, and any reward should be offered whether the review is good or bad.' },
    { q: 'How long before local SEO services show results?', a: 'The work should be visible in the first month: a corrected profile, new pages and a first report. More calls and bookings usually take two to three months and depend on your trade, your area and your competitors. Nobody can promise them, and Google says ranking cannot be bought.' },
    { q: 'Is Demo Coral Coast Dive Centre a real business?', a: 'No. We invented Demo Coral Coast Dive Centre for this guide and built the screens ourselves. Each screen carries a SAMPLE label, and the numbers are made up to show the method.' },
  ],

  video: {
    name: 'Be easy to find: a short story for Australian business owners',
    description: 'In 42 seconds, told in AI-made pictures and music: a dive boat waits at the dock on a quiet morning, two travellers search on a phone and walk down to the marina, and by afternoon they are under water above a reef. On-screen words: "Some days, the boat stays in. Then someone nearby searches. And finds the way to you. Be easy to find." Three sample screens of the work follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/local-seo-services-australia.mp4',
    poster: IMG + 'lsau-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-14T17:00:00+05:30',
  },

  related: [
    { tag: 'Australia', url: '/au/', title: 'TechAuditPros for Australian businesses' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-australia/', title: 'AI SEO agency in Australia: ask for proof before you pay' },
    { tag: 'Guide', url: '/blog/llm-seo-australia/', title: 'LLM SEO in Australia: teach AI the right facts' },
    { tag: 'Guide', url: '/blog/how-to-do-local-seo/', title: 'How to do local SEO' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
    { tag: 'Guide', url: '/blog/local-seo-services-usa/', title: 'Local SEO services: a year, month by month' },
  ],

  sources: [
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en' },
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177?hl=en' },
    { label: 'Google Search Central: Google Search\'s guidance on using generative AI content on your website', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
    { label: 'ACCC: Online reviews for product and services', url: 'https://www.accc.gov.au/business/advertising-and-promotions/online-reviews-for-product-and-services' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film is made from AI-made pictures. Its music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo Coral Coast Dive Centre is a made-up business; its three sample screens were designed by us for this guide on 14 December 2026 and its numbers are invented to show the method. Quotes from Google were checked against its pages on 11 December 2026. Australian guidance is linked to its official source above; this guide is not legal advice.',
};
