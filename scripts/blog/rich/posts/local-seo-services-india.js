'use strict';
// Target: "local seo services" in India (1,900 searches a month, difficulty 24), from the owner's keyword research. Own-site check 29 Dec 2026:
// Search Console (3 months, India, searches containing "local seo") shows only the older post /blog/local-seo-india-the-free-things-first.html
// (do-it-yourself steps). No page of ours answers the buying question: what should a paid local SEO service deliver, and how do I check it?
// This page answers that with a shape of its own: eight monthly jobs, each with a proof the owner can check in their own Google account,
// a proof checker, Google's own rules on ranking, names, addresses and reviews, India's review standard IS 19000:2022, and warning signs.
// Not repeated here: the do-it-yourself steps (the older post), prices (/blog/seo-cost-in-india-what-drives-the-price.html).
// India rules: no SEO trial on India pages, the word for a paid check-up of a site is not used as a service word, no prices.
// Every Google and Government line below was read at source on 29 Dec 2026 (notes in tap-blog-kit/in10/src). No competitor names.
// Five pictures, no film: a Jaipur saree and jewellery shop; two pictures show our own team, small, on a real video-call grid.
const IMG = '/assets/images/blog/local-seo-services-india/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}lsi-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const TOOL = `
<style>
.lsi-t{ margin:22px 0 10px; border:1.5px solid #d5dbe3; border-radius:16px; background:#fff; overflow:hidden; }
.lsi-in{ display:grid; gap:2px; padding:12px 18px; }
.lsi-c{ display:flex; align-items:flex-start; gap:12px; min-height:48px; padding:10px 0; color:#0B2036; font-weight:600; line-height:1.35; cursor:pointer; }
.lsi-c input{ flex:0 0 auto; width:24px; height:24px; margin:1px 0 0; accent-color:#D9531E; cursor:pointer; }
.lsi-c input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.lsi-r{ margin:0; padding:18px; background:#0E3350; color:#dbe6ef; line-height:1.5; }
.lsi-r b{ display:block; font-size:1.2rem; line-height:1.3; color:#fff; }
.lsi-r span{ display:block; margin-top:8px; }
.lsi-us{ margin:20px 0; padding:13px 16px; border-left:4px solid #D9531E; border-radius:0 10px 10px 0; background:#FDF3EE; color:#22364a; line-height:1.55; }
</style>
<div class="lsi-t">
<div class="lsi-in">
<label class="lsi-c" for="lsi-1"><input type="checkbox" id="lsi-1" /> <span>1. The list of edits made to my Business Profile</span></label>
<label class="lsi-c" for="lsi-2"><input type="checkbox" id="lsi-2" /> <span>2. New photos on the profile, with dates</span></label>
<label class="lsi-c" for="lsi-3"><input type="checkbox" id="lsi-3" /> <span>3. A reply under every review of the month</span></label>
<label class="lsi-c" for="lsi-4"><input type="checkbox" id="lsi-4" /> <span>4. The wording used to ask customers for reviews, and how many were asked</span></label>
<label class="lsi-c" for="lsi-5"><input type="checkbox" id="lsi-5" /> <span>5. The posts published, and the festival hours set</span></label>
<label class="lsi-c" for="lsi-6"><input type="checkbox" id="lsi-6" /> <span>6. Links to the website pages added or changed</span></label>
<label class="lsi-c" for="lsi-7"><input type="checkbox" id="lsi-7" /> <span>7. The sheet of other listings, each with its link</span></label>
<label class="lsi-c" for="lsi-8"><input type="checkbox" id="lsi-8" /> <span>8. The month's numbers: calls, direction requests, website clicks, searches</span></label>
</div>
<div class="lsi-r" id="lsi-r" aria-live="polite"></div>
</div>
<script>
(function () {
  var names = { 8: 'the month\\'s numbers', 1: 'the list of profile edits', 3: 'the review replies', 6: 'the website page links', 7: 'the listings sheet', 4: 'the review request wording', 2: 'the dated photos', 5: 'the posts and festival hours' };
  var order = [8, 1, 3, 6, 7, 4, 2, 5], r = document.getElementById('lsi-r'), boxes = [];
  for (var i = 1; i <= 8; i++) boxes.push(document.getElementById('lsi-' + i));
  function join(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  function run() {
    var n = boxes.filter(function (b) { return b.checked; }).length;
    var missing = order.filter(function (k) { return !boxes[k - 1].checked; }).map(function (k) { return names[k]; });
    if (n === 0) { r.innerHTML = '<b>Tick each proof you were shown this month.</b><span>Use last month if this one has just begun.</span>'; return; }
    if (n === 8) { r.innerHTML = '<b>8 of 8 proofs. A full month of local SEO work.</b><span>Keep the proofs in one folder, month by month. That folder is the record of what you paid for.</span>'; return; }
    var head = n >= 6 ? n + ' of 8 proofs. A good month.' : n >= 3 ? n + ' of 8 proofs. Part of the work is visible.' : n + ' of 8 proofs. You are paying mostly on trust.';
    var ask = n >= 6 ? 'Ask in writing for what is missing: ' + join(missing) + '.' : 'Ask for these first: ' + join(missing.slice(0, 3)) + '.';
    r.innerHTML = '<b>' + head + '</b><span>' + ask + '</span>';
  }
  boxes.forEach(function (b) { b.addEventListener('change', run); });
  run();
})();
</script>
`;

module.exports = {
  url: '/blog/local-seo-services-india/',
  title: 'Local SEO Services in India: Get a Written Plan First',
  description: 'What local SEO services in India should deliver each month, and the proof to ask for. Get a written plan with a price first.',
  h1: 'Local SEO services in India: eight monthly jobs, and the proof to ask for',
  lede: 'Local SEO puts a shop, clinic or service business in front of people searching nearby, on Google Maps and in Google Search. Many owners in India pay for it every month and cannot say what was done. This guide lists the eight jobs a local SEO service should do each month, the proof you can check for each one in your own Google account, and the rules a good service follows.',
  datePublished: '2026-12-29',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Local SEO services in India: a young shop owner in a magenta silk saree welcomes a family of customers at the carved wooden door of her saree and jewellery shop in Jaipur.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What should a local SEO service do each month?', 'Can anyone guarantee first place on Google Maps?', 'Are paid Google reviews allowed?', 'Who should own my Business Profile?'],
  llms: 'What local SEO services in India should deliver, for a business owner. Local SEO services are the monthly work that helps a local business appear on Google Maps and in the local results of Google Search. Google says local results are mainly based on relevance, distance and popularity, and that there is no way to request or pay for a better local ranking. The guide lists eight monthly jobs (Business Profile upkeep, photos, review replies, review requests, posts and festival hours, website pages, matching listings, and a numbers report), each with a proof the owner can check in their own Google account, plus a proof checker. It explains Google rules on business names, addresses and reviews (no incentives for reviews, no selective asking), the Indian Standard IS 19000:2022 on online consumer reviews launched by the Department of Consumer Affairs on 21 November 2022, five warning signs, and how TechAuditPros in Kochi, Kerala works: accounts stay in the owner\'s name and a written plan with a price comes first.',

  hubPic: { src: IMG + 'lsi-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'lsi-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman in a magenta silk saree with a gold border, standing at the carved wooden door of her saree and jewellery shop in Jaipur at golden hour, welcoming a mother, a grandmother and a daughter who have just arrived from the street.',
    caption: 'An AI-made picture. The result local SEO is paid for: people who searched nearby, now at the door.' },

  answerHtml: `
<p><span class="tag">Short answer</span> Local SEO services are the monthly work that helps a nearby customer find your business on Google Maps and in Google Search. A good service does eight jobs each month: keeps your Business Profile correct, adds photos, answers reviews, asks for reviews the allowed way, publishes posts and festival hours, improves your website pages, keeps your other listings matching, and reports the numbers. Each job leaves a proof you can check yourself. Nobody can sell you the first place: Google says there is no way to request or pay for a better local ranking.</p>`,

  sections: [
    { id: 'what', toc: 'What local SEO is', h2: 'What local SEO services are, in plain words', html: `
<p>When someone searches for "saree shop near me" or "dentist in Kochi", Google shows a map with a short list of businesses, and then the usual results. Local SEO is the work of earning a place in that list, and in the results under it, for the searches your customers make.</p>
<p>Google explains how it chooses. In its help pages for business owners it says: "Local results are mainly based on relevance, distance, and popularity." It describes each one.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">What Google looks at</th><th scope="col">Google's own words</th><th scope="col">What a service can do about it</th></tr></thead>
<tbody>
<tr><th scope="row">Relevance</th><td>"How well a Business Profile matches what someone is searching for"</td><td class="us">Complete the profile: the right category, services, hours, description and photos</td></tr>
<tr><th scope="row">Distance</th><td>"How far each business is from the customer who's searching"</td><td class="us">Nothing honest changes distance. The pin must sit on your real door</td></tr>
<tr><th scope="row">How well known you are</th><td>"Prominence means how well-known a business is"</td><td class="us">Real reviews, answered. Mentions and links from real local sites. A useful website</td></tr>
</tbody></table></div>
<p class="rwx-hint">Swipe sideways on a phone to see all three columns.</p>
<p>The same help page carries one more line that every owner should read before paying anyone: "There's no way to request or pay for a better local ranking on Google." So local SEO services cannot buy a position. They can only do the work that makes your business the right answer, and show you that work.</p>
<p class="lsi-us"><strong>With us:</strong> on the first call we go through these three with you: what your profile says today, where your pin sits, and what your customers already say about you.</p>` },

    { id: 'india', toc: 'What is different in India', h2: 'What is different about local SEO in India', html: `
<p>The rules are the same in every country. The daily work is not. Five things come up again and again with Indian businesses, and a service that knows the market plans for them from the first month.</p>
<ol class="rwx-steps">
<li><strong>The address leans on a landmark.</strong> "Opposite the temple, near the bus stand" works for a courier. It does not work for a map. The pin on your Business Profile must sit on your own door, not in the middle of the road or on the landmark.</li>
<li><strong>Customers search in more than one language.</strong> The same shop is searched in English, in Hindi and in the language of the State. Your website should describe your services the way customers say them, in each language they really use.</li>
<li><strong>The phone comes before the visit.</strong> Many customers call or message first. The number on the profile must be one that is answered during the hours shown, and the service should count the calls each month.</li>
<li><strong>Festival timings change often.</strong> Diwali, Eid, Onam, Pongal, Christmas and local holidays all move your hours. A profile that says "Open" in front of a closed shutter loses that customer and earns a poor review.</li>
<li><strong>The business is listed in many places.</strong> Maps, directories, marketplaces and social pages all carry your name, address and phone number. When they disagree, customers and search engines both lose confidence. They must match, letter for letter.</li>
</ol>
<p class="lsi-us"><strong>With us:</strong> you know your street, your customers and the words they use. We know how to say all of that to Google. The plan is written from both.</p>
${fig(4, 'AI-made picture of the same shop owner in a magenta saree handing wrapped parcels to a delivery rider on a scooter at her shop door, with a plain city map and coloured pins on the wall inside.', 'The pin, the delivery area and the hours on the profile must match how the shop really works.')}` },

    { id: 'jobs', toc: 'The eight monthly jobs', h2: 'The eight jobs a local SEO service should do every month', html: `
<p>Ask any provider for this table filled in for your business. The third column matters most. Each proof sits in an account that belongs to you, so you can check it without taking anyone's word.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">Job</th><th scope="col">What is done</th><th scope="col">The proof you can check yourself</th></tr></thead>
<tbody>
<tr><th scope="row">1. Profile upkeep</th><td>Name, category, services, phone, hours and description kept correct as the business changes</td><td class="us">The list of edits, visible in your own Business Profile</td></tr>
<tr><th scope="row">2. Photos</th><td>New photos of the shop front, the inside, the products and the team</td><td class="us">The new photos on the profile, with their dates</td></tr>
<tr><th scope="row">3. Review replies</th><td>A polite, useful reply to every review, good or bad</td><td class="us">A reply under each review of the month</td></tr>
<tr><th scope="row">4. Review requests</th><td>Every customer asked the same way, with no reward offered</td><td class="us">The wording used, and how many customers were asked</td></tr>
<tr><th scope="row">5. Posts and special hours</th><td>Offers, new stock and events posted. Festival hours set before the day</td><td class="us">The posts and the special hours on the profile</td></tr>
<tr><th scope="row">6. Website pages</th><td>One clear page for each service and each area you serve, with your name, address and phone</td><td class="us">The links to the pages added or changed</td></tr>
<tr><th scope="row">7. Matching listings</th><td>Your name, address and phone made the same on the other places you are listed</td><td class="us">A sheet with each listing and its link</td></tr>
<tr><th scope="row">8. The numbers</th><td>Calls, direction requests and website clicks from the profile, and the searches that showed your website</td><td class="us">The figures from your own Business Profile and your own Search Console</td></tr>
</tbody></table></div>
<p class="rwx-hint">Swipe sideways on a phone to see all three columns.</p>
<p>Not every job is large every month. In the first two or three months most of the hours go to jobs 1, 6 and 7: getting the profile, the pages and the listings right. After that the steady work is jobs 2, 3, 4, 5 and 8. A plan should say which month carries which job.</p>
<p class="lsi-us"><strong>With us:</strong> the work is shared. You send photos and news from the shop by WhatsApp. We do the publishing, the pages and the listings. You can see every change in your own account.</p>
${fig(2, 'AI-made picture of the shop owner at her wooden counter on a video call with three members of her marketing team on a tablet, while a shop assistant photographs a folded silk saree with a phone for the shop listing.', 'A call with the team, and new photos for the profile: two parts of the work that are easy to see.')}` },

    { id: 'checker', toc: 'Check your service', h2: 'Check your local SEO service in two minutes', html: `
<p>Tick each proof your provider showed you this month. The checker counts them and tells you what to ask for next. If you do the work yourself, use it as your own monthly list. Nothing you tick leaves this page.</p>
${TOOL}
<p>The numbers come first in the advice, because they tell you whether the other seven jobs are working.</p>
<p class="lsi-us"><strong>With us:</strong> use this checker on our work as well. We wrote the list, so we expect to be measured by it.</p>` },

    { id: 'reviews', toc: 'Reviews and the rules', h2: 'Reviews: what Google allows, and what India has added', html: `
<p>Reviews are where local SEO services most often cross the line, so know the rules before you sign. Google's policy for content on Maps names what a business must not do.</p>
<div class="rwx-tablewrap"><table class="rwx-table">
<thead><tr><th scope="col">Allowed</th><th scope="col">Not allowed, in Google's policy</th></tr></thead>
<tbody>
<tr><td class="us">Asking every customer for an honest review</td><td>Offering "incentives such as payment, discounts, free goods and/or services" for a review, or for changing or removing a bad one</td></tr>
<tr><td class="us">Asking after the visit, by message or email</td><td>Pressing customers to write a review "while on the premises", or telling them what to write</td></tr>
<tr><td class="us">Replying to a bad review with the facts and an offer to put it right</td><td>Discouraging bad reviews, or asking only happy customers ("selectively solicit positive reviews")</td></tr>
</tbody></table></div>
<p class="rwx-hint">Swipe sideways on a phone to see both columns.</p>
<p>India has its own standard as well. On 21 November 2022 the Department of Consumer Affairs launched Indian Standard IS 19000:2022, "Online Consumer Reviews: Principles and Requirements for their Collection, Moderation and Publication". It applies to every online platform that publishes consumer reviews. It is voluntary to begin with, and the Department said that once it is made mandatory, a breach may be treated as an unfair trade practice.</p>
<p>So a service that offers "50 five-star reviews this month" is selling something Google's policy forbids. The allowed way is slower and it lasts: ask every customer, the same way, with nothing in return.</p>
<p class="lsi-us"><strong>With us:</strong> you ask your customers. We write the request wording with you and help you answer each review. We never write, buy or trade reviews.</p>
${fig(3, 'AI-made picture of the shop owner handing a wrapped purchase across the counter to a smiling couple, the woman customer holding her phone, in the warm light of the saree shop.', 'The allowed way to earn reviews: serve well, then ask every customer the same way, with nothing offered in return.')}` },

    { id: 'profile-rules', toc: 'Name and address rules', h2: 'Your name and address: the rules a service must not bend', html: `
<p>Two more shortcuts are sold as local SEO. Both break Google's guidelines for representing a business, and both put your profile at risk of suspension.</p>
<ol class="rwx-steps">
<li><strong>Keywords added to the business name.</strong> Google's guideline says: "Your name should reflect your business's real-world name, as used consistently on your storefront, website, stationery, and as known to customers." If your signboard says "Meera Silks", the profile says "Meera Silks", not "Meera Silks Best Saree Shop Jaipur Wedding Sarees".</li>
<li><strong>Addresses where you are not.</strong> The same guidelines say that "P.O. boxes or mailboxes located at remote locations aren't acceptable". A rented mailbox in another city is not a branch.</li>
</ol>
<p>If you travel to your customers, as a plumber, a caterer or a home tutor does, Google has a profile type for that, called a service-area business. A business with a shop that also delivers or visits can be set up as both. Ask your provider which type your profile is, and why.</p>
<p class="lsi-us"><strong>With us:</strong> your name stays exactly as it is on your signboard, and your address stays where your door is.</p>` },

    { id: 'cost', toc: 'What decides the cost', h2: 'What decides the cost of local SEO services', html: `
<p>We do not print prices in our guides, because a price with no plan behind it tells you nothing. What you can compare is what the price is made of. Five things decide the hours, and the hours decide the cost.</p>
<ol class="rwx-steps">
<li><strong>The number of locations.</strong> Each branch has its own profile, photos, reviews and hours.</li>
<li><strong>The number of services.</strong> Each service you want to be found for needs its own clear page on the website.</li>
<li><strong>The state of the listings.</strong> A business that has moved, or changed its phone number, has more old listings to correct.</li>
<li><strong>The languages.</strong> Pages in two languages are two sets of pages to write well.</li>
<li><strong>The competition nearby.</strong> A sweet shop in a small town and a dental clinic in a large city are different amounts of work.</li>
</ol>
<p>Ask for a written plan that names the jobs month by month, with one price beside it. That is how we quote: questions first, then a written plan with a price. Our guide to <a href="/blog/seo-cost-in-india-what-drives-the-price.html">what drives the cost of SEO in India</a> goes through the parts in detail.</p>
<p class="lsi-us"><strong>With us:</strong> you tell us your town, what you sell and how many branches you have. We ask our questions on a 30-minute call, and then you receive the written plan with its price.</p>` },

    { id: 'warning-signs', toc: 'Five warning signs', h2: 'Five promises to walk away from', html: `
<ol class="rwx-steps">
<li><strong>"Guaranteed first place on Google Maps."</strong> Google's own advice on hiring an SEO says: "No one can guarantee a #1 ranking on Google." It adds that if a provider guarantees first place, "find someone else".</li>
<li><strong>"We will create the profile in our account."</strong> Then they hold your reviews, your photos and your phone calls. The profile must be in your own Google account, with the provider added as a manager.</li>
<li><strong>"Reviews included in the package."</strong> Reviews cannot be part of a package. Only the asking can.</li>
<li><strong>"We will add keywords to your business name."</strong> That breaks the name guideline you read above.</li>
<li><strong>"You will get a report."</strong> A report with no access is a story. Ask for the eight proofs, each one in an account you own.</li>
</ol>
<p class="lsi-us"><strong>With us:</strong> your accounts stay in your name, and we are added as users. If we ever part ways, everything stays with you.</p>
<p>One good sign is worth as much as the five bad ones: a provider who tells you what you can do yourself before you pay. Our older guide lists those steps: <a href="/blog/local-seo-india-the-free-things-first.html">local SEO in India, the first things to do yourself</a>.</p>` },

    { id: 'our-work', toc: 'How we work', h2: 'How we do local SEO for Indian businesses', html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We work with businesses across India online, by video call, WhatsApp and email, which is why one of the pictures in this guide shows a team on a screen. That is how you would meet us. We are a small team, and the people you meet on the first call are the people who do the work.</p>
<p>Three things are fixed in the way we work. Your accounts stay in your name, and we are added as users. You get a written plan with a price before any work starts, with the jobs named month by month. And the eight proofs in the table above are the standard we ask you to hold us to, month after month.</p>
<p>The same team builds websites, so when a service page or an area page is missing, we write and build it instead of sending you a list of things to ask a developer for.</p>
<p>Local SEO is not a one-month job, and we do not sell it as one. The aim is a long partnership: the same team beside you month after month, a profile that keeps getting better, and a shop that keeps getting busier.</p>
${fig(5, 'AI-made picture of the shop owner and her two shop assistants celebrating in a busier, larger shop, with a laptop on the counter showing a video-call grid of her marketing team applauding, each in their own tile.', 'The aim of the work: a busier shop a year on, with the same team still on the call.')}
{{CTA}}` },
  ],

  cta: { title: 'Tell us your town, what you sell, and how many branches you have.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call, and the written plan with a price follows it.' },

  faq: [
    { q: 'What are local SEO services?', a: 'They are the monthly work that helps nearby customers find a business on Google Maps and in the local results of Google Search: keeping the Business Profile correct, adding photos, answering reviews, asking for reviews the allowed way, publishing posts and festival hours, improving website pages, keeping other listings matching, and reporting the numbers.' },
    { q: 'What should a local SEO service do every month?', a: 'Eight jobs: profile upkeep, photos, review replies, review requests, posts and special hours, website pages, matching listings, and a numbers report. Each one leaves a proof you can check in your own Google account, such as the list of profile edits or the reply under each review.' },
    { q: 'Can a local SEO company guarantee first place on Google Maps?', a: 'No. Google says in its own advice on hiring an SEO that no one can guarantee a number 1 ranking on Google, and that if a provider guarantees first place you should find someone else.' },
    { q: 'Can I pay Google to rank higher in local results?', a: 'No. Google states in its Business Profile help that there is no way to request or pay for a better local ranking. Local results are mainly based on relevance, distance and popularity.' },
    { q: 'Can I give a discount in return for a Google review?', a: 'No. Google policy does not allow incentives such as payment, discounts or goods in exchange for a review. India also has a standard for online consumer reviews, IS 19000:2022, launched by the Department of Consumer Affairs on 21 November 2022.' },
    { q: 'Who should own the Google Business Profile?', a: 'You should. The profile belongs in your own Google account, and the provider is added as a manager. With us, your accounts stay in your name, and we are added as users.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/local-seo-india-the-free-things-first.html', title: 'Local SEO in India: the first things to do yourself' },
    { tag: 'Guide', url: '/blog/seo-cost-in-india-what-drives-the-price.html', title: 'SEO cost in India: what drives the price' },
    { tag: 'Guide', url: '/blog/how-to-do-local-seo/' },
    { tag: 'Guide', url: '/blog/aeo-and-geo-explained.html', title: 'AEO and GEO explained' },
    { tag: 'India', url: '/in/', title: 'ERP, websites and SEO in India' },
    { tag: 'Kerala', url: '/in/kerala/', title: 'Our work in Kerala' },
  ],

  sources: [
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google (relevance, distance, prominence; no way to request or pay for a better local ranking)', url: 'https://support.google.com/business/answer/7091?hl=en' },
    { label: 'Google Business Profile Help: Guidelines for representing your business on Google (real-world name, addresses, service-area businesses)', url: 'https://support.google.com/business/answer/3038177?hl=en' },
    { label: 'Google Maps User Generated Content Policy Help: Prohibited and restricted content (incentives for reviews, selective asking)', url: 'https://support.google.com/contributionpolicy/answer/7400114?hl=en' },
    { label: 'Press Information Bureau, Government of India, 21 November 2022: framework for safeguarding consumers from fake and deceptive reviews, IS 19000:2022', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1877733' },
    { label: 'Google Search Central: Do you need an SEO? (no one can guarantee a number 1 ranking)', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency ourselves, with the help of AI tools. The pictures are AI-made, and the Jaipur shop and the name "Meera Silks" are examples, not clients. The lines in quotation marks come from Google\'s own help and policy pages and from the Press Information Bureau release of 21 November 2022, all read on 29 December 2026. Policies change, so open the sources below before you rely on a line. This is general information, not legal advice.',
};
