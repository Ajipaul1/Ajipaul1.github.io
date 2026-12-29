'use strict';
// Target: "erp software for small business" in the UK (320 a month, difficulty 15), numbers of 8 Dec 2026 from the owner's keyword research.
// UK ERP set. Angle: when a small UK firm is ready for ERP software and when a spreadsheet is still enough, the three parts to
// start with, what drives the cost (in words, no price figures), and the UK rules any small firm's software must meet.
// Not repeated here: the five warning signs and the per-user sums of the older page /blog/erp-for-small-business-uk.html (linked once),
// the benefits page and the implementation page (each linked once). Sister pages written today cover "erp system UK" (rules for any
// size of business) and "erp software for manufacturing UK" (factories); this page keeps its rules short and small-firm specific.
// Every rule below was read at gov.uk on 23 Dec 2026 (copies in tap-blog-kit/uk14/src). ico.org.uk refused curl, so the data
// protection lines come from gov.uk. No competitor or product names, no prices.
const IMG = '/assets/images/blog/erp-software-for-small-business-uk/';

const TYPED = { a: ['Once', 0], b: ['Twice', 1], c: ['Three times or more', 2] };
const HANDS = { a: ['One or two', 0], b: ['Three to five', 1], c: ['Six or more', 2] };
const SLIP = { n: ['None worth naming', 0, 'o'], i: ['A late or wrong invoice', 2, 'm'], o: ['A missed order', 2, 'o'], s: ['Stock we did not have', 2, 's'] };
const PART = {
  o: ['orders', 'Begin with orders: one place where a quote turns into an order and then into an invoice.', 'For one month, let one named person enter every order, and nobody else.'],
  s: ['stock', 'Begin with stock: every order takes its goods off the shelf count straight away.', 'For one month, count your ten best sellers each Friday and correct the sheet.'],
  m: ['money in and out', 'Begin with money in and out: each invoice made from its order, and one list of who owes you.', 'For one month, send each invoice on the day the goods leave.'],
};
const TOOL = `
<style>
.sx{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.sx-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .sx-q b{ display:block; margin-bottom:10px; }
.sx-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .sx-o{ grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); } }
.sx-o button{ min-height:48px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.sx-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .sx-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.sx-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .sx-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.sx-r p{ margin:10px 0 0; } .sx-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.sx-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .sx-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
</style>
<div class="sx" id="sx">
  <div class="sx-q"><b id="sx-a">How many times is one sale typed?</b><div class="sx-o" role="group" aria-labelledby="sx-a">${Object.keys(TYPED).map((k) => `<button type="button" data-g="t" data-k="${k}" aria-pressed="false">${TYPED[k][0]}</button>`).join('')}</div></div>
  <div class="sx-q"><b id="sx-b">How many people change the same sheet?</b><div class="sx-o" role="group" aria-labelledby="sx-b">${Object.keys(HANDS).map((k) => `<button type="button" data-g="h" data-k="${k}" aria-pressed="false">${HANDS[k][0]}</button>`).join('')}</div></div>
  <div class="sx-q"><b id="sx-c">Which mistake cost you most this year?</b><div class="sx-o" role="group" aria-labelledby="sx-c">${Object.keys(SLIP).map((k) => `<button type="button" data-g="s" data-k="${k}" aria-pressed="false">${SLIP[k][0]}</button>`).join('')}</div></div>
  <div class="sx-r" id="sx-r" aria-live="polite"><b class="t">Three answers, one verdict.</b><p>Choose one in each row.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('sx'), out = document.getElementById('sx-r'), a = {};
  var T = ${JSON.stringify(Object.fromEntries(Object.keys(TYPED).map((k) => [k, TYPED[k][1]])))}, H = ${JSON.stringify(Object.fromEntries(Object.keys(HANDS).map((k) => [k, HANDS[k][1]])))}, S = ${JSON.stringify(Object.fromEntries(Object.keys(SLIP).map((k) => [k, [SLIP[k][1], SLIP[k][2]]])))}, P = ${JSON.stringify(PART)};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    if (!a.t || !a.h || !a.s) { out.innerHTML = '<b class="t">Keep going.</b><p>Choose one in every row.</p>'; return; }
    var n = T[a.t] + H[a.h] + S[a.s][0], p = P[S[a.s][1]], t, d, j;
    if (n < 2) { t = 'A spreadsheet is still enough.'; d = 'Keep your money for now. Three small jobs make the sheet safer.'; j = ['Keep one master sheet, and name the people who may change it.', 'Join the sheets with formulas, so that no figure is copied by hand.', 'Answer these three questions again in six months, or sooner if you take on staff.']; }
    else if (n < 4) { t = 'Tidy first, then decide.'; d = 'You are close to the line. Test the weak spot before you spend anything.'; j = ['Write down every place where one sale is typed today.', p[2], 'If the same trouble returns, you have your answer. Then start with ' + p[0] + '.']; }
    else { t = 'You are ready for ERP software.'; d = 'The retyping now costs you more than the change would.'; j = [p[1], 'Clean your lists before anything moves: customers, items and prices.', 'Ask each supplier to show one of your real orders, from quote to paid invoice.']; }
    out.innerHTML = '<b class="t">' + t + '</b><p>' + d + '</p><ol>' + j.map(function (x, i) { return '<li><span>Step ' + (i + 1) + '</span>' + x + '</li>'; }).join('') + '</ol>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/erp-software-for-small-business-uk/',
  title: 'ERP Software for Small Business UK: When to Start',
  description: 'ERP software for small business in the UK: when a spreadsheet is enough, where to start. Try a working demo for 2 weeks before you pay.',
  h1: 'ERP software for small business in the UK: spreadsheet or ERP?',
  lede: 'Most small firms run on a spreadsheet, and plenty of them should carry on for another year. ERP software earns its place on the day one sale has to be typed three times. This guide helps you spot that day, names the three parts to begin with, explains what moves the cost, and lists the UK rules your software has to meet.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP software for small business in the UK: the owner of a small enamelware firm runs along the sands at Whitby at golden hour with a crate of mugs for a customer.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'When is a small firm ready for ERP?', 'Which parts should we start with?', 'When does Making Tax Digital reach me?', 'How long must we keep records?'],
  llms: 'When a small UK firm is ready for ERP software and when a spreadsheet is still enough (a six-line table and a three-question check with three next steps), the three parts to start with (orders, stock, money in and out), what drives the cost described in words, the UK rules a small firm\'s software must meet as read at GOV.UK on 23 December 2026 (VAT registration above 90,000 pounds of taxable turnover in 12 months, Making Tax Digital for VAT with digital links and no copy and paste, Making Tax Digital for Income Tax from 6 April 2026, 2027 and 2028 at 50,000, 30,000 and 20,000 pounds of qualifying income, records kept for 6 years or 5 years after the 31 January deadline, and data protection for customer records), questions to ask a supplier, and three sample screens for a made-up Whitby enamelware firm',

  hubPic: { src: IMG + 'ebu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'ebu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in a teal apron running along the sands at Whitby at golden hour with a wooden crate of raspberry-pink and teal enamel mugs, a colleague jogging behind her.',
    caption: 'An AI-made picture. The dash to a customer is the enjoyable part. The record behind it should only be typed once.' },

  answerHtml: `
<p><span class="tag">Short answer</span>ERP software for small business joins orders, stock and money in one system, so that each sale is typed once. A small UK firm is ready for it when the same sale is typed three times, several people change one sheet, or mistakes begin to reach customers. Until then a tidy spreadsheet is enough, and HMRC still accepts spreadsheets that pass their figures on by digital link. Start with three parts: orders, stock, and money in and out. The cost depends mostly on how many people log in, how many parts you need and how clean your records are.</p>`,

  sections: [
    {
      id: 'ready', toc: 'Spreadsheet or ERP', h2: 'When is a small business ready for ERP software?',
      html: `
<p>ERP stands for enterprise resource planning. For a small firm it means one shared record of what was ordered, what sits on the shelf and who owes what. A spreadsheet can hold all three too, as long as few hands touch it. The table shows where the line usually falls.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">In your firm today</th><th scope="col">A spreadsheet is still enough</th><th scope="col" class="us">Time for ERP software</th></tr></thead>
<tbody>
<tr><th scope="row">Typing one sale</th><td>Once, or twice at most</td><td class="us">Three times: the order sheet, the stock sheet and the invoice</td></tr>
<tr><th scope="row">People who change the sheet</th><td>One or two, who sit near each other</td><td class="us">Several, and nobody is sure which copy is the newest</td></tr>
<tr><th scope="row">Stock</th><td>A few lines that you can count by eye</td><td class="us">Customers are promised goods that were sold yesterday</td></tr>
<tr><th scope="row">Getting paid</th><td>You know from memory who owes you</td><td class="us">Invoices leave late, and chasing begins when the bank balance drops</td></tr>
<tr><th scope="row">Holidays</th><td>A colleague can open the sheet and carry on</td><td class="us">Work waits for the one person who understands the formulas</td></tr>
<tr><th scope="row">VAT figures</th><td>They move by formula or by file, with no retyping</td><td class="us">They are copied and pasted between sheets, which the VAT rules do not allow</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>One line in the right-hand column is a nuisance. Three are a pattern that eats hours every week. Notice who is missing from the table: the tax office. HMRC does not ask a small firm to buy ERP software, and its rules still allow spreadsheets. The reason to change is the work itself. Our earlier guide to <a href="/blog/erp-for-small-business-uk.html">ERP for small business in the UK</a> describes five warning signs.</p>`,
    },
    {
      id: 'check', toc: 'Three-question check', h2: 'Spreadsheet or ERP? Answer three questions',
      html: `
<p>Three taps give you a plain verdict and three next steps. Answer for the firm as it is this month, not as you hope it will be next year.</p>
${TOOL}
<p>This check is our own rule of thumb, not an official test. Nothing you tap leaves your browser.</p>`,
    },
    {
      id: 'three-parts', toc: 'Three parts to start with', h2: 'Which three parts should a small firm start with?',
      html: `
<p>ERP software comes in parts, often called modules. A small firm does not need them all on day one. Begin with the three that carry one sale from the first phone call to the money in the bank.</p>
<ol class="rwx-steps">
<li><strong>Orders</strong>A quote becomes an order, and the order becomes an invoice, without anybody typing the customer's name again. Everyone sees what is promised, and for which day.</li>
<li><strong>Stock</strong>Each order takes its goods off the shelf count at once, so the next customer hears the truth. If you sell time and not goods, this part holds your jobs and the hours booked to them.</li>
<li><strong>Money in and out</strong>Invoices, payments, and what you owe your suppliers. The figures travel to your accounting software through a link, and your accountant keeps the tool they already know.</li>
</ol>
<p>Why these three? Together they end the retyping, and the retyping is where mistakes are born. Purchasing, production, staff hours and reports can wait until your team trusts the first three.</p>
<p>One part in daily use teaches you more than six parts on a plan. Our guide to <a href="/blog/erp-implementation-uk-guide.html">ERP implementation in the UK</a> sets out the stages that follow, and the guide to the <a href="/blog/benefits-of-erp-uk.html">benefits of ERP</a> shows which gains arrive first.</p>`,
    },
    {
      id: 'uk-rules', toc: 'UK rules', h2: 'Which UK rules must your software meet?',
      html: `
<p>None of these rules demands ERP software. They apply to whatever you use, a spreadsheet included. Each one was read on GOV.UK on 23 December 2026.</p>
<ul class="rwx-checks">
<li><strong>The VAT threshold: 90,000 pounds</strong><span>You must register for VAT when your taxable turnover for the last 12 months goes over 90,000 pounds, or when you expect it to do so within the next 30 days. Your software should show that 12-month total on any day you ask.</span></li>
<li><strong>Making Tax Digital for VAT</strong><span>Every VAT-registered business should now be signed up. Some VAT records must be kept digitally unless HMRC has exempted you, and where two programs share the figures they need a digital link. Typing the figures across again does not count, and nor does copy and paste. Spreadsheet cells joined by a formula do count, and so does an imported file.</span></li>
<li><strong>Making Tax Digital for Income Tax</strong><span>For sole traders and landlords who file Self Assessment. It began on 6 April 2026 where qualifying income (turnover from self-employment and property, before expenses) was above 50,000 pounds in the 2024 to 2025 tax year. It starts on 6 April 2027 above 30,000 pounds (2025 to 2026) and on 6 April 2028 above 20,000 pounds (2026 to 2027). You need compatible software, digital records and an update to HMRC every three months. A spreadsheet may stay if bridging software connects it.</span></li>
<li><strong>Keeping records</strong><span>VAT records: 6 years or more. A limited company: 6 years, counted from the close of the financial year the records belong to, with the year-end stock figure among them. The self-employed: 5 years or more beyond the 31 January deadline for the tax year concerned. Ask how you will open an old invoice after a change of software.</span></li>
<li><strong>Customer records and UK GDPR</strong><span>Names, addresses and delivery details are personal information. You must keep it secure, accurate and up to date, tell people how you will use it, and tell the Information Commission (ICO) how your business uses it. A customer may ask to see what you hold, and you have one month at most to reply. One record per customer makes that easy.</span></li>
</ul>
<p>Partnerships will join Making Tax Digital for Income Tax later, on a date HMRC has not yet announced. Exemptions exist, and your accountant can confirm which lines apply to you.</p>`,
    },
    {
      id: 'cost', toc: 'What drives the cost', h2: 'What drives the cost of ERP software for a small business?',
      html: `
<p>There are no price figures here, because a number without your details would mislead you. These seven things push a quote up or down. Ask every supplier to price each one.</p>
<ul class="rwx-checks">
<li><strong>People who log in</strong><span>Many products charge for each user, every month. Ask what a person who only reads reports will cost.</span></li>
<li><strong>The number of parts</strong><span>Three parts cost less than eight, both to buy and to learn.</span></li>
<li><strong>How unusual your work is</strong><span>If you sell the way most firms sell, a ready-made product fits with little change. A special way of pricing or delivering calls for changes, or for software built around you.</span></li>
<li><strong>The state of your lists</strong><span>Duplicate customers, old prices and a stock count nobody believes must be put right before the move. Doing it yourself shortens the bill.</span></li>
<li><strong>Connections</strong><span>Each link to another tool, such as your accounting software, online shop or courier, is a piece of work with its own cost.</span></li>
<li><strong>Training and your own hours</strong><span>Your team will spend days on testing and learning. No quote shows those days, yet you pay for them.</span></li>
<li><strong>How you pay</strong><span>Rent a product and each new login adds to the bill. Have software built and the larger sum comes first, with smaller ones every month after. Compare the two over three years.</span></li>
</ul>
<p>The cheapest route is nearly always the same: fewer parts, cleaner lists, and one named person who owns the project.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: one order, typed once, at a small Whitby firm',
      html: `
<p>Demo Kittiwake Enamel is a firm in Whitby that we made up. Nine people sell enamel mugs, plates and jugs to cafés, gift shops and online buyers. Hannah, the owner, kept three sheets: orders, stock and invoices. Every sale went into each of them, and one spring morning a café was promised plates that had left the shelf the day before. Every screen is marked SAMPLE, and none of the figures is real.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}ebu-desk.webp" alt="Sample screen for a made-up Whitby enamelware firm on Tuesday 9 March 2027: six open orders, five stock lines with one of them four plates short, and the money owed, under a note that each sale is now typed once and not three times." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}ebu-tab.webp" alt="Sample UK rules check on a tablet: seven lines, with ticks for VAT registration, digital VAT records, the digital link, six years of records and a customer's request, and one warning about old customer records." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}ebu-phone.webp" alt="Sample order on a phone: 24 teal mugs in stock, 12 raspberry plates with 8 on the shelf and 4 to follow on Monday 15 March, an invoice with VAT made from the order, and the words typed once." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Our own sample screens: three starting parts side by side, the UK rules from this guide as a checklist, and one order with its stock answer and its invoice.</figcaption>
</figure>
<p>Look at the phone. The café asked for twelve plates and eight are on the shelf, so the order itself says when the other four will follow. That small moment is what ERP software is for.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}ebu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/erp-software-for-small-business-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four ERP facts for small UK firms in 15 seconds: count the retyping, start with three parts, link your VAT figures digitally, and know your Making Tax Digital date. AI made the scenes; the four lines are our own.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'Which questions should you put to an ERP supplier?',
      html: `
<p>Take these questions to every supplier, us included. A good one answers in plain words and shows you a screen.</p>
<ol class="rwx-checks">
<li><strong>"Can you show one of our real orders, from quote to paid invoice?"</strong><span>Your own customer and your own item reveal the fit in ten minutes.</span></li>
<li><strong>"Which three parts would you begin with for us, and why?"</strong><span>Be wary of a plan that opens with everything.</span></li>
<li><strong>"How do the VAT figures reach our accounting software?"</strong><span>The answer should be a digital link, never retyping.</span></li>
<li><strong>"Does it handle Making Tax Digital for Income Tax?"</strong><span>For sole traders and landlords: ask how the three-monthly updates are sent.</span></li>
<li><strong>"How do we get every record out, and in which format?"</strong><span>You must keep records for years, so they have to outlive the contract.</span></li>
<li><strong>"Who can see customer details, and can we find or delete one person's record?"</strong><span>Data protection rules expect both.</span></li>
<li><strong>"What will we pay in year three, with two more people?"</strong><span>Fees for each login grow with the team. Ask for the sum in writing.</span></li>
</ol>
<p>An AI assistant can help you prepare these questions and explain the terms. It cannot see your order sheet. Check any tax date it gives you at GOV.UK, and keep customer records out of the chat window: the duty to keep them secure stays with you.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'ERP software for small business with TechAuditPros',
      html: `
<p>TechAuditPros makes software, designs websites and runs digital marketing. Our home is Kochi, in Kerala, India, and we keep no office in Britain: better that you hear it now. We serve UK firms from a distance, on video calls, WhatsApp and email. When it is noon in London in winter, it is half past five in the evening here; in summer, half past four.</p>
<p>TAP ERP is the name of the custom ERP software we build. A tyre distributor had it built, and so did a shipyard, and the <a href="/demo/tyre-erp/">live demo</a> on our site grew out of the distributor's system. Websites and business software come from one team here, and <a href="/demo/">more live demos</a> are open to try.</p>
<p>We publish no price list, since no two small firms need the same system:</p>
<ol class="rwx-steps">
<li><strong>Look first</strong>Open the demo and press the buttons your staff would press.</li>
<li><strong>A short call</strong>You describe how a sale travels through your firm today, and where it gets typed twice.</li>
<li><strong>A written plan and price</strong>Both reach you before any work begins. If accounting software alone would serve you better for now, we say so.</li>
</ol>
<p>The details are on our <a href="/uk/erp/">UK ERP page</a>, and you may prefer to start with <a href="/erp-free-trial/">a two-week trial of the software</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us about one sale.', text: 'Describe how a single order moves through your firm today. Our answer comes by email or WhatsApp: the part we would begin with, or a reason to wait.' },

  faq: [
    { q: 'What is ERP software for a small business?', a: 'It is one system that holds orders, stock and money together, so a sale is typed once and everybody sees the same figures. A small firm usually begins with three parts and adds more only when it needs them.' },
    { q: 'When is a spreadsheet still enough for a small firm?', a: 'When one or two people keep it, a sale is typed once or twice, stock can be counted by eye and a colleague can take over during a holiday.' },
    { q: 'Does HMRC require a small business to use ERP software?', a: 'No. Making Tax Digital asks for digital records and for software that connects to HMRC. A spreadsheet can stay when it is digitally linked, for example through bridging software. Copying and pasting figures between programs is not accepted for VAT records.' },
    { q: 'When does Making Tax Digital for Income Tax start?', a: 'For sole traders and landlords it began on 6 April 2026 where qualifying income was above 50,000 pounds in the 2024 to 2025 tax year. It starts on 6 April 2027 above 30,000 pounds in the 2025 to 2026 tax year, and on 6 April 2028 above 20,000 pounds in the 2026 to 2027 tax year.' },
    { q: 'For how many years must a small firm keep its records?', a: 'Six years or more for VAT records. A limited company counts 6 years from the close of the financial year that the records concern. A self-employed person counts 5 years or more from the 31 January deadline of the tax year in question.' },
    { q: 'What does ERP software cost a small business in the UK?', a: 'There is no single figure. The main drivers are the number of people who log in, the number of parts, how unusual your way of working is, the state of your lists, the connections to other tools, and training. Ask for a three-year total in writing.' },
    { q: 'Is Demo Kittiwake Enamel a real business?', a: 'No. The firm, Hannah and every figure on the three screens were made up by us to illustrate this guide.' },
  ],

  video: {
    name: 'Four ERP facts for small UK firms, in 15 seconds',
    description: 'A 15-second film for small UK firms with four facts on screen: count how often one sale is typed, start ERP software with three parts, pass VAT figures by digital link and not by copy and paste, and know when Making Tax Digital for Income Tax reaches you (6 April 2027 above 30,000 pounds of qualifying income).',
    src: '/assets/videos/blog/erp-software-for-small-business-uk.mp4',
    poster: IMG + 'ebu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/erp-for-small-business-uk.html' },
    { tag: 'Guide', url: '/blog/erp-implementation-uk-guide.html' },
    { tag: 'Guide', url: '/blog/benefits-of-erp-uk.html' },
    { tag: 'Service', url: '/uk/erp/', title: 'ERP for UK businesses' },
    { tag: 'Live demo', url: '/demo/', title: 'Business software you can open and try' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'GOV.UK: Register for VAT (when to register)', url: 'https://www.gov.uk/register-for-vat' },
    { label: 'GOV.UK: Charge, reclaim and record VAT (keeping VAT records)', url: 'https://www.gov.uk/charge-reclaim-record-vat/keeping-vat-records' },
    { label: 'HM Revenue and Customs: Find out if and when you need to use Making Tax Digital for Income Tax', url: 'https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax' },
    { label: 'HM Revenue and Customs: Use Making Tax Digital for Income Tax', url: 'https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax' },
    { label: 'GOV.UK: Running a limited company (company and accounting records)', url: 'https://www.gov.uk/running-a-limited-company/company-and-accounting-records' },
    { label: 'GOV.UK: Data protection and your business', url: 'https://www.gov.uk/data-protection-your-business' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software company and digital marketing agency ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Kittiwake Enamel is invented, and so are the numbers on its screens. This is general information, not legal advice or tax advice for your case. Checked on 23 December 2026.',
};
