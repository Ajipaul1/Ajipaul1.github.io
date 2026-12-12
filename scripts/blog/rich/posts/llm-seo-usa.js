'use strict';
// Target: "llm seo" (United States, 1.9K a month, difficulty 34, from the owner's keyword research); also "llm
// optimization", "llmo" and "seo for llms". Page 2 of the approved US SEO / AEO / GEO set.
// Angle: the technical side, written for an owner and not for a developer: the AI crawlers by name and by job, how
// robots.txt controls each one, what a language model can and cannot read on a page, structured data, the truth
// about llms.txt, and a one-hour check anyone can run.
// Ranking pages read first (11 Dec 2026): guides from search-tool makers and agency blogs. They do well at defining
// the term, at "be cited, not ranked" and at long tactic lists. Most are vendor marketing: figures with no source
// (for example how many sites a model "considers" per answer), a paid tracker as the answer, and almost no quotes
// from the companies that run the crawlers. Few separate search crawlers from training crawlers, which is the one
// decision an owner actually has to make.
// What this page adds: each crawler described in its maker's own words (OpenAI, Anthropic, Perplexity, Google); a
// table of search, training and user-request agents; a line-by-line robots.txt table; the user-fetcher caveat; three
// sample screens for a made-up Austin plant shop (crawler access check, what a machine reads, a week of crawler
// visits); a film; an honest llms.txt section; a one-hour check; what LLM SEO cannot do.
// No prices of ours, no US office claim, no tool-vendor or agency names. AI companies and their crawlers are named
// because the facts are about them. Different from page 1 of the set (the plain overview and 30-day plan) and from
// page 3 (the agency buyer's guide).
const IMG = '/assets/images/blog/llm-seo-usa/';

module.exports = {
  url: '/blog/llm-seo-usa/',
  title: 'LLM SEO: How AI Crawlers Read Your Website | TechAuditPros',
  description: 'LLM SEO for US businesses: the AI crawlers by name, how robots.txt controls each one, what a model can read on your page, llms.txt and a one-hour check.',
  h1: 'LLM SEO: how AI crawlers read your website, and how to let the right ones in',
  lede: 'Before an AI assistant can recommend your business, a crawler has to read your website. Several of them now visit, each with a different job, and one old line in a small text file can turn the wrong one away. This guide names each crawler in its maker\'s own words and shows what it can read. We are a search team in Kochi, India, working with US businesses online.',
  datePublished: '2026-12-12',
  region: 'United States',
  hreflang: 'en-us',
  locale: 'en_US',
  cat: 'seo',
  catLabel: 'SEO & AI Search',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'LLM SEO guide for US businesses, with a plant shop owner smiling as a ribbon of golden light moves along his shelves of plants and out through the open door.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is LLM SEO?', 'Which AI crawlers should I allow?', 'Does blocking GPTBot hide me from ChatGPT?', 'Do I need llms.txt?'],
  llms: 'a plain technical guide to LLM SEO for United States business owners, by a team in Kochi, India with no US office: what LLM SEO means; the three kinds of AI crawler (search crawlers, training crawlers and user-request fetchers) with a table naming OAI-SearchBot, GPTBot and ChatGPT-User, Claude-SearchBot, ClaudeBot and Claude-User, PerplexityBot and Perplexity-User, and Googlebot with the Google-Extended token, each described in its maker\'s own words; how robots.txt controls each one, line by line, how long changes take, and why user-request fetchers may ignore it; what a language model can read on a page (real text, not facts inside pictures) and Google\'s advice on semantic HTML and JavaScript; what structured data does; the truth about llms.txt (a proposal, not required by Google); three sample screens for a made-up Austin, Texas plant shop (a crawler access check, a before-and-after of what a machine reads, a week of crawler visits from the server log); a one-hour check in six steps; what LLM SEO cannot do; and how TechAuditPros works with US businesses online.',

  leadPic: { src: IMG + 'llm-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a plant shop owner in a canvas apron standing among shelves of green plants, as a ribbon of golden light moves along the rows and out through the open door toward customers on the sidewalk.',
    caption: 'An AI-made picture of the idea behind this guide: a shop that is easy to read is easy to recommend. Scroll down for the sample screens we built for a shop like his.' },

  answerHtml: `
<p><span class="tag">Short answer</span>LLM SEO is the technical work of making your website easy for large language models to read and safe for them to quote. Three kinds of AI agent visit a site: search crawlers that find pages for AI answers, training crawlers that collect text for future models, and fetchers that open one page because a user asked. Each obeys its own line in your robots.txt file, so you can welcome the search crawlers and decline the training ones. After that, the work is plain: keep your key facts in real text, describe the business with structured data, and check your server log to see who actually came.</p>`,

  sections: [
    {
      id: 'what-it-is', toc: 'What it is', h2: 'What is LLM SEO?',
      html: `
<p>LLM stands for large language model, the kind of software behind ChatGPT, Claude, Gemini, Perplexity and the AI answers inside Google Search. LLM SEO, sometimes written LLMO, is the part of search work that deals with how those systems reach and read your website.</p>
<p>It is the technical sibling of the work in our <a href="/blog/ai-search-optimization-usa/">guide to AI search optimization</a>. That guide covers what to write and how to measure it. This one covers the door: which crawlers knock, what they are for, and what they can see once inside. Google now lists this work beside the classic services a search professional offers. Its page on hiring one ends its list of services with: <q>Optimizing for generative AI.</q></p>
<p>One warning before the detail. Much of what is published on this subject quotes numbers with no source. Everything below about a crawler comes from the company that runs it, and each page is linked under Sources.</p>`,
    },
    {
      id: 'three-kinds', toc: 'Three kinds of crawler', h2: 'Which AI crawlers visit your site, and what is each one for?',
      html: `
<p>There are three jobs, and mixing them up is the most common mistake we see.</p>
<ul class="rwx-checks">
<li><strong>Search crawlers</strong><span>They build the index an assistant searches when it answers a question. Being read by these is how you get named and linked.</span></li>
<li><strong>Training crawlers</strong><span>They collect text that may be used to train future models. Declining these does not remove you from AI search.</span></li>
<li><strong>User-request fetchers</strong><span>They open a single page because a person asked the assistant about it. They are not crawling on their own.</span></li>
</ul>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Company</th><th scope="col">Search crawler</th><th scope="col">Training crawler</th><th scope="col">User-request fetcher</th></tr></thead>
<tbody>
<tr><th scope="row">OpenAI</th><td>OAI-SearchBot</td><td>GPTBot</td><td>ChatGPT-User</td></tr>
<tr><th scope="row">Anthropic</th><td>Claude-SearchBot</td><td>ClaudeBot</td><td>Claude-User</td></tr>
<tr><th scope="row">Perplexity</th><td>PerplexityBot</td><td>None listed</td><td>Perplexity-User</td></tr>
<tr><th scope="row">Google</th><td>Googlebot, through the normal Search index</td><td>Controlled by the Google-Extended token</td><td>Not a separate agent here</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>In the makers' own words. OpenAI: <q>OAI-SearchBot is used to surface websites in search results in ChatGPT's search features.</q> Of its training crawler: <q>It is used to crawl content that may be used in training our generative AI foundation models.</q> Anthropic: <q>Claude-SearchBot navigates the web to improve search result quality for users.</q> Perplexity says of PerplexityBot: <q>It is not used to crawl content for AI foundation models.</q></p>
<p>Google is the odd one out. Its AI answers draw on the same index as ordinary Search, so there is no separate search crawler to allow. Its control for other AI uses is a name, not a robot: <q>Google-Extended doesn't have a separate HTTP request user agent string.</q></p>`,
    },
    {
      id: 'robots', toc: 'Controlling them', h2: 'How do you control AI crawlers with robots.txt?',
      html: `
<p>Every website can have a small text file at its top level called robots.txt. Each crawler looks for its own name in that file and follows the rule beneath it. The companies agree on the key point. OpenAI: <q>Each setting is independent of the others</q>. Perplexity: <q>Each setting works independently, and it may take up to 24 hours for our systems to reflect changes.</q> Anthropic: <q>Anthropic’s Bots respect “do not crawl” signals by honoring industry standard directives in robots.txt.</q></p>
<p>That independence is what makes the common choice possible. In OpenAI's words: <q>a webmaster can allow OAI-SearchBot in order to appear in search results while disallowing GPTBot</q>.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Lines in robots.txt</th><th scope="col">What they do</th></tr></thead>
<tbody>
<tr><th scope="row">User-agent: OAI-SearchBot<br>Allow: /</th><td>Lets ChatGPT's search features find and link your pages</td></tr>
<tr><th scope="row">User-agent: GPTBot<br>Disallow: /</th><td>Tells OpenAI not to use your pages for model training</td></tr>
<tr><th scope="row">User-agent: Claude-SearchBot<br>Allow: /</th><td>Lets Claude's search read your pages</td></tr>
<tr><th scope="row">User-agent: ClaudeBot<br>Disallow: /</th><td>Declines Anthropic's training crawler</td></tr>
<tr><th scope="row">User-agent: PerplexityBot<br>Allow: /</th><td>Lets Perplexity find and link your pages</td></tr>
<tr><th scope="row">User-agent: Google-Extended<br>Disallow: /</th><td>Limits use in other Google AI products; no effect on Google Search</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways. These lines are an example, not a recommendation for every site: decide each one for your own business.</p>
<p>Three accidents cause most of the damage. A line left over from a test site that says <strong>User-agent: *</strong> followed by <strong>Disallow: /</strong> shuts out every crawler at once. A security plugin or firewall may turn away any visitor it does not recognize. And a rule written for one folder years ago may now hide your best pages. Anthropic adds one polite option if a crawler is too busy on a small server: <q>To limit crawling activity, we support the non-standard Crawl-delay extension to robots.txt.</q></p>`,
    },
    {
      id: 'what-machines-read', toc: 'What a model can read', h2: 'What can a language model actually read on your page?',
      html: `
<p>Words. A model reads the text in your page and very little else with confidence. That one fact decides most of the work.</p>
<ul class="rwx-checks">
<li><strong>Facts inside pictures are invisible</strong><span>Opening hours on a photographed sign, a menu saved as an image, prices in a banner: write each one out as text as well.</span></li>
<li><strong>Text that needs a click may be missed</strong><span>If an answer only appears after a button is pressed or a script runs, do not count on it being read. Google's guide puts it as a heading: <q>If you're using JavaScript, be sure to follow JavaScript SEO best practices</q>.</span></li>
<li><strong>Headings are signposts</strong><span>A question as the heading and the answer right under it lets a machine lift the pair cleanly.</span></li>
<li><strong>Tables beat paragraphs for comparisons</strong><span>Sizes, prices and hours in rows and columns are easy to quote correctly.</span></li>
<li><strong>One page, one clear subject</strong><span>A page about everything gives a model nothing firm to cite.</span></li>
</ul>
<p>You do not need perfect code for any of this. Google's guide says so in a heading of its own: <q>When it comes to semantic HTML, focus on human readability and don't worry about perfect code</q>. If a person can scan the page and find the answer in five seconds, a machine usually can too.</p>`,
    },
    {
      id: 'structured-data', toc: 'Structured data', h2: 'Does structured data help a language model?',
      html: `
<p>Structured data is a short block of code in a page that states facts in a fixed format: this is a business, this is its name, its address, its phone number and its opening hours. Google describes it this way: <q>Structured data is a standardized format for providing information about a page and classifying the page content</q>. And it says what it does with it: <q>Google uses structured data that it finds on the web to understand the content of the page</q>.</p>
<p>For a local business it is worth adding, with two rules. First, it must match the page a person sees. Hours in the code that differ from the hours in the text are worse than no code at all. Second, it supports good text and never replaces it. Treat it as a label on the jar, not the contents.</p>`,
    },
    {
      id: 'same-and-new', toc: 'Same and new', h2: 'Is LLM SEO different from technical SEO?',
      html: `
<p>Less than the new name suggests. Most of it is the technical search work a careful site already does, with a few additions. This table sets the two side by side.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Part of the work</th><th scope="col">Classic technical SEO</th><th scope="col">What LLM SEO adds</th></tr></thead>
<tbody>
<tr><th scope="row">Access</th><td>Googlebot can crawl every page that matters</td><td>The AI search crawlers can too, each under its own name in robots.txt</td></tr>
<tr><th scope="row">Reading</th><td>Text is in the page, not locked inside pictures or scripts</td><td>Key facts are also written as full sentences a model can quote</td></tr>
<tr><th scope="row">Structure</th><td>Clear headings, one subject per page</td><td>The question as the heading, the answer directly under it</td></tr>
<tr><th scope="row">Labels</th><td>Structured data that matches the page</td><td>The same data. Google asks for nothing extra</td></tr>
<tr><th scope="row">Choices</th><td>Index a page or keep it out</td><td>Also: allow or decline the training crawlers</td></tr>
<tr><th scope="row">Proof</th><td>Search Console and the server log</td><td>The same log, searched for the AI crawler names, and the AI reports in Search Console</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Two things follow. First, a site with weak basics cannot skip to the right-hand column. If Google cannot index a page, the AI features built on that index will not show it either. Second, the proof is already in tools you own. Google's guide says: <q>you can use Search Console to see how people are finding your content through AI experiences like AI Overviews and AI Mode.</q> Nobody needs to buy a tracker to begin.</p>
<p>So when someone offers LLM SEO as a separate product, ask which row of this table the work belongs to. A clear answer names a row. A vague answer usually means the old work with a new label.</p>`,
    },
    {
      id: 'llms-txt', toc: 'The llms.txt question', h2: 'Do you need an llms.txt file?',
      html: `
<p>You will be offered one. The idea comes from a public proposal, which says: <q>We propose adding a /llms.txt markdown file to websites to provide LLM-friendly content.</q> The file is a short guide, in plain text, to the most useful pages on a site.</p>
<p>It is a proposal, not a standard that the AI companies have promised to follow, and Google is direct about its own products: <q>You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search</q>.</p>
<p>Our honest position: the file is cheap to make and does no harm, and we keep one on our own site. But nobody should pay much for it, and nobody should tell you it is why an assistant will name you. The work that counts is in the sections above.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: an LLM SEO check for an Austin plant shop',
      html: `
<p>Here is the check on three screens. Demo Fern Plant Shop is a plant shop in Austin, Texas, that does not exist. We invented it, drew its pictures and marked every screen SAMPLE. Its address is a placeholder and its phone number is a 555 number.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}llm-desk.webp" alt="Sample crawler access check for a made-up Austin plant shop on a desktop: the shop's robots.txt file on the left with one old line highlighted as a problem, and a table of eight AI agents on the right marked allowed, declined or not mentioned." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}llm-tab.webp" alt="Sample before-and-after on a tablet: before, the shop's hours and address sit inside a picture and a machine reads no facts; after, the same facts are written as sentences with a structured data block, and five facts are readable." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}llm-phone.webp" alt="Sample week of crawler visits on a phone, taken from the made-up shop's server log: page counts for Googlebot and three AI search crawlers, zero for the two training crawlers the owner declined, and no refused visits." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: the robots.txt file read line by line, with one leftover rule that was hiding the care guides. Middle: the same shop facts before and after they were moved out of a picture and into text. Right: the server log, showing who really came.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}llm-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/llm-seo-usa.mp4" type="video/mp4" />
  </video>
  <figcaption>This 29-second film opens on an AI-made scene: a ribbon of golden light moves along the shelves of a plant shop as if reading them, then flows out of the door and brings customers in, while a voice says, "When your business is easy to read, it is easy to recommend." Then come the three sample screens. Turn the sound on to hear it.</figcaption>
</figure>
<p>What to notice: the problem on the first screen was not an AI rule at all. It was an old line that hid one folder from every crawler. On the second screen nothing about the shop changed except where its facts live. On the third, the two training crawlers show zero visits because the owner chose that, and the search crawlers are all present.</p>`,
    },
    {
      id: 'one-hour-check', toc: 'A one-hour check', h2: 'How do you check your own site in one hour?',
      html: `
<p>You can do the first pass yourself before paying anyone.</p>
<ol class="rwx-steps">
<li><strong>Read your robots.txt</strong>Type your web address followed by /robots.txt. Look for any Disallow line you cannot explain, above all one under "User-agent: *".</li>
<li><strong>Confirm you are indexed</strong>Search Google for site: followed by your address. If key pages are missing, fix that before any AI work.</li>
<li><strong>Find your facts as text</strong>On your home page, try to select your opening hours and address with the mouse. If you cannot select them, they are inside a picture.</li>
<li><strong>Test your structured data</strong>Run your home page through Google's Rich Results Test and read what it finds. Compare each fact with the page.</li>
<li><strong>Ask for a week of logs</strong>Your host can send the server log. Search it for the crawler names in the table above and count the visits. Look for any that were refused.</li>
<li><strong>Write down the date</strong>Changes to robots.txt can take about a day to be noticed. OpenAI says: <q>it can take ~24 hours from a site’s robots.txt update for our systems to adjust</q>. Note what you changed and when.</li>
</ol>`,
    },
    {
      id: 'limits', toc: 'What it cannot do', h2: 'What can LLM SEO not do?',
      html: `
<p><strong>It cannot make an assistant name you.</strong> Opening the door lets you be read. Whether you are quoted depends on what the page says and how well it answers the question.</p>
<p><strong>It is not a privacy tool.</strong> Robots.txt is a request that well-behaved crawlers honor, and the user-request fetchers are a stated exception. OpenAI says of ChatGPT-User: <q>Because these actions are initiated by a user, robots.txt rules may not apply.</q> Perplexity says of its own: <q>Since a user requested the fetch, this fetcher generally ignores robots.txt rules.</q> If a page must stay private, put it behind a login. Do not rely on robots.txt.</p>
<p><strong>Declining training does not hide you from search.</strong> The settings are separate, as the quotes above show. Google says the same of its own control: <q>Google-Extended doesn't impact a site's inclusion in Google Search nor is it used as a ranking signal in Google Search.</q></p>
<p><strong>It does not replace good pages.</strong> A site every crawler can read, with nothing worth quoting, gains nothing. If you are choosing someone to do this work, our <a href="/blog/ai-seo-agency-usa/">guide to choosing an AI SEO agency</a> lists the questions to ask.</p>
<p class="rwx-hint">Crawler names and rules change. Read the official pages under Sources before you edit your robots.txt, and treat this section as a summary, not legal advice.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with US businesses',
      html: `
<p>Our whole team is in Kochi, Kerala, India, where TechAuditPros works as a software development company, web design company and digital marketing agency. We have no US office. For a business in Austin, Kochi is 11.5 hours ahead in winter and 10.5 in summer, so we work while you sleep and you read the result over coffee.</p>
<p>Because we build websites and software as well as doing search work, the same team that finds the leftover robots.txt line can fix it, move the facts out of the pictures and add the structured data. You get the crawler check from this guide as a one-page report, then the fixes, then a monthly read of the server log and of the Search Console numbers. We will tell you plainly which crawlers we would allow for a business like yours and why, and the decision stays yours. We do not promise that any assistant will name you.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Easy to read is easy to recommend. Let\'s check your site.', text: 'Send us your web address and what you sell. You will hear back by email or WhatsApp with what we would look at first.' },

  faq: [
    { q: 'What does LLM SEO mean?', a: 'LLM SEO is search work aimed at large language models, the software behind AI assistants and AI answers in search. It makes sure the right AI crawlers can reach your site, that your key facts are in text they can read, and that the business is described clearly enough to be quoted. It is also called LLMO.' },
    { q: 'Which AI crawlers should a small business allow?', a: 'Most small businesses should allow the search crawlers, because they are how an assistant finds and links your pages: OAI-SearchBot, Claude-SearchBot and PerplexityBot, plus Googlebot for Google. Whether to allow the training crawlers, GPTBot and ClaudeBot, is a separate choice that does not affect AI search.' },
    { q: 'Does blocking GPTBot remove my site from ChatGPT search?', a: 'No. OpenAI says each setting is independent, and that a webmaster can allow OAI-SearchBot in order to appear in search results while disallowing GPTBot. GPTBot is the training crawler. OAI-SearchBot is the one that surfaces websites in ChatGPT search features.' },
    { q: 'How long does a robots.txt change take to work?', a: 'About a day for the AI search crawlers. OpenAI says it can take about 24 hours from a robots.txt update for its systems to adjust, and Perplexity says it may take up to 24 hours for its systems to reflect changes.' },
    { q: 'Can AI crawlers read text inside an image?', a: 'Do not count on it. Opening hours on a photographed sign or prices inside a banner may never reach an AI answer. Write every important fact as real text on the page, and keep the picture as decoration.' },
    { q: 'Is an llms.txt file required?', a: 'No. It is a public proposal for a short text guide to a site. Google says you do not need to create new machine readable files, AI text files, markup or Markdown to appear in Google Search. The file is cheap and harmless, but it is not a shortcut to being named.' },
    { q: 'Does Google-Extended affect my Google ranking?', a: 'No. Google says Google-Extended does not impact a site\'s inclusion in Google Search and is not used as a ranking signal in Google Search. It limits how your content is used to train and ground certain other Google AI products.' },
    { q: 'Is Demo Fern Plant Shop a real business?', a: 'No. We invented Demo Fern Plant Shop for this guide and built its three screens ourselves. Each screen carries a SAMPLE label, the address is a placeholder, the phone number is a 555 number and the visit counts are made up to show what a log looks like.' },
  ],

  video: {
    name: 'Easy to read, easy to recommend: an LLM SEO check for a US plant shop',
    description: 'In 29 seconds: an AI-made scene of a plant shop where a ribbon of golden light moves along the shelves as if reading them, then flows out of the door and brings customers in, with the spoken line "When your business is easy to read, it is easy to recommend." Then three sample screens for a made-up Austin plant shop: a crawler access check of its robots.txt file, a before-and-after of what a machine can read, and a week of crawler visits from the server log.',
    src: '/assets/videos/blog/llm-seo-usa.mp4',
    poster: IMG + 'llm-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-12T10:00:00+05:30',
  },

  related: [
    { tag: 'United States', url: '/us/', title: 'TechAuditPros for US businesses' },
    { tag: 'Guide', url: '/blog/ai-search-optimization-usa/', title: 'AI search optimization: a US owner\'s guide' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-usa/', title: 'AI SEO agency: how to choose one in the US' },
    { tag: 'Service', url: '/us/seo-services/', title: 'SEO, AEO and GEO services for US businesses' },
    { tag: 'Guide', url: '/blog/generative-engine-optimization-geo/', title: 'Generative engine optimization (GEO) guide' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
  ],

  sources: [
    { label: 'OpenAI: Overview of OpenAI crawlers (OAI-SearchBot, GPTBot, ChatGPT-User)', url: 'https://developers.openai.com/api/docs/bots' },
    { label: 'Anthropic: Does Anthropic crawl data from the web, and how can site owners block the crawler?', url: 'https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler' },
    { label: 'Perplexity: Perplexity crawlers (PerplexityBot, Perplexity-User)', url: 'https://docs.perplexity.ai/guides/bots' },
    { label: 'Google: List of Google\'s common crawlers and user agents', url: 'https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers' },
    { label: 'Google: How the Google-Extended product token works', url: 'https://developers.google.com/crawling/docs/google-extended' },
    { label: 'Google Search Central: Google\'s guide to optimizing for generative AI features on Google Search', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Google Search Central: Intro to how structured data markup works', url: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data' },
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'llms-txt: The /llms.txt file (public proposal)', url: 'https://llmstxt.org/' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Demo Fern Plant Shop is a made-up business; its sample screens were built by us for this guide on 12 December 2026, its address is invented, its phone number is a 555 number and its visit counts are invented. OpenAI, Anthropic, Perplexity and Google wording is quoted from the official pages linked above, read on 11 December 2026. Crawler names and rules change, so check those pages before you act; this guide is not legal advice.',
};
