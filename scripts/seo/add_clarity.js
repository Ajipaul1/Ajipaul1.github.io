// Adds the Microsoft Clarity tag (project zrbtzve9ke) to every page, once.
// Safe to run again. `node scripts/seo/add_clarity.js --check` only reports.
const fs = require('fs');
const { execSync } = require('child_process');
const CHECK = process.argv.includes('--check');
const ID = 'zrbtzve9ke';
const TAG = [
  '<!-- Microsoft Clarity -->',
  '<script type="text/javascript">',
  '    (function(c,l,a,r,i,t,y){',
  // the guard: kept the same as CL_GUARD in scripts/convert/convert_layer.py
  '        ' + '/* local previews, our own visits and automated browsers are not counted: open any page once with ?tap_internal=1 (0 to undo) */try{var h=l.location.hostname,q=l.location.search,S=c.localStorage,n=c.navigator||{};if(/[?&]tap_internal=1/.test(q))S.setItem("tap_internal","1");if(/[?&]tap_internal=0/.test(q))S.removeItem("tap_internal");if(h==="localhost"||h==="127.0.0.1"||h==="[::1]"||S.getItem("tap_internal")==="1"||n.webdriver||/bot[/]|crawl|spider|headless|lighthouse|pagespeed|gtmetrix|pingdom|phantomjs|slurp/i.test(n.userAgent||"")){c[a]=function(){};return;}}catch(e){}',
  '        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};',
  '        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;',
  '        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);',
  '    })(window, document, "clarity", "script", "' + ID + '");',
  '</script>',
  '<script>',
  '/* Cookie-free: Clarity is told "no" to analytics and ad cookies on every visit. */',
  '(function(){var w=window;w.clarity=w.clarity||function(){(w.clarity.q=w.clarity.q||[]).push(arguments)};',
  'w.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"denied"});})();',
  '</script>',
];
const files = execSync('git ls-files "*.html"', { encoding: 'utf8' }).split(/\r?\n/).filter(Boolean);
let added = 0, had = 0, skipped = [];
for (const f of files) {
  if (f.startsWith('archive/')) { skipped.push(f + ' (archive)'); continue; }
  const s = fs.readFileSync(f, 'utf8');
  if (s.includes('clarity.ms/tag/')) { had++; continue; }
  const i = s.search(/<\/head>/i);
  if (i < 0) { skipped.push(f + ' (no head)'); continue; }
  const nl = s.includes('\r\n') ? '\r\n' : '\n';
  if (!CHECK) fs.writeFileSync(f, s.slice(0, i) + TAG.join(nl) + nl + s.slice(i));
  added++;
}
console.log(`${CHECK ? 'would add' : 'added'}: ${added} | already there: ${had} | skipped: ${skipped.length}`);
if (skipped.length) console.log(skipped.join('\n'));
