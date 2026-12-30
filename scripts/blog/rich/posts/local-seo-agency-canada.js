'use strict';
// Target: "local seo agency" in Canada (1,600 searches a month, difficulty 23) from the owner's keyword research.
// Own-site check 30 Dec 2026: on 28 Dec this phrase had been folded into /blog/local-seo-canada/ (a guide to the map results) and
// /ca/seo-services/ (the service page). Search Console, 3 months, Canada, queries containing "local seo": 3 showings, position 52.
// So no page of ours holds the hiring question. This page answers it, and links to the other two for the rest.
// Shape of its own, unlike the US guide (seven questions) and the UK guide (eight rules before you sign): it starts from the
// owner's real question, "do I need one at all?", with an hours calculator built on our own planning figures, then reads a fair
// quote line by line, gives Google's own advice on third parties, and a time table for all Canadian time zones against Kochi.
// No prices, no competitor names. Every line in quotation marks was read at Google's Business Profile Help pages on 30 Dec 2026
// (notes in tap-blog-kit/ca10/src: thirdparty.txt, perf.txt).
// Five pictures, no film, rule 8 style: candid and ordinary, nobody looks at the camera. Example business: a heating and plumbing
// company in Calgary with an office, a dispatcher and service vans (reference photos of Canadian heating companies looked at first).
const IMG = '/assets/images/blog/local-seo-agency-canada/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}lac-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const TOOL = `
<style>
.lac-t{ margin:22px 0 10px; border:1.5px solid #d5dbe3; border-radius:16px; background:#fff; overflow:hidden; }
.lac-f{ display:grid; grid-template-columns:1fr 1fr; gap:14px 18px; padding:18px 16px; }
.lac-f label{ display:block; color:#0B2036; font-weight:700; line-height:1.35; }
.lac-f input[type=number]{ display:block; width:100%; min-height:48px; margin-top:6px; padding:8px 12px; border:1.5px solid #b9c3cf; border-radius:10px; font:inherit; font-weight:600; color:#0B2036; background:#fff; box-sizing:border-box; }
.lac-f input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.lac-f .lac-ck{ display:flex; align-items:center; gap:12px; min-height:48px; cursor:pointer; }
.lac-f .lac-ck input{ flex:0 0 auto; width:24px; height:24px; accent-color:#D9531E; cursor:pointer; }
.lac-r{ margin:0; padding:18px; background:#0E3350; color:#dbe6ef; line-height:1.5; }
.lac-r b{ display:block; font-size:1.3rem; line-height:1.3; color:#fff; }
.lac-r span{ display:block; margin-top:8px; }
.lac-us{ margin:20px 0; padding:13px 16px; border-left:4px solid #D9531E; border-radius:0 10px 10px 0; background:#FDF3EE; color:#22364a; line-height:1.55; }
@media (max-width:640px){ .lac-f{ grid-template-columns:1fr; } }
</style>
<div class="lac-t">
<div class="lac-f">
<label for="lac-loc">Locations with their own Business Profile<input type="number" id="lac-loc" min="1" max="50" step="1" value="1" inputmode="numeric" /></label>
<label for="lac-rev">New reviews in a month<input type="number" id="lac-rev" min="0" max="500" step="1" value="4" inputmode="numeric" /></label>
<label for="lac-post">Updates or photos you want posted in a month<input type="number" id="lac-post" min="0" max="60" step="1" value="4" inputmode="numeric" /></label>
<label class="lac-ck" for="lac-fr"><input type="checkbox" id="lac-fr" /> We publish in French as well as English</label>
</div>
<div class="lac-r" id="lac-r" aria-live="polite"></div>
</div>
<script>
(function () {
  var r = document.getElementById('lac-r');
  function num(id, lo, hi) { var v = parseInt(document.getElementById(id).value, 10); if (isNaN(v) || v < lo) v = lo; if (v > hi) v = hi; return v; }
  function run() {
    var L = num('lac-loc', 1, 50), R = num('lac-rev', 0, 500), P = num('lac-post', 0, 60), fr = document.getElementById('lac-fr').checked;
    var mins = L * 120 + R * 5 + P * 20;
    if (fr) mins = mins * 1.5;
    var h = Math.round(mins / 6) / 10;
    var parts = L * 2 + ' for the monthly checks, ' + (Math.round(R * 5 / 6) / 10) + ' for review replies, ' + (Math.round(P * 20 / 6) / 10) + ' for posts' + (fr ? ', and half as much again for French' : '') + '.';
    var tip;
    if (h < 5) tip = 'One person can do this in house. Hire an agency only if nobody will own the job.';
    else if (h <= 15) tip = 'A real part-time job. An agency makes sense if no one on your staff has these hours every month.';
    else tip = 'More than two working days a month. That is a clear case for an agency or a trained member of staff.';
    r.innerHTML = '<b>About ' + h + ' hours a month.</b><span>In hours: ' + parts + '</span><span>' + tip + '</span>';
  }
  ['lac-loc', 'lac-rev', 'lac-post'].forEach(function (id) { document.getElementById(id).addEventListener('input', run); });
  document.getElementById('lac-fr').addEventListener('change', run);
  run();
})();
</script>
`;

const US = (s) => `<p class="lac-us"><strong>With us:</strong> ${s}</p>`;

module.exports = {
  url: '/blog/local-seo-agency-canada/',
  title: 'Local SEO Agency in Canada: Try 2 Weeks of Real Work First',
  description: 'Do you need a local SEO agency in Canada? Count the hours, then read a fair quote line by line. Try 2 weeks of real SEO work first.',
  h1: 'Local SEO agency in Canada: do you need one, and what should a fair quote say?',
  lede: 'Most pages about local SEO agencies in Canada are lists of agencies. This one starts a step earlier, with the question an owner really has: is this a job for an outside agency at all, or for somebody on my own staff? The answer is a number of hours, and you can work it out below. After that come a fair quote read line by line, Google\'s own advice on letting a third party manage your profile, and an honest word on whether the agency has to be in your city.',
  datePublished: '2026-12-30',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Local SEO agency in Canada: the owner of a heating and plumbing company in Calgary goes through the day\'s schedule with her dispatcher, white service vans in the snow outside the window.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What does a local SEO agency do?', 'Do I need a local SEO agency?', 'Who should own my Google Business Profile?', 'Must the agency be in my city?'],
  llms: 'How to decide on a local SEO agency in Canada. A local SEO agency keeps a business visible in Google Search and Maps for nearby searches: the Google Business Profile, listings, reviews and location pages. The guide has an hours calculator built on TechAuditPros planning figures (about 2 hours a month for each location for checks, 5 minutes for each review reply, 20 minutes for each post, half as much again for French): under 5 hours a month one person can do it in house, 5 to 15 hours is a part-time job, over 15 hours is a clear case for an agency. A fair quote names each location, says the owner keeps ownership of the Business Profile, lists the monthly jobs with counts, names the languages, forbids bought or rewarded reviews, reports the profile\'s own numbers (views, searches, calls, direction requests, website clicks) and states the price in Canadian dollars with the way to stop. Google\'s advice on third parties: they cannot promise or directly influence a ranking, the owner has the right to know the profile\'s performance, only profile owners control access, work with one third party at a time, and get the agreement in writing. The agency does not have to be in the same city; the guide gives the time gap between each Canadian time zone and Kochi, India.',

  hubPic: { src: IMG + 'lac-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'lac-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of the owner of a heating and plumbing company in Calgary standing at a desk with her dispatcher, reading the day\'s paper schedule, white service vans standing in the snow outside the window.',
    caption: 'An AI-made picture. Vans, staff and a full schedule. The question in the office: who looks after how the company is found?' },

  answerHtml: `
<p><span class="tag">Short answer</span> A local SEO agency keeps your business visible when people nearby search on Google Search and Google Maps. It looks after your Google Business Profile, your listings, your reviews and the location pages on your website. You need one when that work takes more hours a month than anyone on your staff can give. By our planning figures, one location needs under five hours a month. Google's own advice is short: you have the right to see your profile's numbers, nobody can promise a ranking, and the agreement belongs in writing.</p>`,

  sections: [
    { id: 'does', toc: 'What it does', h2: 'What a local SEO agency does, job by job', html: `
<p>Local SEO sounds large. In practice it is a short list of small jobs that have to be done every week and every month, without gaps. Here they are, with the time we allow for each when we plan the work. These are our own planning figures, not a standard: your business may be quicker or slower.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">The job</th><th scope="col">Our planning figure</th></tr></thead>
<tbody>
<tr><th scope="row">Check hours, phone number, services and holiday hours on the Business Profile</th><td>10 minutes a week for each location</td></tr>
<tr><th scope="row">Reply to a new review</th><td>5 minutes each</td></tr>
<tr><th scope="row">Post an update or new photos</th><td>20 minutes each</td></tr>
<tr><th scope="row">Check the name, address and postal code on other listings</th><td>30 minutes a month for each location</td></tr>
<tr><th scope="row">Keep the location page on your website current</th><td>30 minutes a month for each location</td></tr>
<tr><th scope="row">Read the profile's performance numbers and decide what to change</th><td>20 minutes a month for each location</td></tr>
<tr><th scope="row">Do all of it in French as well</th><td>Half as much again</td></tr>
</tbody></table></div>
<p>The first weeks are heavier, because old mistakes have to be found and corrected. After that the list above is the job. What decides the map results themselves is set out in our guide to <a href="/blog/local-seo-canada/">local SEO in Canada</a>.</p>
${fig(2, 'AI-made picture of a technician from the heating company in a plain dark work jacket and a toque carrying a toolbox up the snowy front steps of a suburban house, the homeowner holding the door open and a plain white van at the curb.', 'What the small jobs are for: on a cold morning, the house nearby finds this company and not another one.')}
${US('you see the list of jobs and the count for each before any work starts.')}` },

    { id: 'hours', toc: 'Count the hours', h2: 'Do you need a local SEO agency? Count the hours', html: `
<p>Put your own numbers in. The result is the time the steady monthly work takes, using the planning figures from the table above.</p>
${TOOL}
<p><strong>How to read it.</strong> Under five hours a month is a task for one careful person on your staff, if somebody truly owns it. Between five and fifteen hours it is a part-time job, and in most companies nobody has those hours to spare every month. Above fifteen hours it is more than two working days a month. The figure does not include the heavier first weeks, new pages for the website, or advertising, which is a different service.</p>
<p>The real risk is not the hours. It is the gap: the month when the person who did it was busy, the holiday hours stayed wrong, and three reviews went unanswered. An agency is worth paying for when it closes that gap.</p>
${US('if the count says you can do it in house, we tell you so on the first call.')}` },

    { id: 'quote', toc: 'A fair quote', h2: 'What a fair quote from a local SEO agency says, line by line', html: `
<p>Ask every agency for its offer in writing, and read it against this table. The middle column is what a clear quote says. The right-hand column is the wording that should make you ask again.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">The line</th><th scope="col">What it should say</th><th scope="col">Ask again if it says</th></tr></thead>
<tbody>
<tr><th scope="row">Locations</th><td class="us">Each location named, with its address or service area</td><td>"All locations", with no list</td></tr>
<tr><th scope="row">The Business Profile</th><td class="us">You are the owner. The agency is added as a manager</td><td>The agency creates or keeps the profile in its own account</td></tr>
<tr><th scope="row">Monthly jobs</th><td class="us">Named jobs with a count: replies, posts, checks</td><td>"Ongoing optimisation"</td></tr>
<tr><th scope="row">Languages</th><td class="us">English, French or both, and who writes the French</td><td>French "included", with no writer named</td></tr>
<tr><th scope="row">Reviews</th><td class="us">Replies written in your name. No bought or rewarded reviews</td><td>A promised number of new five-star reviews</td></tr>
<tr><th scope="row">Reporting</th><td class="us">The profile's own numbers: views, searches, calls, direction requests and website clicks</td><td>Positions for phrases you have never heard a customer use</td></tr>
<tr><th scope="row">Price and term</th><td class="us">A monthly price in Canadian dollars, the taxes, and how you stop</td><td>A long fixed term, or a price "to be confirmed"</td></tr>
</tbody></table></div>
<p>The reporting line uses Google's own measures. A Business Profile shows how many people viewed it, the search terms they used, and how many asked for directions, pressed the call button or clicked through to the website. Those numbers sit in your own account, so you can check any report against them. On reviews, Canada has its own rules: our guide to choosing an <a href="/blog/seo-company-canada/">SEO company in Canada</a> covers them.</p>
${fig(4, 'AI-made picture of the owner of the heating company standing in the van yard at dusk, leaning against a plain white van and typing a message on her phone, technicians loading pipes into another van behind her.', 'A question about one line of the quote, sent as a message from the yard. A clear quote can be read and answered like this.')}
${US('the monthly price for Canada is published, and you can stop any month.')}` },

    { id: 'google-says', toc: "Google's advice", h2: "Google's own advice on letting a third party manage your profile", html: `
<p>Google has a help page for owners who are thinking of paying someone to manage their Business Profile. It notes that the profile itself "can be used at no charge", and that third parties often charge a fee to manage it. Five of its points belong in every owner's head. The words in quotation marks are Google's.</p>
<ol class="rwx-steps">
<li><strong>Nobody can sell you a position.</strong> Third parties "can't promise nor directly influence your business's ranking on Google Search or Maps through any special means".</li>
<li><strong>The numbers are yours.</strong> "You have the right to know your profile's performance".</li>
<li><strong>The keys are yours.</strong> "Only profile owners can control who has access and can update permissions at any time." A third party cannot remove your business from Google.</li>
<li><strong>One at a time.</strong> Google advises you to "Work with one third party at a time", because your business can only appear once on Google and two firms cannot be compared side by side.</li>
<li><strong>In writing.</strong> Before you agree, "get an official copy of your agreement that clearly details the services and their costs".</li>
</ol>
<p>The same page adds a line many owners miss: it "doesn't take long to understand how Business Profile works". An hour spent learning the basics makes you a far harder customer to mislead.</p>
${US('your Business Profile, Search Console and Analytics stay in your name, and we are added as users.')}` },

    { id: 'distance', toc: 'Near or far', h2: 'An agency in your city, or one elsewhere?', html: `
<p>The jobs in the first table are done on a screen: the profile, the listings, the website pages, the replies. None of them needs somebody in your city. Two things do. If you want an agency to take photographs at your premises, or you only trust people you have met in person, choose a local one. That is a fair reason, and we would say so.</p>
<p>For everything else, what matters is whether the calls fit into your day. We are in Kochi, India, so here is the arithmetic for every Canadian time zone.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">Your time zone</th><th scope="col">Kochi is ahead by</th><th scope="col">9:00 am for you, in winter</th></tr></thead>
<tbody>
<tr><th scope="row">Newfoundland (St. John's)</th><td>9 hours in winter, 8 in summer</td><td>6:00 pm in Kochi</td></tr>
<tr><th scope="row">Atlantic (Halifax)</th><td>9.5 hours in winter, 8.5 in summer</td><td>6:30 pm in Kochi</td></tr>
<tr><th scope="row">Eastern (Toronto, Ottawa, Montreal)</th><td>10.5 hours in winter, 9.5 in summer</td><td>7:30 pm in Kochi</td></tr>
<tr><th scope="row">Central (Winnipeg)</th><td>11.5 hours in winter, 10.5 in summer</td><td>8:30 pm in Kochi</td></tr>
<tr><th scope="row">Saskatchewan (Regina, Saskatoon)</th><td>11.5 hours all year</td><td>8:30 pm in Kochi</td></tr>
<tr><th scope="row">Mountain (Calgary, Edmonton)</th><td>12.5 hours in winter, 11.5 in summer</td><td>9:30 pm in Kochi</td></tr>
<tr><th scope="row">British Columbia (Vancouver)</th><td>12.5 hours all year</td><td>9:30 pm in Kochi</td></tr>
</tbody></table></div>
<p>So the overlap is your morning and our evening. Between calls, the work is written down: messages and email do not need both sides awake at once.</p>
${fig(3, 'AI-made picture of the owner of the heating company sitting in her plain office and talking on her phone, a notebook open on the desk and a wall map of the city with coloured pins behind her.', 'A morning call from Calgary. In Kochi it is evening, and the notes from the call are on her desk the next day.')}
${US('we have no office in Canada, and we say so before you ask.')}` },

    { id: 'first-month', toc: 'The first 30 days', h2: 'What the first 30 days with a local SEO agency should look like', html: `
<p>Whoever you hire, the first month has a shape. If the first report does not show something like this, ask why.</p>
<ol class="rwx-steps">
<li><strong>Week 1: access and a starting line.</strong> You add the agency to your profile as a manager. It writes down today's numbers, so later reports have something to be compared with.</li>
<li><strong>Week 2: the facts.</strong> Name, address, postal code, phone number, hours, services and service areas are checked and corrected, on the profile and on the website.</li>
<li><strong>Week 3: the other listings and the location page.</strong> The same facts are made to match wherever your business is listed, and each location gets a clear page on your site.</li>
<li><strong>Week 4: the first report.</strong> A page or two, in plain words, with the profile's own numbers and a list of what was changed.</li>
</ol>
<p>Rankings in the map results move slowly and depend on things no agency controls, such as how far the searcher is from you. The work, though, can be shown from the first week.</p>
${US('the first two weeks are real work on your own site, up to 3 pages and 5 backlinks, before you decide anything.')}` },

    { id: 'our-work', toc: 'How we work', h2: 'Local SEO for Canadian businesses: how TechAuditPros works', html: `
<p>We are TechAuditPros, a small team in Kochi, Kerala, India. Whoever speaks with you on the first call is also the person doing the work afterwards. Canadian businesses reach us online: a video call when something has to be decided, WhatsApp and email for everything in between.</p>
<ol class="rwx-steps">
<li><strong>First, half an hour on a call.</strong> Your town, what you sell, how many locations you have.</li>
<li><strong>Next, a two-week trial of real work.</strong> Its terms are set out on our <a href="/seo-free-trial/">trial page</a>.</li>
<li><strong>After that, one month at a time.</strong> Our page for <a href="/ca/seo-services/">local SEO services in Canada</a> describes the work, <a href="/ca/seo-pricing/">the Canadian price page</a> gives the price, and you are free to stop after any month.</li>
<li><strong>Nothing changes hands.</strong> Your accounts stay in your name, and we are added as users.</li>
</ol>
<p>Websites and business software come from this team too, which means a location page that has to be rebuilt is not handed to somebody else. What we are after is a long partnership: steady weekly work from us, a phone that rings more often for you, and growth on both sides.</p>
${fig(5, 'AI-made picture of the owner and her dispatcher sitting together at a desk on a laptop video call split into four squares, three members of our team each at their own desk and the two of them in the fourth square.', 'The monthly call: the owner, her dispatcher and our team, going through the numbers from her own profile.')}
{{CTA}}` },
  ],

  cta: { title: 'Tell us your town, your trade and how many locations you run.', text: 'A short note will do. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What does a local SEO agency do?', a: 'It keeps a business visible for nearby searches on Google Search and Google Maps. The steady work is small and regular: keeping the Google Business Profile correct, replying to reviews, posting updates, keeping other listings and the location pages on the website consistent, and reading the profile\'s numbers.' },
    { q: 'Do I need a local SEO agency, or can I do it myself?', a: 'Count the hours. By our planning figures one location needs under five hours a month, which one careful person can do in house. Several locations, many reviews or two languages can take fifteen hours or more, and that is a clear case for an agency or a trained member of staff.' },
    { q: 'Can a local SEO agency guarantee a place in the map results?', a: 'No. Google says third parties cannot promise nor directly influence a business\'s ranking on Google Search or Maps through any special means. An agency can promise the work and show that it was done.' },
    { q: 'Who should own the Google Business Profile?', a: 'You should. The agency is added as a manager. Google says only profile owners can control who has access, and that a third party cannot remove your business from Google or use your profile without your permission.' },
    { q: 'Does a local SEO agency have to be in my city?', a: 'No. The profile, the listings, the pages and the review replies are all handled online. Choose a local agency if you want photographs taken at your premises or meetings in person. Otherwise check that the call times fit your day.' },
    { q: 'What should a local SEO agency report each month?', a: 'The profile\'s own numbers, which you can check in your account: how many people viewed the profile, the search terms they used, and how many asked for directions, pressed the call button or clicked through to the website. Plus a plain list of what was changed.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/local-seo-canada/' },
    { tag: 'Canada', url: '/ca/seo-services/', title: 'Local SEO services in Canada' },
    { tag: 'Guide', url: '/blog/seo-company-canada/' },
    { tag: 'Guide', url: '/blog/llm-seo-canada/' },
    { tag: 'Canada', url: '/ca/seo-pricing/', title: 'SEO pricing in Canada' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'Google Business Profile Help: Tips for working with third parties to manage your Business Profile (ranking cannot be promised; your right to the numbers; owners control access; one third party at a time; agreement in writing)', url: 'https://support.google.com/business/answer/7163406?hl=en' },
    { label: 'Google Business Profile Help: Understand your Business Profile performance and insights (views, searches, directions, calls, website clicks)', url: 'https://support.google.com/business/answer/9918094?hl=en' },
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en' },
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177?hl=en' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made, and the Calgary heating company is an example, not a client. The minutes in the first table and in the calculator are our own planning figures, not a standard. The lines in quotation marks come from Google\'s Business Profile Help pages, read on 30 December 2026. The time gaps were worked out from the time zones: India is five and a half hours ahead of universal time all year, British Columbia and Saskatchewan do not change their clocks, and the other zones move one hour in summer. Pages change, so open the sources below before you rely on a line.',
};
