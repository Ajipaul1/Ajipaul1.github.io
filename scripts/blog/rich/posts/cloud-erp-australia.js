'use strict';
// Target: "cloud erp australia" (post 4 of the approved Australia set); phrase from the owner's keyword research.
// Ranking pages read first (10 Dec 2026): software makers' product pages and partner pages (brand-led, no checklist on
// data location, backups or leaving), a review directory, a market report and a few consultant guides with long vendor
// lists. What this page adds: the Australian rules that touch cloud records, each with its official source (ATO five-year
// records and TR 2018/2 on cloud records, the OAIC small business test, the Notifiable Data Breaches scheme and APP 8 on
// overseas storage, ASD's cloud shared responsibility guidance), a who-does-what table, an internet-drop plan, an exit
// plan, real screens on a desktop, a tablet and a phone nobody has seen before, a film, and questions to ask.
// No product or competitor names. Distinct from /blog/cloud-erp-software-usa/ (US rules, four kinds, cost).
const IMG = '/assets/images/blog/cloud-erp-australia/';

module.exports = {
  url: '/blog/cloud-erp-australia/',
  title: 'Cloud ERP in Australia (2026): What to Check Before You Buy',
  description: 'Cloud ERP in Australia: is it secure, can data be hosted here, and the ATO rules. Your team tries a working demo before any quote.',
  h1: 'Cloud ERP in Australia: your whole business, wherever you are',
  lede: 'Cloud ERP lets you run stock, sales, bills and the books from a laptop in the office, a tablet in the shed or a phone in the car park. The question is not whether it works; it is where your records live, who keeps them safe and how you take them with you if you leave. This guide answers those questions for Australian businesses, with official sources, real screens and a short film.',
  datePublished: '2026-12-10',
  dateModified: '2026-12-31',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Cloud ERP in Australia, with a winery owner checking her business on a tablet among the vines' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is cloud ERP?', 'Where is my data stored?', 'Who backs up a cloud ERP?', 'Can I try a live demo?'],
  llms: 'what cloud ERP means for an Australian business: shared, private and custom cloud set-ups, where the data is stored, the Privacy Act small business test, the Notifiable Data Breaches scheme, APP 8 and overseas storage, ATO rules for records kept in the cloud (five years, TR 2018/2, a full copy before changing provider), the ASD cloud shared responsibility model, multi-factor authentication and backups, a plan for internet drops, an exit plan, questions for providers, real screens on desktop, tablet and phone, and a film.',

  leadPic: { src: IMG + 'au-cl-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'Illustration of the owner of a small Australian winery smiling at a tablet among grapevines at golden hour, a ute and a tin shed behind her',
    caption: 'The office is wherever the work is. Real screens of a working ERP follow below.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Cloud ERP is business software for stock, sales, purchasing, payroll and accounts that runs on rented servers and opens in a web browser or an app, so there is no server in your back room and every device sees the same live figures. For an Australian business, the checks that matter most are where the records are stored, whether the system meets the ATO's record rules (most records kept for five years, and cloud records count the same as paper), who handles security and backups, and how you get a full copy of your records out if you ever leave.</p>`,

  sections: [
    {
      id: 'secure-hosted', toc: 'Secure, and hosted here?', h2: 'Is cloud ERP secure, and can the data be hosted in Australia?',
      html: `
<p><strong>Yes to both, if you ask for it.</strong> Cloud ERP can be hosted in Australia, because the large cloud platforms run data centres here. It is secure when the provider protects the platform and you control the logins. Get the region in writing, and ask about the backups too: they can sit in a different place from the live data.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Cloud platform</th><th scope="col">Australian regions it lists</th><th scope="col">What to ask your ERP provider</th></tr></thead>
<tbody>
<tr><th scope="row">Amazon Web Services</th><td>Sydney and Melbourne</td><td>Which of the two holds the live data, and which holds the backup?</td></tr>
<tr><th scope="row">Microsoft Azure</th><td>New South Wales, Victoria and Canberra</td><td>Is the paired region for backups also in Australia?</td></tr>
<tr><th scope="row">Google Cloud</th><td>Sydney and Melbourne</td><td>Is our system fixed to an Australian region, or can it move?</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">Regions read on each platform's own page on 31 December 2026; the links are under Sources. On a phone, swipe the table sideways.</p>
<p>An Australian region answers "where is it stored?" It does not answer "who can open it?" Support staff overseas may still have access, so ask that as a separate question. When we build a system for you, you choose the hosting region and the account can be in your own name.</p>`,
    },
    {
      id: 'what-it-means', toc: 'What it means', h2: 'What does cloud ERP actually mean for an Australian business?',
      html: `
<p>With older ERP, the software lived on a computer in your office. Someone had to buy that server, keep it cool, update it and back it up, and staff on the road rang the office for stock levels. With cloud ERP, the software and the data live in a data centre, and you reach them over the internet.</p>
<p>"Cloud" covers three quite different arrangements, and it pays to know which one you are being offered:</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col"></th><th scope="col">Shared software service</th><th scope="col">Private hosted copy</th><th scope="col">Custom build on cloud hosting</th></tr></thead>
<tbody>
<tr><th scope="row">What it is</th><td>One system shared by many businesses, each walled off from the others</td><td>Your own copy of a packaged system, run on servers a partner manages</td><td>Software built around your process, hosted on a cloud account</td></tr>
<tr><th scope="row">Updates</th><td>Arrive for everyone at once</td><td>Planned with your partner</td><td>Released when you approve them</td></tr>
<tr><th scope="row">Choosing where data sits</th><td>Often a region you pick at sign-up, sometimes fixed</td><td>Usually your choice</td><td>Your choice</td></tr>
<tr><th scope="row">Fitting your way of working</th><td>Settings and add-ons</td><td>Settings and paid changes</td><td>Built to fit from the start</td></tr>
<tr><th scope="row">Leaving</th><td>Depends on the export tools offered</td><td>Depends on the contract</td><td>The code and data can be handed over</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>None of the three is always best. A small shop may be well served by a shared service; a business with an unusual process often ends up paying more to bend a package than to build around its own way of working.</p>`,
    },
    {
      id: 'data-location', toc: 'Where your data lives', h2: 'Where does your data live, and does Australian privacy law care?',
      html: `
<p>Every cloud ERP stores your customer list, staff records and supplier details somewhere physical. Many large cloud providers run data centres in Australia, but not every software service uses them, so ask. Here is how Australian privacy rules come into it. Each point is linked to its official source at the end of this guide.</p>
<ul class="rwx-checks">
<li><strong>Is your business covered by the Privacy Act?</strong><span>The Office of the Australian Information Commissioner explains that most businesses with an annual turnover of 3 million Australian dollars or less are not covered, but some small businesses are, for example private health service providers and businesses that trade in personal information. Check the OAIC's small business page before assuming either way.</span></li>
<li><strong>Data breaches have a reporting duty</strong><span>Businesses covered by the Act must tell the OAIC and the people affected about an eligible data breach under the Notifiable Data Breaches scheme. Your ERP provider's security, and how quickly it tells you about a problem, becomes part of meeting that duty.</span></li>
<li><strong>Storing records overseas</strong><span>Australian Privacy Principle 8 deals with sending personal information overseas. The OAIC's guidelines explain that giving an overseas cloud provider information only to store it, with the business keeping control, may count as a use rather than a disclosure, depending on the contract. Either way, keeping it secure stays your job.</span></li>
</ul>
<p>The practical step is simple: ask any provider, in writing, in which country your data and its backups are stored, and who can reach it.</p>
<p class="rwx-hint">This is a checklist for choosing software, not legal advice. Check your own obligations with a privacy adviser or the OAIC.</p>`,
    },
    {
      id: 'ato-records', toc: 'ATO rules for cloud records', h2: 'Does the ATO accept records kept in a cloud ERP?',
      html: `
<p>Yes, with conditions. The ATO's record-keeping guidance and its ruling on electronic records, TR 2018/2, set out what a cloud system must let you do:</p>
<ol class="rwx-steps">
<li><strong>Keep most records for five years</strong>The five years run from when the record was made or obtained, or when the transaction was completed, whichever is later. Some records must be kept longer, and companies also have ASIC's own rules.</li>
<li><strong>Treat cloud records like paper ones</strong>The ruling says electronic records, including records stored in the cloud, face the same requirements as paper. They must be readable and retrievable when the ATO asks for them.</li>
<li><strong>Back them up</strong>The ATO recommends regular backup copies kept somewhere safe, away from the premises or in cloud storage, so a fire, flood or theft does not take the records with it.</li>
<li><strong>Take a full copy before you switch</strong>The ATO's guidance warns businesses to download a complete copy of records held in the cloud before changing software provider, because access can end when the subscription does.</li>
</ol>
<p>That last point is the one most often missed. Cancelling a subscription in year three does not end your duty to produce year-one records in year five.</p>`,
    },
    {
      id: 'shared-responsibility', toc: 'Who does what', h2: 'Who is responsible for security: you or the cloud provider?',
      html: `
<p>Both. The Australian Signals Directorate's guidance on the cloud shared responsibility model, written for individuals and small and medium businesses, makes the point plainly: the provider secures the platform, and the customer still has work to do. For a cloud ERP, the split usually looks like this:</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Task</th><th scope="col">Usually the provider</th><th scope="col">Usually you</th></tr></thead>
<tbody>
<tr><th scope="row">Data centre, servers and the network</th><td>Yes</td><td></td></tr>
<tr><th scope="row">Keeping the software patched</th><td>Yes, for the system itself</td><td>Your own devices and browsers</td></tr>
<tr><th scope="row">Who gets a login, and what they can see</th><td></td><td>Yes</td></tr>
<tr><th scope="row">Multi-factor authentication</th><td>Offers it</td><td>Turns it on for every user</td></tr>
<tr><th scope="row">Backups</th><td>Sometimes included, sometimes an extra</td><td>Checks they exist, are tested and cannot be deleted by an intruder</td></tr>
<tr><th scope="row">Removing a login when someone leaves</th><td></td><td>Yes, the same day</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The ASD's small business guide puts three habits first: turn on multi-factor authentication, keep software updated and back up your information. Its shared responsibility guidance goes further for cloud services and recommends phishing-resistant multi-factor authentication. A good cloud ERP makes all of this easy to see, rather than buried in a settings page nobody opens.</p>`,
    },
    {
      id: 'see-it', toc: 'See it on every screen', h2: 'See it: one set of records on a desktop, a tablet and a phone',
      html: `
<p>These screens come from our live ERP demo for a tyre distributor, captured on 10 December 2026 and set to Australian dollars. They are the same records on three kinds of device, each set to a different look.</p>
<figure class="rwx-pic">
  <img src="${IMG}au-cl-tablet.webp" alt="ERP dashboard on a tablet in an indigo colour theme, showing sales today, money to collect, money to pay, tyres in stock, a how it works panel, a sales chart and a needs attention list" width="1600" height="1112" loading="lazy" decoding="async" />
  <figcaption>The dashboard on a tablet: sales today, money owed both ways and stock, with problems listed on the right. The same numbers are on every other device at the same moment.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}au-cl-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/cloud-erp-australia.mp4" type="video/mp4" />
  </video>
  <figcaption>About 30 seconds. It opens on a scene of an office desk standing in an outback salt lake at dawn, then shows the real demo on a tablet, a desktop and a phone.</figcaption>
</figure>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}au-cl-bill.webp" alt="Supplier bill being entered on a desktop: supplier, bill number, a tyre line with quantity 24 and cost each, and the total, over a list of unpaid supplier bills" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}au-cl-team.webp" alt="Team and access screen on a tablet listing an owner, a sales desk login and a warehouse login, a table of who can do what, and an activity log" width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}au-cl-phone.webp" alt="Money to collect screen on a phone in dark mode, showing the total to collect, amounts not yet due and overdue, customers on credit hold and unpaid invoices with a receive button" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>A supplier bill entered once at the office desk. On the tablet, who can see what, and an activity log of every change. On the phone, in dark mode, who still owes you, with a button to record the payment on the spot.</figcaption>
</figure>
<p>Notice the team screen: three people, three logins, each seeing only what their job needs, and a log of every change with a name and a time. That is the shared responsibility table above, made visible. Try it yourself in the <a href="/demo/tyre-erp/">live demo</a>; it needs no sign-up and resets on every reload.</p>`,
    },
    {
      id: 'internet', toc: 'When the internet drops', h2: 'What happens to a cloud ERP when the internet drops?',
      html: `
<p>It is the first worry of every owner outside a capital city, and a fair one. A cloud system is only as reachable as your connection. Plan for it before it happens:</p>
<ul>
<li><strong>Have a second way online.</strong> A phone hotspot or a backup mobile service on the office router keeps the counter open while the main line is down.</li>
<li><strong>Ask what works offline.</strong> Some systems let you keep taking sales or counting stock and send the records up when the line returns; others stop. Find out which before you sign.</li>
<li><strong>Keep a paper fallback for the counter.</strong> A numbered docket book and a rule for entering those sales later is old-fashioned and still works.</li>
<li><strong>Watch how heavy the screens are.</strong> A system that loads quickly on a weak mobile signal is worth more than one with every feature and a slow page.</li>
</ul>
<p>The upside is real too. When the office floods or the server room overheats, a cloud system carries on, and anyone can work from any connection.</p>`,
    },
    {
      id: 'exit-plan', toc: 'Your exit plan', h2: 'How do you leave a cloud ERP and take your records with you?',
      html: `
<p>Choose your way out before you choose your way in. A good exit plan answers four questions, in writing, before any contract is signed:</p>
<ol class="rwx-checks">
<li><strong>What can we export, and in what format?</strong><span>Every customer, supplier, item, invoice, bill, payment and stock movement, in files you can open without the provider's software.</span></li>
<li><strong>Can we export at any time, not only when we leave?</strong><span>A monthly export you keep yourself doubles as a backup.</span></li>
<li><strong>What happens to our data after we cancel?</strong><span>How long it is kept, whether a read-only login stays open, and when it is deleted.</span></li>
<li><strong>Who helps us move, and what does it cost?</strong><span>Moving out is a project, and some providers charge for it.</span></li>
</ol>
<p>With the ATO's five-year rule in mind, the safest pattern is a full export before you cancel, stored somewhere you control, plus the reports your accountant will need for the years still open.</p>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'Ten questions to ask a cloud ERP provider in Australia',
      html: `
<p>Ask for each answer in writing, and ask to see it on screen where you can.</p>
<ol class="rwx-checks">
<li><strong>In which country are our data and our backups stored?</strong><span>And can we choose Australia.</span></li>
<li><strong>How often are backups taken, and when were they last tested?</strong><span>A backup nobody has restored is a hope, not a plan.</span></li>
<li><strong>Is multi-factor authentication available for every user?</strong><span>And can we require it.</span></li>
<li><strong>Can we limit what each login can see and do?</strong><span>Prices, profit and payroll should not be visible to everyone.</span></li>
<li><strong>Is there an activity log of every change?</strong><span>With the person's name and the time.</span></li>
<li><strong>How will you tell us about a security incident, and how fast?</strong><span>Covered businesses have their own reporting duty.</span></li>
<li><strong>What still works if our internet drops?</strong><span>Sales, stock counts or nothing.</span></li>
<li><strong>Can we export everything ourselves, any time?</strong><span>In a format another system can read.</span></li>
<li><strong>Can we keep read-only access to old years after we leave?</strong><span>The ATO can ask for records up to five years later.</span></li>
<li><strong>How do GST, the BAS, Single Touch Payroll and Payday Super work in it?</strong><span>Those rules are covered in our <a href="/blog/erp-software-australia/">buyer's guide to ERP software in Australia</a>.</span></li>
</ol>`,
    },
    {
      id: 'how-we-build', toc: 'How we build it', h2: 'How TechAuditPros builds cloud ERP for Australian businesses',
      html: `
<p>TechAuditPros builds custom cloud ERP, called TAP ERP, from Kochi, Kerala, India, and works with Australian businesses online. We have built it for a tyre distributor, the source of the demo above, and for a shipyard; the <a href="/results/viraat-marine-erp/">shipyard project</a> is written up in our results.</p>
<p>Because each system is built for one business, the questions above have clear answers from the start: you choose where it is hosted, logins and permissions match your team, every change is logged, and your records can be exported whenever you like. We send a written plan and price before any work begins. If you are weighing up the budget, our guide to <a href="/blog/small-business-erp-cost-australia/">small business ERP costs in Australia</a> has a three-year calculator, and our <a href="/au/erp/">ERP page for Australia</a> has the details.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Run the business from anywhere. We will build it with you.', text: 'Tell us how your business runs today and where you need to reach it from. We will reply by email or WhatsApp and help you take the first step.' },

  faq: [
    { q: 'What is cloud ERP?', a: 'Cloud ERP is business software for stock, sales, purchasing, payroll and accounts that runs on rented servers in a data centre and opens in a web browser or an app. There is no server to keep in your office, and every device sees the same live figures.' },
    { q: 'Is cloud ERP safe for an Australian business?', a: 'It can be safer than a server in a back room, provided both sides do their part. The Australian Signals Directorate describes a shared responsibility model: the provider secures the platform, and the business controls logins, turns on multi-factor authentication and checks that backups exist and are tested.' },
    { q: 'Does my cloud ERP data have to be stored in Australia?', a: 'Not always by law, but it matters. Australian Privacy Principle 8 covers sending personal information overseas, and the OAIC explains that storage-only arrangements may be treated differently depending on the contract. Many businesses simply choose a provider that stores data and backups in Australia.' },
    { q: 'Does the Privacy Act apply to my small business?', a: 'The OAIC explains that most businesses with an annual turnover of 3 million Australian dollars or less are not covered, but some are, including private health service providers and businesses that trade in personal information. Check the OAIC small business page for your situation.' },
    { q: 'Does the ATO accept records stored in the cloud?', a: 'Yes. The ATO\'s ruling TR 2018/2 says electronic records, including records stored in the cloud, have the same requirements as paper records. Most records must be kept for five years, and the ATO advises downloading a complete copy before changing software provider.' },
    { q: 'What happens to my records if I cancel a cloud ERP subscription?', a: 'It depends on the contract. Some providers keep a read-only login for a time, others delete data after a set period. Because most records must be kept for five years, export everything before you cancel and store it somewhere you control.' },
    { q: 'Can cloud ERP work when the internet is down?', a: 'Some systems keep working offline for sales or stock counts and send the records when the connection returns; others stop until it does. A backup mobile connection and a paper fallback at the counter cover most outages.' },
    { q: 'Can I try a cloud ERP before talking to anyone?', a: 'Yes. Our live demo on this site is an ERP for a tyre distributor with sample data, set up for the browser on a desktop, a tablet or a phone. It needs no sign-up and resets on every reload.' },
    { q: 'Is cloud ERP secure and can the data be hosted in Australia?', a: 'Yes to both, if you ask for it. Amazon Web Services, Microsoft Azure and Google Cloud all list data centre regions in Australia, so a cloud ERP can keep its data here. Security is shared: the provider protects the platform, and you control logins and multi-factor authentication. Ask for the region of the live data and of the backups in writing.' },
  ],

  video: {
    name: 'Your office? Wherever you are: cloud ERP for Australian businesses',
    description: 'A 30-second film. A opening scene shows an office desk standing in the middle of a still outback salt lake at dawn, where a woman sits down and opens her laptop, then a working cloud ERP in Australian dollars on a tablet, a desktop and a phone: the dashboard, a supplier bill, money to collect and team access. The screens come from a live demo with sample data.',
    src: '/assets/videos/blog/cloud-erp-australia.mp4',
    poster: IMG + 'au-cl-video-poster.jpg',
    duration: 'PT30S',
    uploadDate: '2026-12-10T21:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/erp-software-australia/', title: 'ERP software in Australia: a buyer\'s guide' },
    { tag: 'Guide', url: '/blog/small-business-erp-cost-australia/', title: 'What small business ERP costs in Australia' },
    { tag: 'Guide', url: '/blog/manufacturing-erp-software-australia/', title: 'Manufacturing ERP software in Australia' },
    { tag: 'Service', url: '/au/erp/', title: 'ERP for Australian businesses' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try the tyre distributor ERP demo' },
    { tag: 'Service', url: '/erp-software/', title: 'ERP software by TechAuditPros' },
  ],

  sources: [
    { label: 'Australian Taxation Office: Overview of record-keeping rules for business', url: 'https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/record-keeping-for-business/overview-of-record-keeping-rules-for-business' },
    { label: 'Australian Taxation Office: Record-keeping tips', url: 'https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/record-keeping-for-business/detailed-business-record-keeping-requirements/record-keeping-tips' },
    { label: 'Australian Taxation Office: TR 2018/2, record keeping and access for electronic records', url: 'https://www.ato.gov.au/law/view/document?docid=TXR%2FTR20182%2FNAT%2FATO%2F00001' },
    { label: 'OAIC: Privacy for small business', url: 'https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business' },
    { label: 'OAIC: Notifiable Data Breaches scheme', url: 'https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response/part-4-notifiable-data-breach-ndb-scheme' },
    { label: 'OAIC: APP guidelines, chapter 8, cross-border disclosure of personal information', url: 'https://www.oaic.gov.au/privacy/australian-privacy-principles-guidelines/chapter-8-app-8-cross-border-disclosure-of-personal-information/' },
    { label: 'Australian Signals Directorate: Cloud shared responsibility model for individuals and small and medium businesses', url: 'https://www.cyber.gov.au/business-government/protecting-devices-systems/cloud-computing/cloud-shared-responsibility-model-guidance-for-individuals-and-small-and-medium-businesses' },
    { label: 'Australian Signals Directorate: Small business cyber security guide', url: 'https://www.cyber.gov.au/sites/default/files/2025-01/ACSC_Small_business_cyber_security_guide_January_2025.pdf' },
    { label: 'Amazon Web Services: AWS Regions', url: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html' },
    { label: 'Microsoft: List of Azure regions', url: 'https://learn.microsoft.com/en-us/azure/reliability/regions-list' },
    { label: 'Google Cloud: Regions and zones', url: 'https://docs.cloud.google.com/compute/docs/regions-zones' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The screens show our own live ERP demo for a tyre distributor with sample data, set to Australian dollars and captured on 10 December 2026. Australian rules are linked to their official sources above; this guide is not legal, privacy or tax advice.',
};
