'use strict';
// Target: "calgary web design company" (Canada, 720 a month, difficulty 32, from the owner's keyword research); also
// "web design company in Calgary" and "Calgary web design". Page 5 of the approved Canada set.
// Angle: the most useful page a Calgary owner can read before hiring, honest from the first line that we are in Kochi,
// India, with no Calgary or Canadian office, and truly local rather than a city name swapped into a generic page.
// Ranking pages read first (11 Dec 2026): a large directory of Calgary web designers (about 300 listings with filters,
// hourly rate bands, minimum project sizes and review counts, two short intro paragraphs, no buying advice), a
// US-headquartered agency's Calgary page (about 1,000 words: service list, two video case studies, award badges and a
// proposal form; city trivia only; no FAQs; never says where the team sits) and a Canadian web and hosting company's
// Calgary page (about 2,500 words with testimonials: four steps, one package price, ten FAQs, client logos, nearby
// place names; its own location is described three different ways). They do well at reviews, filters, quick forms and
// (one of them) open pricing. None explains quadrant addresses, two-season websites, real service-area pages, Alberta's
// privacy law, GST-only pricing, City of Calgary registration or Alberta's online sales contract rules; none cites an
// official source or shows sample work made for the reader on the page.
// What this page adds: where we are, stated first; a three-way hiring table (a Calgary studio you can visit, a Canadian
// remote agency, an overseas team such as ours) with honest drawbacks of each; what a Calgary website needs (season
// switch, seasonal and holiday hours, stock and pick-up times for customers on their way to the mountains); the City
// of Calgary's standard address format with its quadrant qualifier and how to keep it identical everywhere; service-area
// pages that are not doorway pages (Google spam policies) for Airdrie, Cochrane, Okotoks, Chestermere and Canmore; a
// sample two-season website for a made-up ski and bike rental shop on desktop, tablet and phone; a film; Alberta rules
// with exact quotes (PIPA on alberta.ca, including the notice when a service provider outside Canada is used; 5% GST
// and no provincial sales tax; City of Calgary registration, location approval, home occupation classes and the
// non-resident surcharge; the Internet Sales Contract Regulation); a 10-point checklist; a 6-week launch plan.
// oipc.ab.ca closed the connection to automated reading on 11 Dec 2026, so PIPA is quoted from the Government of
// Alberta's own PIPA pages, which name the OIPC as the body that takes complaints.
// No prices of ours, no Canadian office claim, no competitor names, no trademarked event names. Different from the
// other Canada pages (national pillar; development; proposal scorecard; near me and bilingual; ecommerce) and from
// /ca/ and /ca/toronto/ (service overviews).
const IMG = '/assets/images/blog/calgary-web-design-company/';

module.exports = {
  url: '/blog/calgary-web-design-company/',
  title: 'Calgary Web Design Company: An Honest Hiring Guide | TechAuditPros',
  description: 'Hiring a Calgary web design company? Quadrant addresses, two-season pages, Alberta PIPA, 5% GST, City licences, three ways to hire and a sample site.',
  h1: 'Calgary web design company: what your website needs, and three honest ways to hire',
  lede: 'We will say it first: TechAuditPros is in Kochi, India, not in Calgary. This guide is still written for Calgary owners, because a good local website depends on details a generic page never mentions: quadrant addresses, two busy seasons, nearby towns and Alberta\'s own rules. Read it before you hire anyone, including us.',
  datePublished: '2026-12-11',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Calgary web design company guide, with a rental shop owner standing on a street that is winter on one side and summer on the other, skis in one hand and a bike in the other' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'How do I write a Calgary address?', 'Is there PST in Alberta?', 'What is PIPA?', 'Do I need pages for nearby towns?'],
  llms: 'what a Calgary business owner should know before hiring a web design company, written by a team that states first that it is in Kochi, India, with no Calgary or Canadian office: a table comparing a Calgary studio you can visit, a Canadian remote agency and an overseas team, with honest drawbacks of each; what a Calgary website needs (a winter and summer season switch, seasonal and Alberta holiday hours, stock and pick-up times shown for today); the City of Calgary standard address format with its quadrant qualifier (NE, NW, SE, SW) and how to keep name, address and phone identical everywhere; service-area pages for Airdrie, Cochrane, Okotoks, Chestermere and Canmore that are not doorway pages (Google Search Central spam policies); a sample two-season website for a made-up ski and bike rental shop on desktop, tablet and phone; Alberta rules with official quotes (the Personal Information Protection Act, including telling people when a service provider outside Canada is used; 5% GST and no provincial sales tax; City of Calgary business registration, location approval, home occupation classes and the non-resident surcharge; the Internet Sales Contract Regulation); a checklist of 10 things a Calgary website should have; a 6-week launch plan timed to a season; and how TechAuditPros works with Calgary businesses online across a 12.5-hour time difference.',

  leadPic: { src: IMG + 'cgy-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a cheerful rental shop owner standing in the middle of a street that is snowy winter on his left and green summer on his right, holding skis in one hand and a bicycle in the other, with his wooden shop and the mountains behind him',
    caption: 'An AI-made picture, taken from our short film: winter on one side of the road, summer on the other, and one shop ready for both. Scroll down for the two-season sample site we made for a shop like his.' },

  answerHtml: `
<p><span class="tag">Short answer</span>A Calgary web design company should build for how the city works: an address written with its quadrant (NW, NE, SW or SE) the same way everywhere, pages that change with the winter and summer seasons, honest pages for the nearby places you serve, and prices shown with 5% GST only, since Alberta has no provincial sales tax. It should also know Alberta's privacy law (PIPA) and the City's business rules. You can hire a Calgary studio you can visit, a Canadian remote agency or an overseas team. We are the third kind: based in Kochi, India, with no Canadian office.</p>`,

  sections: [
    {
      id: 'three-ways', toc: 'Three ways to hire', h2: 'Three ways to hire a Calgary web design company',
      html: `
<p>Search for a web design company in Calgary and you find long directories and polished studio pages, and few of them say plainly where the team sits. Ours sits in Kochi, in the Indian state of Kerala. There is no Calgary branch and no Canadian office of any kind, which makes us one of three honest choices, and not always the right one.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What to weigh</th><th scope="col">A Calgary studio you can visit</th><th scope="col">A Canadian remote agency</th><th scope="col">An overseas team, such as ours</th></tr></thead>
<tbody>
<tr><th scope="row">Where the work happens</th><td>In the city; you can walk in</td><td>In another province, on video calls</td><td>In another country; ours is in Kochi, India</td></tr>
<tr><th scope="row">Hours against Mountain Time</th><td>The same working day as yours</td><td>Within a few hours of yours</td><td>Kochi is 12.5 hours ahead in winter and 11.5 in summer, so calls sit at the edges of your day</td></tr>
<tr><th scope="row">Strongest at</th><td>Meeting in person, photographing your premises, knowing the neighbourhoods</td><td>Canadian paperwork and a wider choice of teams</td><td>Design, build and search work in one team; changes made while you sleep</td></tr>
<tr><th scope="row">Honest drawbacks</th><td>Can be the highest quote of the three; a small studio may be booked weeks ahead</td><td>No visits; Calgary detail has to be learned from you</td><td>No visits, and photos come from you; a contract across borders is harder to enforce</td></tr>
<tr><th scope="row">Privacy paperwork</th><td>Customer details usually stay in Canada</td><td>Usually stay in Canada; ask where</td><td>Alberta's PIPA adds a notice duty when a provider outside Canada collects customer details</td></tr>
<tr><th scope="row">Choose it when</th><td>Face-to-face matters most to you</td><td>You want a Canadian contract and never need a visit</td><td>Your brief is clear and you are comfortable approving work on a preview link</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>If sitting at the same table matters most, hire in Calgary. If you choose a remote team, near or far, the rest of this guide is the local knowledge that team must bring or learn. For what any provider should hand over, see our <a href="/blog/web-design-company-canada/">guide to web design companies in Canada</a>.</p>`,
    },
    {
      id: 'calgary-needs', toc: 'What a Calgary site needs', h2: 'What does a Calgary business website need?',
      html: `
<p>A page with "Calgary" pasted into the headings is not a local website. Good Calgary web design starts with three habits.</p>
<h3>Build for two seasons</h3>
<p>If your business has a winter side and a summer side (skis and bikes, snow clearing and lawn care), give the site a season switch. The home page, the prices and the booking form change together on a date you choose, while the off-season pages stay live and keep their place in search. Hours change with the season too, and Google Search Central's instruction for structured data is short: <q>Use both the validFrom and validThrough properties to define seasonal hours.</q></p>
<h3>Answer the early-morning customer</h3>
<p>If customers stop at your door on their way to the mountains, they are checking your site the night before, on a phone. They want three answers at once: do you open early, is there stock for tomorrow, and can they reserve now. Put all three at the top of the home page, and update the stock line each morning.</p>
<h3>Plan for long weekends and event weeks</h3>
<p>The Government of Alberta's employment standards page says: <q>There are 9 general holidays, also referred to as statutory holidays, in Alberta</q>. One is Alberta Family Day, the third Monday in February; Heritage Day, the first Monday in August, is listed as a commonly recognized optional holiday. Add the big festival and event weeks of summer, and your year has peaks you can see coming. Publish holiday hours two weeks ahead and cap bookings per time slot so the counter is never swamped. Keep event names and logos you do not own out of your offers; "event-week hours" says enough.</p>`,
    },
    {
      id: 'quadrants', toc: 'Quadrant addresses', h2: 'NW, NE, SW, SE: how should you write a Calgary address online?',
      html: `
<p>The quadrant is part of a Calgary address, not decoration. The City of Calgary's addressing page lists the components of a standard address: suite number, house or building number, street name, street type and a <q>Quadrant qualifier</q>, which is NE, NW, SE or SW. It adds: <q>Suite numbers are shown at the start of the address.</q></p>
<p>For a website and for local search, that becomes five habits.</p>
<ul class="rwx-checks">
<li><strong>Pick one written form</strong><span>For example "Unit 0, 000 Sample Street SW". Decide once between "Street" and "ST", then never mix them.</span></li>
<li><strong>Never drop the quadrant</strong><span>Not in the footer, the contact page, the booking email or the invoice.</span></li>
<li><strong>Copy it letter for letter</strong><span>To your map listings, directories and social pages, with the same business name and phone number beside it.</span></li>
<li><strong>Put it in structured data</strong><span>Google Search Central says of the address: <q>Include as many properties as possible.</q> Of the phone number: <q>Be sure to include the country code and area code in the phone number.</q></span></li>
<li><strong>Use the quadrant in your wording</strong><span>Say "our SW shop" in headings and directions, so the page matches the address people type into a map.</span></li>
</ul>`,
    },
    {
      id: 'service-areas', toc: 'Pages for nearby places', h2: 'Should you build pages for Airdrie, Cochrane, Okotoks, Chestermere and Canmore?',
      html: `
<p>Yes, if you truly serve them, and only if each page says something the others do not. Google's spam policies give this as an example of doorway abuse: <q>Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page</q>. Five copies of your home page with the place name swapped are exactly that. The same test applies to us, which is why this page is written for Calgary alone and says plainly that we are not there.</p>
<p>A real service-area page answers local questions:</p>
<ul class="rwx-checks">
<li><strong>What you do there</strong><span>Delivery, pick-up, call-outs or classes, and on which days.</span></li>
<li><strong>What it costs to get there</strong><span>A travel or delivery fee stated in Canadian dollars, plus GST.</span></li>
<li><strong>How long it takes</strong><span>Your usual arrival window for that place, kept honest.</span></li>
<li><strong>Proof from that place</strong><span>A photo, a job story or a review from a customer there, used with permission.</span></li>
<li><strong>Where you are really based</strong><span>Your one true address, with its quadrant. Never invent an office in a town you only drive to.</span></li>
</ul>
<p>One licence note. If you are based outside the city limits but work inside them, the City of Calgary treats the business as non-resident: <q>Non-resident businesses are required to pay an additional non-resident surcharge on top of standard licensing fees.</q> If you are based in Calgary and travel out, ask the town or city you travel to.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a two-season website for a Calgary rental shop',
      html: `
<p>Here is the advice so far, put onto three screens. Demo Ridge Rentals is a ski and bike rental shop in Calgary's SW that does not exist: we invented it, drew its pictures and labelled each screen SAMPLE. Its address is a placeholder and its phone number uses the 555 exchange.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}cgy-desk.webp" alt="Sample home page for a made-up Calgary ski and bike rental shop on a desktop: a switch between winter ski rental and summer bike rental, a headline about being on the road to the mountains by eight, a Reserve button, today's availability for Friday 11 December with prices such as CAD 45.00 + GST per day, three how-it-works steps and a Family Day long weekend notice beside a sample SW address" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}cgy-tab.webp" alt="Sample reservation page on a tablet: two dates picked, height, shoe size and skiing level, a 7:30 a.m. pick-up time, a price summary with GST of 5% on its own line and a total of CAD 115.50, a ticked rental waiver box, an unticked box for seasonal offers and a Confirm reservation button" width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}cgy-phone.webp" alt="Sample Find us page on a phone: a drawn map marked NW, NE, SW and SE with a pin in the SW, the made-up address Unit 0, 000 Sample Street SW marked as a sample, winter hours with Friday highlighted and Family Day hours, pick-up and return times, and a Call button with a 555 number" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Winter today, bikes in May: one switch changes the home page, the prices and the booking form together. The quadrant sits in the address on every screen, and each price reads "CAD 45.00 + GST".</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}cgy-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/calgary-web-design-company.mp4" type="video/mp4" />
  </video>
  <figcaption>This 29-second film opens on an AI-made scene: one street, deep winter on the left and bright summer on the right, and a shop owner standing on the line with skis in one hand and a bike in the other, while a voice says "Every season brings new people to your door. Be ready for every one of them." The three sample screens follow, and our tagline closes it.</figcaption>
</figure>
<p>What to notice: the season switch sits above everything else, because a returning customer needs it first. The reservation page puts GST on its own line and lets the customer change any line before confirming. And the offers box starts empty while the customer ticks the waiver box: consent is asked for, never assumed.</p>`,
    },
    {
      id: 'alberta-privacy', toc: 'Alberta privacy law', h2: 'Alberta rules, part one: privacy under PIPA',
      html: `
<p>Alberta has its own privacy law for businesses. In the Government of Alberta's words: <q>The Personal Information Protection Act (PIPA) is Alberta’s private sector privacy law for provincially regulated private sector organizations, businesses and, in some instances, non-profit organizations.</q> Banks, airlines and other federally regulated businesses fall under the federal law instead. Complaints under PIPA go to the Office of the Information and Privacy Commissioner of Alberta (OIPC).</p>
<p>For a booking or contact form, the province's guidance comes down to three duties.</p>
<ul class="rwx-checks">
<li><strong>Collect only what the job needs</strong><span><q>Under PIPA, organizations can only collect personal information for reasonable purposes and to the extent reasonably needed for that purpose.</q> A ski rental needs a height and a shoe size, not a date of birth.</span></li>
<li><strong>Say why, and name a contact</strong><span>Before or while collecting, give notice of the purposes and <q>give the name, position or title of the person who is able to answer the individual’s questions</q>.</span></li>
<li><strong>Say when a provider outside Canada is involved</strong><span>An organization that uses a service provider outside Canada to collect information must tell the person <q>how the person may get access to the organization’s policies and practices about the service provider</q>, and whom to ask about it. That includes an overseas web team, such as ours, that can see form entries.</span></li>
</ul>
<p>In practice: short forms, a privacy notice linked beside the submit button, a named privacy contact, and one honest sentence about where data is handled.</p>
<p class="rwx-hint">We build websites; we are not lawyers. Treat this as a summary of official pages, not legal advice, and take your own case to the OIPC or an Alberta privacy lawyer.</p>`,
    },
    {
      id: 'alberta-money', toc: 'GST, licences, online sales', h2: 'Alberta rules, part two: GST, City licences and online sales',
      html: `
<h3>Prices: 5% GST and no provincial sales tax</h3>
<p>The Canada Revenue Agency's rate table lists Alberta at 5% GST with a provincial sales tax of 0%. So a Calgary price can read "CAD 45.00 + GST", with GST on its own line at checkout. Whether you must charge GST at all is a federal question; as the City of Calgary puts it, <q>The Canada Revenue Agency determines whether you need to collect GST.</q> Other provinces have other rates; ask your accountant before you sell beyond Alberta.</p>
<h3>City of Calgary: register, and get your location approved</h3>
<p>The City states: <q>All businesses operating in Calgary are required to register their business with The City of Calgary and get location approval for their business location.</q> Whether you also need a licence depends on what you do. Two points matter for a website. For a storefront, the City's advice is <q>Know your requirements before signing a lease.</q> Do not print a new address across the site until the location is approved. For a home-based business, the simplest approval (home occupation class 1) allows, among other rules, at most three business visits a week, so the site should take bookings and say "by appointment" instead of inviting walk-ins.</p>
<h3>Selling or booking online</h3>
<p>Alberta's Internet Sales Contract Regulation covers consumer contracts made online for more than 50 Canadian dollars. Before the customer commits, the seller must disclose a list of details, among them <q>an itemized list of the price of the goods or services being sold to the consumer and any associated costs payable by the consumer, including taxes and shipping charges</q>, and must <q>provide the consumer with an express opportunity to accept or decline the contract and to correct errors immediately before entering into it</q>. A copy of the contract must follow <q>within 15 days after the contract is entered into</q>. In website terms: a review screen, an itemized total, your cancellation policy in plain view and a confirmation email that repeats it all.</p>
<p class="rwx-hint">Not legal or tax advice: these are short extracts from official pages. An accountant can confirm your GST position, and a lawyer your contracts and licences.</p>`,
    },
    {
      id: 'ten-things', toc: '10-point checklist', h2: '10 things your Calgary website should have',
      html: `
<p>Print this list and hold it against your current site, or against any proposal for a new one.</p>
<ol class="rwx-checks">
<li><strong>One address, with its quadrant, everywhere</strong><span>Footer, contact page, map listings and invoices match letter for letter.</span></li>
<li><strong>A phone number you can tap</strong><span>With the area code, typed as text, on every page.</span></li>
<li><strong>Hours that follow the season</strong><span>Winter and summer hours, with Alberta holiday hours posted ahead.</span></li>
<li><strong>A season switch</strong><span>Home page, prices and booking form change together; off-season pages stay live.</span></li>
<li><strong>Prices in Canadian dollars, with GST made clear</strong><span>"CAD 45.00 + GST" beside the item, and a full total before the customer confirms.</span></li>
<li><strong>Booking with a review step</strong><span>Dates, sizes and pick-up time on one screen the customer can correct, then a copy by email.</span></li>
<li><strong>A privacy notice written for Alberta</strong><span>What you collect, why, who answers questions, and whether a provider outside Canada handles the data.</span></li>
<li><strong>Honest pages for the places you serve</strong><span>One useful page per town, none of them a copy of another.</span></li>
<li><strong>Speed on mobile data</strong><span>A customer in a parked car should see your hours and the Reserve button within a few seconds.</span></li>
<li><strong>Proof that you are real</strong><span>Your registered business name, photos of your own door and team, and reviews you did not write.</span></li>
</ol>`,
    },
    {
      id: 'six-weeks', toc: '6-week launch', h2: 'A 6-week launch, timed to your season',
      html: `
<p>Count back six weeks from the day your season starts. A site of about ten pages with one booking flow can be ready in that time, provided the words and photos arrive in week two.</p>
<ol class="rwx-steps">
<li><strong>Week 1: calendar and facts</strong>List your season dates, holiday hours and peak weeks. Fix the one written form of your name, your address with its quadrant, and your phone number.</li>
<li><strong>Week 2: words, photos and prices</strong>Write both seasons now, even if only one goes live. Photograph the door, the counter and the team. List each price before GST.</li>
<li><strong>Week 3: design, phone first</strong>Approve the home page, the season switch and the booking steps on a phone screen before you look at a desktop.</li>
<li><strong>Week 4: build, then check the Alberta rules</strong>The review screen, the itemized total, the confirmation email and the privacy notice are built and read against the two rules sections above.</li>
<li><strong>Week 5: places and listings</strong>Service-area pages are written one at a time. Your address and hours are copied to your map listings, and structured data goes in.</li>
<li><strong>Week 6: test, launch, set the next switch</strong>Make a real booking on a phone, cancel it and read every email. Launch on a quiet weekday, then put the date of the next season switch in the calendar.</li>
</ol>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Canadian businesses',
      html: `
<p>Our whole team is in Kochi, Kerala, India, where TechAuditPros works as a software development company, web design company and digital marketing agency. There is no Calgary branch and no Canadian office, so every project runs over video calls, WhatsApp and email. Kochi is 12.5 hours ahead of Calgary in standard time and 11.5 hours ahead during daylight saving time. An 8 a.m. call in a Calgary winter is 8:30 p.m. for us, and notes you send after closing are worked on while you sleep.</p>
<p>What we cannot do is visit your shop. So we ask for a phone walk-through and a short list of photos, and we learn your quadrant, your seasons and your service area from you on the first call. What we bring is one team for design, build and search: a season switch, a booking flow with a review step, structured data and place pages written one at a time. Your domain, logins and content stay registered to your business, and we tell you who on our team can see form entries, so your privacy notice can say so. More is on our <a href="/ca/">Canada page</a>, our <a href="/ca/website-development/">website development page for Canada</a> and our <a href="/ca/seo-services/">local SEO page for Canadian businesses</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Two seasons, four quadrants, one website that fits your Calgary business.', text: 'Tell us what you rent, sell or fix, and when your busy season starts. You will hear back by email or WhatsApp with a sensible first step.' },

  faq: [
    { q: 'Is TechAuditPros a Calgary web design company?', a: 'No, and we would rather say so at the start. Our team works from Kochi, in the Indian state of Kerala, with no branch in Calgary or elsewhere in Canada. We build websites for Calgary businesses over video calls, WhatsApp and email. If meeting in person matters most to you, a studio in Calgary is the better choice.' },
    { q: 'Should my web design company be in Calgary, or can a remote team build the site?', a: 'Either can build a good site. A Calgary studio can meet you and photograph your premises. A remote team, in Canada or overseas, has to learn the local details from you: your quadrant, your seasons and the places you serve. Kochi is 12.5 hours ahead of Calgary in standard time and 11.5 hours ahead in daylight saving time, so calls happen in your early morning.' },
    { q: 'How should I write my Calgary address on my website?', a: 'Follow the City of Calgary standard address format: the suite number first where there is one, then the house or building number, the street name, the street type and the quadrant (NE, NW, SE or SW). Choose one written form and use exactly the same one on your website, map listings, directories and invoices.' },
    { q: 'Do I add PST to prices on a Calgary website?', a: 'No. The Canada Revenue Agency rate table lists Alberta at 5% GST with a provincial sales tax of 0%. Show prices in Canadian dollars with GST made clear, for example "CAD 45.00 + GST", and a full total before the customer confirms. The Canada Revenue Agency determines whether your business must collect GST. This is not tax advice; ask your accountant.' },
    { q: 'Does Alberta have its own privacy law for business websites?', a: 'Yes. The Personal Information Protection Act (PIPA) is Alberta\'s private sector privacy law, and complaints go to the Office of the Information and Privacy Commissioner of Alberta. Collect only what you reasonably need, say why you collect it, name a person who can answer questions and, if a service provider outside Canada collects the information, tell people how to see your policies about that provider. This is not legal advice.' },
    { q: 'Does a home-based business in Calgary need City approval?', a: 'The City of Calgary says all businesses operating in Calgary must register with the City and get location approval. Whether a licence is also needed depends on the activity. For a home, the simplest approval is home occupation class 1, which among other rules allows at most three business visits a week; four to fifteen visits need a class 2 development permit. Check your own case with the City.' },
    { q: 'Should I make separate pages for Airdrie, Cochrane and Okotoks?', a: 'Only for places you really serve, and only if each page has its own useful content: what you do there, the travel fee, the usual arrival time and proof from local customers. Near-identical city pages that all lead to one page are an example of doorway abuse under Google\'s spam policies.' },
    { q: 'Is Demo Ridge Rentals a real business?', a: 'No. We invented Demo Ridge Rentals for this guide and built its three screens ourselves. Each one carries a SAMPLE label, the address is a placeholder and the phone number uses the 555 exchange.' },
  ],

  video: {
    name: 'Two seasons, one website: a sample site for a Calgary rental shop',
    description: 'In 29 seconds: an AI-made scene of one street that is winter on the left and summer on the right, where a rental shop owner stands on the line holding skis and a bicycle, with the spoken line "Every season brings new people to your door. Be ready for every one of them." and the on-screen words "Every season brings new people." and "Be ready for every one of them."; then the home page, the reservation page and the Find us page of the two-season sample site we made for an invented Calgary ski and bike rental shop; then the TechAuditPros tagline.',
    src: '/assets/videos/blog/calgary-web-design-company.mp4',
    poster: IMG + 'cgy-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-11T10:00:00+05:30',
  },

  related: [
    { tag: 'Canada', url: '/ca/', title: 'TechAuditPros for Canadian businesses' },
    { tag: 'Service', url: '/ca/website-development/', title: 'Website design and development for Canadian businesses' },
    { tag: 'Service', url: '/ca/seo-services/', title: 'Local SEO, AEO and GEO for Canadian businesses' },
    { tag: 'Guide', url: '/blog/web-design-company-canada/', title: 'Web design company in Canada: what you should get' },
    { tag: 'Guide', url: '/blog/website-designer-near-me-canada/', title: 'Website designer near me: a Canadian owner\'s guide' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
  ],

  sources: [
    { label: 'City of Calgary: Addressing (standard address format and quadrant qualifiers)', url: 'https://www.calgary.ca/development/addressing.html' },
    { label: 'City of Calgary: Opening a business in Calgary (registration, location approval, home-based and non-resident businesses)', url: 'https://www.calgary.ca/for-business/getting-started.html' },
    { label: 'Government of Alberta: Personal Information Protection Act', url: 'https://www.alberta.ca/personal-information-protection-act' },
    { label: 'Government of Alberta: Collecting personal information under PIPA', url: 'https://www.alberta.ca/collecting-personal-information' },
    { label: 'Canada Revenue Agency: GST/HST calculator and rates by province', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html' },
    { label: 'Alberta King\'s Printer: Internet Sales Contract Regulation (Alberta Regulation 81/2001)', url: 'https://kings-printer.alberta.ca/1266.cfm?page=2001_081.cfm&leg_type=Regs&isbncln=9780779806386' },
    { label: 'Government of Alberta: Alberta general holidays', url: 'https://www.alberta.ca/alberta-general-holidays' },
    { label: 'Google Search Central: Local business (LocalBusiness) structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/local-business' },
    { label: 'Google Search Central: Spam policies for Google web search (doorway abuse)', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Demo Ridge Rentals is a made-up business; its sample website was built by us for this guide on 11 December 2026, its address is invented and its phone number is a 555 number. City of Calgary, Alberta and federal rules are linked to their official sources above; this guide is not legal or tax advice.',
};
