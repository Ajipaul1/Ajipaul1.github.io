'use strict';
// The two Kerala local pages were first built as copies of the main service pages with a local first screen
// (95% of their body text was word for word the same). This script gives each page its own content:
// its own six cards, a local section, its own wording of the six steps, its own seven questions (with the
// FAQPage data rebuilt to match), and its own heading on the proof section.
// Facts only: nothing here beyond what the main pages and the saved company facts already say.
//   usage: node scripts/seo/local_pages_unique.js      (safe to run again)
//   then:  node scripts/seo/build_chat_knowledge.js
// If tools/build-services.mjs (homepage preview folder) ever rebuilds these two pages, run this again.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const must = (ok, what) => { if (!ok) throw new Error('check failed: ' + what); };

const PAGES = [
  {
    file: 'in/website-design-kochi/index.html', proofId: 'work',
    cardsHead: ['What we build in Kochi', 'Websites for Kerala businesses, made to bring enquiries.', 'Designed, built and made ready for search by one team in Kochi.'],
    cards: [
      ['A design that is yours alone', 'No shared template. The layout, colours and words are made for your business and the customers you serve.'],
      ['Ready for local search', 'Pages built for searches with your service and your town in them, with the data Google and AI assistants read.'],
      ['Stores that sell across India', 'Catalogue, cart and checkout for selling in Kerala and well beyond it.'],
      ['The phone comes first', 'Most people will open your site on a phone, so that is the screen we design before any other.'],
      ['WhatsApp, calls and forms', 'Each enquiry button leads straight to your team, by chat, by call or by a short form.'],
      ['With you after launch', 'New pages, offers and fixes, handled by the same people who built the site.'],
    ],
    local: {
      eyebrow: 'Made for Kerala', h2: 'What a Kerala business website needs.',
      sub: 'Your next customer is already searching. These six points decide whether they find you, trust you and get in touch.',
      points: [
        ['English and Malayalam', 'English works for most searches, and a Malayalam page builds trust for local services. Give each language its own page address, so Google can show the right one to the right reader.'],
        ['Speed on mobile data', 'Google’s target is a page whose main content appears within 2.5 seconds, measured as <a href="https://web.dev/articles/vitals" rel="noopener">Core Web Vitals</a>. Right-sized pictures and light code get you there.'],
        ['A map listing that matches', 'For searches with a place name or “near me”, Google draws on your Business Profile. Your name, address and phone number on the website should match it letter for letter.'],
        ['Customers in the Gulf', 'Many Kerala businesses also serve Malayalis living in the UAE, Saudi Arabia and Qatar. We host on worldwide networks such as Vercel and Cloudflare, so pages open quickly there too.'],
        ['Payments people already use', 'An online store in India should take UPI, cards and net banking. These run through a payment gateway, which asks for your business bank account and documents, so start that early.'],
        ['Care with personal data', 'India’s <a href="https://www.meity.gov.in/data-protection-framework" rel="noopener">Digital Personal Data Protection Act, 2023</a> covers the names, phone numbers and emails your forms collect. Ask only for what you need, and say what you will do with it.'],
      ],
      note: 'Want to be found as well as look good? See our <a href="/seo-audit-kochi/">SEO company in Kochi</a> page. Running stock and billing on spreadsheets? See <a href="/in/erp-software-kerala/">ERP software in Kerala</a>.',
    },
    proof: ['Our work', 'Websites we built, live today.', 'Open each one on your own phone. Telgo Power Projects and PowerZone are Kerala companies.'],
    stepsHead: 'How a website project runs with us.',
    steps: [
      ['Write to us', 'A few lines on the enquiry form or WhatsApp: what you sell, where you sell it, and what the site should do for you.'],
      ['We study the business', 'We look at the site you have now, if there is one, and at what your customers need from the new one.'],
      ['Scope and price in writing', 'A written list of pages and features, with the price, reaches you before any work begins.'],
      ['Design, then build', 'You see the pages taking shape, phone layout first, and tell us what to change.'],
      ['Launch and handover', 'The site goes live and we show your team how to use it.'],
      ['Care after launch', 'More pages, changes and fixes whenever the business needs them.'],
    ],
    faq: [
      ['Is TechAuditPros a Kochi company?', 'Yes. TechAuditPros is based in Kochi, Kerala. We design and build websites for businesses in Kochi and across Kerala, and for clients in the rest of India and abroad.'],
      ['Do we have to be in Kochi to work with you?', 'No. Wherever you are in Kerala, from Thiruvananthapuram to Kasaragod, the work runs the same way: calls on Google Meet and updates on WhatsApp. If you would like to meet in Kochi, say so when you write to us.'],
      ['Can the website be in Malayalam as well as English?', 'Yes. A website can carry English and Malayalam pages side by side. You supply or approve the Malayalam wording, and each language gets its own page address so Google can show the right one.'],
      ['Which websites have you built for Kerala businesses?', 'Telgo Power Projects, a power infrastructure company in Kerala, and PowerZone, electrical contractors in Kochi, are live websites we designed and built. Oneiro Interiors is a third. You can open all three from this page.'],
      ['Will my business show up for searches in my town?', 'No company can honestly promise a position, because Google decides that. What we build in from the start is what local search needs: a clear page for each service, fast loading on phones, and business details that match your Google Business Profile. Ongoing search work is our SEO, AEO and GEO service.'],
      ['What do you need from us to begin?', 'A short note on what your business does, your logo and photos if you have them, and one or two websites you like. If you already own a domain name, keep its login details ready.'],
      ['How is the price of a website decided?', 'There is no fixed price list. Once we understand the business and the pages you need, you get the scope and the price in writing, before any work starts.'],
    ],
  },
  {
    file: 'in/erp-software-kerala/index.html', proofId: 'erp',
    cardsHead: ['TAP ERP for Kerala businesses', 'Run the whole business from one screen.', 'Our own ERP, built in Kochi and shaped around each business that uses it.'],
    cards: [
      ['Mapped to your working day', 'We study how your orders, stock and bills move today, then build the system around that.'],
      ['One set of numbers', 'Stock, orders, jobs and billing share one system, so the godown, the counter and the office see the same figures.'],
      ['A desk for each role', 'Owner, accounts, stores and sales each log in to the screens made for their work.'],
      ['Your old records come along', 'Spreadsheets, customer lists and opening stock are loaded in, so day one starts with real figures.'],
      ['Money in and money out', 'What customers owe you and what you owe suppliers, on one dashboard beside your stock.'],
      ['Made for your trade', 'Distribution, shipyards, construction and automotive so far, each with screens of its own.'],
    ],
    local: {
      eyebrow: 'Made for Kerala', h2: 'What an ERP must handle for a Kerala business.',
      sub: 'Good software should make the working day lighter. Put these six questions to any ERP company you speak to, including us.',
      points: [
        ['GST invoices and e-invoicing', 'Above the turnover limit, 5 crore rupees since August 2023, each business-to-business invoice is reported to the <a href="https://einvoice1.gst.gov.in/" rel="noopener">government invoice portal</a>, which returns a reference number and a QR code to print on it. Ask how the ERP will produce these.'],
        ['E-way bills', 'Goods worth more than 50,000 rupees generally need an <a href="https://ewaybillgst.gov.in/" rel="noopener">e-way bill</a> before they move. If lorries leave your godown daily, the details should come from the invoice, not be typed twice.'],
        ['Branches and godowns', 'Many Kerala distributors keep a main godown and smaller stock points in other districts. A transfer between them should be one entry that both sides see at once.'],
        ['Credit sales and collections', 'Where trade runs on credit, you need to see for each customer what is due, how old it is and who is following it up.'],
        ['Jobs, not only items', 'Shipyards, fabricators and contractors earn by the job. Materials, labour and stages have to be tracked against each job to know whether it made money.'],
        ['Your accountant’s books', 'Many firms keep their final accounts with an accountant, in separate accounting software. Decide early which figures live in the ERP and which are handed over.'],
      ],
      note: 'TAP ERP is built for each business, so points like these are settled with you in the written scope before any work starts. See how one system runs a whole shipyard in our <a href="/results/viraat-marine-erp/">shipyard ERP case study</a>. Need a website as well? See <a href="/in/website-design-kochi/">website design in Kochi</a>.',
    },
    proof: ['Our work', 'Built in Kochi, in use today.', 'The tyre distributor version is open as a demo. Click through it yourself.'],
    stepsHead: 'From the first call to go-live, in six steps.',
    steps: [
      ['Start with a message', 'Tell us your trade and where the daily work gets stuck. The form, WhatsApp or a Google Meet call all reach us.'],
      ['We map the work', 'Orders, stock, purchases and billing: we write down how each one moves through your business now.'],
      ['Scope and price on paper', 'You approve what will be built, and the price, before we build anything.'],
      ['Built in stages', 'You try each part as it is ready and tell us what does not fit.'],
      ['Go-live with your team', 'Your records are moved in and each person is shown their own desk.'],
      ['Support that continues', 'New reports, new parts and fixes as the business grows.'],
    ],
    faq: [
      ['Is TechAuditPros an ERP company in Kerala?', 'Yes. We are based in Kochi and build custom ERP software for businesses in Kerala and the rest of India. Our ERP runs a shipyard in Kerala, and the tyre distributor version is open as a live demo.'],
      ['Which Kerala businesses is TAP ERP suited to?', 'Businesses that have outgrown spreadsheets and separate billing tools. We have built it for a tyre distributor and for a shipyard, and we have versions for construction and automotive businesses.'],
      ['Can I see the ERP before talking to anyone?', 'Yes. Open the tyre distributor demo from this page. It holds sample data, so you can click through stock, invoices, money to collect and the dashboard without signing up.'],
      ['We are outside Kochi. Does that matter?', 'No. Wherever you are in Kerala, the work runs the same way: calls on Google Meet, updates on WhatsApp, and each part of the system shown to you as it is built. If you would like to meet in Kochi, say so when you write to us.'],
      ['What happens to our existing records?', 'They move with you. Spreadsheets, customer lists and opening stock are loaded into the system before go-live, so your team does not start from an empty screen.'],
      ['How is the price of an ERP worked out?', 'There is no package price. We first learn how the business runs, then send the scope and the price in writing. Work begins only after you agree.'],
      ['How do we begin?', 'Press “Start a Project” or send a WhatsApp message, and tell us your trade and your biggest daily problem. You choose how we reply: WhatsApp, email or a Google Meet call.'],
    ],
  },
];

const CSS = `
/* ---------- local section (Kerala pages) ---------- */
.step p a, .loc-note a{ color:#fff; border-bottom:1px solid var(--acc-hi); }
.loc-note{ margin:2rem 0 0; max-width:52rem; font:300 1.04rem/1.62 'Outfit',sans-serif; color:var(--soft); }
`;
const BANNED = /\bfree\b|US\$|₹|guarantee|19 desks|45 days|own the code|month to month|Aji|Proprietor|GSTIN|GST-registered|Appliance|Sherwood|Kothamangalam/i;

for (const p of PAGES) {
  const f = path.join(ROOT, p.file);
  let h = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  const sect = (open) => { const i = h.indexOf(open); must(i >= 0, 'section ' + open + ' in ' + p.file); const j = h.indexOf('</section>', i) + 10; return [i, j]; };
  must(!BANNED.test(JSON.stringify(p).replace(/Can you guarantee/g, '')), 'no banned wording in the new text of ' + p.file);
  for (const m of JSON.stringify(p).matchAll(/href=\\"(\/[^\\"#]*)/g)) must(fs.existsSync(path.join(ROOT, m[1], 'index.html')), 'link exists: ' + m[1]);

  // 1. six cards, keeping the six icons
  let [a, b] = sect('<section class="s8 tap" aria-labelledby="what-h">');
  const icons = h.slice(a, b).match(/<svg class="tapc__i"[\s\S]*?<\/svg>/g) || [];
  must(icons.length === 6, 'six card icons in ' + p.file);
  const cards = p.cards.map(([t, d], i) => `      <div class="tapc rv" style="--d:${i * 60}ms">${icons[i]}<h3>${t}</h3><p>${d}</p></div>`).join('\n');
  const cardsHtml = `<section class="s8 tap" aria-labelledby="what-h">
  <div class="w8">
    <div class="head8 rv"><div>
      <p class="eyebrow">${p.cardsHead[0]}</p>
      <h2 class="h8" id="what-h">${p.cardsHead[1]}</h2>
      <p class="sub8">${p.cardsHead[2]}</p>
    </div></div>
    <div class="tap__grid">
${cards}
    </div>
  </div>
</section>`;
  // 2. the local section, right after the cards
  const L = p.local;
  const localHtml = `<section class="s8" aria-labelledby="loc-h">
  <div class="w8">
    <div class="head8 rv"><div>
      <p class="eyebrow">${L.eyebrow}</p>
      <h2 class="h8" id="loc-h">${L.h2}</h2>
      <p class="sub8">${L.sub}</p>
    </div></div>
    <div class="steps">
${L.points.map(([t, d]) => `      <div class="step rv"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
    </div>
    <p class="loc-note rv">${L.note}</p>
  </div>
</section>`;
  h = h.slice(0, a) + cardsHtml + '\n' + localHtml + h.slice(b);
  // a second run: drop the older copy of the local section that now follows the new one
  const first = h.indexOf('<section class="s8" aria-labelledby="loc-h">'), second = h.indexOf('<section class="s8" aria-labelledby="loc-h">', first + 10);
  if (second > 0) { const e = h.indexOf('</section>', second) + 10; h = h.slice(0, second).replace(/\n$/, '') + h.slice(e); }

  // 3. heading of the proof section (the films and captions stay)
  [a, b] = sect(`<section class="s8 ${p.proofId === 'work' ? 'lite' : 'erp'}" id="${p.proofId}"`);
  let proof = h.slice(a, b);
  const before = proof;
  proof = proof.replace(/<p class="eyebrow">[^<]*<\/p>/, `<p class="eyebrow">${p.proof[0]}</p>`)
    .replace(new RegExp(`(<h2 class="h8" id="${p.proofId}-h">)[^<]*(</h2>)`), `$1${p.proof[1]}$2`)
    .replace(/<p class="sub8">[^<]*<\/p>/, `<p class="sub8">${p.proof[2]}</p>`);
  must(proof.includes(p.proof[1]) && proof.includes(p.proof[2]) && proof.length !== before.length - 1, 'proof heading set in ' + p.file);
  h = h.slice(0, a) + proof + h.slice(b);

  // 4. the six steps in this page's own words
  [a, b] = sect('<section class="s8" aria-labelledby="how-h">');
  let how = h.slice(a, b);
  how = how.replace(/(<h2 class="h8" id="how-h">)[^<]*(<\/h2>)/, `$1${p.stepsHead}$2`)
    .replace(/<div class="steps">[\s\S]*?\n    <\/div>/, `<div class="steps">\n${p.steps.map(([t, d]) => `      <div class="step rv"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}\n    </div>`);
  must(how.includes(p.stepsHead) && how.includes(p.steps[5][1]), 'steps set in ' + p.file);
  h = h.slice(0, a) + how + h.slice(b);

  // 5. the questions, and their data
  [a, b] = sect('<section class="s8 lite" aria-labelledby="faq-h">');
  let faq = h.slice(a, b);
  faq = faq.replace(/<div class="faq8 rv">[\s\S]*?\n    <\/div>/, `<div class="faq8 rv">\n${p.faq.map(([q, t], i) => `      <details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${t}</p></details>`).join('\n')}\n    </div>`);
  h = h.slice(0, a) + faq + h.slice(b);
  let done = 0;
  h = h.replace(/<script type="application\/ld\+json">\n([\s\S]*?)\n<\/script>/g, (all, json) => {
    const d = JSON.parse(json); if (d['@type'] !== 'FAQPage') return all; done++;
    d.mainEntity = p.faq.map(([q, t]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: t } }));
    return '<script type="application/ld+json">\n' + JSON.stringify(d, null, 2) + '\n</script>';
  });
  must(done === 1, 'one FAQPage data block in ' + p.file);

  // 6. styles for the local section
  if (!h.includes('/* ---------- local section (Kerala pages) ---------- */')) {
    const k = h.indexOf('.faq8 details p{'); must(k > 0, 'style block in ' + p.file);
    const e = h.indexOf('</style>', k); h = h.slice(0, e) + CSS.trimStart() + h.slice(e);
  }

  // ---------- checks ----------
  must((h.match(/<h1[ >]/g) || []).length === 1, 'one main heading');
  must((h.match(/aria-labelledby="loc-h"/g) || []).length === 1, 'one local section');
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  for (const [q, t] of p.faq) must(h.includes(`<summary>${q}</summary><p>${t}</p>`), 'each question in the data is on the page, word for word');
  fs.writeFileSync(f, h.replace(/\n/g, '\r\n'));
  console.log(p.file + ': cards 6, local points ' + L.points.length + ', steps 6, questions ' + p.faq.length);
}
