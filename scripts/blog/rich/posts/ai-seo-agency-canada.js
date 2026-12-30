'use strict';
// Target: "ai seo agency" in Canada (390 a month, difficulty 32), with "llm seo" (260 / 27) and "ai llm seo agency" (140 / 12),
// numbers from the owner's keyword research of 8 Dec 2026. Canada set of 28 Dec 2026.
// Angle: what an AI SEO agency in Canada should and should not charge for, built on Google's own guide to generative AI
// features (it lists five things a site can ignore), plus the part that is Canadian: answers in English and in French.
// Not repeated here: the robots file builder (UK guide), how to choose (USA guide), the proof check (Australia guide).
// Sources read on 28 Dec 2026. No competitor names. No film yet: the film allowance refills in January 2027.
const IMG = '/assets/images/blog/ai-seo-agency-canada/';

// Pictures redone 30 Dec 2026 on the owner's word (rule 8): candid and ordinary, nobody looks at the camera, a business that can afford real search work: a boutique hotel in Old Quebec with a front desk and staff. Reference photos of Quebec City hotel front desks looked at first.
const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}aic-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const ITEMS = [
  { k: 'llms', t: 'An llms.txt file', v: 'skip', w: 'Google Search does not use it. Keeping one for other services does no harm, but it is not a ranking job.' },
  { k: 'chunk', t: 'Content "chunking" for AI', v: 'skip', w: 'Google says there is no requirement to break content into tiny pieces.' },
  { k: 'rewrite', t: 'Rewriting every page "for AI"', v: 'skip', w: 'Google says you do not need to write in a special way for generative AI search.' },
  { k: 'mentions', t: 'Buying brand mentions on other sites', v: 'skip', w: 'Google calls these inauthentic mentions and says they are not as helpful as they seem.' },
  { k: 'schema', t: 'Special "AI schema" markup', v: 'skip', w: 'No special markup is needed. Ordinary structured data is still worth keeping.' },
  { k: 'index', t: 'Fixing crawling and indexing', v: 'pay', w: 'A page must be indexed and able to show a snippet before it can appear in an AI answer.' },
  { k: 'answers', t: 'Pages that answer real customer questions', v: 'pay', w: 'Google asks for valuable content that is not a commodity. This is the main work.' },
  { k: 'profile', t: 'Business Profile and product details', v: 'pay', w: 'Google says these help a business show in AI responses and in normal results.' },
  { k: 'french', t: 'French versions of key pages', v: 'pay', w: 'Worth it when you sell to French speakers. Google reads the language from the visible words.' },
  { k: 'report', t: 'A monthly Search Console report', v: 'pay', w: 'Google points to Search Console to see how people find you through AI features.' },
  { k: 'promise', t: 'A guaranteed place in AI answers', v: 'stop', w: 'Google states that indexing and serving are not guaranteed. Nobody can promise this.' },
];

const TOOL = `
<style>
.aqc{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.aqc-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .aqc-q b{ display:block; margin-bottom:10px; }
.aqc-o{ display:grid; grid-template-columns:repeat(2,1fr); gap:8px; } @media(max-width:640px){ .aqc-o{ grid-template-columns:1fr; } }
.aqc-o button{ min-height:48px; padding:9px 13px; text-align:left; font:inherit; font-weight:600; line-height:1.3; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.aqc-o button[aria-pressed=true]{ background:#12355B; border-color:#12355B; color:#fff; } .aqc-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.aqc-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .aqc-r b.t{ display:block; font-size:1.3rem; line-height:1.25; color:#fff; }
.aqc-r p{ margin:10px 0 0; } .aqc-r ul{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:8px; }
.aqc-r li{ margin:0; padding:11px 14px; border-radius:10px; background:#17466b; color:#fff; } .aqc-r li span{ display:block; font-size:.78rem; letter-spacing:.08em; text-transform:uppercase; margin-bottom:2px; }
.aqc-r li.pay span{ color:#8FE3B0; } .aqc-r li.skip span{ color:#F6C945; } .aqc-r li.stop span{ color:#FFB4A2; }
</style>
<div class="aqc" id="aqc">
  <div class="aqc-q"><b id="aqc-a">Tap every line you can see on the quote.</b><div class="aqc-o" role="group" aria-labelledby="aqc-a">${ITEMS.map((x) => `<button type="button" data-k="${x.k}" aria-pressed="false">${x.t}</button>`).join('')}</div></div>
  <div class="aqc-r" id="aqc-r" aria-live="polite"><b class="t">Your sorted quote appears here.</b><p>Tap the lines on the quote. Each one is sorted by what Google itself has written.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('aqc'), out = document.getElementById('aqc-r'), I = ${JSON.stringify(ITEMS)}, on = {};
  var L = { pay: 'Worth paying for', skip: 'Google says you can ignore this', stop: 'Walk away' };
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]'); if (!b) return; var k = b.dataset.k; on[k] = !on[k]; b.setAttribute('aria-pressed', !!on[k]);
    var ks = I.filter(function (x) { return on[x.k]; }), n = { pay: 0, skip: 0, stop: 0 };
    ks.forEach(function (x) { n[x.v]++; });
    if (!ks.length) { out.innerHTML = '<b class="t">Your sorted quote appears here.</b><p>Tap the lines on the quote.</p>'; return; }
    var h = '<b class="t">' + n.pay + ' worth paying for, ' + n.skip + ' you can ignore for Google' + (n.stop ? ', and ' + n.stop + ' warning.' : '.') + '</b><ul>';
    ['stop', 'pay', 'skip'].forEach(function (v) { ks.forEach(function (x) { if (x.v === v) h += '<li class="' + v + '"><span>' + L[v] + '</span><strong>' + x.t + '.</strong> ' + x.w + '</li>'; }); });
    out.innerHTML = h + '</ul>';
  });
})();
</script>`;

module.exports = {
  url: '/blog/ai-seo-agency-canada/',
  title: 'AI SEO Agency in Canada: What Google Says to Ignore',
  description: 'Hiring an AI SEO agency in Canada? Five things Google says to ignore, and why French matters. First 2 weeks of real SEO work cost nothing.',
  h1: 'AI SEO agency in Canada: what to pay for, and what Google says you can ignore',
  lede: 'AI answers are new, and new things attract invoices. Quotes from AI SEO agencies now carry lines such as "LLM file", "content chunking" and "AI schema". Google has published its own guide to showing up in its AI features, and it names five popular jobs that a site can ignore. This page sorts an AI SEO quote by that guide, and adds the part that is Canadian: answers in two languages.',
  datePublished: '2026-12-28',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'AI SEO agency in Canada: the manager of a boutique hotel in Old Quebec and her front desk clerk read a printed sheet together at the wooden front desk.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Do I need an llms.txt file?', 'What is an AI SEO agency?', 'Does my site need French pages for AI answers?', 'Can anyone guarantee a place in AI answers?'],
  llms: 'What an AI SEO agency in Canada should and should not charge for, based on Google\'s guide to generative AI features on Google Search. Google lists five things a site can ignore for Google Search: llms.txt and other special files, chunking content, rewriting content just for AI, seeking inauthentic mentions, and overfocusing on structured data. The page covers what is worth paying for instead (indexable pages, valuable content, Business Profile and product details, measuring in Search Console), a quote sorter, and the Canadian part: Statistics Canada reports French as the first official language spoken for 21.4% of the population, and Google reads page language from visible content, so French answers need French pages.',

  hubPic: { src: IMG + 'aic-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'aic-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of the manager of a boutique hotel in Old Quebec in a dark blazer, standing behind the wooden front desk with a young clerk, both reading a printed sheet, an old stone wall and a snowy street behind them.',
    caption: 'An AI-made picture. In Quebec the guest may ask her question in French. A French page gives the answer something of yours to quote.' },

  answerHtml: `
<p><span class="tag">Short answer</span>An AI SEO agency helps your business get named and linked in AI answers, such as Google's AI Overviews and AI Mode, and in assistants like ChatGPT. Google says the work is still SEO: its AI features draw on the same index and ranking systems. So pay for pages that can be indexed, content that truly helps, complete business details and honest measurement. Google says you can ignore special AI files, chunking and bought mentions. In Canada, add French pages if you sell to French speakers.</p>`,

  sections: [
    {
      id: 'what-it-is', toc: 'What it is', h2: 'What is an AI SEO agency?',
      html: `
<p>It is a search agency that works on how AI systems answer questions about your trade, not only on where your page sits in a list of links. You will see the same job under other names: answer engine optimization (AEO), generative engine optimization (GEO) and LLM SEO. They describe one aim. When somebody asks an assistant "who repairs heat pumps in Halifax?", your business should be in the answer, with a link.</p>
<p>Is this a different craft from SEO? Google puts the question in its own guide for site owners: is SEO still relevant for generative AI search?</p>
<blockquote><p>In short, yes! The best practices for SEO continue to be relevant.</p></blockquote>
<p>The reason it gives is that its AI features are built on the same Search index, ranking and quality systems. That answer should shape what you buy. For Google, an AI SEO agency is a good SEO agency that also measures AI answers. Anything sold as a secret method on top deserves a second look.</p>`,
    },
    {
      id: 'ignore', toc: 'Five things to ignore', h2: 'What does Google say you do not need?',
      html: `
<p>Google's guide has a section it calls mythbusting. It lists things a site can ignore for Google Search. Each one appears on real quotes.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Line on the quote</th><th scope="col">What Google says</th><th scope="col" class="us">What to do</th></tr></thead>
<tbody>
<tr><th scope="row">llms.txt and other "AI files"</th><td>Google Search does not use them. Having one will not hurt your visibility in Google, and will not lift it.</td><td class="us">Fine to keep for other services. Do not pay for it as a Google job.</td></tr>
<tr><th scope="row">"Chunking" your content</th><td>There is no requirement to break content into tiny pieces, and no ideal page length.</td><td class="us">Write the page for the reader. Long or short, as the subject needs.</td></tr>
<tr><th scope="row">Rewriting pages just for AI</th><td>You do not need to write in a specific way. The systems understand synonyms and meaning.</td><td class="us">Improve pages that are weak. Leave good ones alone.</td></tr>
<tr><th scope="row">Seeking "mentions"</th><td>Chasing mentions that are not genuine helps less than people think. Its spam systems cover AI features too.</td><td class="us">Earn mentions by being worth mentioning. Never buy them.</td></tr>
<tr><th scope="row">Special structured data</th><td>Structured data is not required for generative AI search, and no special markup exists for it.</td><td class="us">Keep normal structured data. It still supports rich results.</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>One honest note. This list is about Google Search. Other assistants make their own choices, and a file that Google ignores may be read elsewhere. We keep an llms.txt file on our own site for that reason. We do not sell it as a way to rank.</p>
${fig(2, 'AI-made picture of the hotel manager at the desk in her small office, crossing lines off a printed quote with a pen, her laptop closed beside her.', 'Five lines crossed off a quote, after one reading of the list Google published.')}`,
    },
    {
      id: 'sort-a-quote', toc: 'Sort your quote', h2: 'Which lines on your quote are worth the money?',
      html: `
<p>Take the quote you were sent and tap each line you can find on it. The sorter puts every line in one of three groups, using only what Google has written.</p>
${TOOL}
<p>A quote that is mostly in the first group is a real plan. A quote that is mostly in the second is selling you the fashion of the year. Your taps stay in your browser.</p>`,
    },
    {
      id: 'worth-paying', toc: 'What is worth paying for', h2: 'What should an AI SEO agency in Canada do each month?',
      html: `
<p>Four jobs come straight from the same guide.</p>
<ol class="rwx-steps">
<li><strong>Make sure pages can be used.</strong> Google says a page must be indexed and eligible to be shown with a snippet before it can appear in its generative AI features. A page that Google has not indexed cannot be quoted, however well it is written.</li>
<li><strong>Publish content that is not a commodity.</strong> Google asks for valuable content made for your audience. For a business, that means your own numbers, your own photographs, your own answers to the questions customers really ask.</li>
<li><strong>Keep business and product details complete.</strong> Google says Business Profiles and Merchant Center feeds help products and services to be visible in AI responses and in other results. For a local firm in Canada this is often the fastest win.</li>
<li><strong>Measure, then decide.</strong> Google points owners to Search Console to see how people find their content through AI Overviews and AI Mode, and suggests studying the pages with a high click-through rate.</li>
</ol>
<p>Notice what is missing: a promise. The guide says that meeting every requirement does not mean Google will crawl, index or serve a page. An agency that guarantees a place in AI answers is promising something Google itself will not.</p>
${fig(3, 'AI-made picture of a traveller in a winter coat with a small suitcase, standing on a snowy street of old stone houses and speaking a question into her phone.', 'A traveller asks her phone where to stay. The answer is built from pages it can read and quote.')}`,
    },
    {
      id: 'two-languages', toc: 'English and French', h2: 'Why does LLM SEO in Canada need two languages?',
      html: `
<p>Because many Canadians ask their questions in French. In the 2021 census, Statistics Canada reported French as the first official language spoken for 21.4% of the population, and English for 75.5%. About one customer in five may type, or speak, the question in French.</p>
<p>An assistant usually answers in the language of the question, and a French question is a French search. Google's guidance for multilingual sites says it works out the language of a page from the words a visitor can see, not from labels in the code or from the address. So a business with only English pages gives a French answer nothing of its own to quote in French.</p>
<p>Three practical rules come from the same guidance:</p>
<ul>
<li><strong>Give each language its own address.</strong> Google recommends different URLs for each language version, not one page that changes with a cookie or a browser setting.</li>
<li><strong>Connect the versions.</strong> Use hreflang annotations so the English and French pages point to each other.</li>
<li><strong>One language per page.</strong> Google advises a single language for content and navigation, and against side-by-side translations.</li>
</ul>
<p>If you sell in Quebec, French is also a legal matter, not only a search one. Our guide to choosing an <a href="/blog/seo-company-canada/">SEO company in Canada</a> covers that rule and four others.</p>
${fig(4, 'AI-made picture of the front desk clerk talking with a couple in winter coats who have just arrived at the hotel, a room key on the wooden desk between them.', 'The same question arrives in French and in English. Each language needs a page of its own.')}`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'An AI SEO agency for Canada: how TechAuditPros works',
      html: `
<p>TechAuditPros is based in Kochi, Kerala, India. We have no office in Canada. We work with Canadian businesses online, by video call, WhatsApp and email.</p>
<p>We treat SEO, AEO and GEO as one job, as our <a href="/seo-aeo-geo/">service page</a> explains, and we start where Google's guide starts: can your pages be indexed, and do they answer real questions? Your accounts stay in your name, and we are added as users, so every number we report is one you can open yourself.</p>
<p>For the wider picture, see our <a href="/ca/seo-services/">SEO services for Canadian businesses</a>. If you want to know which AI crawlers may read a site, and how to allow or refuse each one, our <a href="/blog/ai-seo-agency-uk/">guide to the robots, by name</a> has a file builder. And you can begin with <a href="/seo-free-trial/">two weeks of real work</a> before you decide.</p>
${fig(5, 'AI-made picture of the hotel manager standing by the lobby window in the evening, reading a message on her phone, the front desk softly lit behind her.', 'A short message from our team in Kochi, read between two check-ins. We work by video call, WhatsApp and email.')}
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us the quote you were given, or just your web address.', text: 'Tell us your province and what you sell. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What does an AI SEO agency do?', a: 'It works on getting a business named and linked in AI answers, such as Google\'s AI Overviews and AI Mode and assistants like ChatGPT. Google says the best practices for SEO continue to be relevant, because its generative AI features are rooted in its core Search ranking and quality systems.' },
    { q: 'Is LLM SEO different from SEO?', a: 'For Google, mostly not. Google\'s guide says its AI features rely on its Search index and ranking systems. The extra work is measuring AI answers and making sure pages can be indexed and shown with a snippet.' },
    { q: 'Do I need an llms.txt file to appear in Google\'s AI answers?', a: 'No. Google states that Google Search does not use llms.txt or other special AI files, and that having one will neither harm nor help visibility in Google Search. It is fine to keep one for other services.' },
    { q: 'Can an agency guarantee my business appears in AI Overviews?', a: 'No. Google\'s guide says that even a page that meets every requirement is not guaranteed to be crawled, indexed or served.' },
    { q: 'Does my Canadian website need French pages for AI answers?', a: 'If you sell to French speakers, yes. Statistics Canada reports French as the first official language spoken for 21.4% of the population. Google reads a page\'s language from its visible content and recommends a separate URL for each language version.' },
    { q: 'Should I pay for brand mentions to get into AI answers?', a: 'No. Google says that seeking inauthentic mentions across the web is not as helpful as it might seem, and that its spam systems apply to generative AI features too. Earn mentions through work worth mentioning.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/local-seo-canada/' },
    { tag: 'Guide', url: '/blog/seo-company-canada/' },
    { tag: 'Canada', url: '/ca/seo-services/', title: 'SEO services for Canadian businesses' },
    { tag: 'Guide', url: '/blog/llm-seo-canada/' },
    { tag: 'Guide', url: '/blog/erp-software-canada/' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'Google Search Central: Optimizing your website for generative AI features on Google Search', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Google Search Central: Managing multi-regional and multilingual sites', url: 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites' },
    { label: 'Statistics Canada, The Daily, 17 August 2022: languages in the 2021 Census', url: 'https://www150.statcan.gc.ca/n1/daily-quotidien/220817/dq220817a-eng.htm' },
    { label: 'Gouvernement du Québec: Obligations des commerces et des entreprises en matière de langue française (in French)', url: 'https://www.quebec.ca/culture/langue-francaise/exercer-droits-langue-francaise/obligations' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made, and the hotel in Old Quebec is an example, not a client. Google updates its guidance, so read the linked pages for the current wording. Checked on 28 December 2026.',
};
