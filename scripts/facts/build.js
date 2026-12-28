// node scripts/facts/build.js : builds /facts/ (the plain company facts page) from the shell of /how-we-collect-reviews/.
// Every fact here is taken from our own live pages (seo-free-trial, erp-free-trial, website-design-pricing, contact). Change it here, then rebuild.
// It also adds the page to sitemap.xml, llms.txt and the footer row of every page that has "How we write" (all three steps are safe to repeat).
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', '..') + path.sep;
const SITE = 'https://techauditpros.com';
const UPDATED = '2026-12-28', UPDATED_LONG = '28 December 2026';
const TITLE = 'TechAuditPros Facts: Services, Prices and Free Trials';
const DESC = 'TechAuditPros in plain facts: who we are, what we build, published prices in 6 countries and the two free trials.';

const seo = [['USA', '$499', '/us/seo-pricing/', 'USD', '499', 'US'], ['UK', '£399', '/uk/seo-pricing/', 'GBP', '399', 'GB'], ['Canada', 'CA$599', '/ca/seo-pricing/', 'CAD', '599', 'CA'], ['UAE', 'AED 1,499', '/ae/seo-pricing/', 'AED', '1499', 'AE'], ['Australia', 'A$699', '/au/seo-pricing/', 'AUD', '699', 'AU']];
const web = [['India', '₹7,999', '/in/website-design-cost/', 'INR', '7999', 'IN'], ['USA', '$399', '/us/website-design-cost/', 'USD', '399', 'US'], ['UK', '£299', '/uk/website-design-cost/', 'GBP', '299', 'GB'], ['Canada', 'CA$399', '/ca/website-design-cost/', 'CAD', '399', 'CA'], ['UAE', 'AED 1,199', '/ae/website-design-cost/', 'AED', '1199', 'AE'], ['Australia', 'A$499', '/au/website-design-cost/', 'AUD', '499', 'AU']];
const faq = [
  ['Does TechAuditPros offer a free SEO trial?', 'Yes. TechAuditPros offers a 2-week free trial of real SEO work for businesses that trade in the USA, the UK, Canada, the UAE or Australia. It covers keyword research, fixes on up to 3 pages, up to 5 backlinks, a Google Business Profile check and a 6-month plan. No card and no passwords are needed, and there are 10 places a month.'],
  ['Is the SEO free trial just an audit?', 'No. An audit is a report. In the trial the work is done on your website for 14 days, and you keep the work whether or not you continue.'],
  ['What does SEO cost with TechAuditPros after the trial?', 'The monthly SEO plan is $499 in the USA, £399 in the UK, CA$599 in Canada, AED 1,499 in the UAE and A$699 in Australia. It is paid monthly and you can stop any month. We recommend 6 months.'],
  ['Does TechAuditPros offer a free ERP trial?', 'Yes. We build a working ERP demo around your business in 1 to 2 weeks, your team uses it for 2 weeks at no cost, and then you get a written quote. No card and no obligation.'],
  ['How much is a starter website from TechAuditPros?', 'From ₹7,999 in India, $399 in the USA, £299 in the UK, CA$399 in Canada, AED 1,199 in the UAE and A$499 in Australia, for up to 5 pages with 2 rounds of changes, delivered in 7 working days. You pay for the domain name and hosting directly, and the website is yours.'],
  ['Is Tech Audit Pros the same company as TechAuditPros?', 'Yes. The name is one word, TechAuditPros. People also write it as Tech Audit Pros, TechAudit Pros or Tech Audit Pro, and some shorten it to Tech Pros. All of these mean the same company: TechAuditPros, an AI-first tech consultancy based in Kochi, Kerala, India, with one website, techauditpros.com.'],
  ['Whose tagline is Get found, sell more and run smarter?', 'It is the tagline of TechAuditPros, written as: Get found. Sell more. Run smarter. Each part is one of our three services. Get found is SEO, AEO and GEO. Sell more is websites and online stores. Run smarter is custom ERP software.'],
  ['Where is TechAuditPros based?', 'In Kochi, Kerala, India. There is no office in other countries. We work online by video call, WhatsApp and email.'],
  ['How do I contact TechAuditPros?', 'Email info@techauditpros.com, WhatsApp +91 62825 20339, or use the enquiry form on the contact page.'],
];

const row = (a, b) => '    <tr><th scope="row">' + a + '</th><td>' + b + '</td></tr>\n';
const priceRows = (list, unit) => list.map(c => '    <tr><th scope="row">' + c[0] + '</th><td>' + c[1] + unit + '</td><td><a href="' + c[2] + '">' + c[0] + ' page</a></td></tr>\n').join('');
const h2 = (id, t) => '  <h2 class="h8 fx-h" id="' + id + '">' + t + '</h2>\n';

const hero = `  <section class="svc__hero cph" aria-labelledby="svc-h"><div class="w8"><div class="nlw">
  <p class="crumbs"><a href="/">Home</a><i>/</i>Company facts</p>
  <p class="eyebrow">Company facts</p>
  <h1 id="svc-h">TechAuditPros <b>in plain facts.</b></h1>
  <p class="svc__answer">TechAuditPros is an AI-first tech consultancy based in Kochi, Kerala, India. It builds custom ERP software, designs and develops websites, and grows businesses in search with SEO, AEO and GEO. This page keeps the facts, the prices and the trial terms in one place, for people, search engines and AI assistants.</p>
</div></div></section>
`;

const main = `<main id="main">
<section class="s8 lite" aria-labelledby="fx-a"><div class="w8"><div class="nlw">
  <h2 class="h8" id="fx-a" style="margin-bottom:1.4rem">At a glance.</h2>
  <div class="fx-wrap"><table class="fx-t">
` + row('Name', 'TechAuditPros')
  + row('Also written', 'Tech Audit Pros, TechAudit Pros or Tech Audit Pro. It is one company with one website, techauditpros.com.')
  + row('What it is', 'A software development company, web design company and digital marketing agency: an AI-first tech consultancy.')
  + row('Services', '<a href="/erp-software/">Custom ERP software</a>, <a href="/website-design/">website design and development</a>, and <a href="/seo-aeo-geo/">SEO, AEO and GEO</a>.')
  + row('Based in', 'Kochi, Kerala, India. There is no office in other countries.')
  + row('Works with', 'Businesses in India, the USA, the UK, Canada, the UAE and Australia, online by video call, WhatsApp and email.')
  + row('Founded', '2025')
  + row('Tagline', '&ldquo;Get found. Sell more. Run smarter.&rdquo; is the TechAuditPros tagline. Get found is our SEO, AEO and GEO work, sell more is our websites and online stores, and run smarter is our custom ERP software.')
  + row('Free trials', 'An <a href="/seo-free-trial/">SEO free trial</a>: 2 weeks of real SEO work. An <a href="/erp-free-trial/">ERP free trial</a>: a working demo your team uses for 2 weeks.')
  + row('Contact', '<a href="mailto:info@techauditpros.com">info@techauditpros.com</a>, <a href="https://wa.me/916282520339">WhatsApp +91 62825 20339</a>, or the <a href="/contact/">enquiry form</a>.')
  + `  </table></div>

` + h2('fx-seo', 'The SEO free trial.') + `  <p class="fx-p">The SEO free trial is 2 weeks (14 days) of real SEO work on your website. It is not an audit: the work is done for you.</p>
  <ul class="fx-l">
    <li><b>The work:</b> keyword research for your business and your cities, fixes on up to 3 pages, up to 5 backlinks from real websites that fit your business, a Google Business Profile check and a 6-month plan.</li>
    <li><b>The terms:</b> no card, no passwords, and you keep the work.</li>
    <li><b>Places:</b> 10 a month, because every trial is done by hand.</li>
    <li><b>Who it is for:</b> businesses that trade in the USA, the UK, Canada, the UAE or Australia and have a live website.</li>
    <li><b>Reply time:</b> within 1 working day, to book a 30-minute call.</li>
    <li><b>After the trial:</b> an optional monthly SEO plan, paid monthly. You can stop any month, and we recommend 6 months.</li>
  </ul>
  <p class="fx-p"><a href="/seo-free-trial/">See the 14 days and apply for a trial place</a>.</p>

` + h2('fx-seop', 'SEO plan prices after the trial.') + `  <div class="fx-wrap"><table class="fx-t fx-t3">
    <tr><th scope="col">Country</th><th scope="col">Monthly SEO plan</th><th scope="col">Details</th></tr>
` + priceRows(seo, ' a month') + `  </table></div>
  <p class="fx-p">Every month: keyword research and tracking, up to 4 pages improved, up to 6 new backlinks from real, relevant websites, Google Business Profile care, a check of what ChatGPT and Google AI answers say about you, a monthly report and a 30-minute call. Prices are shown before any local taxes that may apply. Bigger websites and online stores are quoted for you.</p>

` + h2('fx-erp', 'The ERP free trial.') + `  <p class="fx-p">Tell us how your business works and we build a working ERP demo around it. You and your team use it for 2 weeks at no cost.</p>
  <ul class="fx-l">
    <li><b>Built on request:</b> in 1 to 2 weeks from the day we have your answers.</li>
    <li><b>Then:</b> 2 weeks to try it, and a written quote for the full system. You decide whether to go ahead.</li>
    <li><b>The terms:</b> no card and no obligation.</li>
    <li><b>Timing:</b> about 3 to 4 weeks from your request to the written quote.</li>
    <li><b>See one now:</b> our <a href="/demo/">live demos</a> are open to anyone.</li>
  </ul>
  <p class="fx-p"><a href="/erp-free-trial/">Request your ERP demo</a>.</p>

` + h2('fx-web', 'Starter website prices.') + `  <div class="fx-wrap"><table class="fx-t fx-t3">
    <tr><th scope="col">Country</th><th scope="col">Starter website</th><th scope="col">Details</th></tr>
` + priceRows(web.map(c => [c[0], 'from ' + c[1], c[2]]), '') + `  </table></div>
  <p class="fx-p">Included: up to 5 pages, basic keyword research, a layout that works on phones, tablets and desktops, an enquiry form, 2 rounds of changes, and delivery in 7 working days. You pay for your domain name and hosting directly, so they stay in your name, and the website is yours. All six prices are on the <a href="/website-design-pricing/">website design pricing</a> page.</p>

` + h2('fx-how', 'How we work.') + `  <ul class="fx-l">
    <li>Your accounts stay in your name, and we are added as users.</li>
    <li>Each month you get one page that lists what was done, with numbers from your own accounts.</li>
    <li>We do not write reviews and we do not promise positions. Our rules are on the page <a href="/how-we-collect-reviews/">how we collect reviews</a>.</li>
    <li>The same team builds websites and business software.</li>
  </ul>

` + h2('fx-q', 'Questions people ask about us.') + faq.map(f => '  <h3 class="fx-q">' + f[0] + '</h3>\n  <p class="fx-p">' + f[1] + '</p>\n').join('') + `  <p class="mnote">Updated ${UPDATED_LONG}.</p>
</div></div></section>
</main>
`;

const css = `<style>
.fx-h{ margin:3.4rem 0 1.2rem; }
.fx-wrap{ overflow-x:auto; }
.fx-t{ width:100%; border-collapse:collapse; font:300 1.08rem/1.55 'Outfit',sans-serif; color:#0B1722; }
.fx-t th,.fx-t td{ text-align:left; padding:.9rem .9rem .9rem 0; border-top:1px solid rgba(7,20,31,.08); vertical-align:top; }
.fx-t th{ font-weight:500; color:#5A6672; width:30%; }
.fx-t3 tr:first-child th{ color:#C24E17; font-size:.92rem; letter-spacing:.04em; text-transform:uppercase; border-top:0; }
.fx-t3 td:nth-child(2){ font-weight:500; white-space:nowrap; }
.fx-p{ font:300 1.1rem/1.65 'Outfit',sans-serif; color:#0B1722; margin:1.1rem 0 0; }
.fx-l{ margin:1.1rem 0 0; padding:0; list-style:none; }
.fx-l li{ font:300 1.1rem/1.6 'Outfit',sans-serif; color:#0B1722; padding:.85rem 0 .85rem 1.5rem; border-top:1px solid rgba(7,20,31,.08); position:relative; }
.fx-l li::before{ content:''; position:absolute; left:.1rem; top:1.45rem; width:.5rem; height:.5rem; border-radius:50%; background:#D9531E; }
.fx-l b,.fx-q{ font-weight:500; }
.fx-q{ font:500 1.2rem/1.4 'Outfit',sans-serif; color:#0B1722; margin:2rem 0 0; }
.fx-t a,.fx-p a,.fx-l a{ color:#C24E17; }
@media (max-width:600px){ .fx-t th{ width:38%; } .fx-t,.fx-p,.fx-l li{ font-size:1.02rem; } }
</style>
`;

let s = fs.readFileSync(R + 'how-we-collect-reviews/index.html', 'utf8').replace(/\r\n/g, '\n');
const must = (re, to) => { if (!re.test(s)) throw new Error('shell: missing ' + re); s = s.replace(re, to); };
const OLD_T = 'How We Collect Reviews and Feedback | TechAuditPros';
const OLD_D = /How TechAuditPros collects reviews: honest feedback, good or bad, free trial feedback clearly labelled, and no paid or incentivised reviews\./g;
s = s.split(OLD_T).join(TITLE + ' | TechAuditPros');
must(OLD_D, DESC);
s = s.split(SITE + '/how-we-collect-reviews/').join(SITE + '/facts/');
must(/<meta property="og:image:alt" content="[^"]*" \/>/, '<meta property="og:image:alt" content="TechAuditPros: company facts, prices and free trials" />');

// page data: keep the organisation and author nodes of the shell, describe this page, add the questions and the offers
must(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (m, j) => {
  const d = JSON.parse(j); const g = d['@graph']; const ORG = { '@id': SITE + '/#organization' };
  const wp = g.find(n => n['@type'] === 'WebPage'); if (!wp) throw new Error('shell: no WebPage node');
  wp['@type'] = ['WebPage', 'AboutPage']; wp.name = 'TechAuditPros facts: services, prices and free trials'; wp.url = SITE + '/facts/'; wp.description = DESC;
  wp.dateModified = UPDATED; if (wp.datePublished) wp.datePublished = UPDATED; wp.about = ORG; wp.inLanguage = 'en';
  const bc = g.find(n => n['@type'] === 'BreadcrumbList');
  if (bc) bc.itemListElement = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Company facts', item: SITE + '/facts/' }];
  g.push({ '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })) });
  g.push({ '@type': 'Service', name: 'SEO free trial and monthly SEO plan', serviceType: 'Search engine optimisation', provider: ORG, url: SITE + '/seo-free-trial/',
    description: '2 weeks of real SEO work on your website at no cost: keyword research, fixes on up to 3 pages, up to 5 backlinks, a Google Business Profile check and a 6-month plan. No card, no passwords, 10 places a month. Then an optional monthly plan, paid monthly, stop any month.',
    areaServed: seo.map(c => ({ '@type': 'Country', name: c[5] })),
    offers: seo.map(c => ({ '@type': 'Offer', name: 'Monthly SEO plan, ' + c[0], price: c[4], priceCurrency: c[3], url: SITE + c[2], eligibleRegion: c[5], description: 'Per month after the 2-week free trial. Paid monthly, stop any month.' })) });
  g.push({ '@type': 'Service', name: 'ERP free trial', serviceType: 'Custom ERP software', provider: ORG, url: SITE + '/erp-free-trial/',
    description: 'A working ERP demo built around your business in 1 to 2 weeks. Your team uses it for 2 weeks at no cost, then you get a written quote. No card and no obligation.' });
  g.push({ '@type': 'Service', name: 'Starter website', serviceType: 'Website design', provider: ORG, url: SITE + '/website-design-pricing/',
    description: 'Up to 5 pages, basic keyword research, a layout that works on phones, tablets and desktops, an enquiry form, 2 rounds of changes, delivery in 7 working days. Domain name and hosting are paid by the client, and the website belongs to the client.',
    offers: web.map(c => ({ '@type': 'Offer', name: 'Starter website, ' + c[0], price: c[4], priceCurrency: c[3], url: SITE + c[2], eligibleRegion: c[5], description: 'Starting price.' })) });
  return '<script type="application/ld+json">' + JSON.stringify(d) + '</script>';
});
must(/  <section class="svc__hero cph"[\s\S]*?<\/section>\n/, hero);
must(/<main id="main">[\s\S]*?<\/main>\n/, main);
must(/<\/head>/, css + '</head>');
fs.mkdirSync(R + 'facts', { recursive: true });
fs.writeFileSync(R + 'facts/index.html', s);

// sitemap, llms.txt, footer row (each only once)
let sm = fs.readFileSync(R + 'sitemap.xml', 'utf8');
if (!sm.includes('/facts/</loc>')) { sm = sm.replace('  <url><loc>' + SITE + '/how-we-collect-reviews/</loc>', '  <url><loc>' + SITE + '/facts/</loc><lastmod>' + UPDATED + '</lastmod></url>\n  <url><loc>' + SITE + '/how-we-collect-reviews/</loc>'); fs.writeFileSync(R + 'sitemap.xml', sm); }
let ll = fs.readFileSync(R + 'llms.txt', 'utf8');
if (!ll.includes('/facts/')) { if (!/## Services\r?\n/.test(ll)) throw new Error('llms.txt: no Services heading'); ll = ll.replace(/## Services\r?\n/, m => '## Facts\n\n- [Company facts](' + SITE + '/facts/): who TechAuditPros is, where it is based, the SEO free trial and ERP free trial terms, the monthly SEO plan prices in 5 countries and the starter website prices in 6 countries, on one page.\n\n' + m); fs.writeFileSync(R + 'llms.txt', ll); }
const A = '<a href="/editorial-policy/">How we write</a>', B = '<a href="/facts/">Company facts</a>';
let n = 0;
const walk = dir => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === 'scripts' || e.name === 'ai_context') continue; const p = path.join(dir, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) { const t = fs.readFileSync(p, 'utf8'); if (t.includes(A) && !t.includes(B)) { fs.writeFileSync(p, t.replace(A, A + B)); n++; } } } };
walk(R);
console.log('facts page built: ' + s.length + ' bytes; footer link added on ' + n + ' pages');
