'use strict';
// Target: "ai seo agency" in the UK (1,900 a month, difficulty 26), numbers of 8 Dec 2026 from the owner's keyword research.
// UK SEO set, page 2. Angle: the first job of an AI SEO agency is a decision only the owner can take: which AI robots may read
// the site, and for what (search answers or training). A robots.txt builder, what Google says you do not need, the monthly work,
// and the UK rule that claims need evidence. Not repeated here: how to choose an agency with Google's questions (US page
// /blog/ai-seo-agency-usa/) and proof of results (Australian page /blog/ai-seo-agency-australia/).
// Every robot and rule below was read at its owner's own documentation on 23 Dec 2026. No competitor names.
const IMG = '/assets/images/blog/ai-seo-agency-uk/';

const BOTS = [
  ['OAI-SearchBot', 'ChatGPT search answers', 'search'],
  ['PerplexityBot', 'Perplexity search results', 'search'],
  ['Claude-SearchBot', 'Claude search results', 'search'],
  ['GPTBot', 'Training OpenAI models', 'train'],
  ['ClaudeBot', 'Training Anthropic models', 'train'],
  ['Google-Extended', 'Training Gemini, and its answers outside Search', 'train'],
];
const TOOL = `
<style>
.rb{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.rb-h{ padding:18px 22px; background:var(--paper-alt); line-height:1.45; }
.rb-l{ list-style:none; margin:0; padding:0; } .rb-l li{ display:grid; grid-template-columns:1fr; gap:10px; padding:14px 22px; border-top:1px solid var(--line); margin:0; line-height:1.35; }
@media (min-width:720px){ .rb-l li{ grid-template-columns:1fr 210px; align-items:center; gap:22px; } }
.rb-l small{ display:block; font-size:.82rem; color:#4b5a69; margin-top:2px; } .rb-l code{ font-size:.86rem; }
.rb-b{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.rb-b button{ min-height:46px; font:inherit; font-weight:600; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.rb-b button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .rb-b button:last-child[aria-pressed=true]{ background:#A8330C; border-color:#A8330C; }
.rb-b button:focus-visible, .rb-c:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.rb-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .rb-r b.t{ display:block; font-size:1.3rem; line-height:1.25; color:#fff; } .rb-r p{ margin:8px 0 0; }
.rb-r pre{ margin:14px 0 0; padding:14px 16px; border-radius:10px; background:#08243f; color:#fff; font-size:.9rem; line-height:1.5; overflow-x:auto; white-space:pre; }
.rb-c{ margin-top:14px; min-height:46px; padding:8px 20px; font:inherit; font-weight:700; border:0; border-radius:9px; background:#F6C945; color:#0B2036; cursor:pointer; }
</style>
<div class="rb" id="rb">
  <div class="rb-h"><strong>Decide robot by robot.</strong> The lines for your robots.txt file appear below. Everything starts open.</div>
  <ul class="rb-l">${BOTS.map(([n, w, k], i) => `<li><span id="rb-t${i}">${w}<small>${k === 'search' ? 'Decides whether you can be shown' : 'Decides whether your words are used to teach a model'} · <code>${n}</code></small></span><span class="rb-b" role="group" aria-labelledby="rb-t${i}"><button type="button" data-i="${i}" data-v="1" aria-pressed="true">Allow</button><button type="button" data-i="${i}" data-v="0" aria-pressed="false">Block</button></span></li>`).join('')}</ul>
  <div class="rb-r"><div id="rb-s" aria-live="polite"></div><pre id="rb-o" tabindex="0" aria-label="Lines for your robots.txt file"></pre><button type="button" class="rb-c" id="rb-c">Copy the lines</button></div>
</div>
<script>
(function () {
  var B = ${JSON.stringify(BOTS.map((b) => [b[0], b[2]]))}, a = B.map(function () { return 1; }), box = document.getElementById('rb'), out = document.getElementById('rb-o'), sum = document.getElementById('rb-s'), cp = document.getElementById('rb-c');
  function draw() {
    var s = 0, t = 0, sn = 0, tn = 0;
    B.forEach(function (b, i) { if (b[1] === 'search') { sn++; s += a[i]; } else { tn++; t += a[i]; } });
    out.textContent = B.map(function (b, i) { return 'User-agent: ' + b[0] + '\\n' + (a[i] ? 'Allow: /' : 'Disallow: /'); }).join('\\n\\n');
    var h = s === sn ? 'You can be shown in all three.' : s === 0 ? 'You have closed every door to AI search.' : 'You can be shown in ' + s + ' of ' + sn + '.';
    sum.innerHTML = '<b class="t">' + h + '</b><p>Search answers: ' + s + ' of ' + sn + ' open. Training: ' + t + ' of ' + tn + ' open.' + (s < sn ? ' A blocked search robot means that assistant cannot show your pages in its answers.' : '') + '</p>';
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return; a[+b.dataset.i] = +b.dataset.v;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); cp.textContent = 'Copy the lines'; draw();
  });
  cp.addEventListener('click', function () {
    var t = out.textContent, done = function () { cp.textContent = 'Copied'; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () {}); else { var r = document.createRange(); r.selectNodeContents(out); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand('copy'); done(); } catch (x) {} }
  });
  draw();
})();
</script>`;

module.exports = {
  url: '/blog/ai-seo-agency-uk/',
  title: 'AI SEO Agency UK: Which Robots May Read Your Site?',
  description: 'AI SEO agency in the UK: the robots that read your site, a robots.txt builder, proof rules. Start with a 2-week trial of real SEO work.',
  h1: 'AI SEO agency in the UK: first decide which robots read your site',
  lede: 'Before an AI SEO agency writes a single word, somebody has to answer a question that belongs to the owner: which AI robots may read your website, and what for? This guide names the robots, builds the file with you, and then shows what the rest of the work should be.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'AI SEO agency in the UK: a bike mechanic runs beside a customer cycling along a harbour at golden hour.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Should I block GPTBot?', 'What is OAI-SearchBot?', 'Do I need an llms.txt file?', 'Can an agency guarantee ChatGPT mentions?'],
  llms: 'What an AI SEO agency in the UK should do first: decide which AI robots may read the site. A table of the robots by name (OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended, Googlebot) with what each is for and what blocking does, a robots.txt builder, what Google says is not needed for AI search (no llms.txt, no chunking, no rewriting), the monthly work of an AI SEO agency, the UK advertising rule that claims need documentary evidence (CAP Code rule 3.7), questions to ask, and three sample screens for a made-up Bristol bike workshop',

  hubPic: { src: IMG + 'aiu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'aiu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a bike mechanic in an orange apron running along a harbourside at golden hour beside a woman riding away on her bicycle, both laughing.',
    caption: 'An AI-made picture. She asked an assistant where to get her bike serviced. It named a workshop it had been allowed to read.' },

  answerHtml: `
<p><span class="tag">Short answer</span>An AI SEO agency helps a business appear in AI answers, such as ChatGPT search, Perplexity and Google's AI features, as well as in ordinary search. Its first job is a decision: which robots may read your site. Robots that fetch pages for search answers, such as OAI-SearchBot and PerplexityBot, are separate from robots that collect text to train models, such as GPTBot and ClaudeBot. You can treat them differently in one small file. After that, the work is good, plain SEO. Google says no special files or tricks are needed.</p>`,

  sections: [
    {
      id: 'robots', toc: 'The robots, by name', h2: 'Which AI robots visit a website, and what does each one do?',
      html: `
<p>A robot is a program that reads web pages for its owner. Each one gives its name when it knocks, and a small text file on your site, called robots.txt, tells it whether it may come in. The companies publish these names themselves. This is what their own pages say.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Name in robots.txt</th><th scope="col">Whose, and what for</th><th scope="col" class="us">If you block it</th></tr></thead>
<tbody>
<tr><th scope="row">OAI-SearchBot</th><td>OpenAI. Finds sites to show in ChatGPT search</td><td class="us">You are not shown in ChatGPT search answers</td></tr>
<tr><th scope="row">GPTBot</th><td>OpenAI. Collects content that may be used to train its models</td><td class="us">A signal that your content should not be used for training</td></tr>
<tr><th scope="row">ChatGPT-User</th><td>OpenAI. Opens a page when a person asks ChatGPT about it</td><td class="us">A person started it, so the file may not apply</td></tr>
<tr><th scope="row">PerplexityBot</th><td>Perplexity. Shows and links sites in its results, not used for training</td><td class="us">You may not appear in Perplexity results</td></tr>
<tr><th scope="row">ClaudeBot</th><td>Anthropic. Collects content that could be used to train its models</td><td class="us">A signal to leave your future pages out of training</td></tr>
<tr><th scope="row">Claude-SearchBot</th><td>Anthropic. Reads pages to improve Claude's search results</td><td class="us">You may be less visible in those results</td></tr>
<tr><th scope="row">Google-Extended</th><td>Google. Not a robot but a switch: training Gemini, and its answers outside Search</td><td class="us">Nothing changes in Google Search</td></tr>
<tr><th scope="row">Googlebot</th><td>Google Search itself, including its AI answers</td><td class="us">You leave Google. Do not block it</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The line that matters most sits in OpenAI's own guide: each setting is independent. A business can stay out of training and still be recommended in search answers. Many owners block everything with "AI" in the name and then wonder why no assistant mentions them.</p>`,
    },
    {
      id: 'switchboard', toc: 'Build your file', h2: 'Which robots should you allow? Build the lines here',
      html: `
${TOOL}
<p>Put the lines in the robots.txt file in the top folder of your site, below what is already there, and ask whoever looks after the site to check that nothing above them says the opposite. The choice about training is yours, and there is no wrong answer. The choice about search is simpler: a robot that may not read you cannot recommend you. Nothing you press here leaves your browser.</p>`,
    },
    {
      id: 'not-needed', toc: 'What you can skip', h2: 'What does Google say you do not need for AI search?',
      html: `
<p>Much of what is sold as AI SEO is not needed for Google at all, and Google has said so in its guide to AI features in Search. Three things to cross off the proposal:</p>
<ul class="rwx-checks">
<li><strong>Special files for AI</strong><span>Files such as llms.txt do no harm, and other services may read them. Google Search ignores them, so they will not lift you there.</span></li>
<li><strong>Cutting pages into tiny pieces</strong><span>Sometimes called chunking. Google says there is no such requirement and no ideal page length.</span></li>
<li><strong>Rewriting everything "for AI"</strong><span>Its systems understand synonyms and meaning. Write for your customers.</span></li>
</ul>
<p>What Google does ask for is plain. To appear in its AI answers a page must be stored in Google Search and able to show with a short extract. Beyond that, its advice is to keep to "foundational SEO best practices" and to make things that are useful and your own. If you want less of your text used in those answers, the control is in Search Console, not in a robots file.</p>`,
    },
    {
      id: 'monthly', toc: 'The monthly work', h2: 'What should an AI SEO agency do each month?',
      html: `
<p>Once the doors are set, the work is steady and easy to watch.</p>
<ol class="rwx-steps">
<li><strong>Ask the questions.</strong> Twenty things your customers really ask, typed into ChatGPT, Perplexity and Google. Write down who is named. This sheet is the measure.</li>
<li><strong>Repair the facts.</strong> Name, address, hours, services and prices should say the same thing on your site, your Google Business Profile and the big directories.</li>
<li><strong>Answer in full sentences.</strong> One page for each real question, with the answer in the first lines and the detail below.</li>
<li><strong>Earn a mention.</strong> A local paper, a trade body, a supplier. Assistants repeat what trusted places say about you.</li>
<li><strong>Ask again.</strong> The same twenty questions, a month later. Keep both sheets.</li>
</ol>
<p>Nothing on this list is secret. That is the point: you should be able to follow every step. The two words people use for this work are explained in our <a href="/blog/aeo-and-geo-explained.html">AEO and GEO guide</a>.</p>`,
    },
    {
      id: 'proof', toc: 'Claims and proof', h2: 'Which UK rules apply to what an AI SEO agency promises?',
      html: `
<p>Advertising in the UK follows the CAP Code, which the Advertising Standards Authority applies. One rule is worth knowing by number. Rule 3.7 says that before an advertiser publishes a claim people will take as a fact, it must hold documentary evidence for it. That cuts two ways.</p>
<ul class="rwx-checks">
<li><strong>The agency's own claims</strong><span>"We get you recommended by ChatGPT" is a factual claim. Ask to see the evidence: dated question sheets from a named client, before and after.</span></li>
<li><strong>The claims it writes for you</strong><span>"Bristol's most trusted workshop" on your own page needs evidence too, and it is your name on the page.</span></li>
<li><strong>Testimonials</strong><span>The same code says an advertiser must hold evidence that a testimonial is genuine, with contact details for the person who gave it.</span></li>
</ul>
<p>Reviews have their own law. Fake reviews and hidden rewards have been banned in the UK since April 2025, and we set out what that means for a shop in our guide to <a href="/blog/ecommerce-seo-agency-uk/">judging an ecommerce SEO agency</a>. An assistant that reads invented praise repeats it, and the correction arrives with your name on it.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a Bristol bike workshop, twelve weeks apart',
      html: `
<p>Demo Tideway Cycles is a workshop in Bristol that we made up. Callum services bikes and fits electric kits. His web designer had once blocked every robot with "bot" in its name, so no assistant could read a page. Every screen says SAMPLE, and the numbers on them are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}aiu-desk.webp" alt="Sample question sheet for a made-up Bristol bike workshop: eight customer questions, with who each assistant named in week one and in week twelve." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}aiu-tab.webp" alt="Sample robots board on a tablet: six robots by name, three search robots allowed, and the owner's choice for the three training robots." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}aiu-phone.webp" alt="Sample answer on a phone: a person asks where to service an electric bike in Bristol and the made-up workshop is named, with the page the answer came from." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The sheet on the left is the whole report: the same questions, asked twice. The board in the middle is the owner's decision, written down.</figcaption>
</figure>
<p>Look at the sheet, not at the phone. One kind answer on one day proves nothing, because assistants answer differently each time. Eight questions asked in week one and again in week twelve show a direction, and a direction is what you are paying for.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}aiu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/ai-seo-agency-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four AI search checks for UK businesses in 15 seconds: ask AI about your own business, let the search robots in, treat training as a separate choice, and skip the magic files. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask an AI SEO agency in the UK?',
      html: `
<ol class="rwx-checks">
<li><strong>"Which robots will you allow on our site, and why?"</strong><span>If they cannot name them, they have not read the documentation.</span></li>
<li><strong>"May we see a question sheet from another client?"</strong><span>Names hidden, dates showing. Two sheets, months apart.</span></li>
<li><strong>"What is in your proposal that Google says is not needed?"</strong><span>A good agency will cross it off with you.</span></li>
<li><strong>"What evidence stands behind each claim you will write for us?"</strong><span>Rule 3.7 applies to your pages as well as theirs.</span></li>
<li><strong>"Who presses publish?"</strong><span>Text made with AI tools needs a person who knows your trade to read it first.</span></li>
</ol>
<p>Google's general questions for hiring any SEO, and the promises that should make you walk away, are in our guide to <a href="/blog/ai-seo-agency-usa/">choosing an AI SEO agency</a>. It was written for American readers, and the questions travel well.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'AI SEO with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We do not have a UK office, and we would rather you heard that from us. We work with UK businesses online, by video call, WhatsApp and email. Kochi is five and a half hours ahead of London in winter and four and a half in summer.</p>
<p>We begin where this guide begins: the robots file, read line by line with you, and the first question sheet. Then the facts, then the pages. Your accounts stay in your name and we are added as users. Each month you receive one page with what was done and the numbers from your own accounts, beside the two sheets. We do not write reviews and we do not promise positions or mentions. The same team builds websites and business software, so a repair to the site does not wait for somebody else.</p>
<p>The service is described on our <a href="/uk/seo-services/">SEO page for UK businesses</a> and our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a>. You can also begin with <a href="/seo-free-trial/">two weeks of real work</a> and decide afterwards.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your robots file.', text: 'Or just your web address. We reply by email or WhatsApp with which AI robots can read your site today, in plain words.' },

  faq: [
    { q: 'What is an AI SEO agency?', a: 'An agency that helps a business appear in AI answers, such as ChatGPT search, Perplexity and Google\'s AI features, as well as in ordinary search results. The work is mostly good SEO: pages that robots may read, facts that agree everywhere, clear answers to real questions, and a monthly check of what the assistants say.' },
    { q: 'Should I block GPTBot?', a: 'That is your decision. OpenAI says blocking GPTBot signals that your content should not be used to train its models. It does not remove you from ChatGPT search, which uses a different robot called OAI-SearchBot. The two settings are independent.' },
    { q: 'Does blocking Google-Extended remove my site from Google?', a: 'No. Google says Google-Extended does not affect whether a site is included in Google Search and is not a ranking signal. It controls training of Gemini models and their answers outside Search. Blocking Googlebot is a different matter and would remove you.' },
    { q: 'Do I need an llms.txt file?', a: 'Not for Google. Its guide says Google Search ignores such files, so they neither help nor harm you there. Other services may read them, and creating one is harmless.' },
    { q: 'Can an agency guarantee that ChatGPT will recommend us?', a: 'No. Assistants give different answers to the same question on different days, and nobody outside those companies controls them. An agency can make sure the robots may read you and that your facts are clear, and then show you the direction with dated question sheets.' },
    { q: 'How do we measure AI visibility?', a: 'With a list of real customer questions, asked in the same assistants every month, and a note of who was named each time. Keep the sheets. Add the visits from those assistants that your own analytics records.' },
    { q: 'Is Demo Tideway Cycles a real workshop?', a: 'No. We invented the workshop, its owner and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four AI search checks for UK businesses, in 15 seconds',
    description: 'A 15-second film for UK businesses with four AI search checks on screen: ask AI about your own business, let the search robots in, treat training as a separate choice, and skip the magic files that Google Search ignores.',
    src: '/assets/videos/blog/ai-seo-agency-uk.mp4',
    poster: IMG + 'aiu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T15:30:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/ecommerce-seo-agency-uk/' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-usa/' },
    { tag: 'Guide', url: '/blog/aeo-and-geo-explained.html' },
    { tag: 'Guide', url: '/blog/generative-engine-optimization-geo/' },
    { tag: 'Service', url: '/uk/seo-services/', title: 'SEO, AEO and GEO for UK businesses' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'OpenAI: Overview of OpenAI crawlers', url: 'https://developers.openai.com/api/docs/bots' },
    { label: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Google: About Google-Extended', url: 'https://developers.google.com/crawling/docs/google-extended' },
    { label: 'Anthropic: Does Anthropic crawl data from the web, and how can site owners block the crawler?', url: 'https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler' },
    { label: 'Perplexity: Perplexity crawlers', url: 'https://docs.perplexity.ai/guides/bots' },
    { label: 'Advertising Standards Authority: CAP Code, section 3, Misleading advertising', url: 'https://www.asa.org.uk/type/non_broadcast/code_section/03.html' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Tideway Cycles is invented, and so are the numbers on its screens. Robot names and what they do can change: check each company\'s own page. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
