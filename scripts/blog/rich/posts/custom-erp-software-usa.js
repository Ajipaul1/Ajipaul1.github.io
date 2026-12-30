'use strict';
// Target: "custom erp software" in the United States (590 searches, difficulty 21), as a guide that feeds /us/erp/
// (our service page, already titled "Custom ERP Software Development for US Businesses") instead of competing with it.
// Angle no competitor page covers: who owns the code under US copyright law, what to get in writing, and what a US
// business needs from the system (sales tax state by state, the IRS record periods). Own shape: contract table, a
// yes/no "build or buy" check, a US needs table. Not repeated here: the cloud questions of /blog/cloud-erp-software-usa/.
// Sources read on 28 Dec 2026. No competitor names, no prices. Four pictures, no film (owner's rule of 28 Dec 2026).
const IMG = '/assets/images/blog/custom-erp-software-usa/';
// Pictures redone 30 Dec 2026 on the owner's word (rule 8): candid and ordinary, nobody looks at the camera, a business that can afford custom software: a trailer manufacturer in Elkhart, Indiana, with a plant, an office and staff. Reference photos of Elkhart trailer plants looked at first.

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}ceu-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const CLAUSES = [
  ['The copyright', 'A written transfer of the copyright in the code written for you, signed by the developer.', 'Without it, the developer stays the owner of what they wrote.'],
  ['The source code', 'The full source code in a code store that is in your name, from the first week, not at the end.', 'A program you cannot read or change is rented, whatever the invoice says.'],
  ['Parts from other people', 'A list of every outside library used, with its licence.', 'Nobody can transfer code they do not own. You need to know the terms of each part.'],
  ['The developer\'s own building blocks', 'A permanent right to use and change any ready-made parts the developer brings to the job.', 'Developers reuse their own tools. They keep them, and you keep the right to run your system.'],
  ['The accounts', 'Hosting, database and domain in your name, with the developer added as a user.', 'If the accounts are theirs, the system stops when the relationship does.'],
  ['Your data', 'Your data is yours, and you can export all of it in a plain format at any time.', 'You must be able to leave with your records.'],
  ['The handover', 'Written notes on how the system is built, the admin passwords in your hands, and one handover session.', 'The next developer, or your own staff, must be able to carry on.'],
];
const clauseRows = CLAUSES.map(([a, b, c], i) => `<tr><th scope="row">${i + 1}. ${a}</th><td>${b}</td><td class="us">${c}</td></tr>`).join('\n');

const QS = [
  ['fit', 'The way you work gives you an edge, and a packaged product would force you to change it.'],
  ['fit', 'You run the business on spreadsheets and two or more programs that do not talk to each other.'],
  ['fit', 'You have looked at packaged products, and each one misses something you need every day.'],
  ['fit', 'A price per user, per month, would cost you more every year as you add staff.'],
  ['ready', 'One named person in your business will decide what the system should do.'],
  ['ready', 'Your team can give a few hours every week to testing.'],
];
const qRows = QS.map(([k, t], i) => `<div class="bob-q" data-k="${k}"><p id="bob-q${i}">${i + 1}. ${t}</p><div role="group" aria-labelledby="bob-q${i}"><button type="button" data-a="y" aria-pressed="false">Yes</button><button type="button" data-a="n" aria-pressed="false">No</button></div></div>`).join('\n');

const TOOL = `
<style>
.bob{ margin:20px 0; padding:18px; border:1.5px solid #d5dbe3; border-radius:14px; background:#fff; }
.bob-q{ display:flex; gap:14px; align-items:center; justify-content:space-between; padding:10px 0; border-bottom:1px solid #e6eaf0; }
.bob-q p{ margin:0; flex:1; color:#0B2036; } .bob-q div{ display:flex; gap:8px; }
.bob-q button{ min-width:64px; min-height:48px; padding:8px 14px; font:inherit; font-weight:600; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.bob-q button[aria-pressed=true]{ background:#12355B; border-color:#12355B; color:#fff; } .bob-q button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.bob-r{ margin:14px 0 0; font-weight:600; color:#0B2036; }
@media (max-width:640px){ .bob-q{ flex-direction:column; align-items:flex-start; } }
</style>
<div class="bob" id="bob">
${qRows}
<p class="bob-r" id="bob-r" aria-live="polite">Answer the six lines. 0 of 6 answered.</p>
</div>
<script>
(function () {
  var box = document.getElementById('bob'), out = document.getElementById('bob-r');
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-a]'); if (!b) return;
    b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    var done = 0, fit = 0, ready = 0;
    box.querySelectorAll('.bob-q').forEach(function (q) {
      var p = q.querySelector('button[aria-pressed=true]'); if (!p) return; done++;
      if (p.dataset.a === 'y') { if (q.dataset.k === 'fit') fit++; else ready++; }
    });
    if (done < 6) { out.textContent = done + ' of 6 answered.'; return; }
    var t = fit >= 3 ? 'Custom software is worth a plan and a price. ' + fit + ' of the 4 fit lines are true for you.'
      : fit === 2 ? 'Mixed. Look at a packaged product first, and ask for a custom price only for the part that does not fit.'
      : 'A packaged product will likely serve you better. Start there.';
    if (ready < 2) t += ' Before any system, settle who decides and who tests. Without them, both routes fail.';
    out.textContent = t;
  });
})();
</script>`;

module.exports = {
  url: '/blog/custom-erp-software-usa/',
  title: 'Custom ERP Software in the USA: Who Owns the Code?',
  description: 'Custom ERP software in the USA: who owns the code, and seven points to get in writing. We build a working demo first, then quote.',
  h1: 'Custom ERP software in the USA: who owns the code, and what to get in writing',
  lede: 'Custom ERP software is business software written for one company: your orders, stock, purchasing and accounts in one system, built around the way you already work. Most guides stop at "build or buy". This one starts with a question that decides what your money buys: when an outside company writes the code, who owns it? United States copyright law gives an answer that surprises many owners.',
  datePublished: '2026-12-28',
  region: 'United States',
  hreflang: 'en-us',
  locale: 'en_US',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Custom ERP software in the USA: the owner and the operations manager of a trailer manufacturer in Elkhart, Indiana, check a weld on a half-built trailer frame on the plant floor.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Who owns custom ERP software in the USA?', 'Is custom software a work made for hire?', 'What should the contract say?', 'When is custom ERP the right choice?'],
  llms: 'Custom ERP software in the United States: who owns the code. The U.S. Copyright Office explains that a work is made for hire in two situations: an employee creates it as part of regular duties, or it is specially ordered, falls within one of nine listed categories, and a written agreement signed by all parties says so. The nine categories do not name computer programs, and section 204(a) of the Copyright Act says a transfer of copyright ownership is not valid unless it is in writing and signed by the owner. So a US business that pays an outside company for custom ERP software should get a signed written transfer of the copyright. The guide lists seven points to get in writing (copyright, source code, outside libraries, the developer\'s own building blocks, accounts, data, handover), a six-line build-or-buy check, and what a US system must handle: sales tax thresholds that differ by state and the IRS record periods of 3, 4, 6 and 7 years.',

  hubPic: { src: IMG + 'ceu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'ceu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of the owner of a trailer manufacturer in Elkhart, Indiana, in a grey work shirt and safety glasses, pointing to a weld on a half-built steel trailer frame beside his operations manager, who holds a clipboard, more frames in a row behind them.',
    caption: 'An AI-made picture. Their plant, their stock, their way of working. Software built for one business should belong to that business too.' },

  answerHtml: `
<p><span class="tag">Short answer</span>In the United States, paying an outside company to write custom ERP software does not by itself make you the owner of the code. The U.S. Copyright Office explains that a commissioned work is "made for hire" only if it falls within nine listed categories, and computer programs are not named among them. So ask for a written transfer of the copyright, signed by the developer, before work starts, together with the source code and the accounts in your name.</p>`,

  sections: [
    {
      id: 'who-owns', toc: 'Who owns the code', h2: 'Who owns custom ERP software in the United States?',
      html: `
<p>Copyright belongs first to the author. The U.S. Copyright Office describes two situations in which the business that pays is treated as the author instead. The law calls these works made for hire.</p>
<ul>
<li><strong>Your own employee writes it.</strong> A work created by an employee as part of the employee's regular duties belongs to the employer.</li>
<li><strong>You order it from outside, and four tests are all met.</strong> The work must fall within one of nine categories listed in the law, there must be a written agreement, the agreement must say the work is made for hire, and all parties must sign it.</li>
</ul>
<p>The nine categories are: a contribution to a collective work, part of a motion picture or other audiovisual work, a translation, a supplementary work, a compilation, an instructional text, a test, answer material for a test, and an atlas. Computer programs are not named in that list. The Copyright Office adds that a work which fails any of the tests is not a work made for hire.</p>
${fig(3, 'AI-made picture of the owner of the trailer plant unlocking the side door of the plant in the early morning, a ring of keys in his hand.', 'The keys in his own hand. With software, the keys are the copyright, the source code and the accounts.')}
<p>So what moves the ownership to you? A transfer. Section 204(a) of the Copyright Act says a transfer of copyright ownership is not valid unless it is</p>
<blockquote><p>in writing and signed by the owner of the rights conveyed</p></blockquote>
<p>In plain words: "we paid for it" is not enough. Ask for a signed, written transfer of the copyright in the code written for you. This page is general information, not legal advice, so have a US attorney read the contract before you sign.</p>
<p>One more point from the Copyright Office. Copyright protects the program as it is written. It does not protect the functional side of a program, such as its logic or system design. Owning the copyright means you own your code. It does not stop anybody from building another system that does similar work.</p>`,
    },
    {
      id: 'in-writing', toc: 'Seven points in writing', h2: 'What should a custom ERP contract say?',
      html: `
${fig(5, 'AI-made picture of the owner signing a printed agreement at the table in the plant office, his operations manager beside him and an open laptop on the table.', 'The agreement comes before the code. Seven points, signed, on the table.')}
<p>Seven points. Ask every developer for them, in writing, before any work begins. A good developer will not be surprised by any of them.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Point</th><th scope="col">What to ask for</th><th scope="col" class="us">Why it matters</th></tr></thead>
<tbody>
${clauseRows}
</tbody>
</table>
</div>
<p>Points 2 and 5 can be checked on the first day. Ask to be invited to the code store and to the hosting account, and look for your own name as the owner.</p>`,
    },
    {
      id: 'build-or-buy', toc: 'Build or buy', h2: 'When is custom ERP software the right choice?',
      html: `
${fig(2, 'AI-made picture of a welder in a mask and gloves welding the steel frame of a trailer on the plant floor, a printed drawing clipped to a stand beside him.', 'A trailer built to one customer\'s drawing. Custom software is the same idea: made to fit one business.')}
<p>Not always. A packaged product is usually quicker to start, and it is the right choice when your work is like everybody else's. Custom software earns its cost when your way of working is the reason customers choose you, and no product fits it.</p>
<p>Answer these six lines honestly. Four are about fit. Two are about whether your business is ready for any new system.</p>
${TOOL}
<p>Whichever route you take, the two last lines matter most. A system fails when nobody decides and nobody tests, and that is true of a packaged product as much as a custom one.</p>`,
    },
    {
      id: 'us-needs', toc: 'What a US system needs', h2: 'What must custom ERP software handle for a US business?',
      html: `
<p>Two things are particular to the United States, and both should be on the first page of the plan.</p>
<p><strong>Sales tax, state by state.</strong> The Streamlined Sales Tax Governing Board, the body behind a sales tax agreement that twenty-four states have adopted, explains that many states have laws that require a seller with no physical presence in the state to collect sales tax once its sales pass a threshold. The thresholds are not the same everywhere. Many states count sales or the number of transactions, and some count both. A custom system should total your sales for each state, warn you before you reach a threshold, and work out tax from the delivery address.</p>
<p><strong>Records, for years.</strong> The Internal Revenue Service sets out how long records should be kept, and the system must be able to open an old invoice for that long.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Situation named by the IRS</th><th scope="col">Keep records for</th></tr></thead>
<tbody>
<tr><th scope="row">The general case</th><td>3 years</td></tr>
<tr><th scope="row">Employment tax records</th><td>At least 4 years after the tax becomes due or is paid, whichever is later</td></tr>
<tr><th scope="row">Income not reported that is more than 25% of the gross income on the return</th><td>6 years</td></tr>
<tr><th scope="row">A claim for a loss from worthless securities or a bad debt deduction</th><td>7 years</td></tr>
</tbody>
</table>
</div>
<p>The IRS also reminds owners that an insurer or a lender may ask for records for longer. So ask the developer one plain question: can this system open an invoice from seven years ago, and can I export it?</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Custom ERP software for US businesses: how TechAuditPros works',
      html: `
<p>TechAuditPros is based in Kochi, Kerala, India. We have no office in the United States, and we say so plainly. We work with US businesses online, by video call, WhatsApp and email. The same team builds websites and business software.</p>
<p>We start with questions about how you work, then send a written plan with a price. You can see working systems before you talk to us: the <a href="/demo/">live demos</a> include a <a href="/demo/tyre-erp/">tire distributor ERP</a> you can click through. Our page on <a href="/us/erp/">custom ERP software development for US businesses</a> sets out what we build, and you can ask for <a href="/erp-free-trial/">a two-week trial of the software</a> before you decide. Your accounts stay in your name, and we are added as users.</p>
<p>Put the seven points above to us, as you would to anybody. If you are still choosing between hosted and installed systems, read our guide to <a href="/blog/cloud-erp-software-usa/">cloud ERP software in the USA</a>.</p>
${fig(4, 'AI-made picture of the owner standing in the yard of the plant beside a row of finished trailers, reading a message on his phone.', 'Between two jobs on the floor, a message from our team in Kochi. Most of the work together happens like this.')}
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what your business does and where the work gets stuck.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is custom ERP software?', a: 'It is business software written for one company. It holds orders, stock, purchasing, production and accounts in one system and follows the way that company already works, instead of asking the company to change to fit a packaged product.' },
    { q: 'Who owns custom ERP software in the United States?', a: 'Copyright belongs first to the author. If your own employee writes the code as part of regular duties, your business owns it. If an outside company writes it, you should get a written transfer of the copyright signed by that company, because section 204(a) of the Copyright Act says a transfer is not valid unless it is in writing and signed by the owner.' },
    { q: 'Is custom software a work made for hire?', a: 'Often not. The U.S. Copyright Office explains that a commissioned work is made for hire only if it falls within one of nine listed categories and a signed written agreement says so. Computer programs are not named in that list, which is why a written transfer of copyright is the safer route.' },
    { q: 'What should a custom ERP contract include?', a: 'Seven points: a signed transfer of the copyright, the full source code in a code store in your name, a list of outside libraries and their licences, a permanent right to use the developer\'s own building blocks, hosting and database accounts in your name, the right to export your data, and a written handover.' },
    { q: 'How long must a US business keep its records?', a: 'The Internal Revenue Service gives 3 years as the general case, at least 4 years for employment tax records, 6 years where unreported income is more than 25% of the gross income on the return, and 7 years for a claim for a loss from worthless securities or a bad debt deduction.' },
    { q: 'Does ERP software in the USA need to handle sales tax for each state?', a: 'Yes, if you sell into more than one state. Many states require a seller with no physical presence there to collect sales tax once its sales pass a threshold, and the thresholds differ from state to state. The system should total sales by state and work out tax from the delivery address.' },
  ],

  related: [
    { tag: 'Service', url: '/us/erp/', title: 'Custom ERP software development for US businesses' },
    { tag: 'Guide', url: '/blog/cloud-erp-software-usa/' },
    { tag: 'Guide', url: '/blog/erp-software-for-small-business-usa/' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try the tire distributor ERP demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
    { tag: 'Guide', url: '/blog/how-to-choose-erp-software.html' },
  ],

  sources: [
    { label: 'U.S. Copyright Office: Circular 30, Works Made for Hire', url: 'https://www.copyright.gov/circs/circ30.pdf' },
    { label: 'U.S. Copyright Office: Copyright Law of the United States, Chapter 2 (sections 201 and 204)', url: 'https://www.copyright.gov/title17/92chap2.html' },
    { label: 'U.S. Copyright Office: Circular 61, Copyright Registration of Computer Programs', url: 'https://www.copyright.gov/circs/circ61.pdf' },
    { label: 'Internal Revenue Service: How long should I keep records?', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records' },
    { label: 'Streamlined Sales Tax Governing Board: Remote Seller State Guidance', url: 'https://www.streamlinedsalestax.org/for-businesses/remote-seller-faqs/remote-seller-state-guidance' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made, and the Elkhart trailer manufacturer is an example, not a client. The copyright points come from the U.S. Copyright Office and the record periods from the Internal Revenue Service. This is general information, not legal or tax advice. Checked on 28 December 2026.',
};
