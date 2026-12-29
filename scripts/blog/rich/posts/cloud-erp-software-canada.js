'use strict';
// Target: "cloud erp software" in Canada (260 searches a month, difficulty 37). Own-site check 29 Dec 2026: no Canada page of ours
// on this keyword. /blog/erp-software-canada/ (13 tax regions, six-year rule, 30,000 dollar line) and /blog/erp-implementation-canada/
// (switch-over, eight go-live tests) are linked, not repeated. Twins with another shape: cloud-erp-software-usa, cloud-erp-australia,
// cloud-based-erp-software-india.
// Angle: a Canadian owner asked to put the company's records in the cloud. The place and form of tax records (Income Tax Act s.230,
// Excise Tax Act s.286), who answers for personal information (PIPEDA Schedule 1, 4.1.3), the breach duties (s.10.1, s.10.3,
// SOR/2018-64), what Quebec adds (s.17 and s.3.3, read in the regulator's guide), a winter outage plan (Cyber Centre 3-2-1 rule),
// the way out, and a year-five subscription calculator. Sources read on 29 Dec 2026. No competitor names, no prices of ours.
// Four pictures, no film; each shows records reached from anywhere, with other people.
const IMG = '/assets/images/blog/cloud-erp-software-canada/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}cec-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const TOOL = `
<style>
.cec5{ margin:20px 0; padding:18px; border:1.5px solid #d5dbe3; border-radius:14px; background:#fff; }
.cec5-g{ display:grid; grid-template-columns:1fr; gap:14px; } @media (min-width:720px){ .cec5-g{ grid-template-columns:repeat(2,1fr); } }
.cec5 label{ display:block; font-weight:600; color:#0B2036; margin:0 0 6px; }
.cec5 input{ width:100%; min-height:48px; padding:8px 12px; font:inherit; font-weight:600; color:#0B2036; background:#fff; border:1.5px solid #63707f; border-radius:10px; box-sizing:border-box; }
.cec5 input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.cec5-out{ margin-top:16px; padding:18px; border-radius:12px; background:#0E3350; color:#dbe6ef; line-height:1.5; }
.cec5-out b.t{ display:block; font-size:1.3rem; line-height:1.25; color:#fff; }
.cec5-out dl{ margin:12px 0 0; display:grid; grid-template-columns:1fr auto; gap:6px 18px; }
.cec5-out dt{ color:#dbe6ef; } .cec5-out dd{ margin:0; text-align:right; font-weight:700; color:#fff; font-variant-numeric:tabular-nums; }
.cec5-out dt.s, .cec5-out dd.s{ padding-top:10px; border-top:1px solid #2b506e; color:#F6C945; }
.cec5-out p{ margin:12px 0 0; color:#dbe6ef; }
</style>
<div class="cec5" id="cec">
<div class="cec5-g">
<div><label for="cec-u">Users today</label><input id="cec-u" type="number" inputmode="numeric" min="1" step="1" value="10"></div>
<div><label for="cec-f">Fee per user per month, in dollars</label><input id="cec-f" type="number" inputmode="decimal" min="0" step="0.01" value="100"></div>
<div><label for="cec-r">Expected price rise each year, in percent</label><input id="cec-r" type="number" inputmode="decimal" min="0" step="0.1" value="5"></div>
<div><label for="cec-n">New users you expect each year</label><input id="cec-n" type="number" inputmode="numeric" min="0" step="1" value="2"></div>
</div>
<div class="cec5-out" id="cec-out" aria-live="polite"></div>
</div>
<script>
(function () {
  var ids = ['cec-u', 'cec-f', 'cec-r', 'cec-n'], out = document.getElementById('cec-out');
  function n(x) { return Math.round(x).toLocaleString('en-CA'); }
  function show() {
    var v = ids.map(function (id) { var s = document.getElementById(id).value; return s === '' ? NaN : parseFloat(s); });
    if (v.some(function (x) { return isNaN(x) || x < 0; }) || v[0] < 1 || v[1] <= 0) {
      out.innerHTML = '<b class="t">Type a number in every box.</b><p>Users and the monthly fee must be more than zero. The price rise and the new users may be 0.</p>';
      return;
    }
    var h = '', total = 0, first = 0, last = 0;
    for (var y = 1; y <= 5; y++) {
      var users = v[0] + v[3] * (y - 1), fee = v[1] * Math.pow(1 + v[2] / 100, y - 1), cost = Math.round(users * fee * 12);
      total += cost; if (y === 1) first = cost; last = cost;
      h += '<dt>Year ' + y + ': ' + n(users) + (Math.round(users) === 1 ? ' user' : ' users') + '</dt><dd>' + n(cost) + ' dollars</dd>';
    }
    out.innerHTML = '<b class="t">Five years: ' + n(total) + ' dollars</b><dl>' + h + '<dt class="s">Five-year total</dt><dd class="s">' + n(total) + ' dollars</dd></dl>' +
      '<p>Year five costs ' + (last / first).toFixed(1) + ' times year one. Five years at the year-one price would be ' + n(first * 5) + ' dollars. Nothing you type leaves this page.</p>';
  }
  ids.forEach(function (id) { document.getElementById(id).addEventListener('input', show); });
  show();
})();
</script>`;

module.exports = {
  url: '/blog/cloud-erp-software-canada/',
  title: 'Cloud ERP Software in Canada: Try a Demo for 2 Weeks',
  description: 'Cloud ERP software in Canada: where records sit, tax and privacy rules, a year-five cost check. Try a working demo for two weeks.',
  h1: 'Cloud ERP software in Canada: where your records sit, what the law expects, and what year five costs',
  lede: 'Moving the company\'s records to the cloud is a sensible step. In Canada it comes with a short list of duties that sales pages leave out. Tax law says where records are kept, and in what form. Privacy law says who answers when a provider slips. Quebec adds a step of its own, and winter adds another. This guide takes each one from the official text, with a calculator for what the subscription costs by year five.',
  datePublished: '2026-12-29',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Cloud ERP software in Canada: a young lodge owner in a deep red wool dress and a cream shearling-collar coat checks the day\'s bookings on a tablet with a guide beside a snowmobile, outside a log lodge in the Yukon in winter.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Can Canadian books be kept in the cloud?', 'Who reports a breach at a cloud provider?', 'What does Quebec ask before data leaves?', 'What will cloud ERP cost by year five?'],
  llms: 'Cloud ERP software in Canada, from the buyer\'s side. Income Tax Act, section 230(1): records and books of account are kept at the person\'s place of business or residence in Canada, or at another place designated by the Minister; section 230(4.1): records kept electronically are retained in an electronically readable format for the retention period. Excise Tax Act, section 286(1.2): unless otherwise authorized by the Minister, a GST/HST record is kept in Canada in English or in French. PIPEDA, Schedule 1, clause 4.1.3: an organization is responsible for personal information transferred to a third party for processing and must use contractual or other means to provide a comparable level of protection. PIPEDA section 10.1: report to the Privacy Commissioner any breach of security safeguards that creates a real risk of significant harm, and notify the individuals, as soon as feasible; section 10.3 and the Breach of Security Safeguards Regulations: keep a record of every breach for 24 months. The Office of the Privacy Commissioner treats the business, not its processor, as responsible for reporting. Quebec: a privacy impact assessment is required before personal information is communicated outside Quebec or entrusted to a body outside Quebec, weighing sensitivity, purpose, protection measures and the legal framework of the destination, followed by a written agreement. Canadian Centre for Cyber Security: the 3-2-1 backup rule. A calculator shows the subscription cost of each of five years from users, fee per user, yearly price rise and new users.',

  hubPic: { src: IMG + 'cec-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'cec-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman with long blonde hair in a deep red fitted wool dress and an open cream shearling-collar coat, smiling as she checks the day\'s bookings on a tablet with a guide in a parka beside a snowmobile, outside a log lodge in the Yukon in winter, with sled dogs and a small ski plane on the frozen lake behind them.',
    caption: 'An AI-made picture. The bookings are not in the lodge office. They are wherever the owner and her guide happen to be standing.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Cloud ERP software runs your stock, billing and accounts on a provider's servers, reached through the internet. A Canadian business may use it, and stays responsible for the records. The Income Tax Act asks that records be kept at your place of business or residence in Canada, unless the Minister designates another place, and in an electronically readable format. The federal privacy law keeps you answerable for personal information a provider processes. Settle the location, the contract, the year-five cost and the way out before you sign.</p>`,

  sections: [
    {
      id: 'tax-records', toc: 'Tax records in the cloud', h2: 'Does Canadian tax law let you keep your books in a cloud ERP?',
      html: `
<p>Yes. The law cares about two things: the place and the form. Three sentences in two federal Acts do most of the work.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">The law</th><th scope="col">What it says</th><th scope="col" class="us">What to ask the provider</th></tr></thead>
<tbody>
<tr><th scope="row">Income Tax Act, section 230(1)</th><td>Records and books of account are kept at your place of business or residence in Canada, or at another place designated by the Minister</td><td class="us">In which country are the main server and the backup? Can we hold a full copy in our own office?</td></tr>
<tr><th scope="row">Income Tax Act, section 230(4.1)</th><td>A person who keeps records electronically retains them in an electronically readable format for the retention period</td><td class="us">Can we export every record as files that open without your software?</td></tr>
<tr><th scope="row">Excise Tax Act, section 286(1.2), for GST/HST</th><td>Unless otherwise authorized by the Minister, a record is kept in Canada, in English or in French</td><td class="us">Do our GST/HST records stay inside Canada?</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The plain way to stay inside those sentences is a provider that keeps your records on servers in Canada, or a complete copy that you hold at your own place of business. If neither is possible, ask your accountant whether you need the Minister's permission before you move. What the Canada Revenue Agency says about servers abroad, and the six-year period, is in our guide to <a href="/blog/erp-software-canada/">ERP software in Canada</a>.</p>
<p>Notice the word "readable". A screen you can look at is not a record you can hand over. The test is a file.</p>`,
    },
    {
      id: 'privacy', toc: 'Who answers for the data', h2: 'Who is responsible for customer and staff details held by the provider?',
      html: `
<p>You are. The federal privacy law, PIPEDA, says it in one clause of its first schedule. An organization is responsible for personal information in its possession or custody, including information that has been transferred to a third party for processing. It shall use contractual or other means to provide a comparable level of protection while the third party processes it (clause 4.1.3).</p>
<p>A cloud ERP holds a great deal of personal information: customer names, phone numbers, payment records, staff pay. Think of a wilderness lodge near Whitehorse. Every guest booking and every guide's pay slip is in the system. So the contract is your tool. Ask for four things in it.</p>
<ul>
<li><strong>Purpose.</strong> The provider uses your data only to run your service.</li>
<li><strong>People.</strong> Who at the provider, and at its own suppliers, can open your records.</li>
<li><strong>Safeguards.</strong> How the data is protected against loss, theft and unauthorized access.</li>
<li><strong>News.</strong> How quickly you are told when something goes wrong.</li>
</ul>
${fig(2, 'AI-made picture of the same woman in the deep red wool dress at a heavy wooden desk in a log lodge office with a fire burning behind, laughing with her bookkeeper, an older woman in a knitted cardigan, over a laptop turned away from the camera, with snow at the window.', 'The bookkeeper sees the same records as the owner. Who else can open them is a question for the contract.')}
<p>Some provinces have privacy laws of their own. A privacy lawyer can tell you which law covers your business.</p>`,
    },
    {
      id: 'breach', toc: 'If there is a breach', h2: 'What must you do if the cloud provider has a data breach?',
      html: `
<p>Under PIPEDA the duties fall on the organization that has the information under its control. The Office of the Privacy Commissioner of Canada reads that as the business, not its processor, when a breach happens at the processor. Three duties follow.</p>
<ol>
<li><strong>Report.</strong> Report to the Commissioner any breach of security safeguards involving personal information under your control, if it is reasonable to believe that it creates a real risk of significant harm to an individual. The report is made as soon as feasible after you determine that the breach has occurred (section 10.1).</li>
<li><strong>Notify.</strong> Tell the individuals concerned, also as soon as feasible.</li>
<li><strong>Record.</strong> Keep a record of every breach for 24 months after the day you determine it occurred, and give the Commissioner a copy on request (section 10.3 and the Regulations).</li>
</ol>
<p>The report must be in writing, and the Regulations list what goes in it. You cannot write it without the provider's help. Put the right-hand column into the contract.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">The report must contain</th><th scope="col" class="us">So the provider must give you</th></tr></thead>
<tbody>
<tr><td>The circumstances of the breach and, if known, the cause</td><td class="us">A written account of what happened</td></tr>
<tr><td>The day or the period when it occurred</td><td class="us">Dates and times from its logs</td></tr>
<tr><td>The personal information involved</td><td class="us">A list of which of your records were touched</td></tr>
<tr><td>The number of individuals affected</td><td class="us">A count, or its best estimate</td></tr>
<tr><td>The steps taken to reduce the risk of harm</td><td class="us">What it has fixed, and what it has changed</td></tr>
</tbody>
</table>
</div>
<p>The Act's list of significant harm includes humiliation, damage to reputation, financial loss and identity theft. A stolen customer list can qualify.</p>`,
    },
    {
      id: 'quebec', toc: 'What Quebec adds', h2: 'What does Quebec add when personal information leaves the province?',
      html: `
<p>Quebec has its own privacy law for the private sector, and section 17 of it speaks directly to the cloud. The province's regulator, the Commission d'accès à l'information, explains it this way. A privacy impact assessment is required before you communicate personal information outside Quebec. It is also required before you entrust a person or body outside Quebec with collecting, using, communicating or keeping that information for you. Note the words: outside Quebec, not outside Canada.</p>
<p>The assessment must weigh four things:</p>
<ul>
<li>how sensitive the information is;</li>
<li>the purpose it will be used for;</li>
<li>the protection it would have, including what the contract promises;</li>
<li>the legal framework of the place it is going to.</li>
</ul>
<p>The information may go only if the assessment shows that it would receive adequate protection. If it does not, the guide says you must refuse. The transfer then needs a written agreement that takes the results into account.</p>
<p>The same guide says an assessment is required for any project to acquire, develop or overhaul an information system that involves personal information (section 3.3). For a business under the Quebec law, choosing a cloud ERP can be exactly that. If you have customers or staff in Quebec, ask a privacy lawyer whether the Act applies to you, and do the assessment before you sign.</p>`,
    },
    {
      id: 'year-five', toc: 'Cost by year five', h2: 'What will the cloud ERP subscription cost by year five?',
      html: `
<p>A subscription is quoted for year one. A business lives with it far longer, and two things move the bill: the yearly price rise and the people you add. Type in the numbers from your own quote. The figures already in the boxes are examples, not anyone's price.</p>
${TOOL}
<p>With the example figures, year one is 12,000 dollars and year five is 26,255 dollars. That is more than double, with a rise of only 5% a year, because new users do most of the lifting.</p>
<p>Three questions follow from the result. Will the provider write a ceiling for the yearly rise into the contract? Do seasonal staff need a paid seat all year, or only in the months they work? And what does a user who only reads reports cost? The answers change year five more than any discount in year one.</p>`,
    },
    {
      id: 'winter', toc: 'Winter outages', h2: 'What happens to a cloud ERP in a winter power or internet outage?',
      html: `
<p>Your records are not in the building, so a storm cannot take them. Your working day is the part at risk. Plan for one day without mains power or the usual line, and write the plan down before the first snow.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What stops</th><th scope="col">What keeps you working</th><th scope="col" class="us">Prepare in the autumn</th></tr></thead>
<tbody>
<tr><th scope="row">Mains power</th><td>Laptops, tablets and phones on battery, and a generator or battery pack for the router</td><td class="us">Test the generator with the router plugged in</td></tr>
<tr><th scope="row">The main internet line</th><td>Mobile data, or a satellite link where there is no signal</td><td class="us">Check that every screen you need opens on a phone</td></tr>
<tr><th scope="row">Every connection</th><td>A saved or printed day sheet: orders, bookings, staff and phone numbers</td><td class="us">Export it each evening</td></tr>
<tr><th scope="row">The provider itself</th><td>Your own recent copy of the data</td><td class="us">A scheduled export to a place you control</td></tr>
</tbody>
</table>
</div>
${fig(3, 'AI-made picture of the same woman in the deep red wool dress and cream shearling-collar coat inside a small plane hangar in winter, smiling at a rugged tablet turned away from the camera while a bush pilot in a flight jacket points at it, with a small ski plane and a portable satellite dish behind them and snow falling outside the open door.', 'No office, no cable, and the flight list is still up to date. A second link is the whole winter plan.')}
<p>The Canadian Centre for Cyber Security gives a rule for the last row. It calls it the 3-2-1 rule: have 3 copies of your information (1 original and 2 backups), saved on 2 different media types, with 1 copy kept off site. It also says to test your backups to make sure they work. Ask the provider which of the three copies it keeps, and which are yours to make.</p>`,
    },
    {
      id: 'leave', toc: 'How to leave', h2: 'How do you leave a cloud ERP without losing your records?',
      html: `
<p>Plan the exit before the entry. The duty to keep records does not end with the subscription. The Income Tax Act asks for them in an electronically readable format until the retention period is over, which is generally six years from the end of the last tax year they relate to. On the day you leave you need files, not a login.</p>
<ol class="rwx-steps">
<li><strong>Run an export test in the first month.</strong> Every table and every attachment. Open the files on a computer that does not have the software.</li>
<li><strong>Get the notice terms in writing.</strong> How long can you still read and export after the last payment?</li>
<li><strong>Take a final copy, and check it.</strong> The totals in the files should match the reports you saved before leaving.</li>
<li><strong>Ask for deletion, in writing.</strong> PIPEDA's schedule says personal information that is no longer required should be destroyed, erased or made anonymous (clause 4.5.3). Once your copy is safe, ask the provider to confirm that its copies are gone, backups included.</li>
</ol>
${fig(4, 'AI-made picture of the same woman in the deep red wool dress sitting by a stone fireplace in the log lodge in the evening, smiling as she reviews the day with her lodge manager, a man in a wool sweater holding a tablet turned away from the camera, while green northern lights show through the large window behind them.', 'A yearly export test fits into one quiet evening. Do it while you are happy with the provider.')}
<p>Repeat the export test once a year. It turns the exit from a hope into a routine.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Cloud ERP software for Canadian businesses: how TechAuditPros works',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in Canada, and we say so plainly. We work with Canadian businesses online, by video call, WhatsApp and email. The same team builds websites and business software.</p>
<p>We build custom ERP software that runs in the cloud. Your accounts stay in your name, and we are added as users. For the questions on this page that matters: the account that holds your records is yours from the first day. We are not lawyers or accountants, so bring yours in for the rules above.</p>
<p>You can click through working systems in our <a href="/demo/">live demos</a>, such as the <a href="/demo/hotel-management-software/">hotel management demo</a>, on a laptop or a phone. You can also ask for <a href="/erp-free-trial/">a two-week trial of the software</a>: we build a working demo for your business, your team uses it for two weeks, and only then do we send the quote. See our <a href="/ca/erp/">custom ERP work for Canadian business</a>, our <a href="/erp-software/">ERP software service</a> and, for the switch-over itself, the guide to <a href="/blog/erp-implementation-canada/">ERP implementation in Canada</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us your province and where your records are kept today.', text: 'Add what your business does and how many people use the system. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is cloud ERP software?', a: 'Cloud ERP software is one system for stock, orders, bookings, billing and accounts that runs on a provider\'s servers and is reached through the internet, on a laptop, tablet or phone. There is no server in your office. You usually pay a subscription for each user, so check what it becomes over five years, not only in year one.' },
    { q: 'Can a Canadian business keep its accounting records in the cloud?', a: 'Yes. Section 230 of the Income Tax Act asks that records and books of account be kept at your place of business or residence in Canada, or at another place designated by the Minister. Records kept electronically must stay in an electronically readable format for the retention period. Ask the provider where the server and the backup are.' },
    { q: 'Do GST/HST records have to stay in Canada?', a: 'Section 286 of the Excise Tax Act says that, unless otherwise authorized by the Minister, a record shall be kept in Canada, in English or in French. Electronic records must stay in an electronically readable format. A provider with servers in Canada, or a full copy held at your own place of business, is the plain way to meet it.' },
    { q: 'Who reports a data breach at a cloud ERP provider in Canada?', a: 'Under PIPEDA the business does. The Office of the Privacy Commissioner of Canada treats the business as having control of personal information it sent to a processor. You report a breach with a real risk of significant harm to the Commissioner, notify the individuals as soon as feasible, and keep a record of every breach for 24 months.' },
    { q: 'What does Quebec require before personal information is stored outside the province?', a: 'Quebec\'s privacy regulator says a privacy impact assessment is required before personal information is communicated outside Quebec, or entrusted to a person or body outside Quebec to keep or use for you. It weighs sensitivity, purpose, protection measures and the legal framework of the destination. The transfer also needs a written agreement.' },
    { q: 'How much does cloud ERP software cost over five years?', a: 'It depends on four numbers: users, the fee per user each month, the yearly price rise and the users you add. As an example only, 10 users at 100 dollars a month, a 5% yearly rise and two new users a year comes to 94,123 dollars over five years. Year five alone is 26,255 dollars, against 12,000 in year one.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/erp-software-canada/' },
    { tag: 'Guide', url: '/blog/erp-implementation-canada/' },
    { tag: 'Canada', url: '/ca/erp/', title: 'Custom ERP for Canadian business' },
    { tag: 'Service', url: '/erp-software/', title: 'ERP software built around your business' },
    { tag: 'Live demo', url: '/demo/hotel-management-software/', title: 'Try the hotel management software demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'Justice Laws Website, Government of Canada: Income Tax Act, section 230, records and books', url: 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-230.html' },
    { label: 'Justice Laws Website, Government of Canada: Excise Tax Act, section 286, keeping books and records', url: 'https://laws-lois.justice.gc.ca/eng/acts/E-15/section-286.html' },
    { label: 'Justice Laws Website, Government of Canada: Personal Information Protection and Electronic Documents Act, sections 10.1 and 10.3 and Schedule 1', url: 'https://laws-lois.justice.gc.ca/eng/acts/P-8.6/FullText.html' },
    { label: 'Justice Laws Website, Government of Canada: Breach of Security Safeguards Regulations (SOR/2018-64)', url: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2018-64/FullText.html' },
    { label: 'Office of the Privacy Commissioner of Canada: What you need to know about mandatory reporting of breaches of security safeguards', url: 'https://www.priv.gc.ca/en/privacy-topics/business-privacy/breaches-and-safeguards/privacy-breaches-at-your-business/gd_pb_201810/' },
    { label: 'Commission d\'accès à l\'information du Québec: Réaliser une évaluation des facteurs relatifs à la vie privée, guide d\'accompagnement, version 3.1, April 2024 (in French)', url: 'https://www.cai.gouv.qc.ca/uploads/pdfs/CAI_GU_EFVP.pdf' },
    { label: 'Canadian Centre for Cyber Security: Tips for backing up your information (ITSAP.40.002)', url: 'https://www.cyber.gc.ca/en/guidance/tips-backing-your-information-itsap40002' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software development company ourselves, with the help of AI tools. The pictures are AI-made. The tax and privacy rules come from the consolidated federal Acts and Regulations published by the Department of Justice Canada, the reading of who reports a breach from the Office of the Privacy Commissioner of Canada, the Quebec rule from the guide of the Commission d\'accès à l\'information, and the backup rule from the Canadian Centre for Cyber Security. This is general information, not legal or tax advice, so check your own case with your accountant and a privacy lawyer. Checked on 29 December 2026.',
};
