'use strict';
// Target: "local seo agency" in the UK (4,400 a month, difficulty 28), numbers of 8 Dec 2026 from the owner's keyword research.
// UK SEO set. Angle: choose and contract a local SEO agency by WRITTEN RULES, not opinions: Google's Business Profile
// third-party policies turned into eight checks, a four-key access check (profile, website, search reports, domain),
// the UK advertising code on proof of claims, the UK ban on fake reviews, and seven lines for the agreement.
// Not repeated here: what the monthly work is (sister page "local seo services UK"), how map results are decided and
// several locations (/blog/local-seo-agency-usa/), the two-week hiring process (/blog/how-to-choose-an-seo-agency-australia/).
// Every rule below was read at support.google.com, developers.google.com, asa.org.uk and gov.uk on 23 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/local-seo-agency-uk/';

const WHO = { u: 'We do', t: 'Someone else', n: 'Not sure' };
const STATE = { u: 'Yours', t: 'To move', n: 'To find out' };
const KEYS = {
  p: ['Business Profile', 'your panel on Google Search and Maps', {
    u: 'Stay the primary owner. Add an agency as a manager, never as an owner.',
    t: 'Ask the holder to make you primary owner and to keep a manager role. Google\'s policy says a client keeps ownership or co-ownership at all times.',
    n: 'Open your profile, choose Business Profile settings, then People and access. Every owner and manager is listed there.',
  }],
  w: ['Website', 'the login that can change it', {
    u: 'Give the agency its own login, so that every change carries a name.',
    t: 'Ask for an administrator login in your own name and a full copy of the site. Ask while everybody is friendly.',
    n: 'Try to log in to the admin page of your site. No login? Ask whoever built it for one in your own name.',
  }],
  s: ['Search Console and Analytics', 'your search and visitor numbers', {
    u: 'For a first audit, Google advises read access to Search Console only. Add more when the work begins.',
    t: 'Ask the holder to add your own Google account with full control. The history of your numbers lives there.',
    n: 'Ask whoever built the site which Google account holds the reports, and ask to be added to it.',
  }],
  d: ['Domain name', 'your web address', {
    u: 'Check that renewal reminders go to an email address you read every week.',
    t: 'Ask for the name to be moved into an account that belongs to your business. Whoever holds it decides where your website and email point.',
    n: 'Find the last renewal invoice. The company that sent it holds the name: log in there and see whose account it is.',
  }],
};
const ORDER = Object.keys(KEYS);
const TOOL = `
<style>
.kc{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.kc-q{ padding:16px 22px; border-bottom:1px solid var(--line); } .kc-q b{ display:block; } .kc-q small{ display:block; margin:2px 0 10px; color:#4a5866; font-size:.9rem; }
.kc-o{ display:grid; grid-template-columns:repeat(3,1fr); gap:8px; }
.kc-o button{ min-height:52px; padding:8px 6px; font:inherit; font-size:.95rem; font-weight:600; line-height:1.2; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.kc-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .kc-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.kc-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .kc-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.kc-r p{ margin:10px 0 0; } .kc-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.kc-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; border-left:6px solid #F6C945; } .kc-r ol li.u{ border-left-color:#7fdcb8; }
.kc-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; } .kc-r ol li.u span{ color:#9ff0cf; }
.kc-r p.kf{ padding-top:12px; border-top:1px solid #2b506e; } .kc-r p.kf strong{ color:#fff; }
</style>
<div class="kc" id="kc">
${ORDER.map((k) => `  <div class="kc-q"><b id="kc-${k}">${KEYS[k][0]}</b><small>${KEYS[k][1]}</small><div class="kc-o" role="group" aria-labelledby="kc-${k}">${Object.keys(WHO).map((w) => `<button type="button" data-g="${k}" data-k="${w}" aria-pressed="false">${WHO[w]}</button>`).join('')}</div></div>`).join('\n')}
  <div class="kc-r" id="kc-r" aria-live="polite"><b class="t">Four keys, four taps.</b><p>Say who holds each one today.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('kc'), out = document.getElementById('kc-r'), order = ${JSON.stringify(ORDER)}, N = ${JSON.stringify(Object.fromEntries(ORDER.map((k) => [k, KEYS[k][0]])))}, T = ${JSON.stringify(Object.fromEntries(ORDER.map((k) => [k, KEYS[k][2]])))}, L = ${JSON.stringify(STATE)}, a = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var done = order.filter(function (k) { return a[k]; }), mine = order.filter(function (k) { return a[k] === 'u'; }).length, all = done.length === order.length;
    var head = all ? 'You hold ' + mine + ' of 4 keys.' : done.length + ' of 4 answered. Keep going.';
    var foot = !all ? '' : '<p class="kf"><strong>' + (mine === 4 ? 'You can change agency whenever you wish.' : 'Sort the others before you sign anything new.') + '</strong> ' + (mine === 4 ? 'Keep it that way: helpers join as managers and users, never as owners.' : 'It is far easier while everybody is still friendly.') + '</p>';
    out.innerHTML = '<b class="t">' + head + '</b><ol>' + done.map(function (k) { return '<li class="' + a[k] + '"><span>' + N[k] + ': ' + L[a[k]] + '</span>' + T[k][a[k]] + '</li>'; }).join('') + '</ol>' + foot;
  });
})();
</script>`;

module.exports = {
  url: '/blog/local-seo-agency-uk/',
  title: 'Local SEO Agency UK: What to Check Before You Sign',
  description: 'How to choose a local SEO agency in the UK: Google\'s rules for agencies, a four-key check. First 2 weeks of real SEO work cost nothing.',
  h1: 'Local SEO agency in the UK: what to check before you sign',
  lede: 'Most guides to choosing a local SEO agency are lists of opinions. This one is built on written rules: Google\'s policy for companies that manage a Business Profile for somebody else, the UK advertising code and the UK ban on fake reviews. Together they say what an agency owes you, what it may not promise, and what belongs in the agreement before you sign.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Local SEO agency in the UK: a dog groomer in a lilac apron runs beside the River Severn in Shrewsbury at golden hour with a freshly groomed dog.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Who should own our Business Profile?', 'Can an agency guarantee the top of Maps?', 'How do we leave a local SEO agency?', 'Can an agency write reviews for us?'],
  llms: 'How to choose and contract a local SEO agency in the UK by written rules: eight checks taken from Google\'s Business Profile third-party policies (the client keeps ownership, the agency joins as a manager, every change is reported, the fee is disclosed in writing and on invoices, the agency links to Google\'s notice on working with a third party, control is handed back within seven working days of notice, no guaranteed placement), a four-key access check (Business Profile, website, Search Console and Analytics, domain name), the UK advertising code on documentary evidence for claims (CAP Code rules 3.7 and 3.47), the UK ban on fake reviews (CMA guidance CMA208, April 2025), seven lines for the agreement, seven questions to ask, and three sample screens for a made-up Shrewsbury dog groomer',

  hubPic: { src: IMG + 'lau-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'lau-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a woman in a lilac apron running along a riverside path in Shrewsbury at golden hour with a small curly-haired dog on a mint green lead.',
    caption: 'An AI-made picture. The evening run by the river is hers. So is the Business Profile, whoever she hires to help with it.' },

  answerHtml: `
<p><span class="tag">Short answer</span>A local SEO agency helps people nearby find your business on Google Search, on Maps and in AI answers. Choose it by its paperwork as well as its pitch. Google's own policy says you keep ownership of your Business Profile. The agency should join as a manager, must tell you about every change, and must hand back control within seven working days of your notice. In the UK, advertised results need documentary evidence, and fake reviews have been banned since April 2025. Nobody can guarantee the top place.</p>`,

  sections: [
    {
      id: 'rules', toc: 'Eight rules to check', h2: 'Which rules must a local SEO agency follow?',
      html: `
<p>For most small firms, local SEO centres on the Google Business Profile: the panel with your name, opening hours, photos and reviews in Search and on Maps. Google has a written policy for every company that manages that panel for somebody else, and it names digital marketing agencies and SEO companies as examples. Few owners have read it. It is the best checklist you will find.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Subject</th><th scope="col">What Google's policy asks of the agency</th><th scope="col" class="us">How you check it before you sign</th></tr></thead>
<tbody>
<tr><th scope="row">Ownership</th><td>You keep ownership or co-ownership at all times. You decide whether the agency is a co-owner, a manager or has no access.</td><td class="us">The offer names you as primary owner</td></tr>
<tr><th scope="row">Access</th><td>For a profile that exists already, the agency asks to be invited as a manager, not as an owner. Passwords are not shared.</td><td class="us">They ask for an invitation, never your password</td></tr>
<tr><th scope="row">Changes</th><td>You are told about every change. Switching features off without your consent is prohibited.</td><td class="us">Ask to see a change list sent to another client</td></tr>
<tr><th scope="row">The fee</th><td>You are told in writing, before work starts, that Google provides the profile at no extra cost. The fee appears on invoices.</td><td class="us">Look in the offer and on the first invoice</td></tr>
<tr><th scope="row">The notice</th><td>An agency that mainly serves small and mid-size firms links to Google's notice on working with a third party.</td><td class="us">Look on their website. Google suggests the footer</td></tr>
<tr><th scope="row">Reports</th><td>Profile figures are shown apart from other platforms, and never shared with other clients.</td><td class="us">Ask for a sample report</td></tr>
<tr><th scope="row">Leaving</th><td>Within seven working days of your notice you regain exclusive control, and the agency removes its permissions.</td><td class="us">The exit line in the agreement says the same</td></tr>
<tr><th scope="row">Promises</th><td>No false, misleading or unrealistic claims. Guaranteed top placement is the policy's own example.</td><td class="us">Read their sales pages with this in mind</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The notice in the fifth row is a short Google help page written for owners, and it takes a few minutes to read. If an agency breaks these rules, Google may ask for corrections and, after repeated or serious breaches, may stop it from managing profiles and tell its clients.</p>
<p>One honest note first. Google's guide to hiring an SEO says a small local business can probably do much of the work itself. To try that, begin with our guide on <a href="/blog/how-to-do-local-seo/">how to do local SEO</a>.</p>`,
    },
    {
      id: 'keys', toc: 'Who holds the keys', h2: 'Who holds the four keys to your business online?',
      html: `
<p>Four accounts decide whether you can change agency without losing anything. Tap who holds each one today.</p>
${TOOL}
<p>Your answers stay in your browser. Only the first key has a Google rule behind it. A Business Profile can have several owners but one primary owner. A manager can edit details, publish posts and reply to reviews, but cannot add or remove people and cannot remove the profile. That is the right amount of power for an agency.</p>
<p>One detail catches people out: a new owner or manager must wait seven days before removing other people or transferring primary ownership. Settle the roles at the start, not in the week you fall out.</p>
<p>The other three keys are plain housekeeping. A website, a set of reports or a domain name in somebody else's account can be held back on the day you leave.</p>`,
    },
    {
      id: 'promises', toc: 'Promises and proof', h2: 'What may a local SEO agency promise, and what must it prove?',
      html: `
<p>Most bad agreements begin with a good sales talk. Two sets of rules deal with it.</p>
<p><strong>Google's list.</strong> The policy names claims an agency must not make: guaranteed top placement, a profile that appears in Search or Maps at all times, Google products that cost nothing sold as paid places, and posing as Google or as a company affiliated with it. It bans pressure too: excessive cold calls, threats that you will lose your profile, and what it calls keeping "a profile hostage in exchange for money". If a caller says they work for Google, ask for an email from an address ending in @google.com.</p>
<p><strong>The UK advertising code.</strong> The CAP Code, applied by the Advertising Standards Authority, covers what a company says on its own website when it has a UK registered address or a .uk web address. It treats anybody likely to see a claim as a consumer, business readers included.</p>
<ul class="rwx-checks">
<li><strong>Rule 3.7: evidence first</strong><span>Before a claim is published, the marketer must hold documentary evidence for anything readers would take as objective fact, such as "we doubled a plumber's calls".</span></li>
<li><strong>Rule 3.47: real testimonials</strong><span>The marketer must hold evidence that a testimonial is genuine, and contact details for whoever gave it.</span></li>
</ul>
<p>So two questions are fair for any UK agency: "What evidence do you hold for this number?" and "May we speak to this client?" We are based in India, not the UK, so put both to us as well.</p>`,
    },
    {
      id: 'reviews', toc: 'Reviews', h2: 'Can a local SEO agency get you more reviews?',
      html: `
<p>Yes, by asking your real customers, and in no other way. "Review management" appears in many agency offers. Read that line slowly.</p>
<ul class="rwx-checks">
<li><strong>Nobody writes them for you</strong><span>UK consumer law has banned fake reviews since April 2025. The Competition and Markets Authority says a business must not write them or commission others to write them.</span></li>
<li><strong>Rewards must be visible</strong><span>A review given for money or another benefit, which hides that fact, is banned as well.</span></li>
<li><strong>You stay responsible</strong><span>If you show reviews on your own site, you may ask a third party to watch them, but the CMA says the duty to prevent and remove banned content stays with you.</span></li>
<li><strong>Replies need your written yes</strong><span>Google's policy says an agency needs your explicit approval to answer reviews for you, and spoken consent is not enough.</span></li>
<li><strong>The unhappy ones stay</strong><span>Under the advertising code, publishing kind reviews while removing unkind ones is misleading.</span></li>
</ul>
<p>An honest offer is therefore modest: a simple way to ask every customer, and replies drafted for your approval. Google's hiring guide adds that you are responsible for the actions of the companies you hire.</p>`,
    },
    {
      id: 'agreement', toc: 'The agreement', h2: 'What should the agreement with a local SEO agency say?',
      html: `
<p>Google's notice for owners says: before you agree to work with a third party, get an official copy of the agreement that clearly sets out the services and their costs. Seven lines cover almost everything on this page.</p>
<ol class="rwx-steps">
<li><strong>The keys.</strong> You own the Business Profile, the website, the search accounts and the domain name. The agency is a manager or a user.</li>
<li><strong>The work.</strong> What will be done each month, in words you could check yourself.</li>
<li><strong>The change list.</strong> Every edit to the profile and the site, dated, sent each month.</li>
<li><strong>The fee.</strong> The amount, what it covers, a sentence saying that Google charges nothing for the profile itself, and fair warning before any rise.</li>
<li><strong>The reports.</strong> Numbers from your own accounts, with Business Profile figures shown separately.</li>
<li><strong>Reviews.</strong> The agency writes none and buys none, and replies only with your written approval.</li>
<li><strong>Leaving.</strong> The notice you give, and a promise that within seven working days of it the agency removes itself and you hold everything.</li>
</ol>
<p>Most of these lines rest on Google's policy, so a careful agency accepts them without a fight. One more tip from Google: work with one third party at a time, because your business can appear on Google only once and two agencies are hard to compare.</p>
<p>See also <a href="/blog/what-should-an-seo-report-include.html">what an SEO report should include</a> and our <a href="/uk/seo-pricing/">UK SEO pricing page</a>.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a Shrewsbury dog groomer checks an offer',
      html: `
<p>Demo Foxglove Dog Grooming is a salon in Shrewsbury that we made up. An agency has sent Nia, the owner, an offer. She checks it against the eight rules, finds out who holds her four keys, and looks at who can open her profile. Every screen says SAMPLE, and the names, dates and numbers are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}lau-desk.webp" alt="Sample offer check for a made-up Shrewsbury dog grooming salon: eight lines of an agency offer, six marked pass and two marked change, with the dates of what happened next." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}lau-tab.webp" alt="Sample key check on a tablet: business profile, website and search reports are held by the owner, and the domain name is held by a former web designer until it is moved on Friday 5 February 2027." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}lau-phone.webp" alt="Sample people and access list on a phone: the salon owner is primary owner, the head groomer and the agency are managers, with what a manager can and cannot do." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The desktop shows the offer checked line by line: six lines pass and two go back. The tablet shows the four keys, and the phone shows who can open the profile.</figcaption>
</figure>
<p>None of this needs special software. A printed offer, a pen and twenty minutes will do. The two lines Nia sent back were the exit line and a guaranteed place in the top three on the map.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}lau-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/local-seo-agency-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four checks before you sign with a UK local SEO agency, in 15 seconds: you stay the owner, proof comes before promises, no bought reviews, and seven working days to leave. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'ask', toc: 'Questions to ask', h2: 'What should you ask a local SEO agency before you sign?',
      html: `
<p>The first three questions follow Google's own advice. The other four come from the rules on this page.</p>
<ol class="rwx-checks">
<li><strong>"Have you managed Business Profiles before?"</strong><span>Ask how many, and for which kinds of business.</span></li>
<li><strong>"Have you worked with firms of our size, with customers like ours?"</strong><span>Google's wording is similar budgets and target audiences.</span></li>
<li><strong>"What is your experience in our town?"</strong><span>A good agency asks back: what makes you different, and how do customers find you now?</span></li>
<li><strong>"Where on your website is Google's notice about working with a third party?"</strong><span>They should be able to send the link while you are still talking.</span></li>
<li><strong>"Which role will you ask for on our profile?"</strong><span>The answer you want is manager.</span></li>
<li><strong>"What evidence do you hold for the results you advertise?"</strong><span>Under rule 3.7, the evidence exists before the claim does.</span></li>
<li><strong>"If we give notice, what happens in the next seven working days?"</strong><span>Listen for a handover list, not a pause.</span></li>
</ol>
<p><strong>And AI answers?</strong> Google's hiring guide lists optimising for generative AI among the services an SEO may offer, with one test: does the advice match Google's own published guidance on AI features? Ask to be shown it. Our <a href="/blog/aeo-and-geo-explained.html">AEO and GEO guide</a> explains the two terms.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Local SEO with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the UK, and we would rather you heard that from us first. We work with UK businesses online, by video call, WhatsApp and email. Kochi is five and a half hours ahead of London in winter and four and a half in summer, so a message you send as you lock up is waiting when our day begins.</p>
<p>Hold us to this page. Your accounts stay in your name and we are added as users: on your Business Profile, you are the primary owner and we are a manager. We do not write reviews and we do not promise positions. Each month you receive one page that lists what was done, with numbers from your own accounts. The same team builds websites and business software, and you can try the <a href="/demo/">live demos</a>.</p>
<p>The service is on our <a href="/uk/seo-services/">SEO page for UK businesses</a>. You can also begin with <a href="/seo-free-trial/">two weeks of real work</a> and decide afterwards.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your business name and your town.', text: 'We reply by email or WhatsApp with the first three things we would check on your Business Profile, and why.' },

  faq: [
    { q: 'What does a local SEO agency do?', a: 'It helps people nearby find your business on Google Search, on Google Maps and in AI answers. The work centres on your Google Business Profile, your website and your reviews. A good agency reports every change it makes, with numbers from your own accounts.' },
    { q: 'Who should own our Google Business Profile, us or the agency?', a: 'You should. Google\'s policy says the client keeps ownership or co-ownership of the profile at all times, and it advises agencies to ask for an invitation as a manager, not as an owner. A manager can edit the profile but cannot add or remove people.' },
    { q: 'Can a local SEO agency guarantee the top place on Google Maps?', a: 'No. Google\'s policy gives guaranteed top placement as an example of a false, misleading or unrealistic claim, and its guide to hiring an SEO says nobody can guarantee a number one ranking.' },
    { q: 'How quickly must an agency hand back our Business Profile when we leave?', a: 'Within seven working days of your notice. Google\'s policy says the agency must let you regain exclusive control in that time and remove its own permissions. Put the same sentence in your agreement.' },
    { q: 'Do we have to pay Google for a Business Profile?', a: 'No. Google does not charge for a Business Profile. An agency may charge a fee for managing it, and Google\'s policy says the agency must tell you so in writing before it starts and show the fee on its invoices.' },
    { q: 'Can an agency write or buy reviews for us?', a: 'No. Fake reviews, and reviews that hide a reward, have been banned in the UK since April 2025. The Competition and Markets Authority says a business must not write fake reviews or commission others to write them. An agency may help you ask real customers.' },
    { q: 'Is Demo Foxglove Dog Grooming a real business?', a: 'No. We invented the salon, its owner, the agency offer and every date and number on the sample screens, and we designed the screens ourselves.' },
  ],

  video: {
    name: 'Four checks before you sign with a UK local SEO agency, in 15 seconds',
    description: 'A 15-second film for UK business owners with four checks on screen before signing with a local SEO agency: you stay the owner of your Business Profile, proof comes before promises, no bought reviews, which UK law has banned since April 2025, and seven working days to get your profile back when you leave.',
    src: '/assets/videos/blog/local-seo-agency-uk.mp4',
    poster: IMG + 'lau-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/how-to-do-local-seo/' },
    { tag: 'Guide', url: '/blog/what-should-an-seo-report-include.html' },
    { tag: 'Guide', url: '/blog/what-are-seo-services-uk.html' },
    { tag: 'Guide', url: '/blog/ecommerce-seo-agency-uk/' },
    { tag: 'Service', url: '/uk/seo-services/', title: 'SEO, AEO and GEO for UK businesses' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'Google Business Profile Help: Business Profile third-party policies', url: 'https://support.google.com/business/answer/7353941?hl=en-GB' },
    { label: 'Google Business Profile Help: Tips for working with third parties to manage your Business Profile', url: 'https://support.google.com/business/answer/7163406?hl=en-GB' },
    { label: 'Google Business Profile Help: Manage your Business Profile owners and managers', url: 'https://support.google.com/business/answer/3403100?hl=en-GB' },
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Advertising Standards Authority: UK non-broadcast advertising code (CAP Code), Scope of the Code and section 3, Misleading advertising', url: 'https://www.asa.org.uk/codes-and-rulings/advertising-codes/non-broadcast-code.html' },
    { label: 'Competition and Markets Authority: Fake reviews, CMA208 (April 2025)', url: 'https://www.gov.uk/government/publications/fake-reviews-cma208' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Foxglove Dog Grooming is invented, and so are the names, dates and numbers on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
