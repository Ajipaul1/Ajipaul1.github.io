'use strict';
// Target: "web development company" in the USA (14,800 a month, difficulty 40), numbers from the owner's keyword research.
// US web set. Angle: what a US business should settle with a web development company BEFORE it signs: who owns the code
// (work made for hire and written transfer), accessibility under the ADA, the privacy notice, and a written hand-over.
// Not repeated here: local or remote (/blog/web-design-company-near-me-usa/), store rules, company scorecards.
// Every rule below was read at copyright.gov, ada.gov, oag.ca.gov and developers.google.com on 23 Dec 2026; the revenue figure was read again at oag.ca.gov and cppa.ca.gov on 24 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/web-development-company-usa/';

const ITEMS = [
  ['own', 'Ownership', 'The contract transfers the copyright in our custom code and design to us, in writing.', 'Ownership: ask for a signed clause that assigns the copyright to you on final payment.'],
  ['parts', 'Licensed parts', 'It lists every theme, plugin, font and photo that is only licensed.', 'Licensed parts: ask for the list, and whose account pays for each one.'],
  ['acct', 'Accounts', 'The domain, hosting and analytics accounts are in our business name.', 'Accounts: open them yourself and add the company as a user.'],
  ['a11y', 'Accessibility', 'It names an accessibility standard and says who tests against it.', 'Accessibility: ask them to name a standard such as WCAG and to show the test before launch.'],
  ['priv', 'Privacy', 'It says who writes the privacy notice and lists what each form collects.', 'Privacy: ask for a table of every form field, why it is collected and where it is stored.'],
  ['hand', 'Hand-over', 'It has a hand-over list with a date on it.', 'Hand-over: ask for a dated list of files, logins and redirects, plus a walk-through.'],
  ['exit', 'Ending early', 'It says what we keep if either side ends the contract early.', 'Ending early: ask what you keep for the stages you have already paid for.'],
];
const TOOL = `
<style>
.wvs{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.wvs-h{ margin:0; padding:18px 22px 4px; font-weight:700; color:#0B2036; }
.wvs-l{ display:grid; gap:8px; padding:12px 22px 20px; }
.wvs-l button{ display:flex; gap:12px; align-items:flex-start; text-align:left; min-height:56px; padding:10px 14px; font:inherit; line-height:1.35; border:1.5px solid #63707f; border-radius:10px; background:#fff; color:#0B2036; cursor:pointer; }
.wvs-l button i{ flex:0 0 24px; height:24px; margin-top:2px; border:2px solid #63707f; border-radius:6px; background:#fff; }
.wvs-l button b{ display:block; }
.wvs-l button[aria-pressed=true]{ background:#0B2A4A; border-color:#0B2A4A; color:#fff; }
.wvs-l button[aria-pressed=true] i{ border-color:#FF7A1A; background:#FF7A1A; box-shadow:inset 0 0 0 4px #0B2A4A; }
.wvs-l button:focus-visible{ outline:3px solid #FF7A1A; outline-offset:2px; }
.wvs-r{ padding:22px; background:#0B2A4A; color:#dbe6ef; line-height:1.5; }
.wvs-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.wvs-r p{ margin:10px 0 0; } .wvs-r ul{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:8px; }
.wvs-r ul li{ margin:0; padding:10px 14px; border-radius:10px; border-left:4px solid #FF7A1A; background:#143a63; color:#fff; }
</style>
<div class="wvs" id="wvs-check">
  <p class="wvs-h" id="wvs-h">Tap every line that your contract already says.</p>
  <div class="wvs-l" role="group" aria-labelledby="wvs-h">${ITEMS.map((x) => `<button type="button" data-k="${x[0]}" aria-pressed="false"><i aria-hidden="true"></i><span><b>${x[1]}</b>${x[2]}</span></button>`).join('')}</div>
  <div class="wvs-r" id="wvs-r" aria-live="polite"><b class="t">0 of 7 settled.</b><p>Tap the lines above. What to ask for next appears here.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('wvs-check'), out = document.getElementById('wvs-r'), A = ${JSON.stringify(Object.fromEntries(ITEMS.map((x) => [x[0], x[3]])))};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]'); if (!b) return;
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    var all = box.querySelectorAll('button[data-k]'), open = [];
    [].forEach.call(all, function (x) { if (x.getAttribute('aria-pressed') !== 'true') open.push(A[x.dataset.k]); });
    var done = all.length - open.length;
    if (!open.length) { out.innerHTML = '<b class="t">7 of 7 settled. Ready to sign.</b><p>Have an attorney in your state read the contract once, then sign it.</p>'; return; }
    out.innerHTML = '<b class="t">' + done + ' of 7 settled.' + (done >= 5 ? ' Almost there.' : ' Not yet.') + '</b><p>Settle these in writing first:</p><ul>' + open.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/web-development-company-usa/',
  title: 'Web Development Company USA: What to Settle First',
  description: 'What a US business should settle with a web development company: code ownership, ADA, privacy. Ask us for a written plan with a price.',
  h1: 'Web development company in the USA: what to settle before you sign',
  lede: 'Most trouble with a website starts on the day the contract is signed, not on the day the site goes live. Who owns the code? Can every visitor use the forms? Who writes the privacy notice? Who holds the keys when the work ends? This guide shows a US business what to settle with a web development company first, with the official source beside each point.',
  datePublished: '2026-12-24',
  region: 'United States',
  hreflang: 'en-us',
  locale: 'en_US',
  cat: 'web',
  catLabel: 'Web Development',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Web development company in the USA: a studio owner runs along an Asheville street at golden hour with an orange folder, the Blue Ridge Mountains behind her.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Do I own my website if I paid for it?', 'Is a website a work made for hire?', 'Does the ADA apply to my website?', 'What goes in a website hand-over?'],
  llms: 'What a US business should settle with a web development company before signing: who owns the code (US Copyright Office Circular 30 on works made for hire, the nine categories of commissioned work, and the rule in 17 U.S.C. 204 that a copyright transfer must be in writing and signed), accessibility (Department of Justice web guidance on ada.gov for businesses open to the public, WCAG as helpful guidance, six barriers to test), the privacy notice (California Consumer Privacy Act tests and the notice at collection, from the California Attorney General), a written hand-over (accounts, files, logins, redirects kept generally at least one year per Google), a seven-point "ready to sign?" contract checker, a clause-by-clause table, questions to ask, and three sample screens for a made-up Asheville pottery studio',

  hubPic: { src: IMG + 'wvs-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'wvs-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a business owner in a navy blazer running across a brick square at golden hour with a bright orange folder, seen from a low camera, brick shopfronts and blue mountains far behind her.',
    caption: 'An AI-made picture. The run to sign is the happy part. The reading comes first.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Before you sign with a web development company in the United States, settle four things in writing. First, ownership: under US copyright law the author owns the code at the start, and a transfer is valid only in writing, signed by the owner. Second, accessibility: the Department of Justice says the Americans with Disabilities Act covers what businesses open to the public offer on the web. Third, a privacy notice that matches what your forms collect. Fourth, a dated hand-over list of accounts, files and redirects.</p>`,

  sections: [
    {
      id: 'who-owns', toc: 'Who owns the code', h2: 'Who owns the code when a web development company builds your site?',
      html: `
<p>Most owners assume that paying for a website means owning it. US copyright law does not start there. The Copyright Act says that copyright belongs first to the author of a work. For code and design, the author is whoever wrote and drew them.</p>
<p>There is one exception, called a "work made for hire". The US Copyright Office explains in its Circular 30 that it arises in two situations only:</p>
<ol class="rwx-steps">
<li><strong>An employee made it.</strong> The work was part of that person's regular duties. Then the employer counts as the author.</li>
<li><strong>It was specially ordered, and it is on a short list.</strong> The law names nine kinds of commissioned work, such as a translation, an atlas, a test or a contribution to a collective work. Both sides must also sign a written agreement that calls it a work made for hire.</li>
</ol>
<p>A web development company is not your employee, and the list of nine does not mention websites or software by name. The Circular is blunt about the result: a work that fails any of the conditions is not a work made for hire. So a contract that relies only on that label may leave the copyright with the company.</p>
<p>The safer route is a transfer, and here the law is short. A transfer of copyright ownership is not valid unless it is in writing and signed by the owner of the rights. A plain permission to use the site, which lawyers call a nonexclusive license, is not a transfer at all.</p>
<p class="rwx-hint">Ask for one sentence: "On final payment, the company assigns all copyright in the custom code, design and text to the client." Then have an attorney in your state read the whole contract.</p>
<p>Settle one more list: the parts nobody can hand to you, because the company only licenses them. Themes, plugins, fonts and stock photos belong here. A good contract names each one and says whose account pays for it. Our older guide on <a href="/blog/how-to-choose-a-web-development-company.html">how to choose a web development company</a> covers the wider search.</p>`,
    },
    {
      id: 'ready-to-sign', toc: 'Ready to sign?', h2: 'Are you ready to sign? A one-minute contract check',
      html: `
<p>Open the contract or the proposal beside this page. Seven lines decide whether the website will really be yours.</p>
${TOOL}
<p>Your taps stay in your browser. Nothing is sent to us. The table shows the same seven points as a weak contract and a strong contract put them.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Point</th><th scope="col">A weak contract says</th><th scope="col" class="us">A strong contract says</th></tr></thead>
<tbody>
<tr><th scope="row">Ownership</th><td>"The client may use the website"</td><td class="us">The company assigns the copyright in the custom work on final payment, signed</td></tr>
<tr><th scope="row">Licensed parts</th><td>Nothing</td><td class="us">A list of themes, plugins, fonts and photos, with the account that pays for each</td></tr>
<tr><th scope="row">Accounts</th><td>The company registers the domain and the hosting</td><td class="us">The client opens them and adds the company as a user</td></tr>
<tr><th scope="row">Accessibility</th><td>"The site will be ADA compliant"</td><td class="us">A named standard, a test before launch and a way for visitors to report problems</td></tr>
<tr><th scope="row">Privacy</th><td>"Client supplies the legal pages"</td><td class="us">A list of what each form collects, and a notice that matches it</td></tr>
<tr><th scope="row">Hand-over</th><td>"Files available on request"</td><td class="us">A dated list of files, logins and redirects, and a walk-through</td></tr>
<tr><th scope="row">Ending early</th><td>Nothing</td><td class="us">The client keeps the work for every stage already paid</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>`,
    },
    {
      id: 'accessibility', toc: 'The ADA and your site', h2: 'Does the ADA apply to your website?',
      html: `
<p>If your business is open to the public, yes. The Department of Justice says so on ada.gov. Title III of the Americans with Disabilities Act covers businesses open to the public, and the Department has consistently taken the position that this includes the goods and services they offer on the web.</p>
<p>What the guidance does not give is a technical rulebook for businesses. The Department has no regulation that sets out detailed standards, and it says businesses have flexibility in how they comply. But they must comply. It points to the Web Content Accessibility Guidelines, known as WCAG, and to the Section 508 standards that federal websites use, as helpful guidance.</p>
<p>That is why "ADA compliant" in a contract means little by itself. Name one, and name the barriers the guidance lists:</p>
<ul class="rwx-checks">
<li><strong>Color contrast</strong><span>Light gray text on a pale background shuts out people with limited vision or color blindness.</span></li>
<li><strong>Text alternatives</strong><span>A picture that carries meaning needs a short description, called alt text, which a screen reader speaks aloud.</span></li>
<li><strong>Captions</strong><span>Videos need synchronized captions that are accurate and say who is speaking.</span></li>
<li><strong>Forms</strong><span>Each box needs a label and clear instructions. A mistake must be announced, with the way to fix it.</span></li>
<li><strong>Keyboard use</strong><span>Everything has to work with keystrokes alone, for people who cannot use a mouse.</span></li>
<li><strong>A way to report problems</strong><span>A visible contact for accessibility issues lets you repair them quickly.</span></li>
</ul>
<p>The guidance is informal and is not itself a law. The duty comes from the ADA, so ask your attorney how it applies to you, and ask the company to show its test, not only to promise it.</p>
<p>The same care helps you get found. A page that explains itself in words, with labels, headings and descriptions, is easier for a search engine or an AI assistant to read as well. Our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a> explains that side.</p>`,
    },
    {
      id: 'privacy', toc: 'The privacy notice', h2: 'Who writes the privacy notice, and what must it say?',
      html: `
<p>Not the developer alone, and not you alone. The company knows what the site collects. You know what your business does with it. A privacy notice is honest only when the two halves match.</p>
<p>Privacy rules can differ by state, so begin with the states where your customers live. California publishes its rules plainly. Its Attorney General explains that the California Consumer Privacy Act applies to for-profit businesses that do business in California and meet any one of three tests:</p>
<ol class="rwx-steps">
<li><strong>Size.</strong> Gross annual revenue above a set figure: over 25 million dollars on the Attorney General's page, and 26.625 million dollars or more from 1 January 2025 on the California Privacy Protection Agency's page.</li>
<li><strong>Volume.</strong> They buy, sell or share the personal information of 100,000 or more California residents or households.</li>
<li><strong>Trade in data.</strong> Half or more of their annual revenue comes from selling the personal information of California residents.</li>
</ol>
<p>A business that is covered must give a "notice at collection". It lists the categories of personal information collected and the purposes they are used for. It appears at or before the point where the information is collected, and it links to the full privacy policy.</p>
<p>Our sample studio further down sits below all three tests. The habit is still worth copying. Ask the company for a table of every form and tracking tool on the site: what it collects, why, and where it is stored. Write the notice from that table, or have your attorney write it. When the site changes, the table changes first.</p>`,
    },
    {
      id: 'hand-over', toc: 'A written hand-over', h2: 'What belongs in a written hand-over?',
      html: `
<p>A hand-over is the day the site becomes fully yours. It should be a page in the contract, not a favor at the end. Ask for these five things, with a date:</p>
<ul class="rwx-checks">
<li><strong>The accounts</strong><span>Domain name, hosting, the code store, analytics and Search Console, each in your business name, with the company added as a user.</span></li>
<li><strong>The files</strong><span>The full code, the database, the design files and the original pictures, in a form another developer can open.</span></li>
<li><strong>The logins</strong><span>A list of every administrator, and new passwords on the day the work ends.</span></li>
<li><strong>The redirects</strong><span>If any page address changes, a map from each old address to its new one.</span></li>
<li><strong>The walk-through</strong><span>One recorded hour that shows your team how to change a page, read the numbers and restore a backup.</span></li>
</ul>
<p>The redirect line matters more than it looks. Google's guide to moving a site says to map old addresses to new ones, to use permanent server-side redirects, and to keep them for as long as possible, generally at least one year. A new site that skips this step can lose visitors the old one had earned. Our guide to <a href="/blog/redesign-website-without-losing-seo.html">redesigning a website without losing search visits</a> goes through it step by step.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a pottery studio in Asheville gets ready to sign',
      html: `
<p>Demo Laurel Ridge Pottery is a studio in Asheville, North Carolina, that we made up. Maya teaches wheel classes and wants a website that takes class bookings. Before she signs with a web development company, she runs the seven checks. Every screen says SAMPLE, and the names, dates and numbers on them are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}wvs-desk.webp" alt="Sample ready-to-sign check for a made-up Asheville pottery studio: seven contract points, five settled with dates and two still open, and a planned signing day." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}wvs-tab.webp" alt="Sample hand-over sheet on a tablet: domain, hosting, code, analytics and Search Console, each owned by the studio, with the web company's role beside it." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}wvs-phone.webp" alt="Sample accessibility test of a class booking form on a phone: six checks, five passed and one to fix, a video with no captions." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The check sheet shows what is settled and what is still open before signing day. The tablet shows who owns each account. The phone shows a test, not a promise.</figcaption>
</figure>
<p>Nothing on these screens is clever. A list with dates, a sheet of owners and one test. Maya can read all three in five minutes, and so can the next developer she ever hires.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}wvs-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/web-development-company-usa.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checks before a US business signs with a web development company, in 15 seconds: get the code in writing, name an accessibility standard, match the privacy notice to the forms, and ask for a hand-over list. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask a web development company before you sign?',
      html: `
<p>Six questions, in the order of this guide. Ask them on a call and write down the answers, then look for the same answers in the contract.</p>
<ol class="rwx-checks">
<li><strong>"Who owns the custom code on the day we pay the last invoice?"</strong><span>Listen for the word "assign" and a clause that both sides sign.</span></li>
<li><strong>"Which parts are licensed, and in whose account?"</strong><span>A careful company has this list already.</span></li>
<li><strong>"Which accessibility standard do you build to, and may we see a test of a site you finished?"</strong><span>A named standard and a real report beat any badge.</span></li>
<li><strong>"What will our forms collect, and where is it stored?"</strong><span>The answer becomes your privacy notice.</span></li>
<li><strong>"What is on your hand-over list, and on which date do we get it?"</strong><span>If there is no list, offer the five lines above.</span></li>
<li><strong>"If we part ways halfway, what do we keep?"</strong><span>A calm answer now saves a hard conversation later.</span></li>
</ol>
<p>Three warning signs: a company that registers your domain in its own name, a promise of "ADA compliance" with no standard behind it, and a refusal to list licensed parts.</p>
<p>Still comparing companies? Our US guide to <a href="/blog/web-design-company-near-me-usa/">choosing a local or a remote web design company</a> comes before this page, and <a href="/us/website-design-cost/">what a website costs in the United States</a> answers the money question.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Web development with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the United States, and we say so first. We work with US businesses online, by video call, WhatsApp and email. Kochi is nine and a half hours ahead of New York in summer and ten and a half in winter, so a note you send at the end of your day is read at the start of ours.</p>
<p>Bring the seven checks to the first call and ask us every one. We would rather answer them before the work than after it. Your accounts stay in your name and we are added as users. Each month you get one page that lists what was done, with the numbers from your own accounts. The same team builds websites and business software, and you can try that work yourself in our <a href="/demo/">live demos</a>.</p>
<p>You can read about <a href="/us/website-development/">website development for US businesses</a>, or see how we approach <a href="/website-design/">website design</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Bring us your seven checks.', text: 'Tell us what you want built and which of the seven points worries you most. We reply by email or WhatsApp with how we would handle it.' },

  faq: [
    { q: 'What does a web development company do?', a: 'It plans, builds and looks after websites and web applications: the design, the code, the forms, the hosting set-up and the launch. A careful company also hands over the accounts, the files and the logins in writing, so that the client can run the site or move it to another developer later.' },
    { q: 'Do I own my website if I paid for it?', a: 'Not automatically. Under US copyright law the copyright belongs first to the author, which is whoever wrote the code and made the design. A transfer of copyright ownership is valid only if it is in writing and signed by the owner of the rights. Ask for that clause before you sign.' },
    { q: 'Is a website a work made for hire?', a: 'Often not. The US Copyright Office describes two situations: work by an employee as part of regular duties, or a specially ordered work in one of nine listed categories with a signed written agreement. Websites and software are not named in that list, so many businesses ask for a written transfer as well.' },
    { q: 'Does the ADA apply to a small business website?', a: 'The Department of Justice says the ADA applies to businesses open to the public, including the goods and services they offer on the web. It has no regulation with detailed technical standards for businesses, and it points to WCAG and the Section 508 standards as helpful guidance. Ask an attorney about your own case.' },
    { q: 'Does my website need a privacy notice?', a: 'It depends on your state and your size. In California, businesses covered by the California Consumer Privacy Act must give a notice at or before the point of collection that lists the categories of personal information and why they are used. A notice that matches your forms is a good habit for any business.' },
    { q: 'How long should redirects stay after a new site launches?', a: 'Google advises keeping redirects from old addresses to new ones for as long as possible, generally at least one year. Put the redirect map on the hand-over list, so that it does not disappear when the project ends.' },
    { q: 'Is Demo Laurel Ridge Pottery a real business?', a: 'No. We invented the studio, its owner and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four checks before you sign with a web development company',
    description: 'A 15-second film for US businesses with four checks on screen before signing with a web development company: get the code in writing, name an accessibility standard, match the privacy notice to the forms, and ask for a dated hand-over list.',
    src: '/assets/videos/blog/web-development-company-usa.mp4',
    poster: IMG + 'wvs-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-24T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/web-design-company-near-me-usa/' },
    { tag: 'Guide', url: '/blog/how-to-choose-a-web-development-company.html' },
    { tag: 'Guide', url: '/blog/redesign-website-without-losing-seo.html' },
    { tag: 'Service', url: '/us/website-development/', title: 'Website development for US businesses' },
    { tag: 'Service', url: '/us/website-design-cost/', title: 'What a website costs in the United States' },
    { tag: 'Demo', url: '/demo/', title: 'Live demos you can try' },
  ],

  sources: [
    { label: 'US Copyright Office: Circular 30, Works Made for Hire', url: 'https://www.copyright.gov/circs/circ30.pdf' },
    { label: 'US Copyright Office: Copyright Law of the United States, Chapter 2 (sections 201 and 204)', url: 'https://www.copyright.gov/title17/92chap2.html' },
    { label: 'US Copyright Office: Copyright Law of the United States, Chapter 1 (section 101, definitions)', url: 'https://www.copyright.gov/title17/92chap1.html' },
    { label: 'US Department of Justice, ADA.gov: Guidance on Web Accessibility and the ADA', url: 'https://www.ada.gov/resources/web-guidance/' },
    { label: 'California Attorney General: California Consumer Privacy Act (CCPA)', url: 'https://oag.ca.gov/privacy/ccpa' },
    { label: 'California Privacy Protection Agency: frequently asked questions', url: 'https://cppa.ca.gov/faq.html' },
    { label: 'Google Search Central: Site moves with URL changes', url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a web development company and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Laurel Ridge Pottery is invented, and so are the numbers on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
