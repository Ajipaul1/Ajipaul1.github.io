'use strict';
// Target: "website designer near me" in the United States (12,100 a month, difficulty 48), numbers from the owner's keyword research.
// US web set. Angle: what "near" really buys, a ten-minute paper check that works on any designer in any state
// (legal name, the state's own business list, SBA guidance), and the first call. Tool: a three-answer "local or remote?" helper.
// Not repeated here: the seven-question table, the 12 checks and the four kinds of company (/blog/web-design-company-near-me-usa/, linked once),
// contracts and code ownership, online store rules, and the afternoon test of a company (sibling pages).
// Every rule below was read at sba.gov, sos.nm.gov, ada.gov, support.google.com and developers.google.com on 23 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/website-designer-near-me-usa/';

const Q = [
  ['Does somebody need to stand inside your business?', [['y', 'Yes, for photos or filming', 2], ['n', 'No, I have good pictures', -1]]],
  ['How do you decide best?', [['r', 'Across a table', 2], ['v', 'On a video call', -1], ['w', 'In writing, in my own time', -1]]],
  ['How many designers a short drive away have built a site like yours?', [['s', 'Several', 1], ['f', 'One or two', 0], ['z', 'None I can find', -2]]],
];
const OUT = {
  l: ['Stay local.', 'Your answers point to a designer you can sit beside. Use the map, then run the ten-minute check below on the two you like best.', 'Ask first: "Which name goes on the contract, and in which state is it registered?"'],
  e: ['Either will work. Choose on the work.', 'Distance is not your deciding point. Put one local and one remote designer side by side and compare three live sites from each.', 'Ask first: "May I call the owner of one site you built?"'],
  r: ['Look wider than the map.', 'Nothing in your answers needs a person in the room. A wider search gives you more designers who have already built what you need.', 'Ask first: "Which hours do we share, and who answers me?"'],
};
const TOOL = `
<style>
.wnp{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.wnp-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .wnp-q b{ display:block; margin-bottom:10px; }
.wnp-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .wnp-o{ grid-template-columns:repeat(3,1fr); } }
.wnp-o button{ min-height:48px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.wnp-o button[aria-pressed=true]{ background:#1D3FA8; border-color:#1D3FA8; color:#fff; } .wnp-o button:focus-visible{ outline:3px solid #F2725C; outline-offset:2px; }
.wnp-r{ padding:22px; background:#12296E; color:#dde5f7; line-height:1.5; } .wnp-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.wnp-r p{ margin:10px 0 0; } .wnp-r p.sp{ padding:12px 14px; border-radius:10px; background:#1D3FA8; color:#fff; }
.wnp-r p.pf{ padding-top:12px; border-top:1px solid #3350a8; color:#FFD2C9; font-weight:600; }
</style>
<div class="wnp" id="wns-helper">
${Q.map((q, i) => `  <div class="wnp-q"><b id="wnp-q${i}">${q[0]}</b><div class="wnp-o" role="group" aria-labelledby="wnp-q${i}">${q[1].map((o) => `<button type="button" data-g="${i}" data-k="${o[0]}" data-p="${o[2]}" aria-pressed="false">${o[1]}</button>`).join('')}</div></div>`).join('\n')}
  <div class="wnp-r" id="wns-helper-out" aria-live="polite"><b class="t">Three answers, one direction.</b><p>Choose one button in each row.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('wns-helper'), out = document.getElementById('wns-helper-out'), R = ${JSON.stringify(OUT)}, a = {}, k = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = Number(b.dataset.p); k[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var n = Object.keys(a).length; if (n < 3) { out.innerHTML = '<b class="t">' + (3 - n) + ' more to go.</b><p>Choose one button in each row.</p>'; return; }
    var t = a[0] + a[1] + a[2], r = R[t >= 2 ? 'l' : t <= -2 ? 'r' : 'e'];
    var sp = k[0] === 'y' && t < 2 ? '<p class="sp">Split the job: book a photographer near you for one day, and let the designer be wherever the best one is.</p>' : '';
    out.innerHTML = '<b class="t">' + r[0] + '</b><p>' + r[1] + '</p>' + sp + '<p class="pf">' + r[2] + '</p>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/website-designer-near-me-usa/',
  title: 'Website Designer Near Me: Local or Remote? (US Guide)',
  description: 'Website designer near me? See what nearness really buys, how to check any designer at a state website, and what to ask first.',
  h1: 'Website designer near me: what "near" really buys you in the US',
  lede: 'Typing "website designer near me" feels safe, and safety is a fair thing to want. This guide shows what nearness really buys a US business owner, what it cannot buy, a ten-minute check that works on any designer in any state, and the questions for a first call.',
  datePublished: '2026-12-24',
  region: 'United States',
  hreflang: 'en-us',
  locale: 'en_US',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Website designer near me: a pottery studio owner runs along a desert trail near Santa Fe at golden hour with a wrapped bowl for a customer.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Do I need a website designer near me?', 'How do I check a designer is a real business?', 'What should I ask on the first call?', 'Whose name goes on my domain?'],
  llms: 'What a "website designer near me" search really buys a US business owner (meetings in a room, a visit to the premises, local knowledge) and what it does not (skill, honesty, a registered business); a three-answer local-or-remote helper; a ten-minute check for any designer using the legal name on the contract and the state\'s own business list, with the SBA guidance on who has to register and on trade names; six questions for the first call; what to keep in the owner\'s own name; why the designer\'s location does not change local Google results; and three sample screens for a made-up Santa Fe pottery studio',

  hubPic: { src: IMG + 'wns-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wns-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a studio owner in a royal blue blazer running along a desert trail at golden hour, seen from a low camera, carrying a bowl wrapped in coral paper, adobe walls and mountains far behind her.',
    caption: 'An AI-made picture. The customer is ten minutes away. The right designer for her website may not be.' },

  answerHtml: `
<p><span class="tag">Short answer</span>A "website designer near me" search lists designers by closeness. Closeness buys three real things: meetings in a room, somebody who can visit your premises, and a neighbor's knowledge of your town. It does not buy skill, honesty or a registered business. Check any designer the same way: ask which name goes on the contract, look that name up at the state's own business website, open three live sites on your phone, and keep the domain in your own name. When those four hold, a remote designer serves most small businesses as well as a local one.</p>`,

  sections: [
    {
      id: 'what-near-buys', toc: 'What "near" buys', h2: 'What does "near me" really buy you?',
      html: `
<p>Google is open about how it fills the map. Local results rest mainly on three things: how well a business matches the search, how far it is from the person searching, and how well known it is. If you have not shared your location, Google uses what it knows about where you are. Skill at designing websites is not on that list.</p>
<p>So the map answers "who is close?" and nothing more. The useful question is what closeness is worth to you. Here is each hope, what it really delivers, and how to get the same thing from a designer anywhere.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">What you hope "near" buys</th><th scope="col">What it really gives you</th><th scope="col" class="us">How to get it from any designer</th></tr></thead>
<tbody>
<tr><th scope="row">Trust</th><td>A face and a handshake, which feel like proof and are not</td><td class="us">A legal name you can look up, and three clients you can call</td></tr>
<tr><th scope="row">Easy meetings</th><td>A room, a whiteboard and no clock to convert</td><td class="us">One fixed video call a week, with notes in writing afterwards</td></tr>
<tr><th scope="row">Pictures of your place</th><td>Somebody who can arrive with a camera</td><td class="us">A photographer near you for one day; the designer can be anywhere</td></tr>
<tr><th scope="row">Local knowledge</th><td>A neighbor who knows your streets and seasons</td><td class="us">A designer who asks good questions and writes down your answers</td></tr>
<tr><th scope="row">Quick replies</th><td>The same working day</td><td class="us">One named contact and agreed hours for answers</td></tr>
<tr><th scope="row">Somebody to hold to account</th><td>A business in your own state</td><td class="us">A written agreement that carries the legal name of the business</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Read the middle column again. Only two rows truly need a person nearby: the room and the camera. The other four are habits, and a careful designer three states away can have them while a careless one on your own street may not.</p>`,
    },
    {
      id: 'local-or-remote', toc: 'Local or remote?', h2: 'Local or remote: which one fits your project?',
      html: `
<p>Three honest answers settle most cases. Tap one button in each row.</p>
${TOOL}
<p>Nothing you tap leaves your browser. The helper weighs the two things that only a nearby person can do, sitting with you and standing in your business, against how much choice your town gives you. If it tells you to split the job, take that seriously: the pictures and the website do not have to come from the same hands.</p>
<p>A word for the two cases where near truly wins. If your team needs a workshop around one table, or the site depends on new photographs of your rooms, your products or your people, a designer in town saves real time. Say so in your first message, and ask whether the visit is included in the quote.</p>
<p>We wrote a longer comparison of company types in our guide to choosing a <a href="/blog/web-design-company-near-me-usa/">web design company near you</a>. This page stays with one designer and one decision.</p>`,
    },
    {
      id: 'check-any-designer', toc: 'The ten-minute check', h2: 'How do you check any website designer in ten minutes?',
      html: `
<p>A handshake proves that a person exists. A record proves that a business does. This check costs nothing but ten minutes, and it works the same for the studio downtown and the designer four states away.</p>
<ol class="rwx-steps">
<li><strong>Ask for the legal name.</strong> "Which name will be on the contract and on the invoice?" The answer is a company, or a person working under their own name. Both can be fine.</li>
<li><strong>Look the name up at the state.</strong> The US Small Business Administration (SBA) explains that an LLC, corporation or partnership will probably need to register in any state where it does business, and that most states handle this at the Secretary of State's office, a business bureau or a business agency. Go to that state's own website. In New Mexico, for example, the Secretary of State's Business Services page is where you get general information on registered businesses.</li>
<li><strong>Read a missing record calmly.</strong> The SBA also says that somebody who does business as themselves, under their legal name, does not need to register anywhere. So an independent designer with no state record is not a warning by itself. Ask that the contract carry their full legal name and address.</li>
<li><strong>Ask about a trade name.</strong> A studio name that is not the owner's own name is what the SBA calls a DBA, a trade name or an assumed name. Most states require it to be registered, with the state, the county or the city. Ask where.</li>
<li><strong>Match the names.</strong> Contract, invoice and record should agree. If the money is to go to a different name, stop and ask why.</li>
</ol>
<p>A company outside the United States will not be on any state's list. Ask what registration it holds in its own country and how you can check it, and lean harder on live work and references.</p>
<p>None of this judges design talent. It tells you there is a real, named party at the other end of the agreement, which is the thing people hope nearness will give them.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: one owner, two designers, one check sheet',
      html: `
<p>Demo Mesa Clay Studio is a pottery studio in Santa Fe, New Mexico, that we made up. Elena, the owner, liked two designers: one a short walk away and one in another state. She ran the same check on both in one week of January. Every screen says SAMPLE, and the names and details on them are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wns-desk.webp" alt="Sample check sheet for a made-up Santa Fe pottery studio: two website designers, one nearby and one remote, compared on six checks with dates, and the result at the side." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wns-tab.webp" alt="Sample first-call notes on a tablet: six questions asked on Tuesday, January 12, 2027, each with the designer's answer in one line and a mark for clear or unclear." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wns-phone.webp" alt="Sample phone screen: an invented business record with a legal name, a status of active and a matching name on the contract and invoice, marked as a sample." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The check sheet puts a near designer and a far one through the same six lines. Distance appears nowhere on it.</figcaption>
</figure>
<p>Look at how the sheet ends. The nearby designer wins on meetings. The remote one wins on work already built for studios like hers. Both pass the name check, so Elena is choosing between two safe options, and that is the position you want to be in.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wns-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/website-designer-near-me-usa.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checks for any US website designer in 15 seconds: ask where the business is registered, match the name on the invoice, keep the domain in your name, and open three live sites. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'first-call', toc: 'The first call', h2: 'What should you ask a website designer on the first call?',
      html: `
<p>Twenty minutes is enough. Ask these six in order and write down the answers word for word.</p>
<ol class="rwx-checks">
<li><strong>"Which name goes on the contract, and where is it registered?"</strong><span>You already know why. A clear answer takes five seconds.</span></li>
<li><strong>"Who will do the work, and will I speak with that person?"</strong><span>A designer who passes the job to somebody else should say so now.</span></li>
<li><strong>"May I open three sites you built, and call one of those owners?"</strong><span>Open them on your phone while you talk. Ten minutes with a past client tells you how the project really went.</span></li>
<li><strong>"In whose name will the domain be registered?"</strong><span>The right answer is yours. More on this in the next section.</span></li>
<li><strong>"How will somebody who cannot see the screen use my site?"</strong><span>The Department of Justice says the Americans with Disabilities Act covers what businesses open to the public offer on the web. Its guidance names common barriers: poor color contrast, pictures without text descriptions, videos without captions, forms without labels and pages that work only with a mouse.</span></li>
<li><strong>"What did you notice about my business?"</strong><span>Google's advice on hiring search help says a good professional is interested in you and asks what makes your business unique. The same holds for a designer.</span></li>
</ol>
<p>Then listen for three warning signs: a promise of first place on Google, which Google says nobody can guarantee; pressure to pay today; and a name that keeps changing between the website, the email and the invoice.</p>
<p>When the calls are done, our <a href="/us/website-design-cost/">US website cost guide</a> helps you read the quotes that follow.</p>`,
    },
    {
      id: 'your-name', toc: 'Keep it in your name', h2: 'What should stay in your name, whoever builds the site?',
      html: `
<p>A good designer nearby can still leave you stuck if the keys are in their pocket. Three things belong to you from the first day.</p>
<ul class="rwx-checks">
<li><strong>The domain</strong><span>The SBA describes it simply: you register a domain name through a registrar, nobody else can use it while you own it, and it has to be renewed regularly. Register it yourself, with your own email address, and give the designer access.</span></li>
<li><strong>The accounts</strong><span>Hosting, your Google Business Profile and your visitor numbers should each sit in an account you own. The designer is added as a user and can be removed in a minute.</span></li>
<li><strong>The material</strong><span>Keep your own copy of every photo, logo file and page of text you paid for.</span></li>
</ul>
<p>Owners who hold these three can change designers without losing a day. That is a stronger safety net than a short drive.</p>`,
    },
    {
      id: 'found-locally', toc: 'Google and AI answers', h2: 'Will a faraway designer hurt your place on the local map?',
      html: `
<p>No. The three things Google weighs for local results, match, distance and how well known the business is, are all about your business and the person searching. Where the designer sits is not among them. What Google does ask for is complete and accurate business information, and it notes that replying to reviews shows customers you value them.</p>
<p>AI assistants work from the same material. They read your pages and repeat plain facts stated in full sentences: what you make, where you are, when you are open, how to order. A designer in any time zone can write those clearly, and a designer next door can forget them. If being found is the real goal, read our guide to <a href="/blog/local-seo-services-usa/">local SEO services in the USA</a> or see our <a href="/us/seo-services/">SEO work for US businesses</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'A website designer that is not near you: TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the United States, and we say so first. We work with US businesses online, by video call, WhatsApp and email. Kochi is nine and a half hours ahead of New York in summer and ten and a half in winter, so a note you send in the afternoon is waiting for us when our day begins.</p>
<p>If the helper above told you to stay local, do that, and take the check with you. If it told you to look wider, put us through the same ten minutes and the same six questions. Your domain and your accounts stay in your name and we are added as users. We do not promise positions on Google and we do not write reviews. The same team builds websites and business software, and you can try working examples on our <a href="/demo/">live demos</a> page.</p>
<p>See what we build on the <a href="/us/website-development/">US website development</a> page, or look at our <a href="/website-design/">website design</a> work.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what the site has to do.', text: 'A few lines about your business are enough. We reply by email or WhatsApp, and we will say so if a designer near you is the better choice.' },

  faq: [
    { q: 'Do I need a website designer near me?', a: 'Only when the project needs a person in the room: you decide best face to face, or somebody has to photograph or film your premises. For most small business websites, a remote designer who passes the same checks does the job as well, and gives you a wider choice.' },
    { q: 'How do I check that a website designer is a real business?', a: 'Ask which legal name goes on the contract and the invoice, then look that name up at the business website of the state where it is registered. The SBA explains that most states handle registration at the Secretary of State\'s office, a business bureau or a business agency.' },
    { q: 'What if the designer has no state registration?', a: 'That is not a warning by itself. The SBA says somebody who does business under their own legal name does not need to register anywhere. Ask for their full legal name and address on the contract. If they use a studio name, ask where that trade name is registered.' },
    { q: 'Is it safe to hire a remote website designer?', a: 'It can be as safe as hiring locally when four things hold: a legal name you have checked, three live sites you have opened, a past client you have called, and a domain registered in your own name. Distance changes how you meet. It does not change those four.' },
    { q: 'Will a designer in another state or country hurt my local Google results?', a: 'No. Google says local results rest mainly on how well your business matches the search, how far it is from the searcher and how well known it is. The location of the person who built your website is not part of that.' },
    { q: 'What should I ask a website designer on the first call?', a: 'Six things: which name goes on the contract, who will do the work, whether you may open three live sites and call one owner, whose name the domain will be in, how people with disabilities will use the site, and what the designer noticed about your business.' },
    { q: 'Is Demo Mesa Clay Studio a real business?', a: 'No. We invented the studio, its owner, the two designers and every detail on the sample screens for this guide, and designed the screens ourselves.' },
  ],

  video: {
    name: 'Four checks for any US website designer, in 15 seconds',
    description: 'A 15-second film for US business owners with four checks on screen: ask which state the business is registered in, match the name on the contract and invoice, keep the domain in your own name, and open three live sites on your phone before you hire a website designer, near or far.',
    src: '/assets/videos/blog/website-designer-near-me-usa.mp4',
    poster: IMG + 'wns-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-24T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/web-design-company-near-me-usa/' },
    { tag: 'Guide', url: '/blog/local-seo-services-usa/' },
    { tag: 'Service', url: '/us/website-development/', title: 'Website design and development for US businesses' },
    { tag: 'Guide', url: '/us/website-design-cost/', title: 'What a website costs in the US' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
    { tag: 'Demo', url: '/demo/', title: 'Live demos you can try' },
  ],

  sources: [
    { label: 'US Small Business Administration: Register your business', url: 'https://www.sba.gov/business-guide/launch-your-business/register-your-business' },
    { label: 'US Small Business Administration: Choose your business name (trade names and domain names)', url: 'https://www.sba.gov/business-guide/launch-your-business/choose-your-business-name' },
    { label: 'New Mexico Secretary of State: Business Services', url: 'https://www.sos.nm.gov/business-services/' },
    { label: 'ADA.gov: Guidance on web accessibility and the ADA', url: 'https://www.ada.gov/resources/web-guidance/' },
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en' },
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design company and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Mesa Clay Studio is invented, and so are the designers and details on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
