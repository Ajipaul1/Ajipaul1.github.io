'use strict';
// Target: "web development company" (4,400 a month, difficulty 38) and "website development company" (2,400, difficulty 37) in the UK,
// numbers of 8 Dec 2026 from the owner's keyword research. UK website set, page 4 of 4. Plan shown 16 Dec 2026.
// Angle: the telephone. Every call a customer makes twice is a screen that is missing. When does a website become a web app with a login?
// Not repeated here: copyright, accessibility and choosing a company (page 1), service order (page 2), checkout rules (page 3).
// ICO, GOV.UK and NCSC pages read on 16 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/web-development-company-uk/';

const C = [
  ['"Are you open on Monday?"', 'page', 'Opening hours at the top of the page'],
  ['"What does it cost, roughly?"', 'page', 'A page with prices or honest ranges'],
  ['"Can I come on Thursday at three?"', 'tool', 'A calendar that shows free times and books them'],
  ['"Do you have it in stock?"', 'tool', 'Live stock, read from the system you already use'],
  ['"Where is my order?"', 'login', 'A progress page for each order'],
  ['"Can you send me that invoice again?"', 'login', 'All papers of a customer in one place'],
  ['"Which version did we agree?"', 'login', 'Approvals with name, date and version'],
  ['"Can my colleague see it too?"', 'login', 'Several people per customer, each with their own rights'],
  ['"Same as last month, please."', 'login', 'Repeat an earlier order with one click'],
];
const TOOL = `
<style>
.calls{ border:1px solid var(--line); border-radius:18px; overflow:hidden; margin:22px 0 10px; display:grid; grid-template-columns:1fr; }
@media (min-width:860px){ .calls{ grid-template-columns:1fr 1fr; } }
.calls-l{ background:#fff; padding:22px; } .calls-l > strong{ display:block; font-size:1.1rem; margin-bottom:14px; }
.calls-l button{ display:block; width:100%; min-height:48px; margin-top:8px; padding:10px 16px; text-align:left; font:inherit; line-height:1.35; border:1.5px solid #63707f; border-radius:20px 20px 20px 4px; background:#fff; color:#0B2036; cursor:pointer; }
.calls-l button[aria-pressed=true]{ background:#0B5A66; border-color:#0B5A66; color:#fff; } .calls-l button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.calls-r{ background:#FBEFE3; color:#3a2413; padding:24px; line-height:1.45; } .calls-r b.t{ display:block; font-size:1.45rem; line-height:1.2; color:#3a1d08; } .calls-r p{ margin:10px 0 0; } .calls-r ul{ margin:6px 0 0; padding-left:1.15em; } .calls-r h4{ margin:16px 0 0; font-size:1rem; color:#8A3208; }
</style>
<div class="calls" id="calls">
  <div class="calls-l"><strong>What do people ring you about? Tap every one you heard this week.</strong>${C.map(([q], i) => `<button type="button" data-i="${i}" aria-pressed="false">${q}</button>`).join('')}</div>
  <div class="calls-r" id="calls-r" aria-live="polite"><b class="t">Nobody rang?</b><p>Then look in the inbox. The same questions live there.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('calls'), out = document.getElementById('calls-r'), C = ${JSON.stringify(C.map((x) => [x[1], x[2]]))}, on = {}, first = out.innerHTML;
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return; var i = b.dataset.i; if (on[i]) delete on[i]; else on[i] = 1; b.setAttribute('aria-pressed', !!on[i]);
    var g = { page: [], tool: [], login: [] }; Object.keys(on).forEach(function (k) { g[C[k][0]].push(C[k][1]); });
    var l = g.login.length, t = g.tool.length; if (!Object.keys(on).length) { out.innerHTML = first; return; }
    var part = function (h, x) { return x.length ? '<h4>' + h + '</h4><ul>' + x.map(function (y) { return '<li>' + y + '</li>'; }).join('') + '</ul>' : ''; };
    out.innerHTML = '<b class="t">' + (l >= 2 ? 'You need a web app.' : l ? 'A website, with one private page.' : t ? 'A website, connected to your systems.' : 'A good website is enough.') + '</b><p>' + (l >= 2 ? 'Customers want to see their own things. Build the first screen for the call you hear most, and let ten customers use it before you build the second.' : l ? 'One thing needs a login. Build only that page, with a proper login from the first day. It is easy to grow later.' : t ? 'No customer login yet. The site has to read from your calendar or your stock, so ask early which connections those systems offer.' : 'Keep your money. These answers belong in plain words on the page, where Google and AI assistants can read them too.') + '</p>' + part('On a normal page', g.page) + part('Connected to your systems', g.tool) + part('Behind a login', g.login);
  });
})();
</script>`;

module.exports = {
  url: '/blog/web-development-company-uk/',
  title: 'Web Development Company UK: Website or Web App?',
  description: 'Hiring a web development company in the UK? Website or web app, and what to sign first. Get a written plan with a price before you commit.',
  h1: 'Web development company in the UK: do you need a website or a web app?',
  lede: 'A website tells people who you are. A web app lets them do something without ringing you. Many companies order one and discover, six months later, that they wanted the other. Your telephone knows the answer already. Listen to it for a week.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web development company in the UK: a yacht builder runs along the quay with two customers in front of a yacht with crimson sails.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is the difference between a website and a web app?', 'How should customers log in safely?', 'Can a developer outside the UK work with our customer data?', 'What should the first version contain?'],
  llms: 'How to brief a web development company in the UK: the difference between a website, a connected website and a web app, a tool that sorts the phone calls you get into pages, connections and logins, passkeys as the NCSC recommended default for consumers (April 2026), the data contract and the restricted transfer rule when a developer outside the UK can see personal data, how to build one screen first, five questions for developers, and three sample screens of a made-up Southampton yacht builder whose buyer follows the build from Dubai',

  hubPic: { src: IMG + 'wdu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wdu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of classic yachts with crimson sails racing past white chalk cliffs at sunrise, with dolphins leaping in front of them.',
    caption: 'An AI-made picture. What Nell builds is easy to love. What her buyer could see of it from Dubai was, until now, a telephone.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Hire a web development company in the UK when customers need to do something on your site, not just read it. If they ask general questions, a good website is enough. If they book times or check stock, the website has to be connected to your systems. If they want to see their own orders, papers or progress, you need a web app with a login. Build one screen first, for the call you hear most. Agree the security, the data contract and the handover in writing before any work starts.</p>`,

  sections: [
    {
      id: 'difference', toc: 'Website or web app', h2: 'What is the difference between a website and a web app?',
      html: `
<p>Forget the technology for a moment. Ask who sees what.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What you build</th><th scope="col">What the customer sees</th><th scope="col" class="us">What changes in your office</th></tr></thead>
<tbody>
<tr><th scope="row">A website</th><td>The same pages as everybody else</td><td class="us">Fewer questions about hours, prices and places</td></tr>
<tr><th scope="row">A connected website</th><td>The same pages, with live answers: free times, stock</td><td class="us">Nobody copies bookings from one screen to another</td></tr>
<tr><th scope="row">A web app</th><td>Their own orders, papers and messages, after a login</td><td class="us">The customer helps themselves at eleven at night</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Each step down the table asks for more care. A public page that breaks is embarrassing. A login that shows one customer the papers of another is a serious matter. That is why the same company may be right for the first line and wrong for the third.</p>`,
    },
    {
      id: 'phone', toc: 'Listen to the phone', h2: 'What does your telephone say you should build?',
      html: `
${TOOL}
<p>Put a sheet of paper beside the phone for one week and make a mark for each question. It is the cheapest research in the country, and a better brief than any list of wishes. Your taps here stay in your browser.</p>`,
    },
    {
      id: 'login', toc: 'A safe login', h2: 'How should customers log in?',
      html: `
<p>For years the answer was a password with a capital letter and a sign. In April 2026 the National Cyber Security Centre said something new: passkeys should be the default way for consumers to log in. With a passkey, people open the door with the same finger, face or code that unlocks their phone. There is no word to forget, and nothing to type into a false website.</p>
<p>Not every customer is ready. So ask your developer for this set:</p>
<ul class="rwx-checks">
<li><strong>Passkeys first</strong><span>Offered on the first visit, in one friendly sentence.</span></li>
<li><strong>A second way in</strong><span>For people with older phones. If that is a password, add another check on top of it.</span></li>
<li><strong>Rights by person</strong><span>The buyer approves. The bookkeeper sees invoices. Neither sees the other customers.</span></li>
<li><strong>A diary</strong><span>Who opened, changed or approved what, and when. You will need it on a bad day.</span></li>
<li><strong>A test with a stranger's number</strong><span>Log in as customer A and change the number in the address to customer B. The only right answer is a closed door.</span></li>
</ul>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a yacht in Southampton, a buyer in Dubai',
      html: `
<p>Demo Fairlead Yachts is a boatyard that we invented. Nell builds four wooden yachts a year, by hand. Her buyer, Omar, lives in Dubai and has paid for something he cannot see. So he rings. He is polite about it, and he rings every second day. Here is the private page that gave both of them their evenings back. Every screen says SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wdu-desk.webp" alt="Sample buyer page of a made-up yacht builder: a drawing of the yacht where finished parts are coloured and the mast and sails are still dashed lines, with three answers below." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wdu-tab.webp" alt="Sample screen for the boatyard on a tablet: four yachts, what each one waits for, and whose turn it is." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wdu-phone.webp" alt="Sample phone screen for the buyer: three reds for the sails, crimson is the largest, and one button to approve it." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The yacht is drawn in as it gets built: finished parts have colour, the rest is a dashed line. The red box is the only thing the buyer has to do.</figcaption>
</figure>
<p>Look at what is not there: no dashboard with twelve coloured charts. A buyer has three questions. What did you do this week? What do you need from me? When do we sail? The page answers those, in that order, and then it stops.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wdu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-development-company-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Website or web app? Four things to settle before you pay a developer, in 15 seconds: who sees what, your most asked question, one screen first, and passkeys instead of passwords. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'data', toc: 'Customer data', h2: 'What must be agreed before a developer sees customer data?',
      html: `
<p>As soon as a developer can open your customers' details, data protection law comes to the table. If they handle that data for you, the Information Commissioner's Office lists what the contract must contain. In plain words:</p>
<ul>
<li>They only do what you have told them in writing. An email counts.</li>
<li>Everybody who can see the data has promised to keep it private.</li>
<li>They protect it properly, and help you when a customer asks for their data.</li>
<li>They ask before they bring in another company.</li>
<li>At the end they delete it or give it back. You choose which.</li>
<li>You may check all of this.</li>
</ul>
<p><strong>Is the developer outside the UK? We are, so we say it openly.</strong> Giving a separate company abroad access to personal data can be a "restricted transfer". It then needs a legal basis, such as approved contract terms, and the responsibility is yours. The simplest answer is a technical one: build and test with made-up customers, and keep the real ones in your own hosting account, where you decide who gets a key. Ask your data protection adviser to confirm it for your case.</p>`,
    },
    {
      id: 'one-screen', toc: 'One screen first', h2: 'What should the first version contain?',
      html: `
<p>One screen, for one call. Then people. Then the next screen.</p>
<ol class="rwx-steps">
<li><strong>Choose the call.</strong> The one with the most marks on your sheet of paper.</li>
<li><strong>Draw the answer.</strong> By hand, on paper, with the person who answers the phone today.</li>
<li><strong>Build that screen, with made-up customers.</strong> Click through it every week. No long silence, and no grand unveiling.</li>
<li><strong>Invite ten real customers.</strong> Friendly ones, and one who always complains. They are the most useful.</li>
<li><strong>Count the calls again.</strong> If that question still comes, the screen is wrong, not the customer.</li>
<li><strong>Only now, choose the second screen.</strong></li>
</ol>
<p>A list of forty functions has to be paid for forty times, and some of those screens will never be opened. Nobody knows in advance which ones.</p>`,
    },
    {
      id: 'ask', toc: 'Questions to ask', h2: 'What should you ask a website development company?',
      html: `
<ol class="rwx-checks">
<li><strong>"Show us an app you built, from the side of the office."</strong><span>Everyone shows the pretty side. Your team will live on the other one.</span></li>
<li><strong>"How does our accounts program talk to it?"</strong><span>A good answer includes what happens when that program is not reachable.</span></li>
<li><strong>"When did you last bring a system back from a backup?"</strong><span>Not "do you make backups". When did you last use one.</span></li>
<li><strong>"What do you do if a customer sees the wrong data?"</strong><span>You want calm, steps and names.</span></li>
<li><strong>"Could another developer take over next year?"</strong><span>Ask which papers they would hand over, and see an example.</span></li>
</ol>
<p>Who owns the finished work, and the UK rules for every company website, are in our guide to <a href="/blog/web-design-company-uk/">choosing a web design company in the UK</a>. If people will pay on your site, read <a href="/blog/ecommerce-website-development-company-uk/">how to plan an online shop from the pay button</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we build', h2: 'Web development with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. Business systems with logins, orders, stock and invoices are our everyday work, so the third line of the table above is where we feel at home. You do not have to believe it. Open our <a href="/demo/">live demos</a>, make a booking, send a quote, and look at it from the side of the office.</p>
<p>We would like to see your sheet of paper with the marks. From it we write a short plan: the first screen, what it must connect to, who may see what, and what we would leave out. If the answer is "a good website is enough", we will say that. Then you have a trusted partner and a smaller bill.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'What do people ring you about?', text: 'Write down the three questions you hear most and send them by email or WhatsApp. We reply with the first screen we would build.' },

  faq: [
    { q: 'What does a web development company do?', a: 'It builds the working part of a website: connections to your calendar, stock or accounts, customer logins, forms that save to a system, and the screens your team uses. Many also design the pages. Ask to see both sides.' },
    { q: 'What is the difference between a website and a web app?', a: 'A website shows everybody the same pages. A web app shows each customer their own information after a login and lets them do something with it, such as approve, book or order again.' },
    { q: 'Is a web app the same as a mobile app?', a: 'No. A web app opens in the browser on any phone or computer, with nothing to install. A mobile app comes from an app store. For most customer logins, a web app is the simpler first step.' },
    { q: 'What is the safest way for customers to log in?', a: 'The National Cyber Security Centre said in April 2026 that passkeys should be the default for consumers. People use the finger, face or code that unlocks their phone. Offer a second way in for customers whose devices do not support it.' },
    { q: 'Can a developer outside the UK build our system?', a: 'Yes. If that company can see personal data of your customers, UK rules on international transfers may apply, and you need a suitable contract. Building and testing with made-up data, and keeping real data in your own hosting account, makes it much simpler.' },
    { q: 'How do we start a web app without a huge project?', a: 'Pick the question customers ask most, build one screen that answers it, and invite ten of them. Count the calls again. Then decide about the second screen.' },
    { q: 'Is Demo Fairlead Yachts a real company?', a: 'No. We invented the boatyard, the yacht and the people for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Website or web app? Four things to settle first, in 15 seconds',
    description: 'A 15-second film with four things to settle before you pay a web developer: ask who sees what, count your phone calls for a week, build one screen first, and use passkeys instead of passwords.',
    src: '/assets/videos/blog/web-development-company-uk.mp4',
    poster: IMG + 'wdu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T12:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/web-design-company-uk/' },
    { tag: 'Guide', url: '/blog/web-design-services-uk/' },
    { tag: 'Guide', url: '/blog/ecommerce-website-development-company-uk/' },
    { tag: 'Guide', url: '/blog/web-development-company-canada/' },
    { tag: 'Service', url: '/uk/website-development/', title: 'Website development for UK businesses' },
    { tag: 'Live demo', url: '/demo/', title: 'Open our live demos' },
  ],

  sources: [
    { label: 'Information Commissioner\'s Office: What needs to be included in the contract?', url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/what-needs-to-be-included-in-the-contract/' },
    { label: 'Information Commissioner\'s Office: International transfers, a guide', url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/international-transfers-a-guide/' },
    { label: 'National Cyber Security Centre: Authentication methods, choosing the right type', url: 'https://www.ncsc.gov.uk/guidance/authentication-methods-choosing-the-right-type' },
    { label: 'National Cyber Security Centre: Passkeys are the future (April 2026)', url: 'https://www.ncsc.gov.uk/news/ncsc-leave-passwords-in-the-past-passkeys-are-the-future' },
    { label: 'GOV.UK: Data protection and your business', url: 'https://www.gov.uk/data-protection-your-business' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web development and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Fairlead Yachts is invented. This is general information, not legal advice for your case. Checked on 16 December 2026.',
};
