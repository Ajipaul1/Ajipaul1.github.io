'use strict';
// Target: "cloud based erp software" in India (3.6K searches, difficulty 38). Own-site check 29 Dec 2026: /blog/what-is-cloud-erp.html
// is a general explainer (cloud vs on-premise vs hybrid, costs) with no India rules, and no page of ours shows for this search in India.
// This page takes the Indian buyer's side only: where the books may be kept, what the GST rules ask of electronic records,
// how long to keep them (date calculator), power and internet cuts, breach reporting, and leaving. Sources read on 29 Dec 2026.
// No competitor names, no prices. Four pictures, no film; each shows a cloud ERP moment with other people.
const IMG = '/assets/images/blog/cloud-based-erp-software-india/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}cbi-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const TOOL = `
<style>
.kpu{ margin:20px 0; padding:18px; border:1.5px solid #d5dbe3; border-radius:14px; background:#fff; }
.kpu label{ display:block; font-weight:600; color:#0B2036; margin:0 0 6px; }
.kpu select{ width:100%; max-width:320px; min-height:48px; padding:8px 12px; font:inherit; color:#0B2036; background:#fff; border:1.5px solid #8a97a8; border-radius:10px; }
.kpu select:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.kpu p{ margin:14px 0 0; color:#0B2036; }
.kpu p strong{ color:#0B2036; }
</style>
<div class="kpu" id="kpu">
<label for="kpu-y">Financial year of the records</label>
<select id="kpu-y"></select>
<p id="kpu-r" aria-live="polite"></p>
</div>
<script>
(function () {
  var sel = document.getElementById('kpu-y'), r = document.getElementById('kpu-r');
  for (var s = 2026; s >= 2017; s--) {
    var o = document.createElement('option');
    o.value = s; o.textContent = s + '-' + String(s + 1).slice(2);
    if (s === 2025) o.selected = true;
    sel.appendChild(o);
  }
  function show() {
    var s = parseInt(sel.value, 10), fy = s + '-' + String(s + 1).slice(2);
    var gst = new Date(s + 7, 11, 31, 23, 59, 59), now = new Date();
    var left = (gst.getFullYear() - now.getFullYear()) * 12 + (gst.getMonth() - now.getMonth());
    var when = gst < now ? 'That date has passed, unless a case is still open.' : (left > 0 ? 'That is about ' + Math.floor(left / 12) + ' years and ' + (left % 12) + ' months from today.' : 'That is this month.');
    r.innerHTML = '<strong>GST records for ' + fy + ':</strong> keep until 31 December ' + (s + 7) + ', if the annual return date was not extended. ' + when +
      '<br /><strong>Company books for ' + fy + ':</strong> keep until at least 31 March ' + (s + 9) + '.' +
      '<br />Ask the provider, in writing, what happens to these records if you stop paying before then.';
  }
  sel.addEventListener('change', show); show();
})();
</script>`;

module.exports = {
  url: '/blog/cloud-based-erp-software-india/',
  title: 'Cloud Based ERP Software in India: Try a Demo for 2 Weeks',
  description: 'Cloud based ERP software in India: where your books may be kept, the GST record rules and a date check. Try a working demo first.',
  h1: 'Cloud based ERP software in India: where your books live, and the rules they must follow',
  lede: 'Cloud based ERP software keeps your stock, bills and accounts on a server outside your building, and you reach them through the internet. That is the simple part. The part most sellers skip is what Indian rules say about records kept that way: where the back-up must sit, what the tax officer can ask for, and for how many years. This guide gives those rules from the official text, a date calculator, and the questions to put in writing before you move.',
  datePublished: '2026-12-29',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Cloud based ERP software in India: a young shop owner in a royal blue and silver saree keeps billing on a tablet during an evening power cut, handing a parcel to a customer while her assistant holds up a phone.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Can an Indian company keep its books in the cloud?', 'How long must GST records be kept?', 'What happens to cloud ERP in a power cut?', 'What should I ask a cloud ERP provider?'],
  llms: 'Cloud based ERP software in India, from the buyer\'s side. Three ways it is sold: shared software by subscription, your own system in your own cloud account, and a server the seller rents for you. Companies (Accounts) Rules, 2014, rule 3: books kept in electronic mode must remain accessible in India at all times; the back-up, including of books kept outside India, must be kept on servers physically located in India on a daily basis; each year the company tells the Registrar the service provider\'s name, internet protocol address and location, and the cloud address. Companies Act, section 128(5): books preserved in good order for not less than eight years. CGST Rules: rule 56(8) a log of every entry edited or deleted where records are electronic; rule 57 proper electronic back-up so that information can be restored within a reasonable period, records produced on demand in hard copy or electronically readable format, and file details and passwords given on demand. CGST Act section 36: keep records until seventy-two months from the due date of the annual return, which section 44 sets at 31 December after the financial year. CERT-In directions of 28 April 2022: service providers report listed cyber incidents within 6 hours and keep logs for a rolling 180 days within Indian jurisdiction. A calculator gives the keep-until dates for any financial year.',

  hubPic: { src: IMG + 'cbi-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'cbi-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman in a royal blue Banarasi silk saree with a silver border, laughing as she keeps billing on a tablet at her shop counter during an evening power cut, handing a parcel to a customer while a shop assistant beside her holds up a mobile phone, with rain outside the open shutter.',
    caption: 'An AI-made picture. The lights are out and the billing goes on, because the records are not kept in the building.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Cloud based ERP software runs on a server outside your building and you use it through the internet. An Indian company may keep its books this way, with conditions: the books must stay accessible in India at all times, and a back-up must be kept on servers physically located in India on a daily basis. GST adds its own: a log of every entry edited or deleted, a back-up that can be restored, and records kept until seventy-two months after the due date of the annual return. Ask any provider how it meets each one.</p>`,

  sections: [
    {
      id: 'what', toc: 'Three ways it is sold', h2: 'What does cloud based ERP software really mean?',
      html: `
<p>It means the system runs on someone else's computers. Who that someone is, and whose name is on the account, changes everything that follows.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">How it is sold</th><th scope="col">Where the records sit</th><th scope="col" class="us">You pay</th><th scope="col">If you stop paying</th></tr></thead>
<tbody>
<tr><th scope="row">Shared software, by subscription</th><td>On the seller's servers, beside other customers</td><td class="us">Per user, every month or year</td><td>Access ends. Ask how long your records stay, and in what form you get them</td></tr>
<tr><th scope="row">Your own system, in your own cloud account</th><td>On a server rented in your company's name</td><td class="us">For the build once, then the server rent</td><td>The system is yours. The server rent is small and in your control</td></tr>
<tr><th scope="row">A server the seller rents for you</th><td>On a server in the seller's name</td><td class="us">A yearly hosting fee to the seller</td><td>The seller holds the keys. Get the hand-over terms in writing</td></tr>
</tbody>
</table>
</div>
<p>All three are "cloud based". Only one of them leaves the account in your own name from the first day. Ask which one you are being offered before you ask the price.</p>`,
    },
    {
      id: 'allowed', toc: 'Books in the cloud', h2: 'Can an Indian company keep its books of account in the cloud?',
      html: `
<p>Yes. Keeping books in electronic mode is allowed, and rule 3 of the Companies (Accounts) Rules, 2014 sets the conditions. Four of them reach straight into a cloud ERP.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What the rule says</th><th scope="col" class="us">What to ask the provider</th></tr></thead>
<tbody>
<tr><td>Books kept in electronic mode shall remain accessible in India, at all times, so as to be usable for later reference</td><td class="us">Can we open every record, from every year, on any day, from India?</td></tr>
<tr><td>The back-up of the books, including books kept at a place outside India, shall be kept in servers physically located in India on a daily basis</td><td class="us">In which city is the daily back-up kept? Show it in the contract</td></tr>
<tr><td>Accounting software must record an audit trail of every transaction, with an edit log, and the audit trail cannot be disabled</td><td class="us">Show us the edit log. Who can switch it off?</td></tr>
<tr><td>Each year, when it files its financial statement, the company tells the Registrar the service provider's name, internet protocol address and location, and the cloud address the provider gives</td><td class="us">Give us these details in writing for the yearly filing</td></tr>
</tbody>
</table>
</div>
${fig(2, 'AI-made picture of the same woman walking down the aisle of a data centre in India between tall racks of servers with small blue lights, laughing as a young data centre engineer in a company shirt explains and points at a rack.', 'The cloud is a real building with real machines. For a company\'s books, the daily back-up must be in one that stands in India.')}
<p>A provider that cannot tell you the city of its back-up server has not thought about Indian companies. That one answer sorts most of the market.</p>`,
    },
    {
      id: 'gst', toc: 'GST record rules', h2: 'What do the GST rules ask of records kept electronically?',
      html: `
<p>The CGST Rules have a chapter on accounts and records. Four lines of it apply to any business that keeps its GST records in software, whatever its size.</p>
<ul>
<li><strong>A log of changes.</strong> Where registers and documents are kept electronically, a log of every entry edited or deleted shall be maintained (rule 56(8)).</li>
<li><strong>A back-up that can be restored.</strong> A proper electronic back-up must be kept so that, if records are destroyed by accident or natural causes, the information can be restored within a reasonable period of time (rule 57(1)).</li>
<li><strong>Records on demand.</strong> You must produce the records on demand, authenticated by you, in hard copy or in any electronically readable format (rule 57(2)).</li>
<li><strong>Files and passwords on demand.</strong> Where accounts are stored electronically, you must give the details of the files, their passwords and an explanation of any codes used, on demand (rule 57(3)).</li>
</ul>
${fig(3, 'AI-made picture of the same woman at an office desk with her chartered accountant, an older man in glasses and a white shirt, both smiling at a laptop turned away from the camera while a young assistant brings a file of papers.', 'Your accountant should see the system before you sign. If the records cannot be exported, the answer is no.')}
<p>Read the third line again. "Any electronically readable format" means the system must be able to hand your records out as files, not only show them on a screen. Test the export on the first day, not on the day an officer asks.</p>`,
    },
    {
      id: 'keep-until', toc: 'Keep-until calculator', h2: 'How long must a cloud ERP keep your records?',
      html: `
<p>Longer than most subscriptions last. Two clocks run at once.</p>
<ul>
<li><strong>GST:</strong> keep accounts and records until seventy-two months from the due date of the annual return for that year (CGST Act, section 36). The annual return is due on or before 31 December following the end of the financial year (section 44), unless the date is extended.</li>
<li><strong>Company law:</strong> a company preserves its books of account, with the vouchers, in good order for not less than eight years (Companies Act, 2013, section 128(5)).</li>
</ul>
<p>Choose a financial year to see both dates.</p>
${TOOL}
<p>If an appeal, a revision or an investigation is open, the GST period runs longer: one year after the final disposal, or the normal period, whichever is later. The point for a buyer is simple. Your records must outlive your subscription, so settle today how you get them out.</p>`,
    },
    {
      id: 'outage', toc: 'Power and internet cuts', h2: 'What happens to a cloud ERP when the power or the internet drops?',
      html: `
<p>The records are safe, because they are not in your building. The question is whether you can keep working. Four things decide it.</p>
<ol>
<li><strong>A second connection.</strong> Mobile data on a phone is enough for billing. Check that the system works well on a phone before you need it.</li>
<li><strong>Offline billing.</strong> Some systems let the counter keep billing with no connection and send the bills up when it returns. Ask, and ask to see it done.</li>
<li><strong>Power for the counter.</strong> A tablet runs for hours on its own battery. A desktop needs a UPS.</li>
<li><strong>The provider's own uptime.</strong> Ask for the last twelve months of downtime, in hours, in writing.</li>
</ol>
${fig(4, 'AI-made picture of the same woman in the back seat of a taxi in monsoon traffic in Mumbai, smiling at her phone, while a young colleague beside her holds a tablet turned away from the camera and points at it, with rain on the window.', 'Mobile data is the second line. A system that works on a phone works in a traffic jam, and in a power cut.')}`,
    },
    {
      id: 'security', toc: 'Breaches and logs', h2: 'Who must report a breach, and what logs must a provider keep?',
      html: `
<p>India's computer emergency team, CERT-In, issued directions on 28 April 2022 that cover service providers, data centres and companies. Two of them matter when you choose a cloud provider.</p>
<ul>
<li><strong>Six hours.</strong> Listed cyber incidents must be reported to CERT-In within 6 hours of noticing them, or of being told about them.</li>
<li><strong>180 days of logs, in India.</strong> Logs of all systems must be enabled and kept securely for a rolling period of 180 days, within Indian jurisdiction.</li>
</ul>
<p>Ask the provider two things: how quickly it will tell <em>you</em> about an incident, and where its logs are kept. Under the Digital Personal Data Protection Act, 2023 the business stays responsible for personal data even when another company processes it, which is one of the ten checks in our guide to <a href="/blog/erp-software-development-company-india/">choosing an ERP software development company in India</a>.</p>`,
    },
    {
      id: 'leave', toc: 'Eight questions', h2: 'Which eight questions should a cloud ERP provider answer in writing?',
      html: `
<ol>
<li>In whose name is the cloud account: ours or yours?</li>
<li>In which city is the main server, and in which city is the daily back-up?</li>
<li>Can we export every record, at any time, as files we can open without your software?</li>
<li>If we stop paying, for how long do you keep our records, and how do we receive them?</li>
<li>Who can edit or delete an entry, and where do we see the log?</li>
<li>How many hours was the service down in the last twelve months?</li>
<li>How soon will you tell us about a security incident?</li>
<li>What does the price become in year two and year three?</li>
</ol>
<p>A good provider answers all eight in one reply. Keep that reply with the contract.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Cloud based ERP software in India: how TechAuditPros builds it',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. The same team builds websites and business software, and we work with businesses across India by video call, WhatsApp and email. We build the second kind in the table above: your own system, in your own account. Your accounts stay in your name, and we are added as users.</p>
<p>You can click through working systems on our <a href="/demo/">live demos</a> in any browser, on a laptop or a phone, such as the <a href="/demo/tyre-erp/">tyre distributor ERP</a>. You can also ask for <a href="/erp-free-trial/">a two-week trial of the software</a>: we build a working demo for your business, your team uses it for two weeks, and only then do we send the quote. See <a href="/erp-software/">ERP software</a> and <a href="/blog/what-is-cloud-erp.html">what cloud ERP is, compared with a server in your office</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what your business does, and where your records are kept today.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is cloud based ERP software?', a: 'It is ERP software that runs on a server outside your building and is used through the internet, on a laptop, tablet or phone. It is sold in three ways: shared software by subscription, your own system in your own cloud account, or a server the seller rents for you. Ask which one you are being offered, because it decides who holds your records.' },
    { q: 'Can an Indian company keep its books of account in the cloud?', a: 'Yes, under rule 3 of the Companies (Accounts) Rules, 2014. The books must remain accessible in India at all times, the back-up must be kept on servers physically located in India on a daily basis, and each year the company tells the Registrar the service provider\'s name, internet protocol address and location.' },
    { q: 'How long must GST records be kept in India?', a: 'Until seventy-two months from the due date of the annual return for that year, under section 36 of the CGST Act. The annual return is due by 31 December after the financial year, so records for 2025-26 are kept until 31 December 2032 if the date was not extended. If a case is open, the period runs longer.' },
    { q: 'What do the GST rules say about electronic records?', a: 'Where records are kept electronically, a log of every entry edited or deleted must be maintained. A proper electronic back-up must allow the information to be restored within a reasonable period. Records must be produced on demand in hard copy or an electronically readable format, with file details and passwords.' },
    { q: 'Does cloud ERP work in a power cut?', a: 'Your records are safe because they are not in your building. To keep working you need a device with battery, such as a tablet or phone, and a second connection such as mobile data. Some systems also allow offline billing that is sent up when the connection returns. Ask to see it before you buy.' },
    { q: 'What should I ask a cloud ERP provider in India?', a: 'Ask in whose name the cloud account is, in which city the server and the daily back-up are, whether you can export every record as files, how long records are kept if you stop paying, who can edit or delete entries, the downtime in the last twelve months, and the price in years two and three.' },
  ],

  related: [
    { tag: 'Service', url: '/erp-software/', title: 'ERP software built around your business' },
    { tag: 'Guide', url: '/blog/erp-software-development-company-india/' },
    { tag: 'Guide', url: '/blog/garment-manufacturing-erp-software-india/' },
    { tag: 'Guide', url: '/blog/what-is-cloud-erp.html', title: 'What is cloud ERP? Cloud, on-premise and hybrid' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try the tyre distributor ERP demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'CBIC Tax Information Portal: CGST Act, 2017, section 36, period of retention of accounts', url: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section36_v1.00.html' },
    { label: 'CBIC Tax Information Portal: CGST Act, 2017, section 44, annual return', url: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section44_v1.00.html' },
    { label: 'CBIC Tax Information Portal: CGST Rules, 2017, rule 56, maintenance of accounts', url: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter7/rule56_v1.00.html' },
    { label: 'CBIC Tax Information Portal: CGST Rules, 2017, rule 57, generation and maintenance of electronic records', url: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter7/rule57_v1.00.html' },
    { label: 'Institute of Chartered Accountants of India, Board of Studies: Accounts of Companies (section 128 and rule 3 of the Companies (Accounts) Rules, 2014)', url: 'https://resource.cdn.icai.org/87778bos-aps2160-ch9.pdf' },
    { label: 'CERT-In, Government of India: Directions under section 70B of the Information Technology Act, 28 April 2022', url: 'https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made. The GST rules come from the CBIC Tax Information Portal, the company rules from the study material of the Institute of Chartered Accountants of India, and the incident rules from the CERT-In directions. This is general information, not legal or tax advice, so check your own case with your accountant. Checked on 29 December 2026.',
};
