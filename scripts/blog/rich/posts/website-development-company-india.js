'use strict';
// Target: "website development company" (6,600 a month in India, difficulty 45) and "web design company in india" (2,400, difficulty 52),
// September numbers from the owner's keyword research. India website set, post 6 of 6. Big-business angle (a bridge and tunnel builder).
// Approved plan of 15 Dec 2026. Pages read first (16 Dec 2026): five agency and tender-advice pages of 1,854 to 3,454 words.
// Good: service lists, a tender table and a scoring method on one. Missing: who inside the buyer must agree, a scoring tool you can use,
// the data-protection contract line, the security audit explained, moving a site without losing Google, a film. No competitor names.
// Not repeated here: the Canada "how to choose" page and the Pune page (three-year cost, ownership) are linked or left alone.
const IMG = '/assets/images/blog/website-development-company-india/';

const C = [
  ['They have done something like this', 3],
  ['The people we met will do the work', 3],
  ['Security and data', 2],
  ['Care after launch', 2],
  ['Price for three years', 2],
];
const D = [[4, 2, 3, 3, 4], [3, 5, 4, 4, 2], [5, 2, 4, 2, 3]];
const opts = (from, to, sel) => Array.from({ length: to - from + 1 }, (_, i) => from + i).map((v) => `<option${v === sel ? ' selected' : ''}>${v}</option>`).join('');
const TOOL = `
<style>
.cs{ border:1px solid var(--line); border-radius:18px; padding:22px; background:var(--paper-alt); margin:22px 0 10px; }
.cs-g{ margin-top:14px; display:grid; gap:10px; }
.cs-l{ background:#fff; border:1px solid var(--line); border-radius:12px; padding:14px 16px; display:grid; gap:10px; grid-template-columns:repeat(4,1fr); align-items:end; }
.cs-l strong{ grid-column:1/-1; line-height:1.35; }
@media (min-width:760px){ .cs-l{ grid-template-columns:1fr repeat(4,92px); align-items:center; } .cs-l strong{ grid-column:auto; } }
.cs label{ display:block; font-size:.86rem; line-height:1.3; }
.cs select{ width:100%; box-sizing:border-box; margin-top:4px; font:inherit; font-size:1.1rem; font-weight:600; color:#0B2036; min-height:46px; padding:6px 8px; border:1px solid #8794a5; border-radius:8px; background:#fff; }
.cs select:focus-visible{ outline:2px solid #0B2036; outline-offset:2px; }
.cs-r{ margin-top:18px; padding:20px; border-radius:14px; background:#0B2036; color:#cfd8e3; line-height:1.5; }
.cs-r b{ display:block; color:#fff; font-size:1.45rem; line-height:1.25; }
.cs-r p{ margin:8px 0 0; }
.cs-b{ display:grid; grid-template-columns:auto 1fr auto; gap:8px 14px; align-items:center; margin-top:16px; }
.cs-b i{ display:block; height:14px; border-radius:7px; background:#33465c; overflow:hidden; }
.cs-b i em{ display:block; height:100%; background:#5CC28E; }
</style>
<div class="cs" id="cs">
  <p style="margin:0"><strong>Score three companies.</strong> First how much each point matters to you (1 to 3), then your marks (1 to 5).</p>
  <div class="cs-g">${C.map(([t, w], i) => `
    <div class="cs-l"><strong>${t}</strong><label>Matters<select id="cs-w${i}" aria-label="How much it matters: ${t}">${opts(1, 3, w)}</select></label>${[0, 1, 2].map((k) => `<label>${'ABC'[k]}<select id="cs-${k}${i}" aria-label="Company ${'ABC'[k]}: ${t}">${opts(1, 5, D[k][i])}</select></label>`).join('')}</div>`).join('')}
  </div>
  <div class="cs-r" id="cs-r" aria-live="polite"><b>Company B leads, but look again.</b><p>The marks appear here.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('cs'), out = document.getElementById('cs-r'), P = ${JSON.stringify(C.map((x) => x[0].charAt(0).toLowerCase() + x[0].slice(1)))};
  function v(i) { return Number(document.getElementById('cs-' + i).value); }
  function run() {
    var W = 0, s = [0, 0, 0], k, i, w;
    for (i = 0; i < 5; i++) { w = v('w' + i); W += w * 5; for (k = 0; k < 3; k++) s[k] += w * v('' + k + i); }
    s = s.map(function (x) { return Math.round(x / W * 100); });
    var o = [0, 1, 2].sort(function (a, b) { return s[b] - s[a]; }), a = o[0], gap = s[a] - s[o[1]], N = 'ABC', h, t, low = [];
    for (i = 0; i < 5; i++) if (v('w' + i) === 3 && v('' + a + i) <= 2) low.push(P[i]);
    if (gap < 5) { h = 'Too close to decide on paper.'; t = 'Companies ' + N.charAt(a) + ' and ' + N.charAt(o[1]) + ' are ' + (gap === 0 ? 'level' : gap + (gap === 1 ? ' point' : ' points') + ' apart') + '. Give both the same small paid job.'; }
    else { h = 'Company ' + N.charAt(a) + ' leads by ' + gap + ' points.'; t = 'Now call two of their customers before you tell anybody.'; }
    if (low.length) t += ' Careful: Company ' + N.charAt(a) + ' is weak on something you marked as very important (' + low.join('; ') + '). Ask about it first. A good total can hide it.';
    out.innerHTML = '<b>' + h + '</b><p>' + t + '</p><div class="cs-b">' + [0, 1, 2].map(function (k) { return '<span>' + N.charAt(k) + '</span><i><em style="width:' + s[k] + '%"></em></i><span>' + s[k] + '</span>'; }).join('') + '</div>';
  }
  box.addEventListener('change', run); run();
})();
</script>`;

module.exports = {
  url: '/blog/website-development-company-india/',
  title: 'Website Development Company in India: Guide | TechAuditPros',
  description: 'Choosing a website development company in India for a larger business: who must agree, a two-page brief, a scoring tool, security and data.',
  h1: 'How to choose a website development company in India: a guide for larger businesses',
  lede: 'In a large company, the website belongs to everybody and to nobody. Marketing wants it beautiful, IT wants it safe, legal wants it quiet and purchase wants it cheap. This guide helps you choose a web design company in India that all four can live with.',
  datePublished: '2026-12-16',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Website development company in India: an engineer in a white helmet laughs with school children on a new bridge at sunrise.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What should be in a website tender?', 'How do we score three companies?', 'What does the data law ask of our web company?', 'How do we change websites without losing Google?'],
  llms: 'How a larger business chooses a website development company in India: the four departments that must agree, a two-page brief, a scoring tool for three companies that warns when a good total hides a weak point, security audits and CERT-In empanelled auditors, the contract clause and one-year logs in rule 6 of the DPDP Rules 2025, moving to a new website without losing Google, questions for a reference call, and three sample screens for a made-up bridge builder',

  hubPic: { src: IMG + 'wdc-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wdc-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a huge cable bridge being built over a wide green river in India at dawn, with cranes, barges and hundreds of workers.',
    caption: 'An AI-made picture. The engineer who leads this site grew up on the far side of the river. The short film below is about the morning the bridge opens.' },

  answerHtml: `
<p><span class="tag">Short answer</span>To choose a website development company in India for a larger business, first get marketing, IT, legal and purchase to agree on one page. Send a two-page brief with a budget range to three to five companies. Score them on similar work, the people you met, security, care after launch and the cost of three years. Call two customers of the winner. Then sign a contract that says how you can leave.</p>`,

  sections: [
    {
      id: 'four-people', toc: 'Who has to agree', h2: 'Who in your company has to agree first?',
      html: `
<p>Large websites rarely fail because of code. They fail because a department was asked too late. Before you speak to any web design company, sit down for one hour with these four people and fill in the last column.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Who</th><th scope="col">What they are afraid of</th><th scope="col" class="us">The question to settle now</th></tr></thead>
<tbody>
<tr><th scope="row">Marketing</th><td>A dull site that nobody finds</td><td class="us">Which three things must a visitor be able to do?</td></tr>
<tr><th scope="row">IT</th><td>A hole in the wall, and a system nobody can repair</td><td class="us">Where will it run, and who may log in?</td></tr>
<tr><th scope="row">Legal</th><td>A promise or a form that breaks a rule</td><td class="us">Which personal details do we really need to ask for?</td></tr>
<tr><th scope="row">Purchase</th><td>A low price that grows</td><td class="us">How will we compare three years, and not only the first bill?</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Then choose one person who decides when the four disagree. Write the name at the top of the brief. Companies that bid will trust you more, and the good ones will price it lower, because waiting is what they fear.</p>`,
    },
    {
      id: 'brief', toc: 'A two-page brief', h2: 'What should be in the brief or tender?',
      html: `
<p>Two pages. Forty-page tenders bring forty-page answers, and nobody reads either. Put in:</p>
<ol class="rwx-steps">
<li><strong>Who you are and who visits.</strong> Buyers, job seekers, investors, neighbours of your sites. Put them in order of importance.</li>
<li><strong>What must be better in one year.</strong> "More enquiries from hospitals" is useful. "A modern look" is not.</li>
<li><strong>What it must connect to.</strong> Name the systems and the person who knows each one.</li>
<li><strong>What you have.</strong> The number of pages, languages, pictures, and what may be thrown away.</li>
<li><strong>The budget, as a range.</strong> Without it you will compare a bicycle with a truck. You lose nothing, because you are asking several companies.</li>
<li><strong>How you will decide.</strong> Share your points and their weight, and the date of your answer. Then keep the date.</li>
</ol>
<p>For the list of things that should be delivered, use the sheet in our guide to <a href="/blog/web-design-services-india/">web design services, line by line</a>.</p>`,
    },
    {
      id: 'score', toc: 'Score three companies', h2: 'How do you compare three website development companies fairly?',
      html: `
<p>Agree on the weight of each point before the first meeting. Otherwise the last company you saw wins, or the one with the best lunch. The numbers below are an example. Put in your own.</p>
${TOOL}
<p>Let each of your four people score alone first, then compare. Where the marks are far apart, you have found something worth talking about. Nothing you choose leaves your browser.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a website for a company that builds bridges',
      html: `
<p>Demo Nadipaar Infra is a builder of bridges and tunnels that we made up. It has four thousand people, and its website used to be a list of finished projects with a photograph of the chairman. But the people who needed it most were a welder in Odisha looking for work, a steel supplier with a question, and a village that wanted to know when the road would open. Every screen says SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wdc-desk.webp" alt="Sample homepage of a made-up bridge builder: a large cable bridge, and three clear doors for clients, workers and suppliers, and people who live nearby." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wdc-tab.webp" alt="Sample project page: the bridge is 92 percent finished, with dates for noise, road closures and the opening day." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wdc-phone.webp" alt="Sample job page on a phone: welders needed, with pay day, room, food and one button to call, in Hindi and English." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: three doors, one for each kind of visitor. Middle: the page for people who live beside the site. Right: a job page that answers what a welder asks first, in two languages.</figcaption>
</figure>
<p>A company of this size also has investors and the press, and they have their pages. They were simply not put first. Deciding who comes first is the hardest part of a large website, and no supplier can do it for you.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wdc-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/website-development-company-india.mp4" type="video/mp4" />
  </video>
  <figcaption>A 42-second film in AI-made pictures and music. A girl crosses a river by boat to reach school. Years later she comes back as an engineer. Sample screens close the film.</figcaption>
</figure>`,
    },
    {
      id: 'security', toc: 'Security', h2: 'How do you check the security of a website development company?',
      html: `
<p>Ask for a test by somebody else. A company should not mark its own homework, and a good one will be glad that you ask.</p>
<ul class="rwx-checks">
<li><strong>An outside audit before launch</strong><span>CERT-In, the government's cyber security team, publishes a <a href="https://www.cert-in.org.in/PDF/Empanel_org.pdf" rel="noopener">list of approved auditing organisations</a>. Government buyers usually require one from that list. For a private company it is a sensible choice.</span></li>
<li><strong>Who pays for the repairs</strong><span>Faults found by the audit belong to the builder. Write it down, and plan two weeks for it.</span></li>
<li><strong>Names instead of "admin"</strong><span>Each person has their own login, with a second step on the phone. When somebody leaves, one login is closed.</span></li>
<li><strong>A date for the next test</strong><span>Once a year, and after every large change.</span></li>
</ul>
<p>If you run WordPress, our <a href="/blog/wordpress-website-development-mumbai/">guide for larger WordPress sites</a> goes deeper, with updates, backups and the reporting rule.</p>`,
    },
    {
      id: 'data', toc: 'Personal data', h2: 'What does the data protection law ask of your web company?',
      html: `
<p>When your website collects a name and a phone number, your company is responsible for them, even if the web company runs the server. India's Digital Personal Data Protection Rules were published in November 2025. <a href="https://www.dpdpa.com/dpdparules/rule6.html" rel="noopener">Rule 6</a> lists the least you must do, and three parts belong in your contract with the builder:</p>
<ul class="rwx-checks">
<li><strong>A clause about protection</strong><span>The contract with whoever handles the data for you must include suitable security duties.</span></li>
<li><strong>Control of access, and a record of it</strong><span>Who looked at the data, and when. These records are to be kept for one year.</span></li>
<li><strong>A way to carry on</strong><span>Copies, so that a failure does not mean the data is gone.</span></li>
</ul>
<p>Most of these duties begin eighteen months after publication, which points to May 2027. A website ordered today will be in the middle of its life by then, so put them into this contract. Your lawyer should choose the words.</p>`,
    },
    {
      id: 'moving', toc: 'Moving without losing Google', h2: 'How do you change websites without losing your place in Google?',
      html: `
<p>By treating the old addresses as property. Over the years other websites, customers and search engines have learned them. If they end in an error page on Monday morning, that value is gone, and it comes back slowly.</p>
<ol class="rwx-steps">
<li><strong>Make a list of every old address,</strong> with the number of visits each one had in the last year.</li>
<li><strong>Give each one a new home.</strong> The closest matching page, not the home page for all.</li>
<li><strong>Keep the good pages good.</strong> If a page brings enquiries, keep its words until the move is over.</li>
<li><strong>Leave the signposts standing.</strong> Google asks you to keep redirects <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" rel="noopener">as long as possible, generally at least one year</a>.</li>
<li><strong>Watch for six weeks.</strong> One person looks at errors and enquiries every morning.</li>
</ol>
<p>Ask each company on your list to describe how they did this the last time. It is a simple question, and it separates them quickly.</p>`,
    },
    {
      id: 'reference-call', toc: 'The reference call', h2: 'What should you ask their other customers?',
      html: `
<p>Choose the customer yourself, from the list on their website, and take one whose site is at least two years old. Then ask five things and be quiet after each.</p>
<ul class="rwx-checks">
<li><strong>"Who did you deal with, and are they still there?"</strong></li>
<li><strong>"What went wrong, and what did they do that week?"</strong></li>
<li><strong>"What did you pay in the second year that you did not expect?"</strong></li>
<li><strong>"Can your own staff change a page today?"</strong></li>
<li><strong>"If you could start again, what would you order differently?"</strong></li>
</ul>
<p>Something always goes wrong in a large project. If the customer says everything was perfect, ask the second question once more. You are listening for how people behave on a bad day.</p>
<p>And write the goodbye into the contract while everyone is friendly: what is handed over, in which form, within how many days, and who helps the next company for the first month.</p>`,
    },
    {
      id: 'how-we-work', toc: 'Where we fit', h2: 'Is TechAuditPros the right web design company for you?',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We build websites, the business software behind them, and the search work that brings people to them. Our <a href="/results/viraat-marine-erp/">shipyard ERP case</a> shows the kind of operation we like: many people, real stock and no room for guessing.</p>
<p>We are the wrong choice if you need a hundred people on site next month, or a famous name on the cover of the proposal. We are a good one if you want to know the people who do the work, and speak to them directly. See <a href="/website-design/">website design</a>, <a href="/erp-software/">ERP software</a> and <a href="/in/">our work in India</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Put us on your list of three.', text: 'Score TechAuditPros the same way: a trusted, authoritative company should welcome hard questions. Send us your brief, even if it is half finished. We will reply by email or WhatsApp with the questions we would ask, and say openly if another kind of company would suit you better.' },

  faq: [
    { q: 'How do I choose a website development company in India?', a: 'Agree inside your company first, then send the same two-page brief to three to five companies. Score them on similar work, the people you meet, security, care after launch and the cost over three years. Call two of the winner\'s customers, and sign a contract that explains the handover if you part.' },
    { q: 'Which is the best web design company in India?', a: 'There is no single best one. Lists of the "top ten" are often paid for or written by a company on the list. The best company for you has built something similar, lets you meet the people who will do the work, and has customers who pick up the phone and speak well of it.' },
    { q: 'How much does a website for a large company cost in India?', a: 'It depends on the number of page types, languages, systems to connect and the security tests, more than on the number of pages. Give a budget range in your brief and ask for the first year and the two years after it separately. That makes the offers comparable.' },
    { q: 'How long does a large company website take?', a: 'Plan for several months. Decisions and texts take longer than programming. A useful order is to open the most important part first, and to add further sections every few weeks, so people see progress and you can correct the course.' },
    { q: 'Should we choose a big company or a small one?', a: 'Match the size to the job. A very large supplier suits projects with many teams and strict processes. A smaller one often gives you direct contact with the people who do the work. In both cases, write the names of the key people into the contract.' },
    { q: 'What is a CERT-In empanelled auditor?', a: 'It is an organisation that CERT-In, India\'s national cyber security team, has approved to carry out security audits. The list is public on its website. Government departments usually ask for an audit by one of them before a website goes live, and private companies can do the same.' },
    { q: 'Is Demo Nadipaar Infra a real company?', a: 'No. We invented the company, its bridge and its people for this guide, and designed the sample screens ourselves. The rules and lists we link to are real.' },
  ],

  video: {
    name: 'The other side: a short story about a bridge',
    description: 'In 42 seconds, told in AI-made pictures and music: as a child, Meenakshi crosses a wide river in a small boat every morning to reach her school. Thirty years later she comes back in a white helmet to lead the building of a great bridge. In the company\'s office, Maya and Leo open one clear page for workers, suppliers and the villages nearby, and four thousand people find their way to the site. On the opening morning the school children run across. On-screen words: "Her road to school was a river. Thirty years later she came back. One clear page found her people. Big things start when people find you." Three sample screens follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/website-development-company-india.mp4',
    poster: IMG + 'wdc-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-16T11:45:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/web-design-services-india/' },
    { tag: 'Guide', url: '/blog/website-designer-near-me-india/' },
    { tag: 'Guide', url: '/blog/wordpress-website-development-mumbai/' },
    { tag: 'Guide', url: '/blog/ecommerce-website-development-mumbai/' },
    { tag: 'Guide', url: '/blog/how-to-outsource-web-development-to-india.html' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
  ],

  sources: [
    { label: 'CERT-In: list of empanelled information security auditing organisations', url: 'https://www.cert-in.org.in/PDF/Empanel_org.pdf' },
    { label: 'Digital Personal Data Protection Rules, 2025, rule 6 (copy on dpdpa.com)', url: 'https://www.dpdpa.com/dpdparules/rule6.html' },
    { label: 'Google Search Central: moving a site with changed addresses', url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design and software company ourselves, with the help of AI tools. The picture at the top and the pictures in the film are AI-made. The music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo Nadipaar Infra is invented. This is general information, not legal advice for your case. Checked on 16 December 2026.',
};
