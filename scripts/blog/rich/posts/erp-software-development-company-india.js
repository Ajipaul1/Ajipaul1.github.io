'use strict';
// Target: "erp software development company" in India (720 searches, difficulty 11). No India page of ours is on this
// keyword (site and Search Console checked 29 Dec 2026): /in/erp-software-kerala/ holds the Kerala searches and /erp-software/
// is the service page. The UK twin covers UK GDPR and a stone yard case; this one has its own shape: three kinds of company,
// a ten-check scorecard, Indian law on the code, the books and the data, how to pay, and red flags.
// Sources read on 29 Dec 2026. No competitor names, no prices. Four pictures, no film. Pictures show the buying steps:
// the meeting, the demo in the warehouse, the written plan, the signing.
const IMG = '/assets/images/blog/erp-software-development-company-india/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}edi-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const CHECKS = [
  'They asked how your business runs before they spoke about price.',
  'They showed a working system you could click, not only slides.',
  'You met the people who will write the code.',
  'The plan is written, in parts, and each part has a price.',
  'The contract gives the copyright in the code to you, in writing and signed.',
  'That paper states the period and the territory of the rights.',
  'You receive the source code and the database with every part delivered.',
  'Hosting and accounts are in your company\'s name.',
  'If the system keeps your books, its edit log cannot be switched off.',
  'They told you in writing which personal data they will handle, and where it is kept.',
];

const TOOL = `
<style>
.sc10{ margin:20px 0; padding:8px 18px 18px; border:1.5px solid #d5dbe3; border-radius:14px; background:#fff; }
.sc10 label{ display:flex; gap:12px; align-items:flex-start; min-height:48px; padding:10px 0; border-bottom:1px solid #e6eaf0; color:#0B2036; cursor:pointer; }
.sc10 input{ flex:0 0 auto; width:24px; height:24px; margin:2px 0 0; accent-color:#D9531E; }
.sc10 input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.sc10 p{ margin:14px 0 0; font-weight:600; color:#0B2036; }
</style>
<div class="sc10" id="sc10">
${CHECKS.map((c, i) => `<label for="sc10-${i + 1}"><input type="checkbox" id="sc10-${i + 1}" /><span>${i + 1}. ${c}</span></label>`).join('\n')}
<p id="sc10-r" aria-live="polite">0 of 10 ticked. Tick each point the company has met.</p>
</div>
<script>
(function () {
  var box = document.getElementById('sc10'), r = document.getElementById('sc10-r');
  box.addEventListener('change', function () {
    var n = box.querySelectorAll('input:checked').length, t;
    if (n === 0) t = 'Tick each point the company has met.';
    else if (n <= 5) t = 'Too many gaps. Keep looking, or get the missing points in writing first.';
    else if (n <= 8) t = 'A fair start. Get the missing points in writing before you pay.';
    else if (n === 9) t = 'Nearly there. Ask for the last point in writing.';
    else t = 'A careful company. You can sign with confidence.';
    r.textContent = n + ' of 10 ticked. ' + t;
  });
})();
</script>`;

module.exports = {
  url: '/blog/erp-software-development-company-india/',
  title: 'ERP Software Development Company in India: Demo Before Quote',
  description: 'How to choose an ERP software development company in India: ten checks and a score. We build a working demo before any quote.',
  h1: 'How to choose an ERP software development company in India: ten checks before you sign',
  lede: 'India has thousands of companies that will build ERP software for you, and from the outside they all sound the same. The difference shows only in what they do before you pay: the questions they ask, what they let you click, and what they are willing to put in writing. This guide is for business owners in India. It names no companies. It gives you three kinds of company to recognise, ten checks with a score, and what Indian law says about the code, the books and the data.',
  datePublished: '2026-12-29',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP software development company in India: a young business owner in a cream and gold Kerala saree leads a meeting with three software developers, pointing at a wall screen of coloured boxes joined by arrows, with palm trees and backwaters outside the window.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'How do I choose an ERP software development company in India?', 'Who owns the code the company writes for me?', 'What must the copyright assignment say?', 'How should I pay an ERP developer?'],
  llms: 'How to choose an ERP software development company in India. Three kinds of company: a product company that sets up its own package, a large service firm that staffs a project team, and a small builder that writes the system around your business. Ten checks before signing: questions before price, a working system to click, meeting the people who write the code, a written plan in priced parts, copyright assigned in writing and signed, period and territory stated, source code and database delivered with each part, hosting and accounts in your name, an edit log that cannot be switched off if the system keeps the books, and a written note of the personal data handled. Indian law: under the Copyright Act, 1957, section 17, the author is the first owner and the employer owns work made by an employee, so a software company first owns what its staff write; section 19 says no assignment is valid unless in writing and signed, it must state the rights, the duration and the territorial extent, a missing period is deemed five years and a missing territory is presumed to be India. From 1 April 2023 companies must keep books in accounting software with an audit trail and edit log that cannot be disabled. Under the Digital Personal Data Protection Act, 2023, section 8, the business stays responsible for personal data and may involve a Data Processor only under a valid contract; the Rules were notified on 14 November 2025 with an eighteen-month period for phased compliance. Pay by part delivered, never all in advance.',

  hubPic: { src: IMG + 'edi-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'edi-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman in a cream Kerala kasavu saree with a broad gold border, jhumka earrings and jasmine in her hair, laughing as she points at a wall screen showing coloured boxes joined by arrows, while three software developers with laptops listen at a glass table, with palm trees and backwaters outside.',
    caption: 'An AI-made picture. The first meeting should be about how your business runs. The boxes and arrows are your work, not their product.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Choose an ERP software development company in India by what it does before you pay. A good one asks how your business runs, lets you click a working system, sends a written plan in priced parts, and signs a paper that gives you the copyright in the code. That last point matters: under the Copyright Act, 1957, the software company is the first owner of what its staff write, and an assignment to you is valid only in writing and signed. Use the ten checks below and count the score.</p>`,

  sections: [
    {
      id: 'kinds', toc: 'Three kinds of company', h2: 'What kinds of ERP software development company will you meet in India?',
      html: `
<p>Three kinds. They use the same words on their websites, but they sell different things.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Kind of company</th><th scope="col">What you really buy</th><th scope="col" class="us">Good when</th><th scope="col">Watch for</th></tr></thead>
<tbody>
<tr><th scope="row">Product company</th><td>Its own package, set up for you</td><td class="us">Your work is close to the standard way of your trade</td><td>Paying to bend the package, and a fee for every user, every year</td></tr>
<tr><th scope="row">Large service firm</th><td>A project team for a number of months</td><td class="us">You are a large company with your own IT manager</td><td>The people who sold it are not the people who build it</td></tr>
<tr><th scope="row">Small builder</th><td>A system written around the way you work</td><td class="us">Your work is unusual, or you want to own the code</td><td>One person who knows everything, and nothing in writing</td></tr>
</tbody>
</table>
</div>
<p>None of the three is wrong. The mistake is to buy from one kind while expecting what another kind gives. Before you compare prices, decide which of the three you are speaking to.</p>`,
    },
    {
      id: 'checks', toc: 'Ten checks', h2: 'Which ten checks tell you an ERP developer can be trusted?',
      html: `
${fig(2, 'AI-made picture of the same woman in her own warehouse between tall shelves of boxed stock, laughing as she tries a system on a tablet, while a young software developer beside her points at the shelves and a warehouse worker behind them lifts a carton.', 'Check two: a working system in your own hands, in your own warehouse, before any quote.')}
<p>Tick each point the company has already met. Not what it promises to do later: what it has done so far.</p>
${TOOL}
<p>Checks 1 to 4 show how the company works. Checks 5 to 8 decide whether the system is yours. Checks 9 and 10 are the two places where Indian rules reach inside the software, and the next section explains them.</p>`,
    },
    {
      id: 'law', toc: 'What the law says', h2: 'What does Indian law say about the code, the books and the data?',
      html: `
<p>Most owners assume that paying for software makes it theirs. The Copyright Act, 1957 does not say that.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Question</th><th scope="col">What the official text says</th><th scope="col" class="us">What to do</th></tr></thead>
<tbody>
<tr><th scope="row">Who owns the code first?</th><td>The author is the first owner. Where a work is made by an employee under a contract of service, the employer is the first owner (Copyright Act, section 17)</td><td class="us">The developers work for the software company, so the company owns the code first. Ask for it in writing</td></tr>
<tr><th scope="row">How does it become yours?</th><td>No assignment of the copyright in any work is valid unless it is in writing, signed by the assignor or a duly authorised agent (section 19)</td><td class="us">A signed assignment. An email saying "it is yours" is not the same thing</td></tr>
<tr><th scope="row">What must the paper say?</th><td>It must identify the work and state the rights assigned, the duration and the territorial extent (section 19)</td><td class="us">Name the system, all the rights, the full term and "worldwide"</td></tr>
<tr><th scope="row">What if it is silent?</th><td>If the period is not stated, it is deemed to be five years. If the territory is not stated, it is presumed to extend within India (section 19)</td><td class="us">Never leave these two lines empty</td></tr>
<tr><th scope="row">What about your books?</th><td>From 1 April 2023 a company that keeps its books in accounting software must use software that records an audit trail of every transaction, with an edit log and the date of each change, and the audit trail cannot be disabled (Companies (Accounts) Rules, rule 3)</td><td class="us">If the new system keeps the accounts, ask to see the edit log, and ask who can switch it off. The answer must be nobody</td></tr>
<tr><th scope="row">What about personal data?</th><td>You, the business, stay responsible for the personal data even when another company processes it for you, and you may involve a Data Processor only under a valid contract (Digital Personal Data Protection Act, 2023, section 8). The Rules were notified on 14 November 2025, with an eighteen-month period for phased compliance</td><td class="us">Put the data in the contract: a written list of the personal data the developer will handle, and where it is kept</td></tr>
</tbody>
</table>
</div>
${fig(3, 'AI-made picture of the same woman seated at a desk in the software office beside a young woman developer, both looking at a printed plan she holds, laughing, with a second developer leaning in and two monitors turned away from the camera.', 'A written plan, in parts, each with its own price. If it is not on paper, it was not promised.')}
<p>This is general information, not legal advice. Before you sign, have a lawyer read the assignment clause. It is one page, and it decides who owns the system your business runs on.</p>`,
    },
    {
      id: 'pay', toc: 'How to pay', h2: 'How should you pay an ERP software development company?',
      html: `
<p>By the part, when the part works. Four rules keep both sides honest.</p>
<ol>
<li><strong>Never pay the whole price in advance.</strong> A small advance to start a part is normal. The full amount is not.</li>
<li><strong>Tie each payment to something you can test.</strong> "Purchase orders work, with our own items and suppliers" is a milestone. "Phase 2 complete" is not.</li>
<li><strong>Receive the code with each part.</strong> Source code and a copy of the database, every time, not at the end.</li>
<li><strong>Hold the last payment for one month.</strong> Run the old way and the new way side by side. Pay when the totals agree.</li>
</ol>
<p>A company that is sure of its work accepts these rules without a long discussion. That reaction is a check in itself.</p>`,
    },
    {
      id: 'red-flags', toc: 'Red flags', h2: 'Which red flags should make you walk away?',
      html: `
<ul>
<li><strong>A price before any questions.</strong> Nobody can price a system for a business they have not understood.</li>
<li><strong>Slides in place of a system.</strong> If they cannot show something that works, they may not have built one.</li>
<li><strong>"We keep the source code."</strong> Then you are renting, and the rent can change.</li>
<li><strong>One contract for everything.</strong> Large systems that are built and paid for in one piece are the ones that fail.</li>
<li><strong>"We do not need to write that down."</strong> You do.</li>
</ul>
${fig(4, 'AI-made picture of the same woman shaking hands across a table with the lead of the software team, a signed paper agreement and a pen on the table between them, while two developers behind them smile and clap.', 'The handshake comes after the paper, not in place of it.')}`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'ERP software development company in India: how TechAuditPros works',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. The same team builds websites and business software, and we work with businesses across India by video call, WhatsApp and email. In the table above we are the third kind: a small builder.</p>
<p>So hold us to the same ten checks. We ask how your business runs, then send a written plan with a price, one part at a time. You can click through working systems on our <a href="/demo/">live demos</a> today, such as the <a href="/demo/quotation-software/">quotation software</a>. You can also ask for <a href="/erp-free-trial/">a two-week trial of the software</a>: we build a working demo for your business, your team uses it for two weeks, and only then do we send the quote. Your accounts stay in your name, and we are added as users. See <a href="/erp-software/">ERP software</a> and our page for <a href="/in/erp-software-kerala/">ERP software in Kerala</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what your business does, and what the current software cannot do.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'How do I choose an ERP software development company in India?', a: 'Judge it by what it does before you pay. A good company asks how your business runs before it speaks about price, shows a working system you can click, sends a written plan in priced parts, assigns the copyright in the code to you in writing, and delivers the source code with every part. Count how many of the ten checks in this guide it has already met.' },
    { q: 'Who owns the code an ERP software development company writes for me?', a: 'Not you, unless a signed paper says so. Under section 17 of the Copyright Act, 1957, the author is the first owner, and the employer owns work made by an employee under a contract of service. The developers work for the software company, so the company is the first owner. Section 19 says an assignment is valid only if it is in writing and signed.' },
    { q: 'What must a copyright assignment for software say in India?', a: 'Section 19 of the Copyright Act, 1957 says the assignment must identify the work and state the rights assigned, the duration and the territorial extent. If the period is not stated it is deemed to be five years, and if the territory is not stated it is presumed to extend within India. So name the system, all the rights, the full term and the territory.' },
    { q: 'Must ERP software in India keep an audit trail?', a: 'If a company keeps its books of account in it, yes. From 1 April 2023 the Companies (Accounts) Rules require accounting software that records an audit trail of every transaction, with an edit log and the date of each change, and the audit trail cannot be disabled. Ask the developer to show you the edit log.' },
    { q: 'How should I pay an ERP developer?', a: 'By the part, when the part works. Do not pay the whole price in advance, tie each payment to something you can test with your own data, receive the source code and database with each part, and hold the last payment until the old way and the new way have run side by side for one month.' },
    { q: 'What are the red flags when hiring an ERP developer?', a: 'A price before any questions, slides in place of a working system, a company that keeps the source code, one large contract for everything, and a refusal to put promises in writing.' },
  ],

  related: [
    { tag: 'Service', url: '/erp-software/', title: 'ERP software built around your business' },
    { tag: 'Service', url: '/in/erp-software-kerala/', title: 'ERP software in Kerala' },
    { tag: 'Guide', url: '/blog/garment-manufacturing-erp-software-india/' },
    { tag: 'Guide', url: '/blog/erp-software-price-in-india-what-the-quote-contains.html', title: 'ERP software price in India: what the quote contains' },
    { tag: 'Live demo', url: '/demo/quotation-software/', title: 'Try the quotation software demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'Copyright Office, Government of India: Copyright Act, 1957, Chapter IV, Ownership of copyright (sections 17 and 19)', url: 'https://copyright.gov.in/Copyright_Act_1957/chapter_iv.html' },
    { label: 'The Chartered Accountant Journal, ICAI: Mandatory audit trail, a step towards greater transparency', url: 'https://cajournal.icai.org/article-details/mandatory-audit-trail-step-towards-greater-transparency' },
    { label: 'Ministry of Electronics and Information Technology: Digital Personal Data Protection Act, 2023 (section 8)', url: 'https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf' },
    { label: 'Press Information Bureau, Government of India: DPDP Rules, 2025 notified', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made. The ownership rules come from the Copyright Act, 1957 as published by the Copyright Office, the audit trail rule from the journal of the Institute of Chartered Accountants of India, the data protection rule from the Act as published by the Ministry of Electronics and Information Technology, and its dates from the Press Information Bureau. This is general information, not legal advice, so have a lawyer read your contract. Checked on 29 December 2026.',
};
