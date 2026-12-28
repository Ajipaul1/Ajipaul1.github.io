// /in/calicut/ upgrade (28-12-2026).
// The page already shows on Google for "seo agency in calicut" (position about 37), so it is made
// stronger in place instead of adding a second page for the same keyword.
// Works on the BUILT page: replaces the body sections, the questions (HTML + FAQPage data), the h1 and
// the description. Safe to run again. in_city.js calls it after writing the city pages.
// After it, run the usual last steps (scripts/convert/convert_layer.py, scripts/seo/page_health.py).
// The description is also fixed in scripts/seo/meta_descriptions.txt: change both together.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'in', 'calicut', 'index.html');
const TODAY = '2026-12-28';

const DESC = 'SEO agency for Calicut and Kozhikode businesses, based in Kochi: how Google ranks local firms, a 30-day plan and a 10-point check.';
const H1 = 'SEO Agency for <span>Calicut and Kozhikode Businesses.</span>';

const SRC = {
  local: 'https://support.google.com/business/answer/7091?hl=en',
  guide: 'https://support.google.com/business/answer/3038177?hl=en',
  seo: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo',
  reviews: 'https://support.google.com/business/answer/3474122?hl=en',
};
const a = (k, t) => '<a href="' + SRC[k] + '" target="_blank" rel="noopener">' + t + '</a>';

const FAQS = [
  { q: 'Do you work with businesses in Calicut and Kozhikode?',
    a: 'Yes. We are based in Kochi, in the same state, and we work with Kozhikode businesses by call and message, and we can meet in person when it is useful. The work runs the same way as for every client: a weekly staging URL you can open and a written report every month.' },
  { q: 'Can an agency outside Kozhikode rank a Kozhikode business?',
    a: 'Yes. Google&rsquo;s local results look at your business: how well your profile matches the search, how near you are to the person searching, and how well known you are. The agency&rsquo;s office address is not part of that. What matters is that your own profile, address and pages are complete and true.' },
  { q: 'What should a Calicut business do first?',
    a: 'The jobs that cost no money, in order: a complete Google Business Profile with the right category, real photographs and current hours; the same business details everywhere they appear; a habit of asking for a review after every job; and written answers to the questions customers already ask you. In this market that moves more than paid work does.' },
  { q: 'Should my website say Calicut or Kozhikode?',
    a: 'Both. Customers type both names, so use both in a natural way in your profile description, your service pages and your written answers. Do not add either name to your business name on Google. Google asks for your real-world name, and extra words in the name can get a profile suspended.' },
  { q: 'Is SEO in Calicut competitive?',
    a: 'Less than almost anywhere else in our India data. Many of the businesses ranking here do so on a directory listing and an incomplete profile, not on a page that somebody built with care. That is a low bar, and it will not stay low.' },
  { q: 'Can you guarantee first place on Google?',
    a: 'No, and nobody can. Google says it plainly in its own guide to hiring an SEO: no one can guarantee a number one ranking. We promise the work, we show it every week, and you judge us on calls, direction requests and enquiries.' },
  { q: 'Can I pay Google to rank higher on Maps?',
    a: 'No. Google states that there is no way to request or pay for a better local ranking. Advertisements are a separate thing and they are labelled as ads. The unpaid local results depend on your profile, your distance from the searcher and how well known you are.' },
  { q: 'Can I give a discount in return for a Google review?',
    a: 'No. Google forbids incentives for reviews, such as gifts or discounts. Ask every happy customer, make it easy with your review link or a QR code at the counter, and reply to every review, good or bad.' },
  { q: 'Do you build websites and ERP too, or only search?',
    a: 'All three. Websites on Next.js and React, custom ERP for stock, orders and job costing, and search including AI-answer visibility. Most Calicut businesses start with whichever is costing them most and add the others later.' },
  { q: 'How much does it cost?',
    a: 'It depends on where you start, not on a package name. Ask us, or any supplier, what the first thirty days produce and what you keep if you stop after three months, and compare those answers. Our starter website prices for India are on our website design cost page.' },
];

const CHECKS = [
  ['Our Google Business Profile is claimed and verified by us.', 'Claim and verify your Google Business Profile, so you control what customers see.'],
  ['Our main category is right and every service is listed.', 'Set the one main category that names your trade, then list every service you sell.'],
  ['The map pin sits on our real door and the address is exact.', 'Move the map pin to your real door and write the address the way a courier would need it.'],
  ['Our hours are correct, festival days included.', 'Correct your hours and add special hours for Onam, Vishu, Eid and Christmas.'],
  ['Both names, Calicut and Kozhikode, are in our description and on our website.', 'Use both names, Calicut and Kozhikode, in your description and pages. Never in the business name.'],
  ['Our name, address and phone are the same everywhere online.', 'Make your name, address and phone identical on your site, social pages and every directory.'],
  ['We asked customers for reviews this month and replied to every one.', 'Ask each happy customer for a review with your review link, and reply to all of them.'],
  ['We added real photographs in the last 90 days.', 'Add ten real photographs: the front, the inside, the team and the work.'],
  ['Our website opens fast on mobile data and has call and WhatsApp buttons.', 'Make the website open fast on mobile data, with a call button and a WhatsApp button on every page.'],
  ['Each main service has its own page with written answers to common questions.', 'Give each main service its own page and write the answers to the questions customers ask on the phone.'],
];

const STYLE = `<style id="clt-style">
#city-body .clt-fig{margin:0 0 44px}
#city-body .clt-fig img{display:block;width:100%;height:auto;border-radius:18px;aspect-ratio:16/9;object-fit:cover}
#city-body .clt-fig figcaption{font-size:13px;color:#6b7785;margin-top:10px}
#city-body .city-block{margin-bottom:46px}
#city-body .city-block p.us-lead + p.us-lead{margin-top:14px}
#city-body .clt-facts{background:#fff7f2;border-left:5px solid #D9531E;border-radius:14px;padding:26px 28px;margin:0 0 46px}
#city-body .clt-facts h2{margin:0 0 12px}
#city-body .clt-facts ul{margin:0;padding-left:20px}
#city-body .clt-facts li{margin:9px 0;line-height:1.6;color:#2b3a48}
#city-body .clt-scroll{overflow-x:auto;margin:20px 0 6px;border:1px solid #e6e9ee;border-radius:14px}
#city-body table.clt-table{width:100%;min-width:640px;border-collapse:collapse;font-size:15.5px;line-height:1.55}
#city-body .clt-table th{background:#0d2233;color:#fff;text-align:left;padding:13px 16px;font-weight:600}
#city-body .clt-table td{padding:13px 16px;border-top:1px solid #e6e9ee;vertical-align:top;color:#2b3a48}
#city-body .clt-table tr:nth-child(even) td{background:#fafbfc}
#city-body .clt-table td:first-child{font-weight:600;color:#0d2233;white-space:nowrap}
#city-body .clt-note{font-size:14px;color:#6b7785;margin-top:10px}
#city-body .clt-tool{border:1px solid #e6e9ee;border-radius:18px;padding:28px;margin:0 0 46px;box-shadow:0 10px 30px rgba(13,34,51,.06)}
#city-body .clt-tool h2{margin:0 0 8px}
#city-body .clt-tool label{display:flex;gap:14px;align-items:flex-start;min-height:44px;padding:11px 12px;border-radius:10px;cursor:pointer;line-height:1.5;color:#2b3a48}
#city-body .clt-tool label:hover{background:#fff7f2}
#city-body .clt-tool input[type=checkbox]{width:22px;height:22px;flex:0 0 22px;margin-top:2px;accent-color:#D9531E}
#city-body .clt-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:18px}
#city-body .clt-btn{min-height:48px;padding:0 24px;border-radius:12px;border:2px solid #D9531E;background:#D9531E;color:#fff;font:inherit;font-weight:600;cursor:pointer}
#city-body .clt-btn.ghost{background:#fff;color:#D9531E}
#city-body .clt-result{margin-top:20px;padding:20px 22px;border-radius:14px;background:#f4f7fa;color:#0d2233;line-height:1.6}
#city-body .clt-result[hidden]{display:none}
#city-body .clt-result strong.big{display:block;font-size:22px;margin-bottom:6px}
#city-body .clt-result ol{margin:10px 0 0;padding-left:22px}
#city-body .clt-result li{margin:7px 0}
#city-body .clt-src{font-size:15px;color:#2b3a48}
#city-body .clt-src li{margin:8px 0}
#city-body a{color:#D9531E}
#city-body .clt-swipe{display:none;font-size:13px;color:#6b7785;margin:14px 0 -10px}
@media (max-width:640px){#city-body .clt-facts,#city-body .clt-tool{padding:20px 16px}#city-body .clt-table td:first-child{white-space:normal}#city-body table.clt-table{min-width:560px;font-size:14.5px}#city-body .clt-swipe{display:block}}
</style>`;

const block = (h, paras, cls) => '        <div class="city-block ' + (cls || '') + '">\n            <h2 class="section-title">' + h + '</h2>\n' +
  paras.map(p => p.startsWith('<') ? '            ' + p : '            <p class="us-lead">' + p + '</p>').join('\n') + '\n        </div>\n';

function bodyHtml() {
  let b = '';
  b += '<!-- clt-upgrade v1 -->\n' + STYLE + '\n';
  b += '<section class="tap-section" id="city-body">\n    <div class="container">\n';

  b += '        <figure class="clt-fig">\n            <img src="/assets/images/in/calicut-boutique-morning.jpg" width="1600" height="900" loading="lazy" decoding="async" alt="A boutique owner in Kozhikode slides open the glass door of her shop early in the morning, after rain">\n            <figcaption>A good morning starts with customers who already found you. Picture made with AI.</figcaption>\n        </figure>\n';

  b += '        <div class="clt-facts">\n            <h2 class="section-title">The short version for a busy Kozhikode owner</h2>\n            <ul>\n' +
    '                <li>Google ranks local businesses on three things: how well your profile matches the search, how near you are to the person searching, and how well known you are. That is Google&rsquo;s own ' + a('local', 'explanation of local ranking') + '.</li>\n' +
    '                <li>Nobody can buy a better local place. In Google&rsquo;s words: &ldquo;There&rsquo;s no way to request or pay for a better local ranking on Google.&rdquo;</li>\n' +
    '                <li>Nobody can promise first place either. Google&rsquo;s ' + a('seo', 'guide to hiring an SEO') + ' says to find someone else if an agency guarantees it.</li>\n' +
    '                <li>The first four jobs cost no money: your Google profile, the same details everywhere, reviews, and written answers.</li>\n' +
    '                <li>We are a Kochi team. Your accounts stay in your name, and we are added as users.</li>\n' +
    '            </ul>\n        </div>\n';

  b += block('An opening that is genuinely open', [
    'Most local search markets are crowded. This one is not yet. Many of the businesses ranking for the terms that matter here do so on the strength of a directory listing and an incomplete profile, not on a page that somebody built with care. That is a low bar, and clearing it is mostly work you can do without paying anyone.',
    'So this is a good moment for a shop on Mavoor Road, a clinic in Nadakkavu or an exporter in Feroke. Small steps, done in the right order and kept up, are enough to be found. You do not need a big budget. You need the basics done properly.',
  ], 'city-lead');

  b += block('How Google decides who shows first in Kozhikode', [
    'When someone in Palayam types &ldquo;near me&rdquo;, Google does not look at who paid the most. It weighs three things, and it helps to know which of them you can change.',
    '<p class="clt-swipe">Slide the table sideways to see every column.</p><div class="clt-scroll"><table class="clt-table"><thead><tr><th>What Google weighs</th><th>What it means</th><th>What you can do about it</th></tr></thead><tbody>' +
      '<tr><td>Relevance</td><td>How well your profile matches what the person typed.</td><td>Choose the right main category, list every service, and write a clear description that uses both city names.</td></tr>' +
      '<tr><td>Distance</td><td>How far your business is from the person who is searching.</td><td>You cannot change it. Put the pin on your real door, keep the address exact, and never use an address where you do not work.</td></tr>' +
      '<tr><td>Prominence</td><td>How well known your business is. Google looks at reviews and at other websites that link to you.</td><td>Ask every happy customer for a review, reply to each one, and get mentioned by your trade association, your suppliers and local news sites.</td></tr>' +
      '</tbody></table></div>',
    '<p class="clt-note">Source: Google Business Profile Help, ' + a('local', 'Tips to improve your local ranking on Google') + ', read on 28 December 2026.</p>',
  ], 'city-how');

  b += block('Calicut or Kozhikode? Use both names, the honest way', [
    'Your customers type both. Some write Calicut, some write Kozhikode, and many type the name in Malayalam. A business that uses only one name on its website is easy to miss for the other.',
    'So write both names in a natural way: in your profile description, on each service page and in your written answers. One sentence such as &ldquo;We serve Kozhikode (Calicut) city, Feroke and Ramanattukara&rdquo; does the job.',
    'There is one place where the city name does not belong: your business name on Google. ' + a('guide', 'Google&rsquo;s guidelines') + ' ask for your real-world name, the one on your board and your bills, and they warn that extra words in the name can lead to a suspended profile. A suspended profile is far more costly than a missing keyword.',
  ], 'city-names');

  b += block('Your first 30 days, week by week', [
    'This is the order we follow, and you can follow it without us. The first three rows cost no money at all.',
    '<p class="clt-swipe">Slide the table sideways to see every column.</p><div class="clt-scroll"><table class="clt-table"><thead><tr><th>When</th><th>The job</th><th>Who does it</th><th>Cost</th></tr></thead><tbody>' +
      '<tr><td>Week 1</td><td>Claim and complete the Google Business Profile: main category, services, exact pin, hours with festival days.</td><td>You, or us with you</td><td>No money</td></tr>' +
      '<tr><td>Week 1</td><td>Make the name, address and phone identical on your website, social pages and every directory that lists you.</td><td>You</td><td>No money</td></tr>' +
      '<tr><td>Week 2</td><td>Start the review habit: your review link or a QR code at the counter and on the bill. Reply to every review.</td><td>You</td><td>No money</td></tr>' +
      '<tr><td>Weeks 2 to 3</td><td>Write the answers to the ten questions customers ask on the phone. One page for each main service.</td><td>Us, with your knowledge</td><td>Our work</td></tr>' +
      '<tr><td>Weeks 3 to 4</td><td>Fix the website basics: fast on mobile data, call and WhatsApp buttons, clear pages for each service and area.</td><td>Us</td><td>Our work</td></tr>' +
      '<tr><td>Week 4</td><td>Measure: searches, calls, direction requests and enquiries, in a written report you keep.</td><td>Us</td><td>Our work</td></tr>' +
      '</tbody></table></div>',
    '<p class="clt-note">On reviews, Google&rsquo;s ' + a('reviews', 'own tips') + ' say to ask customers, reply to them, and never offer a gift or a discount in return.</p>',
  ], 'city-free');

  b += '        <div class="clt-tool" id="clt-check">\n            <h2 class="section-title">The Kozhikode Google check: 10 points, 2 minutes</h2>\n            <p class="us-lead">Tick what is already true for your business. You get your score and your next three jobs, in the order that helps most. Nothing you tick leaves this page.</p>\n            <form id="clt-form">\n' +
    CHECKS.map((c, i) => '                <label><input type="checkbox" name="c' + i + '"> <span>' + c[0] + '</span></label>').join('\n') +
    '\n                <div class="clt-btns"><button type="submit" class="clt-btn">Show my next three jobs</button><button type="button" class="clt-btn ghost" id="clt-copy" hidden>Copy my list</button></div>\n            </form>\n            <div class="clt-result" id="clt-result" role="status" aria-live="polite" hidden></div>\n        </div>\n';

  b += block('Then a page that answers, not one that boasts', [
    'Once the profile is right, the difference is a page that says what you do, for whom, where, and what it involves. Specific beats polished. A page that answers &ldquo;Do you deliver to Koyilandy?&rdquo; or &ldquo;Are you open on Sunday?&rdquo; wins the customer who was about to call someone else.',
    'It is also what gets a business quoted in AI answers, which more and more decide what a buyer sees before any list of results. Clear facts, written plainly, in one place: that is what both Google and the AI assistants can pick up.',
  ], 'city-page');

  b += block('A local agency, a freelancer, or our Kochi team?', [
    'An honest table, because the right answer is not always us. Where we cannot speak for others, the table tells you what to ask.',
    '<p class="clt-swipe">Slide the table sideways to see every column.</p><div class="clt-scroll"><table class="clt-table"><thead><tr><th>What matters to you</th><th>A local Calicut agency</th><th>A freelancer</th><th>Our Kochi team</th></tr></thead><tbody>' +
      '<tr><td>Meeting in person</td><td>Easiest. They can walk in.</td><td>Depends on the person.</td><td>By call and message. A visit when it is useful.</td></tr>' +
      '<tr><td>Website, search and business software</td><td>Ask which of the three they build themselves.</td><td>Usually one skill.</td><td>All three from one team.</td></tr>' +
      '<tr><td>Who owns the accounts</td><td>Ask before you sign.</td><td>Ask before you start.</td><td>You do. We are added as users.</td></tr>' +
      '<tr><td>Seeing the work</td><td>Ask how often, and in what form.</td><td>Ask how often.</td><td>A staging URL every week, a written report every month.</td></tr>' +
      '<tr><td>Contract</td><td>Ask about the notice period.</td><td>Usually informal.</td><td>Month to month. No long-term contract.</td></tr>' +
      '</tbody></table></div>',
    'Choose a local agency if you want someone at your counter every week. Choose us if you want one team for the website, the search work and the system behind them, and you are happy to work mostly by call and message.',
  ], 'city-compare');

  b += block('We are in Kochi, and we say so', [
    'We do not rent a Calicut address to look local. Google&rsquo;s guidelines do not allow a profile at a place where a business does not really work, and a trusted partner should not start with a trick.',
    'What a Calicut business gets from us is the work, shown every week. And for the first conversation about something that will run your business, the people building it can come and see how you really work.',
  ], 'city-near');

  b += '        <div class="city-block city-src">\n            <h2 class="section-title">Sources</h2>\n            <ul class="clt-src">\n' +
    '                <li>Google Business Profile Help: ' + a('local', 'Tips to improve your local ranking on Google') + '</li>\n' +
    '                <li>Google Business Profile Help: ' + a('guide', 'Guidelines for representing your business on Google') + '</li>\n' +
    '                <li>Google Business Profile Help: ' + a('reviews', 'Tips to get more reviews') + '</li>\n' +
    '                <li>Google Search Central: ' + a('seo', 'Do you need an SEO?') + '</li>\n' +
    '            </ul>\n            <p class="clt-note">All four were read on 28 December 2026. Page updated on 28 December 2026.</p>\n        </div>\n';

  b += '    </div>\n</section>\n';
  b += '<script id="clt-script">(function(){var J=' + JSON.stringify(CHECKS.map(c => c[1])) + ';var f=document.getElementById("clt-form"),r=document.getElementById("clt-result"),c=document.getElementById("clt-copy");if(!f)return;var last="";f.addEventListener("submit",function(e){e.preventDefault();var b=f.querySelectorAll("input[type=checkbox]"),done=0,todo=[];for(var i=0;i<b.length;i++){if(b[i].checked)done++;else todo.push(J[i]);}var h="<strong class=\\"big\\">You have "+done+" of "+b.length+" in place.</strong>";if(!todo.length){h+="Your basics are in place. The next gains come from pages that answer customers&rsquo; questions and from mentions on well-known local sites.";last="Kozhikode Google check: "+done+" of "+b.length+" in place.";}else{var n=todo.slice(0,3);h+=(done>=7?"A strong start. ":done>=4?"A fair start. ":"Good news: the biggest gains are still ahead of you. ")+"Your next "+(n.length===1?"job":n.length+" jobs")+", in order:<ol>";last="Kozhikode Google check: "+done+" of "+b.length+" in place. Next jobs:";for(var k=0;k<n.length;k++){h+="<li>"+n[k]+"</li>";last+="\\n"+(k+1)+". "+n[k];}h+="</ol>";}r.innerHTML=h;r.hidden=false;c.hidden=false;r.scrollIntoView({block:"nearest",behavior:"smooth"});});c.addEventListener("click",function(){if(!last)return;var ok=function(){c.textContent="Copied";setTimeout(function(){c.textContent="Copy my list";},1800);};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(last).then(ok,function(){});}else{var t=document.createElement("textarea");t.value=last;document.body.appendChild(t);t.select();try{document.execCommand("copy");ok();}catch(x){}document.body.removeChild(t);}});})();</script>\n';
  b += '<!-- /clt-upgrade -->\n';
  return b;
}

function faqHtml() {
  return FAQS.map(f => {
    let ans = f.a;
    if (f.q === 'How much does it cost?') ans = ans.replace('our website design cost page', '<a href="/in/website-design-cost/">our website design cost page</a>');
    return '                <div class="faq-item">\n                    <button class="faq-trigger"><span>' + f.q + '</span><span class="faq-icon">+</span></button>\n                    <div class="faq-content"><p>' + ans + '</p></div>\n                </div>';
  }).join('\n');
}

const plain = t => t.replace(/&rsquo;/g, '\u2019').replace(/&ldquo;/g, '\u201C').replace(/&rdquo;/g, '\u201D').replace(/&mdash;/g, '\u2014').replace(/&amp;/g, '&').replace(/<[^>]+>/g, '');

function run() {
  let s = fs.readFileSync(FILE, 'utf8');

  // 1. body: from the city-body section (or an earlier upgrade) up to the questions section
  const faqStart = s.indexOf('<section class="tap-faq-section" id="city-faq">');
  let bodyStart = s.indexOf('<!-- clt-upgrade v1 -->');
  if (bodyStart < 0) bodyStart = s.indexOf('<section class="tap-section" id="city-body">');
  if (bodyStart < 0 || faqStart < 0 || faqStart < bodyStart) throw new Error('calicut_upgrade: body markers not found');
  s = s.slice(0, bodyStart) + bodyHtml() + s.slice(faqStart);

  // 2. questions, HTML: swap only the items, the small script that opens them stays in the section
  const secStart = s.indexOf('<section class="tap-faq-section" id="city-faq">');
  const secEnd = s.indexOf('</section>', secStart);
  if (secStart < 0 || secEnd < 0) throw new Error('calicut_upgrade: questions block not found');
  let sec = s.slice(secStart, secEnd);
  const itemRe = /\s*<div class="faq-item">[\s\S]*?<div class="faq-content">[\s\S]*?<\/div>\s*<\/div>/g;
  if (!itemRe.test(sec)) throw new Error('calicut_upgrade: no question items found');
  sec = sec.replace(itemRe, '');
  if (!sec.includes('<div class="faq-accordion">')) throw new Error('calicut_upgrade: accordion not found');
  sec = sec.replace('<div class="faq-accordion">', '<div class="faq-accordion">\n' + faqHtml() + '\n            ');
  s = s.slice(0, secStart) + sec + s.slice(secEnd);

  // 3. questions, data
  const ldRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let m, done = false;
  while ((m = ldRe.exec(s))) {
    if (!/"FAQPage"/.test(m[1])) continue;
    const data = JSON.parse(m[1]);
    const set = node => { node.mainEntity = FAQS.map(f => ({ '@type': 'Question', name: plain(f.q), acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })); };
    if (data['@type'] === 'FAQPage') set(data);
    else if (Array.isArray(data['@graph'])) data['@graph'].filter(n => n['@type'] === 'FAQPage').forEach(set);
    else throw new Error('calicut_upgrade: FAQPage shape not known');
    s = s.slice(0, m.index) + '<script type="application/ld+json">' + JSON.stringify(data) + '</script>' + s.slice(m.index + m[0].length);
    done = true; break;
  }
  if (!done) throw new Error('calicut_upgrade: FAQPage data not found');

  // 4. h1, description, dates, share picture
  s = s.replace(/<h1([^>]*)>[\s\S]*?<\/h1>/, (m, at) => '<h1' + at + '>' + H1 + '</h1>');
  const oldDesc = (s.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (oldDesc && oldDesc !== DESC) {
    s = s.split(oldDesc).join(DESC);
    s = s.split(plain(oldDesc)).join(DESC);
  }
  // every description line in the head says the same thing
  s = s.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*(")/g, (m, x, y) => x + DESC + y);
  s = s.replace(/"dateModified":\s*"[^"]*"/g, '"dateModified": "' + TODAY + '"');
  s = s.split('https://techauditpros.com/assets/images/og-share-cover.jpg').join('https://techauditpros.com/assets/images/in/calicut-share.jpg');

  if (/two hours/i.test(s)) throw new Error('calicut_upgrade: "two hours" is still on the page');
  fs.writeFileSync(FILE, s);
  console.log('  /in/calicut/ upgraded: ' + FAQS.length + ' questions, 3 tables, 10-point check');
}

module.exports = { run };
if (require.main === module) run();
