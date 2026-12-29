'use strict';
// Target: "digital marketing agency" in the UAE (3.6K searches a month, difficulty 40), numbers from the owner's keyword research.
// UAE set 3. Angle: an agency sells many channels and a small business needs one or two first. Five channels (search with
// AI answers, paid ads, social media, email, WhatsApp): what each is good for, what the client owns afterwards, what to check
// in a proposal, and the UAE rules that touch them: marketing calls (Cabinet Resolutions No. 56 and 57 of 2024), paid promotion
// by individuals on social media (Advertiser Permit, National Media Authority) and personal data (Federal Decree-Law No. 45 of 2021).
// Tool: a "first channel" picker with four questions. Not repeated here: what SEO services include, agency proofs, "top 10"
// lists, the agreement and the first 90 days (sister pages of the same day), the SEO menu picker (seo-services-uk) and the
// website rules (web-design-services-uae, linked once).
// Read on 28 Dec 2026 at u.ae, assets.u.ae (the PDF of Resolution No. 57), nma.gov.ae (where uaemc.gov.ae now leads) and
// support.google.com. uaelegislation.gov.ae answered 403, so the full text of Resolution No. 56 was not read and the page says so.
// No competitor names. Nothing here says which channels TechAuditPros runs beyond SEO, AEO and GEO, websites and software.
const IMG = '/assets/images/blog/digital-marketing-agency-uae/';

const CH = { S: 'Search: SEO and AI answers', P: 'Paid ads', M: 'Social media', E: 'Email', W: 'WhatsApp' };
const SHORT = { S: 'search', P: 'paid ads', M: 'social media', E: 'email', W: 'WhatsApp' };
const ASK = [
  ['h', 'How do customers find a business like yours?', [['s', 'They search when they need it'], ['v', 'They see it and want it'], ['r', 'Somebody recommends it']]],
  ['u', 'How soon do you need new enquiries?', [['n', 'Now'], ['b', 'We can build steadily']]],
  ['l', 'Do you hold a list of customers?', [['y', 'Yes, and they agreed to hear from us'], ['u', 'Yes, but nobody was asked'], ['z', 'Not yet']]],
  ['m', 'What can you put in every week?', [['m', 'Money for adverts'], ['t', 'A person\'s time'], ['b', 'A little of both'], ['l', 'Very little of either']]],
];
// The whole logic of the picker. It is written into the page as it stands, so: no line comments, a semicolon after every statement.
function pick(a) {
  var s = { S: 0, P: 0, M: 0, E: 0, W: 0 };
  var why = {
    S: 'Almost everybody looks at a website before they call, so yours has to answer them.',
    P: 'An advert puts you in front of chosen people while you pay for it.',
    M: 'Regular pictures and short films keep you in mind between visits.',
    E: 'A short, useful note now and then brings past customers back.',
    W: 'A quick answer by message turns a question into a booking.'
  };
  var wait = {
    S: 'Keep the website correct and easy to read. Deeper search work can follow.',
    P: 'Add adverts when the page they lead to already turns visitors into enquiries.',
    M: 'Keep the page tidy and current. Grow it when the first two channels run well.',
    E: 'Collect addresses with a clear yes now, and write when you have something to say.',
    W: 'Answer the messages that come in. Sending to a list can wait.'
  };
  var noMoney = 'No money is set aside for adverts yet, and an advert stops the day the budget does.';
  var noTime = 'Posting well takes a person\u2019s time every week. Wait until somebody has it.';
  if (a.h === 's') { s.S += 4; s.P += 2; why.S = 'Your customers search when they need you, so the pages that answer them come first.'; why.P = 'Your customers search, so an advert beside those searches reaches people who are already looking.'; }
  if (a.h === 'v') { s.M += 4; s.P += 2; why.M = 'People want what you sell once they see it, so show it where they already look.'; why.P = 'What you sell is bought by eye, so an advert with a good picture reaches new people.'; }
  if (a.h === 'r') { s.W += 3; s.E += 2; s.S += 2; s.M += 1; why.S = 'A recommended name gets looked up, so the pages people land on have to be right.'; why.W = 'You grow by recommendation, and a message is the easiest thing to pass on.'; }
  if (a.u === 'n') { s.P += 3; why.P = 'You need enquiries now. An advert shows while you pay for it, and stops when you stop.'; }
  if (a.u === 'b') { s.S += 2; s.M += 1; s.E += 1; if (a.h === 'v') { why.S = 'You can build steadily, and pages on your own website stay yours.'; } }
  if (a.l === 'y') {
    s.W += 3; s.E += 3;
    why.W = a.h === 'r' ? 'You grow by recommendation and your customers said yes to messages. Make booking, and passing your name on, easy.' : 'You hold numbers with a clear yes. Reminders and quick answers bring people back.';
    why.E = 'The people on your list agreed to hear from you. A short, useful note keeps them close.';
    wait.W = 'Your list is ready. Add reminders by message when the first two channels run well.';
    wait.E = 'Your list is ready. Add a short monthly note when the first two channels run well.';
  }
  if (a.l === 'u') {
    s.E -= 1;
    why.W = 'You hold numbers, but nobody was asked. Ask each person for a clear yes, then message only those who give it.';
    why.E = 'You hold addresses, but nobody was asked. Ask each person for a clear yes, then write only to those who give it.';
    wait.W = 'Nobody on your list was asked. Get a clear yes before the first message.';
    wait.E = 'Nobody on your list was asked. Get a clear yes before the first email.';
  }
  if (a.l === 'z') {
    s.W -= 1; s.E -= 2;
    why.W = 'There is no list yet, so begin one: ask each customer for a clear yes before you save a number.';
    why.E = 'There is no list yet, so begin one: ask for an address and a clear yes at every sale.';
    wait.W = 'No list yet. Reply to people who write to you, and start asking for a clear yes.';
    wait.E = 'No list yet. Start collecting addresses with a clear yes.';
  }
  if (a.m === 'm') { s.P += 3; s.M -= 1; wait.M = noTime; if (a.u !== 'n') { why.P = 'You have money set aside for adverts. Start small, in an account that is in your name.'; } }
  if (a.m === 't') { s.M += 2; s.S += 1; s.W += 1; s.P -= 9; wait.P = noMoney; if (a.h !== 'v') { why.M = 'You have a person with time each week, and social media lives on regular posts.'; } }
  if (a.m === 'b') { s.P += 2; s.M += 1; s.S += 1; }
  if (a.m === 'l') { s.P -= 9; s.M -= 2; s.S += 2; wait.P = noMoney; wait.M = noTime; why.M = 'Start small: one honest post a week, by the same person, on the same day.'; if (a.h === 'v') { why.S = 'It asks the least of you each week, and the pages stay yours.'; } }
  var tie = ['S', 'W', 'M', 'E', 'P'];
  var order = tie.slice().sort(function (x, y) { return s[y] - s[x] || tie.indexOf(x) - tie.indexOf(y); });
  var lead = 'One channel to run properly, and a second to add when the first runs well.';
  if (a.u === 'n' && s.P < 0) { lead = 'You need enquiries now, but no money is set aside for adverts. So put the effort where it stays.'; }
  if (a.u === 'n' && order[0] === 'P') { lead = 'Adverts first, because you need enquiries now. The second channel is the one you keep.'; }
  return { order: order, why: why, wait: wait, lead: lead };
}
const TOOL = `
<style>
.fch{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.fch-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .fch-q b{ display:block; margin-bottom:10px; }
.fch-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .fch-o{ grid-template-columns:repeat(3,1fr); } .fch-o.fch-2{ grid-template-columns:repeat(2,1fr); } }
.fch-o button{ min-height:52px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.fch-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .fch-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.fch-r{ padding:22px; background:#0E2A4A; color:#dbe6ef; line-height:1.5; } .fch-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.fch-r p{ margin:10px 0 0; } .fch-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.fch-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#1B4674; color:#fff; } .fch-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#FFC9BE; margin-bottom:2px; }
.fch-r ol li.fch-w{ background:#14365B; color:#dbe6ef; } .fch-r ol li.fch-w span{ color:#b9c9d8; }
.fch-r p.fch-f{ padding-top:12px; border-top:1px solid #2b506e; } .fch-r p.fch-f strong{ color:#fff; }
</style>
<div class="fch" id="fch">
${ASK.map(([g, q, o]) => `  <div class="fch-q"><b id="fch-${g}">${q}</b><div class="fch-o${o.length % 2 ? '' : ' fch-2'}" role="group" aria-labelledby="fch-${g}">${o.map(([k, t]) => `<button type="button" data-g="${g}" data-k="${k}" aria-pressed="false">${t}</button>`).join('')}</div></div>`).join('\n')}
  <div class="fch-r" id="fch-r" aria-live="polite"><b class="t">Four answers, one starting point.</b><p>Choose one in every row. The result names your first channel, your second, and what can wait.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('fch'), out = document.getElementById('fch-r'), C = ${JSON.stringify(CH)}, N = ${JSON.stringify(SHORT)}, a = {};
  var pick = ${pick.toString()};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var left = 4 - Object.keys(a).length;
    if (left) { out.innerHTML = '<b class="t">' + (left === 1 ? 'One more answer.' : left + ' more answers.') + '</b><p>Choose one in every row.</p>'; return; }
    var r = pick(a), o = r.order, L = ['First', 'Second', 'Later', 'Later', 'Later'];
    out.innerHTML = '<b class="t">Start with ' + N[o[0]] + '. Add ' + N[o[1]] + ' second.</b><p>' + r.lead + '</p><ol>' + o.map(function (c, i) { return '<li' + (i > 1 ? ' class="fch-w"' : '') + '><span>' + L[i] + '</span><strong>' + C[c] + '.</strong> ' + (i > 1 ? r.wait[c] : r.why[c]) + '</li>'; }).join('') + '</ol><p class="fch-f"><strong>Before you sign:</strong> ask whose name each account will be in. The right answer is yours.</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/digital-marketing-agency-uae/',
  title: 'Digital Marketing Agency UAE: Which Channel First?',
  description: 'A digital marketing agency in the UAE sells many channels. Pick your first one or two. Start with a 2-week trial of real SEO work.',
  h1: 'Digital marketing agency in the UAE: which channel comes first?',
  lede: 'A digital marketing agency in the UAE will offer you search, adverts, social media, email and WhatsApp in one package. A small business does not need all five at once. It needs one or two, chosen on purpose, and it should know what stays in its hands when the invoices stop. This guide takes the package apart, with the UAE rules beside the channels they touch.',
  datePublished: '2026-12-28',
  region: 'United Arab Emirates',
  hreflang: 'en-ae',
  locale: 'en_AE',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Digital marketing agency in the UAE: a founder in a navy suit and a coral pink scarf runs along a Ras Al Khaimah beach at golden hour.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Which marketing channel should we start with?', 'What hours are marketing calls allowed in the UAE?', 'Do creators need a permit in the UAE?', 'Who should own our advert account?'],
  llms: 'How a small business in the UAE should buy from a digital marketing agency: five channels (search with SEO and AI answers, paid ads, social media, email, WhatsApp) compared by what each is best for, what the client owns afterwards and what to check in a proposal; a picker that names the first channel, the second and what can wait from four answers; what Google\'s third-party policy makes an agency tell an advertiser (a separate account, the customer ID, the exact advert cost, the management fee in writing); the UAE rules read at source on 28 December 2026: Cabinet Resolutions No. 56 and 57 of 2024 on telemarketing (marketing calls only from 9:00 am to 6:00 pm, the DNCR register, company fines from 10,000 to 150,000 dirhams), the National Media Authority\'s Advertiser Permit for individuals who advertise on social media, and consent under Federal Decree-Law No. 45 of 2021; seven questions for an agency; and three sample screens for a made-up yoga studio in Ras Al Khaimah',

  hubPic: { src: IMG + 'dma-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'dma-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in a tailored navy trouser suit and a coral pink silk scarf running towards the camera on the wet sand of a wide, empty beach in Ras Al Khaimah at golden hour, with rugged mountains far behind her.',
    caption: 'An AI-made picture. One runner, one direction. Marketing for a small business starts the same way: with one channel, chosen on purpose.' },

  answerHtml: `
<p><span class="tag">Short answer</span>A digital marketing agency in the UAE sells five main channels: search (SEO and AI answers), paid ads, social media, email and WhatsApp. A small business should start with one or two: the channel its customers already use to find it, and one it still owns when the invoices stop. Keep every account in your own name. UAE telemarketing rules penalise marketing calls outside 9:00 am to 6:00 pm, individuals who advertise on social media need a permit, and the data protection law starts from consent.</p>`,

  sections: [
    {
      id: 'channels', toc: 'The five channels', h2: 'What does a digital marketing agency in the UAE sell?',
      html: `
<p>Most proposals arrive as a package: five channels, one monthly figure. Take it apart. Each channel is good at one thing, leaves you with something different, and needs its own check.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Channel</th><th scope="col">Best for</th><th scope="col" class="us">What you own afterwards</th><th scope="col">What to check in a proposal</th></tr></thead>
<tbody>
<tr><th scope="row">Search: SEO and AI answers</th><td>People who are already looking for what you sell</td><td class="us">The pages, on your own website, and the search history in your own account</td><td>A dated list of the pages to be changed. No promised position</td></tr>
<tr><th scope="row">Paid ads</th><td>Being shown to chosen searches or audiences while you pay</td><td class="us">The advert account and its history, if it is in your name. The showing stops with the spending</td><td>Your own account, the advert spend shown apart from the fee, and a monthly report</td></tr>
<tr><th scope="row">Social media</th><td>Things people want once they see them: food, classes, places</td><td class="us">The page, the pictures and the films. The audience stays on the platform</td><td>Who posts, who answers, whose login. A permit number for anybody paid to promote you</td></tr>
<tr><th scope="row">Email</th><td>People who have already bought or asked</td><td class="us">The list and the record of each yes. Both move with you to any tool</td><td>Where the list is kept, how consent was recorded and how a person leaves</td></tr>
<tr><th scope="row">WhatsApp</th><td>Quick answers and repeat bookings</td><td class="us">The business number, the contacts and their consent</td><td>Which number is used, who replies and how people stop the messages</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Read the third column twice. Adverts and social media rent you attention. Search, email and WhatsApp leave something in your hands: pages, a list, a number people have saved. Neither kind is wrong, but know which one you are buying. If the website itself is the weak point, begin with our guide to <a href="/blog/web-design-services-uae/">what a UAE business website must include</a>.</p>`,
    },
    {
      id: 'first-channel', toc: 'Your first channel', h2: 'Which channel should a small UAE business start with?',
      html: `
${TOOL}
<p>The picker sells nothing, and your answers stay in your browser. It follows three plain ideas: go where your customers already look, never message people who were not asked, and start no adverts without money set aside.</p>`,
    },
    {
      id: 'adverts', toc: 'When an agency runs your adverts', h2: 'What must an agency tell you when it runs your adverts?',
      html: `
<p>Google writes rules for agencies that buy its advertising for clients. It calls them third parties, and its <a href="https://support.google.com/adspolicy/answer/6086450?hl=en-GB" rel="noopener">third-party policy</a> is public. If a proposal includes Google Ads, hold it against these five points.</p>
<ul class="rwx-checks">
<li><strong>An account of your own</strong><span>Google requires a separate account for each advertiser, so your results are never mixed with another firm's.</span></li>
<li><strong>Your customer ID, when you ask</strong><span>With that number you can contact Google directly about your account.</span></li>
<li><strong>The real advert cost</strong><span>When an agency shares cost figures, it reports the exact amount Google charged, without its own fee inside it.</span></li>
<li><strong>The fee, in writing</strong><span>A management fee has to be made known in writing before the first sale, and shown on invoices.</span></li>
<li><strong>No promise nobody can keep</strong><span>The policy forbids guaranteeing top placement on Google and offering unlimited clicks.</span></li>
</ul>
<p>Where Google's terms call for a monthly report, it has to show costs, clicks and impressions (how often the adverts were shown). An agency may also meet that duty by letting you sign in to the account yourself, so ask for that. Agencies that mostly serve small and mid-size budgets must also give every customer Google's guide to working with third parties.</p>
<p>We did not read other platforms' rules for this guide. The same habits serve you there: your account, your name, the spend shown apart from the fee.</p>`,
    },
    {
      id: 'uae-rules', toc: 'The UAE rules', h2: 'Which UAE rules touch marketing calls, paid promotion and personal data?',
      html: `
<p>Three sets of rules meet these channels. We read each at its official source on 28 December 2026, and we say where our reading stopped.</p>
<h3>Marketing calls</h3>
<p>Some agencies offer to phone your leads. Cabinet Resolution No. 56 of 2024, the Telemarketing Regulations, covers that. The <a href="https://u.ae/en/information-and-services/justice-safety-and-the-law/consumer-protection" rel="noopener">UAE Government portal</a> says it aims to reduce unwanted marketing calls and keep companies to set channels and times. A second text, Cabinet Resolution No. 57 of 2024, issued on 10 June 2024, lists what is penalised. For a company, the list includes:</p>
<ul class="rwx-checks">
<li><strong>Calling without approval</strong><span>Telemarketing needs prior approval from the competent authority.</span></li>
<li><strong>Calling outside 9:00 am to 6:00 pm</strong><span>The period the resolution names for marketing calls.</span></li>
<li><strong>Calling a number on the DNCR</strong><span>The register of consumers who are not to receive such calls.</span></li>
<li><strong>Calling again</strong><span>After a refusal, or more than once a day and twice a week when nobody answers.</span></li>
<li><strong>Not saying who is calling, and why</strong><span>Both are stated at the start of the call.</span></li>
<li><strong>Using the wrong number</strong><span>Calls come from numbers registered under the company's commercial licence.</span></li>
</ul>
<p>Company fines in the table run from 10,000 to 150,000 dirhams, and heavier penalties include suspending the activity and cancelling the licence. A private person who makes marketing calls from a number in that person's own name can be fined too, 5,000 dirhams the first time. The table speaks of phone calls. We could not open the full text of Resolution No. 56 today, so we do not say whether it also reaches text or WhatsApp messages.</p>
<h3>Paid promotion on social media</h3>
<p>If you pay a creator to show your business, a rule applies to that person. The National Media Authority says an <a href="https://www.nma.gov.ae/en/who-we-are/initiatives/advertiser-permit" rel="noopener">Advertiser Permit</a> is required for individuals who advertise on social media, "whether for financial compensation or not". It lasts one year for citizens and residents and three months for visitors, and can be renewed. Permit holders must display the permit number on their accounts. Individuals who advertise their own products or services, or those of a company they own, through personal accounts are exempt.</p>
<p>So the check is short: find the permit number on the account before you pay. The Authority's page speaks about individuals and does not say how a company's own page is treated, so ask the Authority if that matters to you.</p>
<h3>Personal data: email and WhatsApp lists</h3>
<p>The Personal Data Protection Law, Federal Decree-Law No. 45 of 2021, came into force on 2 January 2022. In the <a href="https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws" rel="noopener">Government portal's summary</a>, it prohibits processing personal data without the owner's consent, apart from some cases, and lets people ask for their data to be corrected and for processing to be restricted or stopped. It also sets requirements for moving personal data across the border, which matters when an agency abroad handles your list. The same page says the consumer protection law, Federal Law No. 15 of 2020, prohibits suppliers from using consumers' data for marketing.</p>
<p>The careful reading is plain: write only to people who said yes, keep a record of the yes, and make leaving easy. How the two laws apply to your list is a question for a UAE legal adviser.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a yoga studio in Ras Al Khaimah picks two channels',
      html: `
<p>Demo Sunrise Yoga Loft is a business we made up: a studio with a roof terrace in Ras Al Khaimah, between the beach and the mountains. Noor, the owner, was offered all five channels in one package. She answered the four questions first. People search for a class near them. She can build steadily. Her members said yes to messages. She has two hours a week and no money set aside for adverts. Every screen says SAMPLE, and the numbers are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}dma-desk.webp" alt="Sample channel plan for a made-up yoga studio in Ras Al Khaimah: search first, messages to members second, three channels marked for later with a reason each, and tiles for pages owned, members who said yes and accounts in the studio's name." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}dma-tab.webp" alt="Sample proposal check on a tablet: eight lines an agency proposal was held against, seven ticks and one warning about follow-up calls planned until 8 pm, corrected on Monday 11 January 2027." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}dma-phone.webp" alt="Sample message thread on a phone: the studio offers a sunrise class on Saturday 16 January 2027, a member books with one word, and a note shows the day she joined the list and how to leave it." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. Desktop: the plan, two channels chosen and three parked. Tablet: the proposal, checked line by line. Phone: a message to a member who said yes.</figcaption>
</figure>
<p>Look at what Noor left out: no adverts yet, no daily posts, no newsletter. Each has a reason and a date for looking again. The proposal check caught one thing: follow-up calls planned for the evening, outside the hours in the UAE telemarketing rules.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}dma-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/digital-marketing-agency-uae.mp4" type="video/mp4" />
  </video>
  <figcaption>Four marketing checks for UAE firms in 15 seconds: own every account, pick one channel first, ask before you message, and call only between 9 am and 6 pm. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask a digital marketing agency before you sign?',
      html: `
<p>Seven questions. A good agency answers them in the first meeting.</p>
<ol class="rwx-checks">
<li><strong>"Which one channel would you start with, and why that one?"</strong><span>"All five" means nobody has looked at your business yet.</span></li>
<li><strong>"Whose name will each account be in?"</strong><span>Yours. The agency is added as a user.</span></li>
<li><strong>"How will the advert spend and your fee appear on the invoice?"</strong><span>As two separate figures.</span></li>
<li><strong>"Who will call our leads, at what hours and from which number?"</strong><span>Listen for the approval, the hours of 9 to 6 and the DNCR check.</span></li>
<li><strong>"Does every creator you pay hold an Advertiser Permit?"</strong><span>Ask for the number, then find it on the creator's account.</span></li>
<li><strong>"Where will our customer list be kept, and how was each yes recorded?"</strong><span>In a tool you can sign in to yourself.</span></li>
<li><strong>"What do we keep if we stop next month?"</strong><span>Pages, accounts, the list and the reports. Ask for the answer in writing.</span></li>
</ol>
<p>Then ask the opposite: what do you not do? A clear "we do not do that" is worth more than a long menu. For the money side of search work, see <a href="/ae/seo-pricing/">what SEO costs in the UAE</a>.</p>`,
    },
    {
      id: 'ai-answers', toc: 'AI answers', h2: 'Where do AI answers fit among the channels?',
      html: `
<p>Inside search, not beside it. When somebody asks an AI assistant for a yoga class in Ras Al Khaimah, the answer draws on pages the assistant can read. So the work stands on the same ground as SEO: a website that states plain facts in full sentences. What you sell, where, at what hours, and how to reach you.</p>
<p>People call this work AEO and GEO: answer engine and generative engine optimisation. Be careful with anybody who sells it as a sixth channel with a secret method. Ask to see the questions your buyers really type and the pages that will answer them. Our <a href="/seo-aeo-geo/">SEO, AEO and GEO service</a> works that way.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Where does TechAuditPros fit, as a digital marketing agency for the UAE?',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the UAE, and we say so first. We work with businesses in the Emirates online, by video call, WhatsApp and email. Kochi is one and a half hours ahead of the UAE all year, because neither country changes its clocks, so nine in the morning for you is half past ten for us.</p>
<p>The work we do is SEO, AEO and GEO, websites and business software: the first row of the table above, and the ground it stands on. Your accounts stay in your name and we are added as users. Each month you receive one page listing what was done, with numbers from your own accounts. We do not write reviews and we do not promise positions.</p>
<p>The same team builds websites and business software, which you can open in our <a href="/demo/">live demos</a>. Our work for the Emirates is on the <a href="/ae/">page for UAE businesses</a>, the plain facts about us are on our <a href="/facts/">facts page</a>, and you can begin with <a href="/seo-free-trial/">two weeks of real work</a> before you decide.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your website address.', text: 'Tell us what you sell and how customers find you today. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What does a digital marketing agency do in the UAE?', a: 'It plans and runs the channels that bring customers to a business: search, paid ads, social media, email and WhatsApp. A good one starts with the one or two that suit your customers, keeps every account in your name and reports each month from those accounts.' },
    { q: 'Which marketing channel should a small business in the UAE start with?', a: 'The one your customers already use to find a business like yours. If they search, start with search. If they buy by eye, start with social media. Add adverts only when money is set aside for them, and message only people who agreed.' },
    { q: 'What hours are marketing calls allowed in the UAE?', a: 'Cabinet Resolution No. 57 of 2024 penalises marketing calls outside 9:00 am to 6:00 pm. Its list also covers calling a number on the DNCR register, calling again after a refusal, and not naming the company at the start of the call.' },
    { q: 'Do people who advertise on social media need a permit in the UAE?', a: 'Individuals do. The National Media Authority says an Advertiser Permit is required for individuals who advertise on social media, paid or not. Those who advertise their own products, or those of a company they own, through personal accounts are exempt.' },
    { q: 'Do we need consent before sending marketing emails or WhatsApp messages in the UAE?', a: 'The Personal Data Protection Law, in force since 2 January 2022, prohibits processing personal data without the owner\'s consent, apart from some cases. The consumer protection law also prohibits suppliers from using consumers\' data for marketing. Ask first, keep a record, and take legal advice for your own case.' },
    { q: 'Who should own the advert account, the agency or the business?', a: 'The business. Google\'s policy for agencies requires a separate account for each advertiser, and the agency must give you its customer ID when you ask. Open the account in your business name and add the agency as a user.' },
    { q: 'Is Demo Sunrise Yoga Loft a real business?', a: 'No. We invented the studio, its owner and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four marketing checks for UAE firms, in 15 seconds',
    description: 'A 15-second film for small businesses in the UAE with four marketing checks on screen: own every account, pick one channel first, ask before you message, and make marketing calls only between 9 am and 6 pm, the period named in the UAE telemarketing rules.',
    src: '/assets/videos/blog/digital-marketing-agency-uae.mp4',
    poster: IMG + 'dma-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-28T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/seo-services-uae/' },
    { tag: 'Guide', url: '/blog/seo-agency-dubai/' },
    { tag: 'Guide', url: '/blog/web-design-services-uae/' },
    { tag: 'Guide', url: '/blog/website-development-company-uae/' },
    { tag: 'UAE', url: '/ae/seo-pricing/', title: 'SEO pricing in the UAE' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
    { tag: 'UAE', url: '/ae/', title: 'SEO, websites and ERP for the UAE' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'UAE Government portal: Consumer protection, with the law regulating telemarketing calls', url: 'https://u.ae/en/information-and-services/justice-safety-and-the-law/consumer-protection' },
    { label: 'UAE Cabinet: Resolution No. 57 of 2024 on penalties under the Telemarketing Regulations (PDF)', url: 'https://assets.u.ae/api/public/content/40dbb909aedc4b15923d01f082e02596?v=95744554' },
    { label: 'National Media Authority: Advertiser Permit', url: 'https://www.nma.gov.ae/en/who-we-are/initiatives/advertiser-permit' },
    { label: 'UAE Government portal: Data protection laws (Federal Decree-Law No. 45 of 2021)', url: 'https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws' },
    { label: 'Google Advertising Policies Help: Google third-party policy', url: 'https://support.google.com/adspolicy/answer/6086450?hl=en-GB' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Sunrise Yoga Loft is invented, and so are the numbers on its screens. This is general information, not legal advice for your case. Checked on 28 December 2026.',
};
