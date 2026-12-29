'use strict';
// Target: "erp implementation" in the UK (about 1,000 a month, difficulty 29), numbers of 8 Dec 2026 from the owner's keyword research.
// UK ERP set. Angle: a practical UK plan for putting an ERP system in, built around the UK filing calendar: six stages with
// who does what, the UK dates that decide the go-live day (VAT period and its return one calendar month and 7 days later, FPS
// on or before payday, the 6th and the 22nd, 5 and 6 April, the year end, the 2027 bank holidays, the 18-month software
// authority), a go-live day picker for 2027, a safe data move (counts, control totals, files as digital links, two backups,
// six years of old records, payroll IDs) and the data protection principles applied to a data move.
// Not repeated here: timelines, cost, partner choice and failure modes (older page /blog/erp-implementation-uk-guide.html,
// linked once), the seven UK rules and the rule finder (/blog/erp-system-uk/), readiness and cost for small firms, factory
// records, and the UAE page's count-back planner, cleaning hours, hours per role and first weekend.
// Ranking pages measured first (23 Dec 2026, copies c1 to c3 in tap-blog-kit/uk15/src): 2,080 to 2,980 words, no table, no
// tool, no dated calendar; one names Making Tax Digital and data protection in general terms, two name no UK rule at all.
// Every rule below was read at gov.uk and ncsc.gov.uk on 23 Dec 2026 (pages saved in tap-blog-kit/uk15/src). ico.org.uk (403)
// and legislation.gov.uk (202, empty) refused automatic reading that day, so the personal data lines use GOV.UK only.
// No competitor or product names, no prices.
const IMG = '/assets/images/blog/erp-implementation-uk/';

const VATQ = { a: 'Mar, Jun, Sep, Dec', b: 'Apr, Jul, Oct, Jan', c: 'May, Aug, Nov, Feb', m: 'Every month', n: 'Not VAT registered' };
const PAY = {
  m: ['Monthly',
    'Finish a pay month in the old payroll and send its FPS on or before payday. Load every year-to-date figure before the first pay run in the new system. If the old payroll IDs cannot be kept, put Yes in the payroll ID changed indicator on the first FPS.',
    'Let the old payroll finish the tax year, which ends on 5 April, and send its final FPS on or before the last payday. Run the first payday of the new tax year in the new system, where the year-to-date figures begin again. P60s are due by 31 May, and the payroll ID rule still applies if the IDs change.'],
  w: ['Weekly or fortnightly',
    'Weekly or fortnightly pay leaves only days between runs. Move payroll straight after a pay run, load the year-to-date figures the same day and send the next FPS on or before payday. If the payroll IDs change, put Yes in the payroll ID changed indicator.',
    'Send the last FPS of the tax year from the old payroll, on or before the last payday up to 5 April. Start the new system with the first pay run after that date, when the year-to-date figures begin again. P60s are due by 31 May, and the payroll ID rule still applies if the IDs change.'],
  o: ['Payroll stays outside',
    'Payroll stays in its own software, so nothing changes with HMRC on the day. Agree how the wage totals of each pay run will reach the new accounts.',
    'Payroll stays in its own software, so nothing changes with HMRC on the day. Agree how the wage totals of each pay run will reach the new accounts, starting with the first run of the new tax year after 5 April.'],
};
const WHEN = { s: ['April to June', 4], u: ['July to September', 7], a: ['October to December', 10] };
const NOTE = {
  4: 'Good Friday is 26 March and Easter Monday is 29 March in England and Wales: four quiet days for the rehearsal in the week before. The new tax year begins on Tuesday 6 April.',
  5: 'It is a Saturday, and Monday 3 May is a bank holiday in England and Wales. That gives three days to load and check before the first working day, Tuesday 4 May.',
  6: 'Monday 31 May is a bank holiday in England and Wales, so a three-day weekend ends on the evening before.',
  7: 'No bank holiday is near. Use the weekend of 26 and 27 June for the rehearsal, and check who is away in July.',
  8: 'It is a Sunday. Load on Saturday 31 July and open on Monday 2 August, which is a bank holiday in Scotland. Check who is away before you commit.',
  9: 'Monday 30 August is a bank holiday in England and Wales: a three-day weekend, two days before.',
  10: 'It is a Friday: one working day in the new system, then a weekend to fix what it showed.',
  11: 'It is a Monday, with a whole weekend before it for the load. If Christmas is your busy season, finish testing in September.',
  12: 'It is a Wednesday in the busiest month for many firms, and 27 and 28 December are bank holidays. If December is your peak, take the period start before it or after it.',
};
const btn = (g, k, label) => `<button type="button" data-g="${g}" data-k="${k}" aria-pressed="false">${label}</button>`;
const TOOL = `
<style>
.gd{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.gd-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .gd-q b{ display:block; margin-bottom:10px; }
.gd-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .gd-o{ grid-template-columns:repeat(3,1fr); } }
.gd-o button{ min-height:48px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.gd-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .gd-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.gd-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .gd-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.gd-r b.t em{ display:block; font-style:normal; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:4px; }
.gd-r p{ margin:10px 0 0; } .gd-r ol{ margin:14px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.gd-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .gd-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
.gd-r p.pf{ padding-top:12px; border-top:1px solid #2b506e; } .gd-r p.pf strong{ color:#fff; }
</style>
<div class="gd" id="gd">
  <div class="gd-q"><b id="gd-a">In which months do your VAT periods end?</b><div class="gd-o" role="group" aria-labelledby="gd-a">${Object.keys(VATQ).map((k) => btn('v', k, VATQ[k])).join('')}</div></div>
  <div class="gd-q"><b id="gd-b">How are your staff paid?</b><div class="gd-o" role="group" aria-labelledby="gd-b">${Object.keys(PAY).map((k) => btn('p', k, PAY[k][0])).join('')}</div></div>
  <div class="gd-q"><b id="gd-c">When in 2027 could you be ready?</b><div class="gd-o" role="group" aria-labelledby="gd-c">${Object.keys(WHEN).map((k) => btn('w', k, WHEN[k][0])).join('')}</div></div>
  <div class="gd-r" id="gd-r" aria-live="polite"><b class="t">Three answers, one go-live day.</b><p>Choose one in each row.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('gd'), out = document.getElementById('gd-r'), a = {};
  var OFF = { a: 0, b: 1, c: 2, m: 0, n: 0 }, BASE = ${JSON.stringify(Object.fromEntries(Object.keys(WHEN).map((k) => [k, WHEN[k][1]])))};
  var NOTE = ${JSON.stringify(NOTE)}, PAY = ${JSON.stringify(Object.fromEntries(Object.keys(PAY).map((k) => [k, [PAY[k][1], PAY[k][2]]])))};
  var MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function d(m, day) { return new Date(Date.UTC(2027, m - 1, day)); }
  function f(x, wd) { return (wd ? DN[x.getUTCDay()] + ' ' : '') + x.getUTCDate() + ' ' + MN[x.getUTCMonth()] + ' ' + x.getUTCFullYear(); }
  function li(h, t) { return '<li><span>' + h + '</span>' + t + '</li>'; }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var left = 3 - Object.keys(a).length;
    if (left > 0) { out.innerHTML = '<b class="t">' + (left === 1 ? 'One more answer.' : 'Two more answers.') + '</b><p>Choose one in each row.</p>'; return; }
    var m = BASE[a.w] + OFF[a.v], q = a.v === 'm' ? 1 : 3, three = f(d(m, 1), 1) + ', ' + f(d(m + 1, 1), 1) + ' and ' + f(d(m + 2, 1), 1);
    var why, one, last, check;
    if (a.v === 'n') {
      why = 'With no VAT periods to respect, the 1st of any month keeps the opening balances simple. In these months that means ' + three + '. The first is shown.';
      one = li('VAT', 'There is no VAT return to plan around. If you register later, VAT records begin on that day, so ask to see where the VAT rate of each line is set.');
      last = li('Opening balances', 'Ask your accountant to agree what customers owe, what you owe suppliers and the value of stock as at ' + f(d(m, 0)) + '.');
      check = 'the day with your accountant, and your own busy weeks.';
    } else {
      why = a.v === 'm' ? 'With monthly returns, every 1st starts a VAT period. In these months that means ' + three + '. The first is shown.' : 'It is the first day of one of your VAT periods, so no VAT return is split between two systems.';
      one = li('Last VAT return from the old system', 'It covers the period to ' + f(d(m, 0)) + ' and is usually due by ' + f(d(m + 1, 7)) + ', one calendar month and 7 days after the period ends.');
      last = li('First VAT return from the new system', 'It covers the period to ' + f(d(m + q, 0)) + ' and is usually due by ' + f(d(m + q + 1, 7)) + '. Grant the new software its authority with HMRC before then. The authority lasts 18 months.');
      check = 'the period dates in your VAT online account, and the day itself with your accountant.';
    }
    out.innerHTML = '<b class="t"><em>Your go-live day</em>' + f(d(m, 1), 1) + '</b><p>' + why + ' ' + NOTE[m] + '</p><ol>' + one +
      li('Payroll', PAY[a.p][m === 4 ? 1 : 0]) + last + '</ol><p class="pf"><strong>Check first:</strong> ' + check + '</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/erp-implementation-uk/',
  title: 'ERP Implementation UK: Stages, Data and Go-Live Day',
  description: 'A UK plan for ERP implementation: six stages, a safe data move and a go-live day picker. Your team tries a working demo before any quote.',
  h1: 'ERP implementation in the UK: the stages, the data move and the go-live day',
  lede: 'ERP implementation is where a good plan meets the calendar, and in the UK the calendar has HMRC in it: VAT periods, paydays, the tax year and your own year end. This guide sets out the stages and who does what, shows how to move the data safely, and helps you choose a go-live day.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP implementation in the UK: a tea merchant in a navy apron runs along a canal towpath in a Yorkshire valley at golden hour with a yellow tea tin.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What are the six stages of an ERP implementation?', 'Which day should we go live in 2027?', 'Can we switch in the middle of a VAT period?', 'How long must we keep the old records?'],
  llms: 'ERP implementation for UK businesses as a plan built on the UK filing calendar, each rule read at GOV.UK on 23 December 2026: six stages with who does what, the dates that decide the go-live day (VAT return usually due one calendar month and 7 days after a period ends, Full Payment Submission on or before payday, PAYE tax month from the 6th and payment by the 22nd, tax year end on 5 April, accounts due 9 months after the year end, 2027 bank holidays, 18-month authority for VAT software), a go-live day picker for 2027 by VAT periods and payroll, a safe data move (record counts, three control totals, CSV import as a digital link under VAT Notice 700/22, two backups, old records kept six years, the payroll ID changed indicator), the data protection principles applied to a data move, seven questions for an implementation partner and three sample screens for a made-up Hebden Bridge tea wholesaler that goes live on Thursday 1 April 2027',

  hubPic: { src: IMG + 'eim-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'eim-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in a navy apron running happily along a canal towpath in a green Yorkshire valley at golden hour with a marigold-yellow tea tin, a colleague a few steps behind her with a cardboard box and an old stone mill in the distance.',
    caption: 'An AI-made picture. The tea still has to go out on the day the system changes. A good plan makes sure that it does.' },

  answerHtml: `
<p><span class="tag">Short answer</span>ERP implementation means putting one new system in place of the separate programs and spreadsheets a business runs on. The work has six stages, from mapping how an order flows to switching over. In the UK, let the tax calendar choose the day. Go live on the first day of a VAT period. Send the last VAT return from the old system, usually due one calendar month and 7 days after the period ends. Move payroll between two paydays, and keep the old records readable for at least six years.</p>`,

  sections: [
    {
      id: 'stages', toc: 'Stages and people', h2: 'What are the six stages of an ERP implementation, and who does what?',
      html: `
<p>A small firm needs four named people for the six stages: the owner, who decides; a project lead from your own team, who chases; your accountant, who agrees the figures; and the supplier, who builds. In the UK, each stage also settles something that HMRC will see later.</p>
<ol class="rwx-steps">
<li><strong>Map the work.</strong> Your lead walks one real order from first call to payment, and the supplier draws it. Mark every program that touches a VAT figure or a payslip today.</li>
<li><strong>Agree the scope and the go-live day.</strong> The owner signs a short list of what the first version leaves out. The accountant helps to choose the day.</li>
<li><strong>Set up.</strong> The supplier builds the screens, the documents and the VAT codes. Your side answers questions within two working days, or the dates slip.</li>
<li><strong>Clean and move the data.</strong> Your people decide what is worth keeping. The supplier loads it. The accountant agrees the opening balances in writing.</li>
<li><strong>Test and train.</strong> Each person puts their own real work through the system, and a full rehearsal comes about a week before the day.</li>
<li><strong>Go live, then prove it.</strong> Day one is not the finish. The work is done when the first payroll report and the first VAT return have reached HMRC from the new system.</li>
</ol>
<p>Timelines and cost are in our older <a href="/blog/erp-implementation-uk-guide.html">guide to ERP implementation steps</a>.</p>`,
    },
    {
      id: 'uk-dates', toc: 'The UK dates', h2: 'Which UK dates should decide your go-live day?',
      html: `
<p>A go-live day is often chosen because the supplier has a gap in the diary. Let these dates choose it instead.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">UK date</th><th scope="col">What the official page says</th><th scope="col" class="us">What it means for go-live</th></tr></thead>
<tbody>
<tr><th scope="row">The end of a VAT period</th><td>The return and the payment are usually due one calendar month and 7 days later</td><td class="us">Start on the first day of a period, so the last return comes whole from the old system</td></tr>
<tr><th scope="row">Payday</th><td>The Full Payment Submission (FPS) goes to HMRC on or before payday</td><td class="us">Move payroll between two pay runs, never in the days before one</td></tr>
<tr><th scope="row">The 6th and the 22nd</th><td>A PAYE tax month starts on the 6th. What you owe is paid by the 22nd of the next</td><td class="us">The payment for your last old month falls after the switch</td></tr>
<tr><th scope="row">5 and 6 April</th><td>The tax year ends on 5 April and a new one starts on 6 April. P60s are due by 31 May</td><td class="us">The tidiest moment to move payroll: year-to-date figures begin again</td></tr>
<tr><th scope="row">Your financial year end</th><td>A private limited company files its accounts at Companies House within 9 months. Year-end stocktakings are accounting records</td><td class="us">One stock count can close the old year and open the new system</td></tr>
<tr><th scope="row">Bank holidays in 2027</th><td>England and Wales, after New Year: 26 and 29 March, 3 and 31 May, 30 August, 27 and 28 December</td><td class="us">A long weekend gives quiet days for the rehearsal or the final load</td></tr>
<tr><th scope="row">18 months</th><td>The authority you grant to VAT software lasts 18 months</td><td class="us">Authorise the new software before its first return</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">The table scrolls sideways on a phone.</p>
<p>We read every line at its GOV.UK page on 23 December 2026. Scotland and Northern Ireland have <a href="https://www.gov.uk/bank-holidays" rel="noopener">their own bank holidays</a>, the April dates are in <a href="https://www.gov.uk/payroll-annual-reporting" rel="noopener">annual payroll reporting</a>, and the 18 months come from HMRC's page on <a href="https://www.gov.uk/guidance/find-software-thats-compatible-with-making-tax-digital-for-vat" rel="noopener">software for Making Tax Digital for VAT</a>.</p>
<p>Together, the dates give one rule: <strong>go live on the first day of a VAT period.</strong> The old system then sends one last, complete return about five weeks after you stop using it. If that day also starts your financial year, the year-end stock count does two jobs.</p>
<p><strong>A word on AI answers.</strong> Ask an AI assistant for an ERP implementation plan and you get tidy stages with no dates. It does not know when your VAT period ends or when your staff are paid. Give it those dates, ask which official page each deadline comes from, then open that page yourself.</p>`,
    },
    {
      id: 'day-picker', toc: 'Pick your day', h2: 'Which go-live day in 2027 fits your VAT periods and payroll?',
      html: `
<p>Three answers give you a day in 2027, and the filings on each side of it.</p>
${TOOL}
<p>Nothing you choose leaves your browser. Treat the day as a first suggestion, not tax advice: your VAT online account shows your real period dates.</p>`,
    },
    {
      id: 'data-move', toc: 'Moving the data', h2: 'How do you move the data to a new ERP system safely?',
      html: `
<p>Most of the risk in an ERP implementation sits in the data move. Five habits remove most of it.</p>
<ol class="rwx-checks">
<li><strong>Move less than you have.</strong><span>Bring the living lists: customers who still buy, products you still sell, open orders, stock as counted and the opening balances. Closed history stays behind, readable.</span></li>
<li><strong>Count before and count after.</strong><span>Count the records in each list before loading and again after. Then compare three money totals to the penny: what customers owe, what you owe suppliers and the value of stock.</span></li>
<li><strong>Load twice before the real load.</strong><span>Trial loads show the surprises while there is time to mend them. The real one should be dull.</span></li>
<li><strong>Use files, not fingers.</strong><span>HMRC's VAT Notice 700/22 accepts a CSV export and import as a digital link, and does not accept copy and paste. It matters most if you switch inside a VAT period, when that period's records must reach the software that sends the return.</span></li>
<li><strong>Make two backups, and restore one.</strong><span>The National Cyber Security Centre <a href="https://www.ncsc.gov.uk/collection/small-organisations-guide-to-cyber-security/backing-up-your-data" rel="noopener">suggests two backups</a>, one online and one on a storage device, and says to check that a backup restores and holds everything important.</span></li>
</ol>
<p><strong>Do not switch the old system off.</strong> GOV.UK says <a href="https://www.gov.uk/charge-reclaim-record-vat/keeping-vat-records" rel="noopener">VAT records are kept for at least 6 years</a>, a limited company holds its <a href="https://www.gov.uk/running-a-limited-company/company-and-accounting-records" rel="noopener">accounting records for 6 years</a> after the financial year they belong to has ended, and <a href="https://www.gov.uk/paye-for-employers/keeping-records" rel="noopener">payroll records are kept for 3 years</a> from the end of the tax year. So the old system stays open for reading, or its records are exported in a form you can open in year six.</p>
<p><strong>Payroll has a trap of its own.</strong> When payroll moves in the middle of a tax year, each person's year-to-date figures must carry on from the last report. GOV.UK adds that some payroll software will not continue the payroll IDs used in other software. If yours will not, put Yes in the payroll ID changed indicator for each employee on the FPS, or the PAYE bill may be wrong and records duplicated. One rule never moves: "Send the FPS on or before your employees' payday."</p>`,
    },
    {
      id: 'personal-data', toc: 'Personal data', h2: 'What do UK data protection rules ask when personal data moves to a new system?',
      html: `
<p>An ERP move copies names, addresses, bank details and pay records. GOV.UK says data protection in the UK is governed by the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018, and lists the principles on one page. Four of them shape a data move.</p>
<ul class="rwx-checks">
<li><strong>Limited to what is necessary.</strong><span>Move the people you still deal with. A customer who last ordered many years ago needs no record in the new system.</span></li>
<li><strong>Accurate and up to date.</strong><span>Merge the doubles and correct old addresses before the load.</span></li>
<li><strong>Kept no longer than necessary.</strong><span>Staff who left, and people who once applied for a job, should not travel across by default. A record that tax rules require stays in the archive, with an end date.</span></li>
<li><strong>Handled securely.</strong><span>The riskiest moment is the export. A spreadsheet of staff bank details on a laptop is personal data too. Give each file one named holder and a password, and delete it after the load is signed off.</span></li>
</ul>
<p>Two more duties come from GOV.UK's page on <a href="https://www.gov.uk/data-protection-your-business/recruitment-managing-staff-records" rel="noopener">managing staff records</a>. Only appropriate staff, with the right training, should see staff records, so decide who sees what before day one. And when an employee asks to see the information you hold about them, you have 30 days to answer, which may mean searching both systems.</p>
<p>The regulator is the Information Commission (ICO), and GOV.UK sends businesses to its guidance. Ask there about anything unusual, such as health records or a supplier who will hold your data outside the UK.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: thirteen weeks to go-live at a tea merchant in Hebden Bridge',
      html: `
<p>Demo Pennine Tea Merchants is a made-up tea wholesaler in Hebden Bridge, West Yorkshire: a limited company with fourteen staff, paid monthly. Its VAT periods end in March, June, September and December, and its year ends on 31 March. The picker returns Thursday 1 April 2027. SAMPLE is printed on each screen, and every figure is invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}eim-desk.webp" alt="Sample go-live plan for a made-up Hebden Bridge tea wholesaler: thirteen weeks from Monday 4 January to Thursday 1 April 2027, with rows for mapping, set-up, cleaning lists, two trial loads, testing, training and an Easter rehearsal, and five UK dates around the switch." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}eim-tab.webp" alt="Sample data move checklist on a tablet: six lists counted in the old files and again after loading, 2,019 records reduced to 1,538, and three money totals, with one warning where the stock value differs." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}eim-phone.webp" alt="Sample go-live day check on a phone for Thursday 1 April 2027: six of seven points done, including two backups, stock count loaded and balances agreed, with the first pay run still to come on Friday 30 April." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>We designed these screens ourselves. The plan sets the UK dates beside the weeks. The tablet counts every list twice. The phone is the last check before the doors open.</figcaption>
</figure>
<p>The dates after the switch matter as much:</p>
<ol class="rwx-steps">
<li><strong>Wednesday 31 March.</strong> Last invoices in the old system. The year-end stock count becomes the opening stock. The old payroll sends its final report of the tax year.</li>
<li><strong>Thursday 1 April.</strong> First day in the new system: a new VAT period and a new financial year.</li>
<li><strong>Friday 30 April.</strong> First pay run, and first FPS, from the new system.</li>
<li><strong>Friday 7 May.</strong> The last VAT return from the old system is due.</li>
<li><strong>Saturday 7 August.</strong> The first VAT return from the new system is due. Now the project is finished.</li>
</ol>
<p>The accounts for the year to 31 March 2027 are due at Companies House by 31 December 2027, so the old system stays readable long after the summer.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}eim-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/erp-implementation-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four UK dates for an ERP go-live in 15 seconds: start with a VAT period, send the last old return a month and 7 days later, report pay on or before payday, and keep VAT records for six years. AI made the pictures. The four lines of text are our own.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask an ERP implementation partner?',
      html: `
<p>Take these seven to every supplier, us included.</p>
<ol class="rwx-checks">
<li><strong>"Which day do you propose for go-live, and which VAT period does it start?"</strong><span>A date with a reason beats "some time in spring".</span></li>
<li><strong>"Who sends the last VAT return from the old system, and who sends the first from the new one?"</strong><span>Two names and two dates.</span></li>
<li><strong>"How many trial loads are in the plan, and what is counted after each?"</strong><span>Record counts and three money totals, agreed by the accountant.</span></li>
<li><strong>"How do the figures travel: in a file, or through somebody's keyboard?"</strong><span>A file import counts as a digital link. Copy and paste does not.</span></li>
<li><strong>"Does payroll move on the same day, and what happens to the payroll IDs?"</strong><span>Often the calm answer: later, between two paydays.</span></li>
<li><strong>"In which country will our data sit during the move, and who can open it?"</strong><span>Get the answer in writing before any file leaves your office.</span></li>
<li><strong>"How will we read the old records in year six?"</strong><span>An archive nobody can open is not an archive.</span></li>
</ol>
<p>Still choosing the software? Read <a href="/blog/erp-system-uk/">the UK rules an ERP system must handle</a> first, or <a href="/blog/erp-software-for-small-business-uk/">when a small business is ready for ERP software</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'ERP implementation with TechAuditPros',
      html: `
<p>TechAuditPros is based in Kochi, Kerala, India, and builds business software, websites and search marketing. We keep no desk in the UK, and say so before you ask. UK projects run online: video calls for the mapping and the rehearsal, WhatsApp and email in between. Our clocks run five and a half hours ahead of London's in winter and four and a half in summer: when you open at eight on a summer morning, it is half past twelve here.</p>
<p>We follow this guide. The go-live day is chosen with your accountant from your own dates, and the data is counted before and after every load. Every account stays in your name, and we join it as users. A single page each month lists what was done, with figures taken from your own accounts. One limit: your accountant, not a software company, decides what you must file.</p>
<p>The service is set out on our <a href="/uk/erp/">UK ERP page</a>. The <a href="/demo/">live demos</a> are open to try, and you may start with <a href="/erp-free-trial/">a two-week trial of the software</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us your three dates.', text: 'When your VAT periods end, when your staff are paid and when your year ends. You get an email or a WhatsApp message back with the go-live days we would look at, and what to raise with your accountant.' },

  faq: [
    { q: 'What is ERP implementation?', a: 'ERP implementation is the project that replaces a firm\'s separate programs and spreadsheets with one system for orders, stock, invoices and accounts. It runs in six stages: mapping the work, agreeing the scope and the go-live day, setting up, cleaning and moving the data, testing and training, and going live.' },
    { q: 'When is the best time to go live with an ERP system in the UK?', a: 'The first day of a VAT period, so that no VAT return is split between two systems. Better still if that day also starts your financial year: for a company whose VAT period and year both end on 31 March, that is Thursday 1 April 2027.' },
    { q: 'Can we switch systems in the middle of a VAT period?', a: 'Yes, but it is harder. That period\'s records must reach the software that sends the VAT return through a digital link. HMRC\'s VAT Notice 700/22 accepts a file export and import, and does not accept copy and paste.' },
    { q: 'What happens to payroll when we change software?', a: 'Each person\'s year-to-date figures must carry on from the last report, unless you move when the tax year starts on 6 April. GOV.UK says that if the new software cannot continue the old payroll IDs, you put Yes in the payroll ID changed indicator for each employee.' },
    { q: 'How long must we keep the records in the old system?', a: 'GOV.UK says VAT records are kept for at least 6 years, a limited company\'s accounting records for 6 years after the financial year they belong to has ended, and payroll records for 3 years from the end of the tax year. So keep the old system readable.' },
    { q: 'How long does ERP implementation take for a small UK business?', a: 'There is no official figure. It depends on how many lists must be cleaned and how many programs linked. Our made-up wholesaler with fourteen staff takes thirteen weeks, from Monday 4 January to Thursday 1 April 2027, with two trial loads and a rehearsal.' },
    { q: 'Is Demo Pennine Tea Merchants a real business?', a: 'No. It is our invention: the wholesaler, its people, its plan and each figure shown. We drew the screens too. Only the 2027 calendar is real.' },
  ],

  video: {
    name: 'Four UK dates for your ERP go-live, in 15 seconds',
    description: 'A 15-second film for UK businesses with four dates for an ERP implementation on screen: go live as a VAT period starts, send the last old VAT return one calendar month and 7 days after the period ends, report pay to HMRC on or before every payday, and keep VAT records for at least six years.',
    src: '/assets/videos/blog/erp-implementation-uk.mp4',
    poster: IMG + 'eim-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/erp-system-uk/' },
    { tag: 'Guide', url: '/blog/erp-software-for-small-business-uk/' },
    { tag: 'Guide', url: '/blog/erp-software-for-manufacturing-uk/' },
    { tag: 'Guide', url: '/blog/erp-implementation-uk-guide.html' },
    { tag: 'Service', url: '/uk/erp/', title: 'ERP for UK businesses' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'GOV.UK: Sending a VAT Return (when to send it, deadlines)', url: 'https://www.gov.uk/submit-vat-return' },
    { label: 'HMRC: VAT Notice 700/22, Making Tax Digital for VAT (digital links)', url: 'https://www.gov.uk/government/publications/vat-notice-70022-making-tax-digital-for-vat/vat-notice-70022-making-tax-digital-for-vat' },
    { label: 'GOV.UK: Running payroll, reporting to HMRC with a Full Payment Submission', url: 'https://www.gov.uk/running-payroll/reporting-to-hmrc' },
    { label: 'GOV.UK: Find payroll software (if you change software)', url: 'https://www.gov.uk/payroll-software' },
    { label: 'GOV.UK: Accounts and tax returns for private limited companies (deadlines)', url: 'https://www.gov.uk/prepare-file-annual-accounts-for-limited-company' },
    { label: 'GOV.UK: Data protection (the data protection principles)', url: 'https://www.gov.uk/data-protection' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Pennine Tea Merchants is invented, and so are the numbers on its screens. This is general information, not legal advice or tax advice for your case. Checked on 23 December 2026.',
};
