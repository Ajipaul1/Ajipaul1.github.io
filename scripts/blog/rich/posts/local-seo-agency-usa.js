'use strict';
// Target: "local seo agency" (United States, 14.8K a month, difficulty 43, from the owner's keyword research).
// Page 4 of the approved US SEO / AEO / GEO set.
// Angle: how to pick a local SEO agency and then work with it: how map results are decided (Google's three factors,
// quoted), what the agency does week to week, seven local questions with good and weak answers, what changes with
// several locations, tactics to refuse with the rule behind each, contract terms, and the owner's part in the work.
// Ranking pages read first (11 Dec 2026): two large agency directories (listings, budgets, star ratings, no buying
// advice) and big agency service pages (case studies, awards, city pages, open prices). They lead on reviews, case
// studies and prices. None explains the three ranking factors in Google's own words, none covers the Business
// Profile rules for several locations, and none says which contract terms protect the owner.
// What this page adds: Google's local ranking wording and Business Profile guidelines quoted; the FTC reviews rule;
// a same-or-separate table for several locations; a fair-or-change table of contract terms; three sample screens for
// a made-up Sacramento barbershop with three shops (details check, a location page, a monthly report); a film.
// No prices of ours, no US office claim, no agency, directory or tool-vendor names. Different from page 3 (the eight
// hiring questions, proposals compared) and page 5 (what the monthly service includes).
const IMG = '/assets/images/blog/local-seo-agency-usa/';

module.exports = {
  url: '/blog/local-seo-agency-usa/',
  title: 'Local SEO Agency: How to Pick and Work With One | TechAuditPros',
  description: 'How to choose a local SEO agency in the US: how map results work, seven questions to ask, rules for several locations, tactics to refuse and contract terms.',
  h1: 'Local SEO agency: how to pick one and work with it well',
  lede: 'A local SEO agency is hired for one thing: to help people nearby find you, call you and walk in. That sounds simple, and good local work mostly is. This guide shows what such an agency really does, how to tell skill from sales talk, what changes when you have more than one location, and which contract terms protect you. We are a search team in Kochi, India, working with US businesses online, and we wrote it so you can judge any agency, including us.',
  datePublished: '2026-12-12',
  region: 'United States',
  hreflang: 'en-us',
  locale: 'en_US',
  cat: 'seo',
  catLabel: 'SEO & AI Search',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'How to pick a local SEO agency in the US, with a barber finishing a haircut while a neighbor waits by the shop window.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What does a local SEO agency do?', 'How does Google rank local businesses?', 'Do I need a profile for each location?', 'Which contract terms matter?'],
  llms: 'a guide to picking and working with a local SEO agency for United States business owners, by a team in Kochi, India with no US office: what a local SEO agency is and the three places local searches are answered (map results, ordinary results, AI answers); how Google chooses local results, in its own words (relevance, distance, prominence) and what an agency can and cannot change; the work an agency does week to week; seven questions that test local skill, with good and weak answers; what stays the same and what is kept separate when a business has several locations, with Google Business Profile guidelines quoted; tactics to refuse (extra words in the business name, addresses where the business is not, bought or rewarded reviews) with the Google and FTC rule behind each; contract terms that matter (profile ownership, phone numbers, scope per location, handover); the owner\'s part in the monthly work; whether the agency has to be nearby; three sample screens for a made-up Sacramento, California barbershop with three shops; and how TechAuditPros works with US businesses online.',

  leadPic: { src: IMG + 'lsa-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a barber in his sixties finishing a haircut for a smiling customer in the chair while a woman in a camel coat waits by the front window, with an autumn street outside.',
    caption: 'An AI-made picture of the idea behind this guide: be the shop your neighbors find and walk into. Scroll down for the sample screens.' },

  answerHtml: `
<p><span class="tag">Short answer</span>A local SEO agency helps a business show up when nearby people search: on the map, in the ordinary results and in AI answers. Pick one that can explain how local results work, keeps your Google Business Profile in your name, treats each location as its own place with its own page and details, and puts the monthly work in writing. Refuse anything that bends Google's rules or the FTC's rule on reviews, because the risk lands on your business, not on the agency.</p>`,

  sections: [
    {
      id: 'what-it-is', toc: 'What it is', h2: 'What is a local SEO agency?',
      html: `
<p>A local SEO agency is a company that helps a business be found by people in its own area. "Local" describes the customer, not the agency. The customer is someone a few miles away typing "barber near me" or asking an assistant where to get a haircut on Saturday.</p>
<p>Those searches are answered in three places, and a local agency works on all three.</p>
<ul class="rwx-checks">
<li><strong>The map results</strong><span>The box of businesses with a map, stars and opening hours. It is fed by your Google Business Profile.</span></li>
<li><strong>The ordinary results</strong><span>The list of websites under the map. This is where your own pages, one for each location, do their work.</span></li>
<li><strong>AI answers</strong><span>Google's AI Overviews and assistants such as ChatGPT now answer "who is good near me" in a sentence or two. They draw on the same profile, pages and reviews.</span></li>
</ul>
<p>The difference from general search work is the weight of real-world facts. A local business is judged on where it is, when it is open and what neighbors say about it. So a large part of the job is keeping true details correct in many places. That is less glamorous than it sounds and more useful. If you want to do part of it yourself first, our guide on <a href="/blog/how-to-do-local-seo/">how to do local SEO</a> walks through the steps.</p>`,
    },
    {
      id: 'how-local-works', toc: 'How local results work', h2: 'How does Google choose which local businesses to show?',
      html: `
<p>Before you judge an agency, it helps to know the rules it works under. Google states them in one sentence: <q>Local results are mainly based on relevance, distance, and popularity.</q> On the same help page the third factor is explained under the heading "Prominence".</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Factor</th><th scope="col">In Google's words</th><th scope="col">What an agency can do about it</th></tr></thead>
<tbody>
<tr><th scope="row">Relevance</th><td><q>Relevance is how well a Business Profile matches what someone is searching for.</q></td><td>A lot. Complete the profile, choose the right category, list real services and build a page for each one.</td></tr>
<tr><th scope="row">Distance</th><td><q>Distance refers to how far each business is from the customer who's searching.</q></td><td>Nothing. Your address is your address. A promise to rank one shop across a whole metro area is a promise to move the map.</td></tr>
<tr><th scope="row">Prominence</th><td><q>Prominence means how well-known a business is.</q></td><td>Slow, honest work: real reviews that get a reply, mentions on local sites, a website people use.</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The same page closes one door completely: <q>There's no way to request or pay for a better local ranking on Google.</q> Keep that sentence handy. It answers a surprising number of sales calls.</p>
<p>Two things follow. First, an agency earns its fee on relevance and prominence, the two factors that respond to work. Second, distance explains why a second or third location is the only real way to be found in a second or third neighborhood, and why each location needs its own care. More on that below.</p>`,
    },
    {
      id: 'what-they-do', toc: 'What the agency does', h2: 'What does a local SEO agency do week to week?',
      html: `
<p>Ask for an ordinary month in plain words. You should hear most of this list.</p>
<ul class="rwx-checks">
<li><strong>Looks after the Business Profile</strong><span>Category, services, hours, holiday hours, photos and questions, for each location. Edits suggested by the public are checked before they stick.</span></li>
<li><strong>Builds and keeps a page for each location</strong><span>Address, phone, hours, the people who work there, parking and the services of that shop, in text a search engine and an assistant can read.</span></li>
<li><strong>Keeps your details the same everywhere</strong><span>Name, address and phone on the website, the profile, the map apps and the main directories. One old phone number can send callers to a line nobody answers.</span></li>
<li><strong>Helps you earn and answer reviews</strong><span>A simple, honest way to ask every customer, and a reply to each review, good or bad, in your voice.</span></li>
<li><strong>Writes for local questions</strong><span>Pages that answer what people near you ask: walk-ins or bookings, how long a service takes, where to park.</span></li>
<li><strong>Counts what matters</strong><span>Calls, direction requests, bookings and visits, taken from your own accounts and shown for each location.</span></li>
</ul>
<p>What is not on the list: tricks. Local work that lasts is mostly housekeeping, done every month without fail. Our guide to <a href="/blog/local-seo-services-usa/">local SEO services</a> lays that housekeeping out month by month. The AI side of the same work, being named when someone asks an assistant, is covered in our <a href="/blog/ai-search-optimization-usa/">guide to AI search optimization</a>.</p>`,
    },
    {
      id: 'signs-of-skill', toc: 'Seven questions', h2: 'How do you tell whether an agency really knows local work?',
      html: `
<p>For hiring in general, Google publishes eight questions, and we go through them one by one in our guide to <a href="/blog/ai-seo-agency-usa/">choosing an AI SEO agency</a>. One of them is local by nature: <q>What's your experience in my country/city?</q> The seven below go further into the local part. Send them by email, so you can lay the replies side by side.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Ask this</th><th scope="col">A good answer</th><th scope="col">A weak answer</th></tr></thead>
<tbody>
<tr><th scope="row">How will you choose my profile category and services?</th><td>They look at what you really do and what customers ask for, and explain the choice.</td><td>"We add all the keywords."</td></tr>
<tr><th scope="row">What goes on each location page?</th><td>Facts about that place: address, hours, staff, parking, photos, its own reviews.</td><td>One page copied, with the city name swapped.</td></tr>
<tr><th scope="row">How do you get more reviews?</th><td>You ask every customer the same way, with no reward, and every review gets a reply.</td><td>A package of reviews, or a gift for five stars.</td></tr>
<tr><th scope="row">How do you check my details across the web?</th><td>A list of the places checked, how often, and who fixes what.</td><td>"Our software handles it."</td></tr>
<tr><th scope="row">What will I see each month for each location?</th><td>Calls, direction requests, reviews and the changes made, from your own accounts.</td><td>One chart for the whole company.</td></tr>
<tr><th scope="row">Who owns the Business Profile?</th><td>You do. They ask to be added as a manager.</td><td>They create it under their own account.</td></tr>
<tr><th scope="row">What will you refuse to do?</th><td>Stuffed names, fake addresses, bought reviews. They can say why.</td><td>"Whatever works."</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The seventh question is the quickest test. An agency that knows local work knows the rules by heart, because breaking them is how profiles get suspended.</p>`,
    },
    {
      id: 'several-locations', toc: 'Several locations', h2: 'What changes when you have several locations?',
      html: `
<p>With one shop, local SEO is one set of details. With three, it is three sets that must agree on the brand and differ on almost everything else. This is where an agency is most useful, and where shortcuts do the most harm.</p>
<p>Google's guidelines start from a simple idea: <q>To help customers find your business online, accurately represent your business name.</q> For a group of shops that means the same name, spelled the same way, on every profile, with no neighborhood or slogan added. The address shows which shop it is. The name does not have to.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Keep the same everywhere</th><th scope="col">Keep separate for each location</th></tr></thead>
<tbody>
<tr><td>The business name, spelled one way</td><td>The address and the map pin</td></tr>
<tr><td>The brand, the logo and the tone of voice</td><td>A phone number that rings in that shop</td></tr>
<tr><td>The main category</td><td>Hours, including holiday hours</td></tr>
<tr><td>The website domain</td><td>A page on the website for that shop</td></tr>
<tr><td>The way you ask for reviews</td><td>Photos, staff and reviews of that shop</td></tr>
</tbody>
</table>
</div>
<p>Three rules of thumb keep a group of locations in order.</p>
<ol class="rwx-steps">
<li><strong>One real place, one profile</strong>Google's wording: <q>If your business either has a physical location that customers can visit, or travels to customers where they are, you can create a Business Profile on Google.</q> A rented mailbox in a town where you have no staff is not a location.</li>
<li><strong>One page for each profile</strong>Each profile should link to its own page on your site, not to the homepage. That page is what makes the shop relevant to its own neighborhood.</li>
<li><strong>One person in charge of each shop's facts</strong>Someone at each location tells the agency when hours, staff or services change. Without that person, the agency is guessing.</li>
</ol>
<p>If you travel to customers instead of receiving them, the rule is different: <q>Service-area businesses, or businesses that serve customers at their locations, should have one profile for the central office or location with a designated service area.</q> That means one profile with an honest service area, not a profile for every town you drive through.</p>`,
    },
    {
      id: 'tactics-to-refuse', toc: 'Tactics to refuse', h2: 'Which local tactics should you refuse, even when they are sold as standard?',
      html: `
<p>Some shortcuts still work for a few weeks. Then a profile is suspended, usually in a busy season. Each of these has a published rule behind it, so you can simply point to the rule.</p>
<ul class="rwx-checks">
<li><strong>Extra words in the business name</strong><span>Adding "best", a service or a city to the name on the profile. Google: <q>Including unnecessary information in your business name isn't permitted, and could result in the suspension of your Business Profile.</q></span></li>
<li><strong>Addresses where you are not</strong><span>Virtual offices and mailboxes used to appear in more towns. Google asks you to <q>Use a precise, accurate address and/or service area to describe your business location.</q></span></li>
<li><strong>Bought or invented reviews</strong><span>The FTC's rule on reviews <q>went into effect on October 21, 2024</q>. Its guidance says <q>The business could be liable if it wrote or created fake or false reviews</q>, and also <q>if it purchased consumer reviews that it knew or should have known were false</q>.</span></li>
<li><strong>Rewards for good reviews</strong><span>A discount or a gift in return for stars. The FTC's guidance on endorsements notes: <q>Even an incentive with no financial value might affect the weight or credibility of an endorsement</q>. Ask every customer. Reward none.</span></li>
<li><strong>Reviews from staff and family</strong><span>The FTC rule has a section named <q>Insider Consumer Reviews and Consumer Testimonials</q>. A review by an employee or a relative, written as if by a stranger, belongs under that heading and not on your profile.</span></li>
<li><strong>Asking only the happy customers</strong><span>Steering unhappy customers away from the review link paints a false picture. The same FTC rule has a section on review suppression.</span></li>
</ul>
<p>One line to remember: the profile, the reviews and the legal risk are all in your business's name. The agency can walk away. A suspension stays with you.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: one barbershop, three locations around Sacramento',
      html: `
<p>Here is the method on three screens. Demo Oak Street Barbers is a made-up barbershop with shops in Midtown Sacramento, Roseville and Elk Grove, California. It does not exist. We invented it and marked every screen SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}lsa-desk.webp" alt="Sample details check for a made-up Sacramento barbershop on a desktop: eight details down the side and three shops across the top, each marked as matching, needing a fix or missing, with a total for each shop." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}lsa-tab.webp" alt="Sample location page for the made-up Roseville shop on a tablet, with six numbered parts: its own address, its own phone number, hours, the barbers who work there, parking and photos of that shop." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}lsa-phone.webp" alt="Sample monthly report for one shop on a phone: calls, direction requests and new reviews for the month, and the work done week by week." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: the same eight details checked for all three shops. Middle: a location page that belongs to one shop only. Right: the monthly report for that shop, with work and counts but no promised position.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}lsa-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/local-seo-agency-usa.mp4" type="video/mp4" />
  </video>
  <figcaption>This 29-second film opens on AI-made scenes: a neighbor on the sidewalk looks up from her phone, a barber welcomes a couple at his door, and a haircut is under way inside, while a voice says, "Your neighbors are already looking. Be the place the path leads to." Then come the three sample screens. Turn the sound on to hear it.</figcaption>
</figure>
<p>What to notice: the name is identical on all three shops, and almost everything else is different. The mistakes on the first screen are ordinary ones, an old phone number and holiday hours nobody updated. They are exactly what a monthly check is for.</p>`,
    },
    {
      id: 'contract', toc: 'Contract terms', h2: 'Which contract terms matter most with a local SEO agency?',
      html: `
<p>Local work touches things that are hard to get back: your profile, your reviews, your phone numbers. Read the contract for these seven points. This is general information and not legal advice. For a large contract, have a lawyer in your state read it.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Term</th><th scope="col">Fair</th><th scope="col">Ask to change</th></tr></thead>
<tbody>
<tr><th scope="row">Length and notice</th><td>A short first term, then month to month, with a clear notice period.</td><td>A long lock-in that renews by itself.</td></tr>
<tr><th scope="row">Business Profile</th><td>You are the primary owner. The agency is added as a manager and can be removed by you.</td><td>The agency creates or owns the profile.</td></tr>
<tr><th scope="row">Phone numbers</th><td>Your real number stays on the profile and the website.</td><td>A tracking number the agency owns replaces yours everywhere, and leaves with the agency.</td></tr>
<tr><th scope="row">Website and pages</th><td>Everything written for you is yours once it is paid for.</td><td>Location pages sit on the agency's system and vanish when you leave.</td></tr>
<tr><th scope="row">Scope for each location</th><td>The work is listed shop by shop.</td><td>One vague line for "all locations".</td></tr>
<tr><th scope="row">Reviews</th><td>You approve the replies, or the tone is agreed in writing. Nothing is ever posted in a customer's name.</td><td>The agency "manages reputation", with no detail.</td></tr>
<tr><th scope="row">Handover</th><td>A list of what you receive at the end: access, reports and the change log.</td><td>Silence on what happens when you part.</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>On price, local agencies in the US usually charge a monthly amount, and many price by location. Neither is wrong. Ask what the second and third locations add in work, not only in cost, and make sure the list of work is attached to the agreement.</p>`,
    },
    {
      id: 'working-together', toc: 'Working together', h2: 'How do you work with the agency once you have signed?',
      html: `
<p>An agency cannot know that your Roseville shop now closes at six on Sundays. Local work is a partnership, and your part is small but regular.</p>
<ol class="rwx-steps">
<li><strong>Name one contact on each side</strong>One person at your business who knows what is changing, and one at the agency who answers.</li>
<li><strong>Send changes the day they happen</strong>New hours, a new barber, a new service, a closed day. The profile and the page should change the same week.</li>
<li><strong>Send real photos every month</strong>The shop, the team, the work. A phone camera is enough. Stock pictures tell a neighbor nothing.</li>
<li><strong>Hold one short call a month</strong>Twenty minutes: what was done, what the numbers show for each location, what comes next.</li>
<li><strong>Read the change log</strong>Every edit to your profile and your site, with the date and the reason. If there is no log, ask for one.</li>
</ol>
<p>Give it time, too. Google's starter guide says of changes in general: <q>Some changes might take effect in a few hours, others could take several months.</q> A corrected phone number shows almost at once. Prominence builds over seasons, one answered review at a time.</p>`,
    },
    {
      id: 'near-or-far', toc: 'Near you or not?', h2: 'Does a local SEO agency have to be near you?',
      html: `
<p>No. The word "local" is about where your customers are. What the agency needs is a way to learn your area and a habit of checking facts with you.</p>
<p>Be clear about what distance changes. An agency down the road can visit, take photos and meet your team. A remote team cannot, so you send the photos and the facts. In return, a remote team's working day can cover the hours when you are closed. Neither is better by nature. The test is the same in both cases: after a week, can they describe your area back to you, with its neighborhoods, its other shops and the words people there use?</p>
<p>What matters more than the agency's address is honesty about it. An agency that is vague about where it works will be vague about other things as well.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with US businesses',
      html: `
<p>You should hold us to this guide too. Our whole team is in Kochi, Kerala, India, where TechAuditPros works as a software development company, web design company and digital marketing agency. We have no US office, and we say so before anything else. For a business in Sacramento, Kochi is 13.5 hours ahead in winter and 12.5 in summer, so a question sent at the end of your day is answered by your next morning.</p>
<p>On the points above: your Business Profile stays in your name and we work as a manager you can remove. Each location gets its own page, its own checks and its own lines in the monthly report. We do not add words to business names, create profiles for places where you are not, or write reviews. Every change is written in a log you can read, with the reason beside it. Because we also build websites, the people who plan a location page are the people who build it.</p>
<p>The first step is small. Send us your web address and your locations, and we reply with what we would check first for each one and what the first month of work would be, in writing.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Your neighbors are already looking. Let us help them find you.', text: 'Send us your web address and your locations. You will hear back by email or WhatsApp with what we would look at first.' },

  faq: [
    { q: 'What is a local SEO agency?', a: 'A local SEO agency is a company that helps a business be found by people in its own area. It works on the map results, the ordinary search results and AI answers, mainly by keeping the Google Business Profile, the location pages and the business details correct and complete.' },
    { q: 'What does a local SEO agency do each month?', a: 'It looks after the Business Profile for each location, keeps a page for each location on the website, checks that name, address and phone match everywhere, helps you ask for and answer reviews, writes pages for local questions, and reports calls, direction requests and reviews from your own accounts.' },
    { q: 'How does Google rank local businesses?', a: 'Google says local results are mainly based on relevance, distance and prominence. Relevance is how well a Business Profile matches the search, distance is how far the business is from the person searching, and prominence is how well known the business is. Google also says there is no way to request or pay for a better local ranking.' },
    { q: 'How do I choose a local SEO agency?', a: 'Ask how it will choose your profile category, what goes on each location page, how it gets reviews, how it checks your details, what you will see each month, who owns the profile and what it will refuse to do. Pick the agency whose written answers are specific and whose plan lists the work location by location.' },
    { q: 'Do I need a separate Business Profile for each location?', a: 'Yes, for each real location that customers can visit, with its own address, phone number and hours and the same business name. A business that travels to its customers should have one profile for its central office or location with a designated service area, according to Google\'s guidelines.' },
    { q: 'Who should own the Google Business Profile?', a: 'You should. Stay the primary owner and add the agency as a manager, so you can remove it at any time. If an agency creates the profile under its own account, changing partners later becomes difficult.' },
    { q: 'Does a local SEO agency need to be in my city?', a: 'No. Local describes where your customers are. A remote team needs you to send photos and changes, and it must be honest about where it works. We are in Kochi, India, and say so plainly.' },
    { q: 'Is Demo Oak Street Barbers a real business?', a: 'No. We invented Demo Oak Street Barbers and its three shops for this guide and built the screens ourselves. Each screen carries a SAMPLE label, and the numbers are made up to show the method.' },
  ],

  video: {
    name: 'Your neighbors are already looking: picking a local SEO agency in the US',
    description: 'In 29 seconds: AI-made scenes of a neighbor looking up from her phone on the sidewalk, a barber welcoming a couple at his door and a haircut under way inside, with the spoken line "Your neighbors are already looking. Be the place the path leads to." Then three sample screens for a made-up Sacramento barbershop with three shops: a details check for every shop, a location page for one shop and that shop\'s monthly report.',
    src: '/assets/videos/blog/local-seo-agency-usa.mp4',
    poster: IMG + 'lsa-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-12T10:00:00+05:30',
  },

  related: [
    { tag: 'United States', url: '/us/', title: 'TechAuditPros for US businesses' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-usa/', title: 'AI SEO agency: how to choose one that shows you the work' },
    { tag: 'Guide', url: '/blog/how-to-do-local-seo/', title: 'How to do local SEO' },
    { tag: 'Service', url: '/us/seo-services/', title: 'SEO, AEO and GEO services for US businesses' },
    { tag: 'Guide', url: '/blog/local-seo-services-usa/', title: 'Local SEO services: what you should get, month by month' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
  ],

  sources: [
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en' },
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177?hl=en' },
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Search Central: Search Engine Optimization (SEO) Starter Guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
    { label: 'FTC: Consumer Reviews and Testimonials Rule: Questions and Answers', url: 'https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers' },
    { label: 'FTC\'s Endorsement Guides: What People Are Asking', url: 'https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on AI-made scenes. Demo Oak Street Barbers and its three shops are made up; the sample screens were built by us for this guide on 12 December 2026, and no real business or agency is shown. Google and FTC wording is quoted from the official pages linked above, read on 11 December 2026. This guide is general information, not legal advice.',
};
