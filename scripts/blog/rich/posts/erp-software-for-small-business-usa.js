'use strict';
// Target: "erp software for small business" in the United States (1.3K searches, difficulty 34). No US page of ours is on
// this keyword (checked the site and Search Console on 28 Dec 2026); the UK and Australia posts have their own facts.
// Angle the product-list pages do not take: do you need it at all, what "small" means to the SBA, the IRS dates the
// system must hold numbers for, what the IRS asks you to keep, and where to start. Own shape: need / no-need signs, a
// retyping-hours calculator, a dates table. Not repeated here: code ownership and record periods (/blog/custom-erp-software-usa/).
// Sources read on 28 Dec 2026. No competitor names, no prices. Four pictures, no film (owner's rule of 28 Dec 2026).
const IMG = '/assets/images/blog/erp-software-for-small-business-usa/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}esu-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const TOOL = `
<style>
.rtc{ margin:20px 0; padding:18px; border:1.5px solid #d5dbe3; border-radius:14px; background:#fff; display:grid; grid-template-columns:1fr 1fr; gap:14px 18px; }
.rtc label{ display:block; font-weight:600; color:#0B2036; }
.rtc input{ display:block; width:100%; min-height:48px; margin-top:6px; padding:8px 12px; font:inherit; border:1.5px solid #63707f; border-radius:9px; color:#0B2036; background:#fff; box-sizing:border-box; }
.rtc input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.rtc p{ grid-column:1 / -1; margin:0; font-weight:600; color:#0B2036; }
@media (max-width:640px){ .rtc{ grid-template-columns:1fr; } }
</style>
<div class="rtc" id="rtc">
<label for="rtc-p">People who type the same numbers again<input type="number" id="rtc-p" min="0" max="500" step="1" value="3" inputmode="numeric" /></label>
<label for="rtc-h">Hours each of them spends on it in a week<input type="number" id="rtc-h" min="0" max="60" step="0.5" value="4" inputmode="decimal" /></label>
<p id="rtc-r" aria-live="polite">That is 624 hours a year, about 15.6 working weeks of 40 hours.</p>
</div>
<script>
(function () {
  var p = document.getElementById('rtc-p'), h = document.getElementById('rtc-h'), r = document.getElementById('rtc-r');
  function run() {
    var a = parseFloat(p.value), b = parseFloat(h.value);
    if (!(a > 0) || !(b > 0)) { r.textContent = 'Enter both numbers.'; return; }
    var y = Math.round(a * b * 52), w = Math.round(y / 40 * 10) / 10;
    r.textContent = 'That is ' + y.toLocaleString('en-US') + ' hours a year, about ' + w.toLocaleString('en-US') + ' working weeks of 40 hours.';
  }
  p.addEventListener('input', run); h.addEventListener('input', run);
})();
</script>`;

module.exports = {
  url: '/blog/erp-software-for-small-business-usa/',
  title: 'ERP Software for Small Business in the USA: Do You Need It?',
  description: 'ERP software for small business in the USA: signs you need it, signs you do not, the IRS dates it must serve, and where to start.',
  h1: 'ERP software for small business in the USA: do you need it yet, and where to start',
  lede: 'A small business does not need ERP software because a salesperson says so. It needs it on the day the same order is typed in three places and nobody trusts the totals. This guide is written for owners in the United States. It does not rank products. It helps you decide whether you need a system at all, shows the dates and records a US system has to serve, and tells you which part to start with.',
  datePublished: '2026-12-28',
  region: 'United States',
  hreflang: 'en-us',
  locale: 'en_US',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP software for small business in the USA: a young diner owner in a red polka-dot 1950s dress steps out of her chrome roadside diner with a tray of milkshakes, a desert road and red mesas behind her.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Does my small business need ERP software?', 'What counts as a small business in the USA?', 'Which IRS dates must the system serve?', 'Where should a small business start with ERP?'],
  llms: 'ERP software for small business in the United States: whether you need it and where to start. The U.S. Small Business Administration says size standards vary by industry and are generally based on the number of employees or annual receipts; most manufacturing companies with 500 employees or fewer, and most non-manufacturing businesses with average annual receipts under 7.5 million dollars, qualify as small. Five signs a small business needs ERP (orders typed more than once, stock that does not match the shelf, a month-end that takes days of matching, one person who holds the business in a spreadsheet, no answer to what a job earned) and three signs it does not. A calculator turns retyping into hours a year. IRS dates the system must hold numbers for: Form 941 by April 30, July 31, October 31 and January 31; Forms W-2 to employees and the Social Security Administration by January 31; Form 940 by January 31. The IRS lists the records to keep: gross receipts, purchases, expenses, travel and gift expenses, assets and employment taxes, with their supporting documents. Start with the one part that hurts most.',

  hubPic: { src: IMG + 'esu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'esu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman in a red polka-dot 1950s halter dress, a white apron and a red bandana stepping out of the door of her chrome roadside diner with a tray of two milkshakes, laughing, with an empty desert road and red rock mesas under a clear sky behind her.',
    caption: 'An AI-made picture. A roadside diner is a small business with stock, staff, suppliers and a till. So is yours.' },

  answerHtml: `
<p><span class="tag">Short answer</span>A small business in the USA needs ERP software when typing the same numbers again, and arguing about which total is right, costs more than a system would. ERP keeps orders, stock, purchasing and accounts in one place with one set of numbers. If your accounting software and one spreadsheet still work, you do not need it yet. When you do, start with the one part that hurts most, and make sure the system can give your accountant the figures for the IRS dates: each quarter, and 31 January.</p>`,

  sections: [
    {
      id: 'what-is-small', toc: 'What "small" means', h2: 'What counts as a small business in the USA?',
      html: `
<p>There is no single line. The U.S. Small Business Administration sets a size standard for each industry, and says the standards are generally based on the number of employees or the amount of annual receipts. As a rule of thumb, the SBA says most manufacturing companies with 500 employees or fewer, and most non-manufacturing businesses with average annual receipts under 7.5 million dollars, will qualify as small, with exceptions by industry.</p>
<p>So "small business" covers a diner with six staff and a factory with four hundred. They do not need the same software. This guide is written for the smaller end: a business where the owner still knows every customer, and where one wrong number is felt the same week.</p>`,
    },
    {
      id: 'signs', toc: 'Do you need it?', h2: 'Does your small business need ERP software yet?',
      html: `
${fig(2, 'AI-made picture of the same woman behind the chrome counter of her busy diner, laughing, with a coffee pot in one hand and a fan of blank paper order slips in the other, more slips pinned on a rail behind her and customers in red booths by the window.', 'Every order on a paper slip, then typed again at night. That second typing is what a system removes.')}
<p><strong>Five signs that you do.</strong></p>
<ul>
<li>The same order is typed more than once: on paper, in a spreadsheet, then in the accounts.</li>
<li>The stock on the screen does not match the stock on the shelf.</li>
<li>Closing the month takes days of matching one list against another.</li>
<li>One person holds the business in a spreadsheet that only they understand.</li>
<li>Nobody can say what one job or one product line really earned.</li>
</ul>
<p><strong>Three signs that you do not.</strong></p>
<ul>
<li>Your accounting software and one spreadsheet do the work, and the numbers agree.</li>
<li>You sell a service with simple bills and hold little or no stock.</li>
<li>You cannot name the person in your business who would look after the system.</li>
</ul>
<p>The first sign is the easiest to measure. Count the people who type numbers a second time, and the hours it takes them.</p>
${TOOL}
<p>This counts time only. It leaves out the cost of the mistakes that retyping causes, which is often the larger part.</p>`,
    },
    {
      id: 'dates', toc: 'The IRS dates', h2: 'Which US dates must the system serve?',
      html: `
<p>A small business system does not have to file your returns. Your accountant or payroll provider usually does that. But it must hold wages and taxes by quarter and by year, so that the figures are ready on time. The Internal Revenue Service gives these due dates for employers.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Form</th><th scope="col">What it reports</th><th scope="col" class="us">Due</th></tr></thead>
<tbody>
<tr><th scope="row">Form 941</th><td>Wages paid and employment taxes for the quarter</td><td class="us">April 30, July 31, October 31 and January 31</td></tr>
<tr><th scope="row">Form W-2, sent with Form W-3</th><td>Each employee's wages and the taxes withheld for the year</td><td class="us">January 31, to employees and to the Social Security Administration</td></tr>
<tr><th scope="row">Form 940</th><td>Wages subject to federal unemployment (FUTA) tax for the year</td><td class="us">January 31</td></tr>
</tbody>
</table>
</div>
<p>Three notes from the same IRS page. If you deposited all the tax on time, you have 10 more calendar days to file Form 941 and Form 940. If a due date falls on a Saturday, a Sunday or a legal holiday, you may file on the next business day. And a small employer whose employment tax for the year is 1,000 dollars or less may file Form 944 once a year instead, if the IRS approves.</p>
<p>States have their own dates for payroll and sales tax, so ask your accountant for the list for your state. Then ask the software one question: can it give me wages and taxes for any quarter in two clicks?</p>`,
    },
    {
      id: 'records', toc: 'What it must store', h2: 'What must a small business system store?',
      html: `
${fig(3, 'AI-made picture of the same woman sitting in a red leather booth of her empty diner in the evening, laughing at an open shoebox overflowing with blank paper receipts spilled across the table, a cup of coffee beside her and the desert dusk outside the window.', 'The shoebox of receipts. A system keeps each paper beside the entry it supports.')}
<p>The IRS names the kinds of records a business should keep: gross receipts, purchases, expenses, travel and gift expenses, assets and employment taxes. It also asks you to keep the supporting documents behind them, such as sales slips, paid bills, invoices, receipts, deposit slips and canceled checks, in an orderly fashion and in a safe place.</p>
<p>That is a good test for any ERP software for small business. For each entry, can you open the document behind it? A photograph of the receipt, attached to the expense on the day it happens, replaces the shoebox.</p>
<p>How long to keep them, and how sales tax differs from state to state, are covered in our guide to <a href="/blog/custom-erp-software-usa/">custom ERP software in the USA</a>.</p>`,
    },
    {
      id: 'start', toc: 'Where to start', h2: 'Where should a small business start?',
      html: `
<p>With one part, not with everything. A small business that changes every program in one month usually regrets it.</p>
<ol>
<li><strong>Follow one order.</strong> Write down its path from the first call to the money in the bank.</li>
<li><strong>Mark every retyping.</strong> Each place where a number is copied by hand is a place where it can go wrong.</li>
<li><strong>Pick the worst one.</strong> For most small businesses it is orders and stock.</li>
<li><strong>Keep what works.</strong> If your accountant is happy with the accounting software, keep it and connect the new part to it.</li>
<li><strong>Run both for one month.</strong> Old way and new way side by side, until the totals agree.</li>
</ol>
${fig(5, 'AI-made picture of the same woman at the chrome counter of her diner taking an order on a tablet, a small receipt printer and a card reader beside her, a smiling customer on a red stool and the desert outside the windows.', 'One order, typed once, on a tablet. No slips to copy at night.')}
<p>After that month you will know two things: whether the system fits the way you work, and which part to add next.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'ERP software for small business: how TechAuditPros works',
      html: `
<p>TechAuditPros is based in Kochi, Kerala, India, and has no office in the United States. We work with US businesses online, by video call, WhatsApp and email. The same team builds websites and business software.</p>
<p>We ask how your business runs, then send a written plan with a price, one part at a time. Before any call you can click through working systems on our <a href="/demo/">live demos</a>, such as the <a href="/demo/quotation-software/">quotation software</a>. Our page on <a href="/us/erp/">ERP software for US businesses</a> shows what we build, and you can ask for <a href="/erp-free-trial/">a two-week trial of the software</a> first. Your accounts stay in your name, and we are added as users.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what you sell and where the same number gets typed twice.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is ERP software for small business?', a: 'It is one system that keeps orders, stock, purchasing and accounts together with one set of numbers, sized for a business where a few people do many jobs. It replaces the retyping between paper, spreadsheets and accounting software.' },
    { q: 'Does a small business in the USA need ERP software?', a: 'Only when retyping and disagreeing numbers cost more than a system would. Signs are orders typed more than once, stock that does not match the shelf, a month-end that takes days, one person who holds the business in a spreadsheet, and no clear answer to what a job earned. If accounting software and one spreadsheet still work, you do not need it yet.' },
    { q: 'What counts as a small business in the United States?', a: 'The U.S. Small Business Administration sets size standards by industry, generally based on the number of employees or annual receipts. It says most manufacturing companies with 500 employees or fewer, and most non-manufacturing businesses with average annual receipts under 7.5 million dollars, qualify as small, with exceptions by industry.' },
    { q: 'Which IRS dates should small business ERP software support?', a: 'The IRS gives April 30, July 31, October 31 and January 31 for Form 941, and January 31 for Forms W-2 and for Form 940. The system should hold wages and taxes by quarter and by year so the figures are ready for those dates.' },
    { q: 'What records should the system keep?', a: 'The IRS names gross receipts, purchases, expenses, travel and gift expenses, assets and employment taxes, together with supporting documents such as sales slips, paid bills, invoices, receipts, deposit slips and canceled checks. A good system lets you open the document behind each entry.' },
    { q: 'Where should a small business start with ERP?', a: 'With one part. Follow one order from the first call to the money in the bank, mark every place a number is typed again, and fix the worst one first. Keep accounting software that works, connect the new part to it, and run old and new side by side for one month.' },
  ],

  related: [
    { tag: 'Service', url: '/us/erp/', title: 'ERP software for US businesses' },
    { tag: 'Guide', url: '/blog/custom-erp-software-usa/' },
    { tag: 'Guide', url: '/blog/erp-software-for-manufacturing-usa/' },
    { tag: 'Guide', url: '/blog/cloud-erp-software-usa/' },
    { tag: 'Live demo', url: '/demo/quotation-software/', title: 'Try the quotation software demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'U.S. Small Business Administration: Size standards', url: 'https://www.sba.gov/federal-contracting/contracting-guide/size-standards' },
    { label: 'Internal Revenue Service: Employment tax due dates', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/employment-tax-due-dates' },
    { label: 'Internal Revenue Service: What kind of records should I keep', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made. The size rule comes from the U.S. Small Business Administration and the dates and record types from the Internal Revenue Service. This is general information, not tax advice, so confirm the dates with your accountant. Checked on 28 December 2026.',
};
