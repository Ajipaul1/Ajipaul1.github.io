'use strict';
// Target: "erp software for manufacturing" in the United States (1.0K searches, difficulty 42). No US page of ours shows
// for manufacturing searches (Search Console checked 28 Dec 2026); the UK, Australia and India posts keep their own facts.
// Angle the product-list pages do not take: what the system must track, lot tracing shown with a working example, and
// two US rules that decide what it stores: the FDA food traceability rule and OSHA's injury records.
// Own shape: six records, a "trace a lot" example with sample data, an OSHA table, a "which part first" table.
// Sources read on 28 Dec 2026. No competitor names, no prices. Four pictures, no film (owner's rule of 28 Dec 2026).
const IMG = '/assets/images/blog/erp-software-for-manufacturing-usa/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}emu-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

// Sample data for the tracing example. Invented for illustration and labelled as such on the page.
const TOOL = `
<style>
.lot{ margin:20px 0; padding:18px; border:1.5px solid #d5dbe3; border-radius:14px; background:#fff; }
.lot-b{ display:flex; flex-wrap:wrap; gap:8px; } .lot-b + .lot-b{ margin-top:8px; }
.lot button{ min-height:48px; padding:9px 16px; font:inherit; font-weight:600; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.lot button[aria-pressed=true]{ background:#12355B; border-color:#12355B; color:#fff; } .lot button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.lot-r{ margin:14px 0 0; color:#0B2036; } .lot-r b{ font-weight:700; } .lot small{ display:block; margin-top:10px; color:#4a5766; }
</style>
<div class="lot" id="lot">
<div class="lot-b" role="group" aria-label="One step back: trace a finished lot"><button type="button" data-f="F-1001" aria-pressed="false">Trace finished lot F-1001</button><button type="button" data-f="F-1002" aria-pressed="false">Trace finished lot F-1002</button><button type="button" data-f="F-1003" aria-pressed="false">Trace finished lot F-1003</button></div>
<div class="lot-b" role="group" aria-label="One step forward: a supplier recalls a lot"><button type="button" data-r="R-210" aria-pressed="false">The supplier recalls flour lot R-210</button></div>
<p class="lot-r" id="lot-r" aria-live="polite">Press a button to trace a lot.</p>
<small>Sample data, made up to show the idea.</small>
</div>
<script>
(function () {
  var RAW = { 'R-210': 'flour lot R-210', 'R-305': 'sugar lot R-305', 'R-412': 'cocoa lot R-412' };
  var FIN = { 'F-1001': { day: 'March 3', line: 'line 1', raw: ['R-210', 'R-305'], to: ['Store A', 'Store B'] },
              'F-1002': { day: 'March 4', line: 'line 2', raw: ['R-210', 'R-412'], to: ['Store C'] },
              'F-1003': { day: 'March 5', line: 'line 1', raw: ['R-305', 'R-412'], to: ['Store A', 'Store D'] } };
  var box = document.getElementById('lot'), out = document.getElementById('lot-r');
  function names(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0]; }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    if (b.dataset.f) {
      var f = FIN[b.dataset.f];
      out.innerHTML = '<b>One step back.</b> Lot ' + b.dataset.f + ' was made on ' + f.day + ' on ' + f.line + ', from ' + names(f.raw.map(function (r) { return RAW[r]; })) + '. <b>One step forward.</b> It was shipped to ' + names(f.to) + '.';
    } else {
      var r = b.dataset.r, hit = [], safe = [], to = [];
      Object.keys(FIN).forEach(function (k) { if (FIN[k].raw.indexOf(r) > -1) { hit.push(k); FIN[k].to.forEach(function (c) { if (to.indexOf(c) < 0) to.push(c); }); } else safe.push(k); });
      out.innerHTML = '<b>Recall of ' + RAW[r] + '.</b> It went into finished lots ' + names(hit) + ', which were shipped to ' + names(to) + '. Lot ' + names(safe) + ' did not use it and can stay on the shelf.';
    }
  });
})();
</script>`;

module.exports = {
  url: '/blog/erp-software-for-manufacturing-usa/',
  title: 'ERP Software for Manufacturing in the USA: What to Track',
  description: 'ERP software for manufacturing in the USA: six records, lot tracing, FDA and OSHA rules. Your team tries a working demo before any quote.',
  h1: 'ERP software for manufacturing in the USA: what the system must track',
  lede: 'A factory runs on answers. What is in that lot? Which machine made it? Who received it? What did the job cost? ERP software for manufacturing is the system that holds those answers in one place. This guide is written for manufacturers in the United States. It does not rank products. It shows what the system must track, lets you try a lot trace, and explains two US rules that decide what it has to store.',
  datePublished: '2026-12-28',
  region: 'United States',
  hreflang: 'en-us',
  locale: 'en_US',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP software for manufacturing in the USA: a young distillery owner in a floral dress and a Kentucky Derby hat walks between rows of oak barrels in a sunlit barrel house, with green hills through the open door.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What does manufacturing ERP software track?', 'What is lot traceability?', 'What does the FDA food traceability rule ask for?', 'How long must OSHA injury records be kept?'],
  llms: 'ERP software for manufacturing in the United States: what the system must track. Six records: the bill of materials, the routing, work orders, stock by lot, purchasing, and the cost of each job. Lot traceability means one step back (which raw lots went into a finished lot) and one step forward (which customers received it); the page has a working example with sample data. The FDA Food Traceability Rule applies to persons who manufacture, process, pack or hold foods on the Food Traceability List: they must keep records with Key Data Elements for Critical Tracking Events and provide information to the FDA within 24 hours or a reasonable time the FDA has agreed; the original compliance date was January 20, 2026, the FDA proposed an extension to July 20, 2028, and Congress directed the FDA not to enforce the rule before that date. OSHA: a company with more than 10 employees keeps Forms 300, 300-A and 301, enters each recordable case within seven calendar days, posts the annual summary from February 1 to April 30, and keeps the records for five years.',

  hubPic: { src: IMG + 'emu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'emu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman in a floral off-shoulder summer dress and a wide-brimmed Kentucky Derby hat walking between rows of oak barrels in a sunlit wooden barrel house, one hand on a barrel, with green hills and white fences through the open door.',
    caption: 'An AI-made picture. Every barrel in the house has a date, a batch and a place. A manufacturing system exists to remember them.' },

  answerHtml: `
<p><span class="tag">Short answer</span>ERP software for manufacturing keeps six records in one system: what each product is made of, the steps to make it, the work orders, the stock by lot, the purchasing and the cost of each job. In the United States, check two more things before you choose. If you handle foods on the FDA's Food Traceability List, the system must trace a lot one step back and one step forward and produce the records fast. And if you have more than 10 employees, OSHA asks you to keep injury records for five years.</p>`,

  sections: [
    {
      id: 'six-records', toc: 'The six records', h2: 'What does ERP software for manufacturing keep track of?',
      html: `
<p>Six things. If a system cannot hold all six, it is accounting software with a stock list.</p>
<ol>
<li><strong>The bill of materials.</strong> What each product is made of, and how much of each part or ingredient.</li>
<li><strong>The routing.</strong> The steps, the machines and the time each step takes.</li>
<li><strong>Work orders.</strong> What is being made today, for whom, and how far it has got.</li>
<li><strong>Stock by lot.</strong> Not only how much you have, but which lot, received when, from which supplier.</li>
<li><strong>Purchasing.</strong> What to buy and when, worked out from the orders you hold.</li>
<li><strong>The cost of each job.</strong> Materials, hours and machine time, set against the price you charged.</li>
</ol>
<p>The fourth record is the one that most small factories are missing, and it is the one the next two sections depend on.</p>`,
    },
    {
      id: 'lot-trace', toc: 'Trace a lot', h2: 'Can your system trace one lot in a minute?',
      html: `
${fig(2, 'AI-made picture of the same woman in the barrel house drawing a sample of amber spirit from an oak barrel with a long glass tube and holding it up to the sunlight to check it, smiling.', 'One barrel, one sample, one record. Tracing starts with knowing which lot is in front of you.')}
<p>Tracing has two directions. <strong>One step back:</strong> which raw lots went into this finished lot? <strong>One step forward:</strong> which customers received it? A system that holds stock by lot answers both at once. Try it with this small example of a bakery that made three lots in one week.</p>
${TOOL}
<p>Press the recall button and look at what the answer saves. Without lot records, the bakery would have to call every customer and take back every product. With them, it calls three stores and leaves one lot on the shelf.</p>`,
    },
    {
      id: 'fda', toc: 'The FDA rule', h2: 'What does the FDA food traceability rule ask for?',
      html: `
<p>This section is for food manufacturers. The Food and Drug Administration's Food Traceability Rule applies to persons who manufacture, process, pack or hold foods that are on its Food Traceability List. At its core, the FDA says, they must:</p>
<ul>
<li>keep records containing Key Data Elements for specific Critical Tracking Events, and</li>
<li>provide information to the FDA within 24 hours, or within a reasonable time that the FDA has agreed to.</li>
</ul>
<p><strong>The date.</strong> The original compliance date was January 20, 2026. The FDA then proposed to extend it by 30 months, to July 20, 2028, and Congress directed the FDA not to enforce the rule before that same date. The FDA has said it intends to comply with that direction.</p>
<p>So there is time, and the wise use of it is to put lot records in place now. Twenty-four hours is short when the records are in three spreadsheets. First check the FDA's list to see whether your foods are on it, and read the exemptions, because some businesses are fully or partly exempt.</p>`,
    },
    {
      id: 'osha', toc: 'OSHA records', h2: 'Which injury records does OSHA ask a factory to keep?',
      html: `
<p>A manufacturing system already knows the shifts, the machines and the people. It is a sensible place to keep the safety records too, or at least to remind you of the dates. These points come from the regulations of the Occupational Safety and Health Administration.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Question</th><th scope="col">What the OSHA rules say</th></tr></thead>
<tbody>
<tr><th scope="row">Who is exempt?</th><td>A company with 10 or fewer employees at all times during the last calendar year does not need to keep these records, unless it is told in writing that it must.</td></tr>
<tr><th scope="row">Which forms?</th><td>Form 300 (the log), Form 300-A (the yearly summary) and Form 301 (the incident report), or equivalent forms.</td></tr>
<tr><th scope="row">How quickly?</th><td>Each recordable injury or illness is entered within seven calendar days of learning about it.</td></tr>
<tr><th scope="row">What is posted?</th><td>The yearly summary is posted no later than February 1 and stays up until April 30.</td></tr>
<tr><th scope="row">How long are they kept?</th><td>Five years following the end of the calendar year that the records cover.</td></tr>
</tbody>
</table>
</div>
<p>Even the smallest employer must still report the most serious incidents to OSHA, so read the rules for your own case.</p>`,
    },
    {
      id: 'start', toc: 'Which part first', h2: 'Which part should a manufacturer set up first?',
      html: `
${fig(3, 'AI-made picture of the same woman in the still room of her distillery turning a brass valve wheel beside tall copper pot stills, warm light on the copper, smiling over her shoulder.', 'The steps, the machines and the hours behind every batch belong in the routing.')}
<p>It depends on how you make things.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">If you</th><th scope="col">Start with</th><th scope="col" class="us">Add next</th></tr></thead>
<tbody>
<tr><th scope="row">Make to order, one job at a time</th><td>Quotes and work orders</td><td class="us">The cost of each job</td></tr>
<tr><th scope="row">Make to stock, the same products each week</th><td>Stock and purchasing</td><td class="us">The bill of materials</td></tr>
<tr><th scope="row">Make in batches, such as food or chemicals</th><td>Stock by lot and recipes</td><td class="us">Tracing and quality checks</td></tr>
</tbody>
</table>
</div>
${fig(4, 'AI-made picture of the same woman at the loading door of the distillery scanning the barcode sticker on a wooden shipping crate with a handheld scanner, a tablet in her other arm, stacked crates on pallets around her and green hills outside.', 'One scan at the door, and the system knows which customer received which lot.')}
<p>Set up one part, run it beside the old way for a month, and add the next when the totals agree. If your business is small, our guide to <a href="/blog/erp-software-for-small-business-usa/">ERP software for small business in the USA</a> helps you decide whether you need a system yet.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'ERP software for US manufacturers: how TechAuditPros works',
      html: `
<p>TechAuditPros is based in Kochi, Kerala, India. We have no office in the United States and we work with US businesses online, by video call, WhatsApp and email. The same team builds websites and business software.</p>
<p>We begin with how your shop floor runs, then send a written plan with a price. You can try working software first: the <a href="/demo/tyre-erp/">tire distributor ERP demo</a> shows stock, orders and purchasing in one system. Our page on <a href="/us/erp/">ERP software for US businesses</a> shows what we build, our guide to <a href="/blog/custom-erp-software-usa/">custom ERP software in the USA</a> explains who owns the code, and you can ask for <a href="/erp-free-trial/">a two-week trial of the software</a>. Your accounts stay in your name, and we are added as users.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what you make and how you make it.', text: 'To order, to stock or in batches: two or three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is ERP software for manufacturing?', a: 'It is one system that holds the six records a factory runs on: the bill of materials, the routing, work orders, stock by lot, purchasing and the cost of each job. It replaces separate spreadsheets for stock, production and costing.' },
    { q: 'What is lot traceability?', a: 'It is the ability to follow one lot in two directions. One step back shows which raw lots, from which suppliers, went into a finished lot. One step forward shows which customers received it. With lot records a recall touches only the affected lots.' },
    { q: 'What does the FDA food traceability rule require?', a: 'The FDA says persons who manufacture, process, pack or hold foods on the Food Traceability List must keep records containing Key Data Elements for specific Critical Tracking Events, and provide information to the FDA within 24 hours or within a reasonable time the FDA has agreed to.' },
    { q: 'When does the FDA food traceability rule take effect?', a: 'The original compliance date was January 20, 2026. The FDA proposed to extend it by 30 months to July 20, 2028, and Congress directed the FDA not to enforce the rule before that date. The FDA has said it intends to comply.' },
    { q: 'How long must a factory keep OSHA injury records?', a: 'Five years following the end of the calendar year the records cover. That applies to the OSHA 300 Log, the annual summary and the OSHA 301 incident reports. A company with 10 or fewer employees at all times during the last calendar year is generally not required to keep them.' },
    { q: 'Which part of a manufacturing ERP should be set up first?', a: 'It depends on how you make things. Make to order: quotes and work orders. Make to stock: stock and purchasing. Make in batches, such as food: stock by lot and recipes. Set up one part, run it beside the old way for a month, then add the next.' },
  ],

  related: [
    { tag: 'Service', url: '/us/erp/', title: 'ERP software for US businesses' },
    { tag: 'Guide', url: '/blog/erp-software-for-small-business-usa/' },
    { tag: 'Guide', url: '/blog/custom-erp-software-usa/' },
    { tag: 'Guide', url: '/blog/mrp-vs-erp-vs-wms.html' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try the tire distributor ERP demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'U.S. Food and Drug Administration: FSMA Final Rule on Requirements for Additional Traceability Records for Certain Foods', url: 'https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods' },
    { label: 'OSHA: 29 CFR 1904.1, Partial exemption for employers with 10 or fewer employees', url: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1904/1904.1' },
    { label: 'OSHA: 29 CFR 1904.29, Forms', url: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1904/1904.29' },
    { label: 'OSHA: 29 CFR 1904.32, Annual summary', url: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1904/1904.32' },
    { label: 'OSHA: 29 CFR 1904.33, Retention and updating', url: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1904/1904.33' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made, and the lots in the tracing example are sample data. The food traceability points come from the U.S. Food and Drug Administration and the injury record points from OSHA\'s regulations. This is general information, not legal advice. Checked on 28 December 2026.',
};
