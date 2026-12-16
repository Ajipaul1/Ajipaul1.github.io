'use strict';
// Target: "website designer near me" (4,400 a month in India, difficulty 28, September number), from the owner's keyword research.
// India website set, post 4 of 6. Big-business angle (a shipping company with crew families along the whole coast). Approved plan of 15 Dec 2026.
// Pages read first (16 Dec 2026): freelancer-or-agency pages of 1,030 to 2,582 words. Good: side-by-side table, ownership advice on two, price ranges.
// Missing: what the Copyright Act assumes when the agreement is silent, what to do when a designer disappears, hidden subcontracting,
// a trial job, what truly has to be nearby, a tool, a film. No competitor names.
// Not repeated here: the US and Canada "near me" pages (local ranking, time zones, French) and the Pune page (three-year cost, domain law).
const IMG = '/assets/images/blog/website-designer-near-me-india/';

// points: [one person, company in your city, remote team]
const Q = [
  ['How big is the website?', [['A few pages', 3, 1, 1], ['Up to about fifty pages', 1, 2, 2], ['Hundreds of pages, or many branches', 0, 2, 3]]],
  ['What must it connect to?', [['Nothing much', 3, 1, 1], ['Payments or bookings', 1, 2, 2], ['Our stock, accounts or ERP', 0, 1, 3]]],
  ['It stops working on a Sunday', [['It can wait until Monday', 2, 1, 1], ['We lose money every hour', 0, 2, 3]]],
  ['Must they come to your building?', [['Once, or not at all', 2, 1, 3], ['Every few weeks', 1, 3, 0], ['Every week', 0, 4, 0]]],
  ['Who writes the words and takes the pictures?', [['We do', 2, 1, 2], ['They should', 0, 3, 2]]],
  ['How many people must say yes?', [['One', 3, 1, 1], ['Two or three', 1, 2, 2], ['A whole committee', 0, 3, 2]]],
];
const TOOL = `
<style>
.wf{ border:1px solid var(--line); border-radius:18px; padding:22px; background:var(--paper-alt); margin:22px 0 10px; }
.wf-in{ display:grid; gap:12px; margin-top:14px; }
@media (min-width:760px){ .wf-in{ grid-template-columns:1fr 1fr; } }
.wf label{ display:flex; flex-direction:column; justify-content:space-between; gap:8px; background:#fff; border:1px solid var(--line); border-radius:12px; padding:14px 16px; line-height:1.35; }
.wf select{ width:100%; box-sizing:border-box; font:inherit; font-weight:600; color:#0B2036; padding:10px 12px; min-height:48px; border:1px solid #8794a5; border-radius:8px; background:#fff; }
.wf select:focus-visible{ outline:2px solid #0B2036; outline-offset:2px; }
.wf-r{ margin-top:18px; padding:20px; border-radius:14px; background:#0B2036; color:#cfd8e3; line-height:1.5; }
.wf-r b{ display:block; color:#fff; font-size:1.5rem; line-height:1.25; }
.wf-r p{ margin:8px 0 0; }
.wf-b{ display:grid; grid-template-columns:minmax(0,11.5em) 1fr; gap:8px 14px; align-items:center; margin-top:16px; font-size:.95rem; }
.wf-b i{ display:block; height:12px; border-radius:6px; background:#5CC28E; min-width:4px; }
</style>
<div class="wf" id="wf">
  <p style="margin:0"><strong>Think of the website you need, not the one you have.</strong> Six answers.</p>
  <div class="wf-in">
    ${Q.map(([q, o], i) => `<label><span>${q}</span><select id="wf-${i}">${o.map((x) => `<option value="${x.slice(1).join(',')}">${x[0]}</option>`).join('')}</select></label>`).join('\n    ')}
  </div>
  <div class="wf-r" id="wf-r" aria-live="polite"><b>One good freelancer fits this job.</b><p>It is small and clear, and one person will care for it well. Ask who steps in when they are ill, and keep every login yourself.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('wf'), out = document.getElementById('wf-r');
  var N = ['A freelancer', 'A company in your city', 'A remote team'];
  var T = [['One good freelancer fits this job.', 'It is small and clear, and one person will care for it well. Ask who steps in when they are ill, and keep every login yourself.'],
    ['Look for a company in your city.', 'You need people in your building more than you need rare skills. Ask which of them will really do the work, and meet that person.'],
    ['A remote team can do this well.', 'The job needs several skills more than it needs short travel. Ask for one named contact and something working to look at every week.']];
  function run() {
    var s = [0, 0, 0];
    Array.prototype.forEach.call(box.querySelectorAll('select'), function (e) { e.value.split(',').forEach(function (v, i) { s[i] += Number(v); }); });
    var top = Math.max.apply(null, s), w = [0, 1, 2].filter(function (i) { return top - s[i] < 2; }), k = s.indexOf(top), h, t;
    if (w.length === 1) { h = T[k][0]; t = T[k][1]; }
    else { h = 'It is close. Talk to both kinds.'; t = w.map(function (i) { return N[i]; }).join(' and ').replace(/ and A/g, ' and a') + ' could each do this. Give each the same small trial job, described below, and let the work decide.'; }
    out.innerHTML = '<b>' + h + '</b><p>' + t + '</p><div class="wf-b">' + s.map(function (v, i) { return '<span>' + N[i] + '</span><i style="width:' + Math.round(v / 17 * 100) + '%"></i>'; }).join('') + '</div>';
  }
  box.addEventListener('change', run); run();
})();
</script>`;

module.exports = {
  url: '/blog/website-designer-near-me-india/',
  title: 'Website Designer Near Me: Who Fits Your Job? | TechAuditPros',
  description: 'Website designer near me: freelancer, local company or remote team? Answer six questions, and see who owns the work if you sign nothing.',
  h1: 'Website designer near me: freelancer, local company or remote team?',
  lede: 'The map shows who is close. It cannot show who will answer in two years. Here is how to tell which kind of website designer fits your job, what must really be nearby, and the one page to sign before anybody opens a design program.',
  datePublished: '2026-12-16',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Website designer near me: a ship captain holds his daughter high on the quay, with his wife laughing beside them and a large ship behind.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Should I hire a freelancer or a company?', 'Who owns my website design in India?', 'My website designer is not replying. What now?', 'How do I test a website designer?'],
  llms: 'Website designer near me, for owners and managers in India: what the map results are based on, a six-question tool that suggests a freelancer, a company in your city or a remote team, what the Copyright Act 1957 assumes when a design agreement is silent (the author owns it, five years, India only), a plan for the day a designer stops replying, a two-week trial job, what truly has to be nearby, and three sample screens for a made-up shipping company',

  hubPic: { src: IMG + 'wdn-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wdn-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a very large container ship passing an Indian lighthouse at dusk, with a small girl on the rocks holding up a lamp.',
    caption: 'An AI-made picture. The captain on that ship is her father. The short film below is about the one evening he was near.' },

  answerHtml: `
<p><span class="tag">Short answer</span>A website designer near you is the right choice when the work needs somebody in your building often. For a small, clear website, one good freelancer is enough. For a large one that connects to stock, bookings or accounts, choose a team, and then distance matters less than answers. Whoever you pick, sign one page that gives you the design and the code, because Indian copyright law does not do that for you.</p>`,

  sections: [
    {
      id: 'what-the-map-knows', toc: 'What the map knows', h2: 'What does "website designer near me" really show you?',
      html: `
<p>It shows businesses that match the words, are close to your phone, and are well known online. Google says its local results are <a href="https://support.google.com/business/answer/7091" rel="noopener">mainly based on relevance, distance and popularity</a>. Those are sensible things to measure. None of them is "finishes on time".</p>
<p>So use the map for what it is good at: making a first list. Then read the reviews for one thing only. Skip "great service" and look for somebody who writes about the second year: a change that was made, a problem on a holiday, a call that was answered. Two reviews like that are worth more than fifty with five stars and no words.</p>`,
    },
    {
      id: 'three-kinds', toc: 'Three kinds of designer', h2: 'Freelancer, local company or remote team: what is the difference?',
      html: `
<p>All three can be excellent, and each has one weak place. Knowing the weak place in advance is most of the job.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col"></th><th scope="col">A freelancer</th><th scope="col">A company in your city</th><th scope="col" class="us">A remote team</th></tr></thead>
<tbody>
<tr><th scope="row">You talk to</th><td>The person who does the work</td><td>Usually a manager</td><td class="us">One contact, by call and message</td></tr>
<tr><th scope="row">Very good at</th><td>Small sites, quick changes, one clear style</td><td>Meetings, photo days, training your staff in the room</td><td class="us">Larger sites and connections to other systems</td></tr>
<tr><th scope="row">The weak place</th><td>Illness, a new job, a long holiday</td><td>The work may be passed on to somebody you never meet</td><td class="us">Silence, if nobody agreed when to talk</td></tr>
<tr><th scope="row">So ask</th><td>"Who opens my website if you cannot?"</td><td>"May I meet the person who will build it?"</td><td class="us">"What will I see every Friday?"</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>About that passing on of work: it is normal in this trade and often gives a good result. What hurts is finding out later. Ask directly, and have the answer written into the agreement, with the name of the person responsible.</p>`,
    },
    {
      id: 'who-fits', toc: 'Who fits your job?', h2: 'Which kind of website designer fits your job?',
      html: `
<p>Answer for the website you want to have. The result changes as you choose.</p>
${TOOL}
<p>The points behind it are our own judgement, from building websites and business software. We are a remote team for most people who read this, so we gave a local company the win whenever somebody has to visit you often. Nothing you choose leaves your browser.</p>`,
    },
    {
      id: 'who-owns-it', toc: 'Who owns the work?', h2: 'Who owns the design if you sign nothing?',
      html: `
<p>Very often, the person who made it. Many owners believe that paying the bill settles this. Under <a href="https://lawgist.in/copyright-act/17" rel="noopener">section 17 of the Copyright Act, 1957</a>, the author of a work is its first owner. An employer owns what employees make at work, and there is an exception for ordered photographs and films. A freelancer or an outside company is not your employee.</p>
<p>To move the rights to you, there must be a signed paper. <a href="https://lawgist.in/copyright-act/19" rel="noopener">Section 19</a> also says what happens when that paper leaves things out, and these are worth knowing before you sign.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">If the agreement says nothing about</th><th scope="col">The law assumes</th><th scope="col" class="us">So write</th></tr></thead>
<tbody>
<tr><th scope="row">Moving the rights at all</th><td>They stay with the maker</td><td class="us">"The maker assigns the copyright to our company", signed by the maker</td></tr>
<tr><th scope="row">How long</th><td>Five years</td><td class="us">"For the full term of copyright"</td></tr>
<tr><th scope="row">Where</th><td>India only</td><td class="us">"Worldwide"</td></tr>
<tr><th scope="row">Rights you do not use</th><td>They lapse after one year</td><td class="us">"The rights do not lapse if they are not used"</td></tr>
</tbody>
</table>
</div>
<p>Five years passes quickly. A company that sells abroad, or may be sold one day, should have these four lines in every design agreement, for the logo too. Parts the designer did not make, such as fonts, stock pictures and plugins, keep their own licences, so ask for a list. This is our plain summary. Your lawyer should read the final words.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a website for people who are never near',
      html: `
<p>Demo Neelkadal Lines is a shipping company we made up. Its ships are at sea, its customers are in four countries, and the families of its crew live in villages all along the Indian coast. Nobody is near anybody. So the website has to do the job that being near usually does: tell people where things are, and who to call. Every screen says SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wdn-desk.webp" alt="Sample homepage of a made-up shipping company: a large ship at dusk, a search box for a container or ship, and a list of ships with their next port." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wdn-tab.webp" alt="Sample office screen: the operations team changes an arrival time once, and sees who will be told: customers, port agent and crew families." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wdn-phone.webp" alt="Sample family page on a phone: the ship Neelkadal Asha is 14 kilometres from the lighthouse and passes at about 6:40 this evening." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: a customer finds a container or a ship in one box. Middle: the office changes one arrival time, and everybody who waits for it is told. Right: the page for crew families, behind a login.</figcaption>
</figure>
<p>The family page is small and cost little thought compared with the rest. It is also the page people would talk about at dinner. When you brief a designer, near or far, tell them about the people who wait for you, and not only about the people who pay you.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wdn-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/website-designer-near-me-india.mp4" type="video/mp4" />
  </video>
  <figcaption>A 42-second film in AI-made pictures and music. A captain's daughter follows her father's ship on a paper map. One evening the family page says he will pass her village. Sample screens close the film.</figcaption>
</figure>`,
    },
    {
      id: 'what-must-be-near', toc: 'What must be nearby', h2: 'What really has to be near you?',
      html: `
<p>Less than most people think, and it is usually not the designer. Split the job, and the question gets easier.</p>
<ul class="rwx-checks">
<li><strong>The camera</strong><span>Real pictures of your people and your place need a photographer who can come back when it rains. Hire this person locally, whoever builds the site.</span></li>
<li><strong>One visit by the person who plans the pages</strong><span>An afternoon on your floor teaches more than ten calls. Ask for it once, at the start, even from a team far away.</span></li>
<li><strong>The language</strong><span>If your customers read Malayalam, Marathi or Tamil, somebody who grew up with it must check every page.</span></li>
<li><strong>Your own person</strong><span>One member of your staff who answers questions within a day. Websites are late for lack of this person more often than for lack of a designer.</span></li>
</ul>
<p>Design, code, search work and care after launch travel perfectly well.</p>`,
    },
    {
      id: 'trial-job', toc: 'Give a trial job', h2: 'How do you test a website designer before the big order?',
      html: `
<p>Pay for one page. Two weeks, a fixed price, a real page that you need anyway. Give the same page to two designers if the final project is large. It costs a little and shows you what no meeting can.</p>
<ol class="rwx-steps">
<li><strong>Days 1 and 2: watch the questions.</strong> A good designer asks who reads the page and what they should do next. Asking only about colours is a sign.</li>
<li><strong>Day 5: ask for a rough version.</strong> Grey boxes are fine. You want to see thinking, early, while it is cheap to change.</li>
<li><strong>Day 8: change your mind about one thing.</strong> On purpose, politely. How they take it tells you about the next two years.</li>
<li><strong>Day 12: open it on an old phone, on mobile data.</strong> In the street, not in the office.</li>
<li><strong>Day 14: ask for the files.</strong> They should arrive the same day, with a short note that explains them.</li>
</ol>
<p>Then count the messages that waited more than one working day. If the number is above two, you have your answer, however pretty the page is.</p>`,
    },
    {
      id: 'stops-replying', toc: 'If they stop replying', h2: 'What can you do when your website designer stops replying?',
      html: `
<p>Stay calm and work from the outside in. It is usually a full calendar and not bad faith, but prepare as if it were permanent.</p>
<ol class="rwx-steps">
<li><strong>Write once, clearly, by email.</strong> Say what you need and by which date. A week is fair.</li>
<li><strong>Find out who holds the name.</strong> Look up your domain in the public search of the <a href="https://www.registry.in/" rel="noopener">.in registry</a>, or the same service for other endings. It shows the company where the name was bought, and when it runs out.</li>
<li><strong>Save what the public can see.</strong> Every page, picture and document. Any web developer can do this in an hour or two.</li>
<li><strong>Follow the money.</strong> Old bills show which hosting company is being paid. If you pay it yourself, it can usually help you back in after checking who you are.</li>
<li><strong>Change the locks.</strong> Once you are in, change the passwords, add a second person from your company, and remove logins nobody uses.</li>
<li><strong>Read what you signed.</strong> If the design was never assigned to you, ask a lawyer before you copy it into a new site.</li>
</ol>
<p>If your website works today, spend ten minutes on step two anyway. Which logins to hold, and in whose name, is explained in our <a href="/blog/web-design-company-pune/">guide to choosing a web design company</a>.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'Where TechAuditPros fits',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. If you are in or around Kochi, we are the company in your city, and here is <a href="/in/website-design-kochi/">our website work in Kochi</a>. For everybody else we are the remote team in the table above: video calls, WhatsApp and email, one contact, and something to look at every week.</p>
<p>We are a good choice when the website has to work with stock, orders or an ERP. The <a href="/results/viraat-marine-erp/">shipyard ERP case</a> shows that side of us. For five simple pages, a careful freelancer near you may serve you just as well, and we will say so. See all <a href="/website-design/">website services</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Far away, and still easy to reach.', text: 'You want a trusted team, near or far, and authoritative answers in writing. That is how TechAuditPros works. Tell us what your website has to do and who waits for it. We will reply by email or WhatsApp with first thoughts, and tell you if somebody near you would be the better choice.' },

  faq: [
    { q: 'How do I find a good website designer near me?', a: 'Use the map to make a list of five. Open a website each one built more than a year ago, on your phone, and see whether it still works and looks cared for. Call one of those owners. Then give the best one or two a small paid trial page before the full project.' },
    { q: 'Is it better to hire a freelancer or a web design company?', a: 'For a few pages with one decision maker, a freelancer is often the better and simpler choice. For a large website, for connections to payments, stock or accounts, or when downtime costs you money, choose a company or a team, because more than one person will know how your site works.' },
    { q: 'Who owns a website made by a freelancer in India?', a: 'Unless a signed agreement says otherwise, the freelancer is the first owner of the copyright in the design and code, under section 17 of the Copyright Act, 1957. Ask for a written assignment that names the work and says "for the full term of copyright" and "worldwide". If no period is stated, the law assumes five years.' },
    { q: 'What should I do if my website designer is not responding?', a: 'Write once by email with a clear date. Meanwhile look up where your domain is registered, save every public page, and find out who is paid for the hosting. With proof of who you are, the registrar or hosting company can often help you regain access. Then change every password.' },
    { q: 'Can a website designer work for me without visiting?', a: 'Yes, for most websites. Video calls and a private link that shows progress every week replace most meetings. One visit at the start still helps when you have a factory, a hospital or a large shop. Hire the photographer locally in any case.' },
    { q: 'How much does a website designer charge in India?', a: 'Prices differ so widely that an average tells you little. Ask for the price of the first version and the price of one year of care separately, and compare offers for the same list of pages. Our guide to website cost in India explains what moves the number.' },
    { q: 'Is Demo Neelkadal Lines a real shipping company?', a: 'No. We invented the company, its ships and its people for this guide, and designed the sample screens ourselves. The laws we link to are real.' },
  ],

  video: {
    name: 'Near: a short story about a ship and a lamp',
    description: 'In 42 seconds, told in AI-made pictures and music: Tara, nine, lives in a fishing village in Kerala and moves a paper boat across a map, because her father Arjun is the captain of a very large ship. In the shipping company\'s office, Maya and Leo open a page for crew families. One evening the page says that his ship will pass the village. Tara runs to the lighthouse with a lamp. High on the bridge, her father sees the small light and answers. On-screen words: "Her father is always far away. Tonight the map said: near. So she ran with a lamp. Near is knowing where to look." Three sample screens follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/website-designer-near-me-india.mp4',
    poster: IMG + 'wdn-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-16T11:05:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/web-design-company-pune/' },
    { tag: 'Guide', url: '/blog/website-development-cost-in-india-what-moves-the-number.html' },
    { tag: 'Guide', url: '/blog/wordpress-website-development-mumbai/' },
    { tag: 'Guide', url: '/blog/ecommerce-website-development-mumbai/' },
    { tag: 'Kochi', url: '/in/website-design-kochi/', title: 'Website design in Kochi' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
  ],

  sources: [
    { label: 'Google Business Profile Help: how local results are ranked', url: 'https://support.google.com/business/answer/7091' },
    { label: 'Copyright Act, 1957, section 17: first owner of copyright (copy on LawGist)', url: 'https://lawgist.in/copyright-act/17' },
    { label: 'Copyright Act, 1957, section 19: mode of assignment (copy on LawGist)', url: 'https://lawgist.in/copyright-act/19' },
    { label: '.IN Registry: public domain search', url: 'https://www.registry.in/' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design and software company ourselves, with the help of AI tools. The picture at the top and the pictures in the film are AI-made. The music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo Neelkadal Lines is invented. This is general information, not legal advice for your case. Checked on 16 December 2026.',
};
