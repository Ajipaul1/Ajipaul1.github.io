'use strict';
// Target: "llm seo" in Canada (260 searches a month, difficulty 27) from the owner's keyword research.
// Own-site check 30 Dec 2026: on 28 Dec this phrase had been folded into /blog/ai-seo-agency-canada/ (a hiring guide). Search Console,
// 3 months, Canada, queries containing "llm": 2 showings, position 59, on /seo-aeo-geo/ and the US guide. So no page of ours holds it.
// Shape of its own, unlike the US (crawlers), UK (facts that match) and Australia (facts page) guides: it starts from OUR OWN TEST.
// On 24 Dec 2026 we asked Google's AI Mode 14 buying questions worded for Canada and saved every linked website
// (data: D:\Projects\_tools\tap-ai-questions\google-84.json, rows with "Canada" or "Toronto" in the question). Counts made 30 Dec:
// 5 to 16 websites an answer (average 8.5), 91 different websites, 36 with a .ca address, 103 different pages, 35 with a price, cost,
// plan, package or trial word in the address, 13 home pages, 4 directory or review pages, 2 social or forum pages; our site linked in
// 6 of the 8 SEO questions (always /ca/seo-pricing/, then three days old) and in 0 of the 6 website questions.
// No competitor names. No prices. Every line in quotation marks was read at Google's own pages on 30 Dec 2026 (tap-blog-kit/ca10/src).
// Five pictures, no film, rule 8 style: candid and ordinary, nobody looks at the camera. Example business: a kitchen cabinet
// manufacturer in Vaughan, Ontario (reference photos of Ontario cabinet makers looked at first on Google Images).
const IMG = '/assets/images/blog/llm-seo-canada/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}lmc-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const ASK = [
  'Who is [your business name], and what do they do?',
  'Who are the best [your service] companies in [your city]?',
  'How much does [your service] cost in [your province]?',
  'Which [your trade] companies in Canada offer [what makes you different]?',
  'Is [your business name] a good choice for [your service]?',
];
const WHO = [['a', 'Google AI Mode'], ['b', 'ChatGPT'], ['c', 'Gemini']];

const TOOL = `
<style>
.lmc-t{ margin:22px 0 10px; border:1.5px solid #d5dbe3; border-radius:16px; background:#fff; overflow:hidden; }
.lmc-q{ padding:14px 16px 12px; border-bottom:1px solid #e3e8ee; }
.lmc-q p{ margin:0 0 10px; color:#0B2036; font-weight:700; line-height:1.4; }
.lmc-q p i{ font-style:normal; color:#D9531E; }
.lmc-c{ display:flex; flex-wrap:wrap; gap:8px; }
.lmc-c label{ display:flex; align-items:center; gap:10px; min-height:48px; padding:6px 14px; border:1.5px solid #d5dbe3; border-radius:12px; color:#22364a; font-weight:600; cursor:pointer; }
.lmc-c input{ flex:0 0 auto; width:22px; height:22px; accent-color:#D9531E; cursor:pointer; }
.lmc-c input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.lmc-r{ margin:0; padding:18px; background:#0E3350; color:#dbe6ef; line-height:1.5; }
.lmc-r b{ display:block; font-size:1.2rem; line-height:1.3; color:#fff; }
.lmc-r span{ display:block; margin-top:8px; }
.lmc-us{ margin:20px 0; padding:13px 16px; border-left:4px solid #D9531E; border-radius:0 10px 10px 0; background:#FDF3EE; color:#22364a; line-height:1.55; }
</style>
<div class="lmc-t">
${ASK.map((q, i) => `<div class="lmc-q"><p><i>${i + 1}.</i> ${q}</p><div class="lmc-c">${WHO.map(([c, n]) => `<label for="lmc-${i + 1}${c}"><input type="checkbox" id="lmc-${i + 1}${c}" /> ${n} named us</label>`).join('')}</div></div>`).join('\n')}
<div class="lmc-r" id="lmc-r" aria-live="polite"></div>
</div>
<script>
(function () {
  var r = document.getElementById('lmc-r');
  var cols = ['a', 'b', 'c'], names = ['Google AI Mode', 'ChatGPT', 'Gemini'];
  function box(row, c) { return document.getElementById('lmc-' + row + c); }
  function run() {
    var total = 0, first = 0, per = [0, 0, 0], i, j;
    for (i = 1; i <= 5; i++) for (j = 0; j < 3; j++) if (box(i, cols[j]).checked) { total++; per[j]++; if (i === 1) first++; }
    if (!total) { r.innerHTML = '<b>Tick a box each time an assistant names your business.</b><span>Ask each question in a new chat. If all 15 boxes stay empty, start with question 1: the assistants do not know your business yet.</span>'; return; }
    var line = names.map(function (n, k) { return n + ': ' + per[k] + ' of 5'; }).join('. ') + '.';
    var tip;
    if (!first) tip = 'No assistant knows you by name yet. Fix the facts first: the same name, address, phone number and services on your website, your Google Business Profile and your listings.';
    else if (total <= 5) tip = 'Assistants know who you are, but rarely choose you. Give each service one page that states your terms as plain facts: what is included, where you work and what it costs.';
    else if (total <= 10) tip = 'A fair start. Each row with an empty box is a question your site does not answer plainly yet.';
    else tip = 'Strong. Keep the facts current and run the sheet again next month, because answers change.';
    r.innerHTML = '<b>Named in ' + total + ' of 15 answers.</b><span>' + line + '</span><span>' + tip + '</span>';
  }
  for (var a = 1; a <= 5; a++) for (var b = 0; b < 3; b++) box(a, cols[b]).addEventListener('change', run);
  run();
})();
</script>
`;

const US = (s) => `<p class="lmc-us"><strong>With us:</strong> ${s}</p>`;

module.exports = {
  url: '/blog/llm-seo-canada/',
  title: 'LLM SEO in Canada: Our 14-Answer Test, 2-Week Trial First',
  description: 'LLM SEO in Canada: what 14 AI answers linked to in our own test, and a test sheet for you. Try 2 weeks of real SEO work first.',
  h1: 'LLM SEO in Canada: what 14 AI answers linked to, and how to test your own business',
  lede: 'LLM SEO is the work of getting AI assistants such as Google\'s AI Mode, ChatGPT and Gemini to find your business, describe it correctly and link to it. Most guides on it repeat each other. This one starts from a test of our own: on 24 December 2026 we asked Google\'s AI Mode 14 buying questions worded for Canada, and wrote down every website it linked to. The results, the limits of the test, and a sheet for running it on your own business are below.',
  datePublished: '2026-12-30',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'LLM SEO in Canada: the owner of a kitchen cabinet manufacturing company in Ontario speaks a question into her phone at her office desk, the factory floor behind her.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is LLM SEO?', 'Is LLM SEO different from SEO?', 'Do I need a .ca domain for AI answers?', 'How do I test if AI names my business?'],
  llms: 'LLM SEO in Canada, with a test of our own. LLM SEO means making a business easy for AI assistants (large language models) to find, understand and quote. Google says optimizing for generative AI search is optimizing for the search experience, and thus still SEO, and that a page must be indexed and eligible to be shown with a snippet. Our test: on 24 December 2026 TechAuditPros asked Google\'s AI Mode 14 buying questions worded for Canada (8 about SEO agencies that let you test their work before paying, 6 about small business website prices). Each answer linked to 5 to 16 websites, 8.5 on average; 91 different websites in all, 36 of them with a .ca address; 103 different pages, 35 of them with a price, cost, plan, package or trial word in the address and 13 home pages. Our own site was linked in 6 of the 8 SEO answers, always through one page that was three days old, and in none of the 6 website answers. Lessons: state terms as plain facts, give each offer its own page, a .ca address is not a condition, and new pages are read quickly only on narrow questions. The guide has a 15-box test sheet (five questions, three assistants) and Canadian details: French, place names in sentences, the currency written out, and a complete Google Business Profile.',

  hubPic: { src: IMG + 'lmc-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'lmc-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of the owner of a kitchen cabinet manufacturing company in Ontario at her office desk, speaking a question into her phone, a laptop and cabinet door samples in front of her and the factory floor behind the window.',
    caption: 'An AI-made picture. Buyers now ask an assistant before they ask a person. The question in the office: does it name us?' },

  answerHtml: `
<p><span class="tag">Short answer</span> LLM SEO means making your business easy for AI assistants to find, understand and quote. LLM stands for large language model, the kind of software behind those assistants. Google says that "optimizing for generative AI search is optimizing for the search experience, and thus still SEO". In our own test of 14 Canadian buying questions, each AI answer linked to 8.5 websites on average, about a third of the linked pages were price or offer pages, and 36 of the 91 websites had a .ca address.</p>`,

  sections: [
    { id: 'meaning', toc: 'What it means', h2: 'What LLM SEO means, in plain words', html: `
<p>A large language model, or LLM, is the software behind an AI assistant. When a buyer asks "Who makes good kitchen cabinets near Vaughan?", the assistant does not show ten links. It writes an answer, names a few businesses and links to the pages it read. LLM SEO is the work of being one of those businesses.</p>
<p>You will also meet the names AEO (answer engine optimization) and GEO (generative engine optimization). They describe the same work. Three things have to be true before an assistant can name you:</p>
<ol class="rwx-steps">
<li><strong>It can find you.</strong> Your pages are open to search engines and are in their index.</li>
<li><strong>It can understand you.</strong> Your name, place, services and terms are written as plain facts, and they are the same everywhere.</li>
<li><strong>It has a reason to choose you.</strong> Your page answers the buyer's question better than the other pages it read.</li>
</ol>
${fig(2, 'AI-made picture of a couple in their half-renovated kitchen in a Canadian house, the old cabinets removed and snow outside the window, the man speaking a question into his phone while the woman looks at it with him.', 'Where the search starts now: a spoken question in a half-finished kitchen, and an answer that names three or four companies.')}
${US('the first call is 30 minutes, and it starts with the questions your buyers ask, not with a package.')}` },

    { id: 'google', toc: "Google's view", h2: 'What Google says about optimizing for AI answers', html: `
<p>Google has a guide for site owners on its generative AI features, AI Overviews and AI Mode. Four points from it matter most to a business in Canada. The words in quotation marks are Google's. The right-hand column is ours.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">What Google says</th><th scope="col">What it means for you</th></tr></thead>
<tbody>
<tr><th scope="row">It is "still SEO"</th><td class="us">There is no second, secret craft. The same clear pages serve the search results and the AI answers</td></tr>
<tr><th scope="row">"a page must be indexed and eligible to be shown in Google Search with a snippet"</th><td class="us">A page Google has not indexed cannot be quoted. Check your key pages in Search Console first</td></tr>
<tr><th scope="row">Business Profiles can help your services be visible in AI responses</th><td class="us">Keep your Google Business Profile complete and current. It feeds the answers about local businesses</td></tr>
<tr><th scope="row">"Indexing and serving aren't guaranteed"</th><td class="us">Nobody can promise that an assistant will name you. Be careful with anyone who does</td></tr>
</tbody></table></div>
<p>The guide also lists things you can ignore, such as special files and special markup. We set those out in our guide to <a href="/blog/ai-seo-agency-canada/">hiring an AI SEO agency in Canada</a>. It points to Search Console as well, which now has a report on how your content performs in generative AI features. And on its blog Google writes that visits arriving from results pages with AI Overviews tend to be "higher quality", with people spending more time on the site.</p>
<p>One more line from the guide is worth keeping in front of you: "Don't just recycle what others on the internet have already said". That is why the next section is a test of our own, not a summary of other guides.</p>
${US('every guide we publish carries something of our own: a test, a tool or a published term. This page has all three.')}` },

    { id: 'test', toc: 'Our 14-answer test', h2: 'Our own test: 14 Canadian buying questions put to Google\'s AI Mode', html: `
<p>On 24 December 2026 we asked Google's AI Mode 14 questions that a Canadian buyer might ask before hiring a company like ours. Twelve said "in Canada" and two said "in Toronto". Eight were about SEO agencies that let you test their work before you pay. Six were about the price of a small business website. We saved each answer and every website it linked to, and counted.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">What we counted</th><th scope="col">Result</th></tr></thead>
<tbody>
<tr><th scope="row">Questions asked</th><td>14, in English, on one day</td></tr>
<tr><th scope="row">Websites linked in one answer</th><td>5 to 16, and 8.5 on average</td></tr>
<tr><th scope="row">Different websites across the 14 answers</th><td>91</td></tr>
<tr><th scope="row">Of those, websites with a .ca address</th><td>36, which is 40%</td></tr>
<tr><th scope="row">Different pages linked</th><td>103</td></tr>
<tr><th scope="row">Pages with a price, cost, plan, package or trial word in the address</th><td>35, which is 34%</td></tr>
<tr><th scope="row">Home pages</th><td>13</td></tr>
<tr><th scope="row">Pages on the big agency directories and review sites</th><td>4</td></tr>
<tr><th scope="row">Pages on social, forum or video sites</th><td>2</td></tr>
<tr><th scope="row">Answers that linked to our own site</th><td>6 of the 8 SEO questions, and none of the 6 website questions</td></tr>
</tbody></table></div>
<p><strong>The limits, said plainly.</strong> This is one assistant, on one day, with 14 questions on two subjects. We asked from our office in India, in English. AI answers change from one run to the next. And the eight SEO questions describe an offer that few agencies make and that we do make, so being named there is less surprising than it sounds. The six website questions are the fairer test, and there we were not named once.</p>
${US('we publish the misses with the hits. A result you cannot check is not a result.')}` },

    { id: 'lessons', toc: 'Four lessons', h2: 'What the 14 answers taught us', html: `
<p>These are our readings of the count above. They are not rules from Google.</p>
<ol class="rwx-steps">
<li><strong>State your terms as plain facts.</strong> In all six answers that named us, the assistant linked to one page, our <a href="/ca/seo-pricing/">Canadian SEO price page</a>, and repeated four facts from it almost word for word: two weeks of real work first, the monthly price, that you can stop any month, and that the team is in Kochi, India. An assistant can only repeat what a page states outright.</li>
<li><strong>Give each offer a page of its own.</strong> About a third of all the linked pages, 35 of 103, were price or offer pages. Home pages were 13. When a buyer asks a buying question, the assistant looks for the page that answers it, not for the front door.</li>
<li><strong>A .ca address is not a condition.</strong> 55 of the 91 websites linked for these Canadian questions did not have one. Ours does not. What the page says counts for more than how its address ends.</li>
<li><strong>New pages are read quickly, but only on narrow questions.</strong> The page that was linked six times was three days old. That fits Google's statement that its AI features are "rooted in our core Search ranking and quality systems": once a page is indexed, it can be used. On the website price questions, where many Canadian companies publish prices, the same site was not named at all. A crowded question takes more than one clear page.</li>
</ol>
${fig(4, 'AI-made picture of the showroom of the cabinet company: an employee in a plain polo shirt shows a white cabinet door sample to the couple from the kitchen, while the owner stands a few steps behind them.', 'What a good answer leads to: the couple from the kitchen, now in the showroom, with a sample in their hands.')}
${US('your price and terms page is among the first pages we read, because it is where a buying question leads.')}` },

    { id: 'sheet', toc: 'Your test sheet', h2: 'Run the test on your own business: a 15-box sheet', html: `
<p>You can run the same kind of test in about fifteen minutes. Put the five questions below to three assistants, with your own business, service and place in the brackets. Tick a box each time your business is named in the answer. Open a new chat for each question, signed out if you can, so the assistant does not already know who you are.</p>
${TOOL}
<p>Write the date on the sheet and keep it. Run it again next month with the same five questions. The change between two sheets tells you more than either sheet alone. Search Console's report on generative AI features shows the other half: which of your pages were shown.</p>
${fig(3, 'AI-made picture of the owner at her office desk on a laptop video call split into four squares, three members of our team each at their own desk and her own face in the fourth, while she writes in a notebook.', 'A first call with our team in Kochi, by video. We work with Canadian businesses online: by video call, WhatsApp and email.')}
${US('bring your sheet to the first call. It shows in two minutes where the work should start.')}` },

    { id: 'canada', toc: 'Canadian details', h2: 'LLM SEO details that are particular to Canada', html: `
<ol class="rwx-steps">
<li><strong>Two languages.</strong> We ran our test in English only. A buyer in Quebec may well ask in French, and an answer written in French needs a French page to quote. If you sell to French speakers, run the sheet a second time in French. Our <a href="/blog/ai-seo-agency-canada/">AI SEO guide for Canada</a> has a section on English and French pages.</li>
<li><strong>Say where you work, in sentences.</strong> Buyers put the place in the question: a province, a city, sometimes a neighbourhood. Name the province and the cities you serve in plain sentences on the page, not only on a map.</li>
<li><strong>Write the currency out.</strong> A price shown with a dollar sign alone could be American. Write "Canadian dollars" or CAD once on the page, so that a person and a machine both read it correctly.</li>
<li><strong>Keep your Google Business Profile complete.</strong> Google's guide says business details from Business Profiles can help your services be visible in AI responses. For the map side of the work, see our guide to <a href="/blog/local-seo-canada/">local SEO in Canada</a>.</li>
</ol>
${US('the plan names each city and each language on its own line, so nothing is assumed.')}` },

    { id: 'our-work', toc: 'How we work', h2: 'LLM SEO for Canadian businesses: how TechAuditPros works', html: `
<p>TechAuditPros is based in Kochi, Kerala, India. We have no office in Canada, and we say so plainly. We work with Canadian businesses online, by video call, WhatsApp and email. We are a small team, and the people you meet on the first call are the people who do the work.</p>
<ol class="rwx-steps">
<li><strong>A 30-minute call.</strong> You tell us what you sell, where, and what buyers ask before they choose.</li>
<li><strong>Two weeks of real work first.</strong> Up to 3 pages and 5 backlinks, on your own site, before you decide. The terms are on our <a href="/seo-free-trial/">trial page</a>.</li>
<li><strong>Then month by month.</strong> The price is published on <a href="/ca/seo-pricing/">the Canadian price page</a>, and you can stop any month.</li>
<li><strong>Your accounts stay yours.</strong> Your accounts stay in your name, and we are added as users.</li>
</ol>
<p>The same team builds websites and business software, so a page that needs rebuilding does not wait for another supplier. The aim is a long partnership: we do the patient work, your business is named more often, and we grow with it.</p>
${fig(5, 'AI-made picture of the factory floor of the cabinet company, two workers in safety glasses assembling a cabinet at a bench, the owner walking past them on a phone call.', 'Work goes on at the benches. The owner takes a call with our team on her way across the floor.')}
{{CTA}}` },
  ],

  cta: { title: 'Send us your business name, your town and one question a buyer asks.', text: 'Three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is LLM SEO?', a: 'LLM SEO is the work of making a business easy for AI assistants to find, understand and quote. LLM stands for large language model, the software behind assistants such as Google\'s AI Mode, ChatGPT and Gemini. It is also called AEO or GEO.' },
    { q: 'Is LLM SEO different from SEO?', a: 'Not in kind. Google says that optimizing for generative AI search is optimizing for the search experience, and thus still SEO. The same clear, indexed pages serve the search results and the AI answers.' },
    { q: 'How do I know if AI assistants name my business?', a: 'Ask them. Put five buying questions to three assistants, each in a new chat, and tick a box each time your business is named. The 15-box sheet in this guide does the counting. Search Console also has a report on generative AI features.' },
    { q: 'Do I need a .ca domain to appear in AI answers in Canada?', a: 'No. In our own test of 14 Canadian buying questions, 55 of the 91 websites that Google\'s AI Mode linked to did not have a .ca address. What the page says matters more than how its address ends.' },
    { q: 'Can an agency guarantee that AI will name my business?', a: 'No. Google says that indexing and serving are not guaranteed, and AI answers change from one run to the next. An agency can promise the work, and show you a dated test sheet before and after it.' },
    { q: 'How long does LLM SEO take?', a: 'There is no fixed time. In our own test a page three days old was already linked in six answers, on a narrow question that few pages answered. On broad questions, where many sites compete, we were not named at all.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/ai-seo-agency-canada/' },
    { tag: 'Guide', url: '/blog/seo-company-canada/' },
    { tag: 'Guide', url: '/blog/local-seo-canada/' },
    { tag: 'Canada', url: '/ca/seo-pricing/', title: 'SEO pricing in Canada' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
    { tag: 'Guide', url: '/blog/aeo-and-geo-explained.html', title: 'AEO and GEO explained' },
  ],

  sources: [
    { label: 'Google Search Central: Optimizing your website for generative AI features on Google Search (still SEO; a page must be indexed; Business Profiles; Search Console report)', url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide' },
    { label: 'Google Search Central Blog: Top ways to ensure your content performs well in Google\'s AI experiences on Search (visits from AI Overviews)', url: 'https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search' },
    { label: 'Google Search Central: Do you need an SEO? (how to judge outside help)', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made, and the cabinet maker in Vaughan is an example, not a client. The test figures are our own count of 14 answers from Google\'s AI Mode, saved on 24 December 2026. Sorting pages by their address is a judgement, so a second count may differ by a page or two. The lines in quotation marks come from Google\'s own pages, read on 30 December 2026. Pages and AI answers change, so open the sources below before you rely on a line.',
};
