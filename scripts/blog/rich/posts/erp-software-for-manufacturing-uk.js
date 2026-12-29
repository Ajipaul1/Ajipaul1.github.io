'use strict';
// Targets: "manufacturing erp software" (UK, 880 a month, difficulty 22) and "erp software for manufacturing" (UK, 260 a month,
// difficulty 14), numbers of 8 Dec 2026 from the owner's keyword research.
// UK ERP set. Angle: what the software must RECORD at each of seven jobs on a UK factory floor, and the UK rule that is
// waiting for each record (technical file kept typically 10 years per item, batch reference on consumer products, food
// suppliers and customers, stock and stocktakes for 6 years, invoices as VAT records with a digital link to the accounts), a
// which-module-first tool, a made-up Tavistock lamp works with three sample screens, and Made Smarter Adoption.
// Not repeated here: the four buying questions, kinds of production and published prices (older page
// /blog/manufacturing-erp-software-uk.html, linked once), what an ERP system is, and when a small firm is ready (sister pages).
// Every rule below was read at gov.uk on 23 Dec 2026 (pages saved in tap-blog-kit/uk13/src). No product or competitor names, no prices.
const IMG = '/assets/images/blog/erp-software-for-manufacturing-uk/';

const KIND = {
  a: ['We assemble from parts', 'An assembly works lives on its bill of materials. Whatever you start with, get every part, quantity and revision into one list, because every other record leans on it.'],
  b: ['We mix, cook or blend in batches', 'A batch maker lives on recipes and batch numbers. Whatever you start with, write down the supplier\'s batch at the door from the first day.'],
  j: ['Every job is different', 'A job shop lives on the job itself. Whatever you start with, give each job one number that follows it from the quote to the invoice.'],
};
const PAIN = {
  s: ['We run out of materials', 'Stock and purchasing', [
    'One list of every material, each with a place on the shelf and a level at which to buy more.',
    'Every delivery booked in on the day it arrives, against its purchase order, with the supplier\'s batch number.',
    'Twenty items counted each week until the screen and the shelf agree.',
  ], 'The materials below their buying level today, and the name of the person who has been told.'],
  t: ['We cannot trace a batch', 'Batches and traceability', [
    'The supplier\'s batch number typed or scanned when goods come in.',
    'Each production order records the batches it used and gives the finished goods a number of their own.',
    'Each delivery note lists the batch numbers that left, beside the customer\'s name.',
  ], 'One supplier batch followed to every customer who received it, with a stopwatch running.'],
  c: ['We do not know what a job cost', 'Production orders and costing', [
    'Materials issued to an order on the screen, never simply taken from the shelf.',
    'Time booked against the order at the bench, on a tablet or with a scanner.',
    'Scrap recorded with a reason, so that the loss lands on the product that caused it.',
  ], 'A finished order with its planned cost and its real cost side by side.'],
  d: ['Delivery dates keep slipping', 'Production orders and planning', [
    'Every customer order becomes a production order with a due date.',
    'A waiting time is set for each bought item, so a shortage shows before the start date.',
    'One screen for the week: waiting, started, finished and late.',
  ], 'An order whose material will arrive late, flagged before the day it should start.'],
};
const TOOL = `
<style>
.fm{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.fm-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .fm-q b{ display:block; margin-bottom:10px; }
.fm-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .fm-o.k3{ grid-template-columns:repeat(3,1fr); } .fm-o.k4{ grid-template-columns:repeat(2,1fr); } }
.fm-o button{ min-height:50px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.fm-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .fm-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.fm-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .fm-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.fm-r p{ margin:10px 0 0; } .fm-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.fm-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .fm-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
.fm-r p.fm-s{ padding-top:12px; border-top:1px solid #2b506e; } .fm-r p.fm-s strong{ color:#fff; }
</style>
<div class="fm" id="fm">
  <div class="fm-q"><b id="fm-a">How do you make things?</b><div class="fm-o k3" role="group" aria-labelledby="fm-a">${Object.keys(KIND).map((k) => `<button type="button" data-g="k" data-k="${k}" aria-pressed="false">${KIND[k][0]}</button>`).join('')}</div></div>
  <div class="fm-q"><b id="fm-b">What goes wrong most days?</b><div class="fm-o k4" role="group" aria-labelledby="fm-b">${Object.keys(PAIN).map((k) => `<button type="button" data-g="p" data-k="${k}" aria-pressed="false">${PAIN[k][0]}</button>`).join('')}</div></div>
  <div class="fm-r" id="fm-r" aria-live="polite"><b class="t">Two answers, one place to start.</b><p>Pick one button in each row.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('fm'), out = document.getElementById('fm-r'), K = ${JSON.stringify(Object.fromEntries(Object.keys(KIND).map((k) => [k, KIND[k][1]])))}, P = ${JSON.stringify(Object.fromEntries(Object.keys(PAIN).map((k) => [k, PAIN[k].slice(1)])))}, a = {}, W = ['First', 'Then', 'After that'];
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    if (!a.k || !a.p) { out.innerHTML = '<b class="t">One more answer.</b><p>Pick a button in the other row as well.</p>'; return; }
    var j = P[a.p];
    out.innerHTML = '<b class="t">Start with: ' + j[0].toLowerCase() + '.</b><p>' + K[a.k] + '</p><ol>' + j[1].map(function (x, i) { return '<li><span>' + W[i] + '</span>' + x + '</li>'; }).join('') + '</ol><p class="fm-s"><strong>Ask any supplier to show you:</strong> ' + j[2] + '</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/erp-software-for-manufacturing-uk/',
  title: 'Manufacturing ERP Software UK: Records, Job by Job',
  description: 'ERP software for manufacturing in the UK: what to record at each job, which module first. We build a working demo first, then quote.',
  h1: 'Manufacturing ERP software in the UK: the records behind every job',
  lede: 'A factory makes two things at once: the product, and the record of how it was made. UK rules care a great deal about the second. This guide walks through seven jobs on a factory floor, says what manufacturing ERP software has to write down at each one, and names the UK rule waiting for that record, with its official source.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Manufacturing ERP software in the UK: a lamp maker runs along a Dartmoor path at golden hour with a copper lamp for a customer.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is manufacturing ERP software?', 'How long must we keep a technical file?', 'Can the UKCA mark go on a label?', 'Which module should we start with?'],
  llms: 'What ERP software for manufacturing has to record at seven jobs on a UK factory floor (bill of materials, purchasing and goods in, stock and batches, production orders, quality checks, costing, despatch and invoice) and the UK rule behind each record, read at gov.uk on 23 December 2026: technical documentation for UKCA or CE marked products kept typically 10 years after each individual product is placed on the Great Britain market, the batch reference and complaints register for consumer products under the General Product Safety Regulations 2005, the Food Standards Agency duty to identify suppliers and food business customers, company stock and stocktake records kept 6 years, invoices as VAT records kept at least 6 years with a digital link to the accounts package, the UKCA label date of 31 December 2027, and Made Smarter Adoption for small manufacturers in England; with a which-module-first tool, questions for suppliers and three sample screens for a made-up Tavistock lamp works',

  hubPic: { src: IMG + 'emu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'emu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in a forest green work jacket running along a moorland path on Dartmoor at golden hour with a copper lamp in her hands, a colleague in a copper-coloured jumper running a step behind.',
    caption: 'An AI-made picture. Carrying the lamp to the customer takes an evening. The record of how it was made has to be there for years.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Manufacturing ERP software is one system that records every job in a factory: the bill of materials, purchasing, stock and batches, production orders, quality checks, costing and despatch. In the UK those records also answer the rules. Technical documentation for UKCA or CE marked products is typically kept for 10 years after each item goes on the market. Consumer goods carry a product reference or batch where that is reasonable. Year-end stock counts and invoices are kept for six years or more. Begin with the module that cures your worst daily problem.</p>`,

  sections: [
    {
      id: 'job-by-job', toc: 'Seven jobs, seven records', h2: 'What must ERP software for manufacturing record, job by job?',
      html: `
<p>Feature lists describe software. A factory is better described by its jobs. Each job leaves a record, and in the UK somebody may ask for most of those records later. Judge a system one job at a time: what does it write down, and which rule is waiting for it?</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Job on the floor</th><th scope="col" class="us">What the software must record</th><th scope="col">The UK rule that touches it</th></tr></thead>
<tbody>
<tr><th scope="row">Bill of materials</th><td class="us">Every part and quantity, with a revision number and a date</td><td>For UKCA or CE marked products, design documents go in the technical file and design changes are noted</td></tr>
<tr><th scope="row">Purchasing and goods in</th><td class="us">The order, the delivery note, the supplier's batch number and the bill</td><td>Company records show all goods bought, and from whom. A food business must be able to name its suppliers</td></tr>
<tr><th scope="row">Stock and batches</th><td class="us">Live quantity by shelf and batch, and every stocktake</td><td>Year-end stock, and the stocktakings behind the figure, are accounting records</td></tr>
<tr><th scope="row">Production orders</th><td class="us">Which material batches went into which product batch, who made it and when</td><td>A consumer product or its packaging carries a product reference or batch, where reasonable</td></tr>
<tr><th scope="row">Quality checks</th><td class="us">Test results, failures, complaints and what was done</td><td>Test reports and risk assessments go in the technical file. Safety complaints may need a register</td></tr>
<tr><th scope="row">Costing</th><td class="us">Materials at the price paid, time booked, scrap and the value of stock</td><td>The calculations behind the annual accounts and Company Tax Return must be kept</td></tr>
<tr><th scope="row">Despatch and invoice</th><td class="us">What left, in which batch, for which customer, and the invoice</td><td>Copies of every invoice are VAT records. The time, value and VAT of each sale are kept digitally</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a small screen, slide the table sideways to read all three columns.</p>
<p>The right-hand column is a list of people who may knock: Trading Standards, HMRC, a food safety officer, a customer's auditor.</p>
<p>The kinds of production and the published prices are in our earlier guide to <a href="/blog/manufacturing-erp-software-uk.html">manufacturing ERP software in the UK</a>.</p>`,
    },
    {
      id: 'first-module', toc: 'Which module first?', h2: 'Which module should your factory start with?',
      html: `
<p>Nobody needs all seven jobs in the system on day one. Two answers choose where to begin.</p>
${TOOL}
<p>The rule behind the tool: cure the problem that costs you something every day, then move to the next. Your answers stay in your browser. If MRP came up in a sales call unexplained, our plain guide to <a href="/blog/mrp-vs-erp-vs-wms.html">MRP, ERP and WMS</a> sorts the three out.</p>`,
    },
    {
      id: 'product-records', toc: 'UKCA and CE records', h2: 'What records do UKCA and CE marked products need, and for how long?',
      html: `
<p>Many manufactured products need a conformity marking before they are sold in Great Britain: the UKCA marking, or the CE marking, which the UK continues to recognise. Not every product needs one. Where one applies, the government's guide, last updated on 21 August 2026, lists what the maker has to hold.</p>
<ul class="rwx-checks">
<li><strong>A technical file</strong><span>Test reports, design documents and risk assessments. In most cases it can be digital.</span></li>
<li><strong>A Declaration of Conformity</strong><span>A formal statement that the product complies. It may carry a serial number, model or type.</span></li>
<li><strong>Marks on the product</strong><span>The maker's name and postal address and, where that product's rules ask, a type, batch or serial number.</span></li>
<li><strong>A clock for each item</strong><span>Documents are kept for the period in the legislation, typically 10 years, after each individual product is placed on the market, “rather than the first product of a production run”.</span></li>
<li><strong>A way to act</strong><span>A maker with reason to believe a product does not conform must put it right at once, or withdraw or recall it.</span></li>
</ul>
<p>The fourth line is where software earns its keep. A lamp sold today starts its own ten years today. A system that knows the despatch date of every batch can say which files must still exist, and which revision each item was built to.</p>
<p>In most sectors the UKCA marking may sit on a label fixed to the product, or on a document that travels with it, until 11pm on 31 December 2027. Periods and details differ by product, so read the regulations for your sector.</p>`,
    },
    {
      id: 'trace', toc: 'Tracing a batch', h2: 'How fast can you trace one batch, back and forward?',
      html: `
<p>Two official pages describe one duty from two sides.</p>
<p><strong>Consumer products.</strong> The guidance on the General Product Safety Regulations 2005 says a producer must allow for traceability: its name and address, and a product reference or batch, on the product or its packaging where reasonable. As far as is reasonable, producers also test samples, look into safety complaints and, if necessary, keep a register of them. A producer who learns that a product poses a risk must tell an enforcement authority in writing, normally local Trading Standards.</p>
<p><strong>Food.</strong> The Food Standards Agency says a business that believes its food is harmful or unfit should withdraw or recall it immediately and tell its local authority. For that, it has to be able to identify its suppliers and its food business customers.</p>
<p>In software, a trace is a chain of three links, each made on a different day by a different person.</p>
<ol class="rwx-steps">
<li><strong>At the door.</strong> The supplier's batch number is typed or scanned when the delivery is booked in.</li>
<li><strong>On the order.</strong> The production order records the batches it used, and gives the finished goods a batch number of their own.</li>
<li><strong>At despatch.</strong> The delivery note lists the batch numbers that left, beside the customer.</li>
</ol>
<p>Lose one link and the trace becomes a hunt through paper. Keep all three and one supplier batch number returns a short list: orders, finished batches, customers, and what is still on your shelf.</p>`,
    },
    {
      id: 'tax-records', toc: 'Stock counts and invoices', h2: 'What do the tax rules ask of a factory\'s stock and despatch records?',
      html: `
<p>Nobody from HMRC walks your production line. Two record rules reach the stockroom and the despatch bay all the same.</p>
<p><strong>The stock count.</strong> For a limited company, GOV.UK lists the stock owned at the end of the financial year, and the stocktakings used to work out that figure, among the accounting records. All goods bought and sold are there too, with who supplied them and who bought them, unless the company is a retailer. The records are kept for 6 years after that financial year closes, sometimes longer. So the count sheets matter as much as the total. A system saves each count with its date, the counter's name and every correction.</p>
<p><strong>The invoice at despatch.</strong> Copies of every invoice are VAT records, kept for at least 6 years. If the factory system raises the invoices and a separate accounts package sends the VAT return, the two have to be joined by a digital link, such as a file that one exports and the other imports. Retyping the figures does not qualify. Ask your accountant where your digital VAT records begin, and plan that link before the first invoice.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: one supplier batch traced at a made-up lamp works',
      html: `
<p>Demo Tamar Lamp Works is a factory in Tavistock, Devon, that we made up. Isla and seventeen others make copper outdoor lamps with green enamel shades. On Tuesday 2 March 2027 a supplier rings: one batch of brass lamp holders may crack in a hard frost. Each screen is marked SAMPLE, and every number on it is invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}emu-desk.webp" alt="Sample batch trace for a made-up Tavistock lamp works: one supplier batch of lamp holders followed through goods in, three production orders and twelve delivery notes to nine customers, in 41 seconds." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}emu-tab.webp" alt="Sample record clock on a tablet: seven records, each with how long it must be kept, six ticks and one warning where a risk assessment is one revision behind the lamp." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}emu-phone.webp" alt="Sample quality check on a phone at the bench: an earth test for a production order of 60 lanterns, 38 tested, one failure with its reason, and large pass and fail buttons." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>We designed these sample screens: a batch trace to ask any supplier for, a clock for every record, and a test result saved at the bench.</figcaption>
</figure>
<p>Isla's answer takes under a minute: 260 lamps used that batch, 214 went to nine customers, 46 are still in the building. It is three links, made on three ordinary days by people whose screen asked for the batch number.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}emu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/erp-software-for-manufacturing-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four record rules for UK factories in 15 seconds: keep the technical file, mark the batch on the product, log every safety complaint, and keep the year-end stock count. AI made the scenes, and we wrote the words.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask at a manufacturing ERP software demo?',
      html: `
<p>Take these to every demonstration, and watch each answer happen on screen.</p>
<ol class="rwx-checks">
<li><strong>Show me one bill of materials with two revisions.</strong><span>Which one was last month's order built to?</span></li>
<li><strong>Where does the supplier's batch number go when a delivery arrives?</strong><span>If nobody asks for it at the door, nothing later can find it.</span></li>
<li><strong>Trace one supplier batch to every customer while I time you.</strong><span>Then go back, from one customer's lamp to the delivery.</span></li>
<li><strong>Where do test results and complaints live?</strong><span>On the batch, with the report attached, not in somebody's inbox.</span></li>
<li><strong>Which records can we still open in ten years?</strong><span>And in what file format, if we stop paying you?</span></li>
<li><strong>How do invoice figures reach our accounts package?</strong><span>Listen for an export, an import or a direct connection.</span></li>
<li><strong>What does the person at the bench actually press?</strong><span>Count the taps for one finished item, with gloves on.</span></li>
</ol>
<p><strong>Asking an AI assistant first?</strong> Give it your two answers from the tool above and ask where each claim comes from. Then check any period or date it quotes against the official pages listed below, because those pages change.</p>
<p><strong>Is there help nearby?</strong> If your factory is in England, look at Made Smarter Adoption. The Department for Business and Trade describes it as support for small and medium-sized manufacturers to adopt digital technology, through expert advice, a digital roadmap, leadership and skills training, and grant funding. It is run region by region, so ask the team for your area what a project like yours could receive, and whether a supplier outside the UK is acceptable. We have no link with the programme.</p>
<p>How a build is phased is in our <a href="/blog/erp-implementation-uk-guide.html">ERP implementation guide for the UK</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Manufacturing ERP with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, a web design company and a digital marketing agency, based in Kochi in Kerala, India. There is no UK office, and you should know that first. The work is done online, over video calls, WhatsApp and email. In winter Kochi is five and a half hours ahead of London, in summer four and a half, so a question sent as your shift ends is waiting for us the next morning.</p>
<p>We build custom ERP software, which we call TAP ERP. It has been built for a tyre distributor, whose system is the source of a <a href="/demo/">live demo you can open</a>, and for a shipyard, where each ship is a long project that carries its own materials, labour and costs: see <a href="/results/viraat-marine-erp/">the shipyard project</a>.</p>
<p>Your factory is neither, so the first step is to learn your floor as it is: what comes in, how it is made, how it gets checked and how it goes out. A written plan and a price follow, and nothing is built until you have both. The build then goes in stages, so the first useful part reaches you early.</p>
<p>The detail for British firms is on <a href="/uk/erp/">our page about ERP for UK firms</a>. To try before you talk, ask for <a href="/erp-free-trial/">a two-week trial of the software</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what goes wrong most days.', text: 'Two lines are enough: how you make things, and the problem that costs you every day. Our answer comes by email or WhatsApp: the records we would start with.' },

  faq: [
    { q: 'What is manufacturing ERP software?', a: 'One system that records every job in a factory: the bill of materials, purchasing and goods in, stock and batches, production orders, quality checks, costing, despatch and invoicing. Every job lands in one place, so a question about a batch, an order or a cost becomes a search.' },
    { q: 'What does batch traceability mean in ERP software for manufacturing?', a: 'Three linked records: the supplier\'s batch number taken at goods in, the production order that says which batches went into which finished batch, and the delivery note that names the customer. Together they follow one batch back to its supplier and forward to every customer.' },
    { q: 'How long must a UK manufacturer keep technical documentation?', a: 'For products under the UKCA and CE rules, the government\'s guide says documentation is kept for the period set in the legislation, typically 10 years, after each individual product is placed on the Great Britain market. The period can differ by product.' },
    { q: 'How long must a factory keep its stocktake records?', a: 'For a limited company, GOV.UK lists the stock held at the end of the financial year, and the stocktakings behind that figure, among the accounting records. They are kept for 6 years after that financial year closes, and sometimes longer. Copies of invoices are VAT records, kept for at least 6 years.' },
    { q: 'Can the UKCA marking go on a label instead of the product?', a: 'In most sectors, yes, for now. The government\'s guide says the UKCA marking may be placed on a label fixed to the product, or on a document that accompanies it, until 11pm on 31 December 2027. Some sectors, such as construction products and medical devices, have rules of their own.' },
    { q: 'Is there government help for small manufacturers going digital?', a: 'In England, yes. The Department for Business and Trade says Made Smarter Adoption supports small and medium-sized manufacturers with expert advice, digital roadmaps, leadership and skills training, and grant funding. Delivery is regional, so ask what your area offers.' },
    { q: 'Is Demo Tamar Lamp Works a real factory?', a: 'No. The lamp works, its people, its supplier and every number on its screens are our invention, and the sample screens are our own design.' },
  ],

  video: {
    name: 'Four record rules for UK factories, in 15 seconds',
    description: 'A 15-second film for UK manufacturers with four record rules on screen: keep the technical file, typically for 10 years after each product goes on the market; mark a product reference or batch on consumer goods; look into every safety complaint and keep a register where needed; and keep the year-end stock count for 6 years.',
    src: '/assets/videos/blog/erp-software-for-manufacturing-uk.mp4',
    poster: IMG + 'emu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/manufacturing-erp-software-uk.html' },
    { tag: 'Guide', url: '/blog/erp-implementation-uk-guide.html' },
    { tag: 'Guide', url: '/blog/benefits-of-erp-uk.html' },
    { tag: 'Service', url: '/uk/erp/', title: 'Custom ERP software for UK businesses' },
    { tag: 'Live demo', url: '/demo/', title: 'Business software you can open and try' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'GOV.UK: Placing UKCA or CE marked products on the market in Great Britain (updated 21 August 2026)', url: 'https://www.gov.uk/guidance/placing-ukca-or-ce-marked-products-on-the-market-in-great-britain' },
    { label: 'Office for Product Safety and Standards: General Product Safety Regulations 2005, Great Britain (statutory guidance)', url: 'https://www.gov.uk/government/publications/general-product-safety-regulations-2005/general-product-safety-regulations-2005-great-britain' },
    { label: 'Food Standards Agency: Food incidents, product withdrawals and recalls', url: 'https://www.gov.uk/guidance/food-incidents-product-withdrawals-and-recalls' },
    { label: 'GOV.UK: Keeping VAT records, with digital records and digital links', url: 'https://www.gov.uk/charge-reclaim-record-vat/keeping-vat-records' },
    { label: 'GOV.UK: Company and accounting records of a limited company', url: 'https://www.gov.uk/running-a-limited-company/company-and-accounting-records' },
    { label: 'Department for Business and Trade: Made Smarter Adoption, impact and process evaluation (30 July 2026)', url: 'https://www.gov.uk/government/publications/made-smarter-adoption-impact-and-process-evaluation' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Tamar Lamp Works is invented, and so are the numbers on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
