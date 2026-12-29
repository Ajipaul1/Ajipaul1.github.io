'use strict';
// Target: "web design company" in the UK (6,600 a month, difficulty 24), "how to choose a web design company" (40), "how to choose the
// right web design company" (40), "which web design company" (70): numbers of 8 Dec 2026 from the owner's keyword research.
// UK website set, page 1 of 4. Plan shown 16 Dec 2026. Pages read first (16 Dec 2026): three of five leading UK agency pages (two refused).
// Good: named case studies, testimonials, build times, on one a price range. Missing on all three: who owns the finished site, UK rules
// for the buyer, any tool, direct answers. No competitor names. Not repeated here: scorecards (Canada, India, UAE pages) and the cost
// routes on /uk/website-development/, which are linked. The owner asked for no statement on our own ownership terms: keep it general.
const IMG = '/assets/images/blog/web-design-company-uk/';

const Q = [
  ['The web address', 'The domain is registered to our company, with our email on it.', 'your web address, and every email address that ends in it'],
  ['The design and the code', 'Copyright in the finished site passes to us in writing.', 'the right to change the design or take it to somebody else'],
  ['The words and pictures', 'We may use every text, photo and font after the contract ends.', 'some of your photos, texts or fonts'],
  ['The logins', 'We hold an administrator login for the site, hosting and statistics.', 'the keys to your own website'],
  ['The visitor numbers', 'The statistics account is ours, with its history.', 'years of visitor history'],
  ['The copy', 'We can ask for a full copy of the site at any time.', 'the quick way to move to a new home'],
  ['The end', 'The notice period and the cost of leaving are written down.', 'your say in how long leaving takes, and what it costs'],
];
const TOOL = `
<style>
.lv{ border:1px solid var(--line); border-radius:18px; padding:22px; background:var(--paper-alt); margin:22px 0 10px; }
.lv fieldset{ border:0; border-top:1px solid var(--line); margin:0; padding:14px 0; min-width:0; }
.lv legend{ float:left; width:100%; padding:0; font-weight:600; line-height:1.35; margin-bottom:10px; }
.lv legend span{ display:block; font-weight:400; font-size:.94rem; }
.lv-o{ clear:both; display:grid; grid-template-columns:repeat(3,1fr); gap:8px; }
.lv-o label{ position:relative; display:block; }
.lv-o input{ position:absolute; opacity:0; inset:0; width:100%; height:100%; margin:0; cursor:pointer; }
.lv-o b{ display:flex; align-items:center; justify-content:center; min-height:46px; padding:6px 4px; text-align:center; font-weight:500; font-size:.95rem; line-height:1.2; border:1px solid #8794a5; border-radius:9px; background:#fff; color:#0B2036; }
.lv-o input:checked + b{ background:#0B2036; border-color:#0B2036; color:#fff; font-weight:600; }
.lv-o input:focus-visible + b{ outline:3px solid #F08A4B; outline-offset:2px; }
@media (min-width:760px){ .lv fieldset{ display:grid; grid-template-columns:1fr 330px; gap:18px; align-items:center; } .lv legend{ float:left; margin:0; } .lv-o{ clear:none; } }
.lv-r{ margin-top:8px; padding:20px; border-radius:14px; background:#0B2036; color:#cfd8e3; line-height:1.5; }
.lv-r b{ display:block; color:#fff; font-size:1.4rem; line-height:1.25; }
.lv-r p{ margin:8px 0 0; } .lv-r ul{ margin:10px 0 0; padding-left:1.15em; } .lv-r li{ margin:4px 0; color:#fff; }
.lv-m{ margin-top:14px; padding:14px 16px; border-radius:10px; background:#fff; color:#17202b; font-size:.97rem; }
.lv button{ margin-top:12px; min-height:46px; padding:10px 20px; border:0; border-radius:9px; background:#F5C15C; color:#0B2036; font:inherit; font-weight:700; cursor:pointer; }
.lv button:focus-visible{ outline:3px solid #fff; outline-offset:2px; }
</style>
<div class="lv" id="lv">
  <p style="margin:0 0 14px"><strong>Take one proposal and answer seven lines.</strong> The answers below are an example of a friendly first meeting with very little on paper.</p>
${Q.map(([t, s], i) => `  <fieldset><legend>${t}<span>${s}</span></legend><div class="lv-o">${['In writing', 'They said so', 'Not yet'].map((o, k) => `<label><input type="radio" name="lv${i}" value="${k}"${k === [0, 2, 1, 1, 2, 2, 0][i] ? ' checked' : ''} /><b>${o}</b></label>`).join('')}</div></fieldset>`).join('\n')}
  <div class="lv-r" id="lv-r" aria-live="polite"><b>2 of 7 in writing.</b><p>The result appears here.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('lv'), out = document.getElementById('lv-r'), L = ${JSON.stringify(Q.map((x) => x[2]))}, S = ${JSON.stringify(Q.map((x) => x[1]))};
  function run() {
    var a = L.map(function (_, i) { return Number(box.querySelector('input[name=lv' + i + ']:checked').value); });
    var n = a.filter(function (x) { return x === 0; }).length, miss = a.map(function (x, i) { return x ? i : -1; }).filter(function (i) { return i >= 0; });
    var h = '<b>' + n + ' of 7 in writing.</b>';
    if (!miss.length) { out.innerHTML = h + '<p>You could part as friends tomorrow. Now choose on the work, the people and the price.</p>'; return; }
    h += '<p>' + (n >= 5 ? 'Nearly there. ' : n >= 3 ? 'Half of it rests on memory. ' : 'This is a handshake, not an agreement. ') + 'If you parted next year, these could be open to argument:</p><ul>' + miss.map(function (i) { return '<li>' + L[i].charAt(0).toUpperCase() + L[i].slice(1) + '</li>'; }).join('') + '</ul>';
    h += '<div class="lv-m" id="lv-m"><strong>Send this before you sign:</strong><br />Hello, we liked the proposal. Please add ' + (miss.length > 1 ? 'these lines' : 'this line') + ' to the contract:<br />' + miss.map(function (i) { return S[i]; }).join('<br />') + '<br />If any of them is not possible, please tell us why. Thank you.</div><button type="button" id="lv-c">Copy the message</button>';
    out.innerHTML = h;
    document.getElementById('lv-c').onclick = function () { var b = this, t = document.getElementById('lv-m').innerText.split('\\n').slice(1).join('\\n'); if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { b.textContent = 'Copied'; }); };
  }
  box.addEventListener('change', run); run();
})();
</script>`;

module.exports = {
  url: '/blog/web-design-company-uk/',
  title: 'Web Design Company UK: How to Choose One, 7-Line Test',
  description: 'How to choose a web design company in the UK: who owns the site, a seven-line leaving test. Our starter price is published, domain included.',
  h1: 'Web design company in the UK: how to choose one you could also leave',
  lede: 'Everyone checks the portfolio. Hardly anyone asks what happens if the two of you part. In the UK that question matters more than most owners think, because the law does not hand you the website just because you paid for it. Here is how to choose well, starting at the end.',
  datePublished: '2026-12-16',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web design company in the UK: a banker in an emerald coat and two aircraft makers laugh beside a red aircraft on the white cliffs.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Who owns a website in the UK?', 'How do I choose the right web design company?', 'What must a UK company website show?', 'Do I need a cookie banner?'],
  llms: 'How a UK business chooses a web design company: who owns the copyright in a commissioned website under UK law (the maker, unless agreed otherwise in writing), a seven-line leaving test that writes the message to send before signing, four kinds of supplier compared, the UK rules a company website must meet (company details, reasonable adjustments, privacy information, cookies since the 2026 ICO guidance, honest reviews), what common proposal sentences really mean, a one-week plan, and three sample screens for a made-up private bank in London',

  hubPic: { src: IMG + 'wcu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wcu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a banker in an emerald green coat alone in a grand green meeting room in London with a very long table and twelve empty chairs.',
    caption: 'An AI-made picture. Eleanor\'s bank is excellent, and the chairs are empty. The film below tells what fills them.' },

  answerHtml: `
<p><span class="tag">Short answer</span>To choose a web design company in the UK, look at live websites it has built for businesses like yours, meet the people who will do the work, and get the ownership in writing. Under UK law the maker of a commissioned work usually owns the copyright unless you agree otherwise in writing. Check that the site will meet UK rules on company details, accessibility, privacy and cookies. Then call two customers before you sign.</p>`,

  sections: [
    {
      id: 'who-owns-it', toc: 'Who owns the site', h2: 'Who owns a website you paid for in the UK?',
      html: `
<p>Often, not you. The government's guidance is plain: when you commission somebody to create a copyright work, the first legal owner is the person or company that made it, <strong>unless you agree otherwise in writing</strong>. Without that line, a court may find that you have permission to use the site for its purpose. That is a licence. It is not ownership.</p>
<p>In a good year nobody notices. You notice on the day you want a second supplier to change the design, or when your company is sold and the buyer's lawyer asks for the paper. So ask for three things in one sentence: the copyright in the finished site passes to you, on a named event such as the last payment, and you may keep using anything that cannot pass, such as licensed fonts and stock photos.</p>
<p class="rwx-hint">This is general information, not legal advice. For a large contract, let a solicitor read that one clause.</p>`,
    },
    {
      id: 'leaving-test', toc: 'The leaving test', h2: 'The leaving test: what would you keep if you parted tomorrow?',
      html: `
<p>You are not planning to leave. You are finding out, on a calm day, how fair the other side is. A trusted company answers these seven lines in an afternoon.</p>
${TOOL}
<p>"They said so" counts as open, and that is not an insult. People leave companies, and the next person was not in the room. Nothing you choose here leaves your browser.</p>`,
    },
    {
      id: 'four-kinds', toc: 'Four kinds of company', h2: 'Which kind of web design company suits your business?',
      html: `
<p>Most shortlists compare an apple, a bus and a violin. Decide on the kind first, then compare three of the same kind.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Kind</th><th scope="col">Best when</th><th scope="col" class="us">Ask them this</th></tr></thead>
<tbody>
<tr><th scope="row">One freelancer</th><td>The site is small and you enjoy a direct line to one person</td><td class="us">Who looks after us when you are ill or on holiday?</td></tr>
<tr><th scope="row">A local studio</th><td>You want to sit in one room, and photographs matter</td><td class="us">Which part of the work is done by somebody else?</td></tr>
<tr><th scope="row">A large agency</th><td>Brand, campaign and website must start together</td><td class="us">Are the people in this meeting the people on our project?</td></tr>
<tr><th scope="row">A remote team that also builds software</th><td>The website must talk to bookings, stock or customer records</td><td class="us">At what hour of our day do we speak, and with whom?</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>What each route tends to cost is on our page about <a href="/uk/website-development/">website development for UK businesses</a>, with the ranges and where they come from.</p>`,
    },
    {
      id: 'uk-rules', toc: 'The UK rules', h2: 'What must a UK company website get right by law?',
      html: `
<p>You carry the duty, even when somebody else builds the page. So put these five into the brief. Each one is linked to its official source at the end.</p>
<ul class="rwx-checks">
<li><strong>Your company details</strong><span>A limited company must show its registered number, registered office address, where it is registered, and that it is a limited company. The footer is the usual place.</span></li>
<li><strong>Everyone can use it</strong><span>All UK service providers have a legal duty to make reasonable adjustments for disabled people. In the 2023 to 2024 survey, one in four people in the UK was disabled. Ask for the WCAG 2.2 standard at level AA. Among other things it wants normal text to stand out from its background by at least 4.5 to 1.</span></li>
<li><strong>Privacy words at the form</strong><span>You must tell people what you do with their details at the moment you collect them. One clear sentence beside the button does more than ten pages nobody opens.</span></li>
<li><strong>Cookies, with the new exception</strong><span>The rules changed in 2026. Simple statistics that only help you improve your own site can now run without asking first, if visitors are told and can easily say no. Advertising cookies still need a clear yes.</span></li>
<li><strong>Reviews that are real</strong><span>The competition authority expects businesses to take steps against fake reviews, and to say so when a review was rewarded.</span></li>
</ul>
<p>A useful test in the first meeting: ask which of the five they will handle, and which they expect from you. The best answer is a short list with names on it.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a private bank that answers the question first',
      html: `
<p>Demo Larkmere is a private bank we made up. It looks after families who have sold a company. Like many fine firms, it used to open its website with its history and a photograph of the staircase. But a couple who sold their company on Friday has another question on Sunday night. So the sample starts there. Every screen says SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wcu-desk.webp" alt="Sample homepage of a made-up private bank: the headline asks what happens on Monday after you sold the company, and four questions show which person answers them." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wcu-tab.webp" alt="Sample page about the first hour: who comes, what to bring, what is asked, and what happens if the bank is the wrong choice." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wcu-phone.webp" alt="Sample booking page on a phone: four mornings to choose from, one button, and one sentence about how the details are used." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: four worries, and the name of the person who answers each. Middle: the first hour, with nothing hidden. Right: choose a morning. The company details sit in the footer, where the law wants them.</figcaption>
</figure>
<p>Notice the last line in the middle: "If it is not us". A firm that tells you when to say no sounds more authoritative than one that calls itself leading.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wcu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-design-company-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>A 76-second film with real movement, voices and a big orchestra, all AI-made. Eleanor runs a beautiful bank with twelve empty chairs. Maya and Leo have just sold the aircraft company they built, and no bank answers their question. Then one page does. Sound on, please.</figcaption>
</figure>`,
    },
    {
      id: 'proposal-words', toc: 'Read the proposal', h2: 'What do the sentences in a proposal really mean?',
      html: `
<p>Proposals are written by kind people in a hurry. Some sentences need one more question.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">It says</th><th scope="col">It may mean</th><th scope="col" class="us">Ask</th></tr></thead>
<tbody>
<tr><th scope="row">"Bespoke design"</th><td>A bought theme with your colours</td><td class="us">Is there a theme underneath, and who updates it?</td></tr>
<tr><th scope="row">"SEO included"</th><td>Titles and descriptions, once</td><td class="us">What exactly, on how many pages, until when?</td></tr>
<tr><th scope="row">"Unlimited changes"</th><td>Unlimited, until a date nobody mentions</td><td class="us">When does a change become extra work?</td></tr>
<tr><th scope="row">"Fully accessible"</th><td>A small button was added to the corner</td><td class="us">Who tests it, with which standard, and may we see the report?</td></tr>
<tr><th scope="row">"You supply the content"</th><td>The project will wait for you</td><td class="us">How many pages of text, and by which date?</td></tr>
</tbody>
</table>
</div>
<p>The fifth one delays more websites than any technical problem. Give the writing to one person, and give that person time.</p>`,
    },
    {
      id: 'one-week', toc: 'Decide in a week', h2: 'How do you choose the right web design company in one week?',
      html: `
<ol class="rwx-steps">
<li><strong>Monday: one page.</strong> Who visits, what they ask first, and what should be better in a year. Include a budget range.</li>
<li><strong>Tuesday: three names.</strong> All of the same kind. Open their live work on your own phone, away from the office wifi.</li>
<li><strong>Wednesday: three calls of thirty minutes.</strong> Let them ask the questions. Whoever asks about your customers before your colours is ahead.</li>
<li><strong>Thursday: the leaving test.</strong> Send the message from the tool above to all three.</li>
<li><strong>Friday: two customers.</strong> Ask them one thing: "What happened the last time something went wrong?" Then decide.</li>
</ol>
<p>If two are still level, choose the one who disagreed with you, politely, at least once.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with businesses in the UK',
      html: `
<p>TechAuditPros is a web design company, software development company and digital marketing agency in Kochi, Kerala, India. We have no office in the UK, and we say that first. Our afternoon is your morning, so calls fit easily, and what you send in the evening is often on the table before your first coffee.</p>
<p>Do the leaving test with us too. Send the seven lines and read the answers before we talk about colours. You can also judge our work by using it: the <a href="/demo/">live demos</a> open in your browser, including a <a href="/demo/quotation-software/">quote desk</a> and a <a href="/demo/hotel-management-software/">hotel system</a>. For being found once the site is live, see <a href="/uk/seo-services/">SEO for UK businesses</a>, and for selling online, our guide to <a href="/blog/ecommerce-website-development-uk.html">ecommerce websites in the UK</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Bring us the hard question.', text: 'Tell us about your business and what your visitors ask first. We reply by email or WhatsApp, with a clear next step.' },

  faq: [
    { q: 'How do I choose a web design company in the UK?', a: 'Look at live websites it has built, meet the people who will do the work, get ownership and logins in writing, check that the site will meet UK rules on company details, accessibility, privacy and cookies, and call two of its customers before you sign.' },
    { q: 'Who owns the copyright in a website in the UK?', a: 'Usually the person or company that made it, even if you paid, unless you agree otherwise in writing. This comes from the government\'s guidance on ownership of copyright works. Ask for a sentence in the contract that passes the copyright to you.' },
    { q: 'What information must a UK limited company show on its website?', a: 'Its registered number, its registered office address, where it is registered (England and Wales, Scotland or Northern Ireland), and the fact that it is a limited company. Most companies put this in the footer.' },
    { q: 'Does a business website in the UK have to be accessible?', a: 'Service providers have a legal duty to make reasonable adjustments for disabled people. The law does not name one technical standard for private businesses in the sources we read, so ask for WCAG 2.2 at level AA, which is the widely used measure.' },
    { q: 'Do I still need a cookie banner in the UK?', a: 'It depends on what you run. Simple statistics used only to improve your own site may fall under an exception, if you tell visitors and give them an easy way to object. Advertising cookies still need consent. The ICO updated its guidance in April 2026.' },
    { q: 'Which is better, a local web design company or a remote one?', a: 'A local studio is better when you need to sit in one room or take photographs together. A remote team can be better when the website must connect to other software. In both cases ask who does the work and at what hour you can speak to them.' },
    { q: 'How long does it take to choose a web design company?', a: 'One working week is enough for most firms: one day for the brief, one for a shortlist of three, one for calls, one for the contract questions and one for calling customers.' },
    { q: 'Is Demo Larkmere a real bank?', a: 'No. We invented the bank and its people for this guide and designed the sample screens ourselves. It is not an offer of any financial service. The rules we link to are real.' },
  ],

  video: {
    name: 'The appointment: a short film about an empty table',
    description: 'In 76 seconds, told with AI-made scenes, voices and orchestral music: Eleanor runs a fine private bank in London, and twelve chairs at her table stay empty. She asks one thing: what do families ask first? Maya and Leo sell their aircraft company with a cheer, and on a rainy Sunday night they do not know who to trust with the money. Three banks gave no answer. Then Maya reads the one page that does. They drive over Tower Bridge to Eleanor\'s door, and the table fills up. Two sample screens follow, and the film ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/web-design-company-uk.mp4',
    poster: IMG + 'wcu-video-poster.jpg',
    duration: 'PT76S',
    uploadDate: '2026-12-16T17:50:00+05:30',
  },

  related: [
    { tag: 'Service', url: '/uk/website-development/', title: 'Website development for UK businesses' },
    { tag: 'Guide', url: '/blog/ecommerce-website-development-company-uk/' },
    { tag: 'Guide', url: '/blog/web-development-company-uk/' },
    { tag: 'Guide', url: '/blog/ecommerce-website-development-uk.html' },
    { tag: 'Guide', url: '/blog/how-long-does-seo-take-uk.html' },
    { tag: 'Guide', url: '/blog/web-design-company-canada/' },
    { tag: 'Live demo', url: '/demo/', title: 'Open our live demos' },
    { tag: 'Service', url: '/website-design/', title: 'Website design by TechAuditPros' },
  ],

  sources: [
    { label: 'GOV.UK: Ownership of copyright works', url: 'https://www.gov.uk/guidance/ownership-of-copyright-works' },
    { label: 'GOV.UK: Company signs, stationery and promotional material', url: 'https://www.gov.uk/running-a-limited-company/signs-stationery-and-promotional-material' },
    { label: 'GOV.UK: Accessibility requirements (duty of all UK service providers)', url: 'https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps' },
    { label: 'GOV.UK: Family Resources Survey 2023 to 2024', url: 'https://www.gov.uk/government/statistics/family-resources-survey-financial-year-2023-to-2024/family-resources-survey-financial-year-2023-to-2024' },
    { label: 'W3C: Web Content Accessibility Guidelines 2.2', url: 'https://www.w3.org/TR/WCAG22/' },
    { label: 'ICO: Right to be informed', url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/' },
    { label: 'ICO: Storage and access technologies, the exceptions (cookies)', url: 'https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/' },
    { label: 'Competition and Markets Authority: Fake reviews guidance', url: 'https://www.gov.uk/government/publications/fake-reviews-cma208' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web design and software company ourselves, with the help of AI tools. The picture at the top and the scenes in the film are AI-made. The voices and the music in the film are AI-made too. Demo Larkmere is invented. This is general information, not legal advice for your case. Checked on 16 December 2026.',
};
