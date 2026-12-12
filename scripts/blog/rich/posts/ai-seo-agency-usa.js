'use strict';
// Target: "ai seo agency" (United States, 4.4K a month, difficulty 39, from the owner's keyword research); also the
// questions "what is an seo agency" (1.0K) and "how to choose an seo agency" (260). Page 3 of the approved US SEO /
// AEO / GEO set.
// Angle: a buyer's guide for an owner, not a sales page: what an agency is, when you do not need one, Google's own
// eight questions with good and weak answers, five extra questions for the AI part, red flags in official wording,
// what to get in writing, and what the first 90 days should look like.
// Ranking pages read first (11 Dec 2026): two large agency directories (hundreds of listings with budgets and star
// ratings, no buying advice) and big agency service pages (case studies, awards, city pages). They lead on reviews,
// case studies and open prices. None quotes Google's own hiring advice in full, none shows how to compare proposals,
// and several promise AI mentions that nobody can promise.
// What this page adds: Google's eight questions quoted word for word with what a good answer sounds like; the AI
// questions (crawlers, measurement in Search Console, AI-written pages); red flags with the rule behind each; three
// sample screens for a made-up Denver bakery (three proposals compared, a promise check, a first-month report); a
// film; a plain list of what to keep in your own name.
// No prices of ours, no US office claim, no agency, directory or tool-vendor names. Different from page 1 (overview
// and 30-day plan) and page 2 (crawlers and robots.txt).
const IMG = '/assets/images/blog/ai-seo-agency-usa/';

module.exports = {
  url: '/blog/ai-seo-agency-usa/',
  title: 'AI SEO Agency: How to Choose One in the US | TechAuditPros',
  description: 'How to choose an AI SEO agency in the US: what one does, the eight questions Google says to ask, red flags, what to get in writing and the first 90 days.',
  h1: 'AI SEO agency: how to choose one that shows you the work',
  lede: 'Every agency now says it does AI search. Some do careful work. Some have only changed the headline on the same old offer. This guide gives you the questions Google itself says to ask, the promises nobody can keep, and a simple way to compare proposals side by side. We are a search team in Kochi, India, working with US businesses online, so we wrote it the way we would want to be judged.',
  datePublished: '2026-12-12',
  region: 'United States',
  hreflang: 'en-us',
  locale: 'en_US',
  cat: 'seo',
  catLabel: 'SEO & AI Search',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'How to choose an AI SEO agency in the US, with a bakery owner and a consultant at a tablet as a ribbon of golden light leads customers in through the door.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What is an SEO agency?', 'How do I choose an SEO agency?', 'Can an agency guarantee AI mentions?', 'What should I get in writing?'],
  llms: 'a buyer\'s guide to choosing an AI SEO agency for United States business owners, by a team in Kochi, India with no US office: what an SEO agency is and what the AI part adds; when a business does not need one; what the work should include each month; the eight questions Google says to ask, quoted word for word, with what a good and a weak answer sound like; five more questions about AI crawlers, measurement in Search Console, AI-written pages and who does the writing; red flags in official wording from Google and the FTC (no guaranteed number one ranking, no paying for local ranking, no fake or bought reviews); three sample screens for a made-up Denver, Colorado bakery (three proposals compared, a promise check, a first-month report); what to get in writing, including who owns the website, the Search Console and the Business Profile; what the first 90 days should look like; and how TechAuditPros works with US businesses online.',

  leadPic: { src: IMG + 'asa-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a bakery owner in a flour-dusted apron and a consultant looking at a tablet on the counter, as a ribbon of golden light flows from it out through the open door toward people on the sidewalk.',
    caption: 'An AI-made picture of the idea behind this guide: the right partner shows you the work, and then the path to your door appears. Scroll down for the sample screens.' },

  answerHtml: `
<p><span class="tag">Short answer</span>An AI SEO agency is a search agency that also works on how AI answers, such as Google's AI Overviews and ChatGPT, find and describe your business. To choose one, ask the eight questions Google publishes for hiring a search professional, ask to see the exact work planned for your first month, and walk away from any guarantee of a ranking or an AI mention. Keep your website, your Search Console and your Business Profile in your own name, and pick the partner whose plan you can read and check.</p>`,

  sections: [
    {
      id: 'what-is', toc: 'What it is', h2: 'What is an SEO agency, and what makes one an AI SEO agency?',
      html: `
<p>An SEO agency is a company you pay to help your website be found in search. The letters stand for search engine optimization. In practice the work is a mix of fixing the website, writing and rewriting pages, keeping your business details correct across the web, and reporting what changed.</p>
<p>Google publishes its own list of what such a company may offer: <q>Review of your site content or structure</q>, <q>Content development</q>, <q>Keyword research</q>, <q>SEO training</q>, <q>Expertise in specific markets and geographies</q>, and, at the end of the list, <q>Optimizing for generative AI.</q></p>
<p>That last item is the "AI" in AI SEO agency. It means the agency also looks after how AI answers treat you: whether the AI crawlers can reach your site, whether your pages answer real questions in a way a machine can quote, and whether you can measure any of it. If you are new to the subject, our <a href="/blog/ai-search-optimization-usa/">guide to AI search optimization</a> explains the idea in plain words.</p>
<p>One thing the label does not mean: a separate kind of magic. Google's rule for its own AI features is short. <q>To be eligible to be shown in generative AI features on Google Search, a page must be indexed and eligible to be shown in Google Search with a snippet</q>. Good AI search work sits on top of good search work. An agency that sells one without the other is selling half a job.</p>`,
    },
    {
      id: 'do-you-need-one', toc: 'Do you need one?', h2: 'Do you need an agency at all?',
      html: `
<p>Not always, and an honest agency will say so. Google's own guide notes that <q>plenty of content thrives in Google Search (including generative AI experiences) without any overt SEO at all</q>. A small business with a clear website, correct details and a few useful pages may need a one-time checkup and nothing more.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Your situation</th><th scope="col">Do it yourself</th><th scope="col">Bring in help</th></tr></thead>
<tbody>
<tr><th scope="row">One location, a simple site, time on your hands</th><td>Yes. Start with your Business Profile and your five most asked questions.</td><td>A one-time review is enough.</td></tr>
<tr><th scope="row">The site was rebuilt and visits dropped</th><td>Hard to diagnose alone.</td><td>Yes. This is technical work.</td></tr>
<tr><th scope="row">Several locations or many services</th><td>Possible, but slow.</td><td>Yes. Keeping details the same everywhere is steady work.</td></tr>
<tr><th scope="row">You are named wrongly, or not at all, in AI answers</th><td>You can run the check yourself.</td><td>Help is useful for the fixes and the tracking.</td></tr>
<tr><th scope="row">No time, and search is how customers find you</th><td>Not realistic.</td><td>Yes, with a plan you can read.</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The best time to hire is before a big change, not after one. Google's hiring page makes the same point: a good time to bring someone in is when you are considering a redesign, and the earlier the better. That is the moment a good partner saves you the most trouble.</p>`,
    },
    {
      id: 'who-to-hire', toc: 'Agency or one person?', h2: 'Agency, independent consultant or your own hire?',
      html: `
<p>"Agency" is one of three ways to get this work done. The right one depends on how much there is to do and how much of it is technical.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Option</th><th scope="col">Good at</th><th scope="col">Watch for</th></tr></thead>
<tbody>
<tr><th scope="row">An agency</th><td>Several skills in one place: technical fixes, writing, reporting. Cover when someone is away.</td><td>Your work handed to a junior you never meet. Ask who does it.</td></tr>
<tr><th scope="row">An independent consultant</th><td>One experienced person who knows your site well and answers you directly.</td><td>One pair of hands. Technical fixes may need a developer as well.</td></tr>
<tr><th scope="row">Your own hire</th><td>Knows the business from the inside and is there every day.</td><td>Hard to find one person strong in writing, code and analysis together.</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Whichever you choose, the tests in this guide stay the same: the eight questions, the work in writing, and the accounts in your name. A good consultant passes them as easily as a good agency. For AI search work in particular, check that whoever you hire can make changes to the website itself, or works closely with the person who can. Advice that nobody can carry out is only a document.</p>`,
    },
    {
      id: 'the-work', toc: 'What the work is', h2: 'What should an AI SEO agency actually do each month?',
      html: `
<p>Ask any agency to describe an ordinary month. The answer should sound like work, not like weather. These are the parts you should be able to see.</p>
<ul class="rwx-checks">
<li><strong>A technical check</strong><span>Can search engines and the AI search crawlers reach every page that matters? Our <a href="/blog/llm-seo-usa/">LLM SEO guide</a> shows what that check looks like.</span></li>
<li><strong>Pages written or rewritten</strong><span>A named list of pages, each built around a real customer question, with the answer near the top.</span></li>
<li><strong>Your details kept correct</strong><span>Name, address, phone, hours and services, the same on the website, the Business Profile and the main directories.</span></li>
<li><strong>A hand check of AI answers</strong><span>Your real customer questions typed into Google and the main assistants, with a count of where you are named.</span></li>
<li><strong>Numbers from your own accounts</strong><span>Search Console and analytics, not screenshots from a tool you cannot open.</span></li>
<li><strong>A report in plain English</strong><span>What was changed, why, and what comes next. One page is plenty.</span></li>
</ul>
<p>The measuring part improved this year. Google added a report to Search Console that covers its AI features, and announced: <q>As of August 31, 2026, we've rolled out these insights to all websites worldwide.</q> An agency doing AI work in the US should already be reading that report for you.</p>`,
    },
    {
      id: 'eight-questions', toc: 'Eight questions to ask', h2: 'How do you choose an SEO agency? Start with Google\'s eight questions',
      html: `
<p>Google publishes a list of questions to ask before you hire. They are worth using exactly as written, because no agency can say they are unfair. Send all eight by email and compare the replies.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Google's question</th><th scope="col">A good answer</th><th scope="col">A weak answer</th></tr></thead>
<tbody>
<tr><th scope="row"><q>Can you show me examples of your previous work and share some success stories?</q></th><td>Real pages you can open, with what was changed.</td><td>A logo wall and no detail.</td></tr>
<tr><th scope="row"><q>Do you follow the Google Search Essentials (previously known as Webmaster Guidelines)?</q></th><td>Yes, and they can name what they will not do.</td><td>"We have our own methods."</td></tr>
<tr><th scope="row"><q>What kind of results do you expect to see, and in what timeframe? How do you measure your success?</q></th><td>A range, a time in months, and the reports they will use.</td><td>A fixed position by a fixed date.</td></tr>
<tr><th scope="row"><q>What's your experience in my industry?</q></th><td>Honest, even if the answer is "little, here is how we learn it".</td><td>"We do every industry."</td></tr>
<tr><th scope="row"><q>What's your experience in my country/city?</q></th><td>How they research your area and check local details.</td><td>No answer about your area at all.</td></tr>
<tr><th scope="row"><q>What's your experience developing international sites?</q></th><td>Relevant only if you sell abroad; a clear yes or no.</td><td>Buzzwords.</td></tr>
<tr><th scope="row"><q>How long have you been in business?</q></th><td>A plain number and who will do your work.</td><td>Vague, or only the founder's story.</td></tr>
<tr><th scope="row"><q>How can I expect to communicate with you? Will you share with me all the changes you make to my site, and provide detailed information about your recommendations and the reasoning behind them?</q></th><td>A named contact, a set rhythm, and a written log of every change.</td><td>"You'll get a dashboard."</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways. The questions are quoted from Google's page "Do you need an SEO?", linked under Sources.</p>
<p>Notice what the list rewards: openness. The last question matters most. An agency that will log every change and explain the reason for it has nothing to hide.</p>`,
    },
    {
      id: 'ai-questions', toc: 'Five AI questions', h2: 'Which extra questions test the AI part?',
      html: `
<p>The eight questions were written for search in general. Add these five to see whether the "AI" on the proposal is real.</p>
<ol class="rwx-steps">
<li><strong>Which AI crawlers will you allow on my site, and why?</strong>A real answer names the search crawlers and the training crawlers separately and leaves the choice to you.</li>
<li><strong>How will you measure AI visibility?</strong>Look for two things: the generative AI report in your own Search Console, and a hand check of real questions. Be careful with a single "AI score" from a tool nobody can explain.</li>
<li><strong>Will you use AI to write my pages?</strong>Using it to research and draft is fine. Publishing pages in bulk is not. Google warns that <q>using generative AI tools or other similar tools to generate many pages without adding value for users may violate Google's spam policy on scaled content abuse.</q></li>
<li><strong>Who checks the facts?</strong>Every page about your business should be read by a person who has asked you the questions. Wrong hours repeated by an AI answer are worse than no mention.</li>
<li><strong>What can you not promise?</strong>The right answer is short: nobody controls what an assistant says. If the agency cannot say that sentence, keep looking.</li>
</ol>`,
    },
    {
      id: 'red-flags', toc: 'Red flags', h2: 'Which promises should make you walk away?',
      html: `
<p>Each of these has an official sentence behind it, so you do not have to argue. You can simply quote it.</p>
<ul class="rwx-checks">
<li><strong>A guaranteed top spot</strong><span>Google: <q>No one can guarantee a #1 ranking on Google.</q> The same is true of a guaranteed mention in an AI answer.</span></li>
<li><strong>A cold email that knows your "problems"</strong><span>Google: <q>Be wary of SEO firms and web consultants or agencies that email you out of the blue.</q></span></li>
<li><strong>A secret method</strong><span>Google: <q>Be careful if a company is secretive or won't clearly explain what they intend to do.</q></span></li>
<li><strong>Paying for a better place on the map</strong><span>Google's help page for local results says: <q>There's no way to request or pay for a better local ranking on Google.</q></span></li>
<li><strong>Reviews by the dozen</strong><span>The FTC's rule on reviews <q>went into effect on October 21, 2024</q>. Its guidance says: <q>The business could be liable if it wrote or created fake or false reviews</q>. The business means you, not the agency.</span></li>
<li><strong>They keep the logins</strong><span>If the agency registers your domain, your Business Profile or your analytics in its own name, leaving becomes hard. Everything should be yours from day one.</span></li>
</ul>
<p>A softer warning sign is a report full of numbers that never mentions a page. Rankings and scores are easy to print. Work is harder to fake: a page was rewritten, an error was fixed, a detail was corrected.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: three proposals compared for a Denver bakery',
      html: `
<p>Here is the method on three screens. Demo Crumb Bakery is a bakery in Denver, Colorado, that does not exist. We invented it, and the three proposals it received, and marked every screen SAMPLE. No real agency is shown.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}asa-desk.webp" alt="Sample proposal comparison for a made-up Denver bakery on a desktop: Google's eight questions down the side and three made-up proposals across the top, each answer marked clear, vague or missing, with a total for each proposal." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}asa-tab.webp" alt="Sample promise check on a tablet: six promises taken from the proposals, each marked keep, ask more or walk away, with the rule behind each mark." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}asa-phone.webp" alt="Sample first-month report on a phone: the work done in four weeks, counted as pages rewritten, details corrected and fixes made, and a starting count of AI answers that name the bakery." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: the same eight questions sent to three proposals, with each answer marked. Middle: the promises in those proposals, checked against the rules. Right: what month one looks like with the partner that showed its work.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}asa-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/ai-seo-agency-usa.mp4" type="video/mp4" />
  </video>
  <figcaption>This 29-second film opens on an AI-made scene: a bakery owner and a consultant look at a tablet on the counter, a ribbon of golden light flows from it out through the door, and people follow it in, while a voice says, "The right partner shows you the work. Then the path to your door appears." Then come the three sample screens. Turn the sound on to hear it.</figcaption>
</figure>
<p>What to notice: the proposal with the lowest total was also the one with the biggest promise. And the first-month report on the phone contains no ranking at all. It lists work, and one honest starting number to measure against later.</p>`,
    },
    {
      id: 'in-writing', toc: 'What to get in writing', h2: 'What should be in writing before you sign?',
      html: `
<p>You do not need a long contract. You need these points on one or two pages.</p>
<ul class="rwx-checks">
<li><strong>The work, not only the goal</strong><span>Which pages, which fixes, how many hours or tasks each month.</span></li>
<li><strong>Who owns what</strong><span>The domain, the website, the content, the Search Console, the analytics and the Business Profile are all in your name. The agency is added as a user.</span></li>
<li><strong>The reports</strong><span>How often, in what form, and from which accounts. You should be able to open the source of every number.</span></li>
<li><strong>The term and the way out</strong><span>How long, how to end it, and what is handed over when you do.</span></li>
<li><strong>The people</strong><span>Who does the work and who you talk to. If parts are passed to another company, it says so.</span></li>
<li><strong>The limits</strong><span>A sentence that no ranking or AI mention is guaranteed. An honest agency adds it without being asked.</span></li>
</ul>
<p>On price, agencies in the US charge in three common ways: a monthly amount, a fixed amount for a project, or by the hour. None is better in itself. Whichever you are offered, tie it to the list of work, so you can see what the money bought at the end of each month.</p>`,
    },
    {
      id: 'first-90-days', toc: 'The first 90 days', h2: 'What should the first 90 days look like?',
      html: `
<p>Search work is slow to show in numbers and quick to show in work. Google's starter guide says of changes to a site: <q>Some changes might take effect in a few hours, others could take several months.</q> So judge the first three months by what was done.</p>
<ol class="rwx-steps">
<li><strong>Weeks 1 and 2: access and a starting point</strong>You add the agency to your accounts. They record where you stand: indexed pages, errors, your details across the web, and a hand count of AI answers that name you.</li>
<li><strong>Weeks 3 and 4: the first fixes</strong>Technical problems first, because nothing else works until pages can be read. You get a list of what was changed.</li>
<li><strong>Month 2: the pages</strong>Your most important pages are rewritten around real questions. You approve each one, because the facts are yours.</li>
<li><strong>Month 3: the first comparison</strong>The same checks as week one, side by side. Some numbers will have moved and some will not. Both are reported.</li>
</ol>
<p>If month three arrives and you cannot name five things that were done, the problem is not patience. It is the partner.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with US businesses',
      html: `
<p>You should hold us to this guide too. Our whole team is in Kochi, Kerala, India, where TechAuditPros works as a software development company, web design company and digital marketing agency. We have no US office, and we say so before anything else. For a business in Denver, Kochi is 12.5 hours ahead in winter and 11.5 in summer, so questions sent in your afternoon are answered by your next morning.</p>
<p>Answering Google's questions for ourselves: we follow the Google Search Essentials. We do not guarantee rankings or AI mentions. Your accounts stay in your name and we work as added users. Every change we make is written in a log you can read, with the reason beside it. Because we also build websites and software, the people who find a technical problem are the people who fix it.</p>
<p>The first step is small. Send us your web address and what you sell, and we reply with what we would check first and what the first month of work would be, in writing.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'The right partner shows you the work. Ask us to show ours.', text: 'Send us your web address and what you sell. You will hear back by email or WhatsApp with what we would look at first.' },

  faq: [
    { q: 'What is an SEO agency?', a: 'An SEO agency is a company you pay to help your website be found in search. The work includes fixing technical problems, writing and improving pages, keeping your business details correct across the web, and reporting what changed. Google lists the usual services on its page about hiring a search professional.' },
    { q: 'What does an AI SEO agency do that an ordinary one does not?', a: 'It also looks after how AI answers treat your business: whether AI search crawlers can read your site, whether your pages answer real questions clearly enough to be quoted, and how often you are named. It should measure this with the generative AI report in your own Search Console and with hand checks.' },
    { q: 'How do I choose an SEO agency?', a: 'Send every candidate the eight questions Google publishes for hiring a search professional, and compare the written replies. Ask to see the exact work planned for the first month. Walk away from guarantees, and choose the plan you can read and check.' },
    { q: 'Can an agency guarantee my business will appear in AI answers?', a: 'No. Nobody outside the AI company controls what an assistant says. Google also states that no one can guarantee a number one ranking on Google. An agency can promise the work it will do and the reports it will send, and that is what you should ask for.' },
    { q: 'How long does it take to see results?', a: 'Work should be visible in the first month: fixes made, pages rewritten, details corrected. Changes in search numbers usually take longer, often months. Judge the first 90 days by the work done and a like-for-like comparison at the end.' },
    { q: 'Does the agency need to be in my city or in the US?', a: 'No, but it must be honest about where it is and show how it learns your area. We are in Kochi, India, and say so plainly. What matters is that your details are checked against the real place and that you can reach a named person.' },
    { q: 'Who should own the website and the accounts?', a: 'You. The domain, the website, the content, the Search Console, the analytics and the Business Profile should all be in your name, with the agency added as a user. Then you can change partners without losing anything.' },
    { q: 'Is Demo Crumb Bakery a real business?', a: 'No. We invented Demo Crumb Bakery and the three proposals for this guide and built the screens ourselves. Each screen carries a SAMPLE label, no real agency is shown, and the numbers are made up to show the method.' },
  ],

  video: {
    name: 'The right partner shows you the work: choosing an AI SEO agency in the US',
    description: 'In 29 seconds: an AI-made scene of a bakery owner and a consultant at a tablet, a ribbon of golden light flowing out of the door and people following it in, with the spoken line "The right partner shows you the work. Then the path to your door appears." Then three sample screens for a made-up Denver bakery: three proposals compared on Google\'s eight questions, a promise check, and a first-month report that lists the work done.',
    src: '/assets/videos/blog/ai-seo-agency-usa.mp4',
    poster: IMG + 'asa-video-poster.jpg',
    duration: 'PT29S',
    uploadDate: '2026-12-12T10:00:00+05:30',
  },

  related: [
    { tag: 'United States', url: '/us/', title: 'TechAuditPros for US businesses' },
    { tag: 'Guide', url: '/blog/ai-search-optimization-usa/', title: 'AI search optimization: a US owner\'s guide' },
    { tag: 'Guide', url: '/blog/llm-seo-usa/', title: 'LLM SEO: how AI crawlers read your website' },
    { tag: 'Service', url: '/us/seo-services/', title: 'SEO, AEO and GEO services for US businesses' },
    { tag: 'Guide', url: '/blog/how-to-qualify-leads-for-seo-agency/', title: 'How to qualify leads for an SEO agency' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
  ],

  sources: [
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Search Central: Search Engine Optimization (SEO) Starter Guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
    { label: 'Google Search Central: Google\'s guide to optimizing for generative AI features on Google Search', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Google Search Central: Google Search\'s guidance on using generative AI content on your website', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
    { label: 'Google Search Central blog: Introducing Search Generative AI performance reports in Search Console', url: 'https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports' },
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en' },
    { label: 'FTC: Consumer Reviews and Testimonials Rule: Questions and Answers', url: 'https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film opens on an AI-made scene. Demo Crumb Bakery and its three proposals are made up; the sample screens were built by us for this guide on 12 December 2026, and no real agency is shown. Google and FTC wording is quoted from the official pages linked above, read on 11 December 2026. This guide is general information, not legal advice.',
};
