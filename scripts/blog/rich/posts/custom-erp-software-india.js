'use strict';
// Target: "custom erp software" in India (320 searches, difficulty 25). Own-site check 29 Dec 2026: no India page of ours is on
// this keyword. The US twin (custom-erp-software-usa.js) is about who owns the code under US law, seven contract points and a
// yes/no build-or-buy check. This page has its own shape: the four things sold as "custom", when it pays and when it does not,
// a subscription-or-build calculator (the reader's own numbers, lakh format), the one-page requirement note, the build in
// parts with the 45-day payment clock of the MSMED Act, and what the system must carry in India (tax invoice fields, micro and
// small supplier bills, the year-end statement). Sources read on 29 Dec 2026. No competitor names, no prices of ours.
// Four pictures, no film; each shows custom software being shaped around a Jaipur block-print export house, with other people.
const IMG = '/assets/images/blog/custom-erp-software-india/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}cei-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const TOOL = `
<style>
.cei{ margin:20px 0; padding:18px; border:1.5px solid #d5dbe3; border-radius:14px; background:#fff; }
.cei-grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:14px 18px; }
.cei label{ display:block; font-weight:600; color:#0B2036; margin:0 0 6px; }
.cei input{ box-sizing:border-box; width:100%; min-height:48px; padding:8px 12px; font:inherit; color:#0B2036; background:#fff; border:1.5px solid #8a97a8; border-radius:10px; }
.cei input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.cei-r{ margin:16px 0 0; color:#0B2036; }
.cei-r p{ margin:0 0 8px; }
.cei-r ul{ margin:8px 0 0; padding-left:20px; }
.cei-r li{ margin:4px 0; }
</style>
<div class="cei" id="cei">
<div class="cei-grid">
<div><label for="cei-u">Number of users</label><input id="cei-u" type="text" inputmode="numeric" autocomplete="off" value="15" /></div>
<div><label for="cei-f">Fee per user, per month (rupees)</label><input id="cei-f" type="text" inputmode="numeric" autocomplete="off" value="1,200" /></div>
<div><label for="cei-b">One-time cost of the build (rupees)</label><input id="cei-b" type="text" inputmode="numeric" autocomplete="off" value="6,00,000" /></div>
<div><label for="cei-k">Upkeep of the build, per year (rupees)</label><input id="cei-k" type="text" inputmode="numeric" autocomplete="off" value="60,000" /></div>
</div>
<div class="cei-r" id="cei-r" aria-live="polite"></div>
</div>
<script>
(function () {
  var ids = ['cei-u', 'cei-f', 'cei-b', 'cei-k'], box = [], r = document.getElementById('cei-r');
  for (var i = 0; i < ids.length; i++) box.push(document.getElementById(ids[i]));
  function num(el) {
    var t = String(el.value).split(',').join('').split(' ').join('');
    if (t === '' || isNaN(Number(t)) || Number(t) < 0) return null;
    return Number(t);
  }
  function inr(n) {
    var s = String(Math.round(n));
    if (s.length <= 3) return s + ' rupees';
    var last = s.slice(-3), rest = s.slice(0, -3), out = '';
    while (rest.length > 2) { out = ',' + rest.slice(-2) + out; rest = rest.slice(0, -2); }
    return rest + out + ',' + last + ' rupees';
  }
  function show() {
    var u = num(box[0]), f = num(box[1]), b = num(box[2]), k = num(box[3]);
    if (u === null || f === null || b === null || k === null) {
      r.innerHTML = '<p><strong>Fill in all four boxes with numbers to see the result.</strong> Use 0 if a cost does not apply.</p>';
      return;
    }
    if (u === 0 || f === 0) {
      r.innerHTML = '<p><strong>Type the number of users and the fee per user.</strong> Both must be more than 0 to compare.</p>';
      return;
    }
    var yearly = u * f * 12, cross = 0, rows = '';
    for (var y = 1; y <= 7; y++) {
      var sub = yearly * y, bld = b + k * y;
      if (!cross && bld < sub) cross = y;
      rows += '<li>Year ' + y + ': subscription ' + inr(sub) + ', build ' + inr(bld) + '.</li>';
    }
    var head;
    if (cross === 1) head = 'With these numbers the build is the cheaper path from year 1.';
    else if (cross) head = 'With these numbers the lines cross in year ' + cross + '. From then on the build is the cheaper path.';
    else if (k >= yearly) head = 'With these numbers it does not cross in 7 years. The yearly upkeep alone costs as much as the subscription or more, so it never will.';
    else head = 'With these numbers it does not cross in 7 years. Over that time the subscription is the cheaper path.';
    r.innerHTML = '<p><strong>' + head + '</strong></p><p>The subscription costs ' + inr(yearly) + ' a year. Total paid by the end of each year:</p><ul>' + rows + '</ul>';
  }
  for (var j = 0; j < box.length; j++) box[j].addEventListener('input', show);
  show();
})();
</script>`;

module.exports = {
  url: '/blog/custom-erp-software-india/',
  title: 'Custom ERP Software in India: Try Your Own Demo First',
  description: 'Custom ERP software in India: when it pays, a rent-or-build calculator and the one-page note. Try a working demo for two weeks.',
  h1: 'Custom ERP software in India: when building beats renting, and how to ask for it',
  lede: 'Custom ERP software is a system written around the way your business already works. The other path is a package rented by the user, which asks you to bend your work to fit. In India the word "custom" is sold for four different things, and only one of them is real. This guide shows what custom means, when it pays, the year the two costs cross, the one-page note to write, how the build is split into parts, and what the system must carry in India.',
  datePublished: '2026-12-29',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Custom ERP software in India: a young export house owner in a magenta and orange leheriya saree walks a software developer along the block-printing tables of her Jaipur workshop while printers work on long lengths of cotton.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What does custom ERP software really mean?', 'When does a custom build cost less than a subscription?', 'What goes in a one-page requirement note?', 'What is the 45-day payment rule for small suppliers?'],
  llms: 'Custom ERP software in India, for an owner choosing between a package paid per user and a system built around the business. Four things are sold as custom: a package with settings changed, a package with extra code added, a system joined from a builder\'s ready blocks, and a system written around your work. The GST classification code 998314, information technology design and development services, covers writing a custom software application and also customization, integration and adapting an existing application, so the code on the bill does not tell them apart. The GST sectoral FAQ for IT and ITES states that development, design, programming and customisation of software are treated as services and gives the rate on IT services as 18 per cent. A calculator compares a subscription (users x fee per user x 12) with a build (one-time cost plus yearly upkeep) over 1 to 7 years and names the year the build becomes cheaper. A one-page requirement note has seven lines: what the business does, the path of one order, the three jobs that hurt most, the papers issued, the numbers, what it must connect to, and what must not change. The build is done in parts, each with a written test. Micro, Small and Medium Enterprises Development Act, 2006: section 15, the buyer pays a micro or small supplier on or before the date agreed in writing, never beyond forty-five days from the day of acceptance or deemed acceptance; section 16, compound interest with monthly rests at three times the bank rate notified by the Reserve Bank; section 22, a buyer whose accounts are audited shows the principal and interest unpaid to such suppliers in the annual statement of accounts. MSME limits from 1 April 2025: micro, investment 2.5 crore rupees and turnover 10 crore rupees; small, 25 and 100 crore rupees; medium, 125 and 500 crore rupees. CGST Rules, rule 46: a tax invoice carries a consecutive serial number of not more than sixteen characters, unique for a financial year, the HSN code, taxable value, rate and amount of tax, place of supply, and a signature or digital signature.',

  hubPic: { src: IMG + 'cei-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'cei-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman in a vivid magenta and orange leheriya saree with a gold border, kundan earrings and a maang tikka, laughing as she walks a young software developer with a notebook along the long block-printing tables of her textile export house in Jaipur, while two printers press wooden blocks onto cotton and a pink sandstone courtyard shows through the arches.',
    caption: 'An AI-made picture. Custom software starts on the floor, not in a meeting room. The builder should see the work before writing a line.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Custom ERP software is business software written around your own way of working. You pay for the build once and a smaller amount each year for upkeep, instead of a fee per user every month. It pays when your work is unusual, your team is growing and you plan to stay for years. It does not pay for standard work or a very small team. First write a one-page note, compare the two costs year by year, and ask for the build in parts you can test.</p>`,

  sections: [
    {
      id: 'meaning', toc: 'Four things called custom', h2: 'What does custom ERP software really mean?',
      html: `
<p>It should mean one thing: software written for your business, around the way you already work. In the market the word is used for four.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What is sold as "custom"</th><th scope="col">What you really get</th><th scope="col">What stays fixed</th><th scope="col" class="us">How you pay</th></tr></thead>
<tbody>
<tr><th scope="row">A package with the settings changed</th><td>The seller's standard product, with your name and print formats set up</td><td>The screens, the steps and the reports</td><td class="us">Per user, every month or year</td></tr>
<tr><th scope="row">A package with extra code added</th><td>The standard product, plus a few screens written for you</td><td>The core. Your extras are checked again at every upgrade</td><td class="us">Per user, plus a fee for each change</td></tr>
<tr><th scope="row">A system joined from ready blocks</th><td>A builder's ready parts, such as billing and stock, joined in your order</td><td>The blocks. Ask which can be changed</td><td class="us">Once for the build, then yearly upkeep</td></tr>
<tr><th scope="row">A system written around your work</th><td>Screens, steps and words that match your own order book and your own floor</td><td>Only what you choose to keep fixed</td><td class="us">Once for the build, part by part, then yearly upkeep</td></tr>
</tbody>
</table>
</div>
<p>Even the tax code does not tell them apart. The GST service code 998314, information technology design and development services, covers writing a custom software application and also "customization and integration, adapting (modifying, configuring, etc.) and installing an existing application". Two very different purchases can carry one code on the bill.</p>
<p>So ask every seller one plain question before the price: which of these four are you offering?</p>`,
    },
    {
      id: 'pays', toc: 'When it pays', h2: 'When does custom ERP software pay, and when does it not?',
      html: `
<p>Custom is not better. It is better for some businesses. Be honest about which list is yours.</p>
<p><strong>It pays when:</strong></p>
<ul>
<li><strong>Your order has stages no package names.</strong> Sampling, printing, washing, checking and packing by buyer, for example.</li>
<li><strong>You keep three systems alive.</strong> A register on the floor, a spreadsheet in the office and an accounting program.</li>
<li><strong>Your team is growing.</strong> A fee per user grows with every person you hire.</li>
<li><strong>You will work this way for five years or more.</strong> A build needs years to pay for itself.</li>
</ul>
<p><strong>It does not pay when:</strong></p>
<ul>
<li><strong>Your work is the standard work of your trade.</strong> A good package already knows it.</li>
<li><strong>You have a handful of users</strong> and no plan to add more.</li>
<li><strong>You only need accounts and tax returns.</strong> Accounting packages do that well.</li>
<li><strong>Nobody on your side can give time to test.</strong> A custom system the owner never tested is somebody else's guess.</li>
</ul>
${fig(2, 'AI-made picture of the same woman in the magenta and orange leheriya saree standing beside a packing table in her Jaipur export house, smiling as two women packers in cotton salwar suits scan folded block-print fabric with tablets held away from the camera, with stacked bolts of printed cloth on shelves behind them.', 'The packing table shows whether a system fits. If the packers still write in a register, the software was built for somebody else.')}
<p>If the second list is yours, rent a package and do not feel bad about it. If the first is yours, the next question is money.</p>`,
    },
    {
      id: 'cross', toc: 'Rent or build calculator', h2: 'Subscription or build: in which year do the lines cross?',
      html: `
<p>A subscription starts cheap and never ends. A build starts dear and then costs little. Somewhere the two lines cross, or they do not. Type in your own figures.</p>
${TOOL}
<p>The numbers in the boxes are examples that show how the sum works. They are not our prices, or anyone's. Replace all four with the figures on your own quotes.</p>
<p>The sum is simple on purpose. Three things sit outside it.</p>
<ul>
<li><strong>Tax.</strong> Software development is treated as a service under GST, and the official FAQ for the IT sector gives the rate on IT services as 18 per cent. It falls on both paths alike, so the crossing year does not move. Confirm the current rate with your accountant.</li>
<li><strong>Price rises.</strong> Ask the package seller for the fee in year two and year three, in writing, and run the sum again.</li>
<li><strong>More people.</strong> Type the users you expect in three years, not today's number.</li>
</ul>
<p>If the lines cross in year two or three, the build deserves a serious look. If they never cross, you have your answer too.</p>`,
    },
    {
      id: 'note', toc: 'The one-page note', h2: 'What should you write in the one-page requirement note?',
      html: `
<p>One page, in your own words, with no software words. Seven lines are enough.</p>
<ol>
<li><strong>What the business does, in two lines.</strong> "We print and export block-printed cotton fabric and garments. One unit, forty people, two outside dyers."</li>
<li><strong>The path of one order.</strong> From enquiry to payment, each step and who does it.</li>
<li><strong>The three jobs that hurt most.</strong> "We cannot tell a buyer where an order is without phoning the floor."</li>
<li><strong>The papers you issue and receive.</strong> Quotation, order confirmation, challan, tax invoice, packing list. Attach one filled copy of each.</li>
<li><strong>The numbers.</strong> Users, units, orders a month, items in stock.</li>
<li><strong>What it must connect to.</strong> Your accounting program, the e-invoice and e-way bill systems, the bank, a barcode printer.</li>
<li><strong>What must not change.</strong> The thing customers like about the way you work.</li>
</ol>
${fig(3, 'AI-made picture of the same woman in the magenta and orange leheriya saree drawing boxes and arrows with a marker on a glass wall in her office, laughing with three members of her team, a floor supervisor, a young merchandiser and an older accounts clerk, with fabric swatches pinned on a board beside them.', 'The path of one order, drawn by the people who do the work.')}
<p>Leave out screens, colours and technology. Date the note and send the same page to every company you ask, so the replies can be compared line by line.</p>`,
    },
    {
      id: 'parts', toc: 'The build in parts', h2: 'How is a custom ERP build split into parts?',
      html: `
<p>A good build is never one large job. It is four or five small ones, each ending with something your team can test.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Part</th><th scope="col">What is built</th><th scope="col" class="us">How you test it</th><th scope="col">What you hold at the end</th></tr></thead>
<tbody>
<tr><th scope="row">A working demo</th><td>The path of one order, with your own items and customers</td><td class="us">Your team uses it on real orders</td><td>A clear yes or no, before any large payment</td></tr>
<tr><th scope="row">Part 1: the job that hurts most</th><td>For example orders, job cards and dispatch</td><td class="us">One week of orders goes through it, beside the old way</td><td>Working software, its source code and your data</td></tr>
<tr><th scope="row">Part 2: stock and purchase</th><td>Items, suppliers, purchase orders, stock by place</td><td class="us">A stock count agrees with the screen</td><td>The same, updated</td></tr>
<tr><th scope="row">Part 3: bills and accounts</th><td>Tax invoices, payments, the link to your accounts</td><td class="us">One month's totals agree with your accountant's</td><td>The same, updated</td></tr>
<tr><th scope="row">Part 4: reports and the rest</th><td>The owner's daily page, and what the first parts taught you</td><td class="us">Nobody opens the old spreadsheet for a week</td><td>The full system and hand-over notes</td></tr>
</tbody>
</table>
</div>
<p>Write the test for each part into the plan. There is a legal reason too. If your builder is a micro or small enterprise that has filed its memorandum, the Micro, Small and Medium Enterprises Development Act, 2006 (the MSMED Act) puts a clock on what you owe.</p>
<ul>
<li><strong>Section 15.</strong> The buyer pays on or before the date agreed in writing, and that period may in no case exceed forty-five days from the day of acceptance or deemed acceptance.</li>
<li><strong>Deemed acceptance.</strong> If the buyer makes no objection in writing within fifteen days of the delivery or the service, the day of delivery or service counts as the day of acceptance.</li>
<li><strong>Section 16.</strong> A late buyer owes compound interest with monthly rests, at three times the bank rate notified by the Reserve Bank, whatever the agreement says.</li>
</ul>
<p>So test each part within two weeks and put any objection in writing. How to tie each payment to a part is in our guide to <a href="/blog/erp-software-development-company-india/">choosing an ERP software development company in India</a>.</p>`,
    },
    {
      id: 'india', toc: 'What it must carry in India', h2: 'What must custom ERP software carry and connect to in India?',
      html: `
<p>A system written for you can look and work as you like. A few things are not yours to design, and a builder should name them without being asked.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Where</th><th scope="col">What the official text says</th><th scope="col" class="us">What to have built in</th></tr></thead>
<tbody>
<tr><th scope="row">Your tax invoice</th><td>A consecutive serial number of not more than sixteen characters, unique for a financial year; the HSN code; the taxable value, rate and amount of tax; the place of supply for a sale to another State; a signature or digital signature; and, where e-invoicing applies, a Quick Response code (CGST Rules, rule 46)</td><td class="us">Your own bill layout with every one of these fields, and a number series that cannot repeat or skip</td></tr>
<tr><th scope="row">Bills from micro and small suppliers</th><td>Payment within the agreed period, never beyond forty-five days from acceptance, with compound interest if late (MSMED Act, sections 15 and 16)</td><td class="us">A mark on each supplier, the acceptance date on each bill, and a list of bills by days left</td></tr>
<tr><th scope="row">Your year-end accounts</th><td>A buyer whose annual accounts must be audited shows in them the principal and the interest remaining unpaid to such suppliers at the end of the year (MSMED Act, section 22)</td><td class="us">One report with these totals, so nobody builds them by hand in March</td></tr>
<tr><th scope="row">Your own size</th><td>From 1 April 2025 the limits are: micro, investment 2.5 crore rupees and turnover 10 crore rupees; small, 25 and 100 crore rupees; medium, 125 and 500 crore rupees</td><td class="us">If you are a micro or small enterprise that has filed its memorandum, the same clock runs for you: record the acceptance date on every delivery and list buyers past forty-five days</td></tr>
</tbody>
</table>
</div>
${fig(4, 'AI-made picture of the same woman in the magenta and orange leheriya saree seated at a wooden desk with her accountant, an older man in spectacles and a white kurta, both smiling as he runs a finger down an open paper register while she holds a tablet turned away from the camera, with ledgers and folded printed fabric on the shelf behind.', 'The register and the screen must give the same total. Until they do, keep both.')}
<p>Job work, the e-way bill and e-invoicing are in our guide to <a href="/blog/garment-manufacturing-erp-software-india/">garment manufacturing ERP software in India</a>. Where records may be kept is in the guide to <a href="/blog/cloud-based-erp-software-india/">cloud based ERP software in India</a>.</p>`,
    },
    {
      id: 'after', toc: 'After go-live', h2: 'Who looks after custom ERP software after it goes live?',
      html: `
<p>Owners forget this question, and it is the "yearly upkeep" box in the calculator. Ask for the answer in writing before the build starts.</p>
<ul>
<li><strong>What upkeep covers.</strong> Server rent, daily back-ups, fixes, and changes when a tax rule changes.</li>
<li><strong>What sits outside it.</strong> New parts and large changes. Ask how they are priced.</li>
<li><strong>What stays in your hands.</strong> The source code, the database and the hosting account, in your company's name.</li>
<li><strong>Who else could carry on.</strong> Written hand-over notes, so another developer can continue.</li>
</ul>
<p>One point surprises owners: paying for code does not by itself make it yours. Indian copyright law asks for a signed paper, and our guide to <a href="/blog/erp-software-development-company-india/">choosing an ERP software development company</a> shows what it must say.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Custom ERP software in India: how TechAuditPros builds it',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. The same team builds websites and business software, and we work with businesses across India by video call, WhatsApp and email. We build ERP software around your business: the fourth kind in the first table.</p>
<p>We sell the way this guide describes: questions first, then a written plan with a price, one part at a time. You can click through working systems on our <a href="/demo/">live demos</a> today, such as the <a href="/demo/tyre-erp/">tyre distributor ERP</a> and the <a href="/demo/quotation-software/">quotation software</a>. You can also ask for <a href="/erp-free-trial/">a two-week trial of the software</a>: we build a working demo for your business, your team uses it for two weeks, and only then do we send the quote. Your accounts stay in your name, and we are added as users. See <a href="/erp-software/">ERP software</a>, our page for <a href="/in/erp-software-kerala/">ERP software in Kerala</a>, and the <a href="/results/viraat-marine-erp/">shipyard ERP case study</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what your business does, and the path one order takes.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is custom ERP software?', a: 'It is business software written around the way your own business works, instead of a package rented by the user. In India the word is also used for a package with changed settings, a package with extra code, and a system joined from ready blocks. Ask which one is being offered.' },
    { q: 'When is custom ERP software worth it for an Indian business?', a: 'Custom ERP software is worth it when your orders pass through stages that no package names, when you keep a register, a spreadsheet and an accounting program alive together, and when your team is growing. It is not worth it for standard work, a handful of users, or accounts alone.' },
    { q: 'When does a custom build become cheaper than a subscription?', a: 'Add up the subscription for each year: users, times the fee per user per month, times twelve. Add up the build: the one-time cost plus the yearly upkeep. The first year in which the build total is lower is the crossing year. The calculator in this guide shows years 1 to 7.' },
    { q: 'What should a requirement note for custom ERP software say?', a: 'One page with seven lines: what the business does, the path of one order from enquiry to payment, the three jobs that hurt most, the papers you issue and receive, the numbers, what the system must connect to, and what must not change. Leave out screens, colours and technology.' },
    { q: 'Must a buyer pay a small software builder within 45 days in India?', a: 'If the builder is a micro or small enterprise that has filed its memorandum, yes. Section 15 of the Micro, Small and Medium Enterprises Development Act, 2006 caps the agreed period at forty-five days from acceptance. Section 16 adds compound interest with monthly rests at three times the bank rate notified by the Reserve Bank.' },
    { q: 'What GST applies to custom software development in India?', a: 'Software development, design, programming and customisation are treated as services under GST. The service code is 998314, information technology design and development services, and the official FAQ for the IT sector gives the rate on IT services as 18 per cent. Confirm the current rate with your accountant.' },
  ],

  related: [
    { tag: 'Service', url: '/erp-software/', title: 'ERP software built around your business' },
    { tag: 'Guide', url: '/blog/erp-software-development-company-india/' },
    { tag: 'Guide', url: '/blog/cloud-based-erp-software-india/' },
    { tag: 'Guide', url: '/blog/garment-manufacturing-erp-software-india/' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try the tyre distributor ERP demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'Office of the Development Commissioner (MSME), Government of India: Micro, Small and Medium Enterprises Development Act, 2006, gazette copy (sections 2, 15, 16 and 22)', url: 'https://www.dcmsme.gov.in/msmed2006.pdf' },
    { label: 'Office of the Development Commissioner (MSME): Delayed payments to micro and small enterprises under the MSMED Act, 2006', url: 'https://www.dcmsme.gov.in/publications/LegalFramework.pdf' },
    { label: 'Press Information Bureau, Government of India: Year End Review 2025, Ministry of Micro, Small and Medium Enterprises (revised limits from 1 April 2025)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2209712' },
    { label: 'CBIC Tax Information Portal: CGST Rules, 2017, rule 46, tax invoice', url: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html' },
    { label: 'GST Council: Explanatory notes to the scheme of classification of services (code 998314)', url: 'https://gstcouncil.gov.in/sites/default/files/2024-02/explanatory_notes_01oct19.pdf' },
    { label: 'GST Council: GST sectoral series, FAQ for IT and ITES', url: 'https://gstcouncil.gov.in/sites/default/files/2024-02/sectoral-faq-it-ite.pdf' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made. The payment rules come from the gazette copy of the Micro, Small and Medium Enterprises Development Act, 2006 published by the Development Commissioner (MSME), the size limits from the Press Information Bureau, the invoice fields from the CBIC Tax Information Portal, and the service code and rate from papers published by the GST Council. The figures in the calculator are examples, not prices. This is general information, not legal or tax advice, so check your own case with your accountant. Checked on 29 December 2026.',
};
