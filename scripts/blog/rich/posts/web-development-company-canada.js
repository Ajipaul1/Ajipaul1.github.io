'use strict';
// Target: "web development company" (Canada, 1.6K a month, difficulty 35) with "website development company" (1.3K, 26).
// Page 2 of the approved 6-page Canada set. One page for both phrases: the first in the title and h1, the second in the
// description, the lede and one h2.
// Ranking pages read first (11 Dec 2026): a paid directory of Canadian web developers (about 200 words of intro above
// thousands of words of listing cards: ratings, minimum project sizes, hourly rate bands, filters; no guide), three
// Toronto agency pages (one about 1,800 words with named case studies, partner badges and five FAQs; one about 1,400
// words with price ranges, a nine-step process, 60 days of aftercare and an "you own the assets" line; one about 1,000
// words of flat packages "plus HST" and a three-step process) and one Toronto agency homepage (awards, reviews,
// projects, five FAQs). They do well at proof (case studies, reviews, awards), process steps and, in two cases, price
// ranges. None of them explains when a business needs development rather than design, shows a working booking or
// quote build, says where customer data is stored, mentions PIPEDA breach reporting, CASL consent for reminder texts,
// the Competition Bureau's drip pricing guidance for online quotes or GST/HST on quotes, or gives a code, hosting and
// logins checklist.
// What this page adds: a "who does what" table for design versus development, a sample booking and instant quote
// web app for a made-up Winnipeg furnace company on desktop, tablet and phone, a film, what good booking, quote,
// account, form and tool links look like, security and backups (Canadian Centre for Cyber Security), where data is
// stored and breach duties (OPC, two pages), CASL and reminder messages (Justice Laws section 6, ISED texting page),
// the full price in online quotes (Competition Bureau) and GST/HST (CRA, two pages), how a build runs in six steps,
// code ownership (CIPO) with a hosting, logins and handover checklist. No prices of ours, no Canadian office claim,
// no competitor, platform or brand names. Different from /ca/website-development/ (service page: design versus
// development cards, custom build advantages, five-step process) and the Australian web development post (kinds of
// build, Australian rules, pricing models).
// The sample quote shows GST only (CAD 180.00 + GST 5% = CAD 189.00 incl. taxes): Manitoba's retail sales tax
// generally does not apply to repairs and maintenance of real property (Manitoba bulletins, seen in search results
// only), so the screen claims no PST line rather than guess one.
const IMG = '/assets/images/blog/web-development-company-canada/';

module.exports = {
  url: '/blog/web-development-company-canada/',
  title: 'Web Development Company in Canada: When You Need One | TechAuditPros',
  description: 'When a Canadian business needs a website development company, not just a designer: bookings, quotes, data, PIPEDA, CASL and full-price rules, with a sample.',
  h1: 'Web development company in Canada: when you need one, and what good work looks like',
  lede: 'A design company makes your website look right. A website development company makes it do part of the work: take bookings, price jobs on the spot, pass requests to the office and keep customer details safe. This guide shows Canadian owners when that help is worth paying for, what good development looks like in a working sample, and which Canadian rules a developer should build in from day one.',
  datePublished: '2026-12-11',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web development company in Canada, with a smiling heating technician checking bookings on his phone on a snowy Winnipeg street at dusk' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Do I need a developer or a designer?', 'Do reminder texts need consent?', 'Must my online quote include tax?', 'Who owns my website code?'],
  llms: 'when a Canadian business needs a web development company rather than a design-only one: a table of who does what, a sample booking and instant quote web app for a made-up Winnipeg furnace company on desktop, tablet and phone, what good booking tools, quote tools, customer accounts, office forms and links to accounting and email tools look like, security and backups (Canadian Centre for Cyber Security), where customer data is stored and PIPEDA breach reporting (Office of the Privacy Commissioner of Canada), CASL and booking reminders by email and text (Justice Laws, ISED), the full price in online quotes (Competition Bureau) and GST/HST (Canada Revenue Agency), how a build runs in six steps, code ownership (CIPO) with a hosting, logins and handover checklist, and how TechAuditPros works with Canadian businesses online from Kochi, India.',

  leadPic: { src: IMG + 'wdv-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'Illustration of a smiling heating technician in a navy toque and winter jacket reading his phone on a snowy Winnipeg street at dusk, a tool bag on his shoulder, the warm lit windows of a house behind him and a white service van parked on the street',
    caption: 'An AI-made illustration: the day\'s bookings reach his phone before he reaches the door. A sample web app we built follows below.' },

  answerHtml: `
<p><span class="tag">Short answer</span>You need a web development company, not only a designer, once work runs through your website: customers book a time, get a price, sign in or send details your office acts on. Good development shows real open times and the whole price, and sends each request straight to the office. In Canada, also ask where customer data is stored, who reports a breach under PIPEDA, how reminder texts meet CASL and whether quotes show the full price. Then get the code, hosting and every login in your business's name.</p>`,

  sections: [
    {
      id: 'design-or-development', toc: 'Design or development?', h2: 'Do you need a web design company or a web development company?',
      html: `
<p>Many Canadian businesses only need a well-designed site: clear pages, good photos, a phone number and a contact form. A design company does that well. The picture changes when the website starts doing jobs your staff do by hand. If these sound familiar, you are shopping for development:</p>
<ul class="rwx-checks">
<li><strong>Customers phone to ask for a time</strong><span>and someone checks a paper diary before calling back.</span></li>
<li><strong>The same price question, every day</strong><span>for work you could price from three or four answers.</span></li>
<li><strong>Web enquiries get typed in again</strong><span>from an email into the job list, then once more into an invoice.</span></li>
<li><strong>Busy days swamp the phone</strong><span>a cold snap brings more calls than the office can answer.</span></li>
</ul>
<p><strong>Design company vs development company: who does what.</strong> Many firms offer both, so use the table to read a proposal line by line.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">The job</th><th scope="col">Design company</th><th scope="col">Development company</th></tr></thead>
<tbody>
<tr><th scope="row">Layout, colours and photos</th><td>Leads it</td><td>Builds it so it stays quick on any screen</td></tr>
<tr><th scope="row">Booking calendar</th><td>Designs how it looks</td><td>Sets the rules: open times, travel gaps, no double bookings</td></tr>
<tr><th scope="row">Instant quote</th><td>Designs the price card</td><td>Codes your price list, fixed fees and taxes so the total is right</td></tr>
<tr><th scope="row">Customer accounts</th><td>Designs the sign-in screens</td><td>Handles sign-in, stored details and deletion on request</td></tr>
<tr><th scope="row">Forms</th><td>Chooses the questions</td><td>Sends every answer into the office list and alerts the right person</td></tr>
<tr><th scope="row">Accounting and email tools</th><td>Rarely involved</td><td>Connects them, so a finished job becomes a draft invoice</td></tr>
<tr><th scope="row">Hosting, security, backups</th><td>Rarely involved</td><td>Sets them up, watches them and tests a restore</td></tr>
<tr><th scope="row">Consent and privacy records</th><td>Places the notices</td><td>Records who agreed to what, limits access and keeps logs</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>`,
    },
    {
      id: 'sample', toc: 'See a sample', h2: 'See it: bookings and instant quotes for a Winnipeg furnace company',
      html: `
<p>To make this concrete, we built a working sample for a made-up business, Demo Heating Co., a furnace service company in Winnipeg, Manitoba. Each screen says SAMPLE; the names, prices and phone numbers are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wdv-desk.webp" alt="Sample furnace tune-up page on a desktop: a booking calendar for the week of 14 December with open, full and chosen arrival windows, and an instant quote card listing the tune-up at CAD 180.00, filter and trip charge included, GST CAD 9.00 and a total of CAD 189.00 including taxes, with an unticked box for seasonal offers" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wdv-tab.webp" alt="Sample office dashboard on a tablet for Friday 11 December: counts of visits, quote requests, no-heat calls and reminders, a table of six bookings across Winnipeg neighbourhoods with technicians and status, four new quote requests showing the price each customer saw and what messages they agreed to, and notes on draft invoices and the last tested backup" width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wdv-phone.webp" alt="Sample booking confirmation on a phone: a furnace tune-up on Monday 14 December between 9 and 11 am, CAD 189.00 including taxes, a Reschedule button, a red cold-weather emergency call button with a 555 number, and switches with the reminder text on and seasonal offers off" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Three screens, one booking. The customer picks a time and sees the whole price, the office sees the booking with the quote exactly as shown, and the phone keeps the confirmation, a Reschedule button and the cold-weather emergency line.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wdv-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-development-company-canada.mp4" type="video/mp4" />
  </video>
  <figcaption>A film of roughly 29 seconds. It opens on an AI-made winter street at dusk: a heating technician walks through the falling snow, and the windows of the houses behind him light up warm, one after another. The words on screen read &ldquo;Good work lights up a street.&rdquo; and &ldquo;A good website fills the week.&rdquo; Then come the sample booking screens and the closing tagline card.</figcaption>
</figure>
<p>Look past the colours to the decisions underneath, each one development work:</p>
<ul class="rwx-checks">
<li><strong>Only real open times</strong><span>The calendar reads the office diary, so a slot booked by phone vanishes online at once.</span></li>
<li><strong>A total that does not grow</strong><span>CAD 189.00 incl. taxes, with the filter and trip charge shown as included.</span></li>
<li><strong>Offers behind an empty box</strong><span>The visit reminder is part of the booking; seasonal offers start only if the customer opts in.</span></li>
<li><strong>The office sees what the customer saw</strong><span>Each request keeps its price and consent record, and finished visits go to accounting as draft invoices.</span></li>
</ul>`,
    },
    {
      id: 'what-good-looks-like', toc: 'What good looks like', h2: 'What good development looks like behind a service website',
      html: `
<p>Every proposal lists "online booking", "quotes" and "integrations". The gap between good and poor work is in the details, so ask to see each of these working:</p>
<ul class="rwx-checks">
<li><strong>Booking tools that know your day</strong><span>Open times come from your real schedule, travel time between neighbourhoods is allowed for, and two customers can never take one slot.</span></li>
<li><strong>Quote tools that use your price list</strong><span>The website and the office work from one set of prices and fees, so the number online matches the invoice. Jobs that need a site visit say so instead of guessing.</span></li>
<li><strong>Customer accounts that ask for little</strong><span>Past visits and invoices behind a simple sign-in, and no more personal details than the service needs. A one-off booking should not force an account.</span></li>
<li><strong>Forms that feed the office</strong><span>Every form lands in a list your staff work from, each answer in its own field, with a named person responsible, not in a shared inbox.</span></li>
<li><strong>Links to accounting and email tools</strong><span>A finished job becomes a draft invoice, and a customer joins your mailing list only if they agreed. Ask what happens when a tool is offline.</span></li>
<li><strong>Speed where customers really are</strong><span>Test the booking page the way a customer with no heat would: on an ordinary phone, on mobile data, in a hurry.</span></li>
</ul>`,
    },
    {
      id: 'security-backups', toc: 'Security and backups', h2: 'Security and backups: agree them before launch',
      html: `
<p>The Canadian Centre for Cyber Security publishes baseline controls for small and medium organizations, and several belong in any web development agreement. On sign-in, it says <q>Organizations should require two-factor authentication for important accounts such as financial accounts, system administrators, cloud administration, privileged users, and senior executives.</q> On backups, it says organizations should <q>regularly verify that back-up and restore mechanisms operate as expected.</q> Ask your developer:</p>
<ul class="rwx-checks">
<li><strong>Who needs a second sign-in step?</strong><span>Every admin and office account, including yours and the developer's.</span></li>
<li><strong>Who installs updates, and how fast?</strong><span>The Cyber Centre asks organizations to <q>enable automatic patching for all software and hardware OR establish full vulnerability and patch management solutions.</q> Ask which one your site will have, and who watches it.</span></li>
<li><strong>Where do backups go, and when was the last restore?</strong><span>The Cyber Centre suggests organizations <q>consider storing backups offline at a secure offsite location</q>. Ask for the date of the last test restore.</span></li>
<li><strong>Which security standard is in the contract?</strong><span>The Cyber Centre suggests making a recognized web application security standard a contract requirement for outsourced websites. Ask which one your developer builds to.</span></li>
</ul>`,
    },
    {
      id: 'customer-data', toc: 'Data and breaches', h2: 'Customer data: where it is stored, and who reports a breach',
      html: `
<p>A booking site collects names, addresses, phone numbers and notes about people's homes. Handing hosting to another company does not hand over the responsibility. In its guidelines on processing personal data across borders, the Office of the Privacy Commissioner of Canada (OPC) says <q>The transferring organization is accountable for the information in the hands of the organization to which it has been transferred.</q> Wherever the servers sit, in Canada or abroad, <q>the organization must take all reasonable steps to protect it from unauthorized uses and disclosures while it is in the hands of the third party processor.</q> The OPC also expects you to tell customers plainly if their information may be processed outside Canada.</p>
<ul class="rwx-checks">
<li><strong>Which countries hold the servers and backups?</strong><span>Put the answer in your privacy policy in plain words.</span></li>
<li><strong>Which other companies touch the data?</strong><span>Hosting, email sending, texts, maps and analytics. Ask for the list.</span></li>
<li><strong>Who on the developer's team can open records?</strong><span>And from where. If your developer works outside Canada, as we do from India, ask.</span></li>
<li><strong>What does the contract say?</strong><span>The OPC expects organizations to use <q>contractual or other means to provide a comparable level of protection</q> while a third party processes the information.</span></li>
</ul>
<p>Now plan for a bad day. Under PIPEDA, organizations must <q>report to the Privacy Commissioner of Canada breaches of security safeguards involving personal information that pose a real risk of significant harm to individuals</q>, notify the people affected and keep a record of every breach; the OPC adds <q>The law requires you to keep breach records of all breaches of security safeguards for two years.</q> If the breach happens at your host or developer, the OPC finds it <q>reasonable to interpret the principal organization as having control of the personal information and therefore responsibility for breach reporting</q>. The duty comes back to you, so build for it:</p>
<ul class="rwx-checks">
<li><strong>A deadline to tell you</strong><span>In writing: how quickly your developer and host must report a suspected breach to you.</span></li>
<li><strong>A breach record in the dashboard</strong><span>Date, what happened, what was involved and whether you reported it, plus sign-in and export logs. Notices to affected people must go <q>as soon as feasible</q> once you find a real risk of significant harm.</span></li>
</ul>`,
    },
    {
      id: 'reminders-casl', toc: 'Reminders and CASL', h2: 'Booking reminders by email and text: building them for CASL',
      html: `
<p>Canada's anti-spam legislation (CASL) covers commercial electronic messages. The federal guidance on texting is short: <q>CASL is technology neutral. You must obtain consent to send commercial electronic messages, including text messages.</q> Section 6(6) of the Act then lists messages that do not need consent. They include a message that solely <q>facilitates, completes or confirms a commercial transaction that the person to whom the message is sent previously agreed to enter into</q> with the sender, and one that solely provides a quote or estimate the person asked for.</p>
<p>Two details matter: the word "solely", and the fact that the exception lifts only the consent rule. Section 6(2) still requires each message to identify the sender, give contact information and include an unsubscribe mechanism.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">The message</th><th scope="col">Consent?</th><th scope="col">How to build it</th></tr></thead>
<tbody>
<tr><th scope="row">"Your visit is Monday, 9 to 11 am"</th><td>Fits the exception for confirming a transaction the customer agreed to</td><td>Business name, contact details and a way to opt out in every message</td></tr>
<tr><th scope="row">The reminder plus "book a duct cleaning and save"</th><td>No longer solely a reminder, so the exception no longer fits</td><td>Keep offers out of reminders, or send them only to people who agreed</td></tr>
<tr><th scope="row">"Your yearly tune-up is due" a year later</th><td>Needs consent, express or implied</td><td>An unticked box, a record of when and how consent was given, and a working opt-out</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The texting guidance adds: <q>When you receive a "STOP" text request from a customer, make sure that you respect it.</q> The reply must reach your system and switch the customer off.</p>
<p class="rwx-hint">The privacy and anti-spam points above summarize official guidance for planning a website. They are not legal advice; ask a lawyer about your own messages and data.</p>`,
    },
    {
      id: 'full-price', toc: 'Full price and taxes', h2: 'Online quotes: show the whole price, with taxes made clear',
      html: `
<p>An instant quote only helps if customers trust the number. The Competition Bureau's drip pricing page opens with <q>Canadians should be able to trust that the price they see is the one they pay.</q> It warns against low prices followed by fees added <q>so that the advertised prices are not attainable</q>, and its first best practice for businesses is <q>Never promote an unattainable price.</q> The exception is a charge imposed by government on purchasers, such as sales tax, which may sit outside the advertised price.</p>
<p>Taxes may be shown separately, but for a home service booked on a phone one tax-included total is clearer, so the sample shows CAD 189.00 incl. taxes. Build the quote tool so that:</p>
<ul class="rwx-checks">
<li><strong>Every fixed fee is inside the total</strong><span>Trip, booking or disposal fees: if every customer pays it, it belongs in the number. Explain variable extras too, since the Bureau warns a variable charge <q>could still raise concerns under the law.</q></span></li>
<li><strong>Tax follows the service address</strong><span>The Canada Revenue Agency (CRA) notes that <q>Special rules apply for determining the place of supply.</q> Its rate table lists Manitoba at 5% GST plus a 7% provincial sales tax and Ontario at 13% HST, so one rate will not fit a company serving both.</span></li>
<li><strong>The quote shown is the quote stored</strong><span>Save the exact lines, total and date the customer saw, and carry them to the invoice.</span></li>
<li><strong>"Incl. taxes" is written, not implied</strong><span>CRA says <q>You can use cash register receipts, invoices, contracts, or post signs at your place of business</q> to tell customers whether GST/HST is included. Online, say it next to the total.</span></li>
</ul>
<p class="rwx-hint">This is general information for planning a quote tool, not legal or tax advice. Whether provincial tax applies depends on the service, so ask your accountant which taxes belong on each line.</p>`,
    },
    {
      id: 'how-a-build-runs', toc: 'How a build runs', h2: 'How a web development build runs, step by step',
      html: `
<p>Whatever the stages are called, each should end with something you can see, try or keep.</p>
<ol class="rwx-steps">
<li><strong>Discovery</strong>The developer maps how work reaches you today: who answers the phone, where bookings are written and how a price is worked out. You get a one-page summary of what the website will and will not do.</li>
<li><strong>Prototype</strong>A clickable mock-up of the key screens. Your staff try it before production code is written, and the price rules are checked against real past jobs.</li>
<li><strong>Build</strong>Work happens on a staging link that only your team can open, in short rounds with something new to try each time. The code goes into a repository in your business's name from the first week.</li>
<li><strong>Test</strong>Every booking path, price, message and form is tried end to end, including the awkward cases: a slot taken mid-booking, a cancelled visit, a customer who texts STOP. A backup is restored at least once.</li>
<li><strong>Launch</strong>The site moves to your domain at a quiet time, old page addresses are redirected, and the first real bookings are watched closely for a few days.</li>
<li><strong>Care</strong>Updates, backups, monitoring and small changes on an agreed plan, with one person you can call and a reply time in writing.</li>
</ol>`,
    },
    {
      id: 'ownership-handover', toc: 'Code, hosting and logins', h2: 'Code ownership, hosting and logins: what to ask a website development company',
      html: `
<p>Canadian copyright guidance surprises many owners. The Canadian Intellectual Property Office (CIPO) notes that <q>if you commission someone to create content for you, on a for-hire basis, that person may legally own the copyright in the work.</q> Its advice: <q>it is good practice to have a written agreement that addresses issues of copyright ownership</q>. Moral rights stay with the creator unless waived. Check this list before you sign and on launch day:</p>
<ol class="rwx-checks">
<li><strong>Who owns the new code and design?</strong><span>The agreement assigns them to your business in writing, usually on final payment.</span></li>
<li><strong>What stays with the developer?</strong><span>Tools they had before your project, with a lasting licence for you to keep using them.</span></li>
<li><strong>Who is named on the hosting and domain accounts?</strong><span>Your business, paying from its own account, or a written agreement that lets you move.</span></li>
<li><strong>Where does the code live?</strong><span>In a repository owned by your business, with the developer invited as a user.</span></li>
<li><strong>Who holds the admin logins?</strong><span>You do, for every service the site uses, each with a second sign-in step.</span></li>
<li><strong>What do you receive at handover?</strong><span>A full copy of the code and database, short how-to notes for staff, the backup location and a list of every account.</span></li>
<li><strong>What happens if you leave?</strong><span>How long the developer will help you move, and on what terms, agreed before work starts.</span></li>
<li><strong>When does each licence renew?</strong><span>Paid add-ons, fonts and services, with who pays and what stops working if one lapses.</span></li>
</ol>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Canadian businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency based in Kochi, Kerala, India, with no office in Canada. We work with Canadian businesses over video calls, chat and email. Kochi is 11.5 hours ahead of Winnipeg in standard time, so in winter a call at 8:30 am in Winnipeg is 8 pm for us, and work done in our day is ready when your office opens.</p>
<p>As a software company as well as a web company, we start from how your work runs. You try a clickable prototype before the build, follow the work on a staging link and test it with your staff before launch. The domain, hosting, code and content are registered to your business, every login is handed to you at launch, and we tell you where your data is hosted and who on our team can reach it. More is on the <a href="/ca/website-development/">Canada website development page</a> and the <a href="/ca/">Canada overview</a>, and you can click through a <a href="/demo/tyre-erp/">live demo of a business system we built</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Want a website that books and prices the work for you?', text: 'Tell us how jobs reach you today. We will reply by email or message and help you take the first step.' },

  faq: [
    { q: 'What does a web development company build that a web designer does not?', a: 'A designer decides how the site looks and reads. A web development company builds the parts that work: booking calendars, quote tools, customer accounts, forms that feed the office, links to accounting and email tools, and the servers, security and backups that keep them running. Plenty of firms offer both.' },
    { q: 'When does a Canadian small business need a website development company?', a: 'When work runs through the website: customers book times, get prices, sign in or send details your staff act on. If your office retypes web enquiries or answers the same price question every day, development will usually save more time than a new look.' },
    { q: 'Do booking reminder texts need consent under CASL?', a: 'Section 6(6) of CASL lifts the consent rule for a message that solely facilitates, completes or confirms a transaction the customer already agreed to, such as a visit they booked. The message must still identify the sender and include an unsubscribe mechanism, and adding a promotion means it is no longer solely a reminder.' },
    { q: 'Does an online quote in Canada have to include taxes?', a: 'The Competition Bureau says mandatory fixed fees must be in the advertised price, while charges imposed by government on purchasers, such as sales tax, can be shown separately. A tax-included total is still clearer, as long as the screen says the taxes are included.' },
    { q: 'What security should a web developer set up for my business?', a: 'The Canadian Centre for Cyber Security\'s baseline controls point to two-factor authentication for important accounts, automatic patching or full patch management, backups stored offline at a secure offsite location, and regular checks that restores work. Ask your developer who does each, and how often.' },
    { q: 'What must I do if my booking website has a data breach?', a: 'Under PIPEDA, report breaches that pose a real risk of significant harm to the Privacy Commissioner of Canada, notify the people affected as soon as feasible, and keep a record of every breach for two years. If it happens at your host or developer, the OPC generally treats your business as responsible for reporting.' },
    { q: 'Who owns the code when I hire a developer in Canada?', a: 'Not automatically you. CIPO notes that a person you commission to create content may legally own the copyright, and recommends a written agreement on ownership. Have the contract assign the new code and design to your business and list anything the developer keeps.' },
    { q: 'Is Demo Heating Co. a real business?', a: 'No. Demo Heating Co. is an invented Winnipeg furnace company. Its sample web app exists only to illustrate this guide; the names, prices, bookings and phone numbers in it are made up, and each screen is labelled SAMPLE.' },
  ],

  video: {
    name: 'Windows light up: web development for Canadian service businesses',
    description: 'A 29-second film. It opens on an AI-made winter street at dusk where a heating technician walks through softly falling snow and the windows of the houses behind him glow warm one by one, then shows a sample booking and quote web app we built for a made-up Winnipeg furnace company on a desktop, a tablet and a phone, and ends on our tagline.',
    src: '/assets/videos/blog/web-development-company-canada.mp4',
    poster: IMG + 'wdv-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-11T10:00:00+05:30',
  },

  related: [
    { tag: 'Service', url: '/ca/website-development/', title: 'Website design and development for Canadian businesses' },
    { tag: 'Canada', url: '/ca/', title: 'TechAuditPros for Canadian businesses' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
    { tag: 'Service', url: '/ca/seo-services/', title: 'SEO, AEO and GEO for Canadian businesses' },
    { tag: 'Guide', url: '/blog/how-to-choose-a-web-development-company.html', title: 'How to choose a web development company: 15 questions' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try our ERP demo' },
  ],

  sources: [
    { label: 'Office of the Privacy Commissioner of Canada: What you need to know about mandatory reporting of breaches of security safeguards', url: 'https://www.priv.gc.ca/en/privacy-topics/business-privacy/breaches-and-safeguards/privacy-breaches-at-your-business/gd_pb_201810/' },
    { label: 'Office of the Privacy Commissioner of Canada: Guidelines for processing personal data across borders', url: 'https://www.priv.gc.ca/en/privacy-topics/airports-and-borders/gl_dab_090127/' },
    { label: 'Justice Laws Website: Canada\'s anti-spam legislation (S.C. 2010, c. 23), section 6', url: 'https://laws-lois.justice.gc.ca/eng/acts/e-1.6/section-6.html' },
    { label: 'Innovation, Science and Economic Development Canada: Texting for good client relations', url: 'https://fightspam-combattrelepourriel.ised-isde.canada.ca/site/canada-anti-spam-legislation/en/texting-good-client-relations' },
    { label: 'Competition Bureau Canada: Drip pricing', url: 'https://competition-bureau.canada.ca/en/deceptive-marketing-practices/drip-pricing' },
    { label: 'Canada Revenue Agency: GST/HST calculator (and rates)', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html' },
    { label: 'Canada Revenue Agency: General Information for GST/HST Registrants (RC4022)', url: 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4022/general-information-gst-hst-registrants.html' },
    { label: 'Canadian Centre for Cyber Security: Baseline cyber security controls for small and medium organizations', url: 'https://www.cyber.gc.ca/en/guidance/baseline-cyber-security-controls-small-and-medium-organizations' },
    { label: 'Canadian Intellectual Property Office: Copyright, learn the basics', url: 'https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en/copyright-learn-basics/copyright-learn-basics-protect-your-original-works-learn-why-copyright-matters' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Demo Heating Co. is a made-up business; its sample web app was built by us for this guide on 11 December 2026, and its names, prices, bookings and phone numbers are invented. Canadian rules are linked to their official sources above; this guide is not legal or tax advice.',
};
