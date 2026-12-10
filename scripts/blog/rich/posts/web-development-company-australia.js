'use strict';
// Target: "web development company" (Australia, 1.9K a month, difficulty 16, from the owner's keyword research) with
// "website development company" (1.6K, 32). Post 6 of the approved Australia set; second of the website design posts.
// Ranking pages read first (10 Dec 2026): two paid directories of Australian web developers (long lists of firms with
// filters, review scores and hourly rate bands; one adds a general guide below the list). Neither explains what gets
// built, who owns the code, testing, handover or the Australian rules, and neither shows any sample work.
// What this page adds: what a web development company builds (design versus development, four kinds of build), a
// working sample web app for a made-up Melbourne removals company on phone, desktop and tablet, a film, how a build
// runs and what you should receive at each step, code ownership (Business Queensland), consumer guarantees for services
// (business.gov.au and the Queensland Government), website security (ASD's ACSC), launch testing (web.dev Core Web
// Vitals, W3C WCAG), a handover checklist and pricing models. No prices of ours, no Australian office claim, no
// competitor names. Different from the Brisbane post, which covers homepage design, reviews, privacy, spam and domains.
const IMG = '/assets/images/blog/web-development-company-australia/';

module.exports = {
  url: '/blog/web-development-company-australia/',
  title: 'Web Development Company: An Australian Hiring Guide | TechAuditPros',
  description: 'Hiring a web development company in Australia: what it builds, who owns the code, consumer and security rules, a sample web app and a handover checklist.',
  h1: 'Web development company in Australia: what it builds, and how to hire one well',
  lede: 'A web development company does more than make a website look good. It builds the parts that work: bookings, quotes, logins, payments and the connections between them. This guide shows an Australian business owner what that looks like in a working sample, how a build should run, who should own the code, which Australian rules protect you, and what you should hold in your hands on launch day.',
  datePublished: '2026-12-10',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web development company in Australia, with a smiling removalist checking new bookings on a tablet beside his truck' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What does a web developer build?', 'Who owns the code of my website?', 'How do I keep my website secure?', 'What should I get at handover?'],
  llms: 'how an Australian business can hire a web development company: the difference between web design and web development, four kinds of build (content-managed site, custom-coded site, web app or portal, online store), a sample booking web app for a made-up Melbourne removals company on phone, desktop and tablet, how a build runs and what to receive at each step, code and intellectual property ownership (Business Queensland: a contractor owns what it creates unless the contract says otherwise), consumer guarantees for services bought by a business under 100,000 Australian dollars (business.gov.au, Queensland Government), website security key actions from ASD\'s ACSC, launch testing with Core Web Vitals and WCAG, a handover checklist, pricing models, and how TechAuditPros works with Australian businesses online from Kochi, India.',

  leadPic: { src: IMG + 'wd-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'Illustration of a smiling removalist standing at the open back of a white moving truck full of boxes, reading a tablet, with gum trees and a red-brick house behind him',
    caption: 'An AI-made illustration: the bookings arrive on their own while he works. A sample web app we built follows below.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Hire a web development company on what it will build and hand over, not on its portfolio alone. Ask it to show a working sample of the kind of system you need, put the scope and price in writing, and test everything on a private preview before launch. In Australia, make sure the contract says your business owns the new code, design and content (Business Queensland notes that a contractor otherwise keeps it), that the developer follows ASD's website security advice, and that on launch day you hold the domain, hosting, code and every login.</p>`,

  sections: [
    {
      id: 'what-it-builds', toc: 'What it builds', h2: 'What does a web development company actually build?',
      html: `
<p>Design decides how a website looks and reads. Development makes it work. Many companies do both, but it helps to know which part you are paying for.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col"></th><th scope="col">Web design</th><th scope="col">Web development</th></tr></thead>
<tbody>
<tr><th scope="row">The question it answers</th><td>Is it clear and easy to use?</td><td>Does it work, every time, for everyone?</td></tr>
<tr><th scope="row">What you see</th><td>Layout, colours, words, photos</td><td>Forms that send, bookings that land, logins, payments</td></tr>
<tr><th scope="row">What you do not see</th><td>Research and wireframes</td><td>Code, database, hosting, security, backups, connections to other tools</td></tr>
<tr><th scope="row">How you judge it</th><td>Show it to five customers</td><td>Try to break it on a phone, then read the handover file</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Most projects fall into one of four kinds of build. Knowing which one you need keeps quotes comparable.</p>
<ul class="rwx-checks">
<li><strong>A content-managed website</strong><span>Pages you can edit yourself through an admin screen. Right for most service businesses that need to be found and contacted.</span></li>
<li><strong>A custom-coded website</strong><span>Built without a page builder, so it can be lean and very fast. Right when speed matters or the layout is unusual.</span></li>
<li><strong>A web app or portal</strong><span>Logins, bookings, quotes, job sheets and dashboards. Right when work actually runs through the website, like the sample below.</span></li>
<li><strong>An online store</strong><span>Products, cart, payments and stock. Online shops have their own needs, from payments to shipping, so treat them as a separate project.</span></li>
</ul>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a booking web app for a Melbourne removalist',
      html: `
<p>To show what development adds, we built a small web app for a made-up business, Demo Removals Co., in Melbourne. Customers book a move on their phone, the owner confirms it from a dashboard, and the crew works from a job sheet on a tablet. It is a sample made for this guide and is marked as one on every screen; the names and moves in it are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wd-desk.webp" alt="Sample owner dashboard on a desktop: counts of new online requests and moves this week, a table of today's moves with suburbs, crews and status, a new booking request with photos and a confirm and text button, and a list of texts sent automatically" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wd-tab.webp" alt="Sample crew job sheet on a tablet: the job time and customer, pick-up and delivery suburbs, a note about a piano and front steps, a checklist with two items ticked, a box for the customer's signature and a directions button" width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wd-phone.webp" alt="Sample booking form on a phone: moving from and to suburbs, home size chips with two bedrooms chosen, a row of days with Saturday picked, extras switched on and an estimate of about four to five hours" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>One booking, three screens. The customer's request on the phone appears on the owner's dashboard with photos and a suggested crew, and once confirmed it becomes the crew's job sheet. Nobody types it twice.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wd-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-development-company-australia.mp4" type="video/mp4" />
  </video>
  <figcaption>About 29 seconds. It opens on an AI-made scene of moving boxes floating out of a house and packing themselves into a truck, then shows the sample web app on a phone, a desktop and a tablet.</figcaption>
</figure>
<p>A design-only website would stop at a contact form. The development work is everything behind it: the booking rules, the dashboard, the texts, the crew view and the record of every job. When you talk to a web development company, ask it to show you something similar that it has built and let you click through it.</p>`,
    },
    {
      id: 'how-a-build-runs', toc: 'How a build runs', h2: 'How should a web development project run?',
      html: `
<p>Every company has its own words for the stages, but a well-run build looks like this. At each step you should receive something you can keep.</p>
<ol class="rwx-steps">
<li><strong>A discovery call</strong>How customers reach you today, what slows you down, and what the website must do. You receive a short written summary.</li>
<li><strong>A written scope and price</strong>Every page, feature and connection listed, with what is not included. You receive the scope, the price, the payment stages and the timeline.</li>
<li><strong>Design of the key screens</strong>The first screen on a phone and the main working screens, for your approval before any building starts.</li>
<li><strong>Build on a private preview</strong>A link only you can open, updated as the work goes, so nothing is a surprise at the end.</li>
<li><strong>Testing</strong>On real phones and browsers, with every form, booking and email tried. You receive the list of what was tested.</li>
<li><strong>Launch and handover</strong>The site goes live on your domain and you receive every login and file, as in the checklist further down.</li>
<li><strong>Care after launch</strong>Updates, backups and fixes, with a named contact and an agreed reply time.</li>
</ol>`,
    },
    {
      id: 'who-owns-the-code', toc: 'Who owns the code', h2: 'Who owns the code when a developer builds your website?',
      html: `
<p>Many owners assume that paying for a website means owning it. Business Queensland's guidance on intellectual property says otherwise: <q>In the absence of a contract to the contrary, a contractor or consultant will own the intellectual property that the contractor or consultant creates.</q> If the agreement says nothing, you may only have permission to use it. The same guidance says that if you expect to own it, <q>you must expressly provide for this in the engagement agreement.</q></p>
<p>So put these in writing before work starts:</p>
<ul class="rwx-checks">
<li><strong>New work becomes yours</strong><span>The code, design and content made for you pass to your business, usually once the final payment is made.</span></li>
<li><strong>A licence for the developer's own tools</strong><span>Developers reuse code they had before your project. That part usually stays theirs, with a licence for you to keep using it.</span></li>
<li><strong>Third-party items listed</strong><span>Themes, plugins, fonts, photos and paid services, each with who holds the licence and when it renews.</span></li>
<li><strong>Accounts in your business's name</strong><span>Domain, hosting, code repository, analytics and email services, with the developer added as a user, not as the owner.</span></li>
</ul>
<p class="rwx-hint">This is a checklist for talking to a developer, not legal advice. Have a lawyer read any contract you are unsure about.</p>`,
    },
    {
      id: 'consumer-guarantees', toc: 'Your consumer rights', h2: 'Do Australian consumer guarantees cover a website project?',
      html: `
<p>Often, yes. business.gov.au explains that your business has consumer rights when it buys goods or services to help run it that cost less than 100,000 Australian dollars. The Queensland Government lists the guarantees that services must meet:</p>
<ul class="rwx-checks">
<li><strong>Due care and skill</strong><span>The work must be done to an acceptable standard of care and skill.</span></li>
<li><strong>Fit for a specific purpose</strong><span>If you told the developer what the website must achieve, the work should be reasonably fit for that purpose.</span></li>
<li><strong>A reasonable time</strong><span>If no finish date was agreed, the service must be supplied within a reasonable time.</span></li>
</ul>
<p>The practical lesson is to write the purpose down. "Each booking request reaches our phone within a minute" or "customers can pay a deposit online" gives everyone a clear standard to build and test against. Your state's fair trading office can help if a project goes wrong.</p>`,
    },
    {
      id: 'security', toc: 'Security after launch', h2: 'How should your developer keep the website secure?',
      html: `
<p>The Australian Signals Directorate's Australian Cyber Security Centre (ASD's ACSC) gives four key actions for securing a business website. Ask any web development company who will do each one, and how often, once the site is live.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">ACSC key action</th><th scope="col">What to ask your developer</th></tr></thead>
<tbody>
<tr><th scope="row">Multi-factor authentication for administrator accounts</th><td>Will every admin login, including yours, need a second step such as an app code?</td></tr>
<tr><th scope="row">HTTPS, strong passwords and access controls</th><td>Does each person get their own login with only the access they need?</td></tr>
<tr><th scope="row">Regular backups, and software, devices and plugins kept up to date</th><td>How often are backups made, where are they kept, and when did you last restore one?</td></tr>
<tr><th scope="row">Review for suspicious activity and report incidents</th><td>Who watches the logs, and who calls whom if something looks wrong?</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>`,
    },
    {
      id: 'testing', toc: 'Testing before launch', h2: 'What should be tested before a website goes live?',
      html: `
<ul class="rwx-checks">
<li><strong>Real phones and browsers</strong><span>At least one iPhone, one Android phone and the main desktop browsers, not only the developer's own screen.</span></li>
<li><strong>Every form and booking, end to end</strong><span>Send a real request and check that it arrives where it should, with every field.</span></li>
<li><strong>Speed, measured</strong><span>Google's Core Web Vitals give clear targets: the main content should load within 2.5 seconds, the page should respond to a tap within 200 milliseconds, and the layout should barely shift (a score of 0.1 or less).</span></li>
<li><strong>Accessibility</strong><span>Checked against the Web Content Accessibility Guidelines at level AA: keyboard use, labels, contrast and headings.</span></li>
<li><strong>A backup restored</strong><span>A backup only counts once it has been restored successfully at least once.</span></li>
<li><strong>Tracking that counts enquiries</strong><span>Calls, forms and bookings recorded in your analytics, so you can see what the website brings in.</span></li>
</ul>`,
    },
    {
      id: 'handover', toc: 'Handover checklist', h2: 'The handover checklist: what you should hold on launch day',
      html: `
<ol class="rwx-checks">
<li><strong>The domain</strong><span>In your business's name, with the login and renewal date.</span></li>
<li><strong>The hosting account</strong><span>In your business's name and paid by you, or a written agreement if the developer hosts it.</span></li>
<li><strong>The code</strong><span>Access to the repository or a full copy of the files and database.</span></li>
<li><strong>Every admin login</strong><span>Your own logins, each with multi-factor authentication switched on.</span></li>
<li><strong>The list of licences</strong><span>Themes, plugins, fonts, photos and paid services, with who pays and when they renew.</span></li>
<li><strong>Where the backups live</strong><span>And how to ask for a restore.</span></li>
<li><strong>Short how-to notes</strong><span>How to change text and photos, and how to read the bookings or enquiries.</span></li>
<li><strong>Analytics and Search Console</strong><span>Both owned by your business account, with the developer added as a user.</span></li>
</ol>`,
    },
    {
      id: 'pricing', toc: 'How it is priced', h2: 'How web development is usually priced',
      html: `
<p>Directory listings show hourly rates that vary widely, which makes quotes hard to compare. The pricing model matters as much as the number.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Model</th><th scope="col">How it works</th><th scope="col">Good when</th><th scope="col">Watch for</th></tr></thead>
<tbody>
<tr><th scope="row">Fixed price</th><td>One price for a written scope</td><td>The scope is clear</td><td>What counts as a change, and what a change costs</td></tr>
<tr><th scope="row">Time and materials</th><td>Hours worked at an agreed rate</td><td>The scope will evolve</td><td>A weekly hours report and a cap you approve</td></tr>
<tr><th scope="row">Monthly care plan</th><td>A set fee for updates, backups and small changes</td><td>After launch</td><td>What is included, and the reply time</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Whichever model you choose, compare quotes against the same written scope, and ask what happens to your code and accounts if you stop paying for care.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Australian businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We do not have an Australian office; we work with Australian businesses online, by video call, WhatsApp and email. Australia's eastern states are four and a half to five and a half hours ahead of India, depending on daylight saving, so a Kochi morning overlaps an Australian afternoon.</p>
<p>Every project starts with a short call. We send a written scope and price, design the key screens for your approval, build on a private preview link, and test on real phones before launch. Your business owns the domain, hosting, code and content, and receives every login at handover. Because we build software as well as websites, a site can grow into bookings, quotes or a full business system later. More detail is on our <a href="/au/website-development/">website development page for Australia</a> and our <a href="/website-design/">website design service</a>; search work is covered on our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Ready for a website that books the work for you?', text: 'Tell us what your website needs to do. We will reply by email or WhatsApp and help you take the first step.' },

  faq: [
    { q: 'What does a web development company do?', a: 'It builds the working parts of a website or web app: forms, bookings, logins, payments, dashboards and connections to other tools, plus the hosting, security and backups behind them. Many also design the site.' },
    { q: 'What is the difference between web design and web development?', a: 'Design decides how a site looks and reads. Development makes it work: the code, database, forms, logins, speed and security. Most business websites need both.' },
    { q: 'Who owns the code when a developer builds my website?', a: 'Business Queensland\'s guidance says that without a contract to the contrary, a contractor owns the intellectual property it creates. If you expect to own the code, design and content, the agreement must say so.' },
    { q: 'Do consumer guarantees apply when my business hires a web developer?', a: 'business.gov.au explains that a business has consumer rights when it buys goods or services to help run it that cost less than 100,000 Australian dollars. Services must be delivered with due care and skill, be fit for a purpose you made known, and be supplied within a reasonable time if no date was agreed.' },
    { q: 'How do I keep my website secure after launch?', a: 'ASD\'s ACSC advises multi-factor authentication for administrator accounts, HTTPS with strong passwords and access controls, regular backups with software and plugins kept up to date, and watching for suspicious activity. Agree in writing who does each.' },
    { q: 'How fast should a business website be?', a: 'Google\'s Core Web Vitals targets are a main content load within 2.5 seconds, a response to taps within 200 milliseconds and a layout shift score of 0.1 or less.' },
    { q: 'Should I hire an Australian developer or a remote team?', a: 'Both can work well. A local team can meet in person; a remote team can offer a wider mix of skills. Either way, check live work you can click through, the written scope, who owns what and how you will communicate.' },
    { q: 'Is Demo Removals Co. a real business?', a: 'No. It is a made-up Melbourne removals company we built a sample web app for, to show the points in this guide. It is marked as a sample on every screen and its names and moves are invented.' },
  ],

  video: {
    name: 'Now it books itself: web development for Australian businesses',
    description: 'A 29-second film. An AI-made opening scene shows moving boxes floating out of a house on a leafy Australian street and packing themselves into a truck while a removalist smiles at his tablet, then a sample booking web app we built for a made-up Melbourne removals company on a phone, a desktop and a tablet.',
    src: '/assets/videos/blog/web-development-company-australia.mp4',
    poster: IMG + 'wd-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-10T23:00:00+05:30',
  },

  related: [
    { tag: 'Service', url: '/au/website-development/', title: 'Website development for Australian businesses' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO' },
    { tag: 'Guide', url: '/blog/web-design-company-brisbane/', title: 'Web design company in Brisbane: a buyer\'s guide' },
    { tag: 'Guide', url: '/blog/cloud-erp-australia/', title: 'Cloud ERP in Australia: what to check' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try our ERP demo' },
  ],

  sources: [
    { label: 'business.gov.au: Australian Consumer Law and your business', url: 'https://business.gov.au/legal/fair-trading/australian-consumer-law-and-your-business' },
    { label: 'Queensland Government: Consumer guarantees for services', url: 'https://www.qld.gov.au/law/your-rights/consumer-rights-complaints-and-scams/buying-products-and-services/guarantees-warranties-refunds/consumer-guarantees-for-services' },
    { label: 'Business Queensland: Ownership of intellectual property created by your employees and contractors or consultants', url: 'https://www.business.qld.gov.au/running-business/risk/ip/ip-kit/browse-ip-topics/ownership-of-intellectual-property-created-by-your-employees-and-contractors-or-consultants' },
    { label: 'ASD\'s ACSC (cyber.gov.au): Secure your website', url: 'https://www.cyber.gov.au/guidance/secure-your-website' },
    { label: 'Google web.dev: Web Vitals', url: 'https://web.dev/articles/vitals' },
    { label: 'W3C: Web Content Accessibility Guidelines (WCAG) overview', url: 'https://www.w3.org/WAI/standards-guidelines/wcag/' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Demo Removals Co. is a made-up business; its sample web app was built by us for this guide on 10 December 2026, and its names and moves are invented. Australian rules are linked to their official sources above; this guide is not legal advice.',
};
