'use strict';
// Target: "seo company" (5,400 searches a month, difficulty 36) and "seo agency india" (9,900, difficulty 36) in India, from the owner's
// keyword research. The two phrases are one question (whom do I hire?), so they share this one page instead of two same-like pages.
// Own-site check 29 Dec 2026: Search Console (3 months, India, searches containing "seo") shows us for city and cost searches
// (seo agency in calicut, seo expert kerala, seo cost in india), and for no search on the bare "seo company" or "seo agency".
// /blog/why-choose-indian-seo-agency/ is written for buyers abroad. This page is for an owner in India who is choosing.
// Shape of its own: nine questions with a good and a warning answer, a scorecard for three firms, Google's own advice on hiring an SEO,
// three shortcuts Google's spam policies name, and our own nine answers, including where we are small.
// India rules: no SEO trial, the word for a paid check-up of a site is not used as a service word, no prices, no competitor names.
// Every line in quotation marks was read at Google's own pages on 29 Dec 2026 (notes in tap-blog-kit/in11/src).
// Five pictures, no film: a spice shop and cafe in Fort Kochi; contact with our small team is shown three ways: a video-call grid, a phone call, a message.
const IMG = '/assets/images/blog/seo-company-india/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}sci-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const Q = ['Explains the work in plain words', 'Promises no ranking position', 'Your accounts stay in your name', 'Written plan with a price before work starts', 'Names the people who will do the work', 'No bought links, no mass-made pages', 'Shows past work, and says what it cannot name', 'Reports from your own Search Console', 'You can leave with everything'];

const TOOL = `
<style>
.sci-t{ margin:22px 0 10px; border:1.5px solid #d5dbe3; border-radius:16px; background:#fff; overflow:hidden; }
.sci-g{ width:100%; border-collapse:collapse; }
.sci-g th, .sci-g td{ padding:6px 8px; border-bottom:1px solid #e3e8ee; color:#0B2036; line-height:1.3; }
.sci-g thead th{ background:#0B2036; color:#fff; font-weight:600; font-size:.9rem; text-align:center; padding:10px 8px; }
.sci-g thead th:first-child{ text-align:left; padding-left:16px; }
.sci-g tbody th{ text-align:left; font-weight:600; padding-left:16px; font-size:.95rem; }
.sci-g td{ text-align:center; width:56px; }
.sci-g label{ display:flex; align-items:center; justify-content:center; min-width:48px; min-height:48px; cursor:pointer; }
.sci-g input{ width:24px; height:24px; accent-color:#D9531E; cursor:pointer; }
.sci-g input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.sci-r{ margin:0; padding:18px; background:#0E3350; color:#dbe6ef; line-height:1.5; }
.sci-r b{ display:block; font-size:1.2rem; line-height:1.3; color:#fff; }
.sci-r span{ display:block; margin-top:8px; }
.sci-us{ margin:20px 0; padding:13px 16px; border-left:4px solid #D9531E; border-radius:0 10px 10px 0; background:#FDF3EE; color:#22364a; line-height:1.55; }
</style>
<div class="sci-t">
<table class="sci-g">
<thead><tr><th scope="col">A good answer on</th><th scope="col">Firm A</th><th scope="col">Firm B</th><th scope="col">Firm C</th></tr></thead>
<tbody>
${Q.map((q, i) => `<tr><th scope="row">${i + 1}. ${q}</th>${['a', 'b', 'c'].map((f) => `<td><label for="sci-${f}${i + 1}"><input type="checkbox" id="sci-${f}${i + 1}" aria-label="Firm ${f.toUpperCase()}: ${q}" /></label></td>`).join('')}</tr>`).join('\n')}
</tbody>
</table>
<div class="sci-r" id="sci-r" aria-live="polite"></div>
</div>
<script>
(function () {
  var r = document.getElementById('sci-r'), firms = ['a', 'b', 'c'], all = [];
  function score(f) { var n = 0; for (var i = 1; i <= 9; i++) if (document.getElementById('sci-' + f + i).checked) n++; return n; }
  function run() {
    var s = firms.map(score), top = Math.max.apply(null, s);
    if (top === 0) { r.innerHTML = '<b>Tick each good answer a firm gave you.</b><span>One column for each firm. You can compare up to three.</span>'; return; }
    var line = 'Firm A: ' + s[0] + ' of 9. Firm B: ' + s[1] + ' of 9. Firm C: ' + s[2] + ' of 9.';
    var best = firms.filter(function (f, k) { return s[k] === top; }).map(function (f) { return 'Firm ' + f.toUpperCase(); });
    var advice;
    if (top < 6) advice = 'No firm has reached 6 of 9 yet. Keep asking, or add another firm to the list.';
    else if (best.length > 1) advice = best.join(' and ') + ' are level on ' + top + '. Ask each for its written plan and compare the jobs named, month by month.';
    else if (top === 9) advice = best[0] + ' gave a good answer to all nine. Ask for those answers in writing, then go ahead.';
    else advice = best[0] + ' leads with ' + top + '. Ask for the ' + (9 - top) + ' missing ' + (9 - top === 1 ? 'answer' : 'answers') + ' in writing before you sign.';
    r.innerHTML = '<b>' + line + '</b><span>' + advice + '</span>';
  }
  firms.forEach(function (f) { for (var i = 1; i <= 9; i++) document.getElementById('sci-' + f + i).addEventListener('change', run); });
  run();
})();
</script>
`;

const US = (s) => `<p class="sci-us"><strong>With us:</strong> ${s}</p>`;

module.exports = {
  url: '/blog/seo-company-india/',
  title: 'SEO Company in India: Get a Written Plan With a Price First',
  description: 'How to choose an SEO company or SEO agency in India: nine questions, a scorecard for three firms. Get a written plan with a price.',
  h1: 'How to choose an SEO company in India: nine questions and a scorecard',
  lede: 'India has thousands of SEO companies and SEO agencies, and from the outside they look the same: the same promises, the same packages, the same screenshots. This guide gives you a way to tell them apart in one afternoon. It has nine questions to put to every firm, the answer that should make you trust and the answer that should make you leave, a scorecard to compare three firms side by side, and what Google itself says about hiring an SEO.',
  datePublished: '2026-12-29',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'How to choose an SEO company in India: a young shop owner in a cream and gold Kerala saree sits with three folders at a table in her spice shop in Fort Kochi, talking with her manager.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'How do I choose an SEO company in India?', 'Is an SEO agency different from an SEO company?', 'Can an SEO company guarantee rankings?', 'Is buying backlinks allowed by Google?'],
  llms: 'How to choose an SEO company or SEO agency in India, for a business owner. The two names mean the same kind of firm. The guide gives nine questions to ask every firm: can they explain the work in plain words, do they refuse to promise a ranking position, do your accounts stay in your name, is there a written plan with a price before work starts, who does the work, do they avoid bought links and mass-made pages, can they show past work, do reports come from your own Search Console, and can you leave with everything. A scorecard compares three firms. Google says in its advice on hiring an SEO that no one can guarantee a number 1 ranking and that you should be careful if a company is secretive. Google spam policies name buying links for ranking purposes and scaled content abuse. TechAuditPros is a small team in Kochi, Kerala that works online, keeps accounts in the client\'s name and sends a written plan with a price first.',

  hubPic: { src: IMG + 'sci-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'sci-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman in a cream and gold Kerala saree with jasmine in her hair, sitting at a wooden table in her spice shop in Fort Kochi with three coloured folders in front of her, talking with her older shop manager.',
    caption: 'An AI-made picture. Three proposals on the table. The nine questions below decide which one stays.' },

  answerHtml: `
<p><span class="tag">Short answer</span> An SEO company and an SEO agency are the same kind of firm. To choose one in India, put nine questions to each: can they explain the work in plain words, do they refuse to promise a position, do your accounts stay in your name, do you get a written plan with a price first, who does the work, do they avoid bought links, can they show past work, do the reports come from your own Search Console, and can you leave with everything. Score each firm out of nine. Google's own advice is plain: "No one can guarantee a #1 ranking on Google."</p>`,

  sections: [
    { id: 'same', toc: 'Company or agency?', h2: 'SEO company or SEO agency: is there a difference?', html: `
<p>No. In India the words "SEO company", "SEO agency" and "digital marketing agency" are used for the same kind of firm. A firm chooses the name it likes. What matters is the work, and the work is the same three things everywhere.</p>
<ol class="rwx-steps">
<li><strong>Making the website easy for search engines to read.</strong> Pages that load, titles that say what the page is, links that work.</li>
<li><strong>Making the pages worth finding.</strong> Clear answers to the questions your customers type, in their words.</li>
<li><strong>Earning mentions from other real sites.</strong> Listings, local press, partners, suppliers. Earned, not bought.</li>
</ol>
<p>Today the same work also decides whether AI answers name your business, which is why you will see AEO and GEO beside SEO on many sites, ours included. The questions below apply to all three.</p>
${US('we use the plain names. On the first call we tell you which of the three jobs your site needs most, and which it does not need yet.')}` },

    { id: 'nine', toc: 'The nine questions', h2: 'Nine questions to ask every SEO company', html: `
<p>Send these to each firm before the first meeting, and ask for the answers in writing. A good firm answers all nine in a day. The table shows what to listen for.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">Question</th><th scope="col">A good answer</th><th scope="col">A warning answer</th></tr></thead>
<tbody>
<tr><th scope="row">1. What exactly will you do each month?</th><td class="us">A list of jobs in plain words</td><td>"Our process is confidential"</td></tr>
<tr><th scope="row">2. What position will we reach?</th><td class="us">"Nobody can promise a position. Here is what we will do and measure"</td><td>"Number 1 in 90 days, guaranteed"</td></tr>
<tr><th scope="row">3. Whose accounts will the work sit in?</th><td class="us">Yours: your Search Console, your Business Profile, your website login</td><td>"We create everything under our account"</td></tr>
<tr><th scope="row">4. Will I get a written plan and a price first?</th><td class="us">Yes, with the jobs named month by month</td><td>A package name and a monthly figure, nothing else</td></tr>
<tr><th scope="row">5. Who will do the work?</th><td class="us">Named people you can meet on a call</td><td>"Our team", with no names</td></tr>
<tr><th scope="row">6. Where will our links and pages come from?</th><td class="us">Earned mentions, and pages written for your customers</td><td>"500 backlinks a month" or "100 pages a week"</td></tr>
<tr><th scope="row">7. Can you show past work?</th><td class="us">Examples they may show, and a plain word on what they may not name</td><td>Screenshots with the names hidden and nothing you can check</td></tr>
<tr><th scope="row">8. How will you report?</th><td class="us">Figures from your own Search Console, which you can open yourself</td><td>A PDF of numbers you cannot trace</td></tr>
<tr><th scope="row">9. What happens if we stop?</th><td class="us">You keep every account, page and file</td><td>"The content and links belong to us"</td></tr>
</tbody></table></div>
<p class="rwx-hint">Swipe sideways on a phone to see all three columns.</p>
${fig(2, 'AI-made picture of the shop owner at her table with a notebook, asking questions on a video call: the laptop shows a call grid of four tiles, three members of a small marketing team each at their own desk and her own face in the fourth.', 'The first call: her questions, written down, and a small team that answers each one.')}
${US('ask us all nine. Our own answers are at the end of this guide, including the ones where the honest answer is "we are small".')}` },

    { id: 'scorecard', toc: 'The scorecard', h2: 'Score three firms side by side', html: `
<p>Tick a box each time a firm gives you a good answer. The scorecard adds up each column and tells you what to do next. Nothing you tick leaves this page.</p>
${TOOL}
<p>Six of nine is the line we would draw. Below that, too much is being taken on trust. Questions 3 and 9 matter most: a firm can be forgiven a thin report, but not for holding your accounts.</p>
${US('give us a column as well. We would rather be scored than believed.')}` },

    { id: 'google-says', toc: 'What Google says', h2: 'What Google itself says about hiring an SEO', html: `
<p>Google publishes its own advice for owners who are about to hire. It is short, and most of the nine questions come from it. These lines are quoted from Google Search Central.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">Google's words</th><th scope="col">What it means for you</th></tr></thead>
<tbody>
<tr><td>"No one can guarantee a #1 ranking on Google."</td><td class="us">A guarantee of position is the first reason to leave</td></tr>
<tr><td>"Be careful if a company is secretive or won't clearly explain what they intend to do."</td><td class="us">Question 1: the work in plain words</td></tr>
<tr><td>"You should never have to link to an SEO."</td><td class="us">A link to the firm on your site is their gain, not yours</td></tr>
<tr><td>"Can you show me examples of your previous work and share some success stories?"</td><td class="us">Question 7: Google lists this among the questions to ask</td></tr>
<tr><td>"Ask for explanations if something is unclear."</td><td class="us">A good firm is glad to be asked</td></tr>
</tbody></table></div>
<p class="rwx-hint">Swipe sideways on a phone to see both columns.</p>
<p>The same page warns owners about firms that "email you out of the blue". If the first you heard of a company was a message promising first place, you already have the answer to question 2.</p>
${US('read Google\'s page before our first call, and hold us to every line of it.')}` },

    { id: 'shortcuts', toc: 'Three shortcuts to refuse', h2: 'Three shortcuts that can cost you the whole site', html: `
<p>Google's spam policies say that sites which break them "may rank lower in results or not appear in results at all". Three of the things those policies name are still sold in India as normal SEO packages.</p>
<ol class="rwx-steps">
<li><strong>Bought links.</strong> The policies list "buying or selling links for ranking purposes" as link spam. A package counted in backlinks per month is a package of risk.</li>
<li><strong>Pages made by the hundred.</strong> Google calls it scaled content abuse "when many pages are generated for the primary purpose of manipulating search rankings and not helping users". Fifty city pages with only the city name changed are exactly that.</li>
<li><strong>Reviews for sale.</strong> Google's policy for Maps does not allow payment, discounts or goods in return for reviews. Our guide to <a href="/blog/local-seo-services-india/">local SEO services in India</a> sets out those rules, and India's own review standard.</li>
</ol>
<p>The damage from these shortcuts arrives late, often after the firm has been paid and gone. That is why question 6 is asked before you sign, not after.</p>
${fig(3, 'AI-made picture of the shop owner and her manager reading a single printed page together at the counter of the spice shop, a pen in her hand, jars of spices glowing behind them.', 'A written plan with a price is one page you can read, question and keep.')}
${US('no bought links, no pages made by the hundred, no reviews for sale. If a job cannot be explained to you in plain words, we do not do it.')}` },

    { id: 'india', toc: 'Choosing in India', h2: 'Four things that matter when you choose in India', html: `
<ol class="rwx-steps">
<li><strong>The city matters less than you think.</strong> SEO work is done online. A firm in another State can serve you as well as one down the road, if it answers the nine questions. What you need nearby is your own customers, not your SEO company.</li>
<li><strong>Your customers' language matters more.</strong> If your customers search in Malayalam, Hindi, Tamil or Marathi as well as English, ask who will write in those languages, and ask to read a sample.</li>
<li><strong>A package is not a plan.</strong> "Silver, Gold, Platinum" tells you a price. It does not tell you what will be done on your site in March. Ask for the jobs, month by month.</li>
<li><strong>The cost follows the work.</strong> The number of pages, locations, languages and competitors decides the hours. Our guide to <a href="/blog/seo-cost-in-india-what-drives-the-price.html">what drives the cost of SEO in India</a> explains each part, without a price list.</li>
</ol>
${US('the written plan names the jobs month by month, so you can see what will be done on your site in March before you pay for March.')}
${fig(4, 'AI-made picture of the spice shop busy with customers, the owner in her cream and gold saree smiling on a phone call, the phone at her ear, as she hands a parcel of spices to a family while her staff weigh pepper behind the counter.', 'Most of the work together happens like this: a short phone call between customers.')}` },

    { id: 'our-answers', toc: 'Our nine answers', h2: 'Our own answers to the nine questions', html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. It would be odd to give you nine questions and not answer them ourselves, so here they are.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">Question</th><th scope="col">Our answer</th></tr></thead>
<tbody>
<tr><th scope="row">1. What will you do each month?</th><td class="us">The jobs are named in your written plan, in plain words</td></tr>
<tr><th scope="row">2. What position will we reach?</th><td class="us">We do not promise a position. Nobody honestly can</td></tr>
<tr><th scope="row">3. Whose accounts?</th><td class="us">Your accounts stay in your name, and we are added as users</td></tr>
<tr><th scope="row">4. A written plan and a price first?</th><td class="us">Yes. Questions first, then a written plan with a price</td></tr>
<tr><th scope="row">5. Who does the work?</th><td class="us">A small team. The people you meet on the first call are the people who do the work</td></tr>
<tr><th scope="row">6. Links and pages?</th><td class="us">Earned mentions and pages written for your customers. Nothing bought, nothing made by the hundred</td></tr>
<tr><th scope="row">7. Past work?</th><td class="us">Ask us on the call. We show what we are allowed to show, and we say plainly what we may not name</td></tr>
<tr><th scope="row">8. Reports?</th><td class="us">From your own Search Console, which you can open at any time</td></tr>
<tr><th scope="row">9. If we stop?</th><td class="us">Everything stays with you, because it was in your accounts from the first day</td></tr>
</tbody></table></div>
<p class="rwx-hint">Swipe sideways on a phone to see both columns.</p>
<p>We work with businesses across India online, by video call, WhatsApp and email. We have no office outside Kochi, and we do not pretend to be bigger than we are. What a small team can give you is the same people, month after month, who know your business by name. The aim is a long partnership in which your business grows and we grow with it.</p>
${fig(5, 'AI-made picture of the shop owner in the busy spice shop reading a message on her phone with a delighted smile, while her manager and staff serve a line of customers behind her.', 'The aim: a busier shop a year on, and the same small team one message away.')}
{{CTA}}` },
  ],

  cta: { title: 'Tell us your town, what you sell, and what you have tried so far.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call, and the written plan with a price follows it.' },

  faq: [
    { q: 'How do I choose an SEO company in India?', a: 'Put the same nine questions to each firm and score the answers: the work in plain words, no promised position, accounts in your name, a written plan with a price first, named people, no bought links, past work, reports from your own Search Console, and the right to leave with everything. Six good answers out of nine is a fair line.' },
    { q: 'Is an SEO agency different from an SEO company?', a: 'No. In India the two names, and often "digital marketing agency" as well, are used for the same kind of firm. Compare the work each one names in writing, not the label it uses.' },
    { q: 'Can an SEO company guarantee the first position on Google?', a: 'No. Google says in its own advice on hiring an SEO that no one can guarantee a number 1 ranking on Google. A firm that promises a position is telling you how it will treat the truth later.' },
    { q: 'Is buying backlinks allowed by Google?', a: 'No. Google spam policies list buying or selling links for ranking purposes as link spam, and say that sites which break the policies may rank lower or not appear in results at all.' },
    { q: 'Should the SEO company own my accounts?', a: 'No. Your Search Console, your Google Business Profile and your website login should be in your own name, with the firm added as a user. Then you can leave at any time and keep everything.' },
    { q: 'Does my SEO company need to be in my city?', a: 'No. The work is done online, so a firm in another State can serve you well if it answers the nine questions. Ask who will write in the languages your customers search in.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/local-seo-services-india/' },
    { tag: 'Guide', url: '/blog/seo-cost-in-india-what-drives-the-price.html', title: 'SEO cost in India: what drives the price' },
    { tag: 'Guide', url: '/blog/aeo-and-geo-explained.html', title: 'AEO and GEO explained' },
    { tag: 'Kerala', url: '/in/kerala/', title: 'Our work in Kerala' },
    { tag: 'Calicut', url: '/in/calicut/', title: 'SEO and websites in Calicut' },
    { tag: 'India', url: '/in/', title: 'ERP, websites and SEO in India' },
  ],

  sources: [
    { label: 'Google Search Central: Do you need an SEO? (no one can guarantee a number 1 ranking; be careful if a company is secretive; questions to ask)', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Google Search Central: Spam policies for Google web search (link spam, scaled content abuse, sites may rank lower or not appear)', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
    { label: 'Google Maps User Generated Content Policy Help: Prohibited and restricted content (incentives for reviews)', url: 'https://support.google.com/contributionpolicy/answer/7400114?hl=en' },
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google (no way to request or pay for a better local ranking)', url: 'https://support.google.com/business/answer/7091?hl=en' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency ourselves, with the help of AI tools. The pictures are AI-made, and the Fort Kochi spice shop is an example, not a client. The lines in quotation marks come from Google\'s own pages, read on 29 December 2026: the advice on hiring an SEO and the spam policies for web search. Policies change, so open the sources below before you rely on a line. The answers in the table of good and warning answers are examples we wrote, not quotations from any firm.',
};
