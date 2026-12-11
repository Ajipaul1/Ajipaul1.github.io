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
  '        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};',
  '        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;',
  '        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);',
  '    })(window, document, "clarity", "script", "' + ID + '");',
  '</script>',
  '<script>',
  '/* Passes the visitor\'s cookie-banner choice (CookieYes) on to Clarity. */',
  '(function(){var w=window;w.clarity=w.clarity||function(){(w.clarity.q=w.clarity.q||[]).push(arguments)};',
  'function send(ok){w.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:ok?"granted":"denied"});}',
  'document.addEventListener("cookieyes_consent_update",function(e){var a=(e.detail&&e.detail.accepted)||[];send(a.indexOf("analytics")>-1);});',
  'w.addEventListener("load",function(){try{if(typeof getCkyConsent==="function"){var c=getCkyConsent();if(c&&c.isUserActionCompleted){send(!!(c.categories&&c.categories.analytics));}}}catch(e){}});})();',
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
