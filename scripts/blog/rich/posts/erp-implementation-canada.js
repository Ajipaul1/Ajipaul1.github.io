'use strict';
// Target: "erp implementation" in Canada (480 a month, difficulty 38), numbers from the owner's keyword research of 8 Dec 2026.
// Canada set of 28 Dec 2026. Angle: the Canadian switch-over, in four decisions (what to move, when to switch, what to set
// up, what to test), with eight go-live tests whose expected figures come from the Canada Revenue Agency's rate table.
// Not repeated here: the date pickers of the UK and UAE implementation guides, and the province calculator of
// /blog/erp-software-canada/. Sources read on 28 Dec 2026. No competitor names, no prices, no promised durations.
// No film yet: the film allowance refills in January 2027.
const IMG = '/assets/images/blog/erp-implementation-canada/';

// Pictures redone 30 Dec 2026 on the owner's word (rule 8): candid and ordinary, nobody looks at the camera, a business that can afford real software: a steel fabrication shop in Hamilton with an office, staff and a shop floor. Reference photos of Hamilton metal fabrication shops looked at first.
const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}eic-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const f = (n) => n.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const BASE = 1000;
const SALES = [
  ['Ontario', [['HST', 13]]],
  ['Alberta', [['GST', 5]]],
  ['Quebec', [['GST', 5], ['QST', 9.975]]],
  ['British Columbia', [['GST', 5], ['PST', 7]]],
  ['Nova Scotia', [['HST', 14]]],
];
const saleRows = SALES.map(([prov, taxes], i) => {
  const parts = taxes.map(([name, rate]) => [name, rate, Math.round(BASE * rate) / 100]);
  const total = BASE + parts.reduce((a, p) => a + p[2], 0);
  return `<tr><th scope="row">${i + 1}. Sale of ${f(BASE)} to ${prov}</th><td>${parts.map((p) => `${p[0]} ${p[1]}%: ${f(p[2])}`).join('<br>')}</td><td class="us">Invoice total ${f(total)}</td></tr>`;
}).join('\n');

const TESTS = ['Ontario sale', 'Alberta sale', 'Quebec sale', 'British Columbia sale', 'Nova Scotia sale', 'Credit note', 'Tax report', 'Six-year invoice'];

const TOOL = `
<style>
.egl{ border:1px solid var(--line); border-radius:18px; background:#fff; margin:22px 0 10px; overflow:hidden; }
.egl-h{ padding:16px 22px; border-bottom:1px solid var(--line); font-weight:700; }
.egl-l{ list-style:none; margin:0; padding:8px 12px; display:grid; grid-template-columns:repeat(2,1fr); gap:6px; } @media(max-width:640px){ .egl-l{ grid-template-columns:1fr; } }
.egl-l li{ margin:0; } .egl-l label{ display:flex; align-items:center; gap:12px; min-height:48px; padding:6px 10px; border-radius:9px; cursor:pointer; font-weight:600; color:#0B2036; }
.egl-l label:hover{ background:#f3f6f9; } .egl-l input{ width:22px; height:22px; accent-color:#12355B; flex:none; }
.egl-r{ padding:18px 22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .egl-r b{ display:block; font-size:1.3rem; color:#fff; }
.egl-bar{ height:10px; border-radius:6px; background:#17466b; margin-top:12px; overflow:hidden; } .egl-bar i{ display:block; height:100%; width:0; background:#8FE3B0; transition:width .25s; }
</style>
<div class="egl" id="egl">
  <div class="egl-h" id="egl-a">Tick each test when the new system gives the figure in the table.</div>
  <ul class="egl-l" aria-labelledby="egl-a">${TESTS.map((t, i) => `<li><label><input type="checkbox" data-i="${i}"> <span>Test ${i + 1}: ${t}</span></label></li>`).join('')}</ul>
  <div class="egl-r" id="egl-r" aria-live="polite"><b>0 of 8 tests passed.</b><span>Do not switch yet.</span><div class="egl-bar"><i></i></div></div>
</div>
<script>
(function () {
  var box = document.getElementById('egl'), out = document.getElementById('egl-r');
  box.addEventListener('change', function () {
    var n = box.querySelectorAll('input:checked').length, left = 8 - n;
    var msg = n === 8 ? 'Every figure matches. The tax side is ready for go-live.' : n >= 5 ? left + ' still to pass. Fix these before you choose a date.' : 'Do not switch yet.';
    out.innerHTML = '<b>' + n + ' of 8 tests passed.</b><span>' + msg + '</span><div class="egl-bar"><i style="width:' + (n * 12.5) + '%"></i></div>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/erp-implementation-canada/',
  title: 'ERP Implementation in Canada: 8 Tests Before Go-Live',
  description: 'ERP implementation in Canada: what to move, when to switch and eight tests before go-live. We build a working demo first, then quote.',
  h1: 'ERP implementation in Canada: move, set up, test, then switch',
  lede: 'Most guides to ERP implementation describe the same stages in the same order, and they are right as far as they go. What they leave out is the part that is Canadian. Here a new system has to carry six years of records, start on the right day for the tax return and the pay slips, charge a different tax in each province, and sometimes speak French. This guide takes those four decisions in order, and ends with eight tests you can run yourself.',
  datePublished: '2026-12-28',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP implementation in Canada: the owner and the office manager of a steel fabrication shop in Hamilton study a printed plan on a work table, the shop floor behind them.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'When should we switch to a new ERP?', 'How many years of data must we move?', 'How do we test tax in a new ERP?', 'Does an ERP in Quebec need French?'],
  llms: 'ERP implementation in Canada, as four decisions and eight tests. What to move: the Canada Revenue Agency asks businesses to keep invoices and records for six years from the end of the year they relate to, so older data is either migrated or kept readable. When to switch: at the start of a GST/HST reporting period (annual, quarterly or monthly, assigned by annual taxable supplies) and, for payroll, at 1 January, because T4 slips cover a calendar year and are due by the last day of February. What to set up: the tax of each province and French for Quebec. What to test: eight go-live tests with expected figures, such as a sale of 1,000.00 to Ontario giving HST of 130.00 and to Quebec giving GST of 50.00 plus QST of 99.75.',

  hubPic: { src: IMG + 'eic-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'eic-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of the owner and the office manager of a steel fabrication shop in Hamilton, Ontario, both in safety glasses, studying a large printed plan on a steel work table, steel beams on racks and a welder at work far behind them.',
    caption: 'An AI-made picture. The shop keeps working while its system changes. So the switch is planned around the work, and around the tax period.' },

  answerHtml: `
<p><span class="tag">Short answer</span>ERP implementation is the work of moving a business from its old tools to one new system: agreeing what it must do, setting it up, moving the data, testing, training people and switching over. In Canada four decisions matter most. Keep six years of records readable. Switch at the start of a GST/HST reporting period, and move payroll at 1 January. Set up the tax of every province you sell to, and French where Quebec is involved. Then test real invoices against the Canada Revenue Agency's rates before go-live.</p>`,

  sections: [
    {
      id: 'stages', toc: 'The stages', h2: 'What are the stages of an ERP implementation?',
      html: `
<p>Seven, in almost every project, whatever the software.</p>
<ol class="rwx-steps">
<li><strong>Scope.</strong> Write down what the system must do, in plain sentences that staff can check.</li>
<li><strong>Setup.</strong> Configure the system to match: products, customers, taxes, users and what each user may see.</li>
<li><strong>Data.</strong> Clean the old records and move them across.</li>
<li><strong>Test.</strong> Run real work through the new system and compare the results with known answers.</li>
<li><strong>Train.</strong> Teach each person their own screens, using their own data.</li>
<li><strong>Switch.</strong> Stop entering work in the old system and start in the new one, on a chosen day.</li>
<li><strong>Support.</strong> Stay close for the first weeks, when small problems appear.</li>
</ol>
<p>The order is the same in Toronto as anywhere else. The four decisions below are where a Canadian project differs, and each one is cheaper to take at the start than to repair at the end.</p>`,
    },
    {
      id: 'what-to-move', toc: 'What to move', h2: 'How many years of data should you move?',
      html: `
<p>Start from the rule, not from the storage bill. The Canada Revenue Agency's guide for GST/HST registrants says you have to keep all sales and purchase invoices and other records for six years from the end of the year to which they relate, and that it may ask you to keep them longer.</p>
<figure class="rwx-pic"><img src="${IMG}eic-p2.webp" alt="AI-made picture of a woman in a white cowboy hat and a red plaid shirt in a ranch office, laughing as she sorts old paper records from wooden drawers and shelves beside a sunny window." width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> Six years of records have to stay within reach, whichever system they live in.</figcaption></figure>
<p>That gives two honest choices:</p>
<ul>
<li><strong>Move the six years.</strong> Everything lives in one place. The price is a longer and more careful data stage, because old records are rarely clean.</li>
<li><strong>Move what is live, and keep the rest readable.</strong> Bring across customers, suppliers, products, open orders, unpaid invoices and this year's entries. Keep the old system, or a read-only copy of its data, until the six years have passed.</li>
</ul>
<p>Most smaller firms choose the second. The mistake is a third path that nobody chooses on purpose: moving one year, switching off the old system to save its licence, and finding out during a review that the 2022 invoices cannot be opened. Decide which path you are on in the first week, and write it down.</p>
${fig(2, 'AI-made picture of the office manager of the fabrication shop lifting a ring binder out of a row of archive boxes on a metal shelf in the records room.', 'Old invoices still have to open after the switch. Decide early where they will live.')}`,
    },
    {
      id: 'when-to-switch', toc: 'When to switch', h2: 'When is the right day to go live in Canada?',
      html: `
<p>On a boundary. A return or a slip that is built from two systems is twice the work and twice the risk.</p>
<figure class="rwx-pic"><img src="${IMG}eic-p3.webp" alt="AI-made picture of the same woman swinging open a big wooden ranch gate at sunrise, hat in hand, with golden grass, low mist and the Rocky Mountains behind her." width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> Go through the gate at the start of a period, not in the middle of one.</figcaption></figure>
<p><strong>The tax boundary.</strong> The Canada Revenue Agency assigns each registrant a GST/HST reporting period by its annual taxable supplies: annual at 1.5 million dollars or less, quarterly above that and up to 6 million dollars, monthly above 6 million. Go live on the first day of one of your periods, so that each return comes from one system only.</p>
<p><strong>The payroll boundary.</strong> If the new system will run payroll, the best day is 1 January. T4 slips cover a calendar year, and the agency's guide for employers says you must give employees their slips by the last day of February following that year. A switch in July means that one slip is built from two sets of figures.</p>
<p><strong>The business boundary.</strong> Avoid your busiest season, and avoid the week of your stock count. A quiet first week is worth more than an early date.</p>
<p>When the three boundaries do not fall on the same day, switch sales and stock at a tax boundary, and leave payroll in the old tool until the new year.</p>
${fig(3, 'AI-made picture of the owner of the fabrication shop standing at a large wall planner in the shop office, marking one day with a pen.', 'Choosing the day. Sales and stock switch at a tax boundary, payroll waits for the new year.')}`,
    },
    {
      id: 'what-to-set-up', toc: 'The Canadian setup', h2: 'What has to be set up differently for Canada?',
      html: `
<p><strong>Tax by province.</strong> Canada has no single sales tax. Some provinces use one harmonized tax, some add a provincial tax to the federal one, and some charge the federal tax alone. The agency's guide says special rules decide the place of supply, so ask your accountant which rule fits your sales before the taxes are configured. Our guide to <a href="/blog/erp-software-canada/">ERP software in Canada</a> has the full table of 13 regions and a calculator.</p>
<p><strong>French.</strong> The Government of Quebec lists among the duties of businesses that software be made available in French unless no French version exists, and that contracts, invoices and receipts for consumers be written in French. If you have customers or staff in Quebec, decide at the scope stage which screens and which documents need French. Adding a language after go-live touches every screen and every printed form.</p>
<p><strong>Two currencies.</strong> If you buy or sell across the border, set up Canadian and US dollars from the first day, with a clear rule for which exchange rate is used and when.</p>
<p><strong>Where the data sits.</strong> A cloud system may keep your records on servers outside Canada. That is allowed, and it has conditions. The same guide to ERP software explains them.</p>`,
    },
    {
      id: 'tests', toc: 'Eight go-live tests', h2: 'How do you test an ERP before go-live?',
      html: `
<p>With real entries and known answers. Enter each test below in the new system and compare what it shows with the last column. The rates are the Canada Revenue Agency's, and each sale is for 1,000.00 Canadian dollars of a taxable item, taxed in the customer's province.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Test</th><th scope="col">Tax the system should show</th><th scope="col" class="us">What you should see</th></tr></thead>
<tbody>
${saleRows}
<tr><th scope="row">6. Credit note for test 1</th><td>HST 13%: minus ${f(130)}</td><td class="us">Customer balance back to 0.00</td></tr>
<tr><th scope="row">7. Tax report for tests 1 to 6</th><td>GST/HST collected: ${f(290)}<br>QST: ${f(99.75)}<br>PST: ${f(70)}</td><td class="us">Three separate lines, never one total</td></tr>
<tr><th scope="row">8. An invoice from six years ago</th><td>No new tax</td><td class="us">It opens, and every line can be read</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Test 7 is the one that catches most faults. The GST/HST figure is 130.00 + 50.00 + 50.00 + 50.00 + 140.00, less the 130.00 on the credit note. Quebec's QST and British Columbia's PST are different taxes and belong on their own lines.</p>
${TOOL}
<p>Your ticks stay in your browser. A provincial sales tax has its own list of what is taxable, so check your real products with your accountant as well.</p>
${fig(4, 'AI-made picture of the office manager and a shop worker in coveralls at a desk in the shop office, comparing two printed invoices line by line beside a computer.', 'A real invoice from the new system, checked line by line against the old one before go-live.')}`,
    },
    {
      id: 'who-does-what', toc: 'Who does what', h2: 'Who should do what during the project?',
      html: `
<p>Three roles, and none of them can be handed to the supplier.</p>
<ul>
<li><strong>One owner of the decision.</strong> A person inside your business who can say yes or no on the same day. Projects slow down when every question waits for a meeting.</li>
<li><strong>One owner of the data.</strong> Somebody who knows which customer records are duplicates and which stock codes are dead. The supplier can move data. Only you know which data is true.</li>
<li><strong>Your accountant.</strong> Bring them in before the taxes are configured and again for the tests above. An hour of their time at the start is cheaper than a corrected return.</li>
</ul>
<figure class="rwx-pic"><img src="${IMG}eic-p4.webp" alt="AI-made picture of the same woman at a wooden table on a ranch-house porch in evening light, going through papers with an older accountant and a young ranch hand." width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> The owner of the decision, the owner of the data and the accountant: three chairs at one table.</figcaption></figure>
<p>The supplier's part is to configure, to move, to train and to stay for the first weeks. Ask to see all four in the plan, with a name beside each.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'ERP implementation for Canadian businesses: how TechAuditPros works',
      html: `
<p>TechAuditPros builds business software in Kochi, Kerala, India. We have no office in Canada. We work with Canadian businesses online, by video call, WhatsApp and email.</p>
<p>You can see working systems before any decision, in our <a href="/demo/">live demos</a>, and you can ask for <a href="/erp-free-trial/">a two-week trial of the software</a> set up around your own way of working. Our page on <a href="/ca/erp/">custom ERP development for Canada</a> describes what we build. The same team builds websites and handles search, so your shop, your site and your system can share one set of data.</p>
<p>We are not accountants, and we do not give tax advice. We build the system so that your accountant's answers can be entered as settings, and tested, as in the eight tests above.</p>
${fig(5, 'AI-made picture of the owner of the fabrication shop on a phone call in the shop office, the shop floor visible through the window behind him.', 'One question about the plan, settled on a short call. Most of a project runs on calls and messages like this one.')}
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us your province and the day you would like to switch.', text: 'Add what you sell and which tools you use today. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is ERP implementation?', a: 'It is the work of moving a business from its old tools to one new system: agreeing what it must do, setting it up, moving the data, testing, training people, switching over and supporting the first weeks.' },
    { q: 'When is the best time to go live with an ERP in Canada?', a: 'On a boundary. Switch sales and stock on the first day of a GST/HST reporting period, so each return comes from one system. If the system runs payroll, 1 January is best, because T4 slips cover a calendar year and are due by the last day of February.' },
    { q: 'How many years of data must a Canadian business keep when it changes ERP?', a: 'The Canada Revenue Agency says to keep sales and purchase invoices and other records for six years from the end of the year to which they relate. You can move those years into the new system, or keep the old data readable until the six years have passed.' },
    { q: 'How do you test sales tax in a new ERP?', a: 'Enter a sale of 1,000.00 to several provinces and compare the tax with the Canada Revenue Agency rates: 130.00 HST in Ontario, 50.00 GST in Alberta, 50.00 GST plus 99.75 QST in Quebec, 50.00 GST plus 70.00 PST in British Columbia and 140.00 HST in Nova Scotia. Then check that the tax report keeps GST/HST, QST and PST on separate lines.' },
    { q: 'Does an ERP used in Quebec need to be in French?', a: 'The Government of Quebec lists among the duties of businesses that software be made available in French unless no French version exists, and that contracts, invoices and receipts for consumers be in French. Decide which screens and documents need French at the start of the project.' },
    { q: 'How often does a Canadian business file GST/HST returns?', a: 'The Canada Revenue Agency assigns the period by annual taxable supplies: annual at 1.5 million dollars or less, quarterly above that and up to 6 million dollars, and monthly above 6 million dollars. Smaller registrants may choose to file more often.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/erp-software-canada/' },
    { tag: 'Canada', url: '/ca/erp/', title: 'Custom ERP development for Canada' },
    { tag: 'Guide', url: '/blog/seo-company-canada/' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-canada/' },
    { tag: 'Demos', url: '/demo/', title: 'Live demos of our business software' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'Canada Revenue Agency: General Information for GST/HST Registrants (RC4022), reporting periods and records', url: 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4022/general-information-gst-hst-registrants.html' },
    { label: 'Canada Revenue Agency: Employers\' Guide, Filing the T4 Slip and Summary (RC4120)', url: 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4120/employers-guide-filing-t4-slip-summary.html' },
    { label: 'Canada Revenue Agency: GST/HST calculator (and rates), with the table of GST, HST and PST rates', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html' },
    { label: 'Gouvernement du Québec: Obligations des commerces et des entreprises en matière de langue française (in French)', url: 'https://www.quebec.ca/culture/langue-francaise/exercer-droits-langue-francaise/obligations' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software development company ourselves, with the help of AI tools. The pictures are AI-made, and the Hamilton fabrication shop is an example, not a client. The figures in the tests are worked from the rates published by the Canada Revenue Agency. This is general information, not tax or legal advice: check your own case with your accountant. Checked on 28 December 2026.',
};
