'use strict';
// Target: "erp system" in Canada (8,100 searches a month, difficulty 68), from the owner's keyword research. Own-site check 29 Dec 2026:
// no Canada page of ours is on "erp system" (/blog/erp-software-canada/ does not use the words; Search Console shows the phrase only for
// /blog/erp-system-examples.html and UK city pages). The clicks in Canada go to definition pages, so this page answers the definition
// question, with a Canadian shape of its own: what a system is (software, data, people, rules), one sale travelling through it, the
// parts with a parts picker, cloud / on-premises / hybrid, the Canada Revenue Agency filing rhythm the system must produce
// (reporting periods, electronic filing, payroll, T4 slips), accounting software against an ERP system, and what a system does not do.
// Not repeated here: the 13 tax regions (/blog/erp-software-canada/), cloud rules and cost (/blog/cloud-erp-software-canada/), the
// seven signs (/blog/erp-software-for-small-business-canada/), the switch-over (/blog/erp-implementation-canada/).
// Every CRA line below was read at canada.ca on 29 Dec 2026 (notes in tap-blog-kit/ca9/src). No competitor names, no prices.
// Four pictures, no film; each shows one shared record at work in a Halifax seafood wholesale business, with other people.
const IMG = '/assets/images/blog/erp-system-canada/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}eyc-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const TOOL = `
<style>
.eyc-t{ margin:22px 0 10px; border:1.5px solid #d5dbe3; border-radius:16px; background:#fff; overflow:hidden; }
.eyc-in{ display:grid; gap:4px; padding:14px 18px; } @media (min-width:720px){ .eyc-in{ grid-template-columns:repeat(2,1fr); column-gap:22px; } }
.eyc-c{ display:flex; align-items:center; gap:12px; min-height:48px; padding:6px 0; color:#0B2036; font-weight:600; line-height:1.3; cursor:pointer; }
.eyc-c input{ flex:0 0 auto; width:24px; height:24px; accent-color:#D9531E; cursor:pointer; }
.eyc-c input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.eyc-r{ margin:0; padding:20px 18px; background:#0E3350; color:#dbe6ef; line-height:1.5; }
.eyc-r b{ display:block; font-size:1.3rem; line-height:1.25; color:#fff; }
.eyc-r span{ display:block; margin-top:8px; }
.eyc-r ol{ margin:10px 0 0; padding-left:22px; } .eyc-r li{ margin:6px 0; } .eyc-r li strong{ color:#fff; }
</style>
<div class="eyc-t" id="eyc-t">
<div class="eyc-in">
<label class="eyc-c" for="eyc-1"><input type="checkbox" id="eyc-1" checked /> We sell to customers on invoice</label>
<label class="eyc-c" for="eyc-2"><input type="checkbox" id="eyc-2" checked /> We keep stock</label>
<label class="eyc-c" for="eyc-3"><input type="checkbox" id="eyc-3" /> We buy from suppliers on purchase orders</label>
<label class="eyc-c" for="eyc-4"><input type="checkbox" id="eyc-4" /> We make, process or pack what we sell</label>
<label class="eyc-c" for="eyc-5"><input type="checkbox" id="eyc-5" /> We have paid staff</label>
<label class="eyc-c" for="eyc-6"><input type="checkbox" id="eyc-6" /> We sell online or from more than one place</label>
<label class="eyc-c" for="eyc-7"><input type="checkbox" id="eyc-7" /> We do work as jobs or projects</label>
</div>
<div class="eyc-r" id="eyc-r" aria-live="polite"></div>
</div>
<script>
(function () {
  var r = document.getElementById('eyc-r'), box = [];
  for (var i = 1; i <= 7; i++) box.push(document.getElementById('eyc-' + i));
  var parts = [
    ['Sales and invoicing', 'quotes, orders and invoices, with the right tax for the item and the customer\\'s province.'],
    ['Stock', 'every item, lot and place, so the count on the screen is the count on the shelf.'],
    ['Purchasing', 'purchase orders, goods received and supplier bills, matched to each other.'],
    ['Production', 'recipes or bills of materials, work orders, and what each batch used.'],
    ['Payroll and people', 'pay runs, deductions to remit, and the year-end slips.'],
    ['Channels and locations', 'one stock figure and one price list shared by the shop, the website and each site.'],
    ['Jobs and projects', 'time, materials and costs collected against each job, and billed from it.']
  ];
  function run() {
    var on = box.map(function (b) { return b.checked; }), list = [], k;
    for (k = 0; k < 7; k++) if (on[k]) list.push(k);
    if (!list.length) { r.innerHTML = '<b>Tick what your business does.</b><span>Each tick adds one part to the list. Accounts is always there, because every part posts to the books.</span>'; return; }
    var start = on[1] ? 'Stock, together with sales orders' : on[0] ? 'Sales and invoicing' : on[3] ? 'Production' : on[6] ? 'Jobs and projects' : on[2] ? 'Purchasing' : on[4] ? 'Payroll and people' : 'Channels and locations';
    var n = list.length + 1, h = '<b>Your ERP system has ' + n + ' parts.</b><span>Start with: ' + start + '. Add the others one at a time, once the first is in daily use.</span><ol><li><strong>Accounts.</strong> The general ledger, money owed to you and money you owe. Every other part posts here.</li>';
    list.forEach(function (j) { h += '<li><strong>' + parts[j][0] + '.</strong> It holds ' + parts[j][1] + '</li>'; });
    r.innerHTML = h + '</ol>';
  }
  box.forEach(function (b) { b.addEventListener('change', run); });
  run();
})();
</script>`;

module.exports = {
  url: '/blog/erp-system-canada/',
  title: 'ERP System in Canada: What It Is. Try a Demo for 2 Weeks',
  description: 'What an ERP system is for a Canadian business: the parts, cloud or on-premises, what it must file with the CRA. Try a working demo.',
  h1: 'What is an ERP system? The parts, where it runs, and what it must produce in Canada',
  lede: 'An ERP system sounds bigger than it is. It is one shared set of records for the whole business, so the order a customer gives you on Monday is the same record the packer, the driver, the bookkeeper and the tax return all work from. This guide explains the idea in plain words for a Canadian owner: what the system is made of, how one sale travels through it, which parts you need, where it can run, and what it must produce for the Canada Revenue Agency.',
  datePublished: '2026-12-29',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'What is an ERP system, Canada: a young seafood wholesaler in a navy dress and a mustard-yellow coat holds a tablet on a Halifax wharf as a fisherman sets down a crate of lobsters.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is an ERP system in plain words?', 'What are the parts of an ERP system?', 'Is accounting software an ERP system?', 'How often is GST/HST filed in Canada?'],
  llms: 'What an ERP system is, for a Canadian business owner. ERP stands for enterprise resource planning. An ERP system is one shared set of records for sales, stock, purchasing, production, payroll and accounts, where each fact is typed once. ERP software is the program; the ERP system is the program with your own items, prices, people and rules in it. The guide follows one sale through seven steps, lists seven parts with a parts picker tool, and compares cloud, on-premises and hybrid systems. It gives the Canada Revenue Agency filing rhythm a system must produce, read at canada.ca on 29 December 2026: an annual GST/HST reporting period at 1,500,000 dollars or less of annual taxable supplies, quarterly above that up to 6,000,000 dollars, monthly above 6,000,000 dollars; monthly and quarterly returns due one month after the period ends; electronic filing required for most GST/HST businesses for periods beginning on or after 1 January 2024; T4 slips due the last day of February, filed electronically when there are more than 5 slips; payments of 10,000 dollars or more to the Receiver General made electronically. It also explains how accounting software differs from an ERP system and what an ERP system does not do. TechAuditPros builds a working demo that a team can try for two weeks before any quote.',

  hubPic: { src: IMG + 'eyc-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'eyc-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman with wavy chestnut hair, in a navy turtleneck dress under an open mustard-yellow wool coat, laughing on a wooden wharf in Halifax harbour as she holds a tablet turned away from the camera and a fisherman in orange oilskins sets down a crate of live lobsters, with fishing boats and colourful harbour buildings behind them.',
    caption: 'An AI-made picture. The catch is entered once on the wharf. Every later step uses that same record.' },

  answerHtml: `
<p><span class="tag">Short answer</span>An ERP system is one shared set of records for the whole business: sales, stock, purchasing, production, payroll and accounts, with each fact typed once. ERP stands for enterprise resource planning. The system can run in the cloud, on a server in your own building, or both. In Canada it must also produce your GST/HST return for the right reporting period, your payroll remittances and your T4 slips, in a form you can file electronically. Most businesses start with two or three parts, not all of them.</p>`,

  sections: [
    {
      id: 'what', toc: 'In plain words', h2: 'What is an ERP system, in plain words?',
      html: `
<p>ERP stands for enterprise resource planning. The name is from the 1990s and it explains very little. The idea is simple: one place where the business keeps its facts, shared by everyone who needs them.</p>
<p>A system is more than a program. It has four things in it:</p>
<ul>
<li><strong>The software.</strong> The screens people open each morning.</li>
<li><strong>The data.</strong> One list of customers, one list of items, one list of suppliers, one list of staff.</li>
<li><strong>The people.</strong> Sales, the warehouse, the office and the owner all use the same records.</li>
<li><strong>The rules.</strong> Who may approve a discount, which price a customer gets, which tax an invoice carries.</li>
</ul>
<p>That is also the difference between two phrases people mix up. <strong>ERP software</strong> is the program. An <strong>ERP system</strong> is the program once your items, prices, people and rules are inside it. Two firms can run the same software and have very different systems.</p>
<p>There is one test for a real ERP system: <strong>a fact is typed once</strong>. If the order is typed by sales, typed again by the warehouse, and typed a third time for the invoice, you have three programs, not a system. Our page of <a href="/blog/erp-system-examples.html">ERP system examples</a> shows what this looks like in different trades.</p>`,
    },
    {
      id: 'one-sale', toc: 'One sale, seven steps', h2: 'How does one sale travel through an ERP system?',
      html: `
<p>Take a seafood wholesaler in Halifax. A restaurant in Moncton orders 40 kilograms of live lobster for Friday. Here is that one order, from the phone call to the tax return.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Step</th><th scope="col">What the system does</th><th scope="col" class="us">Typed again?</th></tr></thead>
<tbody>
<tr><th scope="row">1. The order</th><td>Sales enters the customer, the item and the weight. The price comes from that customer's price list. The system checks the credit limit</td><td class="us">This is the only typing</td></tr>
<tr><th scope="row">2. The stock</th><td>40 kilograms are set aside from a named lot in the holding tank. Nobody else can sell them</td><td class="us">No</td></tr>
<tr><th scope="row">3. The packing</th><td>The packing room sees the order on its own screen, weighs, packs and scans the boxes</td><td class="us">No, only the true weight</td></tr>
<tr><th scope="row">4. The delivery</th><td>The delivery note prints from the same order, with the lot number on it</td><td class="us">No</td></tr>
<tr><th scope="row">5. The invoice</th><td>The invoice is made from what was shipped, not from what was ordered. The tax treatment comes from the item and the customer's province</td><td class="us">No</td></tr>
<tr><th scope="row">6. The payment</th><td>The payment is matched to the invoice and the customer's balance goes down</td><td class="us">No</td></tr>
<tr><th scope="row">7. The books</th><td>Sales, stock value and tax are posted as each step happens. At the end of the period the tax figures are already there</td><td class="us">No</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">Swipe sideways on a phone to read the whole table.</p>
<p>Count the people: sales, the tank room, the packers, the driver, the bookkeeper and the owner. Six people touched one order, and it was typed once. Without a system, the same order lives in a notebook, a spreadsheet, a courier form and the accounting software, and Friday's question is which of the four is right.</p>
${fig(2, 'AI-made picture of the same woman in her navy dress and mustard-yellow coat in the packing room of her seafood business, smiling and pointing as two workers in white aprons pack live lobsters into insulated boxes and one of them scans a plain sticker on a box with a handheld scanner.', 'An AI-made picture. The packing room works from the order sales entered. Only the true weight is added.')}`,
    },
    {
      id: 'parts', toc: 'The parts, and a picker', h2: 'What are the parts of an ERP system?',
      html: `
<p>The parts are often called modules. Each one is a set of screens for one kind of work, and all of them write to the same records. These are the seven you will meet most often.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Part</th><th scope="col">What it holds</th><th scope="col" class="us">Who uses it</th></tr></thead>
<tbody>
<tr><th scope="row">Accounts</th><td>The general ledger, money owed to you, money you owe, bank and tax</td><td class="us">Bookkeeper, accountant, owner</td></tr>
<tr><th scope="row">Sales and invoicing</th><td>Quotes, orders, price lists, invoices, customer balances</td><td class="us">Sales, the front counter</td></tr>
<tr><th scope="row">Stock</th><td>Each item, lot and place, with every movement in and out</td><td class="us">Warehouse, sales</td></tr>
<tr><th scope="row">Purchasing</th><td>Purchase orders, goods received, supplier bills</td><td class="us">Buyer, warehouse, office</td></tr>
<tr><th scope="row">Production</th><td>Recipes or bills of materials, work orders, what each batch used</td><td class="us">The floor, planners</td></tr>
<tr><th scope="row">Payroll and people</th><td>Staff, hours, pay runs, deductions</td><td class="us">Office, managers</td></tr>
<tr><th scope="row">Reports</th><td>The same numbers, seen by day, by customer, by item or by site</td><td class="us">Everyone, each at their own level</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">Swipe sideways on a phone to read the whole table.</p>
<h3>Which parts does your business need?</h3>
<p>Tick what your business does. The list below changes as you tick, and it names the part to start with. Nothing you tick leaves this page.</p>
${TOOL}
<p>The order matters more than the number. A system built one part at a time is in use from the first month. A system bought whole is often still being set up a year later.</p>
${fig(3, 'AI-made picture of the same woman in her navy dress and mustard-yellow coat in the office above the wharf, arranging plain coloured cards in groups on a wall board while her bookkeeper, an older woman in glasses, and a young salesman watch and smile, with the harbour through the window.', 'An AI-made picture. Each coloured group is one part of the system. The business decides which come first.')}`,
    },
    {
      id: 'where', toc: 'Cloud or on-premises', h2: 'Cloud, on-premises or hybrid: where does an ERP system run?',
      html: `
<p>The system has to run on a computer somewhere. There are three answers, and none of them changes what the system does.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Kind</th><th scope="col">Where it runs</th><th scope="col">Who looks after the machine</th><th scope="col" class="us">It suits</th></tr></thead>
<tbody>
<tr><th scope="row">Cloud</th><td>In a data centre, reached through a browser</td><td>The supplier or the hosting company</td><td class="us">Most small and mid-sized firms, and any team spread over several places</td></tr>
<tr><th scope="row">On-premises</th><td>On a server in your own building</td><td>You, or an IT firm you pay</td><td class="us">Sites with a poor internet line, or machines that must be wired to the system</td></tr>
<tr><th scope="row">Hybrid</th><td>The main system in the cloud, one part on site</td><td>Both</td><td class="us">A plant or a cold store that must keep working when the line is down</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">Swipe sideways on a phone to read the whole table.</p>
<p><strong>On-premises ERP software</strong> simply means the system lives on your own server. You pay for the machine, the back-ups, the updates and the person who knows how to restore it at seven on a Monday morning. In return, a broken internet line does not stop the warehouse.</p>
<p>Your duties as the owner of the records are the same in all three. Our guide to <a href="/blog/cloud-erp-software-canada/">cloud ERP software in Canada</a> covers the rules for records held by a supplier, with a calculator for the cost in year five.</p>
${fig(4, 'AI-made picture of the same woman in her navy dress and mustard-yellow coat standing beside a small server cabinet in a back room of her seafood business with an IT technician in a fleece vest, who holds a laptop turned away from the camera, both smiling, with the harbour visible through a window.', 'An AI-made picture. A server on site keeps the cold store working when the internet line fails. Somebody must look after it.')}`,
    },
    {
      id: 'filing', toc: 'What the CRA expects', h2: 'What must an ERP system produce for the Canada Revenue Agency, and how often?',
      html: `
<p>A system in Canada is not finished when it prints an invoice. It has to give you the figures the Canada Revenue Agency asks for, at the rhythm your business is on. These lines come from the agency's own pages.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What</th><th scope="col">The rule</th><th scope="col" class="us">What to check in the system</th></tr></thead>
<tbody>
<tr><th scope="row">GST/HST return, yearly</th><td>Annual taxable supplies of 1,500,000 dollars or less: an annual reporting period. You may choose quarterly or monthly</td><td class="us">Tax collected and tax paid, totalled for any period you pick</td></tr>
<tr><th scope="row">GST/HST return, quarterly</th><td>More than 1,500,000 dollars and up to 6,000,000 dollars: a quarterly period. You may choose monthly</td><td class="us">A period can be closed, so later entries cannot change it</td></tr>
<tr><th scope="row">GST/HST return, monthly</th><td>More than 6,000,000 dollars: a monthly period</td><td class="us">The month-end figures are ready without a week of checking</td></tr>
<tr><th scope="row">When it is due</th><td>Monthly and quarterly filers file and pay no later than one month after the period ends. Annual filers usually have three months after the fiscal year ends</td><td class="us">A reminder for each due date</td></tr>
<tr><th scope="row">How it is filed</th><td>Electronic filing is required for most GST/HST businesses, for reporting periods that begin on or after 1 January 2024</td><td class="us">Figures laid out line by line, as the return asks for them</td></tr>
<tr><th scope="row">Payroll deductions</th><td>How often you remit depends on your average monthly withholding amount. A regular remitter is one from 0 to 24,999.99 dollars</td><td class="us">Deductions totalled by pay date, not only by month</td></tr>
<tr><th scope="row">T4 slips</th><td>Due the last day of February after the calendar year. More than 5 slips for a calendar year must be filed electronically</td><td class="us">Year-end slips produced from the pay runs already in the system</td></tr>
<tr><th scope="row">Large payments</th><td>From 1 January 2024, a payment of 10,000 dollars or more to the Receiver General must be made electronically</td><td class="us">The amount owing shown early enough to arrange the payment</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">Swipe sideways on a phone to read the whole table.</p>
<p>Here is a test for any demonstration. Ask the seller to close one month and show the tax collected, the tax paid and the payroll deductions for it, on one screen, in under five minutes. A real system does it from records that are already there.</p>
<p>The rules have exceptions, and your reporting period can change in the middle of a year when sales cross a line. Ask your accountant which period you are on. The 13 sales tax regions themselves are set out in our guide to <a href="/blog/erp-software-canada/">ERP software in Canada</a>.</p>`,
    },
    {
      id: 'accounting', toc: 'Accounting software or ERP', h2: 'Is accounting software an ERP system?',
      html: `
<p>No. Accounting software is one part of an ERP system, usually the first part a business owns. The difference is what each one records.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Question</th><th scope="col">Accounting software</th><th scope="col" class="us">ERP system</th></tr></thead>
<tbody>
<tr><th scope="row">What does it record?</th><td>The money, after the event</td><td class="us">The event itself: the order, the pick, the delivery, and then the money</td></tr>
<tr><th scope="row">Who uses it?</th><td>The bookkeeper and the accountant</td><td class="us">Everyone who touches an order</td></tr>
<tr><th scope="row">What does it know about stock?</th><td>A total value, sometimes a count</td><td class="us">Each item, each lot and the place it sits</td></tr>
<tr><th scope="row">Where does a sale begin?</th><td>As an invoice</td><td class="us">As a quote or an order, before anything is shipped</td></tr>
<tr><th scope="row">When two numbers disagree?</th><td>Somebody compares two files</td><td class="us">There is only one file</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">Swipe sideways on a phone to read the whole table.</p>
<p>You do not have to throw the accounting software away. Many businesses keep it and link a stock and orders part to it, so the invoice still lands in the books the bookkeeper knows. Our guide to <a href="/blog/erp-software-for-small-business-canada/">ERP software for small business in Canada</a> has seven signs that tell you when that step is due.</p>`,
    },
    {
      id: 'limits', toc: 'What it does not do', h2: 'What does an ERP system not do?',
      html: `
<p>Sellers rarely say this part. A system is a tool, and it has limits.</p>
<ul>
<li><strong>It does not fix a process nobody has agreed.</strong> If two managers approve discounts in two different ways, the system will hold one of them. Decide first.</li>
<li><strong>It does not clean your lists.</strong> The same customer entered three times in the old files will be entered three times in the new system, unless somebody merges them before the move.</li>
<li><strong>It does not replace your accountant.</strong> It gives the accountant better figures, sooner. The judgement stays with a person.</li>
<li><strong>It does not run itself.</strong> One person inside the business must own it: add the new item, set the new price, answer the new starter's question.</li>
<li><strong>It does not have to arrive all at once.</strong> One part in daily use is worth more than seven parts on a plan.</li>
</ul>
<p>When the first part is chosen, the work of moving to it has its own steps. They are in our guide to <a href="/blog/erp-implementation-canada/">ERP implementation in Canada</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'An ERP system built with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. Our team is not in Canada, and you should know that from the first line. The work happens online: video calls, WhatsApp and email. One team here builds both websites and business software.</p>
<p>Our order of work is the one in this guide. First come our questions about how you sell, stock and bill. Then you receive a written plan with a price, split into parts. You can also ask for <a href="/erp-free-trial/">a two-week trial of the software</a> before any quote: a working demo made for your business, two weeks in your team's hands, and the quote only after that. Your accounts stay in your name, and we are added as users.</p>
<p>To feel what one shared record is like, click through our <a href="/demo/">live demos</a>, for example the <a href="/demo/tyre-erp/">tire distributor ERP</a>. A larger system is described in our <a href="/results/viraat-marine-erp/">shipyard ERP case study</a>, and the service itself on <a href="/ca/erp/">Custom ERP for Canadian business</a>.</p>
<p>Tax questions belong to your accountant. Our job is the system that hands them the figures.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us your province, what you sell, and which parts you ticked.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What does ERP stand for?', a: 'ERP stands for enterprise resource planning. In practice it means one shared set of records for the whole business: sales, stock, purchasing, production, payroll and accounts. Each fact is typed once and everyone works from it.' },
    { q: 'What is the difference between an ERP system and ERP software?', a: 'ERP software is the program. An ERP system is the program with your own items, prices, people and rules inside it. Two businesses can run the same software and have very different systems, because the lists and the rules are their own.' },
    { q: 'What are the main parts of an ERP system?', a: 'Seven parts are most common: accounts, sales and invoicing, stock, purchasing, production, payroll and people, and reports. They are often called modules. Most businesses start with two or three and add the others one at a time.' },
    { q: 'Is accounting software an ERP system?', a: 'No. Accounting software records the money after the event and is used by the bookkeeper. An ERP system records the event itself, such as the order, the pick and the delivery, and is used by everyone who touches an order. Accounting is one part of it.' },
    { q: 'What is on-premises ERP software?', a: 'It is an ERP system that runs on a server in your own building, not in a data centre. You look after the machine, the back-ups and the updates. It suits sites with a poor internet line or machines that must be wired to the system.' },
    { q: 'How often must a Canadian business file GST/HST from its ERP system?', a: 'It depends on annual taxable supplies. The Canada Revenue Agency assigns an annual reporting period at 1,500,000 dollars or less, a quarterly period above that up to 6,000,000 dollars, and a monthly period above 6,000,000 dollars. Electronic filing is required for most GST/HST businesses.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/erp-software-canada/' },
    { tag: 'Guide', url: '/blog/cloud-erp-software-canada/' },
    { tag: 'Guide', url: '/blog/erp-software-for-small-business-canada/' },
    { tag: 'Canada', url: '/ca/erp/', title: 'Custom ERP for Canadian business' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try the tire distributor ERP demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'Canada Revenue Agency: General Information for GST/HST Registrants, RC4022 (reporting periods, due dates, mandatory electronic filing, electronic payments of 10,000 dollars or more)', url: 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4022/general-information-gst-hst-registrants.html' },
    { label: 'Canada Revenue Agency: When to file information returns (T4 slips due the last day of February)', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/file-information-returns-slip-summaries/when-to-file.html' },
    { label: 'Canada Revenue Agency: File information returns electronically (more than 5 slips for a calendar year)', url: 'https://www.canada.ca/en/revenue-agency/services/e-services/filing-information-returns-electronically-t4-t5-other-types-returns-overview/filing-information-returns-electronically-t4-t5-other-types-returns-what-you-should-know-before.html' },
    { label: 'Canada Revenue Agency: When to remit (pay) payroll deductions (remitter types by average monthly withholding amount)', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/remitting-source-deductions/how-when-remit-due-dates.html' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software development company ourselves, with the help of AI tools. The pictures are AI-made, and the Halifax seafood wholesaler is an example, not a client. The filing rules come from the Canada Revenue Agency\'s own pages, read on 29 December 2026: the guide for GST/HST registrants, the page on when to file information returns, the page on filing information returns electronically, and the page on when to remit payroll deductions. This is general information, not legal or tax advice, so check your own case with your accountant. Checked on 29 December 2026.',
};
