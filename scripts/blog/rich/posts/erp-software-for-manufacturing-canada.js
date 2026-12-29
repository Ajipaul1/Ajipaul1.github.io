'use strict';
// Target: "erp software for manufacturing" in Canada (110 searches a month, difficulty 32). Own-site check 29 Dec 2026:
// no Canada page of ours on this keyword. /blog/erp-software-canada/ (13 tax regions, CRA six-year rule, privacy) and
// /blog/erp-implementation-canada/ (switch-over, eight tax tests) keep their own facts and are linked, not repeated.
// The USA twin (six records, trace-a-lot example, FDA, OSHA, which part first) has a different shape and other rules.
// Own shape: five scans on the floor (table), a reorder point calculator, six federal record rules (table), then
// one step back and forward (CCPSA s.13, Safe Food for Canadians Regulations), the border (CUSMA art. 5.8, CBSA D17-1-21),
// labels and safety data sheets, and a five-step start. Sources read on 29 Dec 2026. No competitor names, no prices.
// Four pictures, no film; each shows a manufacturing software moment with other people.
const IMG = '/assets/images/blog/erp-software-for-manufacturing-canada/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}emc-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const TOOL = `
<style>
.emc-rop{ margin:20px 0; padding:18px; border:1.5px solid #d5dbe3; border-radius:14px; background:#fff; }
.emc-rop-g{ display:grid; grid-template-columns:1fr; gap:14px; } @media (min-width:720px){ .emc-rop-g{ grid-template-columns:repeat(3,1fr); } }
.emc-rop label{ display:block; font-weight:600; color:#0B2036; margin:0 0 6px; }
.emc-rop input{ width:100%; min-height:48px; padding:8px 12px; font:inherit; font-weight:600; color:#0B2036; background:#fff; border:1.5px solid #63707f; border-radius:10px; box-sizing:border-box; }
.emc-rop input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.emc-rop-r{ margin:16px 0 0; padding:16px 18px; border-radius:12px; background:#0E3350; color:#dbe6ef; line-height:1.55; }
.emc-rop-r b{ color:#fff; } .emc-rop-r b.emc-big{ display:block; font-size:1.3rem; line-height:1.25; margin-bottom:6px; }
</style>
<div class="emc-rop" id="emc-rop">
<div class="emc-rop-g">
<div><label for="emc-use">Average daily use, in units</label><input id="emc-use" type="number" inputmode="decimal" min="0" step="any" value="30"></div>
<div><label for="emc-lead">Supplier lead time, in days</label><input id="emc-lead" type="number" inputmode="decimal" min="0" step="any" value="14"></div>
<div><label for="emc-safe">Safety stock, in days of use</label><input id="emc-safe" type="number" inputmode="decimal" min="0" step="any" value="4"></div>
</div>
<p class="emc-rop-r" id="emc-r" aria-live="polite"></p>
</div>
<script>
(function () {
  var u = document.getElementById('emc-use'), l = document.getElementById('emc-lead'), s = document.getElementById('emc-safe'), r = document.getElementById('emc-r');
  function whole(x) { return Math.ceil(x - 1e-9).toLocaleString('en-CA'); }
  function part(x) { return (Math.round(x * 10) / 10).toLocaleString('en-CA'); }
  function days(x) { var v = Math.round(x * 10) / 10; return v.toLocaleString('en-CA') + (v === 1 ? ' day' : ' days'); }
  function show() {
    var a = parseFloat(u.value), b = parseFloat(l.value), c = parseFloat(s.value);
    if (u.value === '' || l.value === '' || s.value === '' || isNaN(a) || isNaN(b) || isNaN(c)) { r.innerHTML = 'Fill in all three boxes with numbers to see the reorder point.'; return; }
    if (a <= 0 || b < 0 || c < 0) { r.innerHTML = 'Daily use must be more than zero, and the two day counts cannot be below zero.'; return; }
    var lead = a * b, safe = a * c, rop = lead + safe, rop2 = a * (b + 7) + safe;
    var late = c < 7 ? 'If you still ordered at ' + whole(rop) + ', the bin would be empty about ' + days(7 - c) + ' before the delivery arrives.'
      : c === 7 ? 'If you still ordered at ' + whole(rop) + ', the last unit would be used on the day the delivery arrives.'
      : 'If you still ordered at ' + whole(rop) + ', your safety stock would cover the delay, with about ' + days(c - 7) + ' to spare.';
    r.innerHTML = '<b class="emc-big">Order when stock falls to ' + whole(rop) + ' units.</b>That is ' + part(lead) + ' units to cover the ' + days(b) + ' the supplier takes, plus ' + part(safe) + ' units of safety stock. <b>If the lead time grows by a week</b>, to ' + days(b + 7) + ', the reorder point becomes ' + whole(rop2) + ' units. ' + late;
  }
  [u, l, s].forEach(function (x) { x.addEventListener('input', show); });
  show();
})();
</script>`;

module.exports = {
  url: '/blog/erp-software-for-manufacturing-canada/',
  title: 'ERP Software for Manufacturing in Canada: Try a Demo First',
  description: 'ERP software for manufacturing in Canada: what to track on the floor, six federal record rules, a reorder tool. Try a 2-week demo.',
  h1: 'ERP software for manufacturing in Canada: what to track, and which records to keep',
  lede: 'A plant runs on small facts. How many bars of aluminum are on the rack? Which job is on machine four? Which lot went onto that pallet? ERP software for manufacturing is the one system that holds those facts. In Canada it has a second job: producing the records that federal rules ask a manufacturer to keep, sometimes within a day. This guide covers both, with a reorder point calculator.',
  datePublished: '2026-12-29',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP software for manufacturing in Canada: a young plant owner in an ivory silk blouse and a long rust-coloured wool coat checks a job with a machinist beside a CNC machine, with autumn maples outside the dock door.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What does manufacturing ERP track on the floor?', 'How do I work out a reorder point?', 'How long must product records be kept in Canada?', 'What are the food traceability rules in Canada?'],
  llms: 'ERP software for manufacturing in Canada, for a small or mid-sized plant (metal parts, food, wood products, plastics). Five moments the system must record on the floor: receiving (supplier, lot or heat number), the parts crib (bin, count, issue to a job), the machine (job, operation, good parts, scrap), inspection, and shipping (pallet, lots, customer). A reorder point calculator: reorder point = average daily use x (lead time in days + safety stock in days); 30 a day, 14 days and 4 days give 540 units, and 750 units if the lead time grows by a week. Six federal record rules read at source on 29 December 2026. Canada Consumer Product Safety Act, section 13: anyone who manufactures, imports, advertises, sells or tests a consumer product for commercial purposes keeps documents showing who they obtained it from or sold it to, until six years after the end of the year they relate to, at the place of business in Canada. Safe Food for Canadians Regulations (Canadian Food Inspection Agency): traceability documents one step back and one step forward with lot code, kept two years, accessible in Canada, provided within 24 hours, and if electronic in a single plain-text file that standard commercial software can import. CUSMA Article 5.8: an exporter or producer that completes a certification of origin keeps records of purchases, costs, materials and production for five years after the certification was completed, or a longer period set by the country. Canada Border Services Agency Memorandum D17-1-21: importers keep records for six years following importation. WHMIS: safety data sheets in English and French, updated within 90 days of significant new data. Consumer Packaging and Labelling Act: product identity and net quantity in English and French, plus the dealer\'s name and principal place of business.',

  hubPic: { src: IMG + 'emc-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'emc-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman with sleek dark hair in a low ponytail, in an ivory silk blouse, charcoal trousers and a long open rust-coloured wool coat, clear safety glasses pushed up on her head, laughing with a machinist beside a CNC machine as he holds a tablet turned away from the camera, with racks of aluminum bar behind them and autumn maples outside the open dock door.',
    caption: 'An AI-made picture. The machinist knows what the job took. The system is there so the office knows it too, in the same minute.' },

  answerHtml: `
<p><span class="tag">Short answer</span>ERP software for manufacturing is one system that follows material from the receiving door to the shipping dock: what came in, which lot went into which job, what each machine made and who received it. A Canadian manufacturer should also check that it can produce the records federal rules ask for: who you bought from and sold to, kept six years for consumer products; food traceability records within 24 hours; and the proof behind a certification of origin for at least five years.</p>`,

  sections: [
    {
      id: 'floor', toc: 'Five scans on the floor', h2: 'What must manufacturing ERP software track on the shop floor?',
      html: `
<p>Follow one job through the plant and count the moments where a fact is created. There are five, whether you cut metal, pack food, mill wood or mould plastic.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Moment</th><th scope="col">What the system records</th><th scope="col" class="us">The question it answers later</th></tr></thead>
<tbody>
<tr><th scope="row">Receiving</th><td>Supplier, date, quantity, and the lot or heat number</td><td class="us">Where did this bar come from?</td></tr>
<tr><th scope="row">The parts crib</th><td>Bin, count, and each issue to a job</td><td class="us">How many are left, and where?</td></tr>
<tr><th scope="row">The machine</th><td>Job, operation, start and stop, good parts and scrap</td><td class="us">What did the job really take?</td></tr>
<tr><th scope="row">Inspection</th><td>Who checked, against which drawing or recipe, pass or hold</td><td class="us">Was it right when it left?</td></tr>
<tr><th scope="row">Shipping</th><td>Pallet, the lots on it, customer and date</td><td class="us">Who received which lot?</td></tr>
</tbody>
</table>
</div>
<p>Each row is one scan or one tap, done where the work happens. If somebody has to type the day's work into an office computer at five o'clock, the records fall behind the floor. Ask to see all five done on a tablet or a scanner, standing up.</p>
${fig(2, 'AI-made picture of the same woman in her ivory silk blouse and long rust-coloured wool coat leading a short morning meeting on the plant floor, pointing at a whiteboard covered in rows of coloured magnetic blocks while three machinists in work shirts listen and one of them laughs.', 'The morning meeting: which job is on which machine today. The board and the system should agree.')}`,
    },
    {
      id: 'reorder', toc: 'Reorder point calculator', h2: 'When should you reorder a part or a material?',
      html: `
<p>Before the bin is empty, by exactly the time the supplier takes. In most small plants the sum still lives in one person's head.</p>
<p><strong>Reorder point = average daily use × (lead time in days + safety stock in days).</strong></p>
<p>Lead time is the days from sending the order to having the material on your rack. Safety stock is the extra days you hold in case the truck is late. Try one part.</p>
${TOOL}
<p>Do this for the twenty parts that stop the line. Then read the second half of the answer again: a reorder point set three years ago knows nothing about a lead time that has grown.</p>
${fig(3, 'AI-made picture of the same woman in the parts crib of the plant, clear safety glasses pushed up on her head, scanning the label on a steel bin with a handheld scanner while the storekeeper, an older man in a navy work jacket, holds the bin out for her and smiles, with tall shelves of labelled bins behind them.', 'One scan at the bin. The count in the system is only as good as the last scan.')}
<p>Good software keeps the three numbers on every item, works out the reorder point, and adds the item to a buying list the morning its stock crosses the line.</p>`,
    },
    {
      id: 'records', toc: 'Six federal record rules', h2: 'Which records must a Canadian manufacturer be able to produce?',
      html: `
<p>More than the tax records, which our guide to <a href="/blog/erp-software-canada/">ERP software in Canada</a> covers. These six rules are about the product itself. Read the second column first: not every row applies to every plant.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Rule</th><th scope="col">Who it touches</th><th scope="col">What to keep or show</th><th scope="col" class="us">For how long</th></tr></thead>
<tbody>
<tr><th scope="row">Canada Consumer Product Safety Act, section 13</th><td>Anyone who manufactures, imports or sells a consumer product for commercial purposes</td><td>Who you obtained the product from, or sold it to, or both</td><td class="us">Six years after the end of the year</td></tr>
<tr><th scope="row">Safe Food for Canadians Regulations, traceability</th><td>Most businesses that make, package or label food to be exported or sent across a provincial border</td><td>The food's lot code, one step back and one step forward, with dates</td><td class="us">Two years</td></tr>
<tr><th scope="row">CUSMA, Article 5.8</th><td>An exporter or producer that completes a certification of origin</td><td>Purchases, costs, materials and production that show the good is originating</td><td class="us">Five years after the certification, or longer if the country sets it</td></tr>
<tr><th scope="row">Canada Border Services Agency, Memorandum D17-1-21</th><td>Importers of commercial goods</td><td>Origin, purchase, costs, value, payment, and sale or disposal in Canada</td><td class="us">Six years following the importation</td></tr>
<tr><th scope="row">WHMIS safety data sheets</th><td>Suppliers of hazardous products, and employers whose workers use them</td><td>An up-to-date sheet for each hazardous product, in English and French</td><td class="us">Updated within 90 days of significant new data</td></tr>
<tr><th scope="row">Consumer Packaging and Labelling Act</th><td>Dealers of prepackaged non-food consumer products</td><td>Product identity, net quantity, and the dealer's name and place of business</td><td class="us">On every label</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>Provinces and territories add workplace rules of their own, so treat this as a starting list.</p>`,
    },
    {
      id: 'trace', toc: 'One step back, one forward', h2: 'Who did you buy it from, and who did you sell it to?',
      html: `
<p>Two federal rules ask this same question.</p>
<p><strong>Consumer products.</strong> Section 13 of the Canada Consumer Product Safety Act applies to any person who manufactures, imports, advertises, sells or tests a consumer product for commercial purposes. Anyone who is not a retailer keeps documents showing the name and address of the person from whom they obtained the product or to whom they sold it, or both. The documents stay at the place of business in Canada until six years after the end of the year they relate to, and go to the Minister on written request. Health Canada gives the reason: in a recall, they help trace the product.</p>
<p><strong>Food.</strong> Under the Safe Food for Canadians Regulations, the Canadian Food Inspection Agency describes traceability as one step back and one step forward. The documents identify the food by its common name and a lot code or other unique identifier, name who provided it to you and who you provided it to, and give both dates. They are kept for two years. They can be stored on a server outside Canada, the agency says, as long as they are accessible from locations within Canada.</p>
<p>Then comes the part that tests the software. On request, they go to the agency within 24 hours, or sooner if it believes there is a risk of injury to human health. Electronic documents must be in a single file, in plain text, that standard commercial software can import.</p>
<p>So run this test in any demonstration. Pick one finished lot and ask for one file listing every supplier lot in it and every customer who received it. A system that holds lots at receiving, at the machine and at shipping does it in a minute. One that holds only totals cannot.</p>`,
    },
    {
      id: 'border', toc: 'CUSMA and import records', h2: 'What must you keep when your goods cross the border?',
      html: `
<p>Many Canadian plants sell into the United States, and many buy material there. Each direction has its own rule.</p>
<p><strong>Selling: the certification of origin.</strong> To claim the lower CUSMA tariff, goods need a certification of origin. The Canada Border Services Agency says it has no prescribed format: it is a set of minimum data elements, which may be given on an invoice or any other document. One of them is the tariff classification of the good at the 6-digit level.</p>
<p>The paper is the easy part. Article 5.8 of the agreement says an exporter or producer that completes a certification keeps all records needed to show the good is originating, for five years after the certification was completed, or longer if the country sets a longer period. That means the purchase, cost, value, shipping and payment for the good and for all materials used to make it, and the production itself. Records may be electronic if they can be promptly retrieved and printed.</p>
${fig(4, 'AI-made picture of the same woman at the shipping dock of the plant in her long rust-coloured wool coat, checking a wrapped pallet of boxed metal parts against a clipboard of papers with a truck driver in a plaid jacket, both smiling, with bright red and orange autumn maples outside the open dock door.', 'At the dock door, the pallet, the papers and the system should agree before the truck leaves.')}
<p><strong>Buying: imported material.</strong> The agency's Memorandum D17-1-21 says importers keep, for six years following the importation, all records that relate to the origin, marking, purchase, importation, costs and value of commercial goods, the payment for them, and their sale or other disposal in Canada.</p>
<p>For software this comes to one thing: the bill of materials and the purchase records must stay joined to the shipment. If you can open an order shipped four years ago and see which materials went into it and where they came from, the proof is there. Ask your customs broker which period applies to your own exports.</p>`,
    },
    {
      id: 'labels', toc: 'Labels and data sheets', h2: 'What must the label and the safety data sheet say?',
      html: `
<p>The system prints labels and stores documents, so two more federal rules land in it.</p>
<p><strong>The package label.</strong> For prepackaged non-food consumer products, the Competition Bureau's guide to the Consumer Packaging and Labelling Act lists three mandatory statements: the product identity, the net quantity, and the dealer's name and principal place of business. The first two must be in English and French. The net quantity is generally in metric units, or by count, and the contents must not be less, on average, than the quantity declared. So each item needs a French name and a net quantity field for the label.</p>
<p><strong>The safety data sheet.</strong> Cutting fluids, solvents, resins and coatings often come with one. The Canadian Centre for Occupational Health and Safety says the information on it must be in both English and French, and that a supplier must update it within 90 days of becoming aware of significant new data. An employer must make sure each hazardous product has an up-to-date sheet when it enters the workplace, readily available to the workers exposed to it.</p>
<p>In practice: attach the current sheet to the item, record its date, and have the receiving screen flag a newer one.</p>`,
    },
    {
      id: 'start', toc: 'Where to start', h2: 'Where should a small Canadian manufacturer start?',
      html: `
<p>With stock, because every other number depends on it. Five steps, in this order, each useful on its own.</p>
<ol>
<li><strong>One item list.</strong> Every material and part once, with one code, one unit of measure and one bin.</li>
<li><strong>Lots at the receiving door.</strong> Record the supplier's lot or heat number when the material arrives. It cannot be added later.</li>
<li><strong>Reorder points for the parts that stop the line.</strong> Use the calculator above for the first twenty.</li>
<li><strong>Jobs on the floor.</strong> Issue material to a job, and record good parts and scrap at the machine.</li>
<li><strong>Lots at the shipping dock.</strong> Tie each pallet to its job and its customer. Now the trace test works.</li>
</ol>
<p>What changes by trade is step two. A metal parts plant records the heat number and keeps the mill certificate. A food plant records the lot code and the date. A wood products plant records species, grade and moisture. A plastics plant records the resin lot.</p>
<p>Run each step beside the old way until the counts agree. Our guide to <a href="/blog/manufacturing-erp-small-manufacturers.html">what small manufacturers really need</a> helps you decide whether a full system is needed yet, and the guide to <a href="/blog/erp-implementation-canada/">ERP implementation in Canada</a> covers the day you switch.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'ERP software for manufacturing in Canada: how TechAuditPros works',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. We have no office in Canada, and we say so plainly. We work with Canadian businesses online, by video call, WhatsApp and email. The same team builds websites and business software.</p>
<p>We ask questions first, then send a written plan with a price, one part at a time. You can click through working systems first: the <a href="/demo/tyre-erp/">tire distributor ERP demo</a> runs in any browser, and the <a href="/results/viraat-marine-erp/">shipyard ERP case study</a> shows real screens. Or ask for <a href="/erp-free-trial/">a two-week trial of the software</a>: we build a working demo for your business, your team uses it for two weeks, and only then do we send the quote. Your accounts stay in your name, and we are added as users. See also <a href="/ca/erp/">custom ERP for Canada</a> and our <a href="/erp-software/">ERP software</a> service.</p>
<p>We are not lawyers or customs brokers. We build the system so these records are made on the floor as the work is done, and can be handed over as a file.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what your plant makes, and which part runs out most often.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is ERP software for manufacturing?', a: 'It is one system that follows material from the receiving door to the shipping dock. It records what came in and from whom, which lot went to which job, what each machine made and which customer received it. Stock, purchasing, the schedule and job costs all come from those records.' },
    { q: 'How do you calculate a reorder point?', a: 'Multiply the average daily use of the part by the supplier lead time in days plus the safety stock in days. A part used 30 times a day, with a 14-day lead time and 4 days of safety stock, has a reorder point of 540 units. If the lead time grows by a week, it becomes 750.' },
    { q: 'How long must a Canadian manufacturer keep consumer product records?', a: 'Section 13 of the Canada Consumer Product Safety Act asks anyone who manufactures, imports or sells a consumer product for commercial purposes to keep documents showing who they obtained it from or sold it to. They are kept at the place of business in Canada until six years after the end of the year they relate to.' },
    { q: 'What traceability records must a food manufacturer keep in Canada?', a: 'The Canadian Food Inspection Agency says the documents identify the food by common name and lot code, and trace it one step back and one step forward, with dates. They are kept for two years, must be accessible in Canada, and are provided on request within 24 hours, in a single plain-text file if electronic.' },
    { q: 'How long are CUSMA certification of origin records kept?', a: 'Article 5.8 of the agreement says an exporter or producer that completes a certification of origin keeps the records that show the good is originating for five years after the certification was completed, or longer if the country sets it. They cover purchases, costs, materials and production, and may be electronic.' },
    { q: 'Must safety data sheets and product labels be in French in Canada?', a: 'The Canadian Centre for Occupational Health and Safety says the information on a safety data sheet must be in both English and French. For prepackaged non-food consumer products, the Competition Bureau says the product identity and the net quantity must be in English and French. The dealer\'s name may be in either.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/erp-software-canada/' },
    { tag: 'Guide', url: '/blog/erp-implementation-canada/' },
    { tag: 'Guide', url: '/blog/manufacturing-erp-small-manufacturers.html', title: 'Manufacturing ERP: what small manufacturers actually need' },
    { tag: 'Service', url: '/erp-software/', title: 'ERP software built around your business' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try the tire distributor ERP demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'Health Canada: Guidance on Preparing and Maintaining Documents under the Canada Consumer Product Safety Act, section 13', url: 'https://www.canada.ca/en/health-canada/services/consumer-product-safety/legislation-guidelines/guidelines-policies/guidance-preparing-maintaining-documents-under-canada-consumer-product-safety-act-section-13.html' },
    { label: 'Health Canada: Record Keeping Requirements under the Canada Consumer Product Safety Act', url: 'https://www.canada.ca/en/health-canada/services/consumer-product-safety/legislation-guidelines/acts-regulations/canada-consumer-product-safety-act/industry/record-keeping-requirements.html' },
    { label: 'Canadian Food Inspection Agency: Regulatory requirements, Traceability for food (Safe Food for Canadians Regulations, sections 90 to 92)', url: 'https://inspection.canada.ca/en/food-safety-industry/traceability/traceability' },
    { label: 'Canadian Food Inspection Agency: Fact sheet, Traceability', url: 'https://inspection.canada.ca/en/food-safety-industry/toolkit-food-businesses/traceability' },
    { label: 'Global Affairs Canada: Canada-United States-Mexico Agreement, Chapter 5, Origin procedures (Article 5.8, record keeping requirements)', url: 'https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/cusma-aceum/text-texte/05.aspx?lang=eng' },
    { label: 'Canada Border Services Agency: CUSMA, certifying the origin of goods', url: 'https://www.cbsa-asfc.gc.ca/services/cusma-aceum/cog-com-eng.html' },
    { label: 'Canada Border Services Agency: Memorandum D17-1-21, Maintenance of Records in Canada by Importers', url: 'https://www.cbsa-asfc.gc.ca/publications/dm-md/d17/d17-1-21-eng.html' },
    { label: 'Canadian Centre for Occupational Health and Safety: WHMIS, Safety Data Sheet (SDS)', url: 'https://www.ccohs.ca/oshanswers/chemicals/whmis_ghs/sds.html' },
    { label: 'Competition Bureau Canada: Guide to the Consumer Packaging and Labelling Act and Regulations', url: 'https://competition-bureau.canada.ca/en/how-we-foster-competition/education-and-outreach/publications/guide-consumer-packaging-and-labelling-act-and-regulations' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a software development company ourselves, with the help of AI tools. The pictures are AI-made. The record rules come from the pages of Health Canada, the Canadian Food Inspection Agency, Global Affairs Canada, the Canada Border Services Agency, the Canadian Centre for Occupational Health and Safety and the Competition Bureau listed above. Not every rule applies to every plant. This is general information, not legal or customs advice, so check your own case with your lawyer or customs broker. Checked on 29 December 2026.',
};
