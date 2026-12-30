'use strict';
// Target: "local seo" in Canada, as a guide that feeds /ca/seo-services/ (which already shows on Google for
// "local seo services" and "local seo agency" in Canada) instead of competing with it. Canada set of 28 Dec 2026.
// Angle: what Google says decides the map results, then the details that are Canadian: the 2027 public holidays to set
// special hours for, service areas in a very large country, the Canadian address, and two languages.
// Not repeated here: the 10-point check of /in/calicut/, the rules page /blog/seo-company-canada/.
// Sources read on 28 Dec 2026. No competitor names, no prices. Four pictures, no film (owner's rule of 28 Dec 2026).
const IMG = '/assets/images/blog/local-seo-canada/';
// Pictures redone 30 Dec 2026 on the owner's word (rule 8): candid and ordinary, nobody looks at the camera, a business that can afford real search work: a roofing company in Halifax with an office, a crew and trucks. Reference photos of Halifax roofing companies looked at first.

// Names and notes from the Canada Revenue Agency's list of public holidays. 2027 dates worked out from the calendar.
const HOL = [
  ['New Year', 'Friday, 1 January', ''],
  ['Good Friday', 'Friday, 26 March', ''],
  ['Easter Monday', 'Monday, 29 March', ''],
  ['Victoria Day', 'Monday, 24 May', ''],
  ['Saint-Jean-Baptiste Day', 'Thursday, 24 June', 'qc'],
  ['Canada Day', 'Thursday, 1 July', ''],
  ['Civic Holiday', 'Monday, 2 August', 'roc'],
  ['Labour Day', 'Monday, 6 September', ''],
  ['National Day for Truth and Reconciliation', 'Thursday, 30 September', ''],
  ['Thanksgiving Day', 'Monday, 11 October', ''],
  ['Remembrance Day', 'Thursday, 11 November', ''],
  ['Christmas Day', 'Saturday, 25 December', ''],
  ['Boxing Day', 'Sunday, 26 December', ''],
];
const NOTE = { qc: 'Quebec only', roc: 'Not in Quebec', '': 'All of Canada' };
const holRows = HOL.map(([n, d, w]) => `<tr data-w="${w}"><th scope="row">${n}</th><td>${d}</td><td class="us">${NOTE[w]}</td></tr>`).join('\n');

const TOOL = `
<style>
.lhf{ display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin:18px 0 6px; } .lhf b{ margin-right:6px; }
.lhf button{ min-height:48px; padding:9px 16px; font:inherit; font-weight:600; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.lhf button[aria-pressed=true]{ background:#12355B; border-color:#12355B; color:#fff; } .lhf button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.lhf-n{ margin:0 0 10px; font-weight:600; color:#0B2036; } #lh-table tr[hidden]{ display:none; }
</style>
<div class="lhf" id="lhf" role="group" aria-label="Show the holidays for"><b>Show the list for:</b><button type="button" data-v="" aria-pressed="true">All of Canada</button><button type="button" data-v="qc" aria-pressed="false">A business in Quebec</button><button type="button" data-v="roc" aria-pressed="false">A business outside Quebec</button></div>
<p class="lhf-n" id="lhf-n" aria-live="polite">13 dates to check in 2027.</p>
<script>
(function () {
  var bar = document.getElementById('lhf'), n = document.getElementById('lhf-n');
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-v]'); if (!b) return; var v = b.dataset.v, c = 0;
    bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    document.querySelectorAll('#lh-table tbody tr').forEach(function (r) { var w = r.dataset.w, show = !v || !w || w === v; r.hidden = !show; if (show) c++; });
    n.textContent = c + ' dates to check in 2027' + (v === 'qc' ? ' for a business in Quebec.' : v === 'roc' ? ' for a business outside Quebec.' : '.');
  });
})();
</script>`;

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}lsc-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

module.exports = {
  url: '/blog/local-seo-canada/',
  title: 'Local SEO in Canada: Map Results, Hours and Two Languages',
  description: 'Local SEO in Canada: what decides the map results, the 2027 holiday hours to set, and French. Try 2 weeks of real SEO work first, no card.',
  h1: 'Local SEO in Canada: what decides the map results, and four Canadian details',
  lede: 'When somebody in Canada searches for a plumber, a dentist or a roofer, the first thing they often see is a map with a few businesses on it. Getting onto that map is called local SEO. Google has said plainly what decides it, and nobody can buy a place. This guide gives Google\'s own three factors, and then the details that are particular to Canada: the holidays, the distances, the address and the two languages.',
  datePublished: '2026-12-28',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Local SEO in Canada: the owner of a roofing company in Halifax and her crew lead look at a phone beside their pickup truck, a shingled house behind them.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What decides local ranking on Google?', 'Which holidays need special hours in Canada?', 'How big can a service area be?', 'Can I pay Google for a better local ranking?'],
  llms: 'Local SEO in Canada. Google says local results are mainly based on relevance, distance and prominence, and that there is no way to request or pay for a better local ranking. Canadian details: a table of the 13 public holidays of 2027 (names from the Canada Revenue Agency list, including Saint-Jean-Baptiste Day in Quebec only and the Civic Holiday outside Quebec) for which a Business Profile should have special hours; Google\'s limits on service areas (up to 20 areas, about two hours of driving from the base); the Canadian address written the same way everywhere; and French for Quebec.',

  hubPic: { src: IMG + 'lsc-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'lsc-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of the owner of a roofing company in Halifax, Nova Scotia, in a navy pullover, standing beside a white pickup truck with her crew lead in a high-visibility shirt, both looking at a phone, a house with grey shingle siding behind them.',
    caption: 'An AI-made picture. A roofing company is found on the map first. The map result is where the homeowner decides whom to call.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Local SEO is the work of showing up when people nearby search for what you sell, above all in the map results. Google says those results are mainly based on relevance, distance and prominence, and that there is no way to pay for a better place. So complete your Business Profile, keep the hours right (including public holidays), set an honest service area, write your address the same way everywhere, earn real reviews, and add French if you serve Quebec.</p>`,

  sections: [
    {
      id: 'three-factors', toc: 'What decides it', h2: 'What decides who shows on the map?',
      html: `
<p>Google names three things in its help pages for business owners.</p>
<ul>
<li><strong>Relevance.</strong> How well a Business Profile matches what the person is searching for. Google's advice is to provide complete and detailed business information.</li>
<li><strong>Distance.</strong> How far each business is from the person who is searching. If they do not share where they are, Google uses what it knows about their location.</li>
<li><strong>Prominence.</strong> How well known a business is. Google says this draws on information such as how many websites link to the business and how many reviews it has.</li>
</ul>
<p>The same page carries a warning that every owner should read before paying anybody.</p>
<blockquote><p>There's no way to request or pay for a better local ranking on Google.</p></blockquote>
<p>You cannot move your shop closer to the customer. So the work is on the other two: make the profile complete and true, and become better known. The rest of this page is about doing that in Canada.</p>`,
    },
    {
      id: 'holiday-hours', toc: '2027 holiday hours', h2: 'Which holidays need special hours in 2027?',
      html: `
${fig(2, 'AI-made picture of the owner of the roofing company unlocking the glass door of her office unit early in the morning, two white pickup trucks parked outside.', 'Open when the profile says open. Wrong hours on a holiday cost more than a missed call.')}
<p>A customer who drives to a closed door does not come back, and may say so in a review. Google lets a business set special hours for days when the normal hours change, and its help page adds a point that many owners miss: it is a good idea to confirm your hours for official holidays even when they are the same as your regular hours. That tells customers the hours are right.</p>
<p>Canada's holidays are not the same in every province. The list below uses the public holidays named by the Canada Revenue Agency, with the 2027 dates.</p>
${TOOL}
<div class="rwx-tablewrap">
<table class="rwx-table" id="lh-table">
<thead><tr><th scope="col">Public holiday</th><th scope="col">Date in 2027</th><th scope="col" class="us">Where</th></tr></thead>
<tbody>
${holRows}
</tbody>
</table>
</div>
<p>Several provinces and territories have holidays of their own as well, so check the list of your province. Then open your Business Profile, go to the hours, and set special hours for each date, open or closed. Ten minutes in January covers the year.</p>`,
    },
    {
      id: 'service-area', toc: 'Service areas', h2: 'How far can your service area reach?',
      html: `
<p>Canada is very large, and it is tempting to claim all of it. Google sets two limits for a business that travels to its customers, such as a plumber or a mobile mechanic.</p>
<ul>
<li>You can set up to 20 service areas, by city, postal code or other area.</li>
<li>The edges of the whole area should not be more than about two hours of driving time from where the business is based.</li>
</ul>
${fig(3, 'AI-made picture of the owner and her crew lead leaning over a large paper map of a coastline spread on the office table, placing coloured pins on it.', 'Mark the places you can truly reach. Google asks for a service area that is specific and accurate.')}
<p>So a firm in Calgary should not list Edmonton, about 300 kilometres up the highway, unless it truly has a base there. If you serve a second city, the honest route is a real second location with its own profile, its own address and its own staffed hours.</p>
<p>Distance is also why one profile cannot win everywhere. A customer in the next town sees the businesses near them first. That is how the map is meant to work.</p>`,
    },
    {
      id: 'address', toc: 'The Canadian address', h2: 'How should a Canadian business write its name and address?',
      html: `
<p>The same way, everywhere. Google matches what it reads on your profile with what it reads on your website and on other sites. Small differences make one business look like two.</p>
<ul>
<li><strong>Name.</strong> Use the name on your sign and your invoices. Do not add a city or a service to it.</li>
<li><strong>Province.</strong> Choose the full name or the two-letter form, such as ON, QC or BC, and keep to it.</li>
<li><strong>Postal code.</strong> Six characters, with a space in the middle, in the pattern A1A 1A1.</li>
<li><strong>Suite or unit.</strong> Write it one way. "Unit 4" on the profile and "#4" on the website is a difference.</li>
<li><strong>Telephone.</strong> A local number with its area code helps a customer trust that you are near.</li>
</ul>
<p>Put that exact name, address and telephone number in the footer of your website, and use the same on every directory where you are listed.</p>`,
    },
    {
      id: 'reviews-french', toc: 'Reviews and French', h2: 'What about reviews, and French?',
      html: `
${fig(4, 'AI-made picture of the crew lead of the roofing company shaking hands with a homeowner at the front door of her house, a ladder on the pickup truck in the driveway.', 'Reviews come from moments like this one. Ask in person, the same day, and offer nothing in return.')}
<p><strong>Reviews.</strong> They feed prominence, which is why some people are tempted to buy them. Do not. In Canada a fake review is a misleading statement about your business, and the Competition Bureau has written about reviews that are paid for or rewarded. Our guide to choosing an <a href="/blog/seo-company-canada/">SEO company in Canada</a> explains that rule. Ask real customers, one at a time, and reply to every review.</p>
<p><strong>French.</strong> If you serve customers in Quebec, or French-speaking customers anywhere, add French to your website and write your profile description so that they can read it. A search typed in French is best answered by words written in French. Our guide to an <a href="/blog/ai-seo-agency-canada/">AI SEO agency in Canada</a> shows how Google reads the language of a page.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Local SEO for Canadian businesses: how TechAuditPros works',
      html: `
<p>TechAuditPros is based in Kochi, Kerala, India. We have no office in Canada, and we say so plainly. We work with Canadian businesses online, by video call, WhatsApp and email.</p>
<p>Your Business Profile, Search Console and Analytics stay in your name, and we are added as users. We start with the profile and the website together, because Google reads both. Our page on <a href="/ca/seo-services/">local SEO services in Canada</a> sets out the work, and <a href="/ca/seo-pricing/">the Canadian price page</a> is public. If you are in the Toronto area, see <a href="/ca/toronto/">our Toronto page</a>. You can begin with <a href="/seo-free-trial/">two weeks of real work</a> before you decide.</p>
${fig(5, 'AI-made picture of the owner of the roofing company at her office desk on a laptop video call split into four squares, three members of our team each at their own desk and her own face in the fourth square.', 'Morning in Halifax, evening in Kochi. The profile and the website, talked through on one call.')}
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your business name and your town.', text: 'Add one line about what you sell. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is local SEO?', a: 'It is the work of showing up when people nearby search for what you sell, above all in the map results on Google Search and Google Maps. It rests on a complete Business Profile, a clear website, real reviews and consistent business details.' },
    { q: 'What decides local ranking on Google?', a: 'Google says local results are mainly based on relevance, distance and prominence. Relevance is how well the profile matches the search, distance is how far the business is from the searcher, and prominence is how well known the business is.' },
    { q: 'Can I pay Google for a better local ranking?', a: 'No. Google states that there is no way to request or pay for a better local ranking. Advertisements are a separate product and are labelled as such.' },
    { q: 'Which holidays should a Canadian business set special hours for?', a: 'Every public holiday that applies in your province. The Canada Revenue Agency names 13 public holidays, from New Year to Boxing Day, including Saint-Jean-Baptiste Day in Quebec only and the Civic Holiday outside Quebec. Google advises confirming hours for official holidays even when they do not change.' },
    { q: 'How large can a service area be on a Google Business Profile?', a: 'Google allows up to 20 service areas, set by city, postal code or other area, and says the edges of the overall area should not be more than about two hours of driving time from where the business is based.' },
    { q: 'Do I need French on my Business Profile in Canada?', a: 'If you serve customers in Quebec or French-speaking customers elsewhere, yes. A search typed in French is best answered by words written in French, and Quebec asks businesses to make advertising and websites available in French.' },
  ],

  related: [
    { tag: 'Canada', url: '/ca/seo-services/', title: 'Local SEO services in Canada' },
    { tag: 'Guide', url: '/blog/seo-company-canada/' },
    { tag: 'Guide', url: '/blog/local-seo-agency-canada/' },
    { tag: 'Canada', url: '/ca/toronto/', title: 'SEO in Toronto' },
    { tag: 'Canada', url: '/ca/seo-pricing/', title: 'SEO pricing in Canada' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'Google Business Profile Help: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091?hl=en' },
    { label: 'Google Business Profile Help: How to set special hours', url: 'https://support.google.com/business/answer/6303076?hl=en' },
    { label: 'Google Business Profile Help: Manage your service areas for service-area and hybrid businesses', url: 'https://support.google.com/business/answer/9157481?hl=en' },
    { label: 'Canada Revenue Agency: Public holidays', url: 'https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html' },
    { label: 'Competition Bureau Canada: The Deceptive Marketing Practices Digest, Volume 1 (online reviews)', url: 'https://competition-bureau.canada.ca/en/deceptive-marketing-practices-digest-volume-1' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made, and the Halifax roofing company is an example, not a client. The holiday names come from the Canada Revenue Agency\'s list. We worked out the 2027 dates from the calendar, so confirm them for your province. Checked on 28 December 2026.',
};
