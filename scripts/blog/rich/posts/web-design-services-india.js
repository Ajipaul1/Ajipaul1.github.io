'use strict';
// Target: "web design services" (1,900 a month in India, difficulty 36, September number), from the owner's keyword research.
// India website set, post 5 of 6. Big-business angle (a luxury railway company). Approved plan of 15 Dec 2026.
// Pages read first (16 Dec 2026): service and "what is included" pages of 2,074 to 2,896 words. Good: phases, package tables, left-out items on one.
// Missing: how to check each line on the day it arrives, vague phrases translated, a scope sheet you can take away, the Indian
// accessibility position, a tool, a film. No competitor names.
// Not repeated here: the Australia page (design stages, brief, portfolio, trade marks) and the Pune page (ownership, three-year cost).
const IMG = '/assets/images/blog/web-design-services-india/';

// [label, default on, sentence for the sheet]
const L = [
  ['A map of all pages', 1, 'A list of every page, what each is for, and who it is for, agreed before design starts.'],
  ['Design of the key pages', 1, 'Designs of the home page and each page type, for phone and for computer, with our real words in them.'],
  ['Writing the words', 0, 'All texts written by the supplier after talking with our staff, and approved by us page by page.'],
  ['New photographs', 0, 'One day of photography at our place, with the full-size files and the right to use them anywhere.'],
  ['Building the website', 1, 'The finished website, tested on an older phone on mobile data, and on two common browsers.'],
  ['Pages our staff can change', 1, 'Our staff can change texts, pictures and notices, and have been shown how in a recorded session.'],
  ['Enquiry forms that arrive', 1, 'Every form is tested in front of us, reaches two people, and is also stored in one list.'],
  ['Search basics', 1, 'A title and description for every page, a sitemap, and old addresses that lead to the new pages.'],
  ['Easy to use for everyone', 1, 'The pages follow WCAG 2.2 level AA. The supplier shows the test results and what is still open.'],
  ['A second language', 0, 'All key pages in a second language, checked by a person who grew up with it.'],
  ['Connection to our systems', 0, 'A working connection to the system we name, with a plan for the hour when that system is down.'],
  ['Care for one year', 1, 'Updates, daily copies and small changes for twelve months, with the answering time written down.'],
];
const TOOL = `
<style>
.ls{ border:1px solid var(--line); border-radius:18px; padding:22px; background:var(--paper-alt); margin:22px 0 10px; }
.ls ul{ list-style:none; margin:14px 0 0; padding:0; display:grid; gap:8px; }
@media (min-width:760px){ .ls ul{ grid-template-columns:1fr 1fr; } }
.ls li{ margin:0; }
.ls label{ display:flex; gap:12px; align-items:center; min-height:52px; box-sizing:border-box; padding:8px 14px; background:#fff; border:1px solid var(--line); border-radius:12px; cursor:pointer; line-height:1.35; }
.ls input{ width:22px; height:22px; margin:0; flex:none; accent-color:#0B2036; }
.ls input:focus-visible, .ls button:focus-visible{ outline:2px solid #C2410C; outline-offset:2px; }
.ls-r{ margin-top:18px; padding:22px; border-radius:14px; background:#fff; border:2px solid #0B2036; line-height:1.5; }
.ls-r b{ display:block; font-size:1.25rem; color:#0B2036; }
.ls-r ol{ margin:12px 0 0; padding-left:1.4em; }
.ls-r ol li{ margin:0 0 8px; }
.ls button{ margin-top:14px; font:inherit; font-weight:600; min-height:48px; padding:10px 22px; border:0; border-radius:10px; background:#0B2036; color:#fff; cursor:pointer; }
</style>
<div class="ls" id="ls">
  <p style="margin:0"><strong>Tick what you need.</strong> The sheet below writes itself.</p>
  <ul>${L.map(([t, on], i) => `<li><label><input type="checkbox"${on ? ' checked' : ''} id="ls-${i}" /><span>${t}</span></label></li>`).join('')}</ul>
  <div class="ls-r" aria-live="polite"><b id="ls-h">What we are asking for: ${L.filter((x) => x[1]).length} lines</b><ol id="ls-o">${L.filter((x) => x[1]).map((x) => `<li>${x[2]}</li>`).join('')}</ol></div>
  <button type="button" id="ls-c">Copy this sheet</button>
</div>
<script>
(function () {
  var S = ${JSON.stringify(L.map((x) => x[2]))};
  var g = function (i) { return document.getElementById(i); }, b = g('ls-c');
  function on() { return S.filter(function (t, i) { return g('ls-' + i).checked; }); }
  function run() {
    var a = on();
    g('ls-h').textContent = a.length ? 'What we are asking for: ' + a.length + (a.length === 1 ? ' line' : ' lines') : 'Tick at least one line.';
    g('ls-o').innerHTML = a.map(function (t) { return '<li>' + t + '</li>'; }).join('');
    b.hidden = !a.length; b.textContent = 'Copy this sheet';
  }
  g('ls').addEventListener('change', run);
  b.addEventListener('click', function () {
    var t = 'What we are asking for\\n\\n' + on().map(function (x, i) { return (i + 1) + '. ' + x; }).join('\\n') + '\\n\\nPlease give a price for each line.';
    var ok = function () { b.textContent = 'Copied. Paste it into your email.'; }, no = function () { b.textContent = 'Please select the list and copy it by hand.'; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, no); else no();
  });
})();
</script>`;

module.exports = {
  url: '/blog/web-design-services-india/',
  title: 'Web Design Services: What You Should Get | TechAuditPros',
  description: 'Web design services in India, line by line: what should arrive, how to check it, which phrases hide gaps, and a sheet you can send.',
  h1: 'Web design services: what you should get, line by line',
  lede: 'A quotation with six lines can hide forty decisions. This page opens each line: what should arrive, how you can check it in five minutes without being technical, and a sheet you can send to every company you ask.',
  datePublished: '2026-12-16',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web design services in India: an old railway guard laughs with his family on the platform beside a grand blue and cream train at sunrise.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is included in web design services?', 'How do I check a finished website?', 'Does my website have to be accessible in India?', 'What does "SEO friendly" really mean?'],
  llms: 'Web design services in India, explained for buyers: ten lines of a quotation with what should arrive and how to check each one without technical knowledge, a tool that writes a scope sheet to copy, six vague phrases and what to ask instead, the accessibility position in India after the Supreme Court judgment of November 2024, speed limits from Google, a sign-off method, and three sample screens for a made-up luxury railway',

  hubPic: { src: IMG + 'wds-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wds-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a grand blue and cream train crossing the Rajasthan desert at sunrise with a fort on the hill behind it.',
    caption: 'An AI-made picture. An old railway guard waved trains like this one away for forty years. The short film below is about the day he got in.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Good web design services give you ten things you can hold in your hand: a page map, designs with your real words, the finished website, pages your staff can change, forms that arrive, search basics, pages everyone can use, the files, a recorded lesson, and a year of care. Ask for a price on each line. A line without a price is a line somebody will argue about later.</p>`,

  sections: [
    {
      id: 'ten-lines', toc: 'The ten lines', h2: 'What should web design services include?',
      html: `
<p>Here are the lines we would expect in a good quotation in India, whoever writes it. The last column matters most. It is a check you can do yourself on the day the thing arrives.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">The line</th><th scope="col">What should arrive</th><th scope="col" class="us">How you check it</th></tr></thead>
<tbody>
<tr><th scope="row">Page map</th><td>Every page on one sheet</td><td class="us">Ask a new colleague to find three things on it</td></tr>
<tr><th scope="row">Design</th><td>Key pages, phone and computer</td><td class="us">Your real words are in them, not Latin</td></tr>
<tr><th scope="row">Website</th><td>A private link, then the live site</td><td class="us">Open it in the street on an old phone</td></tr>
<tr><th scope="row">Your own changes</th><td>A login for your staff</td><td class="us">Somebody who was not at the lesson changes a notice</td></tr>
<tr><th scope="row">Forms</th><td>An enquiry that reaches two people</td><td class="us">Send one on a Sunday and see who answers</td></tr>
<tr><th scope="row">Search basics</th><td>Titles, sitemap, old addresses redirected</td><td class="us">Click ten old links from Google. Each lands on a real page</td></tr>
<tr><th scope="row">For everyone</th><td>A test report against WCAG</td><td class="us">Use the site with the keyboard only, then at 200 percent zoom</td></tr>
<tr><th scope="row">Files</th><td>Designs, pictures, code, licences</td><td class="us">They sit in your own folder before the last payment</td></tr>
<tr><th scope="row">Lesson</th><td>A recorded hour for your staff</td><td class="us">You can find the recording a month later</td></tr>
<tr><th scope="row">Care</th><td>Updates, copies, an answering time</td><td class="us">Ask them to bring back yesterday's copy, once</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Words and photographs are not in the table on purpose. Many quotations leave them out without saying so, and then the project waits for months because nobody wrote page four. Decide who does them on the first day.</p>`,
    },
    {
      id: 'your-sheet', toc: 'Make your own sheet', h2: 'What do you need? Make your own list',
      html: `
<p>Send the same list to every company you ask. Then the prices can be compared, and the questions that come back tell you who read it.</p>
${TOOL}
<p>It works in your browser and sends nothing to us. Change the words freely. If a company answers with one total and no prices per line, ask once more, kindly.</p>`,
    },
    {
      id: 'vague-words', toc: 'Phrases that hide gaps', h2: 'Which phrases in a quotation should you ask about?',
      html: `
<p>Most of these are written in good faith. They simply mean one thing to the writer and another to you, and the difference arrives as an extra bill.</p>
<ul class="rwx-checks">
<li><strong>"SEO friendly"</strong><span>Ask: which tasks, on which pages? Titles, redirects and a sitemap are basics. Research, writing and links are a separate service.</span></li>
<li><strong>"Fully responsive"</strong><span>Ask: on which phones was it tested? A page can fit the screen and still be miserable to use with a thumb.</span></li>
<li><strong>"Unlimited changes"</strong><span>Ask: until which date, and what counts as a change? Two planned rounds with real decisions are better than endless small ones.</span></li>
<li><strong>"Premium theme"</strong><span>Ask: whose licence is it, and what happens when it ends? It is fine to use one. It is not fine to find out later.</span></li>
<li><strong>"Content to be provided by client"</strong><span>This is the line that delays websites. Ask for a page-by-page list with dates, and put a name next to each.</span></li>
<li><strong>"Support included"</strong><span>Ask: how many hours, how quickly, and what is a fault and what is a wish?</span></li>
</ul>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: one design that an old man can read',
      html: `
<p>Demo Marudhar Rail is a luxury railway we made up. Its guests come from all over the world and many are over sixty. So the first question in the design was not "which blue?" but "can Raghu read it?" Raghu is seventy-four, his eyes are tired, and he has wanted to make this journey all his life. Every screen says SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wds-desk.webp" alt="Sample homepage of a made-up luxury railway: a blue and cream train in the desert, one clear question about the travel month and one button." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wds-tab.webp" alt="Sample page about comfort on board: step height, width of the doors, help at the station and a person to call, in large type." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wds-phone.webp" alt="Sample booking page on a phone in large letters: coach, cabin, date and one clear button." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: one picture, one question, one button. Middle: the answers an older guest looks for, such as the height of the step. Right: the booking page at the largest letter size, and nothing breaks.</figcaption>
</figure>
<p>Look at the middle screen again. The height of a step is a small fact that took somebody ten minutes with a measuring tape. For some guests it decides the whole journey. Good design services include the person who thinks of asking.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wds-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-design-services-india.mp4" type="video/mp4" />
  </video>
  <figcaption>A 42-second film in AI-made pictures and music. A railway guard waved trains away for forty years and never travelled as a guest. One evening he finds a page he can read. Sample screens close the film.</figcaption>
</figure>`,
    },
    {
      id: 'for-everyone', toc: 'Pages for everyone', h2: 'Does your website have to be accessible in India?',
      html: `
<p>Plan as if the answer is yes. The direction is clear, though the detailed rules are still moving.</p>
<p>India has its own standard for websites and apps, IS 17802, and the international guideline is called <a href="https://www.w3.org/TR/WCAG22/" rel="noopener">WCAG</a>. In November 2024 the <a href="https://api.sci.gov.in/supremecourt/2005/9321/9321_2005_1_1503_56986_Judgement_08-Nov-2024.pdf" rel="noopener">Supreme Court told the government</a> that accessibility rules must be binding and not only advice, and asked for new ones. Financial companies are ahead: a <a href="https://www.bseindia.com/markets/MarketInfo/DownloadAttach.aspx?id=20250807-11&amp;attachedId=a4051814-d719-42e2-8470-82e0c1d15e2c" rel="noopener">SEBI circular of July 2025</a> asks every company it regulates to make its websites and apps follow WCAG. Dates in this field have been moved more than once, so ask your legal team for the position on the day you sign.</p>
<p>Leave the law aside for a moment. Larger letters, strong contrast and buttons that a thumb can hit help the person in bright sun, the tired buyer at midnight and everybody's parents. Put "WCAG 2.2, level AA" into the order as one line. It costs little at the start. Added to a finished website it can cost a great deal.</p>`,
    },
    {
      id: 'how-fast', toc: 'How fast is fast?', h2: 'How fast should the finished website be?',
      html: `
<p>Write numbers into the order, because "fast" is an opinion. Google publishes three limits, called <a href="https://web.dev/articles/vitals" rel="noopener">Core Web Vitals</a>, and measures them on the phones of real visitors:</p>
<ul class="rwx-checks">
<li><strong>The main content shows within 2.5 seconds</strong><span>Usually the large picture or the headline.</span></li>
<li><strong>A tap gets an answer within 200 milliseconds</strong><span>So the menu feels alive under the thumb.</span></li>
<li><strong>Almost nothing jumps while loading, 0.1 or less</strong><span>You press "Book" and not the advert that pushed it away.</span></li>
</ul>
<p>Three visitors out of four should have this experience, says Google. Our own line for India is simple: test on the mobile network, in the place where your customers are. If the site is already slow, start with <a href="/blog/why-your-website-is-slow-on-indian-mobile-data-five-fixes.html">five fixes for slow pages on Indian mobile data</a>.</p>`,
    },
    {
      id: 'say-yes', toc: 'How to say yes', h2: 'How do you accept a finished website?',
      html: `
<p>Slowly, and with a list. Many projects end with a tired "looks good" by message, and six weeks later nobody knows what was agreed.</p>
<ol class="rwx-steps">
<li><strong>Take the sheet you sent at the start.</strong> Go through it line by line with the person who built the site. Each line is done, not done, or no longer wanted.</li>
<li><strong>Ask three people who were not involved.</strong> Give each one task: find a price, send an enquiry, find the address. Watch, and do not help.</li>
<li><strong>Write down what is open, with dates.</strong> Keep a fair part of the payment until it is closed.</li>
<li><strong>Agree on thirty days for faults.</strong> Real visitors find things no test finds. Repairs in that time belong to the job.</li>
<li><strong>Then celebrate a little.</strong> Tell your customers, your staff and your suppliers. A new website that nobody hears about is a very quiet one.</li>
</ol>
<p>What such a list costs depends on the lines you ticked. Our <a href="/blog/website-development-cost-in-india-what-moves-the-number.html">guide to website cost in India</a> shows what moves the number.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'Web design services from TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We design, build and look after websites, and we connect them to business software when that is needed. We work by video call, WhatsApp and email.</p>
<p>You will get a price for each line, so you can take some and leave others. Have a look at <a href="/website-design/">our website service</a>, or at the <a href="/results/viraat-marine-erp/">shipyard ERP case</a> if your website has to talk to a larger system.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your sheet.', text: 'A trusted, authoritative designer is happy to be measured line by line, and so is TechAuditPros. Make the list on this page, change it as you like, and send it. We will reply by email or WhatsApp with questions first, and then a price for each line.' },

  faq: [
    { q: 'What is included in web design services?', a: 'Usually a page map, the design of the key pages, the finished website, search basics, testing and some care after launch. Writing, photography, a second language and connections to other systems are often separate. Ask for a price on each line so that nothing is assumed.' },
    { q: 'What is the difference between web design and web development?', a: 'Design decides what people see, read and do on each page. Development builds it so that it works on every phone, loads quickly and connects to your other systems. Small companies often buy both together. Make sure the person who designs and the person who builds talk to each other.' },
    { q: 'How many design changes should be included?', a: 'Two planned rounds are enough for most pages, if everybody who must agree is in the room for the first one. Agree on a date for each round and collect all comments in one list. Endless small changes usually mean the brief was not clear.' },
    { q: 'How much do web design services cost in India?', a: 'The range is wide because the lists behind the prices are different. Send the same sheet to three companies and ask for a price per line. Then compare the lines, and not the totals. Add the yearly costs for hosting, licences and care before you decide.' },
    { q: 'Does my website need to be accessible in India?', a: 'It is wise to build it that way now. The standard is IS 17802, close to the international WCAG guideline. The Supreme Court asked for binding rules in November 2024, and companies regulated by SEBI already have a circular to follow. Ask your lawyer for the current position for your business.' },
    { q: 'What files should I receive at the end?', a: 'The design files, all pictures in full size, the code, a list of fonts, plugins and themes with their licences, every login, and the recording of the staff lesson. Keep them in a folder that belongs to your company, not to one person.' },
    { q: 'Is Demo Marudhar Rail a real railway?', a: 'No. We invented the railway, its train and its people for this guide, and designed the sample screens ourselves. The standards and judgments we link to are real.' },
  ],

  video: {
    name: 'The guest: a short story about a railway guard',
    description: 'In 42 seconds, told in AI-made pictures and music: Raghu waved trains away from a small desert station in Rajasthan for forty years and never travelled as a guest. He is old now and small letters are hard for him. In the railway company\'s office, Maya and Leo redesign the website with large, clear pages. One evening Raghu reads it himself and books. The next week the whole platform waves, and this time he is inside. On-screen words: "For forty years he waved it goodbye. He could not read the page. So they made it clear. Good design lets people in." Three sample screens follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/web-design-services-india.mp4',
    poster: IMG + 'wds-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-16T11:40:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/website-development-cost-in-india-what-moves-the-number.html' },
    { tag: 'Guide', url: '/blog/website-designer-near-me-india/' },
    { tag: 'Guide', url: '/blog/web-design-company-pune/' },
    { tag: 'Guide', url: '/blog/why-your-website-is-slow-on-indian-mobile-data-five-fixes.html' },
    { tag: 'Guide', url: '/blog/wordpress-website-development-mumbai/' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
  ],

  sources: [
    { label: 'W3C: Web Content Accessibility Guidelines (WCAG) 2.2', url: 'https://www.w3.org/TR/WCAG22/' },
    { label: 'Supreme Court of India: judgment of 8 November 2024 on accessibility rules, 2024 INSC 858', url: 'https://api.sci.gov.in/supremecourt/2005/9321/9321_2005_1_1503_56986_Judgement_08-Nov-2024.pdf' },
    { label: 'SEBI circular of 31 July 2025 on accessible websites and apps (copy on BSE)', url: 'https://www.bseindia.com/markets/MarketInfo/DownloadAttach.aspx?id=20250807-11&attachedId=a4051814-d719-42e2-8470-82e0c1d15e2c' },
    { label: 'Google, web.dev: Core Web Vitals', url: 'https://web.dev/articles/vitals' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design and software company ourselves, with the help of AI tools. The picture at the top and the pictures in the film are AI-made. The music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo Marudhar Rail is invented. This is general information, not legal advice for your case. Checked on 16 December 2026.',
};
