'use strict';
// Target: "erp software for small business" in Canada (110 searches a month, difficulty 19). Own-site check 29 Dec 2026: no Canada
// page of ours is on this keyword. /blog/erp-software-canada/ (13 tax regions, six years, 30,000 dollar line, servers abroad) and
// /blog/erp-implementation-canada/ (the switch-over and eight tests) are linked, not repeated.
// Angle: a Canadian small business that has outgrown accounting software plus spreadsheets. Seven signs with a test for each,
// an hours-lost-to-double-entry calculator, which module comes first, the record rules read in the Acts themselves
// (annual inventory, Canada / English or French, electronically readable, general ledger of a corporation, BC payroll records),
// what happens to the old spreadsheets (CRA circular IC05-1R1), who answers for personal details (PIPEDA 4.1.3, breach record
// of 24 months), and how to keep the first step small. Own shape: not the need / no-need lists of the USA twin, not the
// three-question checker of the UK twin. Sources read on 29 Dec 2026 (copies in tap-blog-kit/ca6/src).
// No competitor names, no prices. Four pictures, no film; each shows a small business moving from spreadsheets to one system.
const IMG = '/assets/images/blog/erp-software-for-small-business-canada/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}esc-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const TOOL = `
<style>
.esc-t{ margin:22px 0 10px; border:1.5px solid #d5dbe3; border-radius:16px; background:#fff; overflow:hidden; }
.esc-in{ display:grid; gap:14px; padding:18px; } @media (min-width:720px){ .esc-in{ grid-template-columns:repeat(3,1fr); } }
.esc-f{ display:flex; flex-direction:column; justify-content:flex-end; }
.esc-f label{ display:block; font-weight:600; color:#0B2036; margin:0 0 6px; line-height:1.3; }
.esc-f input{ display:block; width:100%; min-height:48px; padding:8px 12px; font:inherit; font-weight:600; color:#0B2036; background:#fff; border:1.5px solid #63707f; border-radius:10px; box-sizing:border-box; }
.esc-f input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.esc-r{ margin:0; padding:20px 18px; background:#0E3350; color:#dbe6ef; line-height:1.5; }
.esc-r b{ display:block; font-size:1.3rem; line-height:1.25; color:#fff; }
.esc-r span{ display:block; margin-top:8px; }
</style>
<div class="esc-t" id="esc-t">
<div class="esc-in">
<div class="esc-f"><label for="esc-p">People who type the same data into a second place</label><input type="number" id="esc-p" min="0" max="99" step="1" value="3" inputmode="numeric" /></div>
<div class="esc-f"><label for="esc-h">Hours a week each of them spends on it</label><input type="number" id="esc-h" min="0" max="60" step="0.5" value="4" inputmode="decimal" /></div>
<div class="esc-f"><label for="esc-w">Weeks worked in a year</label><input type="number" id="esc-w" min="0" max="52" step="1" value="48" inputmode="numeric" /></div>
</div>
<div class="esc-r" id="esc-r" aria-live="polite"></div>
</div>
<script>
(function () {
  var p = document.getElementById('esc-p'), h = document.getElementById('esc-h'), w = document.getElementById('esc-w'), r = document.getElementById('esc-r');
  function n(x) { return x.toLocaleString('en-CA', { maximumFractionDigits: 1 }); }
  function run() {
    var a = parseFloat(p.value), b = parseFloat(h.value), c = parseFloat(w.value);
    if (!(a > 0) || !(b > 0) || !(c > 0)) { r.innerHTML = '<b>Fill in all three boxes.</b><span>Each box needs a number above zero. A rough figure is fine to start.</span>'; return; }
    if (c > 52) c = 52;
    var hrs = Math.round(a * b * c), days = Math.round(hrs / 8), share = Math.round(a * b / 40 * 100);
    var s = hrs < 100 ? 'That is small. Tidy the spreadsheets, and count again in six months.'
      : hrs < 400 ? 'That is real time. One linked module, in the place where most of the typing happens, should win most of it back.'
      : share < 100 ? 'That is about ' + share + '% of one full-time job, spent typing what is already typed. This is the number your first module has to bring down.'
      : 'That is the work of about ' + n(a * b / 40) + ' full-time people, spent typing what is already typed. This is the number your first module has to bring down.';
    r.innerHTML = '<b>' + n(hrs) + ' hours a year, or ' + n(days) + ' working days.</b><span>' + s + '</span><span>Counted as ' + n(a) + (a === 1 ? ' person' : ' people') + ', ' + n(b) + (b === 1 ? ' hour' : ' hours') + ' a week each, ' + n(c) + (c === 1 ? ' week' : ' weeks') + ' a year, with a working day of 8 hours and a full-time week of 40.</span>';
  }
  [p, h, w].forEach(function (e) { e.addEventListener('input', run); });
  run();
})();
</script>`;

module.exports = {
  url: '/blog/erp-software-for-small-business-canada/',
  title: 'ERP Software for Small Business in Canada: Try a Demo First',
  description: 'ERP software for small business in Canada: signs you have outgrown spreadsheets and where to start. Try a working demo for 2 weeks.',
  h1: 'ERP software for small business in Canada: when spreadsheets stop coping, and where to start',
  lede: 'Most Canadian small businesses start the same way: accounting software for the books, and spreadsheets for everything else. It works for years. Then one day the stock sheet, the till and the books show three different numbers, and somebody spends Friday afternoon finding out why. This guide is for that day: the signs that you have outgrown the old set-up, the module to start with, the Canadian rules a new system must respect, and a way to keep the first step small.',
  datePublished: '2026-12-29',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP software for small business in Canada: a young shop owner in an emerald green wrap dress and a camel wool coat serves a customer with a tablet at the counter of her outdoor gear and coffee shop by the Vancouver harbour.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'When does a small business need ERP software?', 'Which ERP module should we start with?', 'How long must records be kept in Canada?', 'Do we keep old spreadsheets after switching?'],
  llms: 'ERP software for small business in Canada, for an owner who has outgrown accounting software plus spreadsheets. Innovation, Science and Economic Development Canada defines a small business as 1 to 99 paid employees: 1.08 million firms, 98.2% of employer businesses, at December 2024. Seven signs with a test for each, such as one sale typed three or more times and a month-end that takes more than five working days. A calculator turns people, hours a week and weeks worked into hours and working days lost to double entry in a year. First module: usually stock and orders, with the accounting software kept and linked. Rules read at source: Income Tax Act section 230(1), records and books of account including an annual inventory, kept at the place of business or residence in Canada; section 230(4) six years; section 230(4.1) electronic records kept in an electronically readable format; Income Tax Regulations section 5800(1)(a), a corporation keeps its general ledger until two years after it is dissolved; Excise Tax Act section 286(1.2), records kept in Canada in English or in French, and 286(3) six years; British Columbia Employment Standards Act section 28, payroll records with hours worked each day, in English, kept 4 years. Canada Revenue Agency circular IC05-1R1: a conversion must not lose, destroy or alter information, and the ability to access and retrieve data must be preserved. PIPEDA Schedule 1, clause 4.1.3: an organization stays responsible for personal information transferred to a third party for processing; a record of every breach of security safeguards is kept for 24 months. Six moves to keep the first step small.',

  hubPic: { src: IMG + 'esc-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'esc-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman with loose auburn hair, in an emerald green wrap dress under an open camel wool coat, smiling at the counter of her outdoor gear and coffee shop in Vancouver as she holds a tablet turned away from the camera and hands a folded rain jacket to a customer, with kayaks on the wall and the harbour and mountains through the window.',
    caption: 'An AI-made picture. One tablet at the counter: the sale, the stock and the invoice are entered once, not three times.' },

  answerHtml: `
<p><span class="tag">Short answer</span>ERP software for a small business is one system that holds stock, orders, purchasing and accounts, so each figure is typed once. A Canadian small business is ready for it when the same data is typed again between accounting software and spreadsheets every week. Start with one module, usually stock and orders, and keep your accounting software linked to it. The system must keep your records in Canada, in English or French, hold a year-end inventory, and keep everything readable for six years.</p>`,

  sections: [
    {
      id: 'signs', toc: 'Seven signs', h2: 'How do you know you have outgrown accounting software and spreadsheets?',
      html: `
<p>Not by size. Innovation, Science and Economic Development Canada counts a business with 1 to 99 paid employees as small. At December 2024 that was 1.08 million firms, or 98.2% of all employer businesses in the country. A shop with six staff can need one system. A firm with sixty can be fine without one.</p>
<p>What decides it is how often the same fact is typed twice. Each sign below has a test you can run this week.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">The sign</th><th scope="col">A test for this week</th><th scope="col" class="us">It is a sign when</th></tr></thead>
<tbody>
<tr><th scope="row">Two numbers for one thing</th><td>Count one fast-selling item on the shelf. Compare it with the stock sheet and with the books</td><td class="us">The three numbers differ</td></tr>
<tr><th scope="row">One sale, typed again and again</th><td>Follow one order from the counter to the books. Count how many times it is typed</td><td class="us">It is typed three times or more</td></tr>
<tr><th scope="row">One person holds the key</th><td>Ask who can repair the main spreadsheet when a formula breaks</td><td class="us">The answer is a single name</td></tr>
<tr><th scope="row">A slow month-end</th><td>Count the working days between the last day of the month and the day the figures are ready</td><td class="us">It takes more than five</td></tr>
<tr><th scope="row">Selling what is not there</th><td>Count last month's orders that were late or refunded because the item was missing</td><td class="us">It happens every month</td></tr>
<tr><th scope="row">A painful stock count</th><td>Ask how long last year's count took to agree with the books</td><td class="us">The corrections took more than a day</td></tr>
<tr><th scope="row">Nobody can see today</th><td>At three in the afternoon, ask for today's sales and stock without phoning anyone</td><td class="us">It takes more than a minute</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Two signs or fewer: tidy the spreadsheets and wait. Three or more: you are already paying, in hours. The next section counts them.</p>`,
    },
    {
      id: 'hours', toc: 'Hours calculator', h2: 'How many hours a year does double entry cost you?',
      html: `
<p>Double entry here means typing the same order, price or stock figure into a second place. It is not the bookkeeping method of the same name.</p>
${TOOL}
<p>For an honest figure, ask each person to keep a tally for one normal week first. Guesses are usually low. Keep the result: it is the number your first module has to bring down. Nothing you type leaves this page.</p>`,
    },
    {
      id: 'first-module', toc: 'The first module', h2: 'Which module should a small business start with?',
      html: `
<p>The one that removes the most typing. For most shops, wholesalers and workshops that is stock and orders. Start from your worst pain.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Your worst pain</th><th scope="col">Start with</th><th scope="col" class="us">What it replaces</th></tr></thead>
<tbody>
<tr><th scope="row">Stock numbers never agree</th><td>Stock and purchasing: one item list, deliveries checked in at the door, sales taken off as they happen</td><td class="us">The stock sheet and the reorder list</td></tr>
<tr><th scope="row">Orders get lost between phone, email and the counter</th><td>Sales orders: one screen from the quote to the invoice</td><td class="us">The order book and the inbox folders</td></tr>
<tr><th scope="row">Some jobs lose money and nobody knows which</th><td>Job costing: hours and materials recorded against each job</td><td class="us">Timesheets and the job folder</td></tr>
<tr><th scope="row">Invoices go out late</th><td>Billing from the order, with the tax lines filled in for you</td><td class="us">Typing each invoice by hand</td></tr>
</tbody>
</table>
</div>
<p>Notice what is missing from the middle column: the accounts. Keep the accounting software you have for the first stage. Your bookkeeper knows it, and your year-end is built on it. A good first module sends its invoices and supplier bills across without anyone typing them again. The books move last, if at all.</p>
${fig(2, 'AI-made picture of the same woman in her emerald green wrap dress and open camel wool coat at the back door of her shop, laughing with a young staff member in a work apron as they check a delivery of boxed paddles and rain jackets against a tablet turned away from the camera, with the harbour behind them.', 'Stock is the usual first module. A delivery is checked in once, at the door, and every screen in the shop knows about it.')}
<p>One rule holds whatever you choose: one item list. If the till, the website and the stock room each keep their own, no software can make them agree.</p>`,
    },
    {
      id: 'rules', toc: 'Canadian rules', h2: 'Which Canadian rules must the new system respect?',
      html: `
<p>A small business has the same record duties as a large one. These are the ones a new system touches, each read in the law itself.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">The rule</th><th scope="col">Where it is written</th><th scope="col" class="us">What to check in the system</th></tr></thead>
<tbody>
<tr><td>Keep records and books of account, including an annual inventory</td><td>Income Tax Act, section 230(1)</td><td class="us">A dated year-end stock report you can save and print</td></tr>
<tr><td>Keep them at your place of business or residence in Canada, unless the Minister designates another place</td><td>Income Tax Act, section 230(1)</td><td class="us">Where the data and the back-ups sit, in writing</td></tr>
<tr><td>Keep GST/HST records in Canada, in English or in French, unless the Minister authorizes otherwise</td><td>Excise Tax Act, section 286(1.2)</td><td class="us">Screens, reports and exports in English or French</td></tr>
<tr><td>Keep records for six years after the end of the year they relate to</td><td>Excise Tax Act, section 286(3); Income Tax Act, section 230(4)</td><td class="us">An old invoice still opens, with its tax lines</td></tr>
<tr><td>Records kept electronically stay in an electronically readable format for that whole period</td><td>Income Tax Act, section 230(4.1); Excise Tax Act, section 286(3.1)</td><td class="us">A full export in a common file format</td></tr>
<tr><td>A corporation keeps its general ledger until two years after the day it is dissolved</td><td>Income Tax Regulations, section 5800(1)(a)</td><td class="us">No upgrade or clean-up ever deletes the ledger</td></tr>
<tr><td>In British Columbia, payroll records hold the hours worked on each day, are kept in English at the main place of business in the province, and are retained for 4 years</td><td>Employment Standards Act (British Columbia), section 28</td><td class="us">Daily hours stored for every employee</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The last row comes from one province. Each province sets its own employment standards, so check yours. Sales tax has a page of its own: the thirteen tax regions and the 30,000 dollar registration line are in our guide to <a href="/blog/erp-software-canada/">ERP software in Canada</a>.</p>`,
    },
    {
      id: 'old-sheets', toc: 'The old spreadsheets', h2: 'What happens to the old spreadsheets when you switch?',
      html: `
<p>They become records to keep, not files to delete. The Canada Revenue Agency's circular on electronic record keeping, IC05-1R1, is plain on four points.</p>
<ul>
<li><strong>Electronic stays electronic.</strong> Records kept electronically are retained "in an electronically readable format for the prescribed period even when hard copy is available".</li>
<li><strong>A conversion loses nothing.</strong> When records move from one format to another, the conversion "must not result in a loss, destruction, or alteration of information".</li>
<li><strong>Old data stays within reach.</strong> If the business system changes, "the capability to access and retrieve data must be preserved".</li>
<li><strong>Back-ups.</strong> Electronic records must be backed up, and the agency recommends that the back-up copies be kept at a location in Canada.</li>
</ul>
<p>That makes four jobs for switch-over day.</p>
<ol class="rwx-steps">
<li><strong>Freeze the old sheets.</strong> Save a final, dated, read-only copy of every spreadsheet.</li>
<li><strong>Move balances, not history.</strong> Bring across today's stock, open orders and unpaid invoices. Leave the old years where they are, readable.</li>
<li><strong>Check the totals.</strong> The stock value and the unpaid totals in the new system should match the frozen sheets to the cent.</li>
<li><strong>Store two copies.</strong> One on the office computer, and one in a back-up that sits in Canada.</li>
</ol>
${fig(3, 'AI-made picture of the same woman in her emerald green wrap dress and camel wool coat at a small table in the coffee roasting corner of her shop, laughing with her bookkeeper, an older woman in glasses and a grey cardigan, over a laptop turned away from the camera, with paper ledgers set aside and sacks of coffee beans behind them.', 'Bring the bookkeeper in on the day the totals are checked. The old sheets are frozen and kept, not thrown away.')}
<p>Ask your bookkeeper to join you for the third job. Our guide to <a href="/blog/erp-implementation-canada/">ERP implementation in Canada</a> covers the best day to switch and the tests to run before it.</p>`,
    },
    {
      id: 'privacy', toc: 'Customer and staff details', h2: 'Who answers for customer and staff details once a supplier holds them?',
      html: `
<p>You do. One system gathers what used to be scattered: customer addresses, what each customer bought, staff hours and pay.</p>
<p>Canada's federal privacy law, PIPEDA, says an organization is responsible for personal information in its possession or custody, including information that has been transferred to a third party for processing. It must use contractual or other means to provide a comparable level of protection while the third party has it. The software company and the hosting company are third parties in that sense.</p>
<p>Three small duties follow.</p>
<ul>
<li><strong>Name one person.</strong> The law asks every organization to designate an individual who is accountable for its compliance. In a small business that is usually the owner.</li>
<li><strong>Put it in the contract.</strong> Ask the supplier to write down who can see your data, where it is kept, and what happens when you leave.</li>
<li><strong>Keep a breach record.</strong> An organization must keep a record of every breach of security safeguards involving personal information under its control, for 24 months after the day it determines the breach occurred. A simple dated log is enough to begin.</li>
</ul>
<p>Some provinces have privacy laws of their own, so ask which law covers your business.</p>`,
    },
    {
      id: 'small-step', toc: 'Keep it small', h2: 'How do you keep the first step small?',
      html: `
<p>By deciding what the first step is not: every module, every location and every year of history. It is one module, used by a few people, proven in a few weeks.</p>
<ol class="rwx-steps">
<li><strong>One module.</strong> The one beside your worst pain in the table above.</li>
<li><strong>One location, or one product group.</strong> The shop before the warehouse. Paddling gear before coffee.</li>
<li><strong>A real count on day one.</strong> Count the stock for that group and enter it as the opening figure. It is good practice for the annual inventory.</li>
<li><strong>Two weeks side by side.</strong> Keep the old sheet for that group and compare every Friday. When the numbers agree twice, retire the sheet.</li>
<li><strong>Measure again.</strong> After three months, run the hours calculator with new numbers. If the hours have not dropped, fix that first.</li>
<li><strong>Then the next module.</strong> Each part earns its place the same way.</li>
</ol>
${fig(4, 'AI-made picture of the same woman in her emerald green wrap dress and open camel wool coat walking the shop floor between racks of rain jackets and a row of kayaks, smiling as a young employee beside her holds a small handheld scanner up to a shelf of gear, with water and mountains outside the window.', 'One product group first. The team learns the scanner on paddling gear, and the coffee side follows when the numbers agree.')}
<p>A small first step has a small cost, and a small cost of being wrong. Be careful with any plan that switches everything on at once.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'ERP software for small business in Canada: how TechAuditPros works',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in Canada, and we say so plainly. We work with Canadian businesses online, by video call, WhatsApp and email. The same team builds websites and business software.</p>
<p>We sell the way this guide suggests you buy: questions first, then a written plan with a price, one part at a time. Before any quote you can ask for <a href="/erp-free-trial/">a two-week trial of the software</a>. We build a working demo for your business, your team uses it for two weeks, and only then do we send the quote. Your accounts stay in your name, and we are added as users.</p>
<p>To see how a finished system feels, open our <a href="/demo/">live demos</a>: the <a href="/demo/quotation-software/">quotation software</a> and the <a href="/demo/tyre-erp/">tyre distributor ERP</a>. Our <a href="/results/viraat-marine-erp/">shipyard ERP case study</a> shows a larger build. <a href="/ca/erp/">Custom ERP for Canadian business</a> and <a href="/erp-software/">ERP software</a> describe the service.</p>
<p>We are not accountants, and we do not give tax advice.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us your province, what you sell, and where the same numbers get typed twice.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is ERP software for a small business?', a: 'It is one system that holds stock, orders, purchasing and accounts, so each figure is typed once and everyone sees the same number. A small business rarely needs every part. Most start with one module, such as stock and orders, keep their accounting software linked to it, and add further parts only when the first has proved itself.' },
    { q: 'When does a Canadian small business need ERP software?', a: 'When the same data is typed into two or more places every week. Common signs are stock numbers that do not agree, a month-end that takes more than five working days, and one person who alone understands the main spreadsheet. Size is not the test: Canada counts any business with 1 to 99 paid employees as small.' },
    { q: 'Which ERP module should a small business start with?', a: 'The one that removes the most typing. For most shops, wholesalers and workshops that is stock and orders: one item list, deliveries checked in once, and sales taken off as they happen. A service firm often starts with job costing or billing. Keep the first step to one module and one location or product group.' },
    { q: 'Can a small business keep its accounting software and add ERP software?', a: 'Yes, and for the first stage it is usually the better choice. Your bookkeeper knows the accounting software and your year-end is built on it. A good first module sends its invoices and supplier bills across without anyone typing them again. The books can move later, once the first module has proved itself.' },
    { q: 'How long must a Canadian small business keep its records?', a: 'Six years after the end of the year they relate to, under section 230 of the Income Tax Act and section 286 of the Excise Tax Act. Records kept electronically must stay in an electronically readable format for that whole period. A corporation keeps its general ledger longer: until two years after the day it is dissolved.' },
    { q: 'Do old spreadsheets have to be kept after moving to ERP software?', a: 'Yes, where they are your records for past years. The Canada Revenue Agency\'s circular on electronic record keeping says records kept electronically stay in an electronically readable format even when a paper copy exists, and that a conversion must not lose or alter information. Save dated, read-only copies and back them up.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/erp-software-canada/' },
    { tag: 'Guide', url: '/blog/erp-implementation-canada/' },
    { tag: 'Canada', url: '/ca/erp/', title: 'Custom ERP for Canadian business' },
    { tag: 'Service', url: '/erp-software/', title: 'ERP software built around your business' },
    { tag: 'Live demo', url: '/demo/quotation-software/', title: 'Try the quotation software demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'Innovation, Science and Economic Development Canada: Key Small Business Statistics 2025 (definition of a small business, number of small businesses)', url: 'https://ised-isde.canada.ca/site/sme-research-statistics/en/key-small-business-statistics/key-small-business-statistics-2025' },
    { label: 'Justice Laws Website: Income Tax Act, section 230, records and books', url: 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-230.html' },
    { label: 'Justice Laws Website: Income Tax Regulations, section 5800, retention of books and records', url: 'https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-5800.html' },
    { label: 'Justice Laws Website: Excise Tax Act, section 286, keeping books and records', url: 'https://laws-lois.justice.gc.ca/eng/acts/E-15/section-286.html' },
    { label: 'Canada Revenue Agency: Information Circular IC05-1R1, Electronic Record Keeping', url: 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic05-1/electronic-record-keeping.html' },
    { label: 'Justice Laws Website: Personal Information Protection and Electronic Documents Act (Schedule 1, clause 4.1.3, and section 10.3)', url: 'https://laws-lois.justice.gc.ca/eng/acts/P-8.6/' },
    { label: 'Justice Laws Website: Breach of Security Safeguards Regulations, section 6, record-keeping', url: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2018-64/' },
    { label: 'Office of the Privacy Commissioner of Canada: PIPEDA Fair Information Principle 1, Accountability', url: 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/principles/p_accountability/' },
    { label: 'BC Laws: Employment Standards Act (British Columbia), section 28, payroll records', url: 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/00_96113_01' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software development company ourselves, with the help of AI tools. The pictures are AI-made. The record rules come from the Income Tax Act, the Income Tax Regulations and the Excise Tax Act as published by the Department of Justice Canada, the record-keeping guidance from the Canada Revenue Agency, the privacy rules from the federal privacy law and the Office of the Privacy Commissioner of Canada, the payroll rule from BC Laws, and the small business figures from Innovation, Science and Economic Development Canada. This is general information, not legal or tax advice, so check your own case with your accountant. Checked on 29 December 2026.',
};
