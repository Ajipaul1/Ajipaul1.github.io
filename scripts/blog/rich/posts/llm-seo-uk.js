'use strict';
// Target: "llm seo" in the United Kingdom (590 searches a month, difficulty 41), numbers of 8 Dec 2026 from the owner's keyword research.
// UK SEO set. Angle: LLM SEO for a UK business is mostly about FACTS. A language model describes a business from what it
// can read, and a UK company already has an official public record (Companies House) plus a legal duty to show its
// company details on its website. So the work is to make five public places agree: own site, the register, the Google
// Business Profile, reviews, press and listings. With a fact sheet builder, the Organization data fields, what Google
// says is NOT needed, and a monthly question sheet.
// Not repeated here: AI robots and robots.txt, and the advertising evidence rule (sister page "AI SEO agency UK" owns both);
// the crawler-by-crawler guide (/blog/llm-seo-usa/); the ten-line facts page and wrong-answer routine (/blog/llm-seo-australia/).
// Ranking pages measured first (23 Dec 2026): long vendor guides (about 4,100 words, lists of tactics, no table, no tool, no
// official links), UK agency service pages (about 1,900 words, "entity strength", promised time spans) and one UK explainer
// with a regulation section. None mentions the Companies House register or the website disclosure rule, and none has a tool.
// Every rule below was read at developers.google.com, support.google.com, gov.uk and the Companies House service on 23 Dec 2026.
const IMG = '/assets/images/blog/llm-seo-uk/';

const PLACE = { ew: 'England and Wales', sc: 'Scotland', ni: 'Northern Ireland', no: 'Not a limited company' };
const TOOL = `
<style>
.lf{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.lf-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .lf-q > b{ display:block; margin-bottom:12px; }
.lf-g{ display:grid; grid-template-columns:1fr; gap:14px; } @media (min-width:720px){ .lf-g{ grid-template-columns:1fr 1fr; } }
.lf-g label{ display:block; font-weight:600; color:#0B2036; } .lf-g label span{ display:block; font-weight:400; font-size:.88rem; color:#4a5a6a; }
.lf-g input{ display:block; box-sizing:border-box; width:100%; min-height:48px; margin-top:6px; padding:8px 12px; font:inherit; font-size:16px; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; }
.lf-o{ display:grid; grid-template-columns:1fr; gap:8px; } @media (min-width:720px){ .lf-o{ grid-template-columns:repeat(4,1fr); } }
.lf-o button{ min-height:48px; padding:8px 12px; font:inherit; font-weight:600; line-height:1.25; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.lf-o button[aria-pressed=true]{ background:#0B2036; border-color:#0B2036; color:#fff; } .lf-o button:focus-visible, .lf-g input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.lf-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; overflow-wrap:anywhere; } .lf-r b.t{ display:block; font-size:1.4rem; line-height:1.25; color:#fff; }
.lf-r p{ margin:10px 0 0; } .lf-r p.lf-p{ padding:14px 16px; border-radius:10px; background:#fff; color:#0B2036; font-size:1.08rem; }
.lf-r p.lf-f{ padding:12px 14px; border-radius:10px; border:1px dashed #7f9bb3; } .lf-r p.lf-f strong, .lf-r p.lf-e strong{ color:#fff; }
.lf-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.lf-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .lf-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
.lf-r p.lf-e{ padding-top:12px; border-top:1px solid #2b506e; }
</style>
<div class="lf" id="lf">
  <div class="lf-q"><b>Four facts about your business</b>
    <div class="lf-g">
      <label for="lf-n">The name on your sign<input id="lf-n" type="text" autocomplete="off" placeholder="Demo Violet Door Books" /></label>
      <label for="lf-w">What you do<span>Start with a verb: sells, repairs, teaches</span><input id="lf-w" type="text" autocomplete="off" placeholder="sells new and second-hand books" /></label>
      <label for="lf-t">Town and county<input id="lf-t" type="text" autocomplete="off" placeholder="Stamford, Lincolnshire" /></label>
      <label for="lf-y">Trading since<span>The year, in four digits</span><input id="lf-y" type="text" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="1994" /></label>
    </div>
  </div>
  <div class="lf-q"><b id="lf-a">Where is your company registered?</b><div class="lf-o" role="group" aria-labelledby="lf-a">${Object.keys(PLACE).map((k) => `<button type="button" data-k="${k}" aria-pressed="false">${PLACE[k]}</button>`).join('')}</div></div>
  <div class="lf-r" id="lf-r" aria-live="polite"><b class="t">Your fact sheet appears here.</b><p>Fill in the four boxes and choose one button.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('lf'), out = document.getElementById('lf-r'), W = ${JSON.stringify(PLACE)}, k = '', tm;
  function val(id) { return document.getElementById(id).value.trim(); }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function draw() {
    var n = val('lf-n'), w = val('lf-w').replace(/[.]+$/, ''), t = val('lf-t').replace(/[.]+$/, ''), y = val('lf-y'), miss = [];
    if (!n) miss.push('the name'); if (!w) miss.push('what you do'); if (!t) miss.push('the town'); if (!y) miss.push('the year'); if (!k) miss.push('one button');
    if (miss.length) { out.innerHTML = '<b class="t">Still needed: ' + miss.join(', ') + '.</b><p>Your fact sheet appears here as soon as the last one is in.</p>'; return; }
    if (!/^[0-9]{4}$/.test(y) || +y > new Date().getFullYear()) { out.innerHTML = '<b class="t">Check the year.</b><p>Write it as four digits, for example 1994.</p>'; return; }
    w = w.charAt(0).toLowerCase() + w.slice(1);
    var N = esc(n), T = esc(t), co = k !== 'no', L = [];
    L.push(['Your website', 'Put the paragraph on the home page and the About page, word for word.']);
    if (co) L.push(['Companies House', 'Search for your company. Are the registered office, the status and the nature of business still true?']);
    L.push(['Google Business Profile', 'The name as it is on your sign, the same town, the same phone number and hours.']);
    L.push(['Organization data', 'name' + (co ? ', legalName' : '') + ', foundingDate, address, telephone and sameAs should say what the paragraph says.']);
    L.push(['Reviews and listings', 'Every profile you own: the same name, written the same way, in ' + T + '.']);
    L.push(['Press', 'An old article with an old address? Ask the editor for a short correction.']);
    out.innerHTML = '<b class="t">Your fact sheet</b><p class="lf-p">' + N + ' ' + esc(w) + ' in ' + T + '. It has been trading since ' + y + '.</p>'
      + (co ? '<p class="lf-f"><strong>For the foot of every page:</strong> ' + N + ' is the trading name of [registered name], a company registered in ' + W[k] + '. Company number [number]. Registered office: [address on the register].</p>'
        : '<p class="lf-f"><strong>No company line.</strong> That rule is for limited companies. Say on your About page who runs ' + N + ', so a reader knows who is behind the name.</p>')
      + '<ol>' + L.map(function (x, i) { return '<li><span>' + (i + 1) + '. ' + x[0] + '</span>' + x[1] + '</li>'; }).join('') + '</ol>'
      + '<p class="lf-e"><strong>Then ask an assistant:</strong> "What is ' + N + ' in ' + T + '?" Compare the answer with your paragraph.</p>';
  }
  box.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(draw, 400); });
  box.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-k]'); if (!b) return; k = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    clearTimeout(tm); draw();
  });
})();
</script>`;

module.exports = {
  url: '/blog/llm-seo-uk/',
  title: 'LLM SEO UK: Make the Facts About Your Business Match',
  description: 'LLM SEO for UK businesses: the five public places AI reads about you, a fact sheet builder. Try 2 weeks of real SEO work first, no card.',
  h1: 'LLM SEO in the UK: make the facts about your business match',
  lede: 'A language model has never walked past your shop. It describes your business from what it can read: your website, the public register at Companies House, your Google Business Profile, your reviews and the local press. When those places disagree, you do not choose which version is repeated. This guide shows a UK business how to make them agree, one fact at a time.',
  datePublished: '2026-12-23',
  region: 'United Kingdom',
  hreflang: 'en-gb',
  locale: 'en_GB',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'LLM SEO in the UK: a bookseller in a violet cardigan runs across a riverside meadow below a stone town at golden hour, carrying books tied with lime-green ribbon.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is LLM SEO?', 'What must a UK company website show?', 'Do we need an llms.txt file?', 'How do we check what AI says about us?'],
  llms: 'LLM SEO for UK businesses treated as a matter of facts: the five public places where a business is described (its own website, the Companies House register, the Google Business Profile, reviews, press and listings), the company details GOV.UK says a limited company must show on its website, a fact sheet builder that writes one plain paragraph and the list of places it must match, the Organization structured data fields that carry the same facts, what Google says is not needed for AI answers (no special files, no chunking, no rewriting for AI), a monthly question sheet for checking what assistants say, six questions to ask a provider, and three sample screens for a made-up Stamford bookshop',

  hubPic: { src: IMG + 'lmu-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'lmu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a bookseller in a violet cardigan running across a riverside meadow at golden hour with a stack of books tied in lime-green ribbon, a colleague in a lime-green scarf a step behind her and a stone-built English town beyond.',
    caption: 'An AI-made picture. Her regulars could describe the shop in their sleep. A machine only has what is written down.' },

  answerHtml: `
<p><span class="tag">Short answer</span>LLM SEO means helping large language models, the software behind ChatGPT, Gemini and Google's AI answers, describe your business correctly and name it when it fits. For a UK business the work is mostly about facts. Write one plain paragraph: name, town, what you do, since when. Then make it match in five public places: your website, the Companies House register, your Google Business Profile, your reviews and the press. Google says you need no special files and no rewriting for AI. Then ask the assistants about yourself once a month.</p>`,

  sections: [
    {
      id: 'five-places', toc: 'Five public places', h2: 'What is LLM SEO, and where does AI read about a UK business?',
      html: `
<p>A large language model, or LLM, is the software that writes the replies in ChatGPT, Gemini and Google's AI answers. People now ask it what they used to type into a search box: "Is there a good second-hand bookshop in Stamford?" LLM SEO is the work of making sure that what it says about you is true, and that you are named when you fit. Our <a href="/blog/aeo-and-geo-explained.html">AEO and GEO guide</a> sorts out the other names for this.</p>
<p>Google has described how its own AI answers are made. They draw on pages from its ordinary search index, and before a reply is shown it is checked against a range of sources: web results, data feeds and what Google calls its Knowledge Graph. So no single page decides what is said about you. A UK business is usually described in five public places.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Public place</th><th scope="col">What a machine can read there</th><th scope="col">Who can change it</th><th scope="col" class="us">A typical slip</th></tr></thead>
<tbody>
<tr><th scope="row">Your own website</th><td>Name, trade, address, hours, your story</td><td>You, today</td><td class="us">An old page with the old address or hours</td></tr>
<tr><th scope="row">The Companies House register</th><td>Registered name and number, registered office, date formed, status, nature of business, earlier names</td><td>You, by filing a change</td><td class="us">The registered name is not the name on the sign, and the registered office is not the shop</td></tr>
<tr><th scope="row">Google Business Profile</th><td>Name, address or service area, hours, category, phone</td><td>You, inside Google's rules</td><td class="us">Nobody updated it after the move</td></tr>
<tr><th scope="row">Reviews</th><td>What customers say you do, and where</td><td>Customers. You can reply</td><td class="us">Praise for a service you stopped years ago</td></tr>
<tr><th scope="row">Press and listings</th><td>Whatever was true on the day of writing</td><td>An editor or listing owner, if you ask</td><td class="us">A founding year, address or owner that has changed</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways.</p>
<p>Most owners forget the second row. Anybody can search the Companies House register by company name, number or officer name, and read a company's details and filed documents without signing in. Its search page notes that the information filed is not checked for accuracy by Companies House. It shows what the company last sent in, so an entry nobody has opened for years can be out of date.</p>`,
    },
    {
      id: 'website-rule', toc: 'The website rule', h2: 'What must a UK company website already show?',
      html: `
<p>In the UK, part of this work is already a rule. GOV.UK's guide to running a limited company says that on business letters, order forms and websites, a company must show four things:</p>
<ul class="rwx-checks">
<li><strong>Its registered number</strong><span>The number on its Companies House entry.</span></li>
<li><strong>Its registered office address</strong><span>Which need not be the place where it trades.</span></li>
<li><strong>Where it is registered</strong><span>England and Wales, Scotland or Northern Ireland.</span></li>
<li><strong>The fact that it is a limited company</strong><span>Usually by writing the full name, with "Limited" or "Ltd".</span></li>
</ul>
<p>Most owners treat this as small print. For a machine it is the join between two records: the register knows a business by its registered name, while the sign, the customers and the Google profile know it by its trading name. Google's rules for Business Profiles ask for the real-world name, as on the shopfront, and count legal terms such as "Ltd" as out of place unless real-world proof, such as your signage, shows them as part of the name. So the two names may differ, and one sentence at the foot of every page ties them together:</p>
<p class="rwx-hint">"Demo Violet Door Books is the trading name of Demo Violet Door Trading Ltd, formed in 2012 and registered in England and Wales, number 00000000. Registered office: Demo Chambers, Peterborough."</p>
<p>Sole traders and partnerships follow different rules, so check GOV.UK for yours. The idea still holds: say plainly who is behind the trading name.</p>`,
    },
    {
      id: 'fact-sheet', toc: 'Fact sheet builder', h2: 'Build your fact sheet: one paragraph, and where it must match',
      html: `
<p>Type four facts and press one button. You get one plain paragraph, the company line for the foot of your pages and the list of places to check. Nothing you type leaves your browser.</p>
${TOOL}
<p>Read the paragraph aloud. If a stranger could repeat it after one hearing, it is plain enough for a machine. It is now the master copy: when a fact changes, change it here first, then work down the list.</p>
<p>One fact often needs two dates. If you have traded since 1994 and formed the company in 2012, say both in one sentence on your About page.</p>`,
    },
    {
      id: 'google-says', toc: 'What Google asks for', h2: 'What does Google ask for, and what can you skip?',
      html: `
<p>Google's guide for site owners about its AI features is short on tricks. The usual good practice still applies, it says, and one request matters here: keep important information accurate and up to date, and correct your pages when facts change. It adds that a Google Business Profile can help your services show up in AI responses as well as in ordinary results. Our <a href="/blog/how-to-do-local-seo/">local SEO guide</a> walks through the profile.</p>
<p>It also lists what you can ignore for Google Search:</p>
<ul class="rwx-checks">
<li><strong>Special files for AI</strong><span>No llms.txt and no other new machine-readable file. Google Search does not use them.</span></li>
<li><strong>"Chunking"</strong><span>No need to cut pages into tiny pieces. There is no ideal page length.</span></li>
<li><strong>Rewriting for AI</strong><span>"You don't need to write in a specific way just for generative AI search."</span></li>
<li><strong>Arranged mentions</strong><span>Chasing mentions that are not genuine helps less than it seems.</span></li>
</ul>
<p>Structured data sits in the middle. Google says it is not required for AI answers, but is still worth having. The kind that suits a fact sheet is Organization data: a short block of code on your home page or About page, unseen by visitors, that states who you are. One page is enough, and no field is compulsory. These carry your facts:</p>
<ol class="rwx-steps">
<li><strong>name and legalName.</strong> The name on the sign, and the registered name when it differs.</li>
<li><strong>foundingDate.</strong> The date you began.</li>
<li><strong>address and telephone.</strong> The phone number with its country and area code.</li>
<li><strong>url and sameAs.</strong> Your own site, and your profiles elsewhere, such as a review site.</li>
</ol>
<p>All of this is Google speaking about Google Search, and we will not guess at the rules of other assistants. One thing has to be true everywhere: your pages must be readable, not shut behind a login or blocked by your robots.txt file. Which AI crawlers you let in is a separate decision.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a Stamford bookshop checks its facts',
      html: `
<p>Demo Violet Door Books is a bookshop in Stamford, Lincolnshire, that we made up. Marian has sold books there since 1994. In 2012 she formed a limited company, and her accountant's office in Peterborough became its registered office. In 2019 the shop moved from Paper Row to Quill Lane. Three ordinary events, and three ways to be described wrongly: "founded in 2012", "based in Peterborough", "on Paper Row". Every screen says SAMPLE, and the names, streets and numbers on them are invented.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}lmu-desk.webp" alt="Sample facts board for a made-up Stamford bookshop: six facts checked in five public places, with seventeen matches, three differences explained and six mismatches to mend." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}lmu-tab.webp" alt="Sample monthly question sheet on a tablet: six questions put to three assistants on Monday 1 February 2027, with ten right answers, six wrong and two missing, and the source of each wrong answer." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}lmu-phone.webp" alt="Sample About page on a phone: one plain paragraph about the bookshop, its address, hours and phone number, and the company line at the foot of the page." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Sample screens we designed. The board is the whole method: six facts down the side, five places across the top. The tablet shows what three assistants said one morning; the phone shows the page they should agree with.</figcaption>
</figure>
<p>Look at what the board leaves out: no keyword list, no score out of a hundred. The work is closer to proofreading than to marketing, which is why an owner can check it.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}lmu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/llm-seo-uk.mp4" type="video/mp4" />
  </video>
  <figcaption>Four fact checks for UK businesses in 15 seconds: write one plain paragraph, match the public register, show your company details, and ask the assistants every month. The scenes are AI-made and the words are ours.</figcaption>
</figure>`,
    },
    {
      id: 'monthly-check', toc: 'A monthly check', h2: 'How do you check what AI assistants say about you today?',
      html: `
<p>Ask them. No report tells you what an assistant actually said about you. One morning a month, put the same six questions to each assistant your customers use, with your own name, trade and town:</p>
<ol class="rwx-steps">
<li><strong>"What is Demo Violet Door Books?"</strong> Are the trade and the town right?</li>
<li><strong>"Where can I buy second-hand books in Stamford?"</strong> Are you named?</li>
<li><strong>"Where is it?"</strong> The shop, the old shop, or the registered office?</li>
<li><strong>"When is it open?"</strong> Compare with the card on your door.</li>
<li><strong>"When did it start?"</strong> Your year, or the company's?</li>
<li><strong>"How do I contact it?"</strong> Is the number current?</li>
</ol>
<p>Keep a sheet: the date, the assistant, right, wrong or missing, and any page it linked to. Then trace each wrong answer to the place that says it, and mend it there. Google gives the same advice for its own AI answers: if the problem is on a page you own, update the page, and the change is picked up the next time Google reads it. Under an AI answer in Google Search there is also a feedback link.</p>
<p>For Google Search you get numbers too. The generative AI performance report in Search Console shows how often your pages appear in AI Overviews and AI Mode, and how often they are clicked. It covers Google Search only, so the question sheet keeps its place.</p>`,
    },
    {
      id: 'questions', toc: 'Questions to ask', h2: 'What should you ask anyone who sells LLM SEO?',
      html: `
<p>Google tells owners who are offered AEO or GEO services to read its guidance on judging SEO advice first. These six questions put that into plain words.</p>
<ol class="rwx-checks">
<li><strong>"Which public places will you check, and what will you compare?"</strong><span>Listen for the register, the profile and your own site, by name.</span></li>
<li><strong>"What will you change on our pages first?"</strong><span>A good answer is a fact that is wrong today. A weak one is a new file.</span></li>
<li><strong>"Do we need llms.txt, chunking or pages rewritten for AI?"</strong><span>Not for Google Search, says Google. Ask what any other answer rests on.</span></li>
<li><strong>"How will you show us what the assistants say?"</strong><span>A dated question sheet, and the Search Console report from your own account.</span></li>
<li><strong>"Will you write reviews or arrange mentions for us?"</strong><span>The answer you want is no.</span></li>
<li><strong>"Can you promise that an assistant will recommend us?"</strong><span>Nobody can. Google says even a page that meets every requirement is not guaranteed to be shown.</span></li>
</ol>
<p>Still deciding what kind of help you need? Begin with our plain guide to <a href="/blog/what-are-seo-services-uk.html">what SEO services include in the UK</a>.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'LLM SEO with TechAuditPros',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in the UK, and we would rather you heard that from us. Our work with UK businesses happens online: video calls, WhatsApp and email. Kochi runs five and a half hours ahead of London in winter and four and a half in summer, so a question sent as you lock up is read before you open.</p>
<p>For this job we follow this guide: the fact sheet, the five places, the Organization data, then the monthly question sheet. Your accounts stay in your name, and we are added as users. We do not write reviews and we do not promise positions. Every month you receive one page listing what was done, with numbers from your own accounts. The same team builds websites and business software, so a footer is corrected in the template itself; our <a href="/demo/">live demos</a> show that side of the work.</p>
<p>Read about the service on our <a href="/uk/seo-services/">SEO page for UK businesses</a>, see <a href="/uk/seo-pricing/">what it costs</a>, or start with <a href="/seo-free-trial/">two weeks of real work</a> and decide afterwards.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your one paragraph.', text: 'Or only your web address. We reply by email or WhatsApp with the first three facts we would check, and the places where they disagree.' },

  faq: [
    { q: 'What is LLM SEO?', a: 'LLM SEO is the work of helping large language models, such as those behind ChatGPT, Gemini and Google\'s AI answers, describe a business correctly and mention it when it fits. In practice: pages a machine can read, and the same facts in every public place.' },
    { q: 'Is LLM SEO different from ordinary SEO?', a: 'Less than the name suggests. Google says its AI features are rooted in its normal search systems, so the usual good practice still applies. What changes is the attention paid to facts that differ between two places.' },
    { q: 'Do we need an llms.txt file?', a: 'Not for Google Search. Google\'s guide says it does not use such files, and that having one neither helps nor harms your visibility there. Other services may read them, so treat it as a small optional job.' },
    { q: 'What must a UK limited company show on its website?', a: 'GOV.UK says a limited company must show its registered number, its registered office address, where it is registered (England and Wales, Scotland or Northern Ireland) and the fact that it is a limited company. This is general information, not legal advice.' },
    { q: 'Should our Google Business Profile use the registered company name?', a: 'Usually not. Google asks for the name customers see on your shopfront, website and stationery, and counts legal terms such as Ltd as out of place unless your signage or stationery really carries them. Explain the link between the two names on your website.' },
    { q: 'How do we find out what AI assistants say about our business?', a: 'Ask them once a month, with the same six questions, and keep the answers in a sheet. For Google Search, Search Console also has a generative AI performance report.' },
    { q: 'Is Demo Violet Door Books a real shop?', a: 'No. We invented the bookshop, its owner, its streets, its company details and its numbers for this guide, and designed the sample screens ourselves.' },
  ],

  video: {
    name: 'Four fact checks for UK businesses, in 15 seconds',
    description: 'A 15-second film for UK business owners with four fact checks on screen: write one plain paragraph about the business, match it with the Companies House register, show the company details a limited company website must carry, and ask the AI assistants about yourself every month.',
    src: '/assets/videos/blog/llm-seo-uk.mp4',
    poster: IMG + 'lmu-video-poster.jpg',
    duration: 'PT15S',
    uploadDate: '2026-12-23T16:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/aeo-and-geo-explained.html' },
    { tag: 'Guide', url: '/blog/what-are-seo-services-uk.html' },
    { tag: 'Guide', url: '/blog/how-long-does-seo-take-uk.html' },
    { tag: 'Guide', url: '/blog/ecommerce-seo-agency-uk/' },
    { tag: 'Service', url: '/uk/seo-services/', title: 'SEO, AEO and GEO for UK businesses' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'Google Search Central: Optimizing your website for generative AI features on Google Search', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Google Search Central: Attribution and factuality in Search generative AI features', url: 'https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality' },
    { label: 'Google Search Central: Organization structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/organization' },
    { label: 'GOV.UK: Running a limited company, signs, stationery and promotional material', url: 'https://www.gov.uk/running-a-limited-company/signs-stationery-and-promotional-material' },
    { label: 'Companies House: Find and update company information (the public register)', url: 'https://find-and-update.company-information.service.gov.uk/' },
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177?hl=en-GB' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The picture at the top is AI-made. The scenes and the music of the film are AI-made too, and the words on the film are ours. Demo Violet Door Books is invented, and so are the names, streets and numbers on its screens. This is general information, not legal advice for your case. Checked on 23 December 2026.',
};
