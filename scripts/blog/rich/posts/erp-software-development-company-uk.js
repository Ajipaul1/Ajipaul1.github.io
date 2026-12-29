'use strict';
// Target: "erp software development company" in the UK (about 110 a month, difficulty 23), from the owner's keyword research.
// UK ERP set. Angle: how a UK firm should choose and CONTRACT an ERP software development company for a custom build:
// the government's own build-or-buy test (Technology Code of Practice, point 11), who owns commissioned code (Intellectual
// Property Office guidance), the data protection contract and the gateway for data leaving the UK (Cabinet Office PPN 020),
// the hand-over list, payment by stages seen working (GOV.UK Service Manual on agile), and the VAT reverse charge when the
// developer is abroad (HMRC VAT Notice 741A). Tool: a four-question "custom build or packaged software" check.
// Not repeated here: the seven UK record rules and the rule finder (/blog/erp-system-uk/), spreadsheet or ERP and cost drivers
// (/blog/erp-software-for-small-business-uk/), factory records (/blog/erp-software-for-manufacturing-uk/), the licence check,
// the twelve-point offer checker and the percentage payment table (/blog/erp-software-companies-in-dubai/), website or web app
// (/blog/web-development-company-uk/).
// Every rule below was read at gov.uk on 23 Dec 2026 (pages saved in tap-blog-kit/uk16/src). legislation.gov.uk (HTTP 202,
// empty) and ico.org.uk (HTTP 403, bot check) refused automatic reading that day, so the page quotes no section of the
// Copyright, Designs and Patents Act 1988 and no ICO page: it rests on GOV.UK guidance only. No competitor or product names, no prices.
const IMG = '/assets/images/blog/erp-software-development-company-uk/';

const FIT = { a: ['Handles it as it is', 0], b: ['Needs a workaround', 1], c: ['Cannot do it', 2] };
const SIDE = { a: ['None', 0], b: ['A few side sheets', 1], c: ['The real work is in them', 2] };
const WHO = { a: 'Nobody has the time', b: 'One person, part time', c: 'One person with the last word' };
const WHEN = { a: 'Within a month', b: 'Within six months', c: 'No fixed date' };
const OUT = {
  buy: ['Buy packaged software.', 'A product already does your core work. Spend the money on setting it up well.',
    'how you get every record out, and in which format, on the day you leave.'],
  mix: ['Packaged software, plus one small custom part.', 'Most of your work is ordinary. Have only the unusual part made.',
    'who owns the custom part, and whether it keeps working when the product is upgraded.'],
  make: ['A custom build is worth pricing.', 'Your core process is unusual, and the workarounds already cost you time.',
    'the copyright in the code passes to your firm in a signed contract, on a named event.'],
  wait: ['Custom fits the work, but not yet.', 'The process calls for a custom build. The project is not ready to start.',
    'a first stage with its own price, and the right to stop after it.'],
};
const STEP = {
  buy1: 'Ask two suppliers to run one of your real orders in front of you.',
  buy2a: 'Keep the habit of one system. Say no to the first side spreadsheet.',
  buy2b: 'List each side spreadsheet, and ask which setting in the product replaces it.',
  buy3: 'Use the product the way it was made to be used. Change settings, not code.',
  mix1: 'Write the unusual part on one page: what goes in, and what must come out.',
  mix2: 'Ask the supplier whether a setting covers it. If not, have a small add-on made that connects through the product\'s official link.',
  mix3a: 'Try the product first on one small but hard problem.',
  mix3b: 'A month is short. Start with the product now and add the custom part afterwards.',
  make1: 'Write the core process on one page, with its real units, sizes and weights.',
  make2: 'Ask each developer for a first stage that ends in something you can click, with its own price.',
  make3a: 'Protect a few hours every week for your named person. A custom build needs answers every week.',
  make3b: 'Give your named person the last word on scope, in writing.',
  wait1a: 'Name one person who can give the project a few hours every week. No build goes well without one.',
  wait1b: 'Keep your named person on the project from the first day.',
  wait2a: 'A month is too short for a custom build. Keep today\'s tools, and repair the worst spreadsheet first.',
  wait2b: 'Use the waiting time to write the core process on one page.',
  wait3: 'Order the first stage alone: a written plan and a sketch you can click.',
};
const btn = (g, k, label) => `<button type="button" data-g="${g}" data-k="${k}" aria-pressed="false">${label}</button>`;
const TOOL = `
<style>
.cbk{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.cbk-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .cbk-q b{ display:block; margin-bottom:10px; }
.cbk-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .cbk-o{ grid-template-columns:repeat(3,1fr); } }
.cbk-o button{ min-height:48px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.cbk-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .cbk-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.cbk-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .cbk-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.cbk-r p{ margin:10px 0 0; } .cbk-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.cbk-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .cbk-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
.cbk-r p.pf{ padding-top:12px; border-top:1px solid #2b506e; } .cbk-r p.pf strong{ color:#fff; }
</style>
<div class="cbk" id="cbk">
  <div class="cbk-q"><b id="cbk-a">What does packaged software do with your core process?</b><div class="cbk-o" role="group" aria-labelledby="cbk-a">${Object.keys(FIT).map((k) => btn('f', k, FIT[k][0])).join('')}</div></div>
  <div class="cbk-q"><b id="cbk-b">How many spreadsheets sit beside your software today?</b><div class="cbk-o" role="group" aria-labelledby="cbk-b">${Object.keys(SIDE).map((k) => btn('s', k, SIDE[k][0])).join('')}</div></div>
  <div class="cbk-q"><b id="cbk-c">Who would run the project on your side?</b><div class="cbk-o" role="group" aria-labelledby="cbk-c">${Object.keys(WHO).map((k) => btn('w', k, WHO[k])).join('')}</div></div>
  <div class="cbk-q"><b id="cbk-d">How soon must it be in daily use?</b><div class="cbk-o" role="group" aria-labelledby="cbk-d">${Object.keys(WHEN).map((k) => btn('t', k, WHEN[k])).join('')}</div></div>
  <div class="cbk-r" id="cbk-r" aria-live="polite"><b class="t">Four answers, one verdict.</b><p>Choose one in each row.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('cbk'), out = document.getElementById('cbk-r'), a = {};
  var F = ${JSON.stringify(Object.fromEntries(Object.keys(FIT).map((k) => [k, FIT[k][1]])))}, S = ${JSON.stringify(Object.fromEntries(Object.keys(SIDE).map((k) => [k, SIDE[k][1]])))};
  var O = ${JSON.stringify(OUT)}, T = ${JSON.stringify(STEP)};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var left = 4 - Object.keys(a).length;
    if (left > 0) { out.innerHTML = '<b class="t">' + (left === 1 ? 'One more answer.' : 'Keep going.') + '</b><p>Choose one in each row.</p>'; return; }
    var n = F[a.f] + S[a.s], owner = a.w !== 'a', time = a.t !== 'a', k, j;
    if (a.f === 'a') { k = 'buy'; j = [T.buy1, S[a.s] === 0 ? T.buy2a : T.buy2b, T.buy3]; }
    else if (n < 3) { k = 'mix'; j = [T.mix1, T.mix2, time ? T.mix3a : T.mix3b]; }
    else if (owner && time) { k = 'make'; j = [T.make1, T.make2, a.w === 'b' ? T.make3a : T.make3b]; }
    else { k = 'wait'; j = [owner ? T.wait1b : T.wait1a, time ? T.wait2b : T.wait2a, T.wait3]; }
    out.innerHTML = '<b class="t">' + O[k][0] + '</b><p>' + O[k][1] + '</p><ol>' + j.map(function (x, i) { return '<li><span>Step ' + (i + 1) + '</span>' + x + '</li>'; }).join('') + '</ol><p class="pf"><strong>Settle first in writing:</strong> ' + O[k][2] + '</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/erp-software-development-company-uk/',
  title: 'ERP Software Development Company UK: Before You Sign',
  description: 'How a UK firm should choose an ERP software development company: code, data, hand-over. Try a working demo for 2 weeks before you pay.',
  h1: 'ERP software development company in the UK: what to settle before you sign',
  lede: 'An ERP software development company builds business software around the way your firm already works. That is worth paying for when ready-made software cannot do the job, and only if the contract leaves you holding the code, the data and the accounts. Here is the choice and the paperwork for a UK owner, each rule read at GOV.UK on 23 December 2026.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP software development company in the UK: a young woman runs along a dry-stone wall in the Cotswold hills at golden hour, past pallets of cut stone.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Who owns the code of custom software?', 'When does custom beat packaged ERP?', 'What must a hand-over include?', 'Who pays the VAT if the developer is abroad?'],
  llms: 'How a UK firm should choose and contract an ERP software development company for a custom build, each rule read at GOV.UK on 23 December 2026: the government\'s own build-or-buy test (Technology Code of Practice, point 11: build when the need is unique or rare, buy when a product meets most needs, and even small modifications to off-the-shelf software can remove most of its benefits); who owns commissioned code (Intellectual Property Office: the maker is the first legal owner unless agreed otherwise in writing, and a transfer needs a written, signed assignment); the data protection contract a processor needs under Article 28 of the UK GDPR and the legal gateway for personal data leaving the UK, such as the International Data Transfer Agreement (Cabinet Office PPN 020, April 2025); a hand-over list (source code, database, documents, accounts and keys in the client\'s name); payment by five stages seen working; and the VAT reverse charge when the developer is abroad (HMRC VAT Notice 741A). With a four-question custom-or-packaged check, a six-line contract table, five questions to ask and three sample screens for a made-up Cirencester stone yard',

  hubPic: { src: IMG + 'edu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'edu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman in a forest-green jacket running along a dry-stone wall in the Cotswold hills at golden hour, beside neat stacks of honey-coloured cut stone on wooden pallets, while a stonemason behind her looks up and smiles.',
    caption: 'An AI-made picture. Running the yard is the enjoyable part. The software behind it should fit the yard, and belong to it.' },

  answerHtml: `
<p><span class="tag">Short answer</span>An ERP software development company writes ERP software to order, around one firm's own way of working. Choose one when packaged software cannot handle your core process. Before you sign, settle five things in writing. The copyright in the code passes to you, because UK guidance says the maker owns commissioned work unless you agree otherwise in writing. A data protection contract covers any personal information. The source code, database and accounts are handed over in your name. Payments follow stages you have seen working. And if the developer is abroad, you know who accounts for the VAT.</p>`,

  sections: [
    {
      id: 'custom-or-packaged', toc: 'Custom or packaged', h2: 'When does a custom build beat packaged ERP software?',
      html: `
<p>An ERP software development company writes a system for you, where a reseller sets up a product made by somebody else. Most firms should buy: a packaged product starts sooner, and many other users have already found its faults. A custom build earns its price when the thing that makes your firm different is the thing the product cannot do.</p>
<p>The UK government sets a test for its own departments in point 11 of its Technology Code of Practice. It was written for public bodies, yet it suits a private firm well.</p>
<ul class="rwx-checks">
<li><strong>Build when the need is unique or rare</strong><span>Or when no product on sale can be scaled, adapted or connected to meet your core needs.</span></li>
<li><strong>Build when you must own it</strong><span>You need the freedom to change the software, and you have somebody able to manage the project.</span></li>
<li><strong>Buy when a product meets most of your needs</strong><span>Its settings cover the rest, with no heavy changes.</span></li>
<li><strong>Do not buy and then bend it</strong><span>The code warns that even small modifications to off-the-shelf software can remove most of the benefits of buying it.</span></li>
</ul>
<p>So write down what is truly unusual about your firm. A stone yard that sells one order by the square metre, by the tonne and cut to size is unusual. A wish for a different invoice layout is not. Still asking whether you need ERP at all? Begin with <a href="/blog/erp-software-for-small-business-uk/">when a small firm is ready for ERP software</a>.</p>`,
    },
    {
      id: 'check', toc: 'Your own answer', h2: 'Custom build or packaged software: which fits your firm?',
      html: `
<p>Four taps give a verdict, three next steps and the contract point to settle first.</p>
${TOOL}
<p>This is our own rule of thumb, not an official tool. Nothing you tap leaves your browser.</p>`,
    },
    {
      id: 'who-owns', toc: 'Who owns the code', h2: 'Who owns the code an ERP software development company writes for you?',
      html: `
<p>Often, not you. The Intellectual Property Office (IPO) says that when you commission a copyright work, the first legal owner is "the person or organisation that created the work and not you the commissioner", unless you agree otherwise in writing. Paying every invoice does not change that.</p>
<p>What if the contract is silent? The same guidance says a court may find an implied licence to use the work for the purpose you ordered it for. That may be only a limited, non-exclusive licence, not ownership. You feel the difference on the day another developer must change the code, or a buyer of your company asks for the paper.</p>
<p>Three more points matter for software:</p>
<ul>
<li><strong>A transfer is written and signed.</strong> Transferring copyright needs a written, signed contract, known as an assignment. Keep it: owners are told to keep detailed records of such agreements.</li>
<li><strong>The developer's own team must be covered.</strong> An employer usually owns what employees create in their job. A person working under a contract for services usually keeps the copyright, unless a contract says otherwise. Ask which kind writes your code.</li>
<li><strong>Shared writing can mean shared ownership.</strong> If one of your staff writes part of the system with the developer, both sides are likely to be joint first owners, and every owner must agree to a use.</li>
</ul>
<p>Most developers reuse ready-made parts for every client, and it is fair for them to keep those. Ask for a lasting licence to use and change them inside your system. A solicitor should draft the words: this is general information, not legal advice.</p>`,
    },
    {
      id: 'personal-data', toc: 'Personal data', h2: 'What data protection contract does an ERP developer need under UK GDPR?',
      html: `
<p>An ERP system holds names, addresses and staff details. Once a developer can open them, data protection law reaches the contract. You are the controller, who decides why the data is used. The developer is usually a processor, who handles it on your behalf.</p>
<p>A Cabinet Office note of April 2025, PPN 020, states the duty plainly: where a supplier is a processor, Article 28 of the UK GDPR requires a contract with specific data protection clauses. The note, written for government buyers, prints model clauses. In plain words, they make the supplier:</p>
<ul class="rwx-checks">
<li><strong>Do only what you have listed</strong><span>A schedule names the data, the people, the purpose and the duration.</span></li>
<li><strong>Protect the data, and let you check</strong><span>Security measures you may reject, staff bound to confidentiality, and your right to audit.</span></li>
<li><strong>Ask before bringing in anyone else</strong><span>Written consent for each sub-processor, and the supplier stays liable for them.</span></li>
<li><strong>Tell you at once</strong><span>When a person asks for their data, or data may have been lost.</span></li>
<li><strong>Delete or return it at the end</strong><span>On your written direction.</span></li>
</ul>
<p><strong>Is the developer outside the UK?</strong> We are, so we say this openly. The note says personal data may not be sent outside the UK unless a legal gateway is in place, most often an adequacy decision for the country or the UK International Data Transfer Agreement (IDTA). Ask any developer outside the UK which gateway covers their country, and have it named in the contract. The model schedule also asks where data may be stored or accessed from, so remote access belongs in the contract. Many projects reduce the risk by design: the developer builds and tests with made-up records, and the real ones stay in a hosting account you own. Your data protection adviser can confirm your case.</p>`,
    },
    {
      id: 'hand-over', toc: 'Hand-over and payment', h2: 'What must be handed over, and when should you pay?',
      html: `
<p>Ownership on paper is not enough. You need the things themselves, in places you control. Put this list in the contract, and see it tested before the last payment.</p>
<ul class="rwx-checks">
<li><strong>The source code</strong><span>In a code store your firm owns, with its full history.</span></li>
<li><strong>The database</strong><span>A complete copy, and a restore that somebody has actually run.</span></li>
<li><strong>The documents</strong><span>How to set the system up, how its parts connect and the rules it applies.</span></li>
<li><strong>The accounts</strong><span>Hosting, domain and paid services in your firm's name, with the developer added as a user.</span></li>
<li><strong>The keys</strong><span>Every administrator password, and a list of who has access.</span></li>
</ul>
<p>The government's technology code asks the same of its own contracts: be explicit about who owns the data and the software code.</p>
<p><strong>Pay for what you have seen working.</strong> The government's Service Manual requires the agile method for its digital services, and explains why: in a one-pass project you learn only at the end whether the thing works, and a team may spend 18 months building a service that no longer meets the need. An agile team starts small, tests a prototype, then builds the real service. Tie payments to the same steps:</p>
<ol class="rwx-steps">
<li><strong>Discovery.</strong> A written plan and a sketch you can click, for a small fixed sum. You may stop here.</li>
<li><strong>First working part.</strong> One real order goes through from start to finish.</li>
<li><strong>The full build.</strong> Each further part is paid for once your staff have used it.</li>
<li><strong>Going live.</strong> Your records are moved in, and you have checked them.</li>
<li><strong>Hand-over tested.</strong> The last payment waits until the list above is ticked.</li>
</ol>`,
    },
    {
      id: 'contract', toc: 'The contract on one page', h2: 'What must the contract with an ERP developer say?',
      html: `
<p>Six lines: what an official UK page says, and what to look for before you sign.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Point</th><th scope="col">What the official page says</th><th scope="col" class="us">Look for this in writing</th></tr></thead>
<tbody>
<tr><th scope="row">Copyright in the code</th><td>The maker is the first owner unless you agree otherwise in writing (IPO)</td><td class="us">A signed assignment to your firm, on a named event such as the final payment</td></tr>
<tr><th scope="row">Your business data</th><td>Government contracts must be explicit about who owns data (Technology Code)</td><td class="us">"All data is ours", with a full copy whenever you ask</td></tr>
<tr><th scope="row">Personal information</th><td>A processor needs a contract with specific data protection clauses (Cabinet Office)</td><td class="us">A schedule: which data, whose, why and for how long</td></tr>
<tr><th scope="row">Data outside the UK</th><td>A legal gateway is needed, such as an adequacy decision or the IDTA (Cabinet Office)</td><td class="us">The gateway named, and where data may be stored or accessed from</td></tr>
<tr><th scope="row">Leaving</th><td>Government contracts should allow a break at two years at most, where economic (Technology Code)</td><td class="us">A notice period, the hand-over list and a known cost for help</td></tr>
<tr><th scope="row">VAT, if the developer is abroad</th><td>The UK business customer accounts for the VAT, under the reverse charge (HMRC)</td><td class="us">An invoice with no UK VAT on it, after a word with your accountant</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>HMRC's notice says that for almost all business services from a supplier who belongs outside the UK, the UK customer enters the VAT on its own return. One of its examples is customised software from a business in the United States. If you can reclaim all your VAT, there is no net cost. If you are not registered, the value counts towards the registration threshold, so ask your accountant before the first invoice. See also <a href="/blog/erp-system-uk/">what an ERP system must handle in the UK</a>.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a custom ERP for a stone yard in Cirencester',
      html: `
<p>Demo Cotswold Stone Yard is a building-stone supplier in Cirencester, Gloucestershire, that we made up. It sells walling stone by the square metre, rubble by the tonne and sills cut to the millimetre, and one order can hold all three. Packaged software wanted one unit for each product, so the conversions lived in a spreadsheet and the cutting list on paper. Every screen says SAMPLE, and the numbers are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}edu-desk.webp" alt="Sample order screen for a made-up Cirencester stone yard on Tuesday 9 March 2027: six orders in square metres, tonnes and cut pieces, each with its weight, beside the cutting list for the saw, and a line saying the code, database and hosting are in the yard's own name." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}edu-tab.webp" alt="Sample stock-by-pallet screen on a tablet: seven pallets, each with its number, stone, quantity in square metres, tonnes or pieces, bay and the order it is held for, and one warning that 12 square metres of paving will be cut on Thursday 11 March." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}edu-phone.webp" alt="Sample delivery sign-off on a phone for order 1184 on Wednesday 10 March 2027: 24 square metres of walling stone on six pallets, three ticks, a signature on the glass and a note that the stock has been updated." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed: orders and the cutting list on the desktop, stock by pallet on the tablet, and a signed delivery on the phone.</figcaption>
</figure>
<p>Read the bottom line of the desktop screen: the code, the database and the hosting are in the yard's own name. That line is the difference between having software made and renting somebody else's.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}edu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/erp-software-development-company-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four things to settle with an ERP developer in 15 seconds: copyright in writing, a data contract, code and keys in your name, payment by stages. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask an ERP software development company, near or far?',
      html: `
<p>Distance matters less than people fear, as long as the proof is better. A UK company can be looked up on the Companies House register. For one abroad, ask for its registration certificate and check that country's official register. The name on the certificate, the contract and the bank account should match. Then meet, on video, the people who will write your code.</p>
<ol class="rwx-checks">
<li><strong>"Who will own the copyright in the code, and when does it pass to us?"</strong><span>Look for a signed assignment.</span></li>
<li><strong>"Is everybody who writes our code your employee?"</strong><span>If not, ask how their rights reach you.</span></li>
<li><strong>"Where will our real data sit, and who can open it from where?"</strong><span>The answer belongs in the data schedule.</span></li>
<li><strong>"In whose name are the hosting and the code store?"</strong><span>Yours, from the first day.</span></li>
<li><strong>"What will we see working before each payment?"</strong><span>A date alone is not a stage.</span></li>
</ol>
<p><strong>A word on AI answers.</strong> An AI assistant can turn this guide into a checklist for your solicitor . It can also describe another country's law without saying so. Ask which country it means and for the official page, then open that page yourself. Keep real customer records out of the chat window.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'ERP software development with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no UK office, and we say so first. We work with UK firms online, by video call, WhatsApp and email. Kochi is five and a half hours ahead of London in winter and four and a half in summer.</p>
<p>We build ERP software to order, and the same team builds websites. Put every question in this guide to us as well. Your accounts stay in your name and we are added as users. Our <a href="/uk/erp/">ERP page for UK businesses</a> gives our own answers on the source code, on hosting and on VAT.</p>
<p>Open the <a href="/demo/">live demos</a> and press the buttons, read about our <a href="/erp-software/">ERP software</a>, or begin with <a href="/erp-free-trial/">a two-week trial of the software</a>. If a packaged product would serve you better, we will say so.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us the one thing packaged software cannot do.', text: 'Describe it in a few lines. We reply by email or WhatsApp with a plain view: a custom build, a packaged product, or a product with one small part added.' },

  faq: [
    { q: 'What does an ERP software development company do?', a: 'It designs and writes ERP software for one firm, around that firm\'s own process, and usually supports it afterwards. A reseller is different: it sets up a packaged product made by somebody else. Choose a developer when packaged software cannot handle your core work.' },
    { q: 'Is custom ERP software better than packaged software?', a: 'Only when your need is unusual. The UK government\'s Technology Code of Practice tells departments to build when a need is unique or rare, and to buy when a product meets most needs. It warns that even small modifications to off-the-shelf software can remove most of its benefits.' },
    { q: 'Who owns the source code of custom software in the UK?', a: 'Usually the developer, unless you agree otherwise in writing. The Intellectual Property Office says the first legal owner of a commissioned copyright work is whoever created it, not whoever commissioned it. Transferring copyright needs a written, signed contract, known as an assignment.' },
    { q: 'Does an ERP developer need a data protection contract?', a: 'Yes, if it handles personal information on your behalf. A Cabinet Office note of April 2025 says that where a supplier is a processor, Article 28 of the UK GDPR requires a contract with specific data protection clauses.' },
    { q: 'Can a developer outside the UK build our ERP system?', a: 'Yes. Two things change. Personal data may not be sent outside the UK without a legal gateway, such as an adequacy decision or the UK International Data Transfer Agreement. And a UK business that buys services from a supplier abroad usually accounts for the VAT itself, under the reverse charge.' },
    { q: 'How should we pay an ERP software development company?', a: 'In stages, each after something you have seen working: a plan and sketch, a first working part, the full build, going live, and a tested hand-over. In a one-pass project, the government\'s Service Manual says, you find out only at the end whether the thing works.' },
    { q: 'Is Demo Cotswold Stone Yard a real business?', a: 'No. We invented the yard, its orders and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four things to settle with an ERP developer, in 15 seconds',
    description: 'A 15-second film for UK firms hiring an ERP software development company, with four points on screen: get the copyright in the code in writing, sign a data protection contract, hold the code, database and hosting in your own name, and pay by stages you have seen working.',
    src: '/assets/videos/blog/erp-software-development-company-uk.mp4',
    poster: IMG + 'edu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/erp-system-uk/' },
    { tag: 'Guide', url: '/blog/erp-software-for-small-business-uk/' },
    { tag: 'Guide', url: '/blog/erp-software-for-manufacturing-uk/' },
    { tag: 'Service', url: '/uk/erp/', title: 'ERP for UK businesses' },
    { tag: 'Live demo', url: '/demo/', title: 'Business software you can open and try' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'Intellectual Property Office: Ownership of copyright works', url: 'https://www.gov.uk/guidance/ownership-of-copyright-works' },
    { label: 'Intellectual Property Office: License, sell or market your copyright material', url: 'https://www.gov.uk/guidance/license-sell-or-market-your-copyright-material' },
    { label: 'Government Digital Service: Define your purchasing strategy, point 11 of the Technology Code of Practice (updated 3 September 2026)', url: 'https://www.gov.uk/guidance/define-your-purchasing-strategy' },
    { label: 'Cabinet Office: PPN 020, Guidance on data protection legislation (24 April 2025)', url: 'https://www.gov.uk/government/publications/ppn-020-guidance-on-data-protection-legislation/ppn-020-guidance-on-data-protection-legislation-html' },
    { label: 'GOV.UK Service Manual: Agile and government services, an introduction', url: 'https://www.gov.uk/service-manual/agile-delivery/agile-government-services-introduction' },
    { label: 'HM Revenue and Customs: Place of supply of services, VAT Notice 741A (section 5, the reverse charge)', url: 'https://www.gov.uk/guidance/vat-place-of-supply-of-services-notice-741a' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software development company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Cotswold Stone Yard is invented, and so are the numbers on its screens. This is general information, not legal advice or tax advice for your case. Checked on 23 December 2026.',
};
