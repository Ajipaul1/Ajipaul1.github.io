'use strict';
// Target: "erp software australia" (Australia, 590 searches a month, difficulty 8) with "erp software" (3.6K, 33) and
// "erp system" (6.6K, 35); numbers from the owner's Semrush research (techauditpros-keyword-research-6-countries).
// Ranking pages read first (10 Dec 2026): a vendor's "13 best ERP software" list (about 6,270 words, 68 images, prices,
// no video, ranks its own product), a software maker's product page (about 2,470 words, video, no FAQ data) and two
// directories. What they lack and this page has: Australian rules one by one with official sources (GST, BAS, STP Phase 2,
// Payday Super, awards, Peppol, Privacy Act), real screens of a working ERP set to Australian dollars and 10% tax,
// a video, a neutral four-way comparison, 12 questions to ask, and when NOT to buy an ERP. No product names.
const IMG = '/assets/images/blog/erp-software-australia/';

module.exports = {
  url: '/blog/erp-software-australia/',
  title: 'ERP Software in Australia: A Buyer\'s Guide | TechAuditPros',
  description: 'ERP software for Australian businesses: what an ERP system must handle (GST, BAS, STP, Payday Super, privacy), real screens, a video and 12 questions to ask.',
  h1: 'ERP software in Australia: what it must handle, and how to choose',
  lede: 'You built something people rely on. Now the spreadsheets are holding you back. This plain guide shows what ERP software looks like on screen, what it has to do under Australian rules, and the 12 questions that separate a good choice from an expensive one.',
  datePublished: '2026-12-10',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP software in Australia: a buyer\'s guide, with a real ERP screen in Australian dollars' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is ERP software?', 'Does it handle GST and BAS?', 'What changed with Payday Super?', 'Can I try a live demo?'],
  llms: 'an Australian buyer\'s guide to ERP software: what an ERP system must handle under Australian rules (GST, BAS, Single Touch Payroll Phase 2, Payday Super from 1 July 2026, modern awards, Peppol e-invoicing, the Privacy Act), real screens and a video of a working ERP set to Australian dollars, a four-way comparison and 12 questions to ask.',

  leadPic: { src: IMG + 'au-owner-erp.webp', w: 1400, h: 788, ai: true,
    alt: 'Illustration of a business owner in a warehouse office in Australia looking at a dashboard on a laptop, with stock shelves behind her',
    caption: 'An AI-made illustration of the idea: the whole business on one screen. Real screens of a working ERP follow below.' },

  answerHtml: `
<p><span class="tag">Short answer</span>ERP software, often called an ERP system, runs your accounts, stock, orders, purchasing and reporting in one place, so a sale entered once updates the stock count and the books together. For an Australian business the right one records GST on every line so the BAS is a report rather than a weekend, works with payroll that reports to the ATO through Single Touch Payroll and pays super on payday, keeps personal information the way the Privacy Act expects, and lets you take your data with you. See it working on data like yours before you sign anything.</p>`,

  sections: [
    {
      id: 'what-it-is', toc: 'What ERP software is', h2: 'What is ERP software, and is an ERP system the same thing?',
      html: `
<p>Yes, the two names mean the same thing. ERP stands for enterprise resource planning. In daily life it is one system holding the records the whole company runs on: customers, suppliers, items, stock, orders, purchases, invoices, payments and the ledger. "ERP software" is what you buy or have built. "ERP system" is the same thing once it is running in your business.</p>
<p>The difference from accounting software is reach. Accounting software records money after it moves. An ERP also runs the work that makes the money move: receiving stock, picking orders, raising purchase orders, tracking jobs and deliveries. That is why one sale in an ERP changes the stock on the shelf, the money owed to you and the profit report in a single step.</p>
<p>Most Australian businesses start looking when they notice some of these:</p>
<ul>
<li><strong>The same order is typed twice,</strong> once for the warehouse and again for the accounts.</li>
<li><strong>Stock counts disagree</strong> between the shelf, the spreadsheet and the website.</li>
<li><strong>The BAS takes days,</strong> because GST has to be pulled together from several places each quarter.</li>
<li><strong>Only one person understands the spreadsheets,</strong> and everyone waits when they are away.</li>
<li><strong>The owner cannot see today's numbers</strong> without asking three people.</li>
</ul>
<p>If two or more sound familiar, an ERP is worth a serious look. If none do, see the section on when you do not need one yet.</p>`,
    },
    {
      id: 'australian-rules', toc: 'Australian rules it must handle', h2: 'What must an ERP system handle in Australia?',
      html: `
<p>Most ERP guides are written for every country at once. Australian rules are specific, and an ERP that ignores them pushes the work back onto your staff or your accountant. These are the points to test, each linked to its official source at the end of this guide.</p>
<ul class="rwx-checks">
<li><strong>GST on every line</strong><span>A business must register for GST once its turnover reaches 75,000 Australian dollars a year (150,000 for a non-profit), says the ATO. The system should apply the right GST code to every sale and purchase line, including GST-free and input-taxed items, without anyone working it out by hand.</span></li>
<li><strong>The BAS as a report</strong><span>Your business activity statement draws on GST collected, GST paid and, for employers, tax withheld from wages. A good ERP produces those figures for any period, with the invoices and bills behind each number one click away for your accountant.</span></li>
<li><strong>Single Touch Payroll Phase 2</strong><span>Employers report wages, tax withheld and super to the ATO through STP each time they pay staff, and Phase 2 asks for more detail, such as the type of income and allowances. Your payroll must be STP-enabled; the ERP should either do payroll itself or pass costs cleanly to a payroll system that does.</span></li>
<li><strong>Payday Super, live since 1 July 2026</strong><span>Employers now pay super with each payday instead of each quarter, worked out at 12% of what the ATO calls qualifying earnings and reported through STP. Ask how the system records super for every pay run and shows what is due, so cash flow holds no surprises.</span></li>
<li><strong>Award pay rules</strong><span>Most employees are covered by a modern award that sets minimum pay, penalty rates and allowances, published by the Fair Work Ombudsman. Whoever runs payroll, the ERP or a connected system, must apply the right award and keep up when rates change.</span></li>
<li><strong>Peppol e-invoicing</strong><span>The ATO is Australia's Peppol Authority. E-invoicing is voluntary for businesses, but government buyers are moving to it. Ask whether the system can send and receive Peppol e-invoices through an accredited access point; it removes retyping on both sides.</span></li>
<li><strong>Privacy and where data lives</strong><span>The Privacy Act covers most businesses with an annual turnover above 3 million Australian dollars, and some smaller ones, such as health service providers. Under Australian Privacy Principle 8 you stay accountable for personal information you send overseas, and serious data breaches must be reported under the notifiable data breaches scheme. Ask where the data is stored and who can reach it.</span></li>
<li><strong>Records you can hand over</strong><span>The ATO expects businesses to keep their records and produce them when asked. Make sure every invoice, bill, payment and stock movement can be exported in a plain format, by you, at any time.</span></li>
</ul>
<p class="rwx-hint">This is a buyer's checklist, not tax advice. Confirm your own obligations with your accountant or registered BAS agent.</p>`,
    },
    {
      id: 'see-it', toc: 'See a real one', h2: 'See it: an ERP set up for an Australian business',
      html: `
<p>Descriptions only go so far. Below is our own live demo, an ERP for a tyre distributor filled with sample data, switched to Australian dollars with a 10% tax rate and captured in a browser on 10 December 2026.</p>
<figure class="rwx-fig">
  <div class="rwx-devices two">
    <div class="rwx-dev desk"><img src="${IMG}au-erp-finance.webp" alt="ERP finance screen in a desktop browser showing sales, cost of goods, expenses and net profit for December, with a profit and loss statement" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}au-erp-phone.webp" alt="The same ERP dashboard on a phone, showing sales today, money to collect, money to pay and items in stock" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>The month's profit and loss on a laptop, and the owner's dashboard on a phone. Real screens of our demo with sample data, not a mock-up.</figcaption>
</figure>
<p>The profit and loss is not typed up at month end. It builds itself from every invoice, supplier bill and expense as they are entered, so the owner can check the month on a Tuesday afternoon, from the car park if need be.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}au-erp-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/erp-set-up-for-australia.mp4" type="video/mp4" />
  </video>
  <figcaption>About 33 seconds. It opens on an AI-made scene, then shows the real demo set to Australian dollars and 10% tax: finance, supplier bills, access by role and the phone view. Every screen after the opening is the working demo.</figcaption>
</figure>
<p>Two screens are worth a closer look, because they answer questions Australian buyers ask early.</p>
<figure class="rwx-pic">
  <img src="${IMG}au-erp-settings.webp" alt="ERP settings panel with the currency set to AUD Australian dollar and the sales tax rate set to 10 percent" width="1600" height="1000" loading="lazy" decoding="async" />
  <figcaption>Set up for Australia: Australian dollars, and a 10% tax rate added to new invoices. In a full build, each item and account carries its own GST code.</figcaption>
</figure>
<figure class="rwx-pic">
  <img src="${IMG}au-erp-team.webp" alt="Team and access screen listing three roles, owner, sales desk and warehouse, what each may do, and a log of every change with the person and the time" width="1600" height="1000" loading="lazy" decoding="async" />
  <figcaption>Who can see what: three roles, each seeing only what the job needs, and a log of every change. This is the practical side of keeping personal and financial information safe.</figcaption>
</figure>
<p>Try it yourself: <a href="/demo/tyre-erp/">open the live demo</a>. There is no sign-up, and the sample data starts again every time you reload.</p>`,
    },
    {
      id: 'compare', toc: 'Four kinds compared', h2: 'Which kind of ERP suits an Australian business?',
      html: `
<p>The real choice is between kinds of system, not between brand names. Each kind suits a different business.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col"></th><th scope="col">Large subscription suite</th><th scope="col">Industry ERP</th><th scope="col" class="us">Custom-built ERP</th><th scope="col">Accounting software with add-ons</th></tr></thead>
<tbody>
<tr><th scope="row">Suits</th><td>Many staff, standard processes, several entities</td><td>A business that matches one trade closely</td><td class="us">A business whose way of working sets it apart</td><td>A small team with simple stock</td></tr>
<tr><th scope="row">GST, BAS and STP</th><td>Usually built in for Australia; check the local edition</td><td>Depends on the vendor's Australian base</td><td class="us">Written into the scope and tested on your own data</td><td>Strong on GST and BAS; operations rely on add-ons</td></tr>
<tr><th scope="row">Fit to your process</th><td>You change to fit it; settings close some gaps</td><td>Close from day one if the trade matches</td><td class="us">Built around how you already work</td><td>Each add-on works its own way</td></tr>
<tr><th scope="row">How you pay</th><td>Per user per month, plus a partner to set it up</td><td>Per user per month</td><td class="us">A scope and cost agreed in writing before work starts</td><td>Low monthly fees, plus a fee for each add-on</td></tr>
<tr><th scope="row">Where data lives</th><td>Ask which country hosts your edition</td><td>Ask; small vendors vary</td><td class="us">Hosted where you choose, written into the agreement</td><td>Set by each app separately</td></tr>
<tr><th scope="row">Main risk</th><td>Paying for modules you never switch on</td><td>A small vendor that stops investing</td><td class="us">It depends on the team; check their live work first</td><td>Data spread across apps that disagree</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>We build the third kind. If one of the other three fits your business better, we will tell you so.</p>`,
    },
    {
      id: 'questions', toc: '12 questions to ask', h2: 'What should you ask before you choose an ERP?',
      html: `
<p>Take this list to every demo. A supplier who answers all twelve in writing has nothing to hide.</p>
<ol class="rwx-checks">
<li><strong>Show me a GST-free sale and a taxable sale on the same invoice.</strong><span>Then show me where each lands on the BAS report.</span></li>
<li><strong>Which payroll does this work with, and is it STP Phase 2 enabled?</strong><span>If the ERP does payroll itself, ask to see one pay run reported.</span></li>
<li><strong>How is super recorded for each payday?</strong><span>Since 1 July 2026 super is due with every pay run, so it must not wait for the quarter.</span></li>
<li><strong>Who keeps award rates up to date?</strong><span>A named person or a named system, and how quickly a change reaches the next pay run.</span></li>
<li><strong>Can it send and receive Peppol e-invoices?</strong><span>If not today, is it planned, and through which accredited access point?</span></li>
<li><strong>In which country is our data stored, and who can reach it?</strong><span>Include backups and support staff, not only the main servers.</span></li>
<li><strong>What happens if there is a data breach?</strong><span>Who tells you, how fast, and who helps you decide whether it must be reported.</span></li>
<li><strong>Can each person see only what their job needs?</strong><span>A login per person, limits per role, and a log of every change.</span></li>
<li><strong>How do our old records come across, and who checks them?</strong><span>Opening balances, open invoices and stock counts must match on day one.</span></li>
<li><strong>How do we get all our data out?</strong><span>The format, the time it takes, and what happens if we stop being a customer.</span></li>
<li><strong>What is the full cost over three years?</strong><span>Setup, users, add-ons, data moving, training and changes, on one page.</span></li>
<li><strong>Who answers when it breaks, and in which hours?</strong><span>A named contact and reply times in Australian business hours, including Perth if you have staff there.</span></li>
</ol>
<p class="rwx-hint">The demo above answers questions 8 and 10 on screen. Ask us the other ten.</p>`,
    },
    {
      id: 'not-yet', toc: 'When you do not need one', h2: 'When do you not need ERP software yet?',
      html: `
<p>An ERP is a big step, and it is not always the right one. You can probably wait if:</p>
<ul>
<li><strong>You sell services only</strong> and hold no stock, and your accounting software already handles quotes, invoices and payroll well.</li>
<li><strong>One or two people do everything,</strong> and nothing is typed twice.</li>
<li><strong>Your processes are about to change,</strong> for example a new warehouse or a merger. Settle the new way of working first, then build the system around it.</li>
</ul>
<p>Waiting is cheaper than an ERP nobody uses. When the signs in the first section start to pile up, come back to the checklist.</p>`,
    },
    {
      id: 'cost', toc: 'What moves the cost', h2: 'What moves the cost of an ERP in Australia?',
      html: `
<p>Two businesses with the same headcount can need very different systems, so any single figure in a guide would mislead you. The useful thing is the list of what moves the number, so you can read every quote line by line:</p>
<ul>
<li><strong>Users and roles.</strong> How many people log in, and how many only need to look.</li>
<li><strong>Modules.</strong> Finance only, or stock, purchasing, production, jobs and service as well.</li>
<li><strong>Payroll.</strong> Done inside the ERP, or linked to an STP-enabled payroll system.</li>
<li><strong>Entities and sites.</strong> Several companies, warehouses or states add setup and reporting.</li>
<li><strong>Connections.</strong> Your bank feed, online store, freight carriers, payroll and e-invoicing access point.</li>
<li><strong>Old records.</strong> How many years come across, and how clean they are.</li>
<li><strong>Your documents.</strong> Tax invoices, pick slips and delivery dockets laid out your way.</li>
<li><strong>Training and support.</strong> How your team learns it, and who is on call afterwards.</li>
</ul>
<p>Ask for each line separately and for the three-year total. A low monthly fee with five paid add-ons can cost more than a higher fee with everything included. Our guide on <a href="/blog/how-to-choose-erp-software.html">how to choose ERP software</a> goes further.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work with you', h2: 'How an ERP project runs with us from Kochi',
      html: `
<p>TechAuditPros is a software development, web design and digital marketing company in Kochi, Kerala, India. Our custom ERP is called TAP ERP, and we work with Australian businesses online. We have built it for a tyre distributor and for a shipyard, and we have versions for construction and automotive businesses.</p>
<ol class="rwx-steps">
<li><strong>Start with a message</strong>Press Start a Project, message us on WhatsApp or book a Google Meet call.</li>
<li><strong>We map how you run</strong>Orders, stock, purchasing, GST, payroll links, and who does what today.</li>
<li><strong>Scope and cost in writing</strong>You read what will be built and what it costs before any work begins.</li>
<li><strong>You watch it take shape</strong>Screens are shown as they are built, and you tell us what to change.</li>
<li><strong>Your records move in, then go-live</strong>Spreadsheets and existing records come across, and your team is trained on the finished system.</li>
<li><strong>We stay with you</strong>Changes, new parts and fixes as the business grows.</li>
</ol>
<p>About the clock: Sydney and Melbourne are 4 hours 30 minutes ahead of Kochi in winter and 5 hours 30 minutes ahead in summer; Brisbane stays 4 hours 30 minutes ahead all year, and Perth 2 hours 30 minutes. Sydney's afternoon is Kochi's morning, so calls are easiest after lunch in Sydney, and work you send at the end of your day is under way while you sleep.</p>
<p>The service is described on our <a href="/au/erp/">ERP page for Australian businesses</a> and on the main <a href="/erp-software/">ERP software</a> page. The shipyard project is written up in <a href="/results/viraat-marine-erp/">our results</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'See your whole business on one screen.', text: 'Tell us how your business runs today. We will reply by email or WhatsApp and help you take the next step.' },

  faq: [
    { q: 'What is ERP software?', a: 'ERP software is business management software that keeps accounts, stock, orders, purchasing and reporting in one system, so a sale entered once updates the stock count and the books together. ERP stands for enterprise resource planning.' },
    { q: 'Is an ERP system the same as ERP software?', a: 'Yes. "ERP software" is the product you buy or have built, and "ERP system" is the same thing once it is set up and running in your business. Search engines and suppliers use both names for the same thing.' },
    { q: 'Does ERP software handle GST and the BAS in Australia?', a: 'A good one does. It should apply the right GST code to every sale and purchase line, including GST-free and input-taxed items, and produce the figures for your business activity statement for any period, with the invoices behind each number.' },
    { q: 'Does an ERP report payroll through Single Touch Payroll?', a: 'Either the ERP runs payroll itself and reports through STP Phase 2, or it connects to an STP-enabled payroll system. Ask the supplier which one, and ask to see a pay run reported.' },
    { q: 'What changed for employers with Payday Super?', a: 'Since 1 July 2026 employers pay super with each payday instead of each quarter, calculated at 12% of qualifying earnings and reported through STP. Your ERP or payroll system should record super for every pay run.' },
    { q: 'Can our ERP data be stored outside Australia?', a: 'It can, but you stay accountable. Under Australian Privacy Principle 8, a business covered by the Privacy Act remains responsible for personal information it sends overseas. Ask where data and backups are stored and who can reach them, and put it in the agreement.' },
    { q: 'Does a small business in Australia need an ERP?', a: 'Not always. A services business with no stock and simple payroll often does well with accounting software. An ERP starts to pay when orders are typed twice, stock counts disagree, or the BAS takes days to prepare.' },
    { q: 'Can I try an ERP before talking to anyone?', a: 'Yes. Our tyre distributor ERP is open as a live demo on this site. You can switch it to Australian dollars and a 10% tax rate, click through the dashboard, stock, invoices and finance, and see access by role, with sample data and no sign-up.' },
    { q: 'Does TechAuditPros have an office in Australia?', a: 'No. TechAuditPros is based in Kochi, Kerala, India, and runs Australian projects online by Google Meet, WhatsApp and email. Sydney is 4 hours 30 minutes ahead of Kochi in winter and 5 hours 30 minutes in summer.' },
  ],

  video: {
    name: 'Run smarter: an ERP set up for an Australian business',
    description: 'A 33-second film. An AI-made opening scene shows a calm Australian warehouse running itself, then a working ERP set to Australian dollars and a 10% tax rate: the settings, profit and loss, supplier bills, access by role and the same system on a phone. The screens come from a live demo with sample data.',
    src: '/assets/videos/blog/erp-set-up-for-australia.mp4',
    poster: IMG + 'au-erp-video-poster.jpg',
    duration: 'PT33S',
    uploadDate: '2026-12-10T15:00:00+05:30',
  },

  related: [
    { tag: 'Service', url: '/au/erp/', title: 'ERP for Australian businesses' },
    { tag: 'Service', url: '/erp-software/', title: 'ERP software by TechAuditPros' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try the tyre distributor ERP demo' },
    { tag: 'Guide', url: '/blog/how-to-choose-erp-software.html' },
    { tag: 'Guide', url: '/blog/what-is-erp-software-plain-english.html' },
    { tag: 'Our work', url: '/results/viraat-marine-erp/', title: 'An ERP for a shipyard' },
  ],

  sources: [
    { label: 'Australian Taxation Office: Registering for GST', url: 'https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/registering-for-gst' },
    { label: 'Australian Taxation Office: How to report employment and tax information through STP Phase 2', url: 'https://www.ato.gov.au/businesses-and-organisations/hiring-and-paying-your-workers/single-touch-payroll/in-detail/single-touch-payroll-employer-reporting-guidelines/how-to-report-employment-and-tax-information-through-stp-phase-2' },
    { label: 'Australian Taxation Office: How Payday Super works', url: 'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/about-payday-super' },
    { label: 'Fair Work Ombudsman: Awards', url: 'https://www.fairwork.gov.au/employment-conditions/awards' },
    { label: 'Australian Taxation Office: About Peppol eInvoicing', url: 'https://www.ato.gov.au/businesses-and-organisations/einvoicing/about-peppol' },
    { label: 'Office of the Australian Information Commissioner: Read the Australian Privacy Principles', url: 'https://www.oaic.gov.au/privacy/australian-privacy-principles/read-the-australian-privacy-principles' },
    { label: 'Office of the Australian Information Commissioner: APP 8, cross-border disclosure of personal information', url: 'https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-8-app-8-cross-border-disclosure-of-personal-information' },
    { label: 'Office of the Australian Information Commissioner: Notifiable data breaches', url: 'https://www.oaic.gov.au/privacy/notifiable-data-breaches' },
    { label: 'Australian Taxation Office: Record keeping for business', url: 'https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/record-keeping-for-business' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one. The screens and the video show our own live ERP demo with sample data, set to Australian dollars and a 10% tax rate and captured on 10 December 2026. Australian rules are linked to their official sources above; this guide is not tax or legal advice.',
};
