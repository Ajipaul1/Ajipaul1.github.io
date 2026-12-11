'use strict';
// Target: "web design company" (Canada, 3.6K a month, difficulty 37, from the owner's keyword research).
// Page 1 of the approved Canada set of six; the pillar page that the other five lean on.
// Ranking pages read first (11 Dec 2026): a paid directory of Canadian web designers (about 120 words of intro above
// long listings with ratings, rate bands and project highlights), two Toronto agency home pages (one with a seven-phase
// process, an accessibility line, published starting prices and strong client proof; one with a six-stage FAQ, price
// ranges, timelines and case-study numbers) and a Toronto and Canada agency page with flat package prices.
// They do well at proof (reviews, awards, named clients), published price bands and a short process.
// None of them says what a small business should receive at each stage, how to tell good work from average work,
// how a project runs week by week, or which Canadian rules a site must respect: privacy and consent (PIPEDA), sign-up
// consent (CASL), Ontario's website accessibility rule, French for Quebec customers, or GST/HST on invoices. Privacy
// and French appear only as footer or menu links; none shows sample work made for the reader.
// What this page adds: a scope table (average work versus good work for strategy, content, design, build,
// accessibility, privacy, launch and care), checks a non-expert can run on any site, a sample website for a made-up
// Halifax bakery on desktop, tablet and phone, a film, six kinds of provider and what each suits, an eight-week
// project plan, the Canadian rules with exact quotes from official sources (OPC, ISED, Government of Ontario,
// Gouvernement du Quebec, CRA), launch and care after launch (Google Search Central), and what to get in writing.
// "How to choose" is one short paragraph that links to the existing 15-questions guide. No prices of ours, no
// Canadian office claim, no competitor names. Different from the other Canada pages in the set (choosing and
// scorecard; development and integrations; near me and bilingual; Calgary; ecommerce) and from the existing
// outsource-website-management-canada and how-to-choose-a-web-development-company posts.
const IMG = '/assets/images/blog/web-design-company-canada/';

module.exports = {
  url: '/blog/web-design-company-canada/',
  title: 'Web Design Company in Canada: What You Should Get | TechAuditPros',
  description: 'What a web design company in Canada should deliver for a small business: scope, a week-by-week plan, privacy, CASL, accessibility, French and a sample site.',
  h1: 'Web design company in Canada: what you should get, and how to spot good work',
  lede: 'Hiring a web design company is a bit like ordering a cake: everyone promises something lovely, and the difference shows in the details. This guide sets out what a Canadian small business should receive, from first call to the months after launch, the rules a good company builds in from day one, and simple checks that separate good work from average.',
  datePublished: '2026-12-11',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web design company in Canada, with a smiling baker at the counter of a small harbour-town bakery at dawn' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What should a web design company deliver?', 'Do I need a privacy policy?', 'Does CASL apply to my sign-up box?', 'Does my website need French?'],
  llms: 'what a web design company in Canada should deliver for a small business and how to tell good work from average: a scope table for strategy, content, design, build, accessibility, privacy, launch and care after launch, checks anyone can run on a finished site, a sample website for a made-up Halifax bakery (home page with the day\'s bakes, a celebration cake order-ahead page with pick-up times and an allergy note, a phone menu with call and directions), six kinds of provider and what each suits, an eight-week project plan, the Canadian rules a good company builds in (PIPEDA privacy and meaningful consent from the Office of the Privacy Commissioner, CASL sign-up consent from ISED, Ontario\'s website accessibility rule, French for Quebec customers, the GST/HST account number on invoices from the CRA), launch and care after launch (Google Search Central), what to ask for in writing, and how TechAuditPros works with Canadian businesses online from Kochi, India.',

  leadPic: { src: IMG + 'wdc-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'Illustration of a smiling baker in a flour-dusted apron at the counter of a small harbour-town bakery at dawn, looking down at a tablet, with fresh bread on the shelves and fishing boats in the harbour behind her',
    caption: 'An AI-made illustration: the bread is ready at dawn, and now the website is too. A sample site we made for a made-up Halifax bakery follows below.' },

  answerHtml: `
<p><span class="tag">Short answer</span>A good web design company in Canada delivers more than a pretty home page. For a small business you should receive a written plan, the words and photos sorted, designs you approve for phone and desktop, a site built on a private preview, accessibility testing, privacy notices and consent wording that fit Canadian law, a careful launch, and care after launch. Ask for each of these in writing, check that the domain and logins are in your name, and test any site the company has built with your own phone and keyboard.</p>`,

  sections: [
    {
      id: 'what-you-get', toc: 'What you should get', h2: 'What should a web design company in Canada deliver?',
      html: `
<p>Most quotes list "design, build, launch". That hides the parts that decide whether the site brings in customers. Here is the whole job, with what average work looks like next to good work, so you can see which column a proposal sits in.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Part of the job</th><th scope="col">Average work</th><th scope="col">Good work</th></tr></thead>
<tbody>
<tr><th scope="row">Strategy</th><td>Starts with colours and a template</td><td>Starts with your customers, the one action you want from them, and a written page list</td></tr>
<tr><th scope="row">Content</th><td>Leaves you to write every page alone</td><td>Plans the words and photos page by page, writes or edits them, and asks for your facts</td></tr>
<tr><th scope="row">Design</th><td>One desktop mockup to approve</td><td>Phone and desktop designs with your real words, approved before any build</td></tr>
<tr><th scope="row">Build</th><td>Built on the live address while you watch it break</td><td>Built on a private preview link, then moved live in one step</td></tr>
<tr><th scope="row">Accessibility</th><td>"We use an accessible theme"</td><td>Tested with a keyboard, zoom, contrast checks and a screen reader, against a named standard</td></tr>
<tr><th scope="row">Privacy and consent</th><td>A copied privacy page, a pre-ticked sign-up box</td><td>A notice that matches what your forms collect, and an unticked consent box with clear wording</td></tr>
<tr><th scope="row">Launch</th><td>Switches the domain and says goodbye</td><td>Redirects old pages, checks every form, sets up analytics and search tools, trains you</td></tr>
<tr><th scope="row">Care after launch</th><td>"Call us if something breaks"</td><td>A written plan for updates, backups, small changes and a monthly check</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>A cheaper quote is often the left-hand column with a nicer logo. A dearer one should show you the right-hand column in writing.</p>`,
    },
    {
      id: 'good-or-average', toc: 'Spot good work in minutes', h2: 'Six checks that show good work, even if you are not technical',
      html: `
<p>Ask for links to three live sites the company built for small businesses, then run these checks yourself. Each takes a minute and needs no special software.</p>
<ul class="rwx-checks">
<li><strong>The Tab key test</strong><span>On a computer, press Tab again and again. You should see a clear outline move through every link, button and form field, in a sensible order.</span></li>
<li><strong>The zoom test</strong><span>Zoom the browser to 200 per cent. Text should wrap and stay readable, with nothing cut off or overlapping.</span></li>
<li><strong>The thumb test</strong><span>On your phone, can you call, book or order with one thumb, without pinching or hunting for a menu?</span></li>
<li><strong>The form test</strong><span>Send a form with a field left empty. A good site says which field and how to fix it, in words, not only with a red border.</span></li>
<li><strong>The consent test</strong><span>Find a newsletter sign-up. The consent box should start unticked and say who will email you and that you can unsubscribe.</span></li>
<li><strong>The privacy test</strong><span>Is there a privacy link in the footer and near each form, and does the notice describe what that form actually collects?</span></li>
</ul>
<p>A company that passes all six on sites it built years ago is building these habits into every project, including yours.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a website for a Halifax bakery, on three screens',
      html: `
<p>To show the right-hand column in practice, we designed three screens for a made-up bakery on the Halifax waterfront, Demo Harbour Bakery. Nothing about it is real: the name, the bakes and the phone number are invented, and every screen carries a SAMPLE label.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wdc-desk.webp" alt="Sample home page for a made-up Halifax bakery on a desktop: the headline fresh bread and pastries out of the oven by 7, order ahead and see today's bakes buttons, an illustration of bread on a counter by the harbour, four of today's bakes with prices in Canadian dollars and how many are left, visiting hours, celebration cakes, and a weekly bake list sign-up with an unticked consent box" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wdc-tab.webp" alt="Sample order-ahead page for celebration cakes on a tablet: three cakes with sizes and prices, pick-up days and time slots with fully booked times greyed out, writing on the cake, a box for allergies or dietary needs with a note about the kitchen, an order summary to pay at pick-up, and a short line on how the phone number will be used" width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wdc-phone.webp" alt="The same sample bakery on a phone: today's bread menu with prices, a celebration cakes card with an order button, opening hours with today highlighted, and call and directions buttons fixed at the bottom" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Three screens of one sample site. Desktop: the home page with the day's bakes and an order-ahead button. Tablet: ordering a celebration cake with a pick-up time and an allergy note. Phone: a short menu, today's hours, and Call and Directions within reach of a thumb.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wdc-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-design-company-canada.mp4" type="video/mp4" />
  </video>
  <figcaption>A film of about 30 seconds. First an AI-made dawn scene: a baker in a small harbour-town bakery claps the flour from her hands, and it rises as a ribbon of golden light that circles her and drifts out of the open window over the harbour. The words on screen read &ldquo;Ready before sunrise.&rdquo; and &ldquo;Let the whole town find it.&rdquo; Next come the three sample screens, and our tagline closes it.</figcaption>
</figure>
<p>Look at the small decisions. Prices are shown in full before anyone orders. Fully booked pick-up times are greyed out instead of failing later. The allergy box says what the kitchen handles and promises a call, and the order page says why it asks for a phone number. The sign-up box on the home page starts unticked. None of this costs extra to design when it is planned from week one.</p>`,
    },
    {
      id: 'kinds-of-provider', toc: 'Kinds of provider', h2: 'Kinds of web design provider, and what each suits',
      html: `
<p>"Web design company" covers very different set-ups. None is right for everyone; the match matters more than the size.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Provider</th><th scope="col">Suits</th><th scope="col">Usually strong at</th><th scope="col">Ask about</th></tr></thead>
<tbody>
<tr><th scope="row">Independent designer</th><td>A clear, small site with a fixed scope</td><td>Visual design and a personal touch</td><td>Who covers holidays and illness; who writes the privacy wording</td></tr>
<tr><th scope="row">Small local studio</th><td>Owners who want to meet in person</td><td>Brand, design and local knowledge</td><td>Whether build and testing are done in-house</td></tr>
<tr><th scope="row">Full-service agency</th><td>Larger budgets, several decision-makers</td><td>Process, research, campaigns</td><td>Who actually works on your account, and minimum project size</td></tr>
<tr><th scope="row">Remote web design company</th><td>Owners happy to work by video call and chat</td><td>Design and build in one team, often with longer working hours across time zones</td><td>Meeting times, who you speak to, and how it handles Canadian rules</td></tr>
<tr><th scope="row">Marketing agency that also builds sites</th><td>Businesses that mainly want ads and social media</td><td>Campaigns and content</td><td>Whether the site is built in-house or passed to someone else</td></tr>
<tr><th scope="row">Template builder you run yourself</th><td>Testing an idea on a tight budget</td><td>Speed to a first page</td><td>Your own hours, and what you can take with you if you leave</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Whichever you pick, the deliverables in the first table and the rules further down still apply. A small team can deliver the right-hand column; a large one can still hand you the left.</p>`,
    },
    {
      id: 'week-by-week', toc: 'Week by week', h2: 'How a small-business website project runs, week by week',
      html: `
<p>This is a realistic plan for a five-to-ten-page site such as the bakery's. Bigger sites add weeks; the order stays the same. The most common delay is waiting for words and photos, so start gathering them in week one.</p>
<ol class="rwx-steps">
<li><strong>Week 1: discovery and scope</strong>A call about your customers, goals and the one main action. You receive a written scope: pages, features, forms, accessibility target, and who owns what.</li>
<li><strong>Week 2: page plan and content</strong>A sitemap and a content plan saying who writes each page. You list what each form must collect, and why.</li>
<li><strong>Week 3: wireframes</strong>Plain layouts of the key pages, phone first. You approve the structure before any colour.</li>
<li><strong>Week 4: design</strong>Phone and desktop designs with your real words and a short style guide. You approve the look.</li>
<li><strong>Weeks 5 and 6: build</strong>The site is built on a private preview link. Forms, the privacy notice, consent wording and any French pages are drafted for your review.</li>
<li><strong>Week 7: testing</strong>Phones, browsers, keyboard, zoom, contrast, forms and speed. You place a test order and send a test sign-up yourself.</li>
<li><strong>Week 8: launch and training</strong>The domain is pointed, old addresses are redirected, analytics and search tools are set up, and you learn to change hours and prices.</li>
<li><strong>After launch: the first month</strong>A check two to four weeks later on forms, search tools and early visitor numbers, then the care plan begins.</li>
</ol>`,
    },
    {
      id: 'privacy-and-consent', toc: 'Privacy and CASL', h2: 'Canadian rules, part one: privacy and email consent',
      html: `
<p>A website that collects a name in a form is handling personal information, so Canada's privacy rules come into the project in week two, not the week before launch.</p>
<p><strong>Privacy (PIPEDA).</strong> The Office of the Privacy Commissioner of Canada says <q>PIPEDA applies to private-sector organizations across Canada that collect, use, or disclose personal information in the course of a commercial activity.</q> It adds that <q>Alberta, British Columbia and Quebec have their own private-sector privacy laws that have been deemed substantially similar to PIPEDA.</q> Its consent guidelines state: <q>Meaningful consent is an essential element of Canadian private sector privacy legislation.</q> They list key elements to emphasize, which a good company turns into the notice beside each form:</p>
<ul class="rwx-checks">
<li><strong><q>What personal information is being collected</q></strong><span>For the bakery: a name, a mobile number and an optional allergy note.</span></li>
<li><strong><q>With which parties personal information is being shared</q></strong><span>For example, the service that sends the "your cake is ready" text.</span></li>
<li><strong><q>For what purposes personal information is collected, used or disclosed</q></strong><span>To confirm the order and keep the cake safe, nothing else.</span></li>
<li><strong><q>Risk of harm and other consequences</q></strong><span>An allergy note can reveal health details, so ask only what is needed and do not keep it longer than the order.</span></li>
</ul>
<p>The guidelines also say <q>Information must be provided to individuals in manageable and easily-accessible ways (potentially including layers)</q>: a short line by the form, linked to the full privacy notice, as on the sample tablet screen.</p>
<p><strong>Email and text consent (CASL).</strong> A newsletter or a promotional text from a business is usually a commercial electronic message. Canada's anti-spam guidance from Innovation, Science and Economic Development Canada says <q>Express consent means someone has agreed (verbally or in writing) to receive a commercial electronic message from you.</q> It warns that <q>Implied consent is generally time-limited.</q> and that <q>If asked, senders should be ready to provide proof of this consent.</q> On leaving the list: <q>every unsubscribe request must be actioned within 10 business days or less.</q> So the sign-up box starts unticked and names your business, the site records when and where each person agreed, and every email carries a working unsubscribe link.</p>
<p class="rwx-hint">This is a plain-language checklist for working with a web design company, not legal advice. For your own situation, speak to a lawyer or the regulator.</p>`,
    },
    {
      id: 'access-french-tax', toc: 'Accessibility, French and tax', h2: 'Canadian rules, part two: accessibility, French and GST/HST',
      html: `
<p><strong>Accessibility in Ontario.</strong> The Government of Ontario says: <q>As of January 1, 2021, the AODA requires you to make all public websites accessible if you are either</q> a designated public sector organization or <q>a business or non-profit organization with 50 or more employees</q>. The standard is WCAG 2.0 Level AA, and <q>These requirements only apply to websites and web content published on a website after January 1, 2012.</q> A three-person bakery in Halifax is not covered by that rule, but building to the same standard costs little when planned early, and Ontario puts the benefit plainly: <q>Following these guidelines should make it easier for everyone to access your website and content.</q> Ask for the standard by name in your contract.</p>
<p><strong>French for customers in Quebec.</strong> The Gouvernement du Québec lists, among the obligations of businesses, to <q lang="fr">Respecter le droit des consommatrices et des consommateurs d'être informés et servis en français</q> (respect consumers' right to be informed and served in French) and to <q lang="fr">Rendre accessibles en français les catalogues, les publicités et les sites Web</q> (make catalogues, advertising and websites available in French). If you sell to consumers in Quebec, plan French pages from week one, with a company that can keep both languages in step.</p>
<p><strong>GST/HST on the company's invoices.</strong> The Canada Revenue Agency says <q>A supplier must include the GST/HST account number on receipts, invoices, contracts, or other business papers</q> when it supplies taxable goods or services of 100 Canadian dollars or more. Its online tool for confirming a number exists because <q>This will help ensure that your claims for input tax credits only include GST/HST charged by someone who is registered</q>. Ask every company whether it charges GST/HST, see it shown clearly on the quote, and confirm the number before you pay a first invoice.</p>
<p class="rwx-hint">This is general information to raise with your web design company, not legal or tax advice. A lawyer or an accountant can tell you how it applies to your business.</p>`,
    },
    {
      id: 'launch-and-care', toc: 'Launch and care', h2: 'Launch day, and the care that keeps a site working',
      html: `
<p>Getting found starts on launch day. Google Search Central keeps it simple: <q>You usually don't need to do anything except publish your site on the web.</q> It also says <q>Creating content that people find compelling and useful will likely influence your website's presence in search</q>, and sets expectations: <q>Every change you make will take some time to be reflected on Google's end.</q> So a good launch is careful rather than flashy.</p>
<ul class="rwx-checks">
<li><strong>Old addresses redirected</strong><span>Every page of your old site points to its new home, so links and bookmarks still work.</span></li>
<li><strong>Every form tested live</strong><span>A real order and a real sign-up, sent to the inbox that will receive them.</span></li>
<li><strong>Search and analytics set up</strong><span>Search tools verified and visitor numbers recording, in accounts owned by your business.</span></li>
<li><strong>Your business details consistent</strong><span>Name, phone, hours and area the same on the site and your other listings.</span></li>
<li><strong>A short training session</strong><span>You change today's bakes, hours and prices yourself, and keep the how-to notes.</span></li>
</ul>
<p>After launch, ask what the care plan covers each month: software updates, backups and a test restore, a check that forms still deliver, small content changes, and a yearly re-test of accessibility and privacy wording as your site grows. A website is closer to a shop front than a brochure: it needs regular sweeping.</p>`,
    },
    {
      id: 'in-writing', toc: 'Get it in writing', h2: 'What to ask a web design company to put in writing',
      html: `
<p>Most disputes come from things nobody wrote down. Before you sign, make sure the proposal or contract answers these points.</p>
<ol class="rwx-checks">
<li><strong>The full scope</strong><span>Pages, features, forms, languages and how many rounds of design changes.</span></li>
<li><strong>Who owns what</strong><span>Domain, hosting, content, design files and every login held in your business's name.</span></li>
<li><strong>The accessibility standard</strong><span>Named, for example WCAG 2.0 Level AA or a later version, and how it will be tested.</span></li>
<li><strong>Privacy and consent wording</strong><span>Who drafts the notice and consent text, and that you review it before launch.</span></li>
<li><strong>Launch tasks</strong><span>Redirects, form tests, search and analytics set-up, and training.</span></li>
<li><strong>The care plan</strong><span>What is included each month, response times, and how extra work is priced.</span></li>
<li><strong>Money</strong><span>Prices in Canadian dollars, the payment schedule, and whether GST/HST is charged, with the account number on invoices.</span></li>
<li><strong>If you part ways</strong><span>How you receive your files and logins, and how quickly.</span></li>
</ol>
<p>Comparing several companies before you sign? Our guide to <a href="/blog/how-to-choose-a-web-development-company.html">choosing a web development company, with 15 questions to ask</a>, covers the shortlist and the interview.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Canadian businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency based in Kochi, Kerala, India. We have no office in Canada. Canadian clients work with us online: video calls for the big decisions, WhatsApp and email for everything in between. In standard time Kochi is 9.5 hours ahead of Halifax and 10.5 hours ahead of Toronto and Montréal, one hour less while those cities are on daylight saving time. Vancouver no longer changes its clocks, so Kochi is 12.5 hours ahead of it all year. Our evening meets your morning, so a call can open your day, and the changes we make during ours are ready before your doors open.</p>
<p>After a first call you receive the plan and the price in writing. You approve the key screens before any building starts, then follow the build on a private preview link whenever you like. The domain, the hosting and every word and photo belong to your business. And because our team also writes software and runs search work, the same site can later take orders, accept bookings or connect to a full business system. More detail is on our <a href="/ca/website-development/">website design and development page for Canada</a> and the <a href="/website-design/">website design service</a> page. For getting found in search and AI answers, see <a href="/ca/seo-services/">SEO, AEO and GEO for Canada</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Your customers are already looking for you. Give them a website that welcomes them.', text: 'Tell us about your business and the customers you want to reach. We will reply by email or WhatsApp with a clear first step.' },

  faq: [
    { q: 'What does a web design company do for a small business?', a: 'It plans the site around your customers, organizes the words and photos, designs pages for phone and desktop, builds and tests the site, sets up privacy and consent wording, launches it carefully and looks after it afterwards. Check the quote for each one.' },
    { q: 'How long does a small business website take in Canada?', a: 'The plan in this guide runs over about eight weeks for a five-to-ten-page site: scope, page plan, wireframes, design, two weeks of build, testing, then launch. The most common delay is waiting for words and photos.' },
    { q: 'Does my website have to meet accessibility rules?', a: 'In Ontario, the Government of Ontario says the AODA requires businesses and non-profits with 50 or more employees to make public websites accessible, to WCAG 2.0 Level AA. Smaller businesses elsewhere are not covered by that rule, but building to the same standard helps every visitor.' },
    { q: 'Do I need a privacy notice on my website in Canada?', a: 'If your site collects names, emails or phone numbers for your business, privacy law will most likely apply. The Office of the Privacy Commissioner says PIPEDA applies to private-sector organizations that collect, use or disclose personal information in the course of a commercial activity. Its consent guidelines ask you to tell people what you collect, who it is shared with, why, and any risk of harm.' },
    { q: 'Can my newsletter sign-up box be ticked already?', a: 'Leave it unticked. Under Canada\'s anti-spam guidance, express consent means someone has agreed to receive your messages, so let the agreement be their own action. Keep a record of when and where they agreed, and act on every unsubscribe request within 10 business days.' },
    { q: 'Does my business website need to be in French?', a: 'If you sell to consumers in Quebec, the Gouvernement du Québec lists making websites available in French among business obligations. Outside Quebec it is a business choice; plan it in week one if you expect French-speaking customers.' },
    { q: 'Should a web design company charge GST/HST?', a: 'Ask each company whether it charges GST/HST. The Canada Revenue Agency says a supplier must include its GST/HST account number on invoices and other business papers for taxable supplies of 100 Canadian dollars or more, and you can confirm the number with the agency\'s online tool.' },
    { q: 'Is Demo Harbour Bakery a real business?', a: 'No. Demo Harbour Bakery is invented for this guide: we designed its three screens, labelled each one SAMPLE, drew its bakes as simple pictures and gave it a 555 phone number.' },
  ],

  video: {
    name: 'Fresh from the oven, now online: what a web design company in Canada should deliver',
    description: 'A 29-second film. An AI-made dawn scene inside a small harbour-town bakery, where a baker claps the flour from her hands and it rises as a ribbon of golden light that drifts out of the open window over the harbour, then a sample website we made for a made-up Halifax bakery on a desktop, a tablet and a phone, ending on the TechAuditPros tagline.',
    src: '/assets/videos/blog/web-design-company-canada.mp4',
    poster: IMG + 'wdc-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-11T10:00:00+05:30',
  },

  related: [
    { tag: 'Service', url: '/ca/website-development/', title: 'Website design and development for Canadian businesses' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
    { tag: 'Service', url: '/ca/seo-services/', title: 'SEO, AEO and GEO for Canadian businesses' },
    { tag: 'Guide', url: '/blog/how-to-choose-a-web-development-company.html', title: 'How to choose a web development company: 15 questions' },
    { tag: 'Guide', url: '/blog/web-design-company-near-me-usa/', title: 'Web design company near me: a US guide' },
    { tag: 'Canada', url: '/ca/toronto/', title: 'TechAuditPros for Toronto businesses' },
  ],

  sources: [
    { label: 'Office of the Privacy Commissioner of Canada: PIPEDA requirements in brief', url: 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda_brief/' },
    { label: 'Office of the Privacy Commissioner of Canada: Guidelines for obtaining meaningful consent', url: 'https://www.priv.gc.ca/en/privacy-topics/collecting-personal-information/consent/gl_omc_201805/' },
    { label: 'Innovation, Science and Economic Development Canada: Getting consent to send email (Canada\'s anti-spam legislation)', url: 'https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en/getting-consent-send-email' },
    { label: 'Government of Ontario: How to make websites accessible', url: 'https://www.ontario.ca/page/how-make-websites-accessible' },
    { label: 'Gouvernement du Québec: Obligations des commerces et des entreprises en matière de langue française (in French)', url: 'https://www.quebec.ca/culture/langue-francaise/exercer-droits-langue-francaise/obligations' },
    { label: 'Canada Revenue Agency: Confirming a GST/HST account number', url: 'https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-businesses/confirming-a-gst-hst-account-number.html' },
    { label: 'Google Search Central: SEO starter guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Demo Harbour Bakery is a made-up business; its sample home page, cake order page and phone menu were designed by us for this guide on 11 December 2026, its bakes are simple drawings, its phone number is a 555 number, and it shows no reviews. Canadian guidance is quoted from and linked to its official sources above; this guide is not legal or tax advice.',
};
