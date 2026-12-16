'use strict';
// Target: "llm seo" (Australia), post 10 of the approved Australia set of 14 (plan approved 10 Dec 2026).
// Angle: teach the models the right facts. How a language model comes to "know" a business (training and live
// search), what models get wrong about small businesses, the facts page, keeping details the same everywhere,
// saying it twice (words and structured data), what to do when an AI answer is wrong, a one-week plan.
// Ranking pages read first (14 Dec 2026): tool-vendor guides (long, push their own trackers), agency service pages
// and news features. They lead on definitions and tool screenshots. None gives a small Australian business a
// facts page to copy, none says what to do when an answer is wrong, and none uses Australian details (ABN,
// state holidays, suburb names, phone formats).
// What this page adds: the two routes table, a ten-line facts page, a same-everywhere list, a wrong-answer
// routine, a one-week plan, Google and OpenAI wording quoted, three sample screens for a made-up Perth surf school
// and a short story film. No prices of ours, no Australian office claim, no agency, directory or tool-vendor names.
// Different from the US guide (/blog/llm-seo-usa/: the AI crawlers one by one, robots.txt, llms.txt, a one-hour check).
const IMG = '/assets/images/blog/llm-seo-australia/';

module.exports = {
  url: '/blog/llm-seo-australia/',
  title: 'LLM SEO Australia: Teach AI the Right Facts | TechAuditPros',
  description: 'LLM SEO for Australian businesses: how AI models learn about you, what they get wrong, the facts page that fixes it and a one-week plan you can follow.',
  h1: 'LLM SEO in Australia: teach AI the right facts about your business',
  lede: 'Ask an AI assistant about your own business and you may get a surprise: old opening hours, the wrong suburb, a service you stopped offering years ago. LLM SEO is the work of fixing that. It means giving language models clear, matching facts, so that when a customer asks, the answer is right and the answer is you. This guide shows how the models learn, where they go wrong, and a one-week plan to set the record straight.',
  datePublished: '2026-12-14',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'seo',
  catLabel: 'SEO & AI Search',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'LLM SEO in Australia: teach AI the right facts, with a surf instructor smiling beside her row of surfboards at sunset.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is LLM SEO?', 'How does AI learn about my business?', 'What goes on a facts page?', 'An AI answer about us is wrong. What now?'],
  llms: 'a guide to LLM SEO for Australian business owners, by a team in Kochi, India with no Australian office: what LLM SEO is; the two routes by which a language model knows a business (training and live search) and what each needs; the common wrong facts models give about small businesses and why; a ten-line facts page to copy; a list of places where details must match; saying facts twice, in words and in structured data, with Google wording quoted; a routine for when an AI answer is wrong; a one-week plan; how to measure with a question sheet and the Search Console generative AI report; three sample screens for a made-up Perth surf school',

  hubPic: { src: IMG + 'lla-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'lla-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a surf instructor in a navy rash vest standing beside a row of upright surfboards at sunset, smiling out at the sea while children run along the sand behind her.',
    caption: 'An AI-made picture of the idea behind this guide: the right people found her today. Scroll down for the sample screens and a short film.' },

  answerHtml: `
<p><span class="tag">Short answer</span>LLM SEO is the work of helping large language models, the engines behind ChatGPT, Gemini, Copilot and Google's AI features, describe your business correctly and name it when it fits. For an Australian small business it comes down to five steps: write one page of plain facts, make every profile and listing agree with it, repeat the key facts in structured data, answer real customer questions on your pages, and check each month what the assistants say. Most wrong answers come from details that disagree, and those are yours to fix.</p>`,

  sections: [
    {
      id: 'what-it-is', toc: 'What it is', h2: 'What is LLM SEO?',
      html: `
<p>LLM stands for large language model. It is the kind of software that writes the answer when you ask an AI assistant a question. LLM SEO is search work aimed at those written answers: making sure the model can find your facts, read them and repeat them without mistakes.</p>
<p>It is not a new trade with secret rules. Google's own guide for site owners is calm about it: <q>plenty of content thrives in Google Search (including generative AI experiences) without any overt SEO at all</q>. What a model needs from you is what a good receptionist needs: the right details, said once, said clearly, and never contradicted.</p>
<p>That makes LLM SEO unusually friendly to small businesses. You do not need a large budget to be correct. You need to decide what is true about your business and then say it the same way everywhere. The rest of this guide is about how.</p>
<p>One part of the subject sits elsewhere. Which AI crawlers visit your site, and how to let the right ones in, is covered in our guide to <a href="/blog/llm-seo-usa/">how AI crawlers read your website</a>. The rules there apply in Australia unchanged.</p>`,
    },
    {
      id: 'two-routes', toc: 'How models learn', h2: 'How does a language model know anything about your business?',
      html: `
<p>By two routes, and they behave very differently. Knowing which one produced an answer tells you how to fix it.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th></th><th>Route 1: training</th><th>Route 2: live search</th></tr></thead>
<tbody>
<tr><td>What happens</td><td>The model read a huge copy of the web when it was built and remembers patterns from it</td><td>The assistant runs searches while you wait, reads a few pages and writes from them</td></tr>
<tr><td>How fresh</td><td>Months or years old</td><td>Today's pages</td></tr>
<tr><td>How you can tell</td><td>No sources shown; details feel dated</td><td>Links or source names appear beside the answer</td></tr>
<tr><td>What it needs from you</td><td>The same facts repeated in many places over time</td><td>A page that is easy to find and states the fact in the first lines</td></tr>
<tr><td>How fast a fix shows</td><td>Slowly, when the next model is built</td><td>Within days or weeks</td></tr>
</tbody>
</table>
</div>
<p>The companies describe both routes in their own documents. OpenAI says of its training crawler: <q>It is used to crawl content that may be used in training our generative AI foundation models.</q> For live answers, Google explains that its AI features break a question into several searches, a technique it calls query fan-out: <q>A set of concurrent, related queries generated by the model to request more information</q>.</p>
<p>For a local business, route two matters most. When someone asks "who teaches beginner surf lessons in Scarborough this weekend?", the assistant looks it up. If your page says it plainly, you can be in that answer this month.</p>`,
    },
    {
      id: 'wrong-facts', toc: 'What goes wrong', h2: 'What do language models get wrong about small businesses?',
      html: `
<p>The same handful of mistakes, again and again. None of them is the model being clever or biased. Each one has a plain cause you can find.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>The wrong answer</th><th>The usual cause</th><th>Where to look first</th></tr></thead>
<tbody>
<tr><td>Old opening hours</td><td>Hours changed on the website but not on the profile, or the other way round</td><td>Your Google Business Profile and your contact page</td></tr>
<tr><td>Wrong suburb or an old address</td><td>You moved, and old listings still show the first address</td><td>Listings you made years ago and forgot</td></tr>
<tr><td>Two businesses mixed together</td><td>Another business has a similar name in another state</td><td>Whether your pages name your suburb and state near your business name</td></tr>
<tr><td>A service you do not offer</td><td>An old page or an old review still mentions it</td><td>Pages you stopped linking to but never removed</td></tr>
<tr><td>"I could not find details"</td><td>The facts are inside images, a PDF or a booking widget</td><td>Whether the fact exists as ordinary text on a page</td></tr>
</tbody>
</table>
</div>
<p>Notice what is missing from the list: nothing about keywords, nothing about tricks. A model that reads two different phone numbers has to guess. Your job is to remove the need to guess. Google puts the same advice in five words in its guide: <q>Keep important information accurate and up to date</q>.</p>`,
    },
    {
      id: 'facts-page', toc: 'The facts page', h2: 'What should your facts page say?',
      html: `
<p>Every business should have one page that states the basics in full sentences. Most already have the makings of it in an About or Contact page. The difference is that a facts page is written to be quoted. Each line is a complete sentence that still makes sense when lifted out alone.</p>
<ol class="rwx-steps">
<li><strong>Who you are, in one sentence.</strong> Name, what you do, suburb and state. "Demo Tidewater Surf School teaches beginner surf lessons at Scarborough Beach in Perth, Western Australia."</li>
<li><strong>Who you serve.</strong> Ages, levels, or the kinds of customer. Say who you do not serve as well.</li>
<li><strong>Where.</strong> Street address if customers visit, or the suburbs you travel to, each one named.</li>
<li><strong>When.</strong> Hours for each day, and what changes on public holidays. Western Australia Day is not a holiday in Sydney; say which state's calendar you follow.</li>
<li><strong>How to reach you.</strong> One phone number, written the same way every time, and one email address.</li>
<li><strong>What you offer.</strong> Each service as its own short sentence, not a row of icons.</li>
<li><strong>What you do not offer.</strong> One honest line saves a wasted call and stops a model inventing it.</li>
<li><strong>How to book or buy.</strong> The steps, in order, in words.</li>
<li><strong>Who stands behind it.</strong> Your ABN, and any licence or accreditation your trade requires.</li>
<li><strong>When the page was checked.</strong> A date. Then keep the promise the date makes.</li>
</ol>
<p>Write it in Australian English, with your real suburb names. Keep it to one screen if you can. Then link to it from your footer, so every page of your site points at the same set of facts.</p>
<p class="rwx-hint">The facts page does not replace your service pages. It is the page they all agree with.</p>`,
    },
    {
      id: 'same-everywhere', toc: 'Same everywhere', h2: 'Where else do the same facts need to appear?',
      html: `
<p>A model trusts a fact more when several places say the same thing. So the second job is dull and powerful: make every public copy of your details match the facts page, to the letter.</p>
<ul class="rwx-checks">
<li><strong>Google Business Profile</strong><span>Name, address or service area, phone, hours and holiday hours. Google's guidance is plain: <q>Use a precise, accurate address and/or service area to describe your business location.</q></span></li>
<li><strong>Your website's header and footer</strong><span>The phone number in the header should be the one on the facts page, typed as text, not drawn into a picture.</span></li>
<li><strong>Social profiles</strong><span>The short description, the address and the hours on each one you still use. Close the ones you do not.</span></li>
<li><strong>Booking and ordering tools</strong><span>They often keep their own copy of your hours. Customers and crawlers both read it.</span></li>
<li><strong>Old listings</strong><span>Search your old phone number and your old address. Whatever appears is still teaching the models something untrue.</span></li>
<li><strong>Invoices and email signatures</strong><span>Not read by crawlers, but they are how staff and customers copy your details onward.</span></li>
</ul>
<p>Pay special attention to the name. Use the registered trading name, the one on your signage, and nothing added to it. Google asks for exactly that: <q>To help customers find your business online, accurately represent your business name.</q> A name padded with suburbs and services looks like a different business to a machine, and it splits your reputation in two.</p>`,
    },
    {
      id: 'say-it-twice', toc: 'Say it twice', h2: 'Should you add structured data as well?',
      html: `
<p>Yes, for the basic facts. Structured data is a small block of code on a page that repeats what the page says in a form machines read without effort. Google defines it this way: <q>Structured data is a standardized format for providing information about a page and classifying the page content</q>. And it says what it does with it: <q>Google uses structured data that it finds on the web to understand the content of the page</q>.</p>
<p>For a local business, one block is enough to start. It is called LocalBusiness, and it carries the same lines as your facts page:</p>
<ul class="rwx-checks">
<li><strong>name</strong><span>Exactly as on the facts page.</span></li>
<li><strong>address</strong><span>Street, suburb, state and postcode as separate parts.</span></li>
<li><strong>telephone</strong><span>In the international form, starting with +61.</span></li>
<li><strong>openingHoursSpecification</strong><span>Each day's hours.</span></li>
<li><strong>areaServed</strong><span>The suburbs you named.</span></li>
<li><strong>sameAs</strong><span>Links to your own social profiles, which ties them to you.</span></li>
</ul>
<p>Two rules keep it honest. The code must say only what the visible page says; hidden extras are against Google's rules and confuse everyone. And it must be updated on the same day as the page. A facts page that says you close at five and code that says six is worse than no code at all.</p>
<p>Whoever built your website can add this in under an hour. Ask them to test it with Google's own checking tool and to send you the result.</p>`,
    },
    {
      id: 'wrong-answer', toc: 'When AI is wrong', h2: 'What should you do when an AI answer about you is wrong?',
      html: `
<p>Do not argue with the chatbot. Correcting it in the conversation changes nothing for the next person. Work through the cause instead.</p>
<ol class="rwx-steps">
<li><strong>Record it.</strong> Note the date, the assistant, the exact question and the wrong line. A screenshot is enough.</li>
<li><strong>Look for a source.</strong> If the answer shows links, open them. The wrong fact is usually sitting on one of those pages in plain view.</li>
<li><strong>Fix your own pages first.</strong> If your site is the source, correct it today, on the facts page and anywhere else it appears.</li>
<li><strong>Fix the outside source.</strong> Update the profile or listing yourself, or write to whoever runs it with the correct detail and a link to your facts page.</li>
<li><strong>Use the feedback button.</strong> Most assistants have a thumbs-down or "report" control. Say what is wrong and what is right, in one sentence.</li>
<li><strong>Recheck on a date.</strong> Ask the same question in two weeks and again in a month. Answers drawn from live search usually come right first.</li>
</ol>
<p>Keep these notes in one list. After three months it becomes the most useful document you own on the subject: it shows which sources mislead the models about you, and how long a correction takes to travel.</p>
<p class="rwx-hint">If an answer is defamatory or reveals private information, that is a legal matter, not a search one. Speak to a lawyer.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a Perth surf school sets the record straight',
      html: `
<p>Here is the method on three screens. Demo Tidewater Surf School is a made-up surf school at Scarborough Beach in Perth. It does not exist. We invented it, its details are made up to show the method, and every screen is marked SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}lla-desk.webp" alt="Sample facts check for a made-up Perth surf school on a desktop: eight facts down the side, and for each one what the website says, what the Google profile says and what an AI answer said, with the mismatches marked." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}lla-tab.webp" alt="Sample facts page for the made-up surf school on a tablet: who they are in one sentence, who they teach, where, when, how to reach them, what they do not offer and the date the page was checked." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}lla-phone.webp" alt="Sample wrong-answer log for the made-up surf school on a phone: four dated entries, each with the assistant, what it said, the true fact and whether it is fixed, waiting or rechecked." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: eight facts compared in three places. Middle: the facts page every other page agrees with. Right: the list of wrong answers and what became of each.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}lla-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/llm-seo-australia.mp4" type="video/mp4" />
  </video>
  <figcaption>This 42-second film is a short story told in AI-made pictures and music. A surf instructor waits on an empty beach. A father searches on his phone for his daughter, they walk down through the dunes, and she stands up on a wave for the first time. It closes with three sample screens that show the work behind a moment like that: the facts check, the fix log and a search results chart for a made-up business. Turn the sound on to hear it.</figcaption>
</figure>
<p>What to notice on the first screen: the website was right about almost everything. The wrong AI answers traced back to the profile and one old listing. That is the usual pattern, and it is good news, because those are quick to fix.</p>`,
    },
    {
      id: 'one-week', toc: 'A one-week plan', h2: 'What can you do in one week?',
      html: `
<p>Half an hour a day is enough to do the heart of this work yourself.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Day</th><th>Job</th><th>You finish with</th></tr></thead>
<tbody>
<tr><td>Monday</td><td>Ask four assistants ten customer questions about your trade and suburb</td><td>A dated sheet of what they say today</td></tr>
<tr><td>Tuesday</td><td>Write the ten lines of your facts page</td><td>One page of true, quotable sentences</td></tr>
<tr><td>Wednesday</td><td>Publish it and link it from the footer</td><td>A page every other page points to</td></tr>
<tr><td>Thursday</td><td>Make your Google Business Profile match it, line by line</td><td>Two sources that agree</td></tr>
<tr><td>Friday</td><td>Search your old phone number and address; correct or close what you find</td><td>Fewer places teaching the wrong thing</td></tr>
<tr><td>Saturday</td><td>Ask your web developer for the LocalBusiness block</td><td>The same facts in code</td></tr>
<tr><td>Sunday</td><td>Rest. Put a monthly reminder in your calendar to repeat Monday's check</td><td>A habit</td></tr>
</tbody>
</table>
</div>
<p>Monday's check is described step by step in our guide to <a href="/blog/ai-seo-agency-australia/">choosing an AI SEO agency in Australia</a>, where it doubles as a test of anyone you might hire.</p>`,
    },
    {
      id: 'measure', toc: 'Did it work?', h2: 'How do you know it worked?',
      html: `
<p>Use two measures and be patient with both.</p>
<p><strong>Your question sheet.</strong> Repeat the same ten questions each month. Count three things: how often you are named, how often the facts are right, and how many wrong answers from your log have come good. The second number should rise first.</p>
<p><strong>Google's report.</strong> Search Console now has a generative AI performance report. Google's help page says it <q>includes clicks and impressions for the following generative AI capabilities on Google Search</q> and lists AI Overviews and AI Mode. It covers Google only, so it sits beside your sheet; it does not replace it.</p>
<p>Be honest about the limits too. No one controls what a model writes. A correct facts page raises the odds of a correct answer; it does not order one. Models built on old copies of the web will go on repeating old details until they are rebuilt. And a clear record cannot make up for a business that is hard to recommend. The work here makes sure that when you deserve the mention, nothing technical stands in the way.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Australian businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We do not have an Australian office; we work with Australian businesses online, by video call, WhatsApp and email. Perth is two and a half hours ahead of India all year, since Western Australia does not use daylight saving, so most of a Perth working day overlaps with ours.</p>
<p>For this kind of work we start with the facts check you saw above: your website, your profile and what the assistants say, side by side. We write the facts page with you, bring the other sources into line, add the structured data and hand you the wrong-answer log to keep. Because we also build websites, the same team can change the pages themselves. More detail is on our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a> and our page for <a href="/au/">Australian businesses</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Someone is asking about a business like yours today. Let the answer be right, and let it be you.', text: 'Tell us your business name and suburb. We will reply by email or WhatsApp with what the assistants say about you now.' },

  faq: [
    { q: 'What is LLM SEO in simple words?', a: 'It is making sure AI assistants describe your business correctly and name it when it fits. LLM means large language model, the software that writes the answers in ChatGPT, Gemini, Copilot and Google\'s AI features. The work is mostly about clear facts that match everywhere.' },
    { q: 'How do AI models learn about my business?', a: 'By two routes. Some of what they know was learned when the model was built, from an old copy of the web. The rest is looked up live through search while the answer is written. For a local business the live route matters most, and it is the one you can improve within weeks.' },
    { q: 'Why does AI give the wrong opening hours for my business?', a: 'Almost always because two sources disagree. Your website may say one thing and your Google Business Profile or an old listing another. Make them match, starting with the profile and your contact page, then recheck in two weeks.' },
    { q: 'What is a facts page?', a: 'One page on your website that states the basics in full sentences: who you are, who you serve, where, when, how to reach you, what you offer and what you do not, your ABN and the date the page was checked. Every other page and profile should agree with it.' },
    { q: 'Do I need structured data for LLM SEO?', a: 'It helps for the basic facts. A LocalBusiness block repeats your name, address, phone, hours and service area in a form machines read easily. It must say only what the visible page says and be updated on the same day as the page.' },
    { q: 'Can I correct an AI answer by telling the chatbot it is wrong?', a: 'Not for other people. A correction inside your own conversation does not change the next person\'s answer. Find the source of the wrong fact, fix your own pages and profiles, use the feedback button, and recheck on a set date.' },
    { q: 'Is Demo Tidewater Surf School a real business?', a: 'No. We invented Demo Tidewater Surf School for this guide and built the screens ourselves. Each screen carries a SAMPLE label, and its details are made up to show the method.' },
  ],

  video: {
    name: 'Be the answer: a short story for Australian business owners',
    description: 'In 42 seconds, told in AI-made pictures and music: a surf instructor waits on an empty beach at dawn, a father searches on his phone for his daughter, they walk down through the dunes, and the girl stands up on a wave for the first time while her father cheers. On-screen words: "Some days, nobody comes. Then someone asks. And the answer is you. Be the answer." Three sample screens then show the work behind the story: a facts check, a fix log and a sample search results chart for a made-up business. It ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/llm-seo-australia.mp4',
    poster: IMG + 'lla-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-14T14:00:00+05:30',
  },

  related: [
    { tag: 'Australia', url: '/au/', title: 'TechAuditPros for Australian businesses' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-australia/', title: 'AI SEO agency in Australia: ask for proof before you pay' },
    { tag: 'Guide', url: '/blog/llm-seo-usa/', title: 'How AI crawlers read your website, and how to let the right ones in' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
    { tag: 'Guide', url: '/blog/answer-engine-optimization-usa/', title: 'Answer engine optimization: how to write the answer first' },
    { tag: 'Guide', url: '/blog/aeo-and-geo-explained.html', title: 'AEO and GEO explained' },
  ],

  sources: [
    { label: 'Google Search Central: Google\'s Guide to Optimizing for Generative AI Features on Google Search', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Google Search Central: Introduction to structured data markup in Google Search', url: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data' },
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177?hl=en' },
    { label: 'Search Console Help: Generative AI performance report (Search)', url: 'https://support.google.com/webmasters/answer/16984139?hl=en' },
    { label: 'OpenAI: Overview of OpenAI Crawlers', url: 'https://developers.openai.com/api/docs/bots' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film is made from AI-made pictures. Its music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo Tidewater Surf School is a made-up business; its three sample screens were designed by us for this guide on 14 December 2026 and its details are invented to show the method. Quotes from Google and OpenAI were checked against their pages on 11 December 2026. This guide is general information, not legal advice.',
};
