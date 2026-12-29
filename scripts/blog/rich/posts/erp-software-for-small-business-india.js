'use strict';
// Target: "erp software for small business" in India (320 searches, difficulty 27). Own-site check 29 Dec 2026: no India page of ours
// on this keyword. Twins: -usa (what is small, signs, IRS dates, hours tool) and -uk (spreadsheet or ERP, three parts, HMRC, cost).
// This page takes its own shape: the Indian turnover ladder. Which rule starts at which turnover (GST registration, composition,
// books of account, presumptive scheme, tax audit, e-invoice, HSN digits), a turnover checker, the 5% cash line, what section 35
// asks the software to record, the micro and small classes, and which part to start with by trade. Sources read on 29 Dec 2026.
// No competitor names, no prices. Four pictures, no film; each shows a small business moving from registers to one system.
const IMG = '/assets/images/blog/erp-software-for-small-business-india/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}esi-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const TOOL = `
<style>
.esi{ margin:20px 0; padding:18px; border:1.5px solid #d5dbe3; border-radius:14px; background:#fff; }
.esi-in{ display:grid; grid-template-columns:repeat(3,1fr); gap:14px 18px; align-items:end; }
.esi label{ display:block; font-weight:600; color:#0B2036; }
.esi input, .esi select{ display:block; width:100%; min-height:48px; margin-top:6px; padding:8px 12px; font:inherit; color:#0B2036; background:#fff; border:1.5px solid #63707f; border-radius:10px; box-sizing:border-box; }
.esi input:focus-visible, .esi select:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.esi-out{ margin-top:16px; color:#0B2036; }
.esi-out p{ margin:0 0 8px; font-weight:600; }
.esi-out ul{ margin:0; padding-left:20px; }
.esi-out li{ margin:0 0 8px; }
.esi-y{ color:#8a3b00; }
.esi-n{ color:#1b5e3a; }
@media (max-width:760px){ .esi-in{ grid-template-columns:1fr; } }
</style>
<div class="esi" id="esi">
<div class="esi-in">
<label for="esi-t">Yearly turnover, in lakh rupees<input type="number" id="esi-t" min="0" max="100000" step="1" value="180" inputmode="decimal" /></label>
<label for="esi-k">What you sell<select id="esi-k"><option value="g" selected>Goods only</option><option value="s">Services, or goods and services</option></select></label>
<label for="esi-c">Cash in your receipts and payments<select id="esi-c"><option value="hi" selected>More than 5% in cash</option><option value="lo">5% or less in cash</option></select></label>
</div>
<div class="esi-out" id="esi-r" aria-live="polite"></div>
</div>
<script>
(function () {
  var t = document.getElementById('esi-t'), k = document.getElementById('esi-k'), c = document.getElementById('esi-c'), r = document.getElementById('esi-r');
  function amt(n) { return n >= 100 ? (Math.round(n) / 100).toLocaleString('en-IN') + ' crore rupees' : n.toLocaleString('en-IN') + ' lakh rupees'; }
  function li(cls, head, text) { return '<li><strong class="' + cls + '">' + head + '</strong> ' + text + '</li>'; }
  function run() {
    var v = parseFloat(t.value);
    if (!(v > 0)) { r.innerHTML = '<p>Enter your yearly turnover in lakh rupees. For example, type 180 for 1.8 crore rupees.</p>'; return; }
    var goods = k.value === 'g', low = c.value === 'lo', o = [];
    var reg = goods ? 40 : 20, comp = goods ? 150 : 50, pres = low ? 300 : 200, aud = low ? 1000 : 100;
    o.push(v > reg
      ? li('esi-y', 'GST registration: crossed.', 'The limit is ' + amt(reg) + (goods ? ' for a business that sells only goods' : ' for services, or goods and services') + '. The software must issue tax invoices and keep the accounts that section 35 lists.')
      : li('esi-n', 'GST registration: not yet.', 'The limit is ' + amt(reg) + '. A taxable sale to another State can bring registration at any turnover.'));
    o.push(v <= comp
      ? li('esi-n', 'Composition levy: still open.', 'The turnover of the last financial year must be within ' + amt(comp) + ', with no sales to other States. You then collect no tax from customers and take no input tax credit.')
      : li('esi-y', 'Composition levy: closed.', 'You are above ' + amt(comp) + '. The software must handle regular tax invoices and input tax credit.'));
    o.push(v > 25
      ? li('esi-y', 'Books of account: turnover line crossed.', 'Section 62 of the Income-tax Act, 2025 sets 10 lakh rupees, or 25 lakh rupees for an individual or a Hindu undivided family. Ask your accountant how this works with the presumptive scheme.')
      : (v > 10
        ? li('esi-y', 'Books of account: turnover line crossed for most.', 'Section 62 sets 10 lakh rupees, or 25 lakh rupees for an individual or a Hindu undivided family.')
        : li('esi-n', 'Books of account: below the turnover limit.', 'The limit is 10 lakh rupees. There is an income test as well.')));
    o.push(v <= pres
      ? li('esi-n', 'Presumptive scheme: still open.', 'The limit is ' + amt(pres) + ', for an individual, a Hindu undivided family or a firm that is not a limited liability partnership. The software must split receipts into bank or online, and cash.')
      : li('esi-y', 'Presumptive scheme: closed.', 'You are above ' + amt(pres) + '. Profit is worked out from full books of account.'));
    o.push(v > aud
      ? li('esi-y', 'Tax audit: crossed.', 'The limit is ' + amt(aud) + (v <= pres ? ', unless profit is declared under the presumptive scheme' : '') + '. An accountant audits the accounts, so every entry needs its bill behind it.')
      : li('esi-n', 'Tax audit: not yet.', 'The limit is ' + amt(aud) + (low ? ', because your cash share is 5% or less.' : '. It becomes 10 crore rupees if cash is 5% or less of receipts and of payments.')));
    o.push(v > 500
      ? li('esi-y', 'E-invoices: crossed.', 'Above 5 crore rupees, invoices to other businesses go to the Invoice Registration Portal, and invoices carry 6-digit HSN codes.')
      : li('esi-n', 'E-invoices: not yet.', 'They start above 5 crore rupees. Until then invoices carry 4-digit HSN codes.'));
    var cls = v <= 1000 ? 'micro (turnover up to 10 crore rupees)' : (v <= 10000 ? 'small (turnover up to 100 crore rupees)' : (v <= 50000 ? 'medium (turnover up to 500 crore rupees)' : ''));
    o.push(li('esi-n', 'Enterprise class by turnover:', cls ? cls + '. The class also depends on investment.' : 'above the medium limit of 500 crore rupees.'));
    if (!goods && v > 50) o.push(li('esi-y', 'If your work is a profession:', 'the tax audit limit is 50 lakh rupees of gross receipts.'));
    r.innerHTML = '<p>At a turnover of ' + amt(v) + ' a year:</p><ul>' + o.join('') + '</ul>';
  }
  t.addEventListener('input', run); k.addEventListener('change', run); c.addEventListener('change', run); run();
})();
</script>`;

module.exports = {
  url: '/blog/erp-software-for-small-business-india/',
  title: 'ERP Software for Small Business in India: Try a Demo First',
  description: 'ERP software for small business in India: the rules that start at your turnover, a checker and where to begin. Try a working demo.',
  h1: 'ERP software for small business in India: the rules that start as you grow, and where to begin',
  lede: 'A small business in India rarely decides to buy ERP software. It grows into it. One year the billing program is enough. Then turnover crosses a line, a new rule starts, and the registers and spreadsheets cannot keep up. This guide lists those lines from the official text, gives you a checker for your own turnover, and shows which part of an ERP to start with so that the system stays small.',
  datePublished: '2026-12-29',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP software for small business in India: a young woman in a mustard yellow Patiala suit and a pink phulkari dupatta closes a thick paper ledger in her family sports goods shop while a staff member shows her the stock on a tablet.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Which rules apply at my turnover?', 'When is GST registration required?', 'When does a tax audit apply to a small business?', 'Which part of an ERP should I start with?'],
  llms: 'ERP software for small business in India, built around the turnover at which each rule starts. CGST Act section 22: registration when aggregate turnover in a financial year exceeds twenty lakh rupees, ten lakh rupees in special category States. Notification 10/2019-Central Tax: a person in exclusive supply of goods is exempt from registration up to forty lakh rupees, with exceptions (section 24 cases, ice cream, pan masala, tobacco, intra-State supplies in ten named States and Union territories). Section 24: inter-State taxable supply requires registration whatever the turnover. Composition levy: turnover of the preceding financial year up to one crore fifty lakh rupees (Notification 14/2019-Central Tax; seventy-five lakh rupees in eight named States), fifty lakh rupees for services under section 10(2A). Income-tax Act, 2025, in force from 1 April 2026: section 62 books of account above ten lakh rupees of turnover (twenty-five lakh rupees for an individual or Hindu undivided family); section 58 presumptive scheme up to two crore rupees, three crore rupees where cash receipts are 5% or less, profit deemed at 6% of banking or online receipts and 8% of the rest; section 63 tax audit above one crore rupees, ten crore rupees where cash is 5% or less of receipts and of payments, fifty lakh rupees for a profession. E-invoice above five crore rupees from 1 August 2023 (Notification 10/2023-Central Tax). HSN codes: 4 digits up to five crore rupees, 6 digits above (Notification 78/2020-Central Tax). CGST Act section 35: accounts of production, inward and outward supply, stock, input tax credit and output tax. MSME classes from 1 April 2025: micro up to 2.5 crore rupees investment and 10 crore rupees turnover, small 25 and 100, medium 125 and 500. A checker shows which lines a given turnover has crossed. Start with one part: stock and billing for a trader, production and stock for a small factory, quotations and jobs for a service firm.',

  hubPic: { src: IMG + 'esi-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'esi-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman in a mustard yellow Patiala suit with a bright pink phulkari dupatta, gold jhumka earrings and a long loose braid, smiling as she closes a thick paper ledger on the counter of her family sports goods shop in Jalandhar, while a young staff member beside her shows the stock on a tablet turned away from the camera, with cricket bats and footballs on the shelves behind them.',
    caption: 'An AI-made picture. The fat register closes on the day one screen answers the same question faster.' },

  answerHtml: `
<p><span class="tag">Short answer</span>ERP software for a small business in India is one system for billing, stock, purchases and accounts, in place of a billing program, paper registers and spreadsheets. You need it when the rules outgrow those tools: GST registration above 20 lakh rupees of turnover (40 lakh rupees if you sell only goods), a tax audit above 1 crore rupees, e-invoices above 5 crore rupees. Start with the one part that hurts most, usually stock and billing, and add the rest one part at a time.</p>`,

  sections: [
    {
      id: 'adds', toc: 'What ERP adds', h2: 'What does ERP software add to a billing program and spreadsheets?',
      html: `
<p>Most small Indian businesses run on three tools. A billing program at the counter. A paper register for stock and for credit given. A spreadsheet for everything else. Each one works. The trouble sits in the gaps between them, where the same number is written two or three times.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">The job</th><th scope="col">With a billing program, registers and spreadsheets</th><th scope="col" class="us">With one system</th></tr></thead>
<tbody>
<tr><th scope="row">A sale</th><td>Billed in the program, then written again in the stock register</td><td class="us">The bill lowers the stock and updates what the customer owes</td></tr>
<tr><th scope="row">Stock</th><td>Read from the register and trusted until the next count</td><td class="us">Known by item and by godown, at any hour</td></tr>
<tr><th scope="row">Money owed to you</th><td>A credit register that one person understands</td><td class="us">A list by customer and by age, on any phone</td></tr>
<tr><th scope="row">Month-end</th><td>Files and print-outs carried to the accountant</td><td class="us">The accountant opens the same figures you see</td></tr>
<tr><th scope="row">A second shop or godown</th><td>A second register, and many phone calls</td><td class="us">One more location in the same system</td></tr>
</tbody>
</table>
</div>
<p>ERP software is not a bigger billing program. It is one set of numbers, typed once and used by everyone. If your three tools still agree with each other at month-end, you do not need it yet. When they stop agreeing, the rules below are usually the reason.</p>`,
    },
    {
      id: 'ladder', toc: 'Rules by turnover', h2: 'Which rules start to apply as your turnover grows?',
      html: `
<p>Indian tax law asks little of a tiny business and more at set points. Here are the lines a growing business crosses, in order, each read from the official text.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Turnover in a year</th><th scope="col">What starts, or stops</th><th scope="col" class="us">Where it is written</th></tr></thead>
<tbody>
<tr><th scope="row">Above 10 lakh rupees</th><td>Books of account for income tax. The line is 25 lakh rupees for an individual or a Hindu undivided family, and there is an income test too</td><td class="us">Income-tax Act, 2025, section 62</td></tr>
<tr><th scope="row">Above 20 lakh rupees</th><td>GST registration, if you supply services, or goods and services</td><td class="us">CGST Act, section 22</td></tr>
<tr><th scope="row">Above 40 lakh rupees</th><td>GST registration, if you sell only goods</td><td class="us">Notification 10/2019-Central Tax</td></tr>
<tr><th scope="row">Above 50 lakh rupees</th><td>The composition levy closes for a service business</td><td class="us">CGST Act, section 10(2A)</td></tr>
<tr><th scope="row">Above 1 crore rupees</th><td>Tax audit by an accountant. The line is 10 crore rupees if cash is 5% or less of receipts and of payments</td><td class="us">Income-tax Act, 2025, section 63</td></tr>
<tr><th scope="row">Above 1.5 crore rupees</th><td>The composition levy closes for a goods business</td><td class="us">Notification 14/2019-Central Tax</td></tr>
<tr><th scope="row">Above 2 crore rupees</th><td>The presumptive scheme closes. The line is 3 crore rupees if cash receipts are 5% or less</td><td class="us">Income-tax Act, 2025, section 58</td></tr>
<tr><th scope="row">Above 5 crore rupees</th><td>E-invoices begin, and invoices carry 6-digit HSN codes</td><td class="us">Notifications 10/2023 and 78/2020-Central Tax</td></tr>
</tbody>
</table>
</div>
<p>Three notes keep this table honest.</p>
<ul>
<li><strong>Some States have lower lines.</strong> Section 22 sets ten lakh rupees for the special category States it names. The 40 lakh rupees line does not cover sales within ten named States and Union territories, or goods such as ice cream, pan masala and tobacco. The composition line is 75 lakh rupees in eight named States.</li>
<li><strong>Selling across a State border.</strong> Section 24 lists cases where the turnover line does not count at all. The first is a person making any inter-State taxable supply. A bat maker in Jalandhar who plans to send cartons to a shop in Delhi should ask the accountant before the first carton leaves.</li>
<li><strong>A new income tax law.</strong> The Income-tax Act, 2025 came into force on 1 April 2026. It speaks of the "tax year", the twelve months from 1 April. Report names written for the old Act deserve a second look. The income tax lines in this guide are read from the Act as published in the Gazette in August 2025. A later Finance Act can change them, so ask your accountant for the figures in force today.</li>
</ul>`,
    },
    {
      id: 'checker', toc: 'Turnover checker', h2: 'Which rules apply at your turnover?',
      html: `
<p>Type your turnover in lakh rupees: 180 means 1.8 crore rupees. Then choose what you sell, and how much of your money moves in cash.</p>
${TOOL}
<p>The checker uses the general lines only. Special category States, special goods and special cases differ, and the lines change by notification. Treat the result as a list of questions for your accountant, who should confirm each one before you act on it.</p>
<p>What the checker does well is show what your next system must be ready for. Look one or two lines above where you stand today. Choose software that can follow you there.</p>`,
    },
    {
      id: 'cash', toc: 'The 5% cash line', h2: 'Why does the share of cash change the software you need?',
      html: `
<p>Because two income tax lines move when almost all of your money passes through a bank.</p>
<ul>
<li><strong>Tax audit.</strong> The one crore rupees line in section 63 becomes ten crore rupees when cash is 5% or less of all the amounts you receive, and 5% or less of all the payments you make.</li>
<li><strong>Presumptive scheme.</strong> The two crore rupees line in section 58 becomes three crore rupees when cash is 5% or less of turnover. Under the scheme, profit is taken as 6% of the turnover received by banking or online modes and 8% of the rest, or the profit you claim, whichever is higher.</li>
<li><strong>Cheques.</strong> For the tax audit test, a cheque or bank draft that is not account payee is counted as cash.</li>
</ul>
${fig(2, 'AI-made picture of the same woman in the mustard yellow Patiala suit and pink phulkari dupatta at the billing counter of the sports goods shop, laughing as she hands a new cricket bat to a customer who holds up his mobile phone to pay, while a shop assistant packs a football beside them and the counter screen is turned away from the camera.', 'Every payment has a mode: cash, bank or phone. A system that records the mode can tell you your cash share on any day.')}
<p>So the software has a job that a billing program rarely does. It must mark every receipt and every payment with how the money moved, and show your cash share on any day of the year. A good system warns you at 4%, not after the year has closed. Ask to see that report before you buy.</p>`,
    },
    {
      id: 'records', toc: 'What it must record', h2: 'What must the software record once you are registered under GST?',
      html: `
<p>Section 35 of the CGST Act tells every registered person to keep a true and correct account of five things, at the principal place of business. The Act allows them to be kept in electronic form. Each one maps to a part of an ERP.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What section 35 names</th><th scope="col">Where it lives in the system</th><th scope="col" class="us">Who enters it</th></tr></thead>
<tbody>
<tr><td>Production or manufacture of goods</td><td>Production entries or job cards</td><td class="us">The workshop supervisor</td></tr>
<tr><td>Inward and outward supply of goods or services</td><td>Purchase bills and sales invoices</td><td class="us">The purchase desk and the counter</td></tr>
<tr><td>Stock of goods</td><td>The stock ledger, by item and by godown</td><td class="us">The storekeeper</td></tr>
<tr><td>Input tax credit availed</td><td>The purchase register, matched to supplier bills</td><td class="us">The accounts person</td></tr>
<tr><td>Output tax payable and paid</td><td>The tax ledger</td><td class="us">The accounts person, checked by the accountant</td></tr>
</tbody>
</table>
</div>
${fig(3, 'AI-made picture of the same woman in the mustard yellow Patiala suit and pink phulkari dupatta in the stock room of the sports goods workshop, smiling as she counts a delivery of cartons with the storekeeper, an older man in a plain shirt who holds a tablet turned away from the camera, with rows of cricket bats and footballs on steel shelves.', 'Stock is one of the five accounts the Act names. When the delivery is entered at the door, the storekeeper and the counter see the same number.')}
<p>Two more lines arrive with size. Invoices carry 4-digit HSN codes while the turnover of the last financial year is up to five crore rupees, and 6-digit codes above it. Above five crore rupees, e-invoices begin: invoices to other businesses are reported to the Invoice Registration Portal, which returns a unique Invoice Reference Number and a QR code.</p>
<p>One small habit helps here. Store the HSN code on every item from the first day, at 6 digits if you can. It takes minutes now and saves a week later. For the rules on edit logs, back-ups and how many years to keep records, see our guide to <a href="/blog/cloud-based-erp-software-india/">cloud based ERP software in India</a>.</p>`,
    },
    {
      id: 'msme', toc: 'Micro or small', h2: 'Are you a micro or a small enterprise, and why does it matter when you buy?',
      html: `
<p>The Government classes enterprises as micro, small or medium by two figures: investment and turnover. The limits were raised from 1 April 2025.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Class</th><th scope="col">Investment up to</th><th scope="col">Turnover up to</th><th scope="col" class="us">Before 1 April 2025</th></tr></thead>
<tbody>
<tr><th scope="row">Micro</th><td>2.5 crore rupees</td><td>10 crore rupees</td><td class="us">1 crore and 5 crore rupees</td></tr>
<tr><th scope="row">Small</th><td>25 crore rupees</td><td>100 crore rupees</td><td class="us">10 crore and 50 crore rupees</td></tr>
<tr><th scope="row">Medium</th><td>125 crore rupees</td><td>500 crore rupees</td><td class="us">50 crore and 250 crore rupees</td></tr>
</tbody>
</table>
</div>
<p>Read that table as a buyer. A wholesale shop with a turnover of 3 crore rupees is far inside the micro turnover limit. Yet many ERP feature lists read as if every buyer were in the medium class. You are allowed to say so: we are a micro enterprise, show us the system at our size.</p>
<p>Keep the two figures, turnover for the year and investment, one click away in whatever you buy. Your class rests on them.</p>`,
    },
    {
      id: 'start', toc: 'Where to start', h2: 'Which part of an ERP should a trader, a small factory or a service firm start with?',
      html: `
<p>Start where the gap between your tools costs you the most. That differs by trade.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Business</th><th scope="col">Start with</th><th scope="col">Add next</th><th scope="col" class="us">Leave for later</th></tr></thead>
<tbody>
<tr><th scope="row">Trader or wholesaler</th><td>Stock and billing in one place</td><td>Purchases and supplier dues</td><td class="us">Branch transfers and loyalty schemes</td></tr>
<tr><th scope="row">Small factory</th><td>Raw material, production entry and finished stock</td><td>Purchase orders and job cards</td><td class="us">Costing by machine or by shift</td></tr>
<tr><th scope="row">Service firm</th><td>Quotations, jobs and billing</td><td>Time and expenses for each job</td><td class="us">Staff appraisal screens</td></tr>
</tbody>
</table>
</div>
${fig(4, 'AI-made picture of the same woman in the mustard yellow Patiala suit and pink phulkari dupatta in the small office above the workshop in the evening, relaxed and laughing over cups of tea with her father in a turban and the family accountant in glasses, a laptop on the desk turned away from the camera and a closed paper ledger pushed to one side.', 'The evening review. One part of the system, five reports, and three people who all trust the same figures.')}
<p>Then keep it small. Six habits do it.</p>
<ol>
<li><strong>One part first.</strong> It should be in daily use within weeks, not months.</li>
<li><strong>Opening balances, not history.</strong> Bring in today's stock, dues and ledger balances. Leave ten years of old bills in the old tools.</li>
<li><strong>Five reports.</strong> Name the five you will open every week. Everything else can wait.</li>
<li><strong>Your accountant's format.</strong> The system must export what your accountant already asks for.</li>
<li><strong>One owner.</strong> One person in the family or on the staff answers for the system.</li>
<li><strong>No extras for three months.</strong> Use it as built, write down what annoys you, then change it once.</li>
</ol>
<p>What a quote should list, part by part, is in <a href="/blog/erp-software-price-in-india-what-the-quote-contains.html">ERP software price in India: what the quote contains</a>. How to check the people who will build it is in <a href="/blog/erp-software-development-company-india/">choosing an ERP software development company in India</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'ERP software for small business in India: how TechAuditPros works',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. The same team builds websites and business software, and we work with businesses across India by video call, WhatsApp and email. Our way of selling is simple: questions first, then a written plan with a price, one part at a time. Your accounts stay in your name, and we are added as users.</p>
<p>You can click through working systems on our <a href="/demo/">live demos</a> in any browser, such as the <a href="/demo/tyre-erp/">tyre distributor ERP</a> and the <a href="/demo/quotation-software/">quotation software</a>. You can also ask for <a href="/erp-free-trial/">a two-week trial of the software</a>: we build a working demo for your business, your team uses it for two weeks, and only then do we send the quote. See <a href="/erp-software/">ERP software</a> and, for businesses in our home State, <a href="/in/erp-software-kerala/">ERP software in Kerala</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what your business sells, and which tools you use today.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is ERP software for a small business?', a: 'It is one system that holds billing, stock, purchases and accounts, so that each number is typed once. A small business in India usually comes to it from a billing program, paper registers and spreadsheets. It does not have to be large. Most small firms start with one part, such as stock and billing, and add the others later.' },
    { q: 'At what turnover is GST registration required in India?', a: 'Under section 22 of the CGST Act, a supplier must register when aggregate turnover in a financial year exceeds twenty lakh rupees, or ten lakh rupees in the special category States. A business that sells only goods is exempt up to forty lakh rupees under Notification 10/2019-Central Tax, with exceptions. An inter-State taxable supply can require registration at any turnover.' },
    { q: 'When does a tax audit apply to a small business in India?', a: 'Under section 63 of the Income-tax Act, 2025, a business must have its accounts audited by an accountant when sales, turnover or gross receipts exceed one crore rupees in a tax year. The limit is ten crore rupees when cash is 5% or less of all receipts and of all payments. For a profession the limit is fifty lakh rupees.' },
    { q: 'From what turnover are e-invoices required in India?', a: 'Notification 10/2023-Central Tax lowered the e-invoice limit from ten crore rupees to five crore rupees of aggregate turnover, with effect from 1 August 2023. Invoices to other businesses are reported to the Invoice Registration Portal, which returns an Invoice Reference Number and a QR code. Choose software that can do this before you reach the line.' },
    { q: 'What counts as a micro or small enterprise in India?', a: 'From 1 April 2025, a micro enterprise has investment up to 2.5 crore rupees and turnover up to 10 crore rupees. A small enterprise has investment up to 25 crore rupees and turnover up to 100 crore rupees. A medium enterprise has investment up to 125 crore rupees and turnover up to 500 crore rupees.' },
    { q: 'Which part of an ERP should a small business start with?', a: 'Start with the part where your tools disagree most often. For a trader or wholesaler that is stock and billing in one place. For a small factory it is raw material, production and finished stock. For a service firm it is quotations, jobs and billing. Get that part into daily use, then add the next one.' },
  ],

  related: [
    { tag: 'Service', url: '/erp-software/', title: 'ERP software built around your business' },
    { tag: 'Guide', url: '/blog/erp-software-development-company-india/' },
    { tag: 'Guide', url: '/blog/cloud-based-erp-software-india/' },
    { tag: 'Guide', url: '/blog/erp-software-price-in-india-what-the-quote-contains.html', title: 'ERP software price in India: what the quote contains' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try the tyre distributor ERP demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'CBIC Tax Information Portal: CGST Act, 2017, section 22, persons liable for registration', url: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section22_v1.00.html' },
    { label: 'CBIC Tax Information Portal: CGST Act, 2017, section 24, compulsory registration in certain cases', url: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section24_v1.00.html' },
    { label: 'CBIC Tax Information Portal: CGST Act, 2017, section 10, composition levy', url: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section10_v1.00.html' },
    { label: 'CBIC Tax Information Portal: CGST Act, 2017, section 35, accounts and other records', url: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section35_v1.00.html' },
    { label: 'GST Council: Notification No. 10/2019-Central Tax, 7 March 2019 (exclusive supply of goods, forty lakh rupees)', url: 'https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-10-central-tax-english-2019.pdf' },
    { label: 'GST Council: Notification No. 14/2019-Central Tax, 7 March 2019 (composition levy, one crore and fifty lakh rupees)', url: 'https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-14-central-tax-english-2019.pdf' },
    { label: 'GST Council: Notification No. 10/2023-Central Tax, 10 May 2023 (e-invoice, five crore rupees from 1 August 2023)', url: 'https://gstcouncil.gov.in/sites/default/files/2024-05/10ct_eng.pdf' },
    { label: 'GST Council: Notification No. 78/2020-Central Tax, 15 October 2020 (number of digits of HSN code)', url: 'https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf' },
    { label: 'National Informatics Centre, e-invoice portal: GST e-invoice system, detailed overview', url: 'https://einvoice1.gst.gov.in/Documents/GST_eInvoiceSystemDetailedOverview.pdf' },
    { label: 'The Gazette of India, 21 August 2025: the Income-tax Act, 2025 (No. 30 of 2025), sections 3, 58, 62 and 63', url: 'https://egazette.gov.in/WriteReadData/2025/265620.pdf' },
    { label: 'Press Information Bureau: Year End Review 2025, Ministry of Micro, Small and Medium Enterprises (revised classification from 1 April 2025)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2209712' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made. The GST sections come from the CBIC Tax Information Portal, the notifications from the GST Council website, the income tax sections from the Income-tax Act, 2025 as published in the Gazette of India, and the enterprise classes from the Press Information Bureau. Limits change by notification and differ in some States. This is general information, not legal or tax advice, so check your own case with your accountant. Checked on 29 December 2026.',
};
