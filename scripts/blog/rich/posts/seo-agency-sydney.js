'use strict';
// Target: "seo agency sydney" (Australia), post 13 of the approved Australia set of 14 (plan approved 10 Dec 2026).
// Angle: in the most crowded market in the country, the real question is which searches you can win. Region words,
// three questions to sort searches (close, specific, provable), three rings on the map, how to read an agency's
// search plan, honest ways to become better known, and counting enquiries by search group.
// Ranking pages read first (14 Dec 2026): agency directories and "best agencies" lists with budgets and ratings,
// and Sydney agency service pages that lead on years in business, awards and claims that Sydney is the hardest
// market. They agree it is hard. None tells the owner how to choose which searches to fight for, none explains how
// Sydney people use region words, and none shows what a sensible search plan from an agency looks like.
// What this page adds: a region table, the three questions, a ring plan, red flags in a search plan with Google's
// wording quoted, prominence explained without buying links, three sample screens for a made-up Manly sailing school
// and a short story film. No prices of ours, no Australian office claim, no agency, directory or tool-vendor names.
// Different from /blog/seo-agency-brisbane/ (local or remote, six checks, 90-day plan, fees).
const IMG = '/assets/images/blog/seo-agency-sydney/';

module.exports = {
  url: '/blog/seo-agency-sydney/',
  title: 'SEO Agency Sydney: Pick Searches You Can Win | TechAuditPros',
  description: 'SEO in Sydney is crowded. How Sydney people search by region, three questions to choose winnable searches, a ring plan, and how to judge an agency\'s plan.',
  h1: 'SEO agency Sydney: choose the searches you can win, then the agency',
  lede: 'Sydney is the most crowded search market in the country, and most agency pages say so. Then they ask you to trust them with it. A better start is a smaller question: which searches can a business like yours actually win? This guide shows how Sydney people search, three questions that sort winnable searches from hopeless ones, a plan that starts close to home and widens, and how to tell whether an agency\'s plan makes sense.',
  datePublished: '2026-12-14',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'seo',
  catLabel: 'SEO & AI Search',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'SEO agency Sydney, pick the searches you can win, with a sailing instructor smiling at the helm of a small yacht.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Why is SEO in Sydney so competitive?', 'Which searches should my business target?', 'Should I target the word Sydney?', 'What should an agency\'s search plan include?'],
  llms: 'a guide to SEO in Sydney for business owners choosing an agency, by a team in Kochi, India with no Australian office: why Sydney is crowded and what that changes; how Sydney people search with region words (Northern Beaches, North Shore, Eastern Suburbs, Inner West, the Shire, the Hills, Parramatta and Western Sydney); three questions to sort winnable searches (close to you, specific, provable); a three-ring plan that starts near the business and widens; red flags in an agency search plan with Google\'s wording quoted; honest ways to become better known; counting enquiries by search group; three sample screens for a made-up Manly sailing school',

  hubPic: { src: IMG + 'sas-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'sas-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a sailing instructor at the helm of a small white yacht, smiling into the wind, with blue water, sea spray and sandstone headlands behind.',
    caption: 'An AI-made picture of the idea behind this guide: you do not need the whole ocean, only the right stretch of water. Scroll down for the sample screens and a short film.' },

  answerHtml: `
<p><span class="tag">Short answer</span>In Sydney, a good SEO agency starts by choosing searches you can win, not the biggest ones. Sydney people search by region and suburb, such as the Northern Beaches or the Inner West, so a business usually wins first close to home, for specific services, where it has proof such as photos and reviews. Ask any agency for its first five target searches and the reasons, and for the ones it would leave alone. A plan that promises the word "Sydney" on its own in a few months is a warning sign.</p>`,

  sections: [
    {
      id: 'why-crowded', toc: 'Why it is crowded', h2: 'Why is SEO in Sydney so competitive?',
      html: `
<p>Because so many good businesses want the same few spots. Sydney is Australia's largest city, and for almost any trade there are dozens of capable firms, many with years of reviews behind them. When someone searches, Google shows a handful of businesses on the map and a short list of pages. Everyone else is on the next screen, which few people reach.</p>
<p>Google explains how it picks the map results: <q>Local results are mainly based on relevance, distance, and popularity.</q> The third factor appears on its help page under the heading prominence, which it describes this way: <q>Prominence means how well-known a business is.</q> In a crowded city that third factor carries real weight, and it is built slowly, through reviews, mentions and years of being good at what you do.</p>
<p>The same page closes a door that some sellers try to keep open: <q>There's no way to request or pay for a better local ranking on Google.</q> So a crowded market does not reward spending more. It rewards choosing well. That is what the rest of this guide is about.</p>`,
    },
    {
      id: 'region-words', toc: 'How Sydney searches', h2: 'How do people in Sydney search?',
      html: `
<p>Sydney people rarely think of the whole city at once. They think in regions, and they type them. A search for a service plus "Northern Beaches" or "Inner West" is common, and it tells you exactly where the person wants help. These region words are some of the best searches a local business can chase, because they are narrower than "Sydney" and wider than a single suburb.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Region people type</th><th>What to keep in mind</th></tr></thead>
<tbody>
<tr><td>Northern Beaches</td><td>Few roads in and out, so people prefer someone already on the peninsula. Name the beaches and suburbs you cover.</td></tr>
<tr><td>North Shore and lower north shore</td><td>The Harbour Bridge and tunnel make the north and south feel far apart at peak hour. Say which side you are on.</td></tr>
<tr><td>Eastern Suburbs</td><td>Dense, with many apartments, so parking and access matter. Tell people how to reach you, or how you reach them.</td></tr>
<tr><td>Inner West</td><td>Strong local loyalty to village high streets. Show you are part of the area, not passing through.</td></tr>
<tr><td>The Shire</td><td>Locals often use this name for the Sutherland Shire. Use the words your customers use.</td></tr>
<tr><td>The Hills District</td><td>Families and larger homes. Weekend and evening availability is often what people look for.</td></tr>
<tr><td>Parramatta and Western Sydney</td><td>Parramatta is a major business centre of its own. Western Sydney is vast, so break it into the areas you truly serve.</td></tr>
</tbody>
</table>
</div>
<p>Two more Sydney habits are worth planning for. Many people search with "near me", which leans on distance, so your Business Profile must show the right address or service area. And Sydney keeps daylight saving, so your summer hours must update on time; nothing loses a booking faster than a profile that says you are closed.</p>
<p class="rwx-hint">Ask your customers which words they used to find you. In Sydney the answer is often a region name, and it may not be the one you would have guessed.</p>`,
    },
    {
      id: 'three-questions', toc: 'Three questions', h2: 'Which searches can a Sydney business actually win?',
      html: `
<p>List the searches that would bring you work. Ten is enough. Then put three questions to each one.</p>
<ol class="rwx-steps">
<li><strong>Is it close to us?</strong> Does the search come from where you are, or name a place you serve well? Distance is measured from the person searching. A search made ten minutes away is far easier to win than one made across the city.</li>
<li><strong>Is it specific?</strong> Does it describe one thing you do, for one kind of customer? "Kids sailing camp northern beaches" says exactly what the person wants. "Sailing Sydney" could mean a hundred things, and a hundred businesses want it.</li>
<li><strong>Can we prove it?</strong> Do you have the photos, the reviews, the details and the page to show you do this well? If not, the search waits until you do.</li>
</ol>
<p>Three yes answers: go for it now. Two: plan it for later, and note what is missing. One or none: leave it alone, on purpose, and write down why. Leaving searches alone is not giving up. It is how a small business stops spending money on fights it cannot win.</p>
<p>Notice what this does to the word "Sydney" on its own. For most businesses it fails the first two questions. That does not mean you will never appear for it. It means you will not start there.</p>`,
    },
    {
      id: 'rings', toc: 'Start small, then widen', h2: 'How should the plan widen over time?',
      html: `
<p>Think of three rings on the map around your business.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Ring</th><th>Where</th><th>When</th><th>What you build</th></tr></thead>
<tbody>
<tr><td>1</td><td>Your suburb and the ones beside it</td><td>From the start</td><td>A page for each main service, a Business Profile kept exact, photos of real work, steady reviews</td></tr>
<tr><td>2</td><td>Your region, by the name locals use</td><td>Once ring 1 brings enquiries</td><td>A page for the region with travel times, parking or service-area details, and seasonal pages ahead of time</td></tr>
<tr><td>3</td><td>The wider city</td><td>Year two, for selected services</td><td>Pages only for what people truly cross the city for, such as a specialist service or a gift</td></tr>
</tbody>
</table>
</div>
<p>Move outward only when the ring you are in is working. That rule keeps effort where it pays, and it gives you an honest test of any agency: ask which ring they would start in, and why.</p>
<p>The plan should also say what you will not do. Most Sydney businesses do not need a page for every suburb in the city. Pages that differ only in the place name help nobody, and Google's own advice for AI features asks site owners to <q>Provide a unique point of view</q>. A few real pages, each saying something true about that place, beat a hundred copies. Our guide to <a href="/blog/local-seo-services-australia/">local SEO services in Australia</a> shows how to write one properly.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a Manly sailing school chooses its searches',
      html: `
<p>Here is the method on three screens. Demo North Head Sailing School is a made-up sailing school at Manly, on Sydney's Northern Beaches. It does not exist. We invented it, its details are made up to show the method, and every screen is marked SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}sas-desk.webp" alt="Sample board for a made-up Manly sailing school on a desktop: ten searches, each checked against three questions, close to us, specific and can we prove it, with a decision of go now, later or leave it." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}sas-tab.webp" alt="Sample ring plan for the made-up sailing school on a tablet: ring one is Manly and the next suburbs now, ring two the Northern Beaches and lower north shore from month four, ring three the rest of Sydney in year two for team days and gift lessons only." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}sas-phone.webp" alt="Sample month three report for the made-up sailing school on a phone: 41 enquiries from search, split across the four chosen searches, and the next step for the team day search." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: ten searches sorted by the three questions. Middle: the three rings and when each one starts. Right: month three, counted by search group.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}sas-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/seo-agency-sydney.mp4" type="video/mp4" />
  </video>
  <figcaption>This 42-second film is a short story told in AI-made pictures and music: a sailing instructor rigs an empty boat on a grey morning, Maya searches on her phone for something her young nephew will love, and by afternoon he is flying across the water with the sail full of wind. It ends with three sample screens of the work behind a day like that. Turn the sound on to hear it.</figcaption>
</figure>
<p>Look at what the school left alone: "sailing Sydney", "boat hire Sydney Harbour" and "things to do in Sydney". Big searches, but not close, not specific, or not what it does. The four it chose are smaller, and they brought 41 enquiries in the third month. The numbers are made up, but the shape is typical: narrow searches that match what you do bring people who are ready to book.</p>`,
    },
    {
      id: 'agency-plan', toc: 'Read an agency\'s plan', h2: 'How do you judge an agency\'s search plan?',
      html: `
<p>Every agency will show you a plan. Here is how to read one in five minutes.</p>
<ul class="rwx-checks">
<li><strong>It names the first searches and the reasons</strong><span>Five to ten searches, each with a line on why it suits you. If the plan lists two hundred keywords with no reasons, nobody chose them.</span></li>
<li><strong>It names what it will leave alone</strong><span>A plan with no "not now" list has not made any choices.</span></li>
<li><strong>It starts close to you</strong><span>Your suburb and region first. A plan that opens with the whole of Sydney is aiming at the wrong ring.</span></li>
<li><strong>It says how success will be counted</strong><span>Enquiries, calls and bookings, grouped by search. Google's own list of questions for hiring help includes this one: <q>What kind of results do you expect to see, and in what timeframe? How do you measure your success?</q></span></li>
<li><strong>It keeps your business name clean</strong><span>Some sellers add suburbs or services to the name on your profile. Google warns that <q>Including unnecessary information in your business name isn't permitted, and could result in the suspension of your Business Profile.</q> A suspended profile in Sydney is weeks of lost calls.</span></li>
</ul>
<p>Three warning signs are worth knowing by heart: a promise to rank for "your trade plus Sydney" within a few months, a plan to publish hundreds of suburb pages at once, and links offered in bulk for a fee. Each sounds like speed. Each tends to cost you later.</p>
<p>For a wider set of checks before you sign, see our guide to <a href="/blog/seo-agency-brisbane/">choosing an SEO agency in Brisbane</a>; the six checks there apply in Sydney too. If the agency talks about AI search, our guide to <a href="/blog/ai-seo-agency-australia/">testing AI SEO claims</a> shows how to check what they say.</p>`,
    },
    {
      id: 'be-known', toc: 'Become better known', h2: 'How does a Sydney business become better known online?',
      html: `
<p>Prominence is the slow part, and in Sydney it decides many close contests. It cannot be bought, but it can be earned steadily.</p>
<ul class="rwx-checks">
<li><strong>Reviews, every week</strong><span>Ask every happy customer, in person, with a short link. Answer every review, good or bad, within a few days. A steady flow matters more than a burst.</span></li>
<li><strong>Your local world, online</strong><span>The clubs you sponsor, the school fete you support, the business chamber you belong to. Ask each to mention you on its website with a link. These are real ties, and search engines can see them.</span></li>
<li><strong>Something worth talking about</strong><span>A talk at the local library, a guide to the best local spots for your trade, a yearly event. Local news sites and community pages pick these up.</span></li>
<li><strong>The same details everywhere</strong><span>Name, address and phone written the same way on every site that lists you. Small differences make you look like two businesses.</span></li>
<li><strong>Photos of real work</strong><span>Fresh pictures on your profile and pages, taken where you work. They show you are active and real.</span></li>
</ul>
<p>None of this is quick, and none of it depends on an agency. A good agency helps you do it steadily and keeps count. A poor one offers shortcuts instead.</p>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask a Sydney SEO agency?',
      html: `
<p>These questions are built around the method above. Ask all of them, and listen for reasons, not reassurance.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Question</th><th>Listen for</th></tr></thead>
<tbody>
<tr><td>Which five searches would you start with for us, and why?</td><td>Searches close to you and specific to your services, each with a reason.</td></tr>
<tr><td>Which searches would you leave alone for now?</td><td>A clear "not now" list. Hesitation here means no choices were made.</td></tr>
<tr><td>Which region words do our customers use?</td><td>Either an answer from research, or a promise to ask your customers. Both are fine.</td></tr>
<tr><td>How will you help us become better known, without buying links?</td><td>Reviews, local ties, real content. Not packages of links.</td></tr>
<tr><td>How will you count enquiries by search?</td><td>A method you understand: call tracking, form sources, booking notes.</td></tr>
<tr><td>When would you move to the next ring?</td><td>When the first ring brings steady enquiries, not on a fixed date.</td></tr>
</tbody>
</table>
</div>
<p>An agency that answers these well has thought about your business, not just about Sydney. That is the one to choose, whether its office is in the city, in Parramatta, or somewhere else entirely.</p>`,
    },
    {
      id: 'measure', toc: 'Count what matters', h2: 'How do you measure SEO in Sydney?',
      html: `
<p>Count enquiries by search group, every month, in one simple sheet.</p>
<p><strong>Group your searches.</strong> Use the ones you chose with the three questions. For each group, note calls, forms and bookings that came from search. Your Business Profile shows calls and direction requests; your website forms and booking system can record where a person came from.</p>
<p><strong>Watch the trend, not the day.</strong> Sydney trade moves with school holidays, the weather and the summer break. Compare a month with the same month last year when you can, and look at three months together.</p>
<p><strong>Check the AI answers too.</strong> Search Console now includes a generative AI performance report for Google's AI features, with clicks and impressions. Once a month, also ask two or three AI assistants the questions your customers ask, and note whether you are named and whether the facts are right. Our guide to <a href="/blog/llm-seo-australia/">LLM SEO in Australia</a> explains how.</p>
<p>When a group is bringing steady enquiries, it has earned the next step: the next ring, or the next search on your "later" list.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Sydney businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We do not have an Australian office; we work with Australian businesses online, by video call, WhatsApp and email. Sydney is four and a half hours ahead of India for most of the year and five and a half during daylight saving, so a Sydney afternoon is our morning.</p>
<p>We start with the method on this page. We list your searches with you, put the three questions to each one, and agree the first ring before any work begins. You get the "not now" list as well as the plan. We count enquiries by search group each month and move outward only when the numbers say so. Because we also build websites, the same team can write and repair the pages. More detail is on our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a> and our page for <a href="/au/">Australian businesses</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'You do not need all of Sydney. You need the searches that are yours to win. Let us find them together.', text: 'Tell us your business name, suburb and main services. We will reply by email or WhatsApp with the first five searches we would choose, and why.' },

  faq: [
    { q: 'Why is SEO in Sydney so competitive?', a: 'Because Sydney is Australia\'s largest city and most trades have many capable businesses, often with years of reviews. Only a few appear on the first screen for any search. That rewards choosing the right searches more than spending more.' },
    { q: 'Should I try to rank for my service plus "Sydney"?', a: 'Not at first. For most businesses that search is too broad and too far from many of the people making it. Start with your suburb and region, and with specific services, then widen once those bring enquiries.' },
    { q: 'What are region words in Sydney searches?', a: 'Names like Northern Beaches, North Shore, Eastern Suburbs, Inner West, the Shire, the Hills District and Western Sydney. People type them to say where they want help. They are narrower than "Sydney" and often easier to win.' },
    { q: 'Do I need a page for every Sydney suburb?', a: 'No. Write pages only for places you serve well and can say something true and particular about. A few real pages beat many copies that differ only in the suburb name.' },
    { q: 'How long does SEO take in Sydney?', a: 'Searches close to you and specific to your service can respond within months. Broad city-wide searches take far longer and may never be worth it. Judge progress by enquiries from the searches you chose, not by a single ranking.' },
    { q: 'Can I pay Google for a better local ranking?', a: 'No. Google\'s help page says there is no way to request or pay for a better local ranking. You can pay for ads, which are marked as ads. The map results are earned through relevance, distance and prominence.' },
    { q: 'Is Demo North Head Sailing School a real business?', a: 'No. We invented Demo North Head Sailing School for this guide and built the screens ourselves. Each screen carries a SAMPLE label, and its numbers are made up to show the method.' },
  ],

  video: {
    name: 'Catch the wind: a short story for Sydney business owners',
    description: 'In 42 seconds, told in AI-made pictures and music: a sailing instructor rigs an empty boat on a grey morning, Maya searches on her phone for something her young nephew will love, and by afternoon he is flying across the water with the sail full of wind. On-screen words: "Some days, the sails stay down. Then someone goes looking. And the wind turns your way. Be the one they find." Three sample screens of the work follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/seo-agency-sydney.mp4',
    poster: IMG + 'sas-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-14T17:00:00+05:30',
  },

  related: [
    { tag: 'Australia', url: '/au/', title: 'TechAuditPros for Australian businesses' },
    { tag: 'Guide', url: '/blog/seo-agency-brisbane/', title: 'SEO agency Brisbane: local office or remote team, and how to choose' },
    { tag: 'Guide', url: '/blog/local-seo-services-australia/', title: 'Local SEO services in Australia: the twelve jobs, and who should do each one' },
    { tag: 'Guide', url: '/blog/llm-seo-australia/', title: 'LLM SEO in Australia: teach AI the right facts about your business' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-australia/', title: 'AI SEO agency in Australia: ask for proof before you pay' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
  ],

  sources: [
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en' },
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177?hl=en' },
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Search Central: Google\'s Guide to Optimizing for Generative AI Features on Google Search', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Search Console Help: Generative AI performance report (Search)', url: 'https://support.google.com/webmasters/answer/16984139?hl=en' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film is made from AI-made pictures. Its music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo North Head Sailing School is made up, and its screens are samples we built. Quotations from Google were checked against the linked pages in December 2026. We are in Kochi, India and say so plainly; nothing here is a promise of a ranking.',
};
