'use strict';
// Target: "erp system" in the UK (12,100 a month, difficulty 22), numbers of 8 Dec 2026 from the owner's keyword research.
// UK ERP set. Angle: what an ERP system is for a UK business in plain words, and the UK rules any ERP system must handle:
// four in force today (digital VAT records, digital links, six years of records, personal information) and three with dates
// (Income Tax by software from 6 April 2027 and 2028, company accounts by software only from 1 April 2028, VAT e-invoices
// from 1 April 2029), with a rule finder. Not repeated here: the long definition (/blog/what-is-erp-software-plain-english.html),
// the benefits and the sums (/blog/benefits-of-erp-uk.html), the project steps (/blog/erp-implementation-uk-guide.html), and the
// two sister pages of today (manufacturing; small business readiness and cost), which are not linked.
// Every rule below was read at gov.uk on 23 Dec 2026 (pages saved in tap-blog-kit/uk12/src). ico.org.uk and legislation.gov.uk
// refused automatic reading that day, so the personal information lines use GOV.UK only. No competitor or product names.
const IMG = '/assets/images/blog/erp-system-uk/';

const SETUP = {
  c: ['Limited company',
    ['Company accounting records are kept for six years from the end of the financial year.', 'From 1 April 2028 your accounts reach Companies House by commercial software only.'],
    'Ask whoever files your accounts which software they will use from 1 April 2028, and which year-end figures it needs from your system.'],
  s: ['Sole trader or landlord',
    ['Income Tax by software, by qualifying income: over 50,000 pounds since 6 April 2026, over 30,000 from 6 April 2027, over 20,000 from 6 April 2028.'],
    'Use the checker on HMRC\'s page at GOV.UK to confirm your start date, then choose software that you can authorise with HMRC.'],
  p: ['Partnership',
    ['Partnerships will join Making Tax Digital for Income Tax later. HMRC has not set the date.'],
    'Set a yearly reminder to read HMRC\'s page for the partnership date. If yours is an LLP, ask your accountant about the Companies House date too.'],
};
const VAT = {
  y: ['Yes',
    ['Digital VAT records and digital links apply to you now, unless HMRC has made you exempt.', 'VAT records are kept for at least six years.', 'From 1 April 2029 your VAT invoices are due to be e-invoices.'],
    'Record the VAT number of every trade customer, and check who can open staff and customer details. Small jobs now, large ones in 2029.',
    'one invoice followed from the order to the VAT return, with no retyping on the way.'],
  n: ['No',
    ['The VAT record rules begin on the day you register for VAT.'],
    'Check who can open staff and customer details, and how you would find everything held about one member of staff within 30 days.',
    'the screen where the VAT rate of each line is set, ready for the day you register.'],
};
const PROG = {
  a: ['One',
    'Follow one figure on your last VAT return back to its invoice. In one system that takes a minute, with no retyping.',
    'Keep to one set of records, and check that every sale and purchase line could carry a VAT rate on the day you register.'],
  b: ['Two or three',
    'Draw the path from each program to the VAT return. Mark every arrow where somebody retypes or copies and pastes. Each of those needs a digital link.',
    'Decide which program holds the true figure for sales, for purchases and for stock. One home for each number.'],
  c: ['Four or more',
    'List every program that touches a sale or a purchase. With four or more, the joins between them are your biggest risk and the best case for one system.',
    'List every program that touches a sale or a purchase. Four or more homes for one number is the best case for a single system.'],
};
const btns = (o, g) => Object.keys(o).map((k) => `<button type="button" data-g="${g}" data-k="${k}" aria-pressed="false">${o[k][0]}</button>`).join('');
const TOOL = `
<style>
.ey{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.ey-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .ey-q b{ display:block; margin-bottom:10px; }
.ey-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .ey-o{ grid-template-columns:repeat(3,1fr); } .ey-o.two{ grid-template-columns:repeat(2,1fr); } }
.ey-o button{ min-height:48px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.ey-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .ey-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.ey-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .ey-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.ey-r p{ margin:10px 0 0; } .ey-r ul{ margin:12px 0 0; padding:0 0 0 20px; } .ey-r ul li{ margin:0 0 6px; }
.ey-r ol{ margin:14px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.ey-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .ey-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
.ey-r p.pf{ padding-top:12px; border-top:1px solid #2b506e; } .ey-r p.pf strong{ color:#fff; }
</style>
<div class="ey" id="ey">
  <div class="ey-q"><b id="ey-a">How is the business set up?</b><div class="ey-o" role="group" aria-labelledby="ey-a">${btns(SETUP, 's')}</div></div>
  <div class="ey-q"><b id="ey-b">Is it registered for VAT?</b><div class="ey-o two" role="group" aria-labelledby="ey-b">${btns(VAT, 'v')}</div></div>
  <div class="ey-q"><b id="ey-c">How many programs hold your sales and purchase figures today?</b><div class="ey-o" role="group" aria-labelledby="ey-c">${btns(PROG, 'n')}</div></div>
  <div class="ey-r" id="ey-r" aria-live="polite"><b class="t">Three answers, your rules and three next steps.</b><p>Choose one in each row.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('ey'), out = document.getElementById('ey-r'), a = {};
  var S = ${JSON.stringify(Object.fromEntries(Object.keys(SETUP).map((k) => [k, [SETUP[k][1], SETUP[k][2]]])))};
  var V = ${JSON.stringify(Object.fromEntries(Object.keys(VAT).map((k) => [k, [VAT[k][1], VAT[k][2], VAT[k][3]]])))};
  var N = ${JSON.stringify(Object.fromEntries(Object.keys(PROG).map((k) => [k, [PROG[k][1], PROG[k][2]]])))};
  var names = ['First', 'Then', 'Also'];
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var left = 3 - Object.keys(a).length;
    if (left > 0) { out.innerHTML = '<b class="t">' + (left === 1 ? 'One more answer.' : 'Two more answers.') + '</b><p>Choose one in each row.</p>'; return; }
    var rules = V[a.v][0].concat(S[a.s][0], ['Personal information is kept secure, accurate and only for as long as you need it.']);
    var steps = [N[a.n][a.v === 'y' ? 0 : 1], S[a.s][1], V[a.v][1]];
    out.innerHTML = '<b class="t">Your rules, and three next steps.</b><ul>' + rules.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><ol>' +
      steps.map(function (x, i) { return '<li><span>' + names[i] + '</span>' + x + '</li>'; }).join('') + '</ol><p class="pf"><strong>Ask any supplier to show you:</strong> ' + V[a.v][2] + '</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/erp-system-uk/',
  title: 'ERP System: What It Is and the UK Rules It Must Handle',
  description: 'What an ERP system is for a UK business, the seven UK rules it must handle, a rule finder. Try a working demo for 2 weeks before you pay.',
  h1: 'ERP system for a UK business: what it is, and the rules it must handle',
  lede: 'An ERP system keeps one set of records for the whole business. In the UK those records have other readers too: HMRC, Companies House, your accountant, and the people whose names are in them. This guide explains the idea in plain words, then goes through the rules in force today and the three that arrive by 2029, each read at its official page.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP system for a UK business: a nursery owner runs across the Stray in Harrogate at golden hour with a tray of coral flowers.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is an ERP system?', 'What is a digital link?', 'How long must we keep records?', 'When do e-invoices start in the UK?'],
  llms: 'What an ERP system is for a UK business in plain words, and the seven UK rules it must handle, each read at GOV.UK on 23 December 2026: digital VAT records and digital links under Making Tax Digital for VAT, six years of VAT and company records, personal information rules, Making Tax Digital for Income Tax for sole traders and landlords (over 30,000 pounds from 6 April 2027, over 20,000 from 6 April 2028), company accounts filed by commercial software only from 1 April 2028 (Companies House), and VAT e-invoices from 1 April 2029 (roadmap of 28 October 2026). With a rule finder, seven questions to ask a supplier and three sample screens for a made-up Harrogate plant wholesaler',

  hubPic: { src: IMG + 'eyu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'eyu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in an emerald green apron running across the Stray in Harrogate at golden hour with a wooden tray of coral geraniums, a colleague in a coral jumper a step behind her.',
    caption: 'An AI-made picture. Carrying the plants to a customer is the easy part. The records behind every tray have to be right as well.' },

  answerHtml: `
<p><span class="tag">Short answer</span>An ERP system is one piece of software that holds a company's orders, stock, purchases, invoices and accounts as a single set of records, so nothing is typed twice. In the UK it must also keep VAT records digitally, pass figures between programs through digital links, hold records for six years and protect personal information. Three dates are ahead: Income Tax by software for more sole traders from 6 April 2027, company accounts by software only from 1 April 2028, and VAT e-invoices from 1 April 2029.</p>`,

  sections: [
    {
      id: 'what-it-is', toc: 'What an ERP system is', h2: 'What is an ERP system, in plain words?',
      html: `
<p>An ERP system is one piece of software that keeps the records a business runs on: customers, suppliers, stock, orders, purchases, invoices and the accounts. A sale is entered once. The stock count, the money owed and the books all change together. ERP stands for enterprise resource planning, and ERP software means the same thing. Our guide to <a href="/blog/what-is-erp-software-plain-english.html">what ERP software is</a> has the longer version.</p>
<p>Here is the part most guides leave out. In the UK your records have other readers besides you:</p>
<ul>
<li><strong>HMRC</strong> receives your VAT figures and may check the records behind them.</li>
<li><strong>Companies House</strong> receives your accounts every year.</li>
<li><strong>Your accountant</strong> turns the year's figures into those accounts.</li>
<li><strong>Staff and customers</strong> can ask to see what you hold about them.</li>
</ul>
<p>Each reader comes with rules. A system that knows them saves work every week. So this guide looks at an ERP system through those rules: four in force now, and three that arrive by 2029.</p>`,
    },
    {
      id: 'uk-rules', toc: 'The UK rules', h2: 'Which UK rules must an ERP system handle?',
      html: `
<p>Seven rules touch the records an ERP system holds. The right-hand column is the test to put to any system, ours included.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Rule</th><th scope="col">Who it covers</th><th scope="col" class="us">What the ERP system must do</th></tr></thead>
<tbody>
<tr><th scope="row">Digital VAT records</th><td>VAT-registered businesses, unless exempt</td><td class="us">Hold the VAT, the time and the value of every sale and purchase inside the software</td></tr>
<tr><th scope="row">Digital links</th><td>The same businesses, when more than one program is used</td><td class="us">Pass figures between programs by a link or a file, never by retyping</td></tr>
<tr><th scope="row">Six years of records</th><td>VAT-registered businesses and limited companies</td><td class="us">Keep invoices, the ledger and stock counts for six years or more, ready to hand over</td></tr>
<tr><th scope="row">Personal information</th><td>Any business that stores details of staff or customers</td><td class="us">Limit who sees what, keep details correct, and find one person's records when asked</td></tr>
<tr><th scope="row">Income Tax by software</th><td>Sole traders and landlords above an income threshold</td><td class="us">Keep income and expense records in software you can authorise with HMRC</td></tr>
<tr><th scope="row">Accounts by software only</th><td>Every limited company, from 1 April 2028</td><td class="us">Hand clean year-end figures to the software that files the accounts</td></tr>
<tr><th scope="row">E-invoices for VAT</th><td>VAT-registered businesses, from 1 April 2029</td><td class="us">Send and receive invoices as structured data, since a PDF will not count</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The first four are in force today. The last three carry dates. Every line was read at its official page on 23 December 2026, and the pages are listed at the end.</p>`,
    },
    {
      id: 'rule-finder', toc: 'Your own rules', h2: 'Which of these rules apply to your business?',
      html: `
${TOOL}
<p>Your answers stay in your browser. The result is a starting list, not tax advice: your accountant knows your case.</p>`,
    },
    {
      id: 'today', toc: 'Rules in force today', h2: 'What do today\'s rules mean for the way the system is built?',
      html: `
<p><strong>VAT records live in the software.</strong> GOV.UK lists what a VAT-registered business must keep digitally: the VAT on what it sells and buys, the time and value of each sale and purchase, and any adjustment to a return. In an ERP system every invoice line already carries its rate, so the return is a report.</p>
<p><strong>Programs are joined by digital links.</strong> If more than one program keeps the records and sends the return, they must be linked digitally. GOV.UK is blunt: "You cannot manually transfer this data, or 'copy and paste', between software." Formulas that link spreadsheet cells count. So does a file that one program exports and the next imports. A person who reads a total on one screen and types it into another does not.</p>
<p>This rule quietly decides the design. Every extra program adds a join that can break. If the ERP system does not send the VAT return itself, it needs a digital link to the software that does.</p>
<p><strong>Six years, and the stock counts too.</strong> VAT records must be kept for at least six years. A limited company keeps its accounting records for six years from the end of the financial year they relate to, and longer in some cases. The list is wider than many owners expect: goods bought and sold, the stock held at the year end, and the stocktakings behind that figure. HMRC can fine a company 3,000 pounds if accounting records are not kept.</p>
<p><strong>Personal information is kept with care.</strong> The same system holds names, addresses and staff details. GOV.UK asks a business to keep them secure, accurate and up to date, to let only appropriate staff see staff records, to keep them only while there is a clear business need, and to answer a member of staff who asks for a copy within 30 days.</p>
<p>Notice the pull in two directions. Tax rules say keep. Data protection rules say do not keep for ever. A good ERP system holds a rule for each kind of record: six years or more for an invoice, and only as long as needed for somebody who applied for a job.</p>`,
    },
    {
      id: 'dates-ahead', toc: 'Dates to 2029', h2: 'What changes for an ERP system in 2027, 2028 and 2029?',
      html: `
<p>Three rules are still arriving. A system chosen this winter will live through all of them.</p>
<ol class="rwx-steps">
<li><strong>6 April 2027: Income Tax by software reaches more people.</strong> Making Tax Digital for Income Tax began on 6 April 2026 for sole traders and landlords with qualifying income over 50,000 pounds. It reaches those over 30,000 pounds from 6 April 2027 and those over 20,000 pounds from 6 April 2028. Partnerships will follow at a date not yet set. HMRC's page is about sole traders and landlords, not limited companies.</li>
<li><strong>1 April 2028: company accounts by software only.</strong> Companies House says every company must file its accounts with commercial software from this date, whether it files them itself or through an accountant. The web and paper routes close for accounts that day, with no transition period. The software must tag the figures in a machine-readable format called iXBRL.</li>
<li><strong>1 April 2029: VAT invoices become e-invoices.</strong> The government's roadmap of 28 October 2026 says VAT-registered businesses will need to be able to issue and receive VAT invoices as e-invoices from this date, unless an exemption applies. An e-invoice is structured data that passes straight from the seller's system into the buyer's. A PDF or a scanned picture does not count. The UK will use a network called Peppol.</li>
</ol>
<p>Two honest notes. The 2029 rule is not final: the roadmap promises the full scope, exemptions included, 12 to 18 months before the start. And your ERP system will probably not file the accounts itself. Your accountant's software will, so the system's job is clean year-end figures.</p>
<p>What can you do now? The roadmap suggests looking at how you raise invoices today and speaking to your accountant. We would add one habit: keep the VAT number of every trade customer on their record.</p>
<p><strong>A word on AI answers.</strong> Dates like these move, and an AI assistant may repeat an old one. The Companies House page records that its change was first expected in April 2027 and now stands at 1 April 2028. Ask the assistant for the page and the day it was last updated, then open the page yourself.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: the rules board of a plant wholesaler in Harrogate',
      html: `
<p>Demo Coralbell Plants is a wholesale nursery in Harrogate that we made up. It is a limited company, registered for VAT, with twenty-two staff. It sells plants and pots to garden centres and cafes across Yorkshire, and its figures used to live in four programs. Every screen says SAMPLE, and the numbers on them are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}eyu-desk.webp" alt="Sample rules board for a made-up Harrogate plant wholesaler: seven UK rules, each with what the system does, a state such as ready or in hand, and the next date." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}eyu-tab.webp" alt="Sample VAT trail check on a tablet: five steps from web shop orders to the VAT return, four linked and one that was copy and paste and is now a file import." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}eyu-phone.webp" alt="Sample invoice record on a phone: goods, VAT at 20% and the total, then five ticks, including customer VAT number on file and kept until at least 31 March 2033." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The board gives each rule a state and a next date. The tablet follows the VAT figures from the first order to the return. The phone shows one invoice passing five checks.</figcaption>
</figure>
<p>Nothing on these screens is clever. A board with seven lines, a trail with five steps and an invoice with five ticks. If a supplier cannot show you screens like these, the rules are living in somebody's head.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}eyu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/erp-system-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four UK rules for an ERP system in 15 seconds: no copy and paste for VAT, six years of records, accounts by software from 1 April 2028 and e-invoices from 1 April 2029. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask before you choose an ERP system?',
      html: `
<p>Take these seven to every demo. Each comes from a rule above, so the answer can be checked on screen.</p>
<ol class="rwx-checks">
<li><strong>"Show me one figure on the VAT return, followed back to its invoice."</strong><span>No retyping anywhere on the way.</span></li>
<li><strong>"Which other programs will sit beside it, and how is each one linked?"</strong><span>A link or a file. Never a person with two windows open.</span></li>
<li><strong>"Does it send the VAT return itself, or pass the figures to software that does?"</strong><span>Either is fine. A gap between the two is not.</span></li>
<li><strong>"Where do we set how long each kind of record is kept?"</strong><span>Six years or more for invoices. Less for personal details you no longer need.</span></li>
<li><strong>"Can each person see only what the job needs, and is every change logged?"</strong><span>Staff records most of all.</span></li>
<li><strong>"What will you hand our accountant at the year end?"</strong><span>Ask your accountant the same question about 1 April 2028.</span></li>
<li><strong>"What is your plan for e-invoices in 2029?"</strong><span>An honest answer today is a plan, because the detailed rules are still to come.</span></li>
</ol>
<p>Running the project is a subject of its own: see our <a href="/blog/erp-implementation-uk-guide.html">ERP implementation guide</a>. Whether the saving is worth the money is worked through in <a href="/blog/benefits-of-erp-uk.html">the benefits of ERP, with the costs left in</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'An ERP system built with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no UK office, and we say so first. We work with UK businesses online, by video call, WhatsApp and email. Kochi is five and a half hours ahead of London in winter and four and a half in summer.</p>
<p>We build custom ERP systems, and ours is called TAP ERP. We have built it for a tyre distributor and for a shipyard, and we have versions for construction and automotive businesses. A project runs in six steps:</p>
<ol class="rwx-steps">
<li><strong>You send a message.</strong> By the form on this site, WhatsApp or a video call.</li>
<li><strong>We map how you run.</strong> Orders, stock, purchasing, VAT and who does what today. Bring the rule list from this guide.</li>
<li><strong>Scope and cost in writing.</strong> You read both before any work begins.</li>
<li><strong>You watch it take shape.</strong> Screens are shown as they are built, and you say what to change.</li>
<li><strong>Your records move in.</strong> Existing records come across, and your team is trained.</li>
<li><strong>We stay with you.</strong> Changes, new parts and fixes as the business grows.</li>
</ol>
<p>One limit: your accountant, not software, decides what your business must file. Our part is the system that holds the records and hands them over cleanly.</p>
<p>You can read about the service on our <a href="/uk/erp/">ERP page for UK businesses</a>, open the <a href="/demo/">live demos</a> and press the buttons yourself, or begin with <a href="/erp-free-trial/">a two-week trial of the software</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us which programs hold your numbers.', text: 'List them in one message. We reply by email or WhatsApp with the joins we would look at first, and the questions to take to your accountant.' },

  faq: [
    { q: 'What is an ERP system?', a: 'It is one piece of software that keeps a company\'s stock, orders, purchases, invoices and accounts as a single set of records. A sale entered once updates the stock count, the money owed and the books together. ERP stands for enterprise resource planning.' },
    { q: 'Does an ERP system have to work with Making Tax Digital for VAT?', a: 'If the business is registered for VAT, yes, unless HMRC has made it exempt. Its VAT records must be kept digitally. The ERP system can send the VAT return itself, or pass the figures through a digital link to software that does. Retyping or copying and pasting them is not allowed.' },
    { q: 'What is a digital link?', a: 'A transfer of figures between two programs without a person retyping them. GOV.UK gives examples: formulas that link spreadsheet cells, and files that one program exports and another imports. When more than one program keeps VAT records and sends the return, each join must be a digital link.' },
    { q: 'How long must a UK business keep its records?', a: 'VAT records must be kept for at least six years. A limited company must keep its accounting records for six years from the end of the financial year they relate to, and longer in some cases. Personal information is different: keep it only while there is a clear business need.' },
    { q: 'When must company accounts be filed with software?', a: 'From 1 April 2028. Companies House says every company must file its accounts using commercial software from that date, including companies whose accountant files for them. The web and paper routes close for accounts, with no transition period.' },
    { q: 'When does e-invoicing start in the UK?', a: 'The government\'s roadmap of 28 October 2026 says VAT-registered businesses will need to be able to issue and receive VAT invoices as e-invoices from 1 April 2029, unless an exemption applies. A PDF will not count as an e-invoice, and the full detail is still to come.' },
    { q: 'Is Demo Coralbell Plants a real business?', a: 'No. We invented the nursery, its staff and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four UK rules for your ERP system, in 15 seconds',
    description: 'A 15-second film for UK businesses with four rules an ERP system must handle on screen: no copy and paste between programs for VAT, six years of records, company accounts filed by software only from 1 April 2028, and VAT e-invoices from 1 April 2029.',
    src: '/assets/videos/blog/erp-system-uk.mp4',
    poster: IMG + 'eyu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/what-is-erp-software-plain-english.html' },
    { tag: 'Guide', url: '/blog/benefits-of-erp-uk.html' },
    { tag: 'Guide', url: '/blog/erp-implementation-uk-guide.html' },
    { tag: 'Service', url: '/uk/erp/', title: 'ERP for UK businesses' },
    { tag: 'Live demo', url: '/demo/', title: 'Business software you can open and try' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'GOV.UK: Keeping VAT records (digital records, digital links, how long to keep them)', url: 'https://www.gov.uk/charge-reclaim-record-vat/keeping-vat-records' },
    { label: 'GOV.UK: Running a limited company, company and accounting records', url: 'https://www.gov.uk/running-a-limited-company/company-and-accounting-records' },
    { label: 'GOV.UK: Data protection and your business', url: 'https://www.gov.uk/data-protection-your-business' },
    { label: 'HMRC: Find out if and when you need to use Making Tax Digital for Income Tax (updated 26 March 2026)', url: 'https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax' },
    { label: 'Companies House: Using software to file your company\'s information (updated 25 September 2026)', url: 'https://www.gov.uk/guidance/using-software-to-file-your-companys-information' },
    { label: 'HMRC and Department for Business and Trade: Roadmap for e-invoicing implementation (28 October 2026)', url: 'https://www.gov.uk/government/publications/e-invoicing-implementation-roadmap/roadmap-for-e-invoicing-implementation' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Coralbell Plants is invented, and so are the numbers on its screens. This is general information, not legal advice or tax advice for your case. Checked on 23 December 2026.',
};
