'use strict';
// Target: "web design services" in the UK (3,600 a month, difficulty 25), number of 8 Dec 2026 from the owner's keyword research.
// UK website set, page 2 of 4. Plan shown 16 Dec 2026. Competitor pages read 16 Dec 2026 list services; none says which one to buy first.
// Angle: from the symptom to the service, and the order. Not repeated here: what each service delivers (India page, line by line),
// the brief and the portfolio (Australia page), ownership and UK rules (web-design-company-uk). No competitor names.
const IMG = '/assets/images/blog/web-design-services-uk/';

const SYM = [
  ['People visit, but nobody gets in touch', ['words', 'design']],
  ['Hardly anybody visits', ['words', 'search']],
  ['It does not look as good as we are', ['photo', 'design']],
  ['It is slow, or awkward on a phone', ['build', 'care']],
  ['We cannot change a sentence ourselves', ['build']],
  ['Somebody types every enquiry into another system', ['connect']],
  ['Nobody knows when it was last updated or copied', ['care']],
];
const SV = {
  words: ['Words and page plan', 'What each page says, and in which order.'],
  photo: ['Photography', 'Real pictures of your place, your people and your work.'],
  design: ['Page design', 'How it looks and how the eye moves.'],
  build: ['Building and repair', 'A fast site that your own team can edit.'],
  connect: ['Connecting your systems', 'Enquiries and bookings arrive where you work.'],
  search: ['Search and AI answers', 'Being the page that gets found and quoted.'],
  care: ['Care', 'Updates, copies and somebody who answers.'],
};
const TOOL = `
<style>
.wf{ border:1px solid var(--line); border-radius:18px; padding:22px; background:var(--paper-alt); margin:22px 0 10px; }
.wf-c{ display:grid; gap:9px; margin-top:14px; } @media (min-width:700px){ .wf-c{ grid-template-columns:1fr 1fr; } }
.wf-c label{ position:relative; display:flex; gap:12px; align-items:center; min-height:56px; padding:10px 14px; border:1px solid #8794a5; border-radius:11px; background:#fff; line-height:1.3; cursor:pointer; }
.wf-c input{ width:22px; height:22px; flex:none; accent-color:#0B2036; }
.wf-c label:has(input:checked){ border-color:#0B2036; box-shadow:inset 0 0 0 2px #0B2036; font-weight:600; }
.wf-c label:focus-within{ outline:3px solid #F08A4B; outline-offset:2px; }
.wf-r{ margin-top:16px; padding:22px; border-radius:14px; background:#F6C945; color:#1d1a12; line-height:1.45; }
.wf-r h3{ margin:0 0 12px; font-size:1.35rem; color:#1d1a12; } .wf-r ol{ margin:0; padding:0; list-style:none; counter-reset:w; }
.wf-r ol li{ counter-increment:w; display:grid; grid-template-columns:44px 1fr; gap:4px 10px; padding:12px 0; border-top:1.5px solid #1d1a12; } .wf-r ol li::before{ content:counter(w); font-size:1.9rem; line-height:1; font-weight:600; grid-row:span 2; }
.wf-r ol b{ font-size:1.1rem; } .wf-r p{ margin:12px 0 0; }
</style>
<div class="wf" id="wf">
  <p style="margin:0"><strong>Tick what is true today.</strong> Be honest. Nobody else sees it.</p>
  <div class="wf-c">${SYM.map(([t], i) => `<label><input type="checkbox" value="${i}"${i === 0 || i === 2 ? ' checked' : ''} />${t}</label>`).join('')}</div>
  <div class="wf-r" id="wf-r" aria-live="polite"><h3>Buy in this order</h3><p>The order appears here.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('wf'), out = document.getElementById('wf-r'), S = ${JSON.stringify(SYM.map((x) => x[1]))}, V = ${JSON.stringify(SV)}, O = ['words', 'photo', 'design', 'build', 'connect', 'search', 'care'];
  function run() {
    var need = {}, n = 0; [].forEach.call(box.querySelectorAll('input:checked'), function (c) { n++; S[c.value].forEach(function (k) { need[k] = 1; }); });
    if (!n) { out.innerHTML = '<h3>Nothing hurts?</h3><p>Then keep your money. Check the site on your own phone once a month, and come back when something annoys you.</p>'; return; }
    var y = O.filter(function (k) { return need[k]; }), z = O.filter(function (k) { return !need[k]; });
    out.innerHTML = '<h3>Buy in this order</h3><ol>' + y.map(function (k) { return '<li><b>' + V[k][0] + '</b><span>' + V[k][1] + '</span></li>'; }).join('') + '</ol><p>' + (n >= 5 ? '<strong>That is most of a website.</strong> A new one may cost less than five separate repairs. Ask for both prices.' : z.length ? '<strong>Leave for later:</strong> ' + z.map(function (k) { return V[k][0].toLowerCase().replace(' ai ', ' AI '); }).join(', ') + '.' : '') + '</p>';
  }
  box.addEventListener('change', run); run();
})();
</script>`;

module.exports = {
  url: '/blog/web-design-services-uk/',
  title: 'Web Design Services UK: Which Do You Need? | TechAuditPros',
  description: 'Web design services in the UK, sorted by the problem they solve: which one to buy first, what you can do yourself, and a sample hotel website.',
  h1: 'Web design services in the UK: which one do you need first?',
  lede: 'A list of web design services reads like a restaurant menu in a foreign language. Everything sounds good, and nobody tells you what goes together. So start with what hurts. This guide goes from the problem to the service, and then puts the services in the right order.',
  datePublished: '2026-12-17',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web design services in the UK: a hotel owner in a mustard jacket walks with a bride and groom in front of a honey stone manor.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Which web design service do I need first?', 'What can I do myself?', 'Do I need a photographer for my website?', 'How fast should my website be?'],
  llms: 'Web design services for UK businesses sorted by the problem they solve: a table from symptom to service, a tool that puts seven services in the right buying order and says what to leave for later, why words come before design, what an owner can do alone, why photographs decide for hotels and other places, how handovers between separate suppliers go wrong, the three speed numbers Google uses, care after launch, and three sample screens for a made-up Cotswolds country house hotel',

  hubPic: { src: IMG + 'wsu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wsu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a herd of deer running across the lawn of a honey stone manor at sunrise, with a misty lake and green hills behind.',
    caption: 'An AI-made picture. Six in the morning at the manor, and no guest awake to see it. A website should open with this.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Web design services usually cover seven jobs: words and page plan, photography, page design, building, connecting your systems, search, and care after launch. You rarely need all of them at once. Buy the one that fixes today's problem, and buy in that order, because good design cannot rescue unclear words, and search cannot rescue a page that nobody understands. If five or more things hurt, ask for the price of a new website as well.</p>`,

  sections: [
    {
      id: 'symptom', toc: 'From problem to service', h2: 'Which web design service fixes which problem?',
      html: `
<p>Most owners ask for a redesign. Often that is right. But sometimes the trouble sits one door further along, and a redesign is the most expensive way to miss it.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What you notice</th><th scope="col">What people usually buy</th><th scope="col" class="us">What often helps first</th></tr></thead>
<tbody>
<tr><th scope="row">Visitors come and leave</th><td>New colours</td><td class="us">A first sentence that says what you do, and for whom</td></tr>
<tr><th scope="row">Nobody comes</th><td>Advertising</td><td class="us">One page for each question that customers ask</td></tr>
<tr><th scope="row">Guests say "it is nicer in real life"</th><td>A new logo</td><td class="us">Two days with a good photographer</td></tr>
<tr><th scope="row">The site feels old</th><td>Moving pictures at the top</td><td class="us">Speed, larger letters and fewer pages</td></tr>
<tr><th scope="row">Enquiries get lost</th><td>A longer form</td><td class="us">A short form that lands where you already work</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>`,
    },
    {
      id: 'which-first', toc: 'Which one first', h2: 'Which web design service should you buy first?',
      html: `
${TOOL}
<p>The tool never changes the order, only the length. That is the point. Each step gives the next one something to work with. Words tell the photographer what to look for. Photographs tell the designer how much space to leave. Design tells the builder what to build.</p>
<p>What exactly should arrive at the end of each step is in our sheet of <a href="/blog/web-design-services-india/">web design services, line by line</a>. It was written for India, but a button is a button everywhere.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a country house that sold a room, when it could sell the house',
      html: `
<p>Demo Wynfold Manor is a hotel in the Cotswolds that we made up. It has twenty-two rooms, a lake and a golden piano. Its old website offered "double room, breakfast included", like ten thousand others. The people who would love it most, a couple far away looking for one place where everybody can stay, never learned that they could have all of it. The new words are seven long: take the whole house for a weekend. Every screen says SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wsu-desk.webp" alt="Sample homepage of a made-up country house hotel: the line Take the whole house for a weekend above a photo of the manor with running deer, and a bar asking for the date, the guests and the reason." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wsu-tab.webp" alt="Sample page about the house in five facts: 22 rooms, 80 at table, one piano, music until midnight outside, seven minutes from the station." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wsu-phone.webp" alt="Sample calendar on a phone: two open weekends in June marked yellow, and a button that holds the dates for 48 hours." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: one offer, one question. Middle: five facts a bride would otherwise ask by email. Right: yellow means yes, and the dates are held before anybody pays.</figcaption>
</figure>
<p>Look at what was bought here. Words first. Then two days of photographs, early, when the mist is on the lake. The design mostly stays out of the way. If you run a hotel, you can also open our <a href="/demo/hotel-management-software/">hotel system demo</a> and see what happens behind the yellow squares.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wsu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-design-services-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>A film of one minute and 45 seconds, with real movement, voices and a big orchestra, all AI-made. Beatrix inherits twenty-two rooms and a piano nobody plays. Every night she counts the keys, and all of them are still there. Then seven words on her website change the weekend of forty-four people. Sound on, please.</figcaption>
</figure>`,
    },
    {
      id: 'do-it-yourself', toc: 'What you can do', h2: 'Which web design services can you do yourself?',
      html: `
<p>More than agencies like to admit. Do these four before you pay anybody. Even if you then hire someone, the work gets better and shorter.</p>
<ul class="rwx-checks">
<li><strong>Collect the questions</strong><span>Ask whoever answers the phone to write down every question for a week. That list is the plan of your website.</span></li>
<li><strong>Write the ugly first version</strong><span>Say it as you would say it to a guest. A writer can polish it. Nobody can guess it.</span></li>
<li><strong>Throw pages away</strong><span>Open your statistics. Pages that nobody opened in a year can usually go, with a redirect so that old links still work.</span></li>
<li><strong>Test with a stranger</strong><span>Give your phone to somebody who does not know you. Ask: "What do we sell, and how would you buy it?" Do not help.</span></li>
</ul>
<p>Leave three things to professionals: photographs of people, anything that touches payments or personal data, and moving a website that already ranks.</p>`,
    },
    {
      id: 'one-team', toc: 'One team or several', h2: 'One team, or a different company for each service?',
      html: `
<p>Both can work. Separate specialists can be excellent, if somebody on your side has time to be the conductor. What goes wrong is nearly always the space between two of them:</p>
<ol class="rwx-steps">
<li><strong>Writer to designer.</strong> The text arrives after the design and is twice as long. Ask for the words before the first layout.</li>
<li><strong>Designer to builder.</strong> The picture shows a wide screen only. Ask for the phone version of every page, and for the empty and error states.</li>
<li><strong>Builder to search.</strong> Addresses change at launch and nobody tells Google. Ask who writes the list of old and new addresses.</li>
<li><strong>Everyone to nobody.</strong> Three months later something breaks, and each company points at the next. Write one name on the contract for the first year.</li>
</ol>
<p>With one team you lose a little choice and win one telephone number. How to check that team before you sign is in our guide to <a href="/blog/web-design-company-uk/">choosing a web design company in the UK</a>.</p>`,
    },
    {
      id: 'speed-and-care', toc: 'Speed and care', h2: 'What should you expect after the website goes live?',
      html: `
<p>Two things can be measured, so write them into the order.</p>
<p><strong>Speed.</strong> Google publishes three numbers for a good visit. The main content should appear within 2.5 seconds. The page should react to a tap within 200 milliseconds. And things should not jump around while it loads: that score should stay at 0.1 or below. Ask for all three on a phone, for your three most important pages.</p>
<p><strong>Care.</strong> Somebody installs updates, keeps copies in a second place, and has tried to bring one back. The last part is often forgotten. A copy that nobody ever restored is a hope. The National Cyber Security Centre gives small organisations plain advice on backups, and it is worth ten minutes.</p>
<p>Whether care is a monthly agreement or an hourly one matters less than the answer to one question: "It is Saturday, the booking page is down. What happens now?"</p>`,
    },
    {
      id: 'our-services', toc: 'Our services', h2: 'Web design services from TechAuditPros',
      html: `
<p>TechAuditPros is a web design company, software development company and digital marketing agency in Kochi, Kerala, India. We do the words, design, building, connecting, search and care as one team. Photographs of your place need somebody standing in it, so for those we write the shot list and you choose a photographer nearby.</p>
<p>We are happy to start with one service. Tell us what hurts, and we will tell you which one we would buy first, even when it is the smallest. More on how we build for British firms is on our page about <a href="/uk/website-development/">website development in the UK</a>, and being found has its own page: <a href="/uk/seo-services/">SEO services for the UK</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what hurts.', text: 'Three sentences are enough. We reply by email or WhatsApp with the service we would start with, and why.' },

  faq: [
    { q: 'What do web design services include?', a: 'Seven jobs: words and page plan, photography, page design, building, connecting the site to your other systems, search, and care after launch. Some companies do all of them and some do one. Ask which ones are in the price.' },
    { q: 'Which web design service should I buy first?', a: 'The one that fixes today\'s problem, but in a fixed order: words, photographs, design, building, connections, search, care. If visitors come and do not get in touch, begin with the words. If nobody comes, plan the pages around customers\' questions, then work on search.' },
    { q: 'Can I buy only one web design service?', a: 'Yes. Rewriting the five most visited pages or replacing the photographs can be a project of its own. If five or more things are wrong, compare the repairs with the price of a new website.' },
    { q: 'Do I need a professional photographer for my website?', a: 'If people buy a place, a person or a finished piece of work, yes. Hotels, clinics, builders and restaurants gain most. For a service that happens on paper, clear words and one honest team photo are often enough.' },
    { q: 'What is the difference between web design and web development?', a: 'Design decides what the visitor sees and does. Development makes it work, fast and safely, on every device. Small projects often have one person for both.' },
    { q: 'How fast should a website be?', a: 'Google\'s guidance for a good visit is: main content within 2.5 seconds, a reaction to a tap within 200 milliseconds, and a layout shift score of 0.1 or less. Measure on a phone, not on the office computer.' },
    { q: 'Is Demo Wynfold Manor a real hotel?', a: 'No. We invented the hotel and its people for this guide and designed the sample screens ourselves. You cannot book it, sadly.' },
  ],

  video: {
    name: 'The long weekend: a short film about twenty-two keys',
    description: 'In one minute and 45 seconds, told with AI-made scenes, voices and orchestral music: Beatrix inherits a country house with twenty-two rooms, and every night she counts the keys on the board. In New York, a couple get engaged and cannot find one place where both families can stay. Beatrix stops selling a room and writes seven words: take the whole house for a weekend. The couple read it, every key goes out, and somebody plays the piano. Two sample screens follow, and the film ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/web-design-services-uk.mp4',
    poster: IMG + 'wsu-video-poster.jpg',
    duration: 'PT105S',
    uploadDate: '2026-12-17T10:45:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/web-design-company-uk/' },
    { tag: 'Guide', url: '/blog/ecommerce-website-development-company-uk/' },
    { tag: 'Guide', url: '/blog/web-development-company-uk/' },
    { tag: 'Service', url: '/uk/website-development/', title: 'Website development for UK businesses' },
    { tag: 'Live demo', url: '/demo/hotel-management-software/', title: 'Open the hotel system demo' },
    { tag: 'Guide', url: '/blog/web-design-services-india/' },
    { tag: 'Guide', url: '/blog/web-design-services-australia/' },
    { tag: 'Service', url: '/uk/seo-services/', title: 'SEO services for UK businesses' },
  ],

  sources: [
    { label: 'web.dev (Google): Web Vitals, the three speed numbers', url: 'https://web.dev/articles/vitals' },
    { label: 'National Cyber Security Centre: guide for small organisations', url: 'https://www.ncsc.gov.uk/collection/small-organisations-guide-to-cyber-security' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design and software company ourselves, with the help of AI tools. The picture at the top and the scenes in the film are AI-made. The voices and the music in the film are AI-made too. Demo Wynfold Manor is invented. Checked on 17 December 2026.',
};
