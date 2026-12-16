'use strict';
// Links to the live demos: menu, footer, ERP articles and the homepage section.  node scripts/demos/links.js   (safe to run again; run it after building new pages)
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const R = path.resolve(__dirname, '..', '..') + '/';
const H = ['/demo/hotel-management-software/', 'Hotel management software: try the live demo'], Q = ['/demo/quotation-software/', 'Quotation software: try the live demo'], A = ['/demo/', 'All live ERP demos, open without an account'];
// which demo fits which article
const MAP = {
  'what-is-erp-software-plain-english': [H, A], 'erp-system-examples': [H, Q, A], 'how-to-choose-erp-software': [A, H], 'erp-vs-crm': [Q, A], 'what-is-crm-software': [Q, A], 'what-is-cloud-erp': [H, A], 'erp-implementation-guide': [A], 'mrp-vs-erp-vs-wms': [A],
  'is-sage-an-erp-vs-accounting-software': [A, Q], 'erp-for-small-business-uk': [Q, H], 'benefits-of-erp-uk': [A, Q], 'erp-implementation-uk-guide': [A], 'manufacturing-erp-small-manufacturers': [Q, A], 'manufacturing-erp-software-uk': [Q, A], 'full-service-vs-diy-erp-agency-canada': [A],
  'best-erp-software-in-india-for-whom-honestly': [H, A], 'erp-software-price-in-india-what-the-quote-contains': [A, H], 'gst-e-invoicing-and-your-erp-india': [H, A], 'garment-textile-erp-explained-india': [Q, A], 'manufacturing-erp-india-mrp-gst-einvoicing-eway-bills': [A],
  'automotive-erp-software-uae': [Q], 'cloud-erp-australia': [H, Q], 'cloud-erp-software-usa': [H, Q], 'erp-and-accounting-software-uae': [H, Q], 'erp-implementation-uae': [A], 'erp-software-australia': [H, Q], 'erp-software-companies-in-dubai': [H, Q], 'erp-software-uae': [H, Q], 'manufacturing-erp-software-australia': [Q], 'small-business-erp-cost-australia': [Q, H],
};
const n = { menu: 0, foot: 0, post: 0 }, none = [];
const files = execSync('git ls-files -co --exclude-standard "*.html"', { cwd: R, encoding: 'utf8' }).split('\n').filter(f => f && !/^archive\/|^scripts\/|^demo\/(tyre-erp|oneiro-interiors)\/|\/app\/index\.html$/.test(f) && fs.existsSync(R + f));
for (const f of files) {
  const o = fs.readFileSync(R + f, 'utf8'); let s = o;
  // menus: "Live Demos" stands before the link to the case studies
  for (const cls of ['desktop-nav', 'drawer-nav', 'links', 'mnav__panel']) {
    const i = s.indexOf('class="' + cls + '"'); if (i < 0) continue;
    const j = s.indexOf('<a href="/results/"', i), end = cls === 'mnav__panel' ? s.indexOf('</details>', i) : s.indexOf('</nav>', i);
    if (j < 0 || j > end) { if (!s.slice(i, end).includes('href="/demo/"')) none.push(f + ' ' + cls); continue; }
    if (s.slice(i, end).includes('href="/demo/"')) continue;
    const pad = (s.slice(0, j).match(/\r?\n[ \t]*$/) || [''])[0]; s = s.slice(0, j) + '<a href="/demo/">Live Demos</a>' + pad + s.slice(j); n.menu++;
  }
  if (!/href="\/demo\/" class="footer-link"|<a href="\/demo\/">Live demos<\/a><\/nav>/.test(s)) {
    const b = s.replace(/(([ \t]*)<p><a href="\/videos\/" class="footer-link">Films<\/a><\/p>)/, '$1\n$2<p><a href="/demo/" class="footer-link">Live demos</a></p>').replace(/(<a href="\/videos\/">Films<\/a>)(<\/nav>)/, '$1<a href="/demo/">Live demos</a>$2');
    if (b !== s) { s = b; n.foot++; }
  }
  const slug = (f.match(/^blog\/([^/]+?)(?:\.html|\/index\.html)$/) || [])[1];
  if (MAP[slug]) {
    const add = MAP[slug].filter(d => !s.includes('href="' + d[0] + '"><small>') && !s.includes('href="' + d[0] + '"><span>Live demo'));
    if (add.length) {
      let b = s.replace(/(<div class="rwx-related">[\s\S]*?)(\n<\/div>)/, (m, a, c) => a + add.map(d => '\n<a href="' + d[0] + '"><small>Live demo</small>' + d[1] + '</a>').join('') + c);
      if (b === s) b = s.replace(/(<nav class="tap-related"[\s\S]*?)(\r?\n<\/ul>)/, (m, a, c) => a + add.map(d => '\n<li><a href="' + d[0] + '"><span>Live demo</span>' + d[1] + '</a></li>').join('') + c);
      if (b === s) none.push(f + ' (no "keep reading" block)'); else { s = b; n.post++; }
    }
  }
  if (s !== o) fs.writeFileSync(R + f, s);
}

// ---------- homepage section ----------
const arr = '<svg class="arr" aria-hidden="true"><use href="#i-arrow"/></svg>';
const C = [['hotel-management-software', '/demo/hotel-management-software/', 'Hotel management system', 'Rooms, guests, bills with tax, stock and the owner report.', '#E3EEE9', 'See the hotel demo'], ['quotation-software', '/demo/quotation-software/', 'Quote desk for sales teams', 'Picture quotes, approvals and a link your customer can accept.', '#E2E8FA', 'See the quote demo'], ['tyre', '/demo/tyre-erp/', 'Tyre distributor ERP', 'Stock, invoices, money to collect and money to pay.', '#E1EEFC', 'Open the tyre demo']];
const html = `<!-- demos:start -->
<section class="s8 lite hdm" id="demos" aria-labelledby="hdm-h">
  <div class="w8">
    <div class="head8 rv">
      <div>
        <p class="eyebrow">Live demos</p>
        <h2 class="h8" id="hdm-h">Open the software. Look around.</h2>
        <p class="sub8">Working systems with sample data. No sign-up and no sales call. Type in your own business name and see how it feels.</p>
      </div>
      <a class="btn btn--pri" href="/demo/">All live demos ${arr}</a>
    </div>
    <div class="hdm__grid">
${C.map(([s, u, h, p, c, l], i) => `      <a class="hdm__c rv" style="--w:${c};--d:${i * 80}ms" href="${u}"><span class="hdm__p"><img src="/assets/images/demo/${s === 'tyre' ? 'tyre-erp-card' : s + '-poster'}.webp" width="1440" height="900" loading="lazy" decoding="async" alt="Screen of the live demo: ${h}"></span><h3>${h}</h3><p>${p}</p><span class="hdm__l">${l}</span></a>`).join('\n')}
    </div>
  </div>
</section>
<!-- demos:end -->

`;
let s = fs.readFileSync(R + 'index.html', 'utf8'); const crlf = s.includes('\r\n'); s = s.replace(/\r\n/g, '\n').replace(/<!-- demos:start -->[\s\S]*?<!-- demos:end -->\n\n/, '');
const at = '<section class="s8 erp" id="erp"'; if (!s.includes(at)) throw new Error('homepage anchor missing'); s = s.replace(at, () => html + at);
const css = '<link rel="stylesheet" href="/assets/css/home-demos.css"/>', prev = '<link rel="stylesheet" href="/assets/css/home-films.css"/>'; if (!s.includes(css)) s = s.replace(prev, prev + '\n' + css); if (!s.includes(css)) throw new Error('css not linked');
fs.writeFileSync(R + 'index.html', crlf ? s.replace(/\n/g, '\r\n') : s);
console.log('menus', n.menu, '| footers', n.foot, '| articles', n.post, '| not matched:', none.length ? '\n  ' + none.join('\n  ') : 'none');
