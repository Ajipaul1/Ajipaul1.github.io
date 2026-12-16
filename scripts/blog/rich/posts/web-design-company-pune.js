'use strict';
// Target: "web design company in pune" (2,900 a month, difficulty 12), from the owner's keyword research of 8 Dec 2026.
// India website set, post 1 of 6. Aimed at bigger businesses (factories, builders, hospitals), as the owner asked on 15 Dec 2026.
// Pages read first (15 Dec 2026): agency directories with sponsored places, agency pages of 900 to 3,700 words, a marketplace list of prices.
// Good: portfolios, client names, reviews. Missing in all of them: who owns the domain, the Indian rules for a company website,
// the cost over three years, a tool, a story film. No competitor names. No Pune office is claimed.
// Facts: Companies (Incorporation) Rules, rule 26; PIB paper on the DPDP Rules; .IN registry questions page; MahaRERA QR order.
const IMG = '/assets/images/blog/web-design-company-pune/';

const num = (id, label, v, step) => `<label>${label}<input type="number" inputmode="numeric" min="0" step="${step}" id="${id}" value="${v}" /></label>`;
const COST = `
<style>
.tyc{ border:1px solid var(--line); border-radius:18px; padding:22px; background:var(--paper-alt); margin:22px 0 10px; }
.tyc-g{ display:grid; gap:18px; }
@media (min-width:700px){ .tyc-g{ grid-template-columns:1fr 1fr; gap:26px; } }
.tyc fieldset{ border:0; margin:0; padding:0; min-width:0; }
.tyc legend{ font-weight:700; font-size:1.1rem; padding:0 0 6px; }
.tyc label{ display:block; font-size:.95rem; margin:10px 0 0; }
.tyc input[type=number]{ display:block; width:100%; box-sizing:border-box; min-height:46px; margin-top:4px; padding:8px 12px; border:1px solid var(--line); border-radius:10px; font:inherit; font-size:1.05rem; background:#fff; color:inherit; }
.tyc-c{ display:grid; gap:6px 26px; margin-top:16px; padding-top:14px; border-top:1px solid var(--line); align-items:end; }
@media (min-width:700px){ .tyc-c{ grid-template-columns:1fr 1fr; } }
.tyc label.gst{ display:flex; gap:10px; align-items:center; min-height:46px; margin:0; cursor:pointer; }
.tyc .gst input{ width:21px; height:21px; margin:0; accent-color:#D9531E; flex:none; }
.tyc-r{ margin-top:18px; padding:16px 18px; border-radius:14px; background:#0B2036; color:#cfd8e3; line-height:1.45; }
.tyc-r div{ display:flex; flex-wrap:wrap; gap:6px 34px; }
.tyc-r b{ display:block; color:#fff; font-size:1.5rem; font-variant-numeric:tabular-nums; }
.tyc-r p{ margin:10px 0 0; color:#fff; }
.tyc input:focus-visible{ outline:2px solid #0B2036; outline-offset:2px; }
</style>
<div class="tyc" id="tyc">
  <p style="margin:0 0 12px"><strong>Type in the two quotes on your desk.</strong> Plain rupees, no commas. The numbers you see now are an invented example.</p>
  <div class="tyc-g">
    <fieldset><legend>Quote A</legend>${num('tyc-a1', 'Price to build it, once', 75000, 1000)}${num('tyc-a2', 'Hosting, domain and renewals, each year', 6000, 500)}${num('tyc-a3', 'Fee for one small change', 0, 100)}</fieldset>
    <fieldset><legend>Quote B</legend>${num('tyc-b1', 'Price to build it, once', 20000, 1000)}${num('tyc-b2', 'Hosting, domain and renewals, each year', 12000, 500)}${num('tyc-b3', 'Fee for one small change', 1500, 100)}</fieldset>
  </div>
  <div class="tyc-c">${num('tyc-n', 'Small changes you will want in a year', 12, 1)}<label class="gst"><input type="checkbox" id="tyc-t" /><span>These prices are before GST, so add 18%</span></label></div>
  <div class="tyc-r" id="tyc-r" aria-live="polite"><div><span>Quote A, three years<b>93,000</b></span><span>Quote B, three years<b>1,10,000</b></span></div><p>Over three years, Quote A costs 17,000 less.</p></div>
</div>
<script>
(function () {
  var g = function (i) { return document.getElementById('tyc-' + i); }, v = function (i) { return Math.max(0, parseFloat(g(i).value) || 0); };
  var f = function (n) { return Math.round(n).toLocaleString('en-IN'); };
  function run() {
    var n = v('n'), t = g('t').checked ? 1.18 : 1, s = function (q) { return (v(q + '1') + 3 * v(q + '2') + 3 * n * v(q + '3')) * t; };
    var a = Math.round(s('a')), b = Math.round(s('b')), d = Math.abs(a - b);
    g('r').innerHTML = '<div><span>Quote A, three years<b>' + f(a) + '</b></span><span>Quote B, three years<b>' + f(b) + '</b></span></div><p>' + (d < 1 ? 'Over three years they cost the same. Choose the people you trust more.' : 'Over three years, Quote ' + (a < b ? 'A' : 'B') + ' costs ' + f(d) + ' less.' + ((a < b) !== (v('a1') < v('b1')) && v('a1') !== v('b1') ? ' It was the one with the higher price on day one.' : '')) + '</p>';
  }
  g('r').parentNode.addEventListener('input', run); g('t').addEventListener('change', run); run();
})();
</script>`;

module.exports = {
  url: '/blog/web-design-company-pune/',
  title: 'Web Design Company in Pune: How to Choose | TechAuditPros',
  description: 'Choosing a web design company in Pune? See who should own your domain, the rules a company website must follow, and what two quotes cost in three years.',
  h1: 'Web design company in Pune: how to choose one that brings you business',
  lede: 'Pune is full of companies that do superb work and have a website that hides it. Here is how to choose the people who will fix that, what must stay in your name, and how to see the true cost of a quote before you sign.',
  datePublished: '2026-12-15',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web design company in Pune: a factory owner walks through her busy precision-parts hall, smiling.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Who should own my domain name?', 'What must a company website show in India?', 'Why are website quotes so different?', 'Does my designer have to be in Pune?'],
  llms: 'How a Pune business can choose a web design company: what buyers look for on a factory, hospital, builder, college or shop website, an ownership table for domain, hosting, code, photos and Google profile, three Indian rules (Companies Incorporation Rules rule 26 home page details, the DPDP Rules timetable, MahaRERA number and QR code in project advertisements), an interactive calculator that compares two quotes over three years, a ten-minute portfolio test, Pune office or remote team compared, and three sample screens for a made-up precision-parts factory',

  hubPic: { src: IMG + 'wdp-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wdp-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a Pune factory owner in an indigo jacket walking through her bright, busy machine hall with a tablet in her hand.',
    caption: 'An AI-made picture of a factory that buyers can finally find. The checks, a cost calculator and a short film follow.' },

  answerHtml: `
<p><span class="tag">Short answer</span>To choose a web design company in Pune, open three of its live websites on your phone, ask who will own the domain, the code and the logins, and compare quotes over three years, not on the first invoice. The right company asks about your buyers before it talks about colours. It should also know what Indian rules your home page must follow.</p>`,

  sections: [
    {
      id: 'what-buyers-look-for', toc: 'What your buyers look for', h2: 'What does a good website do for a Pune business?',
      html: `
<p>It answers the first question your buyer has. That question is different for a purchase manager, a worried parent and a family buying its first flat, so a design that suits one can fail the other.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Your business</th><th scope="col">The buyer wants to know</th><th scope="col" class="us">Show this first</th></tr></thead>
<tbody>
<tr><th scope="row">Factory or workshop</th><td>Can they make my part, and how well?</td><td class="us">Real machines, sizes, tolerances, and a place to send a drawing</td></tr>
<tr><th scope="row">Hospital or clinic</th><td>Which doctor, and when?</td><td class="us">Names, timings, a phone number that is answered</td></tr>
<tr><th scope="row">Builder</th><td>Is this project approved?</td><td class="us">The registration number, real site photos, the floor plan</td></tr>
<tr><th scope="row">College or classes</th><td>What will my child become?</td><td class="us">Teachers, batches, fees, and how to visit</td></tr>
<tr><th scope="row">Software company</th><td>Have they solved my problem before?</td><td class="us">Finished work, told in plain words</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Give this table to any designer you meet. If they can fill in your row without your help, they have done their homework.</p>`,
    },
    {
      id: 'ownership', toc: 'Who owns what', h2: 'Who should own the domain, the code and the logins?',
      html: `
<p>You should. All of it, from the first day. Many owners find out only when they want to leave.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What</th><th scope="col">In whose name</th><th scope="col" class="us">Check it today</th></tr></thead>
<tbody>
<tr><th scope="row">Domain name</th><td>Your company, with your own email address</td><td class="us">Log in to the registrar yourself. If you cannot, ask for the transfer code.</td></tr>
<tr><th scope="row">Hosting</th><td>Your account, your card</td><td class="us">Find the last bill. Is it addressed to you?</td></tr>
<tr><th scope="row">Design and code</th><td>Yours once the work is paid for</td><td class="us">Read the line in the agreement. If there is none, ask for one.</td></tr>
<tr><th scope="row">Photos and words</th><td>Yours, with a licence for anything bought</td><td class="us">Ask for the original files in a folder</td></tr>
<tr><th scope="row">Google profile and visitor numbers</th><td>Your Google account, the designer as a guest</td><td class="us">Open the user list and look for the owner</td></tr>
</tbody>
</table>
</div>
<p>For a .in name, the rule is on your side. The <a href="https://registry.in/faqs" rel="noopener">.IN registry explains</a> that the transfer code works like a password for the domain, and that registrars are contractually required to give it to the person the domain is registered to. That is why the name on the registration matters so much.</p>`,
    },
    {
      id: 'indian-rules', toc: 'Indian rules to know', h2: 'What must a company website show in India?',
      html: `
<p>Three rules come up again and again in Pune. A good web design company raises them before you do.</p>
<ul class="rwx-checks">
<li><strong>Your company details on the home page</strong><span><a href="https://ca2013.com/rule/2-26-incorporation-rules/" rel="noopener">Rule 26 of the Companies (Incorporation) Rules</a> covers every company that has a website. The home page must show the company name, registered office, Corporate Identity Number, telephone, email, and the name of a person to contact with questions or complaints.</span></li>
<li><strong>A clear reason for every detail you ask for</strong><span>The Digital Personal Data Protection Rules were notified in November 2025, with <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf" rel="noopener">eighteen months to comply</a>. That brings the main duties to about May 2027. A contact form will need a notice in plain words that says what you collect and why, so build it in now.</span></li>
<li><strong>The project number, if you sell homes</strong><span>MahaRERA asks for the registration number and a <a href="https://taxguru.in/corporate-law/matter-non-display-quick-response-qr-code-promotions-advertisement-real-estate-projects-registered-maharera.html" rel="noopener">readable QR code</a> in advertisements for registered projects. Plan a place for both before the page is designed.</span></li>
</ul>
<p>We build websites and are not lawyers. Show the finished page to your company secretary or chartered accountant. It takes them five minutes.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample website', h2: 'See it: a website for a Pune precision factory',
      html: `
<p>We made this one to show the ideas above working together. Demo Sahyadri Precision is a business we invented. Its details are not real, and each screen says SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wdp-desk.webp" alt="Sample home page for a made-up Pune precision-parts company: the owner walking through her machine hall, the words Small parts for big days, a Send a drawing button, four facts about the factory and the company details at the bottom." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wdp-tab.webp" alt="Sample Send us your drawing page: one file received, metal, quantity, date, contact, what the part must do, a plain privacy line and what happens next." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wdp-phone.webp" alt="Sample phone home page with the same headline, four simple links and fixed buttons to call, send a WhatsApp message or send a drawing." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: the real factory, four facts and the company details a visitor can check. Middle: a buyer sends a drawing, and knows what happens next. Right: three ways to make contact, always under the thumb.</figcaption>
</figure>
<p>Notice what is missing. No moving banners, no "welcome to our website", no photo of people in suits shaking hands. The factory itself is the best picture it will ever have.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wdp-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-design-company-pune.mp4" type="video/mp4" />
  </video>
  <figcaption>A 42-second film in AI-made pictures and music. Meera's machines stand still because nobody knows she is there. Then Maya searches for one small part, for a girl who wants to run. Sample screens close the film. Sound on, if you can.</figcaption>
</figure>`,
    },
    {
      id: 'three-year-cost', toc: 'Compare two quotes', h2: 'What will the website cost over three years?',
      html: `
<p>Prices in Pune are hard to compare. On one public marketplace, in December 2026, the dearest "website project" cost more than sixteen times the cheapest. They are not the same thing, and the first price is only the beginning. Put your two quotes side by side.</p>
${COST}
<p>Nothing you type leaves your browser. The calculator counts three things only: building, yearly bills and small changes. Ask each company to write all three down. Then ask your accountant whether you can claim the GST back, because for many businesses that changes the sum. Our guide to <a href="/blog/website-development-cost-in-india-what-moves-the-number.html">website development cost in India</a> explains what moves the first number.</p>`,
    },
    {
      id: 'low-price', toc: 'When a low price is fine', h2: 'Is a very cheap website ever a good idea?',
      html: `
<p>Yes. A new shop that needs an address, a phone number and five photos does not need a big project. A ready-made design is honest value if the seller calls it that, and if the domain is yours.</p>
<p>It stops being cheap when the website has a job to do. If one good order is worth more than the whole website, the question is no longer "what does it cost?" but "how many of those orders are we missing?". In our story, Meera lost them for years without hearing a single complaint. A buyer who cannot find you does not call to tell you.</p>`,
    },
    {
      id: 'ten-minute-test', toc: 'A ten-minute test', h2: 'How do you test a web design company in ten minutes?',
      html: `
<p>Forget their own website for a moment. Look at what they made for other people.</p>
<ol class="rwx-steps">
<li><strong>Open three of their live websites on your phone.</strong> Use mobile data, not the office Wi-Fi. Count slowly. If you reach five before you can read anything, so does every buyer. Our <a href="/blog/why-your-website-is-slow-on-indian-mobile-data-five-fixes.html">five fixes for slow websites</a> show why it happens.</li>
<li><strong>Search for what that client sells, plus the city.</strong> Not the client's name. Anyone can be found by name.</li>
<li><strong>Try to do one thing.</strong> Ask for a price or book a visit. Was it easy with one thumb?</li>
<li><strong>Look at the bottom of the home page.</strong> Are the company details there, and is the year right?</li>
<li><strong>Call one of those clients.</strong> Ask one question: "When you need a change, how long does it take?"</li>
</ol>
<p>Three good answers out of five is a company worth meeting. If none of the three websites is still online, you have saved yourself a meeting.</p>`,
    },
    {
      id: 'in-pune', toc: 'Must they be in Pune?', h2: 'Does your web design company have to be in Pune?',
      html: `
<p>We are in Kochi, not in Pune, so read this with that in mind.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What matters</th><th scope="col">A studio in Pune</th><th scope="col" class="us">A team in another city</th></tr></thead>
<tbody>
<tr><th scope="row">Meeting in person</th><td>Easy, and good for a first talk</td><td class="us">Video calls; a visit must be planned</td></tr>
<tr><th scope="row">Photos of your factory</th><td>They can come with a camera</td><td class="us">A local photographer, with a list of shots</td></tr>
<tr><th scope="row">Marathi pages</th><td>Often someone in the room</td><td class="us">A Marathi writer must be part of the plan</td></tr>
<tr><th scope="row">Choice of skills</th><td>Who is free in the city</td><td class="us">Who is best for this job</td></tr>
<tr><th scope="row">Progress</th><td>You can ask over tea</td><td class="us">A private link you can open any day</td></tr>
</tbody>
</table>
</div>
<p>If you like to settle things across a table, hire in Pune. If you want design, software and search handled by one team, distance matters less than how quickly they answer.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Pune businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no Pune office. We work by video call, WhatsApp and email, and you see the website grow on a private link from the first week.</p>
<p>The domain, hosting and logins are in your name from the start. And because we also build business software, the drawing that arrives on your website can go straight into your order list. You can see the kind of system we mean in our <a href="/results/viraat-marine-erp/">shipyard ERP case</a>. For our own part of the country, there is a page on <a href="/in/website-design-kochi/">website design in Kochi</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'You already do great work. Let people find it.', text: 'Tell us what you make or do, and who you want to reach. We will reply by email or WhatsApp with honest first thoughts, and a clear answer if we are not the right people.' },

  faq: [
    { q: 'Which is the best web design company in Pune?', a: 'The best one for you has live websites you can open today, clients who will take your call, a written quote for three years, and puts the domain in your name. Directories are useful for names, but some places on them are paid for, so test every company yourself.' },
    { q: 'How much does a website cost in Pune?', a: 'It depends on the job. On one public marketplace in December 2026, the dearest website project cost more than sixteen times the cheapest, because they are different products under one name. Compare the total for three years: building, yearly bills and the fee for small changes.' },
    { q: 'Who should own the domain name, me or the designer?', a: 'You. Register it in your company\'s name, with your own email address, and keep the login. For .in names, the registrar must give the transfer code to the person the domain is registered to, so the name on the registration decides everything.' },
    { q: 'What details must a company website show in India?', a: 'Under rule 26 of the Companies (Incorporation) Rules, a company with a website must show its name, registered office, Corporate Identity Number, telephone, email and the name of a person to contact with questions or complaints, on the home page. Fax only if you have one.' },
    { q: 'Do I need a privacy notice on my contact form?', a: 'Plan for one now. The Digital Personal Data Protection Rules were notified in November 2025 with eighteen months to comply, which points to about May 2027 for the main duties. Say in plain words what you collect, why, and how people can ask you to delete it.' },
    { q: 'Can a company outside Pune design my website?', a: 'Yes, if you are comfortable with video calls. You will need a local photographer, and a Marathi writer if you want Marathi pages. If you prefer to meet in person every week, a Pune studio is the better choice.' },
    { q: 'Is Demo Sahyadri Precision a real company?', a: 'No. We invented the factory, its facts and its people for this guide, and designed the sample screens ourselves. The rules we link to are real.' },
  ],

  video: {
    name: 'One small part: a short story about being found',
    description: 'In 42 seconds, told in AI-made pictures and music: Meera runs a precision-parts factory at the foot of the hills near Pune. The work is superb and the machines stand still, because nobody can find her. Maya and Leo need one small metal joint for Tara, a girl of nine who runs on a carbon-fibre blade. One search on a phone brings them to Meera\'s door. Her old foreman makes the part, and Tara runs. On-screen words: "Great work. Nobody could find it. Then one search found her. One small part. One big day. Get found." Three sample screens follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/web-design-company-pune.mp4',
    poster: IMG + 'wdp-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-15T22:30:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/website-development-cost-in-india-what-moves-the-number.html' },
    { tag: 'Guide', url: '/blog/why-your-website-is-slow-on-indian-mobile-data-five-fixes.html' },
    { tag: 'Guide', url: '/blog/wordpress-website-development-india-done-properly.html' },
    { tag: 'India', url: '/in/', title: 'Websites, ERP and search for Indian businesses' },
    { tag: 'Kerala', url: '/in/website-design-kochi/', title: 'Website design in Kochi' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
  ],

  sources: [
    { label: 'Companies (Incorporation) Rules, 2014: rule 26, as amended in 2016', url: 'https://ca2013.com/rule/2-26-incorporation-rules/' },
    { label: 'Press Information Bureau: the Digital Personal Data Protection Rules, 2025', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf' },
    { label: '.IN Registry (NIXI): frequently asked questions', url: 'https://registry.in/faqs' },
    { label: 'MahaRERA order on QR codes in project advertisements (copy on TaxGuru)', url: 'https://taxguru.in/corporate-law/matter-non-display-quick-response-qr-code-promotions-advertisement-real-estate-projects-registered-maharera.html' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design company ourselves, with the help of AI tools. The picture at the top and the pictures in the film are AI-made. The music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo Sahyadri Precision and the figures in the calculator are invented. This is general information, not legal or tax advice. Checked on 15 December 2026.',
};
