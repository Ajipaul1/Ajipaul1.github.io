'use strict';
// Target: "garment manufacturing erp software" in India (5.4K searches, difficulty 12). Our old post
// garment-textile-erp-explained-india.html showed almost nothing in Search Console (29 Dec 2026), so this guide takes its
// place and the old address forwards here. Angle the product pages do not take: the eight records a garment unit lives on,
// a fabric and stock-line calculator, and the GST job work rules with a "bring back by" date. Own shape: records table,
// two small tools, rules table, which-part-first table. Sources read on 29 Dec 2026. No competitor names, no prices.
// Four pictures, no film (owner's rule of 28 Dec 2026). Every picture shows the topic: the factory, the cloth, the bundles.
const IMG = '/assets/images/blog/garment-manufacturing-erp-software-india/';

const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}gmi-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const CSS = `
<style>
.gmt{ margin:20px 0; padding:18px; border:1.5px solid #d5dbe3; border-radius:14px; background:#fff; display:grid; grid-template-columns:1fr 1fr 1fr; gap:14px 18px; }
.gmt label{ display:block; font-weight:600; color:#0B2036; }
.gmt input{ display:block; width:100%; min-height:48px; margin-top:6px; padding:8px 12px; font:inherit; border:1.5px solid #63707f; border-radius:9px; color:#0B2036; background:#fff; box-sizing:border-box; }
.gmt input:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.gmt p{ grid-column:1 / -1; margin:0; font-weight:600; color:#0B2036; }
.gmt.one{ grid-template-columns:1fr; }
@media (max-width:760px){ .gmt{ grid-template-columns:1fr 1fr; } }
@media (max-width:520px){ .gmt{ grid-template-columns:1fr; } }
</style>`;

const FAB = `${CSS}
<div class="gmt" id="fab">
<label for="fab-q">Pieces in the order<input type="number" id="fab-q" min="0" max="10000000" step="1" value="1200" inputmode="numeric" /></label>
<label for="fab-c">Fabric for one piece, in metres<input type="number" id="fab-c" min="0" max="50" step="0.01" value="1.4" inputmode="decimal" /></label>
<label for="fab-w">Cutting waste, in percent<input type="number" id="fab-w" min="0" max="50" step="0.5" value="5" inputmode="decimal" /></label>
<label for="fab-k">Colours of this style<input type="number" id="fab-k" min="1" max="100" step="1" value="4" inputmode="numeric" /></label>
<label for="fab-s">Sizes of this style<input type="number" id="fab-s" min="1" max="30" step="1" value="5" inputmode="numeric" /></label>
<p id="fab-r" aria-live="polite">Fabric to buy: 1,764 metres. One style in 4 colours and 5 sizes is 20 stock lines to track.</p>
</div>
<script>
(function () {
  var g = function (i) { return document.getElementById(i); };
  var q = g('fab-q'), c = g('fab-c'), w = g('fab-w'), k = g('fab-k'), s = g('fab-s'), r = g('fab-r');
  function run() {
    var a = parseFloat(q.value), b = parseFloat(c.value), d = parseFloat(w.value), e = parseInt(k.value, 10), f = parseInt(s.value, 10);
    if (!(a > 0) || !(b > 0) || !(d >= 0) || !(e > 0) || !(f > 0)) { r.textContent = 'Fill in all five boxes.'; return; }
    var m = Math.round(a * b * (1 + d / 100));
    r.textContent = 'Fabric to buy: ' + m.toLocaleString('en-IN') + ' metres. One style in ' + e + (e === 1 ? ' colour' : ' colours') + ' and ' + f + (f === 1 ? ' size' : ' sizes') + ' is ' + (e * f).toLocaleString('en-IN') + (e * f === 1 ? ' stock line' : ' stock lines') + ' to track.';
  }
  [q, c, w, k, s].forEach(function (x) { x.addEventListener('input', run); });
})();
</script>`;

const JWC = `
<div class="gmt one" id="jwc">
<label for="jwc-d">Date on the job work challan<input type="date" id="jwc-d" /></label>
<p id="jwc-r" aria-live="polite">Choose the date on the challan.</p>
</div>
<script>
(function () {
  var d = document.getElementById('jwc-d'), r = document.getElementById('jwc-r');
  function fmt(x) { return x.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }); }
  d.addEventListener('input', function () {
    var p = (d.value || '').split('-');
    if (p.length !== 3 || !(+p[0] > 2016)) { r.textContent = 'Choose the date on the challan.'; return; }
    var sent = new Date(+p[0], +p[1] - 1, +p[2]), by = new Date(+p[0] + 1, +p[1] - 1, +p[2]);
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var left = Math.round((by - now) / 86400000);
    if (sent > now) { r.textContent = 'That date is in the future. Check the challan.'; return; }
    r.textContent = left >= 0
      ? 'Inputs sent on ' + fmt(sent) + ' should be back by ' + fmt(by) + '. That is ' + left + (left === 1 ? ' day' : ' days') + ' from today.'
      : 'One year from ' + fmt(sent) + ' ended on ' + fmt(by) + '. Speak to your accountant today.';
  });
})();
</script>`;

module.exports = {
  url: '/blog/garment-manufacturing-erp-software-india/',
  title: 'Garment Manufacturing ERP Software India: Try a Demo First',
  description: 'Garment manufacturing ERP software in India: what it must track and the GST job work rules. Try a working demo for two weeks first.',
  h1: 'Garment manufacturing ERP software in India: what it must track, from the roll of cloth to the carton',
  lede: 'A garment unit does not run on one product. It runs on one style in four colours and five sizes, cut from rolls of cloth that are never quite the same, with half the work out at job workers. That is why general ERP software so often fails on the cutting floor. This guide is written for owners of garment units in India. It does not rank products. It shows the eight records the system must hold, gives you a fabric calculator, and lists the GST job work rules the software has to remember for you.',
  datePublished: '2026-12-29',
  region: 'India',
  hreflang: 'en-in',
  locale: 'en_IN',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'Garment manufacturing ERP software in India: a young factory owner in an emerald green silk saree walks between rows of sewing machines with a tablet in her hand, tall stacks of colourful fabric rolls behind her.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'What should garment ERP software track?', 'How long can fabric stay with a job worker under GST?', 'How do I work out fabric for an order?', 'Which part should a garment unit start with?'],
  llms: 'Garment manufacturing ERP software in India: what it must track. One style in several colours and sizes becomes many stock lines (4 colours and 5 sizes are 20), cloth is bought by the roll with a width and a shade lot, and much of the work is sent to job workers. Eight records the system must hold: style, fabric and trims, consumption per piece, cutting, job work, stitching and finishing, quality, and packing and dispatch. A calculator works out fabric to buy as pieces multiplied by fabric per piece, plus a waste percentage. GST job work rules: goods go to the job worker under a challan issued by the principal; the CGST Act, section 143, says inputs are brought back within one year and capital goods within three years (moulds, dies, jigs, fixtures and tools excepted); if inputs are not back in time they are treated as supplied by the principal on the day they were sent out; the GST Council flyer says the responsibility for keeping proper accounts lies with the principal. An e-way bill is needed for a consignment of goods of value exceeding fifty thousand rupees, and in specified cases for job work below that value. The e-invoice portal lists turnover of 5 crore rupees and above as covered from 1 August 2023. Start with the one part that hurts most.',

  hubPic: { src: IMG + 'gmi-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'gmi-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of a young woman in an emerald green silk saree with a gold border, gold jhumka earrings and jasmine in her hair, walking and laughing between two rows of sewing machines in a bright garment factory, a tablet in her hand, with tall stacks of colourful fabric rolls and workers at the machines behind her.',
    caption: 'An AI-made picture. The owner, the machines and the cloth: a garment system has to know all three.' },

  answerHtml: `
<p><span class="tag">Short answer</span>Garment manufacturing ERP software is one system that follows a style from the buyer's order to the packed carton: fabric by the roll, cutting by the bundle, stitching by the line, job work by the challan and dispatch by size and colour. General ERP software usually fails on two things a garment unit lives on: the sizes and colours of every style, and the cloth that is out with job workers. In India the system must also remember the GST rule that inputs sent for job work are brought back within one year.</p>`,

  sections: [
    {
      id: 'why-different', toc: 'Why garments differ', h2: 'Why does a garment unit need its own kind of ERP software?',
      html: `
<p>Because four things are true in a garment unit that are not true in most factories.</p>
<ul>
<li><strong>One style is many products.</strong> A shirt in 4 colours and 5 sizes is 20 separate stock lines. Software that knows only "shirt" cannot tell you that medium in navy is short.</li>
<li><strong>Cloth is not a simple number.</strong> It comes by the roll, by the metre or the kilo, with a width and a shade lot. Two rolls of the "same" colour may not match in one garment.</li>
<li><strong>Each size eats a different amount.</strong> An extra large uses more cloth than a small, so the cloth needed depends on the size mix of the order.</li>
<li><strong>The work leaves the building.</strong> Printing, embroidery, washing and even stitching go out to job workers and come back days later, sometimes short.</li>
</ul>
${fig(2, 'AI-made picture of the same woman at the long cutting table of her garment factory, a yellow measuring tape around her neck, one hand on a thick stack of purple fabric layers with paper pattern pieces on it, a cutting machine beside her and racks of colourful fabric rolls behind.', 'The cutting table. This is where the cloth you bought becomes the pieces you can sell, or becomes waste.')}
<p>Many units also pay by the piece, so the count of pieces at each machine is not only production data. It is the wage sheet.</p>`,
    },
    {
      id: 'records', toc: 'The eight records', h2: 'What must garment manufacturing ERP software track?',
      html: `
<p>Eight records. If a system holds these eight and joins them to each other, it fits a garment unit. If it holds only stock and bills, it is accounting software with a new name.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Record</th><th scope="col">What it holds</th><th scope="col" class="us">The question it answers</th></tr></thead>
<tbody>
<tr><th scope="row">1. Style</th><td>Sizes, colours, the measurement sheet and the buyer</td><td class="us">What exactly did we promise?</td></tr>
<tr><th scope="row">2. Fabric and trims</th><td>Every roll with its width, shade lot and length; buttons, zips, thread and labels</td><td class="us">Do we have enough of the right cloth?</td></tr>
<tr><th scope="row">3. Consumption</th><td>Cloth and trims for one piece, size by size</td><td class="us">How much should this order use?</td></tr>
<tr><th scope="row">4. Cutting</th><td>Each lay, the pieces cut in each size, and the bundles with their tags</td><td class="us">How many pieces did the cloth really give?</td></tr>
<tr><th scope="row">5. Job work</th><td>Each challan out, the pieces back, and the balance with every job worker</td><td class="us">What is outside, with whom, and since when?</td></tr>
<tr><th scope="row">6. Stitching and finishing</th><td>Bundles moving line by line, and pieces by operator</td><td class="us">Where is the order stuck today?</td></tr>
<tr><th scope="row">7. Quality</th><td>Defects by type, pieces sent for rework, pieces passed</td><td class="us">Why are pieces coming back?</td></tr>
<tr><th scope="row">8. Packing and dispatch</th><td>Pieces by size and colour in each carton, the invoice and the e-way bill</td><td class="us">Did we ship what was ordered?</td></tr>
</tbody>
</table>
</div>
${fig(3, 'AI-made picture of the same woman in the stitching hall of her garment factory scanning the tag on a bundle of cut cloth with a small handheld scanner, at a tall rack of tied bundles sorted by colour, with rows of sewing machines and workers behind her.', 'One tag on every bundle. Scan it at each step and the system knows where the order is.')}
<p>The bundle tag joins records 4 to 8. It is scanned when the bundle is cut, when it goes out, when it comes back, when it is stitched and when it is packed. Without it, people count by hand at every step, and the counts never agree.</p>`,
    },
    {
      id: 'calculator', toc: 'Fabric calculator', h2: 'How much fabric does an order need, and how many stock lines?',
      html: `
<p>This is the first sum a garment system does for you. Change the numbers to match one of your own orders.</p>
${FAB}
<p>The sum is simple: pieces, multiplied by the fabric for one piece, plus the waste percentage. A real system does it size by size, because each size uses a different length, and it checks the answer against the rolls you already hold before anyone raises a purchase order.</p>`,
    },
    {
      id: 'job-work-gst', toc: 'GST and job work', h2: 'Which GST job work rules must the software remember?',
      html: `
<p>Under GST the cloth you send to a job worker stays yours, and so does the paperwork. The GST Council's own flyer on job work says the responsibility for keeping proper accounts for the inputs or capital goods lies with the principal. That is you, not the job worker.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Rule</th><th scope="col">What the official text says</th><th scope="col" class="us">What the software should do</th></tr></thead>
<tbody>
<tr><th scope="row">Challan</th><td>Inputs or capital goods go to the job worker under a challan issued by the principal</td><td class="us">Print a numbered challan for every lot that leaves</td></tr>
<tr><th scope="row">Time limit</th><td>Inputs are brought back within one year and capital goods within three years of being sent out. Moulds, dies, jigs, fixtures and tools are excepted</td><td class="us">Count the days on every open challan and warn you early</td></tr>
<tr><th scope="row">If it is late</th><td>Inputs not back in time are treated as supplied by you to the job worker on the day they were sent out</td><td class="us">Show overdue lots in red before they cost you tax</td></tr>
<tr><th scope="row">Statement</th><td>FORM GST ITC-04 is the statement of goods sent to and received from job workers</td><td class="us">Prepare the figures from the challans, not from memory</td></tr>
<tr><th scope="row">E-way bill</th><td>Needed for a consignment of goods of value exceeding fifty thousand rupees, and in specified cases for job work below that value</td><td class="us">Raise it from the same challan or invoice screen</td></tr>
<tr><th scope="row">E-invoice</th><td>The e-invoice portal lists turnover of 5 crore rupees and above as covered from 1 August 2023, and optional below that</td><td class="us">Send the invoice to the portal without typing it twice</td></tr>
</tbody>
</table>
</div>
<p>How often the ITC-04 statement is due has changed over the years, so ask your accountant for the period that applies to your turnover.</p>
<p>The one-year clock is the rule that catches busy units. Try it with a date from one of your own challans.</p>
${JWC}
<p>This is a guide to the date, not tax advice. The exact day can depend on how the goods were sent, so confirm it with your accountant.</p>`,
    },
    {
      id: 'start', toc: 'Which part first', h2: 'Which part should a garment unit start with?',
      html: `
<p>With the part that loses you the most money today. That depends on the kind of unit you run.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Your unit</th><th scope="col">Start with</th><th scope="col" class="us">Because</th></tr></thead>
<tbody>
<tr><th scope="row">You stitch for other brands</th><td>Cutting, bundle tracking and piece counts</td><td class="us">Your income is pieces passed, and your wages are pieces stitched</td></tr>
<tr><th scope="row">You sell your own brand in India</th><td>Stock by style, colour and size, then dispatch</td><td class="us">Shops reorder by size, and you must know what is left</td></tr>
<tr><th scope="row">You export to buyer orders</th><td>Order, consumption and fabric purchase</td><td class="us">A late roll of cloth is a late shipment</td></tr>
<tr><th scope="row">You send a lot of work out</th><td>Job work challans and balances</td><td class="us">Cloth outside the gate is cloth nobody is counting</td></tr>
</tbody>
</table>
</div>
${fig(4, 'AI-made picture of the same woman in the dispatch area of her garment factory beside a long rail of finished shirts on hangers in several colours, a tablet in her hand, with open cartons of folded packed garments on a table and a worker sealing a carton behind her.', 'Dispatch. The last check is the first one the buyer makes: the right sizes, in the right colours, in every carton.')}
<p>Add one part, run the old way and the new way side by side for one month, and add the next part only when the totals agree.</p>`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'Garment manufacturing ERP software: how TechAuditPros works',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. The same team builds websites and business software, and we work with businesses across India by video call, WhatsApp and email.</p>
<p>We ask how your unit runs, then send a written plan with a price, one part at a time. Before any call you can click through working systems on our <a href="/demo/">live demos</a>, such as the <a href="/demo/quotation-software/">quotation software</a>. Our page on <a href="/erp-software/">ERP software</a> shows what we build, and you can ask for <a href="/erp-free-trial/">a two-week trial of the software</a> first. Your accounts stay in your name, and we are added as users.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Tell us what you make, and where the count goes wrong.', text: 'Two or three lines are enough. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'What is garment manufacturing ERP software?', a: 'It is one system that follows a style from the buyer\'s order to the packed carton: fabric by the roll, cutting by the bundle, stitching by the line, job work by the challan and dispatch by size and colour, with one set of numbers for all of them.' },
    { q: 'Why does general ERP software fail in a garment unit?', a: 'Because one style is many products. A shirt in 4 colours and 5 sizes is 20 stock lines, cloth comes by the roll with a width and a shade lot, each size uses a different amount of cloth, and much of the work goes out to job workers. Software that knows only one product code per item cannot follow that.' },
    { q: 'How long can fabric stay with a job worker under GST?', a: 'Section 143 of the CGST Act says inputs sent for job work are brought back within one year, and capital goods within three years, of being sent out. Moulds, dies, jigs, fixtures and tools are excepted. Inputs that are not back in time are treated as supplied by the principal to the job worker on the day they were sent out.' },
    { q: 'Does a job work movement need an e-way bill?', a: 'The e-way bill system says an e-way bill is needed for a consignment of goods of value exceeding fifty thousand rupees, and that movement for job work needs one in specified cases even below that value. Ask your accountant which case applies to your movements.' },
    { q: 'How do I work out the fabric needed for an order?', a: 'Multiply the pieces in the order by the fabric for one piece, then add the cutting waste percentage. For 1,200 pieces at 1.4 metres with 5 percent waste, that is 1,764 metres. A proper system does this size by size and checks it against the rolls already in stock.' },
    { q: 'Which part of the system should a garment unit start with?', a: 'The part that loses the most money today. A unit that stitches for other brands usually starts with cutting, bundle tracking and piece counts. An own-brand unit starts with stock by style, colour and size. An exporter starts with order, consumption and fabric purchase. A unit that sends a lot of work out starts with job work challans.' },
  ],

  related: [
    { tag: 'Service', url: '/erp-software/', title: 'ERP software built around your business' },
    { tag: 'Guide', url: '/blog/manufacturing-erp-india-mrp-gst-einvoicing-eway-bills.html', title: 'Manufacturing ERP in India: MRP, GST, e-invoicing and e-way bills' },
    { tag: 'Guide', url: '/blog/gst-e-invoicing-and-your-erp-india.html', title: 'GST e-invoicing and your ERP' },
    { tag: 'Guide', url: '/blog/erp-software-price-in-india-what-the-quote-contains.html', title: 'ERP software price in India: what the quote contains' },
    { tag: 'Live demo', url: '/demo/quotation-software/', title: 'Try the quotation software demo' },
    { tag: 'Offer', url: '/erp-free-trial/', title: 'A two-week trial of the software' },
  ],

  sources: [
    { label: 'GST Council: Job Work under GST (flyer by the Directorate General of Taxpayer Services)', url: 'https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Job_Work.pdf' },
    { label: 'CBIC Tax Information Portal: CGST Act, 2017, section 143, Job work procedure', url: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter21/section143_v1.00.html' },
    { label: 'CBIC: Circular No. 38/12/2018, issues related to job work', url: 'https://cbic-gst.gov.in/pdf/circularno-38-cgst.pdf' },
    { label: 'National Informatics Centre: e-Way Bill System, frequently asked questions', url: 'https://docs.ewaybillgst.gov.in/html/faq.html' },
    { label: 'National Informatics Centre: e-Invoice System, notified turnover with dates', url: 'https://einvoice1.gst.gov.in/Others/EinvEnabled' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made. The job work rules come from the GST Council flyer, section 143 of the CGST Act and a CBIC circular; the e-way bill and e-invoice lines come from the National Informatics Centre portals. This is general information, not tax advice, so confirm the rules for your unit with your accountant. Checked on 29 December 2026.',
};
