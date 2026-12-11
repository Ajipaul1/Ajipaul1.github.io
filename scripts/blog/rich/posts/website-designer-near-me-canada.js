'use strict';
// Target: "website designer near me" (Canada, 1.0K a month, difficulty 23, from the owner's keyword research).
// Page 4 of the approved Canada set. Angle: what a Canadian owner really wants from a "near me" search, local versus
// remote told honestly, Quebec French on business websites, and making the owner's own business show up nearby.
// Ranking pages read first (11 Dec 2026): paid directories of Canadian web designers (thousands of listings with filters,
// hourly rate bands, review counts and paid placements, with about 150 to 200 words of guide text), lead-matching sites
// that collect a brief and pass it on, and one Toronto agency's "web designers near me" page (about 1,400 words: city
// links, a four-step process, plan cards and six FAQs) plus its blog post (about 650 words arguing for face-to-face
// meetings). They do well at city lists, filters, review counts and quick calls to action. None explains what being
// nearby actually changes, how a remote team should work day to day, the Quebec French rules for websites, or how the
// owner's own business can show up in local searches; none shows sample work on the page, and most cite no sources.
// What this page adds: the five things a "near me" searcher really wants, an honest look at what a nearby designer gives
// and what it does not, a "local designer vs remote team: what changes" table with how to close each gap, a first video
// call checklist, a shared photo list, a weekly update format and exact shared hours between Kochi and Canadian time
// zones, the privacy regulator on data handled abroad (OPC), a sample bilingual website for a made-up Montréal café on
// desktop, tablet and phone, a film, Quebec French website rules (Government of Québec scope and duties; Charter section 52 as
// published by the Québec government), bilingual launch steps (Google Search Central: separate URLs, no automatic
// redirects, hreflang) and how a business shows up nearby (location pages, same name, address and phone, map, hours,
// LocalBusiness structured data). The OQLF website was down for planned maintenance on 11 Dec 2026 and LégisQuébec
// refused automated reading, so the Charter wording is quoted from the official 2022 act on publicationsduquebec.gouv.qc.ca.
// No prices of ours, no Canadian office claim, no competitor names. Different from the US "near me" post (map results,
// seven questions, 12 checks, US law, four kinds of company, cost drivers).
const IMG = '/assets/images/blog/website-designer-near-me-canada/';

module.exports = {
  url: '/blog/website-designer-near-me-canada/',
  title: 'Website Designer Near Me: A Canadian Owner\'s Guide | TechAuditPros',
  description: 'Searching "website designer near me" in Canada? What local really adds, how a remote team matches it, Quebec French website rules and a sample bilingual site.',
  h1: 'Website designer near me: what Canadian owners really need, nearby or not',
  lede: 'Most people who type "website designer near me" are not measuring kilometres. They want someone who answers, understands their customers and will still be around next year. This guide is for Canadian owners: what being nearby really adds, how a remote team can give you the same things, what Quebec expects of a bilingual website, and how to make your own business the answer when your customers search "near me".',
  datePublished: '2026-12-11',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Website designer near me in Canada, with a laughing café owner on a video call with her designer in a Montréal café in autumn' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Do I need a designer near me?', 'Does my site need French in Quebec?', 'How do time zones work?', 'How do I show up in "near me" searches?'],
  llms: 'what a Canadian business owner really wants when searching "website designer near me", and an honest look at local versus remote: what a nearby designer helps with (a coffee meeting, photos of the premises, knowing the street) and what it does not, a table of what changes between a local designer and a remote team and how to close each gap, a checklist for a first video call, how a remote team should work (a shared photo list, a weekly written update, shared hours between Kochi and Canadian time zones, the Office of the Privacy Commissioner of Canada on processing personal data across borders), a sample bilingual website for a made-up Montréal café on desktop, tablet and phone, Quebec French website rules (Government of Québec business obligations; Charter of the French language section 52, French receipts and invoices), steps for a bilingual launch (Google Search Central on separate URLs per language, no automatic redirects and hreflang), how a business shows up in local "near me" searches (location pages, the same name, address and phone everywhere, a map, opening hours, LocalBusiness structured data), and how TechAuditPros works with Canadian businesses online from Kochi, India.',

  leadPic: { src: IMG + 'wdn-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'Illustration of a laughing café owner in a rust sweater and apron at a window table in a Montréal café, on a laptop video call, with a latte beside her and red maple trees along the street outside',
    caption: 'An AI-made illustration: her designer is on the screen, not across the street, and the call still feels like coffee with a neighbour. A sample bilingual website we built follows below.' },

  answerHtml: `
<p><span class="tag">Short answer</span>When you search "website designer near me", you are usually looking for trust more than distance: someone who answers, understands your customers and stays after launch. Being nearby makes a coffee meeting, photos of your premises and knowing your street easier; a remote team can match each with a phone walk-through, a shared photo list and a weekly update in shared hours. If you serve Quebec, plan French from day one: the French version must be available on terms at least as favourable as any other language. Then help customers find you, with a page per location, the same name, address and phone everywhere, a map and your hours.</p>`,

  sections: [
    {
      id: 'what-you-want', toc: 'What the search means', h2: 'What do you really want when you search "website designer near me"?',
      html: `
<p>Few owners type "near me" because they plan to drive to a studio every week. Ask a café owner in Montréal, a contractor in Moncton or a clinic manager in Saskatoon, and the same five wishes come up. Distance is standing in for them.</p>
<ul class="rwx-checks">
<li><strong>Someone who picks up</strong><span>A designer who answers during your working day, by name, not by ticket number.</span></li>
<li><strong>Someone who gets your customers</strong><span>Who sees that your regulars come before work, that half of them order in French, and that the patio matters more in June than in January.</span></li>
<li><strong>Someone you can check</strong><span>A real business with live work you can click through.</span></li>
<li><strong>Someone who stays</strong><span>Who will change the menu page a year from now, not only build it this month.</span></li>
<li><strong>Customers who find you</strong><span>Often the real question is how to appear when your own customers search "near me". That is a separate job, covered in <a href="#show-up">the section on showing up nearby</a>.</span></li>
</ul>
<p>Write these five down before you look at a single portfolio. None of them is measured in kilometres.</p>`,
    },
    {
      id: 'nearby-honest', toc: 'What nearby really gives', h2: 'What does a nearby designer really give you?',
      html: `
<p>Being close does help, and it is fair to say so. Three things are genuinely easier when your designer is a short drive or metro ride away.</p>
<h3>1. The coffee meeting</h3>
<p>Sitting at the same table builds trust quickly. You can point, sketch on a napkin and read each other's faces. For an owner who dislikes screens, that meeting can decide the project.</p>
<h3>2. Photos of your place</h3>
<p>A local designer can come by at seven in the morning, when the light is soft and the counter is full of pastries. Good photos of your door, counter and team do more for a small business site than almost any design choice.</p>
<h3>3. Knowing your street</h3>
<p>A neighbour knows where people park, which corner everyone uses as a landmark and what locals call your part of town. That knowledge ends up in the directions and the location page.</p>
<p>Now the other side. Being close does not prove skill: the studio down the road may never have built a bilingual site or an order form. It does not guarantee replies, either. And it does not change where the work happens: even with a local designer, most of a project runs on screens, through preview links, comments and email. The in-person part is usually two or three meetings.</p>`,
    },
    {
      id: 'what-changes', toc: 'Local vs remote: what changes', h2: 'Local designer vs remote team: what changes',
      html: `
<p>Here are the two side by side, task by task, with a last column on how a remote team closes each gap.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Task</th><th scope="col">With a local designer</th><th scope="col">With a remote team</th><th scope="col">How the gap is closed</th></tr></thead>
<tbody>
<tr><th scope="row">First meeting</th><td>Coffee at your place or theirs</td><td>A video call with screens shared</td><td>Cameras on, and a walk through your premises on your phone</td></tr>
<tr><th scope="row">Photos of your premises</th><td>They drop by and shoot</td><td>You, or a local photographer, take them</td><td>A shared shot list: which photos, from where, at what time of day</td></tr>
<tr><th scope="row">Knowing your street</th><td>Often already there</td><td>Learned from you</td><td>A short "our area" note: landmarks, parking, transit, local names</td></tr>
<tr><th scope="row">Day-to-day questions</th><td>Same working hours</td><td>Some shared hours each day</td><td>A fixed overlap window, with questions collected in writing</td></tr>
<tr><th scope="row">Approvals</th><td>Often face to face</td><td>On a private preview link</td><td>Comments pinned to the exact spot on the page, each with a reply date</td></tr>
<tr><th scope="row">French for Quebec customers</th><td>Depends on the studio</td><td>Depends on the team</td><td>A live bilingual site they built, and a named person who checks the French</td></tr>
<tr><th scope="row">Fixes after launch</th><td>Can visit your office</td><td>Fixed over screen share</td><td>A written reply time and one named contact</td></tr>
<tr><th scope="row">Work while you sleep</th><td>Rare</td><td>Common across time zones</td><td>Feedback sent at the end of your day, changes ready the next morning</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Once each gap is closed, most rows end in a draw. Two stay with the local designer: the coffee and the drop-in photo shoot. If those matter to you most, a nearby studio is the right call.</p>`,
    },
    {
      id: 'first-call', toc: 'First video call checklist', h2: 'A checklist for your first video call with a designer',
      html: `
<p>Near or far, have these ready and a 45-minute first call will cover more than many owners manage in three meetings.</p>
<ol class="rwx-checks">
<li><strong>A phone walk-through of your place</strong><span>Two minutes on your camera: the front from the street, the door, the counter, the room.</span></li>
<li><strong>Your three main jobs for the site</strong><span>For a café: today's menu, opening hours and catering orders.</span></li>
<li><strong>Who your customers are</strong><span>When they come in, how they find you and which language they use at the counter.</span></li>
<li><strong>Three sites you like, one you do not</strong><span>Say why in plain words. "The hours are easy to find" beats "modern".</span></li>
<li><strong>What you already own</strong><span>Domain, hosting, email, map listings, logo files and photos, and who holds each login.</span></li>
<li><strong>Live work, shown on a phone</strong><span>Ask the designer to share their screen and open a site they built in a phone view, with a French page if you need one.</span></li>
<li><strong>The working rhythm and the data</strong><span>Shared hours, the weekly update day, and which accounts will hold form entries.</span></li>
<li><strong>What arrives in writing</strong><span>A summary of the call, then a scope and price before any work starts.</span></li>
</ol>`,
    },
    {
      id: 'remote-rhythm', toc: 'Remote, done well', h2: 'How do you get the "nearby" benefits from a remote team?',
      html: `
<p>A remote project works when three habits replace the drop-in visit: a shared photo list, a clear weekly update and hours you both keep.</p>
<h3>A shared photo list</h3>
<p>Instead of a designer arriving with a camera, you get a short list in a shared document, with an example picture beside each line. For a café or shop:</p>
<ul>
<li>The front from across the street, in morning light, once wide and once tall.</li>
<li>The sign and door, close up, so first-time visitors recognize them.</li>
<li>The room from the doorway, as a new customer sees it.</li>
<li>Your three best sellers on a plain table, shot from above.</li>
<li>The team at work, with each person's permission.</li>
<li>The nearest landmark: the corner, the park or the metro exit.</li>
</ul>
<p>A recent phone is good enough for all of it.</p>
<h3>A clear weekly update</h3>
<p>Ask for one written update on the same day each week, in four lines: what was done, what comes next, what the team needs from you, and the preview link. You should never have to ask "where are we?"</p>
<h3>Hours you both keep</h3>
<p>Our team works from Kochi, India. In standard time our clocks run 12.5 hours ahead of Calgary, 11.5 ahead of Winnipeg, 10.5 ahead of Toronto and Montréal and 9.5 ahead of Halifax; take off an hour during daylight saving time. Vancouver stopped changing its clocks in 2026, so we stay 12.5 hours ahead of it in every season. In winter, 8 a.m. in Montréal is 6:30 p.m. in Kochi, and a 7 p.m. call from Vancouver reaches Kochi at 7:30 the next morning. Between calls the work runs as a relay: you send comments in your evening and wake up to the changes.</p>
<h3>Customer data handled abroad</h3>
<p>Can a team outside Canada see your form entries? The Office of the Privacy Commissioner of Canada states: <q>PIPEDA does not prohibit organizations in Canada from transferring personal information to an organization in another jurisdiction for processing.</q> Your business stays responsible for it, and the same guidance adds: <q>Organizations need to make it plain to individuals that their information may be processed in a foreign country</q>. So keep form entries in accounts your business owns, give each person only the access they need, and say in your privacy notice where data may be handled.</p>
<p class="rwx-hint">This is general information from the regulator's guidance, not legal advice. Ask a privacy lawyer about your own situation.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a bilingual website for a Montréal café',
      html: `
<p>To show these ideas on real screens, we built a small website for Café Démo, a made-up neighbourhood café in Montréal. Every screen is marked as a sample; the address is invented and the phone number is a 555 number.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wdn-desk.webp" alt="Sample home page for a made-up Montréal café on a desktop, in French with an FR and EN language switch: a headline greeting the neighbour, buttons for today's menu and directions, an open-now badge, today's menu for Friday 11 December, opening hours with today highlighted, and a small drawn map with call and directions buttons" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wdn-tab.webp" alt="Sample French menu page on a tablet: a legend of eight allergens with letter badges, a note asking customers to mention allergies before ordering, breakfast, lunch and pastry sections with allergen badges beside each dish, and a link to read the menu in English" width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wdn-phone.webp" alt="Sample Find us page on a phone: an open-now badge, a drawn street map with a walking route to a pin, the made-up address, opening hours with Friday highlighted, notes about an entrance without steps, a bike rack, a summer patio and Wi-Fi, and a call button with a 555 number" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>French first, English one tap away. Each page exists in both languages at its own address, and the hours, address and phone match on every screen.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wdn-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/website-designer-near-me-canada.mp4" type="video/mp4" />
  </video>
  <figcaption>A 29-second film that begins with an AI-made autumn scene: maple leaves lift from a cobbled street and fly like a flock of small birds to the open door of a corner café, where the owner laughs as they swirl around her. The words on screen read &ldquo;Someone nearby is looking for you.&rdquo; and &ldquo;Be the place they find.&rdquo; Then the three sample screens play, ending on our tagline.</figcaption>
</figure>
<p>Three details carry the lessons of this guide. The language switch leads to the same page in the other language, not to the home page. The menu calls breakfast "déjeuner" and lunch "dîner", as Quebec customers say it. And the address, phone and hours are typed as text, identical on every screen, so people and search engines can read them.</p>`,
    },
    {
      id: 'quebec-french', toc: 'French for Quebec', h2: 'What does Quebec expect from a bilingual website?',
      html: `
<p>If your business operates in Quebec, French on your website is not a courtesy; it is part of the law. The Government of Québec's summary of business duties starts plainly: <q lang="fr">La Charte de la langue française s’applique à tous les commerces et à toutes les entreprises qui exercent leurs activités au Québec.</q> (The Charter of the French language applies to every business operating in Quebec.) Its list of duties puts websites beside catalogues and advertising as things to offer in French, and adds <q lang="fr">les contrats, factures, reçus et autres documents prévus pour les consommatrices et consommateurs</q> (contracts, invoices, receipts and other documents meant for consumers). So think about order confirmations and receipts, not only pages.</p>
<p>The line that matters most for a bilingual site is in section 52 of the Charter, which covers catalogues, brochures, order forms and similar documents "regardless of the medium used". Since the 2022 reform, as published by the Québec government, it ends: <q>No person may make such a document available to the public in a language other than French if the French version is not available on terms that are at least as favourable.</q> The Office québécois de la langue française (OQLF) applies these rules.</p>
<p>For a website, that means a few habits:</p>
<ul class="rwx-checks">
<li><strong>English can stay</strong><span>Nothing here asks you to remove English; French must be complete and just as easy to reach.</span></li>
<li><strong>The whole site, not only the home page</strong><span>Menus, forms, confirmation emails and order screens all count.</span></li>
<li><strong>Same day, same content</strong><span>When the English menu or an offer changes, the French changes too.</span></li>
<li><strong>An easy choice of language</strong><span>A visible switch on every page. Opening in French for Quebec visitors shows that French comes first, not last.</span></li>
</ul>
<p>French pages also serve French-speaking customers outside Quebec, from New Brunswick to eastern Ontario and Manitoba.</p>
<p class="rwx-hint">This is a plain summary of official texts, not legal advice. The OQLF or a Quebec lawyer can tell you how the rules apply to your business.</p>`,
    },
    {
      id: 'bilingual-launch', toc: 'Bilingual launch steps', h2: 'Steps for a bilingual launch in French and English',
      html: `
<p>Google's advice and Quebec's rules point the same way: two complete versions, each at its own address. Google Search Central recommends <q>using different URLs for each language version of a page rather than using cookies or browser settings to adjust the content language on the page</q>, and adds: <q>Avoid automatically redirecting users from one language version of a site to a different language version of a site.</q> This is the order we follow.</p>
<ol class="rwx-steps">
<li><strong>Plan both languages in the sitemap</strong>Every page gets a French and an English address, such as /fr/menu/ and /en/menu/, before design starts.</li>
<li><strong>Write in your customers' French</strong>Quebec French differs from the French of France: breakfast is "déjeuner", lunch is "dîner". Have someone who lives in Quebec read every page; do not trust machine translation alone.</li>
<li><strong>Design for the longer text</strong>French often runs longer than English, so test buttons and menus with the French words first.</li>
<li><strong>Translate everything a customer touches</strong>Forms, error messages, confirmation emails, receipts, the privacy notice, PDF menus, picture descriptions and words inside images.</li>
<li><strong>Link each page to its twin</strong>The switch on /fr/menu/ goes to /en/menu/. Keep <q>a single language for content and navigation on each page</q>, as Google puts it.</li>
<li><strong>Tell search engines about each pair</strong>Add hreflang tags for fr-CA and en-CA. Google's rule: <q>Each language version must list itself as well as all other language versions.</q></li>
<li><strong>Test in French, end to end</strong>Send a real enquiry in French and check that é, è, ç and œ survive in the email and the receipt.</li>
<li><strong>Launch both at once, and keep them in step</strong>One named person makes sure every later change lands in both languages the same day.</li>
</ol>`,
    },
    {
      id: 'show-up', toc: 'Showing up nearby', h2: 'How does your own business show up when customers search nearby?',
      html: `
<p>Where your designer works has no bearing on whether your café appears when someone nearby searches for coffee. Your own site and listings do. French-speaking customers often search in French, with words like "près de moi", so do this work in both languages.</p>
<ol class="rwx-checks">
<li><strong>A page for each location</strong><span>In French and English, with the full address, phone, hours, a map, transit and parking directions, and a photo of the front door.</span></li>
<li><strong>The same name, address and phone everywhere</strong><span>Write them one way and copy it exactly to your site, map listings, directories and social pages. Small differences make people and search engines wonder whether two listings are one place.</span></li>
<li><strong>A map, plus the address as text</strong><span>The map helps people find the door; the typed address is what search engines read.</span></li>
<li><strong>Opening hours that are always right</strong><span>Update them before holidays such as the Fête nationale on June 24 and Canada Day on July 1.</span></li>
<li><strong>A number you can tap</strong><span>On a phone, "Call" should dial at once, as in the sample above.</span></li>
<li><strong>Structured data for your business</strong><span>Google Search Central says that with it <q>you can tell Google about business hours, different departments within a business</q>, and advises: <q>Use the most specific LocalBusiness sub-type possible</q>, such as Restaurant for a café.</span></li>
<li><strong>Your profile on map apps</strong><span>Claim it, add the same details and your best photos, and keep its hours in step with the site.</span></li>
<li><strong>Reviews, answered in their language</strong><span>Ask happy customers for a review, and reply in the language they wrote in.</span></li>
</ol>
<p>Ask any designer, near or far, how they will build in each point.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Canadian businesses',
      html: `
<p>We are TechAuditPros, a software development company, web design company and digital marketing agency working from Kochi, Kerala, India. We have no Canadian office; Canadian businesses work with us online, by video call, chat and email. The habits in this guide are how we run a project: a phone walk-through on the first call, a shared photo list, a written update on the same day each week, and a fixed window of shared hours, usually your morning and our evening.</p>
<p>For businesses that serve Quebec, we plan French and English pages from the first sitemap, each at its own address, and ask you or a French reader you trust to approve the French before launch. We build location pages, structured data and consistent business details into the site, and can carry on with search work after launch. Your business owns the domain, the accounts and the content. You can read more on our <a href="/ca/website-development/">website development page for Canada</a>, our <a href="/ca/seo-services/">local SEO services for Canadian businesses</a> and our <a href="/website-design/">website design service</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Want a website your neighbours can find, in French and English?', text: 'Tell us about your business and your customers. We will reply by email or message and suggest the first step.' },

  faq: [
    { q: 'Do I need a website designer near me, or can a remote team do the job?', a: 'Either can do it well. Being nearby makes a coffee meeting and a drop-in photo shoot easier. A remote team can match most of the rest with a phone walk-through, a shared photo list, a weekly written update and fixed shared hours. Choose on skill, live work and how the team communicates.' },
    { q: 'What can a local web designer do that a remote one cannot?', a: 'Meet you in person at short notice, photograph your premises themselves and bring existing knowledge of your street. A local photographer working from a shot list, and a short note about your area, close most of that gap.' },
    { q: 'How do time zones work between Canada and a team in India?', a: 'In standard time, India runs 12.5 hours ahead of Calgary, 11.5 ahead of Winnipeg, 10.5 ahead of Toronto and Montréal and 9.5 ahead of Halifax; take off an hour during daylight saving time. Vancouver keeps one time year round, 12.5 hours behind India. An early-morning call in eastern Canada lands in the Kochi evening, and feedback sent at the end of your day can be worked on while you sleep.' },
    { q: 'Does my website have to be in French in Quebec?', a: 'For a business operating in Quebec, yes. The Government of Québec says the Charter of the French language applies to every business operating there, and its list of duties includes offering websites in French. Section 52 of the Charter adds that such documents may not be offered in another language unless the French version is available on terms at least as favourable. English can stay alongside French. This is not legal advice; ask the OQLF or a Quebec lawyer.' },
    { q: 'Should a bilingual website open in French or in English?', a: 'Give each language its own address and a clear switch on every page, and do not redirect visitors automatically, as Google advises. For a business in Quebec, opening in French is a simple way to show that French is at least as available as English.' },
    { q: 'How do I make my business show up when people search near me?', a: 'Build a page for each location in both languages, use exactly the same name, address and phone everywhere, show a map with the address as text, keep opening hours current, add LocalBusiness structured data and keep your map listings in step with the website.' },
    { q: 'Can a web team outside Canada handle my customers\' personal information?', a: 'Yes, with care. Under guidance from the federal privacy commissioner, PIPEDA does not prohibit transferring personal information to an organization in another jurisdiction for processing. Your business stays responsible for it, should protect it by contract, and should make it plain to people that their information may be processed in another country.' },
    { q: 'Is Café Démo a real business?', a: 'No. Café Démo is invented; we built its bilingual sample website only to illustrate this guide. Every screen is marked as a sample, the address is invented and the phone number is a 555 number.' },
  ],

  video: {
    name: 'Near or far: a bilingual website for a Montréal café',
    description: 'A 29-second film. An AI-made autumn scene shows maple leaves lifting from a cobbled street and flying like a flock of small birds to the open door of a corner café, where the owner laughs as they swirl around her, then the home page, French menu and "find us" screens of a sample bilingual website we built for a made-up café, ending on the TechAuditPros tagline.',
    src: '/assets/videos/blog/website-designer-near-me-canada.mp4',
    poster: IMG + 'wdn-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-11T10:00:00+05:30',
  },

  related: [
    { tag: 'Service', url: '/ca/website-development/', title: 'Website design and development for Canadian businesses' },
    { tag: 'Service', url: '/ca/seo-services/', title: 'Local SEO, AEO and GEO for Canadian businesses' },
    { tag: 'Canada', url: '/ca/', title: 'TechAuditPros for Canadian businesses' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
    { tag: 'Guide', url: '/blog/how-to-choose-a-web-development-company.html' },
    { tag: 'Guide', url: '/blog/web-design-company-near-me-usa/', title: 'Web design company near me: the US guide' },
  ],

  sources: [
    { label: 'Gouvernement du Québec: Obligations des commerces et des entreprises en matière de langue française', url: 'https://www.quebec.ca/culture/langue-francaise/exercer-droits-langue-francaise/obligations' },
    { label: 'Publications du Québec: An Act respecting French, the official and common language of Québec (2022, chapter 14), amending section 52 of the Charter of the French language', url: 'https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/LoisAnnuelles/en/2022/2022C14A.PDF' },
    { label: 'Google Search Central: Managing multi-regional and multilingual sites', url: 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites' },
    { label: 'Google Search Central: Tell Google about localized versions of your page', url: 'https://developers.google.com/search/docs/specialty/international/localized-versions' },
    { label: 'Google Search Central: Local business (LocalBusiness) structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/local-business' },
    { label: 'Office of the Privacy Commissioner of Canada: Guidelines for processing personal data across borders', url: 'https://www.priv.gc.ca/en/privacy-topics/airports-and-borders/gl_dab_090127/' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Café Démo is a made-up business; its sample website was built by us for this guide on 11 December 2026, its address is invented and its phone number is a 555 number. Canadian and Quebec rules are linked to their official sources above; this guide is not legal advice.',
};
