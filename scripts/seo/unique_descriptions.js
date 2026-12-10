// Gives each page its own description where several pages shared one (found 10 Dec 2026).
// Run: node scripts/seo/unique_descriptions.js   (safe to run again)
const fs = require('fs');
const D = {
  'au/index.html': 'ERP software, website development and SEO for Australian businesses, delivered remotely by TechAuditPros, an AI-first tech consultancy in Kochi, India.',
  'au/erp/index.html': 'Custom ERP software for Australian businesses: accounts, stock, orders and reports in one system built around the way you already work.',
  'au/website-development/index.html': 'Website development for Australian businesses: fast pages, clear on every screen and ready for search from the first day. By TechAuditPros.',
  'ca/index.html': 'ERP software, website development and SEO for Canadian businesses, delivered remotely by TechAuditPros. One team for software, web and search.',
  'ca/toronto/index.html': 'ERP software, websites and SEO for Toronto businesses. TechAuditPros works with you remotely, from the first call to launch and after.',
  'results/index.html': 'Live ERP, website and app work by TechAuditPros: real projects you can open and try, with what each one does for the business behind it.',
  'uk/reading/index.html': 'Web design and development for businesses in Reading, Berkshire: fast, clear websites built to be found, delivered remotely by TechAuditPros.',
  'us/index.html': 'Custom ERP software, websites and SEO for US businesses, delivered remotely by TechAuditPros. See the services, the work and how to start.',
  'blog/enterprise-ai-adoption-literacy-integration-guide.html': 'A playbook for bringing AI into a company: adoption across business functions, the AI skills teams need, and what changes when AI joins daily work.',
  'blog/offshore-software-development-guide.html': 'A guide to offshore software development: what work goes offshore, how onboarding runs, and how to manage security and ownership of the code.',
  'blog/outsourcing-technical-seo-agency-guide.html': 'How agencies outsource technical SEO: Core Web Vitals, structured data, hreflang and sitemap audits, and how to stay clear of Google penalties.',
  'blog/staff-augmentation-vs-local-hiring-cost.html': 'Staff augmentation or local hiring? Compare the full cost of each route, how vetting works, and what to check before you add people to a team.',
};
let n = 0;
for (const [f, d] of Object.entries(D)) {
  if (d.length > 160) throw new Error(f + ' description is ' + d.length + ' characters');
  let h = fs.readFileSync(f, 'utf8');
  const m = h.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i);
  if (!m) throw new Error(f + ': no description tag');
  const old = m[1]; if (old === d) continue;
  h = h.split('content="' + old + '"').join('content="' + d + '"');   // description, og:description, twitter:description
  h = h.split('"description": "' + old + '"').join('"description": "' + d + '"').split('"description":"' + old + '"').join('"description":"' + d + '"');
  fs.writeFileSync(f, h); n++;
}
console.log('descriptions updated on ' + n + ' pages');
