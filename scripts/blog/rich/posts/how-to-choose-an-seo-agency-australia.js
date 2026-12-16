'use strict';
// Target: "how to choose an seo agency" (Australia), post 14 of the approved Australia set of 14 (plan approved 10 Dec 2026).
// Angle: a hiring process an owner can run in two weeks: agency, freelancer or in-house; a one-page brief; reading
// three proposals side by side against the same seven lines; reference calls; the contract; giving access safely;
// treating the first month as a trial; when and how to switch.
// Ranking pages read first (14 Dec 2026): agency blogs with lists of 10 to 20 questions to ask, and general
// marketing sites with similar lists. They agree on the questions (who does the work, case studies, link methods,
// lock-in, ownership, no guarantees). Almost all are written by agencies selling the service. None gives the owner
// a brief to send, a way to compare proposals line by line, questions for an agency's own clients, or safe steps
// for giving access.
// What this page adds: a decision table, a brief template, a seven-line comparison, reference-call questions, a
// contract checklist, access steps by account, a day-30 review, Google's hiring advice quoted, three sample screens
// for a made-up Jindabyne ski school and a short story film. No prices of ours, no Australian office claim, no
// agency, directory or tool-vendor names.
// Different from /blog/seo-agency-brisbane/ (local or remote, six checks on the first call, 90 days, fees) and
// /blog/seo-agency-sydney/ (choosing winnable searches, reading a search plan).
const IMG = '/assets/images/blog/how-to-choose-an-seo-agency-australia/';

module.exports = {
  url: '/blog/how-to-choose-an-seo-agency-australia/',
  title: 'How to Choose an SEO Agency in Australia: 2 Weeks | TechAuditPros',
  description: 'How to choose an SEO agency in Australia in two weeks: a one-page brief, comparing proposals line by line, reference calls, the contract and giving access safely.',
  h1: 'How to choose an SEO agency in Australia: a two-week method',
  lede: 'Most guides to choosing an SEO agency are lists of questions written by agencies. The questions are fine. What owners lack is a method: what to send, how to compare what comes back, whom to ring, what to sign and how to hand over the keys without losing them. This guide sets out that method in two weeks, with a brief you can copy and a made-up ski school to show each step.',
  datePublished: '2026-12-14',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'seo',
  catLabel: 'SEO & AI Search',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'How to choose an SEO agency in Australia in two weeks, with a ski instructor standing on a quiet snowy slope at sunrise.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Agency, freelancer or in-house SEO?', 'What should my brief to an SEO agency say?', 'How do I compare SEO proposals?', 'How do I give an agency access safely?'],
  llms: 'a two-week method for choosing an SEO agency in Australia, by a team in Kochi, India with no Australian office: agency, freelancer or in-house compared; a one-page brief with six lines; reading three proposals side by side against seven lines; questions for an agency\'s own clients; what the contract should say; giving access by account without sharing passwords; treating the first month as a trial with a day-30 review; warning signs with Google\'s hiring advice quoted; when and how to switch agencies; three sample screens for a made-up Jindabyne ski school',

  hubPic: { src: IMG + 'hcsa-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'hcsa-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a ski instructor standing on a quiet groomed slope at sunrise among snow gums, skis on his shoulder, looking out over the mountains.',
    caption: 'An AI-made picture of the idea behind this guide: choose carefully once, and the busy days take care of themselves. Scroll down for the sample screens and a short film.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Choose an SEO agency with a short, written process rather than a sales call. Send three agencies the same one-page brief. Compare their proposals on the same seven lines: your goal, the first searches and why, your busy season, the first thirty days in jobs, how results are counted, terms, and references. Ring two of the chosen agency's clients. Sign monthly terms that leave you owning every account, give access as a manager rather than sharing passwords, and judge the first month by whether the listed jobs were done.</p>`,

  sections: [
    {
      id: 'the-method', toc: 'The method', h2: 'What is the best way to choose an SEO agency?',
      html: `
<p>The common way is to search, ring the first few names, and pick the one whose sales person sounds most confident. It works sometimes, by luck. The trouble is that confidence on a call and care in the work are different skills.</p>
<p>A better way takes about two weeks and an hour or two of your time.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>When</th><th>Step</th><th>You finish with</th></tr></thead>
<tbody>
<tr><td>Day 1</td><td>Decide: agency, freelancer or in-house</td><td>The kind of help you are looking for</td></tr>
<tr><td>Day 2</td><td>Write a one-page brief</td><td>The same question for everyone</td></tr>
<tr><td>Days 3 to 4</td><td>Shortlist three and send the brief</td><td>Three proposals on the way</td></tr>
<tr><td>Days 5 to 9</td><td>Read the proposals on the same seven lines</td><td>A clear first choice</td></tr>
<tr><td>Days 10 to 11</td><td>Ring two of that agency's clients</td><td>Evidence from people with nothing to sell</td></tr>
<tr><td>Days 12 to 14</td><td>Agree the contract and give access safely</td><td>A first month that starts properly</td></tr>
</tbody>
</table>
</div>
<p>The point of the method is fairness. Every agency answers the same question, and you judge every answer the same way. The best one stands out without anyone having to sell it.</p>`,
    },
    {
      id: 'agency-or-not', toc: 'Agency, freelancer or in-house?', h2: 'Should you hire an agency, a freelancer or someone in-house?',
      html: `
<p>Before choosing an agency, check that an agency is what you need. Each option suits a different business.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Option</th><th>Suits</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>Agency</td><td>Businesses that want several skills at once: technical repairs, writing, profile care, reporting, often web work too</td><td>Who actually does your work, and whether a small account gets attention</td></tr>
<tr><td>Freelancer</td><td>Small, focused jobs, or a business that wants one person who knows it well</td><td>What happens when they are ill, busy or move on; whether they cover the technical side</td></tr>
<tr><td>In-house</td><td>Larger businesses with steady, year-round work for a full-time person</td><td>Cost of a salary, and one person rarely has every skill</td></tr>
<tr><td>Do it yourself, with help</td><td>Owners with time who want to learn, plus a few hours of expert advice</td><td>Time taken from running the business</td></tr>
</tbody>
</table>
</div>
<p>Google's own guide on hiring help lists the kinds of service an SEO may offer, from <q>Review of your site content or structure</q> to <q>SEO training</q>. Training is worth noting: some businesses are best served by an agency that teaches them to do the routine jobs and handles only the technical ones.</p>
<p>If an agency is right, go on to the brief.</p>`,
    },
    {
      id: 'brief', toc: 'Write a brief', h2: 'What should a brief to an SEO agency say?',
      html: `
<p>One page, six lines. The brief is the most useful hour you will spend, because it turns a sales conversation into a fair comparison.</p>
<ol class="rwx-steps">
<li><strong>Who you are.</strong> What you do, where, and for whom, in two sentences.</li>
<li><strong>Your goal.</strong> One outcome you can count, such as more bookings for a particular service, or more enquiries from a particular area.</li>
<li><strong>What works now.</strong> Where your customers come from today. Agencies should build on it, not replace it.</li>
<li><strong>What does not.</strong> The gap you want closed, in plain words.</li>
<li><strong>What you can give.</strong> Photos, an hour a week, access to your booking system, customer questions. This tells the agency what it can build with.</li>
<li><strong>What you want back.</strong> Ask for the same things from everyone: the first searches and why, the first thirty days as a list of jobs, how they will count results, their terms, and two client references.</li>
</ol>
<p>Mention your season if you have one. Many Australian businesses do: ski fields in winter, beaches and tourism in summer, trades before Christmas, accountants before the end of the financial year on 30 June. An agency that plans around your season in its first reply has read your brief.</p>
<p class="rwx-hint">Send the brief to all three agencies on the same day, with the same deadline. A week is fair.</p>`,
    },
    {
      id: 'compare', toc: 'Compare proposals', h2: 'How do you compare SEO proposals?',
      html: `
<p>Lay the three proposals side by side and read each one against the same seven lines. Do not start with the price or the design of the document. Start with whether they answered you.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Line</th><th>A strong proposal</th><th>A weak one</th></tr></thead>
<tbody>
<tr><td>1. Your goal</td><td>Repeats it in your words and builds on it</td><td>A template that could be about any business</td></tr>
<tr><td>2. First searches</td><td>A handful, each with a reason</td><td>Hundreds of keywords, or none</td></tr>
<tr><td>3. Your season</td><td>Work timed to be ready before it</td><td>Not mentioned</td></tr>
<tr><td>4. The first thirty days</td><td>A list of jobs you could check</td><td>A word like "onboarding" or "strategy phase"</td></tr>
<tr><td>5. Counting results</td><td>Calls, enquiries or bookings by search</td><td>Rankings and traffic only</td></tr>
<tr><td>6. Terms</td><td>Monthly, or short notice, clearly stated</td><td>A long lock-in without a reason</td></tr>
<tr><td>7. References</td><td>Names offered without being chased</td><td>"Confidential", or none</td></tr>
</tbody>
</table>
</div>
<p>Count the lines each proposal meets. Then, and only then, look at the price. Compare what each fee buys, in jobs or hours. Two proposals at a similar price can differ greatly in the work they include.</p>
<p>Google's guide suggests a question that fits this stage well: <q>Will you share with me all the changes you make to my site, and provide detailed information about your recommendations and the reasoning behind them?</q> A proposal that already shows its reasoning has answered it before you asked.</p>`,
    },
    {
      id: 'references', toc: 'Ring their clients', h2: 'What should you ask an agency\'s clients?',
      html: `
<p>Reference calls are the step most owners skip, and the most revealing. Clients have nothing to sell you. Ask the agency for two, ideally one in a business like yours, and ring them for ten minutes each.</p>
<ul class="rwx-checks">
<li><strong>How long have you worked with them?</strong><span>A long relationship says more than a glowing short one.</span></li>
<li><strong>Who do you deal with day to day?</strong><span>Check it is the person you were promised, not a sales contact.</span></li>
<li><strong>What did they do in the first month?</strong><span>Listen for specific jobs. Vague memories suggest vague work.</span></li>
<li><strong>How do they report, and do you understand it?</strong><span>A client who cannot explain their own report has been given the wrong one.</span></li>
<li><strong>What happened when something went wrong?</strong><span>Every agency makes mistakes. You want to hear how they owned it.</span></li>
<li><strong>Would you hire them again?</strong><span>Pause and tone matter as much as the words.</span></li>
</ul>
<p>Google's own list includes a question worth asking the agency before these calls: <q>Can you show me examples of your previous work and share some success stories?</q> The reference call is how you check that the stories are true.</p>`,
    },
    {
      id: 'see-it', toc: 'See a sample', h2: 'See it: a Jindabyne ski school runs the method',
      html: `
<p>Here is the method on three screens. Demo Snowgum Ski School is a made-up ski school in Jindabyne, in the Snowy Mountains of New South Wales. It does not exist. We invented it, its details are made up to show the method, and every screen is marked SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}hcsa-desk.webp" alt="Sample comparison for a made-up Jindabyne ski school on a desktop: three agency proposals read against the same seven lines, from the goal to references, with one meeting all seven, one meeting five and one meeting one." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}hcsa-tab.webp" alt="Sample one-page brief for the made-up ski school on a tablet: who we are, goal, what works now, what does not, what we can give, and what we would like each agency to send back." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}hcsa-phone.webp" alt="Sample contract checklist for the made-up ski school on a phone: seven items such as work listed as jobs, monthly terms, ownership and manager access, six ticked and one waiting." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: three proposals read against the same seven lines. Middle: the one-page brief they all received. Right: the contract checklist before signing.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}hcsa-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/how-to-choose-an-seo-agency-australia.mp4" type="video/mp4" />
  </video>
  <figcaption>This 42-second film is a short story told in AI-made pictures and music: a ski instructor waits on a quiet slope at dawn, Maya and Leo plan a winter trip for her young nephew, and soon he is skiing down through the snow gums with his arms out wide. It ends with three sample screens of the work behind a season like that. Turn the sound on to hear it.</figcaption>
</figure>
<p>Look at line three on the first screen. The school's bookings depend on families who plan in autumn, months before the snow. Only one agency noticed and promised pages live by April. That single line told the owner more than the rest of the proposals put together.</p>`,
    },
    {
      id: 'contract', toc: 'The contract', h2: 'What should an SEO contract include?',
      html: `
<p>Read any contract in full, and ask an adviser if anything is unclear; this is a checklist, not legal advice. These are the lines worth finding before you sign.</p>
<ul class="rwx-checks">
<li><strong>The work, as jobs</strong><span>The first thirty days attached as a list, and a monthly scope after that.</span></li>
<li><strong>Terms and notice</strong><span>Monthly, or a short notice period, either way.</span></li>
<li><strong>Ownership</strong><span>Your website, pages, photos, Business Profile and every account remain yours, during and after.</span></li>
<li><strong>Access</strong><span>The agency works as a manager or user on your accounts, not as the owner.</span></li>
<li><strong>Reporting</strong><span>What the monthly report will contain and when it arrives.</span></li>
<li><strong>No promised ranking</strong><span>Effort and reporting can be promised. Positions cannot.</span></li>
<li><strong>Handover</strong><span>What the agency gives you if you part ways: logins removed cleanly, a record of work done, files returned.</span></li>
</ul>
<p>If a clause asks you to let the agency own your profile, your domain or your content, stop there. Nothing about good SEO requires it.</p>`,
    },
    {
      id: 'access', toc: 'Give access safely', h2: 'How do you give an SEO agency access safely?',
      html: `
<p>Never send passwords. Almost every system an agency needs lets you add a person with their own login, and remove them later with one click.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th>Account</th><th>How to give access</th><th>Keep for yourself</th></tr></thead>
<tbody>
<tr><td>Google Business Profile</td><td>Add the agency as a manager</td><td>The owner role</td></tr>
<tr><td>Search Console</td><td>Add the agency as a user</td><td>Owner access, with your own login</td></tr>
<tr><td>Analytics</td><td>Add the agency with the role it needs</td><td>The administrator role</td></tr>
<tr><td>Website</td><td>Create a separate login for the agency</td><td>Your own administrator account</td></tr>
<tr><td>Domain and hosting</td><td>Usually not needed; share only for a specific job</td><td>The account itself, always in your name</td></tr>
</tbody>
</table>
</div>
<p>Write down what you gave and when. If you part ways, remove each login the same day. This takes ten minutes and protects years of work.</p>
<p class="rwx-hint">The domain matters most. If your web address is registered in an agency's name, ask for it to be moved into yours, whatever else you decide.</p>`,
    },
    {
      id: 'first-month', toc: 'The first month', h2: 'How do you judge the first month?',
      html: `
<p>Treat the first month as a trial. On day thirty, sit down with the list of jobs from the proposal and the agency's first report.</p>
<ol class="rwx-steps">
<li><strong>Were the listed jobs done?</strong> Tick each one. Most should be finished; any that are not should come with a reason.</li>
<li><strong>Can you see the changes?</strong> Open your profile and website on your phone. Correct hours, working buttons and fixed pages are visible.</li>
<li><strong>Did you understand the report?</strong> If not, say so. A good agency rewrites it in plainer words.</li>
<li><strong>Did they ask good questions?</strong> An agency learning your business asks a lot in month one.</li>
<li><strong>Is the next month planned?</strong> A short list of next jobs, tied to your goal.</li>
</ol>
<p>Do not judge the first month by rankings or sales. Search work takes longer than thirty days to show in those. Judge it by care and follow-through, which show straight away. For what the following months should hold, see our guide to <a href="/blog/seo-agency-brisbane/">choosing an SEO agency in Brisbane</a>, which sets out a 90-day plan.</p>`,
    },
    {
      id: 'warning-signs', toc: 'Warning signs', h2: 'What are the warning signs when hiring an SEO agency?',
      html: `
<p>Most agencies are honest. A few habits, though, should make you slow down.</p>
<ul class="rwx-checks">
<li><strong>A guaranteed position</strong><span>Google says plainly: <q>No one can guarantee a #1 ranking on Google.</q></span></li>
<li><strong>A cold email about errors on your site</strong><span>Google advises caution with firms that contact you out of the blue.</span></li>
<li><strong>Secret methods</strong><span>Good work can be explained. If an agency will not say what it does, assume you would not like the answer.</span></li>
<li><strong>Accounts in their name</strong><span>Your profile, domain or analytics owned by the agency ties you to it.</span></li>
<li><strong>Links sold in bulk</strong><span>Packages of hundreds of links tend to come from sites nobody reads, and they can do harm.</span></li>
<li><strong>Reports with no plain summary</strong><span>Forty pages of charts and no sentence saying what happened is a report designed not to be read.</span></li>
</ul>
<p>If the agency talks mainly about AI search, run the week-long test in our guide to <a href="/blog/ai-seo-agency-australia/">choosing an AI SEO agency in Australia</a> before you sign. And if your market is crowded, our guide to <a href="/blog/seo-agency-sydney/">SEO in Sydney</a> shows how to check whether an agency's search plan makes sense.</p>`,
    },
    {
      id: 'switching', toc: 'Switching agencies', h2: 'When and how should you change SEO agencies?',
      html: `
<p>Change when the work stops matching the promise, not when one month is quiet. Three signs are enough: listed jobs left undone for two months running, reports you still cannot understand after asking, and questions that go unanswered for days.</p>
<p>When you decide, do it cleanly. Give notice in writing as the contract says. Ask for the handover: a record of work done, any files and pages they created, and confirmation that their logins are removed. Remove their access yourself as well, account by account, from the list you kept. Then run this method again, with one advantage: you now know exactly what to ask for.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How TechAuditPros works with Australian businesses',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We do not have an Australian office; we work with Australian businesses online, by video call, WhatsApp and email. Eastern Australia is four and a half hours ahead of India, or five and a half during daylight saving in the states that use it, so your afternoon is our morning.</p>
<p>Send us your brief and judge us by this method. We reply to the six lines in your words, name our first searches and why, list the first thirty days as jobs, explain how we will count results, offer monthly terms and work as a manager on accounts that stay in your name. Because we also build websites, the same team can repair and write the pages. More detail is on our <a href="/seo-aeo-geo/">SEO, AEO and GEO page</a> and our page for <a href="/au/">Australian businesses</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'The right partner makes every season easier. Send us your brief, and judge our answer line by line.', text: 'Tell us your business name, your goal and your busy season. We will reply by email or WhatsApp with our first searches and the first thirty days as a list of jobs.' },

  faq: [
    { q: 'How do I choose a good SEO agency in Australia?', a: 'Send three agencies the same one-page brief, compare their proposals on the same seven lines, ring two clients of the one you prefer, and sign monthly terms that leave you owning every account. Judge the first month by whether the listed jobs were done.' },
    { q: 'What should I include in an SEO brief?', a: 'Who you are, your goal, what works now, what does not, what you can give the agency, and what you want back: first searches and why, the first thirty days as jobs, how results will be counted, terms and two references.' },
    { q: 'Should I hire an SEO agency or a freelancer?', a: 'An agency suits businesses that need several skills at once, such as technical repairs, writing and reporting. A freelancer suits smaller, focused work. Ask either one who does the work and what happens if that person is away.' },
    { q: 'Is it safe to give an SEO agency my passwords?', a: 'You should not need to. Add the agency as a manager or user on your Business Profile, Search Console, analytics and website, and keep the owner roles yourself. You can then remove their access at any time.' },
    { q: 'How long should an SEO contract be?', a: 'Monthly terms with a short notice period are common and fair. A longer fixed term should come with a clear reason and a way out if the agreed work is not done.' },
    { q: 'How soon should I see results from an SEO agency?', a: 'In the first month you should see the agreed jobs done and visible changes on your profile and website. Rankings and sales take longer. Nobody can promise a position, so judge progress by work done and enquiries over a few months.' },
    { q: 'Is Demo Snowgum Ski School a real business?', a: 'No. We invented Demo Snowgum Ski School for this guide and built the screens ourselves. Each screen carries a SAMPLE label, and the three agencies in the comparison are made up as well.' },
  ],

  video: {
    name: 'Be found first: a short story for Australian business owners',
    description: 'In 42 seconds, told in AI-made pictures and music: a ski instructor waits on a quiet slope at dawn, Maya and Leo plan a winter trip for her young nephew on a laptop, and soon he is skiing down through the snow gums with his arms out wide. On-screen words: "Some mornings, the slopes are quiet. Then someone plans their trip. And they find you first. Be found first." Three sample screens of the work follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/how-to-choose-an-seo-agency-australia.mp4',
    poster: IMG + 'hcsa-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-14T18:00:00+05:30',
  },

  related: [
    { tag: 'Australia', url: '/au/', title: 'TechAuditPros for Australian businesses' },
    { tag: 'Guide', url: '/blog/seo-agency-brisbane/', title: 'SEO agency Brisbane: local office or remote team, and how to choose' },
    { tag: 'Guide', url: '/blog/seo-agency-sydney/', title: 'SEO agency Sydney: choose the searches you can win, then the agency' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-australia/', title: 'AI SEO agency in Australia: ask for proof before you pay' },
    { tag: 'Guide', url: '/blog/local-seo-services-australia/', title: 'Local SEO services in Australia: the twelve jobs, and who should do each one' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
  ],

  sources: [
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177?hl=en' },
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one, and the film is made from AI-made pictures. Its music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo Snowgum Ski School and the three agencies on its screens are made up, and the screens are samples we built. Quotations from Google were checked against the linked pages in December 2026. This guide is not legal advice. We are in Kochi, India and say so plainly; nothing here is a promise of a ranking.',
};
