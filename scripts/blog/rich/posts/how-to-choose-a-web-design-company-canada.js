'use strict';
// Target: question searches in Canada: "how to choose a web design company" (title, h1, first paragraph, description),
// "how to pick a web design company" (first h2, FAQ) and "which web design company" (h2, FAQ).
// Page 3 of the approved Canada set of six: the decision guide, built around a proposal scorecard.
// Ranking pages read first (11 Dec 2026): a Toronto agency guide of about 2,300 words (price bands, an unweighted
// table of agency versus solo designer versus offshore team, what a proposal should hold, red flags, reviews and
// references, ownership); a second Toronto agency guide of about 4,500 words (privacy, anti-spam, accessibility and
// French named but not linked or quoted, price bands, local versus offshore, questions and six red flags, then a
// section selling itself); a step-by-step article of about 3,000 words on a developer blog (needs, portfolios, budget,
// accessibility, contracts, red flags; no table at all); and a paid directory with listings and ratings.
// They do well at price bands, lists of questions, red flags and telling the reader to check portfolios and references.
// None gives a way to turn three proposals into a decision: no weighted scorecard, no worked example, no sample of
// what a good answer sounds like, no way to confirm the company exists in an official register, nothing on why one
// quote shows GST/HST and another does not, and no official source quoted word for word.
// What this page adds: a numbered seven-step answer, a one-page brief, seven first-call questions with good and weak
// answers, a proposal scorecard (three gates, seven criteria weighted to 100, what a low, middle and high score looks
// like), a worked example with three made-up proposals (46, 82 and 70 out of 100), a sample scorecard tool for a
// made-up Saskatoon landscaper on desktop, tablet and phone, a film, review checks quoted from the Competition Bureau,
// the federal corporation search and Canada's Business Registries (Corporations Canada), domain ownership (CIRA),
// assignment versus licence (CIPO), fair price comparison with the small-supplier rule and input tax credits (CRA),
// seven red flags, and a table by business type (trades, shops, clinics, restaurants, professional services).
// No prices of ours, no Canadian office claim, no competitor or brand names. Different from page 1 (what a company
// delivers, eight-week plan, six one-minute checks), page 2 (development), page 4 (near me, bilingual) and from the
// existing how-to-choose-a-web-development-company post (15 questions, speed and search, five-year total).
// Time zones: Vancouver is left out on purpose (British Columbia stopped changing its clocks in March 2026).
const IMG = '/assets/images/blog/how-to-choose-a-web-design-company-canada/';

module.exports = {
  url: '/blog/how-to-choose-a-web-design-company-canada/',
  title: 'How to Choose a Web Design Company in Canada | TechAuditPros',
  description: 'How to choose a web design company in Canada: seven steps, first-call questions, a weighted proposal scorecard, review and registry checks, contract terms.',
  h1: 'How to choose a web design company in Canada: seven steps and a proposal scorecard',
  lede: 'Three proposals arrive. One is cheap, one is polished, one simply feels right, and no two can be compared line by line. This guide gives a Canadian owner a method to start this week: one brief, three companies, a scorecard that turns impressions into numbers, and the checks that protect you before you sign.',
  datePublished: '2026-12-11',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'How to choose a web design company in Canada, with a woman in a prairie wheat field at sunset reaching up to a giant glowing paper lantern' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'How do I score a web design proposal?', 'What should I ask on the first call?', 'Who should own my domain name?', 'Why does one quote show no GST/HST?'],
  llms: 'how to choose a web design company in Canada, as a decision guide a small-business owner can start this week: a numbered seven-step method (one-page brief, shortlist of three, same brief to each, score the proposals, check the proof, check the contract, decide), what goes in the brief, seven first-call questions with what a good and a weak answer sound like, a proposal scorecard with three gates and seven criteria weighted to 100 (fit with the brief, proof, plan and people, words photos and design, ownership and contract, care after launch, three-year price) and what a low, middle and high score looks like, a worked example with three made-up proposals scoring 46, 82 and 70, a sample scorecard tool for a made-up Saskatoon landscaping company, how to read online reviews (Competition Bureau Canada), how to confirm a company exists (Corporations Canada federal search and Canada\'s Business Registries), who should register the domain (CIRA), assignment versus licence of the design (Canadian Intellectual Property Office), comparing prices fairly including the GST/HST small-supplier rule and input tax credits (Canada Revenue Agency), seven red flags, which kind of company suits trades, shops, clinics, restaurants and professional services, and how TechAuditPros works with Canadian businesses online from Kochi, India.',

  leadPic: { src: IMG + 'htc-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in a work jacket standing in a golden prairie wheat field at sunset, reaching up to an enormous glowing paper lantern while two more lanterns drift away in the sky',
    caption: 'An AI-made picture, taken from our short film: three big choices in the sky, and one that comes to you. A sample scorecard we filled in for a made-up Saskatoon landscaper follows below.' },

  answerHtml: `
<p><span class="tag">Short answer</span>How to choose a web design company in Canada, in seven steps:</p>
<ol>
<li>Write a one-page brief: your customers, your goal, the pages you need and a budget range.</li>
<li>Shortlist three companies whose live work you like.</li>
<li>Send the same brief to each, with the same deadline.</li>
<li>Score the proposals side by side on a weighted scorecard out of 100.</li>
<li>Check the proof: live sites, two references, reviews and an official business register.</li>
<li>Check the contract: the site, the domain and the content in your name.</li>
<li>Decide, tell all three, and keep the scorecard.</li>
</ol>`,

  sections: [
    {
      id: 'seven-steps', toc: 'Seven steps', h2: 'How to pick a web design company: seven steps you can start this week',
      html: `
<p>Choosing well has less to do with finding the "best" company than with running a fair contest. The first three steps fit into this week; proposals usually come back the week after.</p>
<ol class="rwx-steps">
<li><strong>Write a one-page brief</strong>Who your customers are, what the site must do and what you can spend.</li>
<li><strong>Build a shortlist of three</strong>Ask owners you trust, read the footer credit on local sites you admire, and search your trade with your city. Three is enough to compare.</li>
<li><strong>Send the same brief to each</strong>Same page, same day, same deadline. Different briefs bring back proposals nobody can compare.</li>
<li><strong>Score the proposals side by side</strong>One row at a time, before you look at any total.</li>
<li><strong>Check the proof</strong>Live sites on your own phone, two references, the reviews and an official business register.</li>
<li><strong>Check the contract</strong>Who owns the site, the domain and the content, and what happens if you part ways.</li>
<li><strong>Decide, and tell all three</strong>Thank the other two and file the scorecard. A year from now it will remind you why.</li>
</ol>
<p>For what a company should hand over at each stage, see <a href="/blog/web-design-company-canada/">what a web design company in Canada should deliver</a>.</p>`,
    },
    {
      id: 'one-page-brief', toc: 'The one-page brief', h2: 'The one-page brief that every company should receive',
      html: `
<p>A brief is a plain letter, not a technical document. Its job is to let three strangers quote for the same work, so keep it to one page.</p>
<ul class="rwx-checks">
<li><strong>Your business in three lines</strong><span>What you sell, where you work and why customers choose you.</span></li>
<li><strong>Your customers</strong><span>Who they are and what they want from the site: a quote, a booking, a menu.</span></li>
<li><strong>One main goal</strong><span>For example, "more quote requests for spring clean-ups".</span></li>
<li><strong>Pages and must-haves</strong><span>A rough page list, plus essentials such as a booking form or French pages.</span></li>
<li><strong>What you already have</strong><span>Domain, logo, photos, text, and who holds each login today.</span></li>
<li><strong>Budget range and deadline</strong><span>A range in Canadian dollars and a date. Hide the budget and you receive three guesses.</span></li>
<li><strong>How to reply</strong><span>The price with taxes shown, what is included, yearly costs, who does the work, and two references.</span></li>
<li><strong>How you will decide</strong><span>Say you are comparing three companies on a scorecard, and list the criteria.</span></li>
</ul>
<p>When each company answers the same questions in the same order, scoring becomes one evening's job.</p>`,
    },
    {
      id: 'first-call', toc: 'First-call questions', h2: 'Questions to ask on the first call, and what a good answer sounds like',
      html: `
<p>Book 30 to 40 minutes with each company and ask the same seven questions. Listen for names, dates and examples; warmth is pleasant, but you cannot score it.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Your question</th><th scope="col">A good answer sounds like</th><th scope="col">A weak answer sounds like</th></tr></thead>
<tbody>
<tr><th scope="row">What did you take from our brief, and what would you change?</th><td>Your goal in their own words, and one idea of yours challenged, with a reason</td><td>A pitch that would suit any business</td></tr>
<tr><th scope="row">Who designs it, and who will I talk to each week?</th><td>Names, and the designer joins this call or the next</td><td>"Our team will handle everything"</td></tr>
<tr><th scope="row">Can you show me a site for a business like ours, on your phone?</th><td>A live site opened there and then, and the thinking behind it</td><td>Screenshots sent later</td></tr>
<tr><th scope="row">Who writes the words and sorts the photos?</th><td>A clear split: what they write, what you supply, and by when</td><td>"Just send us your content"</td></tr>
<tr><th scope="row">Whose name goes on the domain and the accounts?</th><td>"Yours. We will help you set them up."</td><td>"We look after all of that for you"</td></tr>
<tr><th scope="row">What will we pay in years two and three?</th><td>A yearly list: care plan, hosting, domain and licences, taxes shown</td><td>"We can discuss that later"</td></tr>
<tr><th scope="row">If we stop halfway, what do we keep?</th><td>Everything you have paid for, handed over within a stated number of days</td><td>A cancellation fee nobody mentioned</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe sideways to see every column.</p>
<p>Write a short note under each answer straight after the call; the notes become your scores. For speed, search and upkeep, see our <a href="/blog/how-to-choose-a-web-development-company.html">15 questions for a web development company</a>.</p>`,
    },
    {
      id: 'scorecard', toc: 'The proposal scorecard', h2: 'The proposal scorecard: seven criteria, weighted to 100',
      html: `
<p>Start with three gates. A company that fails one is out, however charming its proposal: it appears in an official business register, the domain, content and files will be in your name, and the quote says plainly how GST/HST applies.</p>
<p>Then score what is left. Give each criterion 1 to 5, multiply by the weight and divide by 5, for a total out of 100.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Criterion</th><th scope="col">Weight</th><th scope="col">Low score (1)</th><th scope="col">Middle score (3)</th><th scope="col">High score (5)</th></tr></thead>
<tbody>
<tr><th scope="row">Fit with your brief</th><td>20</td><td>A stock pitch; your goal is missing</td><td>Your goal is mentioned; the plan is generic</td><td>The brief answered point by point, and improved</td></tr>
<tr><th scope="row">Proof</th><td>15</td><td>Screenshots only; no references</td><td>Live sites, none like yours; one reference</td><td>Live sites like yours, two references who answer, balanced reviews</td></tr>
<tr><th scope="row">Plan and people</th><td>10</td><td>"Four to six weeks", no steps</td><td>Steps listed, without dates or names</td><td>Steps, dates, your approval points and named people</td></tr>
<tr><th scope="row">Words, photos and design</th><td>15</td><td>A template with your logo added</td><td>A custom design, desktop first; you write everything</td><td>Phone-first designs using your real words, with writing help</td></tr>
<tr><th scope="row">Ownership and contract</th><td>15</td><td>They hold the domain and accounts</td><td>The content is yours; domain and files are unclear</td><td>Domain, content, files and logins yours in writing, with exit terms</td></tr>
<tr><th scope="row">Care after launch</th><td>10</td><td>"Call us if it breaks"</td><td>A monthly plan with a vague list</td><td>A written plan: updates, backups, small changes, response times</td></tr>
<tr><th scope="row">Three-year price</th><td>15</td><td>Far above your range, or extras and taxes unknown</td><td>Inside your range; yearly costs listed</td><td>The best three-year value for the same scope, every cost and tax listed</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe sideways to see every column.</p>
<p>The weights are a starting point: a clinic may move points from price to ownership, a shop with weekly stock changes to care after launch. Fix them before you open the first proposal, so that a favourite cannot bend them.</p>`,
    },
    {
      id: 'see-it', toc: 'See it scored', h2: 'See it: three proposals scored for a Saskatoon landscaper',
      html: `
<p>To show the scorecard at work, we built a small sample tool and filled it in for a made-up business, Demo Prairie Landscaping of Saskatoon, Saskatchewan. The business, the proposals and every score are invented, the companies are simply A, B and C, and each screen carries a SAMPLE label.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}htc-desk.webp" alt="Sample proposal scorecard for a made-up Saskatoon landscaping company on a desktop: three columns for Company A, Company B and Company C, a row of three gates for registry, ownership and taxes, seven weighted criteria scored with dots and points, totals of 46, 82 and 70 out of 100, Company B highlighted as best fit, and side panels for the weights, why Company B leads, the three gates and a next step to call two references" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}htc-tab.webp" alt="Sample first-call checklist on a tablet for Company B: seven questions with tick boxes, six ticked and one still to ask, a typed note under each answer, labels of good, so-so and to ask, and a short impression written after the call" width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}htc-phone.webp" alt="Sample result on a phone: best fit Company B, 82 out of 100, bars comparing Company B at 82, Company C at 70 and Company A at 46, three reasons, a line saying Company B passed all three gates, and a Share with my partner button" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Three screens of one sample tool. Desktop: the scorecard, with gates, weights and totals. Tablet: the first-call checklist, with ticks and notes. Phone: the result, three reasons and a share button.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}htc-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/how-to-choose-a-web-design-company-canada.mp4" type="video/mp4" />
  </video>
  <figcaption>A short film, about 30 seconds long. First an AI-made scene: in a prairie wheat field at sunset, three enormous glowing paper lanterns float overhead, and the brightest one comes down to the owner's raised hand while a voice says "Big decisions feel heavy, until you see them clearly. Choose the team that lifts you up." Then the three sample screens and our tagline.</figcaption>
</figure>
<p>The points behind those screens:</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Criterion and weight</th><th scope="col">Company A</th><th scope="col" class="us">Company B</th><th scope="col">Company C</th></tr></thead>
<tbody>
<tr><th scope="row">Fit with the brief (20)</th><td>8</td><td class="us">20</td><td>12</td></tr>
<tr><th scope="row">Proof (15)</th><td>9</td><td class="us">12</td><td>15</td></tr>
<tr><th scope="row">Plan and people (10)</th><td>4</td><td class="us">6</td><td>8</td></tr>
<tr><th scope="row">Words, photos and design (15)</th><td>6</td><td class="us">12</td><td>12</td></tr>
<tr><th scope="row">Ownership and contract (15)</th><td>3</td><td class="us">15</td><td>9</td></tr>
<tr><th scope="row">Care after launch (10)</th><td>4</td><td class="us">8</td><td>8</td></tr>
<tr><th scope="row">Three-year price (15)</th><td>12</td><td class="us">9</td><td>6</td></tr>
<tr><th scope="row">Total (100)</th><td>46</td><td class="us"><strong>82</strong></td><td>70</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe sideways to see every column.</p>
<p>Company A had the lowest price and still came last: it meant to keep the domain in its own account, so it failed the ownership gate before a point was counted. Company C had the strongest proof and the highest price, in a proposal written for a far bigger business. Company B won with 82 out of 100 without topping every row; it lost points on price and on a plan with no approval dates, both easy to raise before signing. A scorecard does not decide for you. It shows where each proposal is thin, and gives your next call an agenda.</p>`,
    },
    {
      id: 'proof', toc: 'Check the proof', h2: 'Check the proof: reviews, references and the business register',
      html: `
<p><strong>Reviews.</strong> Star ratings are a start, not a verdict. The Competition Bureau of Canada explains why: <q>Companies may encourage their employees to post reviews, they might give customers incentives to leave positive reviews, and they can even hire a firm to post fake reviews for them.</q></p>
<ul class="rwx-checks">
<li><strong><q>When a company has only 5-star reviews, that’s a red flag.</q></strong><span>It adds: <q>Every company, no matter how good, is likely to have a few negative reviews.</q></span></li>
<li><strong><q>Read the 2-, 3- and 4-star reviews too.</q></strong><span>The middle reviews describe real projects: what ran late, what was put right.</span></li>
<li><strong><q>Be sure to look at reviews over a long period of time.</q></strong><span>Twenty glowing reviews inside one fortnight deserve a second look.</span></li>
<li><strong><q>Be cautious if you see the same buzz words coming up over and over again in reviews.</q></strong><span>Real clients use their own words.</span></li>
</ul>
<p><strong>References.</strong> The same alert ends with the step that matters most here: <q>Consider asking the company for references.</q> Ask for two clients of about your size, then phone them. What went wrong, and how was it handled? Do you hold your own domain and logins? Would you hire them again?</p>
<p><strong>Is the company real?</strong> Ask for the legal name behind the brand and look it up. Corporations Canada calls its online search <q>the source to confirm the existence of a corporation created under a federal corporate law</q>, and adds: <q>For corporations created under provincial/territorial laws, consult Canada’s Business Registries.</q> One caution from the same office: <q>Operational or trade names that are different from the legal names are not included in this database.</q> A sole proprietor, or a company outside Canada, may not appear in either search, so ask where it is registered and check that register. An entry shows that a business exists; it is not a recommendation.</p>`,
    },
    {
      id: 'contract', toc: 'Check the contract', h2: 'Check the contract: who owns the site, the domain and the content',
      html: `
<p>Most unhappy endings in web design come down to one question: when you leave, what leaves with you?</p>
<p><strong>The domain.</strong> The Canadian Internet Registration Authority (CIRA), which runs .CA, is blunt: <q>Always register the domain name yourself</q>. Its reason: <q>Don’t let third parties complete a registration on your behalf. If you part ways, this can become a problem.</q> A helpful company stays on a call while you register it in your own account, then asks for access.</p>
<p><strong>The design and the words.</strong> As our <a href="/blog/web-development-company-canada/">web development company guide</a> explains, the person you commission may own the copyright unless you agree otherwise in writing, so look for the right word. The Canadian Intellectual Property Office defines it: <q>An assignment is the transfer of some or all of your rights to another party.</q> A licence is different: it <q>gives another party permission to use your work under certain conditions, but you keep ownership and maintain your rights.</q> A contract that only licenses your own website to you leaves ownership with the company.</p>
<ol class="rwx-checks">
<li><strong>Domain registered by you</strong><span>Your business as registrant, your card, your login.</span></li>
<li><strong>An assignment, not only a licence</strong><span>Design, text and custom code assigned to your business on final payment.</span></li>
<li><strong>Accounts and licences in your name</strong><span>Hosting, visitor statistics, fonts and add-ons: who holds each one, and what it costs a year.</span></li>
<li><strong>Exit terms</strong><span>A full copy of the site and every login within a stated number of days.</span></li>
</ol>
<p class="rwx-hint">This is a plain-language checklist, not legal advice. Ask a lawyer about any clause you are unsure of.</p>`,
    },
    {
      id: 'prices-and-red-flags', toc: 'Prices and red flags', h2: 'How to compare web design prices fairly, and seven red flags',
      html: `
<p>Three prices can be compared only when they cover the same things over the same period.</p>
<ul class="rwx-checks">
<li><strong>Same scope</strong><span>Tick each line of your brief against each proposal. A lower price often means fewer pages.</span></li>
<li><strong>Three-year total</strong><span>The build, plus three years of care, hosting, domain and licences. CIRA puts a .CA domain at around 10 to 20 dollars a year.</span></li>
<li><strong>Taxes on their own line</strong><span>GST/HST, and any provincial sales tax, shown apart from the price.</span></li>
<li><strong>What triggers extra charges</strong><span>Extra pages, extra design rounds, rush work and the hourly rate for changes.</span></li>
</ul>
<p><strong>Why one quote may show no GST/HST.</strong> The Canada Revenue Agency's table for most businesses says that if you do not exceed the 30,000 Canadian dollar threshold over four consecutive calendar quarters, <q>You are a small supplier.</q> and <q>You do not have to register.</q> So a solo designer may properly quote without GST/HST while a larger company adds it. If your own business is registered, the tax matters less than it looks: as a registrant, the agency says, <q>you recover the GST/HST paid or payable on your purchases and expenses related to your commercial activities by claiming input tax credits</q>. Registered owners can compare prices before tax; everyone else should compare what they will really pay. For a company outside Canada, ask how tax applies and confirm with your accountant.</p>
<p class="rwx-hint">This is general information, not legal or tax advice. An accountant can tell you how GST/HST applies to your business.</p>
<p>Seven red flags, each worth a direct question:</p>
<ul>
<li>A price that is "only good until Friday".</li>
<li>Your domain registered in the company's account.</li>
<li>Screenshots instead of live sites.</li>
<li>Nothing but five-star reviews, all recent.</li>
<li>A proposal that never mentions your brief.</li>
<li>One lump sum, with no list of what it covers.</li>
<li>A promise of first place on search engines.</li>
</ul>`,
    },
    {
      id: 'which-company', toc: 'Which company fits you', h2: 'Which web design company is right for your kind of business?',
      html: `
<p>The scorecard stays the same for every trade. The weights and the must-haves change.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Your business</th><th scope="col">The site must do this well</th><th scope="col">Give extra weight to</th><th scope="col">Ask to see</th></tr></thead>
<tbody>
<tr><th scope="row">Trades and home services</th><td>Turn a phone visit into a call or a quote request</td><td>Fit and proof: sites that bring in calls for trades like yours</td><td>A quote form that works with one thumb</td></tr>
<tr><th scope="row">Shops</th><td>Show stock, hours and directions; perhaps sell online</td><td>Care after launch: who updates products and prices</td><td>A product added live while you watch</td></tr>
<tr><th scope="row">Clinics</th><td>Take appointment requests and treat personal details with care</td><td>Ownership: where form entries go, and who can read them</td><td>The booking steps, and the privacy wording beside them</td></tr>
<tr><th scope="row">Restaurants and cafés</th><td>Menu, hours and reservations, readable on a phone</td><td>Words, photos and design</td><td>A menu built as a real page, not a scanned image</td></tr>
<tr><th scope="row">Professional services</th><td>Earn trust and bring in enquiries</td><td>Words: clear writing about what you do</td><td>Staff pages and articles the company wrote or edited</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe sideways to see every column.</p>
<p>Two companies still level? Give each the same small paid task, such as a phone design of your home page, and score what comes back. If being close by matters, our guide to <a href="/blog/website-designer-near-me-canada/">a website designer near you</a> compares local and remote teams.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Canadian businesses',
      html: `
<p>We are TechAuditPros: a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in Canada and work with Canadian businesses online, so put us through the same scorecard as anyone else. Send us your one-page brief and, after a first call, the plan and the price reach you in writing, ready to score.</p>
<p>Your business owns the domain, the hosting, the words and the photos. You approve the key screens before any building starts, then follow the work on a private preview link. In standard time Kochi is 9.5 hours ahead of Halifax, 10.5 hours ahead of Toronto and 11.5 hours ahead of Saskatoon; where clocks go forward for summer, the gap is one hour less. Our evening is your morning, so a first call fits in before your working day begins.</p>
<p>More detail is on our <a href="/ca/website-development/">website design and development page for Canada</a> and our <a href="/website-design/">website design service</a> page.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Three proposals on the table? Make ours one you can score.', text: 'Send us your one-page brief and tell us about your customers. Our reply comes by email or WhatsApp, with one clear first step.' },

  faq: [
    { q: 'How do I choose a web design company in Canada?', a: 'Write a one-page brief, shortlist three companies, send each the same brief, and score the proposals on a weighted scorecard. Then check live sites, references, reviews and an official business register, read the contract for who owns the domain and content, and decide.' },
    { q: 'Which web design company should I choose if the scores are close?', a: 'Check the gates first: a real registered business, ownership in your name and taxes stated. If both pass, call one more reference each, or give both the same small paid task, and choose the company whose weak rows are easiest to fix before signing.' },
    { q: 'How do I pick a web design company if I am not technical?', a: 'You do not need technical knowledge. Ask every company the same seven first-call questions and listen for names, dates and examples. Open their live sites on your own phone, phone two references, and score fit, proof and ownership before price.' },
    { q: 'How many web design quotes should I get?', a: 'Three works well for a small business: enough to compare, few enough to give each company a proper call and to check its references. Send all three the same one-page brief with the same deadline.' },
    { q: 'Can I trust online reviews of web design companies?', a: 'Use them with care. The Competition Bureau of Canada says a company with only 5-star reviews is a red flag, and suggests reading the 2-, 3- and 4-star reviews, looking at reviews over a long period and asking the company for references.' },
    { q: 'How do I check that a web design company is a real business?', a: 'Ask for its legal name and search for it. Corporations Canada\'s online search confirms federal corporations and points to Canada\'s Business Registries for provincial and territorial ones. Trade names may not appear, so ask which name and which register to check.' },
    { q: 'Who should own the domain name for my website?', a: 'Your business should. CIRA, which runs .CA domains, advises always registering the domain name yourself and not letting third parties complete a registration on your behalf, because parting ways can become a problem.' },
    { q: 'Why does one web design quote include GST/HST and another not?', a: 'The Canada Revenue Agency says a business that does not exceed the 30,000 Canadian dollar threshold over four consecutive calendar quarters is a small supplier and does not have to register, so a small designer may not charge it. Compare quotes on the same basis, and ask your accountant how it affects you.' },
  ],

  video: {
    name: 'See the choice clearly: how to choose a web design company in Canada',
    description: 'A 29-second film. An AI-made scene in a prairie wheat field at sunset, where three enormous glowing paper lanterns float overhead and the brightest one descends to the owner\'s raised hand, with the spoken line "Big decisions feel heavy, until you see them clearly. Choose the team that lifts you up." and the on-screen words "See the choice clearly." and "Choose the team that lifts you."; then a sample proposal scorecard we made for a made-up Saskatoon landscaping company on a desktop, a tablet and a phone, ending on the TechAuditPros tagline.',
    src: '/assets/videos/blog/how-to-choose-a-web-design-company-canada.mp4',
    poster: IMG + 'htc-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-11T10:00:00+05:30',
  },

  related: [
    { tag: 'Canada', url: '/blog/web-design-company-canada/', title: 'Web design company in Canada: what you should get' },
    { tag: 'Canada', url: '/blog/website-designer-near-me-canada/', title: 'Website designer near me: a Canadian owner\'s guide' },
    { tag: 'Guide', url: '/blog/how-to-choose-a-web-development-company.html', title: 'How to choose a web development company: 15 questions' },
    { tag: 'Service', url: '/ca/website-development/', title: 'Website design and development for Canadian businesses' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
    { tag: 'Canada', url: '/ca/', title: 'TechAuditPros for Canadian businesses' },
  ],

  sources: [
    { label: 'Competition Bureau Canada: Five-star fake out (consumer alert on fake online reviews)', url: 'https://www.canada.ca/en/competition-bureau/news/2022/03/five-star-fake-out.html' },
    { label: 'Corporations Canada: Search for a federal corporation', url: 'https://ised-isde.canada.ca/cc/lgcy/fdrlCrpSrch.html' },
    { label: 'Corporations Canada: Search tips', url: 'https://ised-isde.canada.ca/site/corporations-canada/en/search-tips' },
    { label: 'Canada\'s Business Registries: search provincial and territorial registries', url: 'https://ised-isde.canada.ca/cbr-rec/en/search' },
    { label: 'Canadian Internet Registration Authority (CIRA): How to register a .CA domain', url: 'https://www.cira.ca/en/ca-domains/register-your-ca/' },
    { label: 'Canadian Intellectual Property Office: Transfer ownership (copyright assignments and licences)', url: 'https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en/copyright/transfer-ownership' },
    { label: 'Canada Revenue Agency: When to register for and start charging the GST/HST', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html' },
    { label: 'Canada Revenue Agency: Input tax credits', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/calculate-prepare-report/input-tax-credit.html' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Demo Prairie Landscaping is a made-up business, and Company A, Company B and Company C, their proposals and every score are invented; the sample scorecard, first-call checklist and result screen were designed by us for this guide on 11 December 2026. The criteria and weights are our suggestion, not an official standard. Canadian guidance is quoted word for word from the official sources listed above; none of it is legal or tax advice.',
};
