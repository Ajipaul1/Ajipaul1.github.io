'use strict';
// Target: "erp software" in Canada (2.9K a month, difficulty 39) with "cloud erp software" (260, difficulty 37),
// numbers from the owner's keyword research of 8 Dec 2026. Canada set of 28 Dec 2026.
// Angle: what ERP software must handle in Canada before any brand is chosen: 13 sales tax regions, the six-year
// record rule, the 30,000 dollar registration line and where cloud data may live. A tax-line calculator, no product list.
// Not repeated here: custom ERP development (that is /ca/erp/, which already shows on Google for it), and the UK, UAE,
// Australia and USA ERP guides. Every rule below was read at canada.ca and priv.gc.ca on 28 Dec 2026. No competitor names.
// No film yet: the film allowance refills in January 2027. The page is built without a video block until then.
const IMG = '/assets/images/blog/erp-software-canada/';

// Pictures redone 30 Dec 2026 on the owner's word (rule 8): candid and ordinary, nobody looks at the camera, a business that can afford real software: a lentil and pulse packing company in Regina with an office, a warehouse and trucks. Reference photos of Saskatchewan pulse plants looked at first.
const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}erc-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

// CRA table "GST/HST and PST rates", read 28 Dec 2026: [name, GST or HST %, kind, provincial tax % or null]
const TAX = {
  AB: ['Alberta', 5, 'GST', 0], BC: ['British Columbia', 5, 'GST', 7], MB: ['Manitoba', 5, 'GST', 7],
  NB: ['New Brunswick', 15, 'HST', null], NL: ['Newfoundland and Labrador', 15, 'HST', null], NT: ['Northwest Territories', 5, 'GST', 0],
  NS: ['Nova Scotia', 14, 'HST', null], NU: ['Nunavut', 5, 'GST', 0], ON: ['Ontario', 13, 'HST', null],
  PE: ['Prince Edward Island', 15, 'HST', null], QC: ['Quebec', 5, 'GST', 9.975], SK: ['Saskatchewan', 5, 'GST', 6], YT: ['Yukon', 5, 'GST', 0],
};

const ROWS = Object.keys(TAX).map((k) => {
  const [n, f, kind, p] = TAX[k];
  const prov = p === null ? 'None: it is inside the HST' : p === 0 ? 'None' : p + '%';
  const lines = p ? 'Two tax lines' : 'One tax line';
  const total = f + (p || 0);
  return `<tr><th scope="row">${n}</th><td>${kind} ${f}%</td><td>${prov}</td><td class="us">${lines}, ${String(Math.round(total * 1000) / 1000)}% in all</td></tr>`;
}).join('\n');

const TOOL = `
<style>
.ctx{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.ctx-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .ctx-q b{ display:block; margin-bottom:10px; }
.ctx-o{ display:grid; grid-template-columns:repeat(2,1fr); gap:8px; } @media (min-width:720px){ .ctx-o{ grid-template-columns:repeat(4,1fr); } }
.ctx-o button{ min-height:48px; padding:8px 10px; font:inherit; font-weight:600; line-height:1.2; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.ctx-o button[aria-pressed=true]{ background:#8C1D2C; border-color:#8C1D2C; color:#fff; } .ctx-o button:focus-visible, .ctx-q input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.ctx-q input{ width:100%; max-width:260px; min-height:48px; padding:8px 12px; font:inherit; font-weight:600; border:1.5px solid #63707f; border-radius:9px; color:#0B2036; }
.ctx-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .ctx-r b.t{ display:block; font-size:1.35rem; line-height:1.25; color:#fff; }
.ctx-r p{ margin:10px 0 0; } .ctx-r dl{ margin:14px 0 0; display:grid; grid-template-columns:1fr auto; gap:8px 18px; }
.ctx-r dt{ color:#dbe6ef; } .ctx-r dd{ margin:0; text-align:right; font-weight:700; color:#fff; font-variant-numeric:tabular-nums; }
.ctx-r dt.s, .ctx-r dd.s{ padding-top:10px; border-top:1px solid #2b506e; color:#F6C945; }
</style>
<div class="ctx" id="ctx">
  <div class="ctx-q"><b id="ctx-a">Which province or territory does the sale fall in?</b><div class="ctx-o" role="group" aria-labelledby="ctx-a">${Object.keys(TAX).map((k) => `<button type="button" data-k="${k}" aria-pressed="false">${TAX[k][0]}</button>`).join('')}</div></div>
  <div class="ctx-q"><b><label for="ctx-n">Amount before tax, in Canadian dollars</label></b><input id="ctx-n" type="number" inputmode="decimal" min="0" step="0.01" value="1000"></div>
  <div class="ctx-r" id="ctx-r" aria-live="polite"><b class="t">Tap a province to see the invoice lines.</b><p>The rates are the ones the Canada Revenue Agency lists. Nothing you type leaves this page.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('ctx'), out = document.getElementById('ctx-r'), inp = document.getElementById('ctx-n'), T = ${JSON.stringify(TAX)}, cur = null;
  function f(n) { return 'CAD ' + n.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function show() {
    if (!cur) return; var t = T[cur], a = Math.max(0, parseFloat(inp.value) || 0), x = Math.round(a * t[1]) / 100, y = t[3] ? Math.round(a * t[3]) / 100 : 0;
    var h = '<b class="t">' + t[0] + ': ' + (t[3] ? 'two tax lines' : 'one tax line') + ' on the invoice.</b><dl><dt>Amount before tax</dt><dd>' + f(a) + '</dd><dt>' + t[2] + ' at ' + t[1] + '%</dt><dd>' + f(x) + '</dd>';
    if (t[3]) h += '<dt>Provincial sales tax at ' + t[3] + '%</dt><dd>' + f(y) + '</dd>';
    h += '<dt class="s">Invoice total</dt><dd class="s">' + f(a + x + y) + '</dd></dl><p>' + (t[3] ? 'Your ERP software needs two tax accounts for this sale, because the federal tax and the provincial tax are kept apart.' : t[3] === null ? 'The HST is one tax that holds the federal and the provincial part, so one tax account is enough for this sale.' : 'Only the federal GST applies here, so one tax account is enough for this sale.') + '</p>';
    out.innerHTML = h;
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]'); if (!b) return; cur = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (z) { z.setAttribute('aria-pressed', z === b); }); show();
  });
  inp.addEventListener('input', show);
})();
</script>`;

module.exports = {
  url: '/blog/erp-software-canada/',
  title: 'ERP Software in Canada: 13 Tax Regions, One System',
  description: 'ERP software for Canada: the 13 sales tax regions it must handle, and the six-year record rule. We build a working demo first, then quote.',
  h1: 'ERP software in Canada: what it must handle before you choose one',
  lede: 'Most guides to ERP software start with a list of brands. This one starts with Canada. A system that runs your stock, orders and accounts here has to charge the right sales tax in thirteen provinces and territories, keep its records for six years, and hand them to the tax office in a form it can read. Check those first. Choosing the brand gets much easier afterwards.',
  datePublished: '2026-12-28',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP software in Canada: the owner of a lentil and pulse packing company in Regina checks a shipping list at her office desk, pallets of sacks and a forklift in the warehouse behind the window.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What sales tax does Ontario charge?', 'How long must records be kept in Canada?', 'Can ERP data sit outside Canada?', 'When must a business register for GST/HST?'],
  llms: 'What ERP software has to handle for a business in Canada before a brand is chosen: a table of the GST, HST and provincial sales tax rates for all 13 provinces and territories as listed by the Canada Revenue Agency; a calculator that shows the tax lines on an invoice for any province; the six-year record keeping rule and what it means when records sit on servers outside Canada; the 30,000 dollar small supplier line for GST/HST registration; what the federal privacy regulator says about processing personal data outside Canada; and eight questions to put to any ERP seller.',

  hubPic: { src: IMG + 'erc-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'erc-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of the owner of a lentil and pulse packing company in Regina, Saskatchewan, standing at her office desk and checking a printed shipping list against her computer, pallets of white sacks and a forklift in the warehouse behind the window.',
    caption: 'An AI-made picture. A packing company on the Prairies ships to every province. Its software has to know the tax in each one.' },

  answerHtml: `
<p><span class="tag">Short answer</span>ERP software is one system for a company's stock, orders, purchasing and accounts. In Canada it must do three things before anything else. It must charge the right sales tax in all 13 provinces and territories, from 5% GST in Alberta to 15% HST in New Brunswick. It must keep records for six years. And it must be able to hand those records to the Canada Revenue Agency in a readable electronic form, wherever its servers are.</p>`,

  sections: [
    {
      id: 'what-it-is', toc: 'What ERP software is', h2: 'What is ERP software, in plain words?',
      html: `
<p>ERP stands for enterprise resource planning. Behind the heavy name is a simple idea: one system, one set of numbers. A sale lowers the stock, raises an invoice, adds to the tax owed and shows up in the accounts, all in one step. Nobody types the same order into three programs.</p>
<p>A business usually starts to look for ERP software when the spreadsheets stop agreeing with each other. The stock sheet says twelve, the shelf says nine, and the accountant has a third number. If that sounds familiar, our plain guide to <a href="/blog/what-is-erp-software-plain-english.html">what ERP software is</a> covers the basics.</p>
<p>This page is about the part most guides skip. Canada has its own rules for tax and records, and a system that looks perfect in a demonstration can still fail on them.</p>`,
    },
    {
      id: 'tax-regions', toc: 'The 13 tax regions', h2: 'Which sales tax must ERP software charge in each province?',
      html: `
<p>Canada does not have one sales tax. It has a federal tax, the GST, and each province decides what sits beside it. Five provinces use one joined tax, the HST. Four add their own provincial tax as a second line. The rest charge the GST alone. This is the table the Canada Revenue Agency publishes.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Province or territory</th><th scope="col">GST or HST</th><th scope="col">Provincial sales tax</th><th scope="col" class="us">What the invoice needs</th></tr></thead>
<tbody>
${ROWS}
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>So a company in Regina that ships to Halifax, Montreal and Calgary in one morning deals with three different tax pictures before lunch. Good ERP software holds all thirteen, applies the right one to each sale, and keeps the federal and provincial amounts in separate accounts. Which rate applies to a given sale is a question for your accountant. Holding the rates and printing the right lines is the job of the software.</p>
${fig(2, 'AI-made picture of the loading dock of the packing company: a worker in a high-visibility vest scans a wrapped pallet of white sacks with a handheld scanner while a forklift carries another pallet towards an open truck.', 'One morning at the dock: three pallets, three provinces, three different tax pictures on the invoices.')}
<p>Rates change from time to time. That is why the system must let you edit a rate with a start date, without a programmer.</p>`,
    },
    {
      id: 'tax-lines', toc: 'Try the tax lines', h2: 'What do the tax lines look like on an invoice?',
      html: `
<p>Pick a province and an amount. The calculator shows the lines an invoice would carry, using the rates in the table above.</p>
${TOOL}
<p>Use it as a test in any demonstration. Ask the seller to raise the same invoice for British Columbia, Quebec and Ontario while you watch. Two tax lines, two tax lines with a rate that has three decimals, and one line. If that takes more than a minute, or needs a workaround, you have learned something useful early.</p>`,
    },
    {
      id: 'records', toc: 'Six years of records', h2: 'How long must the records stay, and where?',
      html: `
<p>The Canada Revenue Agency says that, as a general rule, you must keep all required records and supporting documents for six years from the end of the last tax year they relate to. For a company, the tax year is its fiscal period.</p>
<p>Records may be electronic. The agency asks that they can be made available to its officials in Canada, in an electronic format its software can read. If you keep your records on servers outside Canada, it says you must access those servers, or arrange for your staff to do so, and provide the records its officials require.</p>
<p>For anyone choosing ERP software, that turns into four plain checks:</p>
<ul class="rwx-checks">
<li><strong>Six full years.</strong> Can you still open an invoice from six years ago, with its tax lines, after two upgrades?</li>
<li><strong>Export.</strong> Can you export every record in a common format, such as CSV, without paying the seller for each request?</li>
<li><strong>After you leave.</strong> If you stop paying, how do you get your six years of data, and for how long is it kept?</li>
<li><strong>Location.</strong> Where are the servers, and how quickly can your staff pull records from them?</li>
</ul>
${fig(3, 'AI-made picture of the bookkeeper of the packing company at his desk, comparing a printed invoice with a desk calculator, a long shelf of plain ring binders behind him.', 'Six years of invoices, on a shelf and in the system. Both have to be openable on the day somebody asks.')}`,
    },
    {
      id: 'register', toc: 'The 30,000 dollar line', h2: 'When must a small business register for GST/HST?',
      html: `
<p>Small firms often ask whether they need all this yet. The agency's test is the small supplier limit. For most businesses, you are a small supplier while your taxable sales stay at or under 30,000 dollars over four consecutive calendar quarters. Go over that amount in a single calendar quarter, or over the four quarters, and you have to register. You may also register by choice before then.</p>
<p>The useful point for software is the phrase "four consecutive calendar quarters". It is a rolling total, not a calendar year. A system that only shows this year's sales will not warn you. Ask for a report that adds up the last four quarters, and an alert as the total gets close to the line.</p>`,
    },
    {
      id: 'cloud', toc: 'Cloud ERP and data', h2: 'Cloud ERP software in Canada: can the data sit outside the country?',
      html: `
<p>Cloud ERP software runs on the seller's servers and you open it in a browser. It suits most small and mid-size firms, because there is no server room to look after. The question Canadian owners ask is where the data lives.</p>
<p>The Office of the Privacy Commissioner of Canada has guidelines on this for the federal privacy law, PIPEDA. They say the law does not stop an organization from transferring personal information to another country for processing. They also say that the organization stays accountable for that information, under each arrangement it makes. In short: you may use servers abroad, and you remain answerable for what happens there.</p>
<p>So ask three things and get the answers in writing. In which country are the servers and the backups? Who at the seller can read your customers' and employees' details? What does the contract say about a breach? Some provinces have privacy laws of their own, so a firm that holds a lot of personal data should ask a privacy lawyer in its province as well.</p>`,
    },
    {
      id: 'questions', toc: 'Eight questions to ask', h2: 'What should you ask any ERP seller in Canada?',
      html: `
<p>Bring this list to every demonstration. A good seller answers each one in a sentence.</p>
<ol class="rwx-steps">
<li><strong>Show me an invoice for Quebec.</strong> Two tax lines, one of them at 9.975%.</li>
<li><strong>Change a tax rate from a future date.</strong> Can I do it myself?</li>
<li><strong>Open a six-year-old record.</strong> With its original tax lines.</li>
<li><strong>Export everything.</strong> In what format, how often, at what cost?</li>
<li><strong>Add up my last four quarters.</strong> Is there a report for the registration line?</li>
<li><strong>Where are the servers?</strong> Country, backups, and who can read the data.</li>
<li><strong>What happens when I leave?</strong> How I get my data, and when it is deleted.</li>
<li><strong>What is packaged and what is built?</strong> Which parts are standard, and which would be written for me?</li>
</ol>
${fig(4, 'AI-made picture of the owner walking along a warehouse aisle between tall racks of white sacks, talking on her phone with a folded printed list in her other hand.', 'The eight questions on one sheet of paper, read out on a call from the warehouse floor.')}
<p>The last question matters more than it looks. Packaged software is quicker to start and fits common ways of working. Custom software fits the way you already work, and it suits firms with an unusual process, such as job costing in a workshop or lot tracking in food. Many Canadian companies end up with a mix. Our older piece on <a href="/blog/full-service-vs-diy-erp-agency-canada.html">doing it yourself or using a full-service team</a> looks at who should do the work.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'ERP software for Canada from TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in Canada, and we say so plainly. We work with Canadian businesses online, by video call, WhatsApp and email. Kochi is ten and a half hours ahead of Toronto in winter and nine and a half in summer.</p>
<p>We build custom ERP software: stock, orders, job costing and billing in one system. For a Canadian client, the tax regions above are part of the plan from the first day. You can see how our systems look in the <a href="/demo/">live demos</a>, and read about our <a href="/ca/erp/">custom ERP work for Canadian business</a> and our <a href="/erp-software/">ERP software service</a>.</p>
<p>If you would rather try before you decide, ask for <a href="/erp-free-trial/">a two-week trial of the software</a>, set up around your own way of working. The same team builds websites and handles search, so your <a href="/ca/website-development/">website</a> and your system can talk to each other from the first day.</p>
${fig(5, 'AI-made picture of the owner and her bookkeeper at a small meeting table on a laptop video call split into four squares, three members of our team each at their own desk and the two of them in the fourth square.', 'A call with our team in Kochi. We work with Canadian businesses online: by video call, WhatsApp and email.')}
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us your province and what you sell.', text: 'Add one line about where your orders and stock live today. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is ERP software?', a: 'ERP software is one system that runs a company\'s stock, orders, purchasing and accounts from a single set of numbers. A sale lowers the stock, raises the invoice and adds to the tax owed in one step, so the same order is never typed into three programs.' },
    { q: 'What sales tax rates must ERP software handle in Canada?', a: 'All 13 provinces and territories. The Canada Revenue Agency lists HST of 13% in Ontario, 14% in Nova Scotia and 15% in New Brunswick, Newfoundland and Labrador and Prince Edward Island. British Columbia and Manitoba add 7% provincial tax to the 5% GST, Saskatchewan adds 6% and Quebec adds 9.975%. Alberta and the three territories charge the 5% GST alone.' },
    { q: 'How long must business records be kept in Canada?', a: 'The Canada Revenue Agency says that, generally, all required records and supporting documents must be kept for six years from the end of the last tax year they relate to. ERP software should keep old invoices readable, with their tax lines, for at least that long.' },
    { q: 'Can ERP records be kept on servers outside Canada?', a: 'The Canada Revenue Agency says that if you keep records on servers outside Canada, you must access those servers, or arrange for your staff to do so, and provide the electronic records its officials require. The records must be available to officials in Canada in a format their software can read.' },
    { q: 'Is cloud ERP software allowed to store personal data abroad?', a: 'Guidelines from the Office of the Privacy Commissioner of Canada say the federal privacy law does not prohibit transferring personal information to another country for processing, and that the organization stays accountable for it. Some provinces have their own privacy laws, so check the rules of your province too.' },
    { q: 'When does a Canadian business have to register for GST/HST?', a: 'For most businesses, when taxable sales go over 30,000 dollars in a single calendar quarter or over four consecutive calendar quarters. Below that line you are a small supplier and may register by choice. It is a rolling four-quarter total, so the software should report it that way.' },
    { q: 'Should a Canadian business choose packaged or custom ERP software?', a: 'Packaged software starts quickly and suits common ways of working. Custom software suits a business with an unusual process, such as job costing or lot tracking. Many companies use a mix. Either way, test the Canadian tax lines and the six-year record rule before signing.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/erp-implementation-canada/' },
    { tag: 'Guide', url: '/blog/seo-company-canada/' },
    { tag: 'Canada', url: '/ca/erp/', title: 'Custom ERP for Canadian business' },
    { tag: 'Guide', url: '/blog/what-is-erp-software-plain-english.html' },
    { tag: 'Guide', url: '/blog/full-service-vs-diy-erp-agency-canada.html' },
    { tag: 'Guide', url: '/blog/web-development-company-canada/' },
    { tag: 'Service', url: '/erp-software/', title: 'ERP software by TechAuditPros' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'Canada Revenue Agency: GST/HST calculator (and rates), with the table of GST, HST and PST rates', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html' },
    { label: 'Canada Revenue Agency: Where to keep your records, for how long and how to request the permission to destroy them early', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/keeping-records/where-keep-your-records-long-request-permission-destroy-them-early.html' },
    { label: 'Canada Revenue Agency: When to register for and start charging the GST/HST', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html' },
    { label: 'Office of the Privacy Commissioner of Canada: Guidelines for processing personal data across borders', url: 'https://www.priv.gc.ca/en/privacy-topics/airports-and-borders/gl_dab_090127/' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software company ourselves, with the help of AI tools. The pictures are AI-made, and the Regina packing company is an example, not a client. The tax rates are the ones listed by the Canada Revenue Agency on the day we read them, and rates can change. This is general information, not legal advice or tax advice for your case. Checked on 28 December 2026.',
};
