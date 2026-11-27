// Adds the CookieYes banner script as the first script in <head> of every page.
// Safe to run again: pages that already have it are skipped.
// Skips archive/ (kept copies), demo/ (client previews) and scripts/ (tool files).
// Run: node scripts/consent/apply_cookieyes.js   (use --strip to remove it)
const fs = require("fs"), path = require("path"), cp = require("child_process");
const root = path.resolve(__dirname, "..", "..");
const TAG = '<!-- Start cookieyes banner --><script id="cookieyes" type="text/javascript" src="https://cdn-cookieyes.com/client_data/b39ba6e1fa657382e4c446763ba71a6e/script.js"></script><!-- End cookieyes banner -->';
const strip = process.argv.includes("--strip");
const files = cp.execSync("git ls-files *.html", { cwd: root, encoding: "utf8" }).split(/\r?\n/).filter(Boolean)
  .filter(f => !/^(archive|demo|scripts)\//.test(f));
let done = 0, had = 0, skipped = [];
for (const f of files) {
  const p = path.join(root, f);
  let s = fs.readFileSync(p, "latin1"); // byte-safe: keeps every character and line ending as it is
  if (strip) { if (s.includes(TAG)) { fs.writeFileSync(p, s.replace(TAG, ""), "latin1"); done++; } continue; }
  if (/id=["']cookieyes["']/.test(s)) { had++; continue; }
  const m = s.match(/<head[^>]*>(\s*<meta\s+charset=[^>]*>)?/i);
  if (!m) { skipped.push(f); continue; }
  const at = m.index + m[0].length;
  fs.writeFileSync(p, s.slice(0, at) + TAG + s.slice(at), "latin1");
  done++;
}
console.log((strip ? "removed from " : "added to ") + done + " pages | already had it: " + had + " | no <head>: " + (skipped.join(", ") || "none") + " | pages checked: " + files.length);
