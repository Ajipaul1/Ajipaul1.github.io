// Takes the CookieYes banner off every page and keeps Microsoft Clarity (and Google
// Analytics, where a page has it) in cookie-free mode, so no banner is needed for them.
// Owner's word, 15-12-2026. Safe to run again. `--check` only reports.
const fs = require("fs"), path = require("path"), cp = require("child_process");
const root = path.resolve(__dirname, "..", "..");
const CHECK = process.argv.includes("--check");
const files = cp.execSync('git ls-files "*.html"', { cwd: root, encoding: "utf8" }).split(/\r?\n/).filter(Boolean);
const CLARITY = `<script>
/* Cookie-free: Clarity is told "no" to analytics and ad cookies on every visit. */
(function(){var w=window;w.clarity=w.clarity||function(){(w.clarity.q=w.clarity.q||[]).push(arguments)};
w.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"denied"});})();
</script>`;
let banner = 0, clarity = 0, ga = 0, left = [];
for (const f of files) {
  const p = path.join(root, f), was = fs.readFileSync(p, "latin1"); // byte-safe
  const nl = was.includes("\r\n") ? "\r\n" : "\n";
  let s = was;
  // the banner tag alone on its line, then the same tag sharing a line
  s = s.replace(/^[ \t]*<script id="cookieyes"[^>]*><\/script>[ \t]*\r?\n/gm, "");
  s = s.replace(/(<!-- Start cookieyes banner -->)?\s*<script id="cookieyes"[^>]*><\/script>\s*?(<!-- End cookieyes banner -->)?/g, "");
  if (s !== was) banner++;
  const a = s;
  s = s.replace(/<script>\s*\/\* Passes the visitor's cookie-banner choice \(CookieYes\)[\s\S]*?<\/script>/g, () => CLARITY.replace(/\n/g, nl));
  if (s !== a) clarity++;
  const b = s;
  if (/gtag\('config'/.test(s) && !/gtag\('consent'/.test(s))
    s = s.replace(/([ \t]*)gtag\('js', new Date\(\)\);/, (m, i) => `${i}gtag('consent', 'default', {analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'});${nl}${m}`);
  if (s !== b) ga++;
  if (/cookieyes|getCkyConsent/i.test(s)) left.push(f);
  if (s !== was && !CHECK) fs.writeFileSync(p, s, "latin1");
}
console.log(`${CHECK ? "would change" : "changed"}: banner ${banner} | Clarity ${clarity} | Google Analytics ${ga} | CookieYes still on: ${left.length} ${left.slice(0, 5).join(", ")} | pages checked ${files.length}`);
