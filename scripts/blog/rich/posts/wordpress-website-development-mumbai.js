'use strict';
// Target: "wordpress website development mumbai" (1,900 a month, difficulty 15, September number), from the owner's keyword research.
// India website set, post 2 of 6. Big-business angle (a large hospital). Approved plan of 15 Dec 2026.
// Pages read first (15 Dec 2026): three agency pages of 995 to 2,914 words. Good: process steps, prices on one, maintenance named.
// Missing in all three: when WordPress is the wrong tool, who may change what, server versions and their end dates, speed numbers
// with a source, the Indian reporting rule, what must be handed over, a tool, a film. No competitor names. No Mumbai office is claimed.
// Not repeated here: the general India guide (/blog/wordpress-website-development-india-done-properly.html) is linked instead.
const IMG = '/assets/images/blog/wordpress-website-development-mumbai/';

const Q = [
  ['a', 'We have the administrator login ourselves'],
  ['n', 'The domain and the hosting are in our company name'],
  ['b', 'A copy is saved every day, and we have tried bringing one back'],
  ['p', 'The server runs PHP 8.3 or newer'],
  ['u', 'Somebody updates WordPress and its plugins every week'],
  ['k', 'We know what each plugin does, and its maker still updates it'],
  ['s', 'Our staff can change a notice or a timing without calling anyone'],
  ['f', 'On a phone, outside the office, the home page is readable in three seconds'],
];
const TOOL = `
<style>
.kr{ border:1px solid var(--line); border-radius:18px; padding:22px; background:var(--paper-alt); margin:22px 0 10px; }
.kr ul{ list-style:none; margin:14px 0 0; padding:0; display:grid; gap:8px; }
@media (min-width:760px){ .kr ul{ grid-template-columns:1fr 1fr; } }
.kr li{ margin:0; }
.kr label{ display:flex; gap:12px; align-items:center; min-height:56px; height:100%; box-sizing:border-box; padding:10px 14px; background:#fff; border:1px solid var(--line); border-radius:12px; cursor:pointer; line-height:1.35; }
.kr input{ width:22px; height:22px; margin:0; flex:none; accent-color:#1B7A4D; }
.kr label:has(input:checked){ border-color:#1B7A4D; }
.kr input:focus-visible{ outline:2px solid #0B2036; outline-offset:2px; }
.kr-r{ margin-top:18px; padding:18px 20px; border-radius:14px; background:#0B2036; color:#cfd8e3; line-height:1.5; }
.kr-r b{ display:block; color:#fff; font-size:1.45rem; line-height:1.25; }
.kr-r p{ margin:8px 0 0; }
.kr-r ol{ margin:12px 0 0; padding-left:22px; color:#fff; }
.kr-r li{ margin:4px 0; }
</style>
<div class="kr" id="kr">
  <p style="margin:0"><strong>Tick what is true today.</strong> If you are not sure, leave it empty. That is an answer too.</p>
  <ul>${Q.map(q => `<li><label><input type="checkbox" value="${q[0]}" /><span>${q[1]}</span></label></li>`).join('')}</ul>
  <div class="kr-r" id="kr-r" aria-live="polite"><b>Start by ticking what you know.</b><p>The answer changes with every tick.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('kr'), out = document.getElementById('kr-r');
  var todo = {
    a: 'Ask your present company for an administrator login in your own name.',
    n: 'Move the domain and the hosting into your company name.',
    b: 'Set up a daily copy, then bring one back on a test site.',
    p: 'Ask the host which PHP version you are on, and plan the move to 8.3 or newer.',
    u: 'Give one person the weekly update, with a day and a name.',
    k: 'List the plugins. Remove the ones nobody can explain.',
    s: 'Give the people on duty a login that can change notices only.',
    f: 'Find the three heaviest things on the home page and fix those first.'
  };
  function run() {
    var t = {}, i = box.querySelectorAll('input'), n = 0, miss = [];
    i.forEach(function (x) { t[x.value] = x.checked; if (x.checked) n++; else miss.push(x.value); });
    var h, p;
    if (!n) { h = 'Start by ticking what you know.'; p = 'The answer changes with every tick.'; miss = []; }
    else if (n === 8) { h = 'Keep it.'; p = 'This is a healthy website. Spend your money on better pages, not on a new design.'; }
    else if (!t.a || !t.n) { h = 'First, get your keys back.'; p = 'Repair or rebuild can wait. Until the logins and names are yours, somebody else decides what happens to your website.'; }
    else if (!t.s && !t.f) { h = 'Rebuild the design, keep the content.'; p = 'It is slow for visitors and closed to your own staff. Those two usually come from the same heavy theme, so repairing around it costs more than it gives back. Your words, pictures and page addresses can stay.'; }
    else if (miss.length <= 2) { h = 'Keep it, and close the gap.'; p = 'Nearly there. A small job, not a project.'; }
    else { h = 'Repair it.'; p = 'The website is worth saving. It needs care before it needs a new look.'; }
    out.innerHTML = '<b>' + h + '</b><p>' + p + '</p>' + (miss.length ? '<ol>' + miss.slice(0, 3).map(function (m) { return '<li>' + todo[m] + '</li>'; }).join('') + '</ol>' : '');
  }
  box.addEventListener('change', run); run();
})();
</script>`;

module.exports = {
  url: '/blog/wordpress-website-development-mumbai/',
  title: 'WordPress Website Development in Mumbai | TechAuditPros',
  description: 'WordPress website development in Mumbai: when it is the right tool, who may change what, how to keep it fast and safe, and what to check.',
  h1: 'WordPress website development in Mumbai: when it is right, and how to keep it fast',
  lede: 'A large organisation does not need a website that only one person can change. It needs one that the right people can change in a minute, on a bad night, without breaking it. WordPress can be that. It can also be the slowest thing you own. The difference is how it is built and who looks after it.',
  datePublished: '2026-12-15',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'WordPress website development in Mumbai: a hospital team runs through the rain with umbrellas to meet a car.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Is WordPress good for a big company?', 'Should we repair or rebuild our website?', 'Which PHP version does WordPress need?', 'Who should have the administrator login?'],
  llms: 'WordPress website development for larger organisations in Mumbai: a table of jobs that suit WordPress and jobs that need a separate system, WordPress roles matched to hospital, builder and college staff, Google speed limits (LCP 2.5 seconds, INP 200 milliseconds, CLS 0.1 at the 75th percentile), PHP 8.2 security support ending on 31 December 2026 and the PHP 8.3 recommendation, plugin risk figures, the CERT-In reporting duty, an interactive keep, repair or rebuild check, a handover list, and three sample screens for a made-up hospital',

  hubPic: { src: IMG + 'wwm-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wwm-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a hospital night manager in a green jacket leading her team through heavy rain with open umbrellas.',
    caption: 'An AI-made picture of a team that knew the car was coming. Why the website mattered that night is in the short film below.' },

  answerHtml: `
<p><span class="tag">Short answer</span>WordPress is the right choice in Mumbai when your own staff must publish often: notices, doctors, projects, courses, news. It is the wrong place for patient records, live stock or customer accounts; connect those instead. It stays fast with a light theme and few plugins, and safe with weekly updates, daily copies and a current PHP version. Keep the administrator login in your own name.</p>`,

  sections: [
    {
      id: 'right-tool', toc: 'When it is right', h2: 'Is WordPress right for a large business in Mumbai?',
      html: `
<p>Yes, for the part people read. No, for the part that counts money, beds or stock. Most large organisations need both, side by side.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Organisation</th><th scope="col" class="us">Let WordPress do this</th><th scope="col">Keep this in its own system</th></tr></thead>
<tbody>
<tr><th scope="row">Hospital</th><td class="us">Notices, doctors, timings, how to reach us</td><td>Patient records, reports, billing</td></tr>
<tr><th scope="row">Builder</th><td class="us">Projects, floor plans, site progress</td><td>Bookings, payments, customer files</td></tr>
<tr><th scope="row">College</th><td class="us">Courses, faculty, dates, news</td><td>Admissions, fees, marks</td></tr>
<tr><th scope="row">Shipping or logistics firm</th><td class="us">Services, offices, certificates, careers</td><td>Container tracking, customer rates</td></tr>
<tr><th scope="row">Media or publishing house</th><td class="us">Nearly everything. This is what it was made for.</td><td>Subscriptions and payments</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The two halves can talk. A visitor presses "Book" on the website and lands in the booking system without noticing the join. If a company offers to keep medical reports or customer accounts inside a WordPress plugin because it is quicker, ask for another plan.</p>
<p>And if your website is five pages that change once a year, you may not need WordPress at all. Plain pages are faster and need less care. Our <a href="/blog/wordpress-website-development-india-done-properly.html">general guide to WordPress in India</a> covers smaller businesses.</p>`,
    },
    {
      id: 'who-can-change', toc: 'Who may change what', h2: 'Who should be able to change the website?',
      html: `
<p>More people than today, each with less power. WordPress has had this built in for years, and it is easy to overlook. The four roles below come from the <a href="https://wordpress.org/documentation/article/roles-and-capabilities/" rel="noopener">official WordPress documentation</a>. The people are our example.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Role</th><th scope="col">What it can do</th><th scope="col" class="us">In a hospital, for example</th></tr></thead>
<tbody>
<tr><th scope="row">Contributor</th><td>Writes, but cannot publish</td><td class="us">A doctor who writes health advice</td></tr>
<tr><th scope="row">Author</th><td>Publishes their own posts</td><td class="us">The events team</td></tr>
<tr><th scope="row">Editor</th><td>Publishes and changes everyone's posts</td><td class="us">Communications head, night manager</td></tr>
<tr><th scope="row">Administrator</th><td>Everything, including breaking it</td><td class="us">Two people, by name. Not six.</td></tr>
</tbody>
</table>
</div>
<p>A developer can cut a role even finer, so that the person on night duty sees only one thing: the notice. That is what our sample does. One login for each person, never a shared password on a sticky note, and close the login on the day somebody leaves.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample website', h2: 'See it: a notice, published at night by the person on duty',
      html: `
<p>Demo Sagar Hospital does not exist. We invented it to show one idea: the website is part of how you look after people, not a brochure about it. Every screen says SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wwm-desk.webp" alt="Sample home page for a made-up Mumbai hospital at night: a yellow notice says the main road is under water and the east gate is open, above the headline Whatever the weather, the door is open." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wwm-tab.webp" alt="Sample Put up a notice screen: the message, where it shows, when it comes down by itself, a preview, and a Publish now button for the night manager." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wwm-phone.webp" alt="Sample phone page with the same yellow notice on top, four simple links and buttons to book a visit or call the desk." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: the notice comes before everything else. Middle: the only screen the night manager sees, with a time for the notice to come down by itself. Right: the same message in the hand of someone in a car.</figcaption>
</figure>
<p>Look at the field called "Take it down by itself". Old notices are worse than no notices, because after the third one nobody reads the fourth.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wwm-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/wordpress-website-development-mumbai.mp4" type="video/mp4" />
  </video>
  <figcaption>A 42-second film in AI-made pictures and music. A monsoon night in Mumbai, a road under water, and a couple on their way to the hospital. One person at the night desk changes one line on the website. Sample screens close the film.</figcaption>
</figure>`,
    },
    {
      id: 'keep-it-fast', toc: 'Keep it fast', h2: 'How do you keep a WordPress website fast?',
      html: `
<p>Decide how fast, in numbers, before anybody designs anything. Google publishes <a href="https://web.dev/articles/vitals" rel="noopener">three limits for a good page</a>, and asks that three out of four visits meet them, on phones and on computers separately.</p>
<ul class="rwx-checks">
<li><strong>The main thing appears within 2.5 seconds</strong><span>Usually the top picture or the headline. One picture, in the right size, sent first.</span></li>
<li><strong>The page answers a tap within 200 milliseconds</strong><span>Every chat box, counter and tracking code makes this worse. Keep the ones somebody reads the reports from.</span></li>
<li><strong>Nothing jumps while you read: 0.1 or less</strong><span>Give each picture and banner its space before it loads.</span></li>
</ul>
<p>Then protect the number. Most WordPress websites are fast on the day they open and slow a year later, one plugin at a time. Three habits prevent it:</p>
<ol class="rwx-steps">
<li><strong>A light theme, made for you.</strong> Not a ready-made one with forty layouts, of which you use two.</li>
<li><strong>A new plugin needs a reason and an owner.</strong> Write both down. If the owner leaves, look at the plugin again.</li>
<li><strong>One test each month, on mobile data.</strong> On a train between Dadar and Thane is a fair place to do it.</li>
</ol>
<p>Ask for the three limits in your agreement. A company that builds well will not mind. Our page on <a href="/blog/why-your-website-is-slow-on-indian-mobile-data-five-fixes.html">slow websites on Indian mobile data</a> shows the usual causes.</p>`,
    },
    {
      id: 'keep-it-safe', toc: 'Keep it safe', h2: 'Is WordPress safe enough for a big organisation?',
      html: `
<p>WordPress itself has a good record. What people add to it is the weak part. In <a href="https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/" rel="noopener">one security company's report on 2025</a>, 91 in every 100 new weaknesses were in plugins. WordPress itself had six, all low priority. That company sells protection, so read it with care, but the direction is clear: fewer plugins, updated quickly.</p>
<p><strong>There is also a date to know.</strong> WordPress runs on a server language called PHP. According to the <a href="https://www.php.net/supported-versions.php" rel="noopener">official PHP calendar</a>, version 8.2 gets no more security fixes after 31 December 2026. WordPress <a href="https://wordpress.org/about/requirements/" rel="noopener">recommends 8.3 or newer</a>. Send your host one line today: "Which PHP version is our website on?"</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">How often</th><th scope="col" class="us">What</th><th scope="col">Why</th></tr></thead>
<tbody>
<tr><th scope="row">Every day</th><td class="us">A full copy, kept somewhere else</td><td>A copy on the same server is lost with the server</td></tr>
<tr><th scope="row">Every week</th><td class="us">Updates, first on a test site</td><td>Small security updates can install by themselves; the rest need eyes</td></tr>
<tr><th scope="row">Every month</th><td class="us">Review logins and plugins</td><td>People leave. Plugins are abandoned.</td></tr>
<tr><th scope="row">Twice a year</th><td class="us">Bring a copy back, for practice</td><td>An untested copy is only a hope</td></tr>
</tbody>
</table>
</div>
<p><strong>If it goes wrong, the clock is short.</strong> India's cyber security agency, CERT-In, asks companies to report serious incidents within six hours of noticing them. Its list of incidents includes a changed or defaced website. Its <a href="https://taxguru.in/corporate-law/faqs-cyber-security-directions-28-04-2022.html" rel="noopener">published answers</a> explain which cases are urgent and what to send. Write the phone number and the person into your plan now, and ask your legal team which rules apply to you. We are not lawyers.</p>`,
    },
    {
      id: 'keep-or-rebuild', toc: 'Keep, repair or rebuild?', h2: 'Should you keep, repair or rebuild the website you have?',
      html: `
<p>Many companies in Mumbai already have a WordPress website and a quotation for a new one. Before you sign, spend two minutes here.</p>
${TOOL}
<p>Nothing you tick leaves your browser. It is a guide, not a full check: it does not look at your design or at how people find you. But if it says "keep it" and your quotation says "new website", ask the seller to explain the difference.</p>`,
    },
    {
      id: 'handover', toc: 'What you must receive', h2: 'What should a WordPress company hand over to you?',
      html: `
<p>WordPress is open software under the <a href="https://wordpress.org/about/license/" rel="noopener">GPL licence</a>. Nobody can sell you WordPress itself. You pay for design, building and care, so ask to receive all of it.</p>
<ul class="rwx-checks">
<li><strong>An administrator login in a company email address</strong><span>website@yourcompany, not the personal address of whoever started the project.</span></li>
<li><strong>Domain and hosting bills that come to you</strong><span>We wrote more about this in the <a href="/blog/web-design-company-pune/">guide for companies in Pune</a>. It is the same everywhere.</span></li>
<li><strong>Paid themes and plugins in your company name</strong><span>If the licence belongs to the agency, the updates stop on the day you part.</span></li>
<li><strong>A list of every plugin, with its reason</strong><span>One page. If it needs three pages, there are too many plugins.</span></li>
<li><strong>A test site</strong><span>A private copy where updates are tried before your visitors see them.</span></li>
<li><strong>One hour of training, recorded</strong><span>For the person on duty next year, whom nobody has met yet.</span></li>
</ul>`,
    },
    {
      id: 'in-mumbai', toc: 'Must they be in Mumbai?', h2: 'Does your WordPress company have to be in Mumbai?',
      html: `
<p>We are in Kochi, so we have an interest in this answer. Here is how we see it.</p>
<p><strong>Choose a company in Mumbai</strong> if several departments must sit in one room to agree, if you want photographers and writers on site every week, or if your IT team wants people who can walk into the server room.</p>
<p><strong>Distance matters less</strong> when one person on your side can decide, and the work is design, building and care. Then look at how quickly they answer, whether you can see progress on a private link, and who picks up the phone when the website is down at night. Ask that last question to everyone, in any city.</p>
<p>For pages in Marathi and Hindi, ask who writes them. A machine translation checked by nobody is easy to spot, and it tells people you did not really mean to speak to them.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros can help',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in Mumbai. We work by video call, WhatsApp and email, and you follow the work on a private link.</p>
<p>We build the website and the systems behind it, so the part people read and the part that counts can be planned together. Our <a href="/results/viraat-marine-erp/">shipyard ERP case</a> shows the second kind. If your website only needs repair, we will say so. The page on <a href="/in/mumbai/">our work for Mumbai businesses</a> has more.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Say it once. Reach everyone.', text: 'Tell us who visits your website and what your team wishes it could change without help. We will reply by email or WhatsApp with first thoughts, and tell you if repair is enough.' },

  faq: [
    { q: 'Is WordPress good for a large company website?', a: 'Yes, when many people need to publish pages, notices or news, because it has separate roles for writers, editors and administrators. Keep customer records, stock and payments in their own systems and connect them. For a small website that rarely changes, plain pages are faster and need less care.' },
    { q: 'How much does WordPress website development cost in Mumbai?', a: 'It depends on the design, the number of page types, the languages, and what must be connected, such as bookings. WordPress itself costs nothing to license. Ask for three separate figures: building, yearly running costs, and monthly care. Then compare companies over three years.' },
    { q: 'Which PHP version should a WordPress website use?', a: 'WordPress recommends PHP 8.3 or newer. On the official PHP calendar, version 8.2 stops getting security fixes after 31 December 2026, and 8.3 after 31 December 2027. Your hosting company can tell you which version you are on, and the move should be tried on a test site first.' },
    { q: 'How many plugins are too many?', a: 'There is no official number. A website with twelve plugins that each have a reason, an owner and recent updates is in better shape than one with five that nobody can explain. Remove what is not used, and replace anything its maker has stopped updating.' },
    { q: 'Should we repair our old WordPress website or build a new one?', a: 'Repair it if staff can use it and it loads well, and only updates, copies or logins are missing. Rebuild the design if it is slow and your staff cannot change it, because both usually come from a heavy theme. Your text, pictures and page addresses can be kept.' },
    { q: 'Do we have to report a hacked website in India?', a: 'CERT-In asks companies to report serious cyber incidents within six hours of noticing them, and website defacement is on its list. Its published answers explain which cases fall under the six-hour limit. Ask your legal team how it applies to you, and write down who makes the call before it happens.' },
    { q: 'Is Demo Sagar Hospital a real hospital?', a: 'No. We invented the hospital, its people and its notice for this guide, and designed the sample screens ourselves. The rules and version dates we link to are real.' },
  ],

  video: {
    name: 'Say it once: a short story about one rainy night in Mumbai',
    description: 'In 42 seconds, told in AI-made pictures and music: on a monsoon night in Mumbai the main road to a large hospital is under water. Maya and Leo are in a car, and their baby is on the way. Nisha, the night manager, finds the office empty, so she changes the notice on the website herself. Maya reads it on her phone: "East gate is open. We are waiting for you." The team runs out with umbrellas, and by morning a child is born. On-screen words: "Tonight the main road is under water. They need to know which gate. So Nisha told everyone. In one minute. Say it once. Reach everyone." Three sample screens follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/wordpress-website-development-mumbai.mp4',
    poster: IMG + 'wwm-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-15T23:30:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/wordpress-website-development-india-done-properly.html' },
    { tag: 'Guide', url: '/blog/web-design-company-pune/' },
    { tag: 'Guide', url: '/blog/why-your-website-is-slow-on-indian-mobile-data-five-fixes.html' },
    { tag: 'Mumbai', url: '/in/mumbai/', title: 'Websites, SEO and ERP for Mumbai businesses' },
    { tag: 'Guide', url: '/blog/website-development-cost-in-india-what-moves-the-number.html' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
  ],

  sources: [
    { label: 'WordPress.org: requirements', url: 'https://wordpress.org/about/requirements/' },
    { label: 'WordPress.org: roles and capabilities', url: 'https://wordpress.org/documentation/article/roles-and-capabilities/' },
    { label: 'PHP: supported versions and end dates', url: 'https://www.php.net/supported-versions.php' },
    { label: 'Google, web.dev: Web Vitals', url: 'https://web.dev/articles/vitals' },
    { label: 'State of WordPress security in 2026 (report by a security company)', url: 'https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/' },
    { label: 'CERT-In: questions and answers on the directions of 28 April 2022 (copy on TaxGuru)', url: 'https://taxguru.in/corporate-law/faqs-cyber-security-directions-28-04-2022.html' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design company ourselves, with the help of AI tools. The picture at the top and the pictures in the film are AI-made. The music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo Sagar Hospital is invented. This is general information, not legal or security advice for your case. Checked on 15 December 2026.',
};
