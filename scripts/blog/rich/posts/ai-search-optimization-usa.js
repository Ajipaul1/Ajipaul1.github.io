'use strict';
// Target: "ai search optimization" (United States, 4.4K a month, difficulty 23, from the owner's keyword research);
// also "optimize for ai search" and "ai search engine optimization". Page 1 of the approved US SEO / AEO / GEO set.
// Angle: the plain owner's guide. What it is, how AI answers choose the businesses they name, what Google itself
// asks for, a 30-day plan, how to measure it with the Search Console generative AI report, the switches an owner
// controls, and what nobody can promise.
// Ranking pages read first (11 Dec 2026): long guides from search-tool makers and marketing-software blogs (strong on
// definitions, answer-first writing and "track your AI visibility"; each one leads to its own paid tool; few quote an
// official page; none shows a worked sample for a small business), two large agency directories (hundreds of listings
// with budgets and ratings, no advice) and big agency service pages (case studies, awards, prices; little on how AI
// answers pick sources or on the owner's own controls). They do well at depth, fresh 2026 data and proof.
// What this page adds: official wording quoted (Google's generative AI guide, its controls page, the Search Console
// report announcement and help page, the crawler pages of the AI companies, the FTC reviews rule); a classic-search
// against AI-answer table; three sample screens for a made-up Columbus coffee shop; a film; a week-by-week plan; the
// Search Console toggle and what opting out costs; a plain "what nobody can promise" section.
// No prices of ours, no US office claim, no tool-vendor, agency or directory names. AI assistants and their crawlers
// are named because the official facts are about them. Different from /blog/aeo-and-geo-explained.html (definitions),
// /blog/generative-engine-optimization-geo/ (GEO method) and the other pages in this set (technical crawler guide;
// agency buyer's guide).
const IMG = '/assets/images/blog/ai-search-optimization-usa/';

module.exports = {
  url: '/blog/ai-search-optimization-usa/',
  title: 'AI Search Optimization: A US Owner\'s Guide | TechAuditPros',
  description: 'AI search optimization for US businesses: how AI answers pick sources, what Google asks for, a 30-day plan, how to measure it and what nobody can promise.',
  h1: 'AI search optimization: how a US business becomes the answer AI gives',
  lede: 'Your customers have started asking full questions and reading one written answer. This guide explains, in plain words and with official sources, how that answer gets written, what puts your business inside it, and how to check your progress each month. We are a search team in Kochi, India, working with US businesses online, and we will also tell you what no team can promise.',
  datePublished: '2026-12-11',
  region: 'United States',
  hreflang: 'en-us',
  locale: 'en_US',
  cat: 'seo',
  catLabel: 'SEO & AI Search',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'AI search optimization guide for US businesses, with a coffee shop owner at her door as a path of golden light leads customers from their phones to her shop.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is AI search optimization?', 'How do AI answers pick sources?', 'How do I measure AI search?', 'Can anyone guarantee AI mentions?'],
  llms: 'a plain guide to AI search optimization for United States business owners, written by a team that says first that it is in Kochi, India, with no US office: what AI search optimization is and how it relates to SEO, AEO, GEO and LLM SEO; how AI answers choose sources (query fan-out, search crawlers, passages that state a fact plainly); what Google\'s own guide to generative AI features asks for, quoted, including that no new machine readable files or AI text files are needed; a table of what changes and what stays between classic search results and AI answers; three sample screens for a made-up Columbus, Ohio coffee shop (an AI visibility check, an answer-first page and a drawn sample AI answer); a 30-day plan in five steps; how to measure with the Search Console generative AI performance report (impressions and clicks in AI Overviews and AI Mode); the owner\'s controls (snippet controls, the Search Console toggle and what opting out costs, Google-Extended, separate search and training crawlers); what nobody can promise, with Google\'s and the FTC\'s wording; and how TechAuditPros works with US businesses online across a 10.5 to 13.5 hour time difference.',

  leadPic: { src: IMG + 'aso-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a coffee shop owner standing in her doorway on a small-town American main street in the evening, as ribbons of golden light rise from the phones of people on the sidewalk and join into one glowing path that leads to her door.',
    caption: 'An AI-made picture of the idea behind this guide: people ask their phones where to go, and the answer leads them to one door. Scroll down for the sample screens we built for a shop like hers.' },

  answerHtml: `
<p><span class="tag">Short answer</span>AI search optimization is the work of making your business easy for AI answers to find, understand and name: in Google's AI Overviews and AI Mode, and in assistants such as ChatGPT, Claude, Perplexity, Gemini and Copilot. It is not a trick and it is not a new file. Google says a page <q>must be indexed and eligible to be shown in Google Search with a snippet</q>, so it begins with ordinary good search work. Then it adds plain answers to real questions, business facts that match everywhere, open doors for the right AI crawlers, and a monthly check of how often you appear.</p>`,

  sections: [
    {
      id: 'what-it-is', toc: 'What it is', h2: 'What is AI search optimization?',
      html: `
<p>For twenty years a search gave you a list of links and you chose one. Now a customer types or speaks a whole question, such as "which coffee shop near me opens before six and has oat milk", and reads one written answer with two or three links under it. AI search optimization is the work of being one of the businesses that answer names, and one of the pages it links.</p>
<p>You will hear other names for the same family of work. Answer engine optimization (AEO) is about writing answers a machine can lift. Generative engine optimization (GEO) is about being cited inside a generated answer. LLM SEO looks at the technical side: which crawlers read your site and what they can understand. Our <a href="/blog/aeo-and-geo-explained.html">explainer on AEO and GEO</a> sets out the terms, and our <a href="/blog/llm-seo-usa/">LLM SEO guide</a> covers the crawler side in detail.</p>
<p>Is it a different job from SEO? Mostly it is the same job done more carefully. Google's own guide to its generative AI features says: <q>plenty of content thrives in Google Search (including generative AI experiences) without any overt SEO at all</q>. The base has not moved: a page that can be crawled, indexed and trusted. What has changed is the unit that wins. A classic result rewards a whole page. An AI answer rewards one clear sentence.</p>`,
    },
    {
      id: 'how-answers-pick', toc: 'How answers pick sources', h2: 'How do AI answers choose which businesses to name?',
      html: `
<p>It helps to see the three steps behind an answer.</p>
<p><strong>First, the question is split.</strong> Google's guide calls this query fan-out: <q>A set of concurrent, related queries generated by the model to request more information</q>. The coffee question above becomes several small searches at once: coffee shops in that neighborhood, their opening hours, their milk options, what reviewers say.</p>
<p><strong>Second, pages are fetched.</strong> Google uses its own Search index. The assistants run their own search crawlers. In the words of their makers: <q>OAI-SearchBot is used to surface websites in search results in ChatGPT's search features.</q> And: <q>PerplexityBot is designed to surface and link websites in search results on Perplexity.</q> If those crawlers cannot reach your page, the assistant cannot read it.</p>
<p><strong>Third, the answer is written.</strong> The model picks the passages that settle each small question most plainly, writes one reply, and links where the facts came from.</p>
<p>The lesson for an owner is simple. A page cannot be quoted for a fact it never states. If your early opening time lives only inside a photo of your door, no machine will repeat it.</p>
<ul class="rwx-checks">
<li><strong>Be readable by machines</strong><span>Indexed by Google, open to the search crawlers, with the key facts in real text.</span></li>
<li><strong>State each fact as a sentence</strong><span>"We open at 5:30 a.m. on weekdays" beats a timetable image.</span></li>
<li><strong>Answer first</strong><span>Put the answer in the first two sentences under a question heading, then explain.</span></li>
<li><strong>Match everywhere</strong><span>The same name, address, phone number and hours on your site, your Google Business Profile and your listings.</span></li>
<li><strong>Be talked about honestly</strong><span>Real reviews and real mentions on other sites give the answer a second source for your facts.</span></li>
<li><strong>Show the date</strong><span>Dated, updated pages are safer to quote than undated ones.</span></li>
</ul>`,
    },
    {
      id: 'what-google-asks', toc: 'What Google asks for', h2: 'What does Google itself ask for?',
      html: `
<p>Google has published a guide for site owners on its generative AI features. It groups its advice under two headings, content and technical structure. From the content list: <q>Provide a unique point of view</q>, <q>Keep important information accurate and up to date</q>, <q>Organize content in a way that helps your readers</q> and <q>Add high-quality images and video</q>. From the technical list: <q>Follow crawling best practices</q>, <q>Provide a good page experience</q> and <q>Reduce duplicate content</q>.</p>
<p>The guide asks for "non-commodity" content. For a small business that means the things only you can write: your real prices and hours, how you do the job, photos of your own work, and answers to the questions your customers actually ask at the counter.</p>
<p>Two more lines from Google save owners money. The first: <q>You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search</q>. So be careful with anyone who sells one special file as the key to AI answers. The second is a warning about filling a site with machine-written pages: <q>using generative AI tools or other similar tools to generate many pages without adding value for users may violate Google's spam policy on scaled content abuse.</q> AI tools can help you draft. A hundred thin pages will hurt you.</p>`,
    },
    {
      id: 'what-changes', toc: 'What changes, what stays', h2: 'Classic search and AI answers: what changes and what stays?',
      html: `
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Point</th><th scope="col">Classic search results</th><th scope="col">AI answers</th><th scope="col">What to do</th></tr></thead>
<tbody>
<tr><th scope="row">What the customer sees</th><td>A list of links to choose from</td><td>One written answer with a few source links</td><td>Aim to be a named business and a linked source</td></tr>
<tr><th scope="row">What gets used</th><td>The page as a whole</td><td>A sentence or short passage</td><td>One clear answer under each question heading</td></tr>
<tr><th scope="row">How people ask</th><td>Two or three words</td><td>A full question with details</td><td>Build pages around real customer questions</td></tr>
<tr><th scope="row">Where facts come from</th><td>Your page and your listing</td><td>Your page, your listing, reviews and other sites</td><td>Keep every fact the same everywhere</td></tr>
<tr><th scope="row">How you measure</th><td>Positions and clicks</td><td>Impressions and clicks inside AI features, plus your own question checks</td><td>Read the Search Console generative AI report monthly</td></tr>
<tr><th scope="row">What stays the same</th><td colspan="2">The page must be crawlable, indexed, accurate and useful to a person</td><td>Fix the basics before anything else</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Notice the last row. Every AI method in this guide sits on top of a site that already works in ordinary search. If your pages load slowly or cannot be indexed, start there. Our <a href="/us/seo-services/">SEO services page for US businesses</a> lists that base work.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: AI search optimization for a Columbus coffee shop',
      html: `
<p>Here is the method on three screens. Demo Lane Coffee is a coffee shop in Columbus, Ohio, that does not exist. We invented it, drew its pictures and marked every screen SAMPLE. Its address is a placeholder and its phone number is a 555 number.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}aso-desk.webp" alt="Sample AI visibility check for a made-up Columbus coffee shop on a desktop: twelve customer questions in rows, four AI answer surfaces in columns, a mark showing where the shop was named or linked, a score of 17 out of 48 and a short list of the next three fixes." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}aso-tab.webp" alt="Sample answer-first page for the made-up coffee shop on a tablet: a question as the heading, a two-sentence answer with opening time and milk options, a facts box with address, hours and phone, three more questions and a last-updated date." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}aso-phone.webp" alt="Drawn sample of an AI answer on a phone, marked as a sample and not a real result: a customer asks which coffee shop opens before six with oat milk, and the written answer names the made-up shop with its opening time and a link to its page." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: twelve real customer questions checked across four AI answer surfaces, with a score to beat next month. Middle: the page that earns the mention, with the answer in the first two sentences. Right: what winning looks like, drawn by us as a sample.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}aso-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/ai-search-optimization-usa.mp4" type="video/mp4" />
  </video>
  <figcaption>This 29-second film opens on an AI-made scene: people on a main street look at their phones, and ribbons of golden light join into one path that leads to a coffee shop door, while a voice says, "People ask AI where to go now. Be the answer it gives." Then come the three sample screens. Turn the sound on to hear it.</figcaption>
</figure>
<p>What to notice: the check on the left is done by hand, by asking each question and writing down who was named. It needs no paid tool. The page in the middle states the opening time, the milk options and the address as plain sentences, so each small search from the fan-out finds its answer. The phone screen is the goal, and it is honest to say it will not appear every time.</p>`,
    },
    {
      id: 'plan', toc: 'A 30-day plan', h2: 'What does a 30-day AI search optimization plan look like?',
      html: `
<p>One month is enough to put the base in place. It is not enough to promise a result, and the last section explains why.</p>
<ol class="rwx-steps">
<li><strong>Days 1 to 5: list the questions and take a baseline</strong>Write the twelve questions your customers really ask. Ask each one in Google and in three assistants. Note who is named and which pages are linked. That table is your starting score.</li>
<li><strong>Days 6 to 10: open the doors</strong>Confirm your pages are indexed. Read your robots.txt file and make sure no search crawler is blocked by accident. Fix slow pages and anything a phone cannot read.</li>
<li><strong>Days 11 to 17: fix the facts</strong>Choose one written form of your name, address, phone number and hours. Copy it letter for letter to your site, your Google Business Profile and your main listings. Add structured data for the business.</li>
<li><strong>Days 18 to 25: write the answers</strong>Give each question its own heading. Answer in the first two sentences, then add the detail, a table where numbers are compared, and the date you last checked it.</li>
<li><strong>Days 26 to 30: earn mentions and set the monthly check</strong>Ask real customers for honest reviews. Get listed where your trade is listed. Open the Search Console generative AI report, note the numbers, and book the same twelve-question check for next month.</li>
</ol>`,
    },
    {
      id: 'measure', toc: 'How to measure', h2: 'How do you measure AI search?',
      html: `
<p>Until June 2026 this was guesswork. Then Google announced: <q>we're excited to announce the launch of new Search Generative AI performance reports in Search Console</q>. A note on the same post adds: <q>As of August 31, 2026, we've rolled out these insights to all websites worldwide.</q> If your site is verified in Search Console, you have the report.</p>
<p>Google's help page says the report <q>includes clicks and impressions for the following generative AI capabilities on Google Search</q>, and lists AI Overviews and AI Mode. Its definitions are short. <q>Impressions are how many times links to your site were shown to a user in a generative AI feature on Google Search.</q> A click is <q>The number of times a user clicked to your site from a generative AI feature in Google Search.</q> Google's documentation log for December 1, 2026 notes two additions: clicks and click-through rate in the report, and <q>AI query groups and impression share in the Insights report</q>.</p>
<p>Know the limits too. The help page says: <q>It also doesn't include data from the Gemini app or other non-Search Google products.</q> For the assistants, use two simple measures of your own.</p>
<ul class="rwx-checks">
<li><strong>Impressions in AI features</strong><span>From the Search Console report: how often your links were shown inside an AI answer.</span></li>
<li><strong>Clicks from AI features</strong><span>From the same report: how many of those views became a visit.</span></li>
<li><strong>Your twelve-question score</strong><span>The hand check from the plan above, repeated on the same day each month.</span></li>
<li><strong>Visits from assistants</strong><span>In your own analytics, count visits that arrive from an assistant's web address. Google's guide suggests the same idea for its own traffic: <q>identify traffic from Google Search in your own web analytics system or server logs</q>.</span></li>
</ul>`,
    },
    {
      id: 'controls', toc: 'Your controls', h2: 'What can you switch on or off?',
      html: `
<p>You have more control than most owners know, and each switch has a cost.</p>
<h3>Snippet controls</h3>
<p>Google's controls page says: <q>nosnippet and max-snippet also give you the option to prevent your content from being used as a direct input for AI Overviews and AI Mode.</q> These are the same page settings that limit the preview text in ordinary results.</p>
<h3>The Search Console toggle</h3>
<p>In June 2026 Google added a switch in Search Console that lets a site owner leave its generative AI Search features. Google is clear about the price: <q>Sites that opt out will not receive traffic or impressions from our generative AI features.</q> It also says: <q>This control will not be used as a ranking signal for search results outside of these generative AI Search features.</q></p>
<h3>Google-Extended</h3>
<p>This robots.txt token is about training and grounding in other Google AI products, not about Search. In Google's words: <q>Google-Extended doesn't impact a site's inclusion in Google Search nor is it used as a ranking signal in Google Search.</q></p>
<h3>The assistants' crawlers</h3>
<p>The AI companies run separate crawlers for search and for training, and each obeys its own robots.txt line. OpenAI's page gives the common choice: <q>a webmaster can allow OAI-SearchBot in order to appear in search results while disallowing GPTBot</q>. Our <a href="/blog/llm-seo-usa/">LLM SEO guide</a> lists each crawler and a sample robots.txt.</p>
<p>For most local and small businesses our advice is plain: stay in. Being named is the point. Block a training crawler only if you have a reason, and check twice that you have not blocked a search crawler by mistake.</p>
<p class="rwx-hint">These settings change. Read the official page linked under Sources before you change one, and treat this section as a summary, not legal advice.</p>`,
    },
    {
      id: 'promises', toc: 'What nobody can promise', h2: 'What can nobody promise you?',
      html: `
<p><strong>A fixed place in an AI answer.</strong> The same question can give a different answer tomorrow, in another city, or after a model update. Google's advice on hiring search help applies here word for word: <q>No one can guarantee a #1 ranking on Google.</q></p>
<p><strong>A paid shortcut in local results.</strong> Google's Business Profile help says: <q>There's no way to request or pay for a better local ranking on Google.</q></p>
<p><strong>Safe fake reviews.</strong> AI answers lean on what reviewers say, so the temptation is real. In the United States the Federal Trade Commission's rule on reviews <q>went into effect on October 21, 2024</q>. Under it a business <q>could be liable if it wrote or created fake or false reviews</q>, and the FTC adds: <q>The rule authorizes courts to impose civil penalties for knowing violations</q>. Ask real customers, and never write a review yourself.</p>
<p><strong>Results from volume alone.</strong> Hundreds of machine-written pages are the scaled content abuse Google warns about above.</p>
<p>What an honest provider can promise is the work: which pages will be fixed, by what date, and a report you can read. Our <a href="/blog/ai-seo-agency-usa/">guide to choosing an AI SEO agency</a> gives the questions to ask before you sign.</p>
<p class="rwx-hint">We are a search team, not lawyers. The FTC wording above is quoted from its own page; for your own case, read the rule or ask a US attorney. This is not legal advice.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with US businesses',
      html: `
<p>We will be plain about where we are. TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no US office and we work with US businesses online. In winter Kochi is 10.5 hours ahead of New York and 13.5 hours ahead of Los Angeles, and one hour less during daylight saving time, so calls sit at the start or the end of your day and written updates wait for you each morning.</p>
<p>The work follows the plan in this guide. We take the twelve-question baseline with you, open the doors, fix the facts, and write the answer pages from details only you know: your hours, your prices, your way of doing the job. Each month you get the Search Console numbers and the question score on one page. We cannot visit your premises, and we will not promise a place in any AI answer. We can promise the work, the dates and the report.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'People ask AI where to go. Let\'s make your business the answer.', text: 'Tell us what you sell and the questions your customers ask. You will hear back by email or WhatsApp with a sensible first step.' },

  faq: [
    { q: 'What is AI search optimization in simple words?', a: 'It is the work of making your business easy for AI answers to find, understand and name. That covers Google\'s AI Overviews and AI Mode and assistants such as ChatGPT, Claude, Perplexity, Gemini and Copilot. In practice it means pages that can be crawled and indexed, plain answers to real customer questions, and business facts that match everywhere.' },
    { q: 'Is AI search optimization different from SEO?', a: 'It is mostly the same work with a sharper focus. Google says a page must be indexed and eligible to be shown in Google Search with a snippet before it can appear in its generative AI features. What changes is the unit that wins: an AI answer uses a sentence or short passage, so each fact must be stated plainly and near the top.' },
    { q: 'Do I need an llms.txt file or special AI markup?', a: 'Not for Google. Its guide says you do not need to create new machine readable files, AI text files, markup or Markdown to appear in Google Search. The llms.txt file is a public proposal for giving language models a short guide to a site. It does no harm, but it is not a requirement and it is not a shortcut.' },
    { q: 'How long does AI search optimization take?', a: 'Plan in months, not days. The base work in this guide fits into about 30 days. After that, crawlers need time to read the changes and the reports need time to fill. OpenAI says a robots.txt change can take about 24 hours to apply to its search results; content changes take longer. No honest team can give you a fixed date for a mention.' },
    { q: 'Can I see AI search traffic in Google Search Console?', a: 'Yes. Google launched generative AI performance reports in Search Console in June 2026 and says they reached all websites by August 31, 2026. The report covers AI Overviews and AI Mode, with impressions and clicks. It does not include the Gemini app or other non-Search Google products.' },
    { q: 'Should I block AI crawlers on my business website?', a: 'Most small businesses should not block the search crawlers, because being read is how you get named. The AI companies use separate crawlers for search and for training, so you can allow one and disallow the other in robots.txt. Blocking Google-Extended does not affect your place in Google Search.' },
    { q: 'Can an agency guarantee my business will appear in ChatGPT or AI Overviews?', a: 'No. Answers change with the wording, the place, the time and the model. Google\'s own advice on hiring search help says no one can guarantee a #1 ranking on Google, and the same is true of AI answers. A provider can promise the work, the dates and a clear monthly report.' },
    { q: 'Is Demo Lane Coffee a real business?', a: 'No. We invented Demo Lane Coffee for this guide and built its three screens ourselves. Each screen carries a SAMPLE label, the address is a placeholder and the phone number is a 555 number. The AI answer on the phone screen is our drawing, not a real result.' },
  ],

  video: {
    name: 'Be the answer AI gives: AI search optimization for a US coffee shop',
    description: 'In 29 seconds: an AI-made scene of a small-town main street where ribbons of golden light rise from people\'s phones and join into one path leading to a coffee shop door, with the spoken line "People ask AI where to go now. Be the answer it gives." Then three sample screens for a made-up Columbus coffee shop: an AI visibility check across twelve customer questions, an answer-first page and a drawn sample AI answer.',
    src: '/assets/videos/blog/ai-search-optimization-usa.mp4',
    poster: IMG + 'aso-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-11T10:00:00+05:30',
  },

  related: [
    { tag: 'United States', url: '/us/', title: 'TechAuditPros for US businesses' },
    { tag: 'Service', url: '/us/seo-services/', title: 'SEO, AEO and GEO services for US businesses' },
    { tag: 'Guide', url: '/blog/llm-seo-usa/', title: 'LLM SEO: how AI crawlers read your website' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-usa/', title: 'AI SEO agency: how to choose one in the US' },
    { tag: 'Guide', url: '/blog/answer-engine-optimization-usa/', title: 'Answer engine optimization: how to write the answer first' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
  ],

  sources: [
    { label: 'Google Search Central: Google\'s guide to optimizing for generative AI features on Google Search', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Google Search Central: controls for how content is used in generative AI features (snippet controls, noindex, Google-Extended)', url: 'https://developers.google.com/search/docs/fundamentals/gen-ai-controls' },
    { label: 'Google Search Central Blog (June 3, 2026): Introducing Search Generative AI performance reports in Search Console', url: 'https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports' },
    { label: 'Search Console Help: Generative AI performance report (Search)', url: 'https://support.google.com/webmasters/answer/16984139?hl=en' },
    { label: 'Google Search Central: latest documentation updates (December 1, 2026, generative AI reporting)', url: 'https://developers.google.com/search/updates' },
    { label: 'Google: New opportunities, control and insights for website owners (the Search Console toggle)', url: 'https://blog.google/products-and-platforms/products/search/new-controls-website-owners/' },
    { label: 'Google: How the Google-Extended product token works', url: 'https://developers.google.com/crawling/docs/google-extended' },
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'OpenAI: Overview of OpenAI crawlers', url: 'https://developers.openai.com/api/docs/bots' },
    { label: 'Perplexity: Perplexity crawlers', url: 'https://docs.perplexity.ai/guides/bots' },
    { label: 'Federal Trade Commission: The Consumer Reviews and Testimonials Rule, questions and answers', url: 'https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Demo Lane Coffee is a made-up business; its sample screens were built by us for this guide on 11 December 2026, its address is invented, its phone number is a 555 number and the AI answer shown is our own drawing. Google, OpenAI, Perplexity and FTC wording is quoted from the official pages linked above, read on 11 December 2026; this guide is not legal advice.',
};
