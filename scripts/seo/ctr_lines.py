# ctr_lines.py : writes the search-result lines (title + description) from ctr_lines.txt into the pages.
#   python -I -X utf8 scripts/seo/ctr_lines.py            apply (safe to run again; run after every build)
#   python -I -X utf8 scripts/seo/ctr_lines.py --check    report only, changes nothing
#   add --report <file.tsv> to save a before / after list
# Why: a searcher picks a result by its title and description, so each one carries a true reason to click
# (ERP: a working demo before paying; SEO outside India: two weeks of real work first; websites: the published starter price).
# For posts made by scripts/blog/rich/engine.js it also updates the post's source file and its share tags, so a
# later engine run writes the same lines.
import re, sys, os, html, json
sys.stdout.reconfigure(encoding='utf8')
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')).replace('\\', '/') + '/'
CHECK = '--check' in sys.argv
REPORT = sys.argv[sys.argv.index('--report') + 1] if '--report' in sys.argv else None
OFFERS = {
    'E1': 'Try a working demo for 2 weeks before you pay.',
    'E2': 'We build a working demo first, then quote.',
    'E3': 'Your team tries a working demo before any quote.',
    'S1': 'Try 2 weeks of real SEO work first, no card.',
    'S2': 'First 2 weeks of real SEO work cost nothing.',
    'S3': 'Start with a 2-week trial of real SEO work.',
    'S4': 'Test us first: 2 weeks of real SEO work, no card.',
    'G1': 'We run a 2-week SEO trial in 5 countries, no card.',
    'G2': 'Our 2-week SEO trial is open in 5 countries.',
    'I1': 'Get a written plan with a price first.',
    'I2': 'With us: weekly progress you can open.',
    'W1': 'Starter sites ready in 7 working days.',
    'W2': 'Our starter price is published, domain included.',
    'W3': 'See our published starter price first.',
    'WI': 'Starter websites from ₹7,999, domain included.',
    'P1': 'Get a written plan with a price before you commit.',
    'P2': 'Ask us for a written plan with a price.',
    'D1': 'Open a live demo now, no sign-up.',
}
W = {c: w for cs, w in (("ijl.,:;'|!", 5), ("ftrI()-/ ", 6), ("mwMW", 16), ("ABCDEFGHJKLNOPQRSTUVXYZ&", 12.5)) for c in cs}
px = lambda t: sum(W.get(c, 10.2) for c in t) * 14 / 18.5          # same measure as page_health.py
GUARD = [(re.compile(r'(US\$|\$|£|€|₹|\bAED|\bRs\.?|\bINR)\s?\d', re.I), 'a price'),
         (re.compile(r'\bfree (audit|quote|consultation|strategy|call|trial)\b|\bfor free\b|\bfree of charge\b', re.I), 'a "free" offer')]
INDIA = re.compile(r'^/in/|india|mumbai|pune|kerala|kochi', re.I)
ABROAD = re.compile(r'outsource|why-choose-indian')   # posts about India written for buyers in other countries
SEO_TRIAL = re.compile(r'weeks? of (real )?(SEO )?work|SEO trial|weeks free|no card|cost nothing', re.I)

def fpath(u): return (u.strip('/') + '/index.html' if u.endswith('/') else u.strip('/')).lstrip('/')
def read(p): return open(R + p, encoding='utf8', newline='').read()
TITLE_RE = re.compile(r'<title>([\s\S]*?)</title>')
DESC_RES = [re.compile(r'(<meta\s+name="description"\s+content=")([^"]*)(")'), re.compile(r'(<meta\s+content=")([^"]*)("\s+name="description")')]
def head(s):
    m = TITLE_RE.search(s); t = html.unescape(m[1]).strip()
    d = next((q for q in (r.search(s) for r in DESC_RES) if q), None)
    return t, (html.unescape(d[2]).strip() if d else ''), (d[2] if d else '')
def attr(text, like=''):      # escape for an attribute, in the style the page already uses
    e = html.escape(text, quote=False).replace('"', '&quot;')
    return e.replace("'", '&#39;') if '&#39;' in like else e.replace("'", '&#x27;') if '&#x27;' in like else e

table, problems = [], []
for line in open(R + 'scripts/seo/ctr_lines.txt', encoding='utf8'):
    line = line.strip()
    if not line or line.startswith('#'): continue
    parts = [x.strip() for x in line.split(' | ')]
    if len(parts) != 4: problems.append('bad line: ' + line[:60]); continue
    table.append(parts)

site = {}   # every public page: url -> [title, description]
for u in re.findall(r'<loc>https://techauditpros\.com(/[^<]*)</loc>', read('sitemap.xml')):
    if os.path.exists(R + fpath(u)): site[u] = list(head(read(fpath(u)))[:2])

rows, changed = [], 0
for u, t_new, text, code in table:
    f = fpath(u)
    if u not in site: problems.append('not in the sitemap: ' + u); continue
    s = o = read(f)
    t_old, d_old, d_raw = head(s)
    t = t_old if t_new == '=' else t_new
    d = text if code == '-' else text + ' ' + OFFERS.get(code, code)
    slug = u.strip('/').split('/')[-1]
    src = R + 'scripts/blog/rich/posts/' + slug + '.js'
    rich = u.startswith('/blog/') and os.path.exists(src)
    if len(t) > 60: problems.append(f'title {len(t)} characters: {u}')
    if px(d) > 930: problems.append(f'description too wide ({round(px(d))} px, {len(d)} characters): {u}')
    if rich:
        for rx, what in GUARD:
            if rx.search(t + ' ' + d): problems.append(f'blog-engine post holds {what}: {u}')
    if INDIA.search(u) and not ABROAD.search(u) and SEO_TRIAL.search(t + ' ' + d): problems.append('SEO trial words on an India page: ' + u)
    site[u] = [t, d]
    rows.append((u, t_old, t, d_old, d, 'engine post' if rich else ''))
    if CHECK: continue
    if t != t_old:
        s = TITLE_RE.sub(lambda m: '<title>' + html.escape(t, quote=False) + '</title>', s, count=1)
    if d != d_old:
        for r in DESC_RES:
            s, k = r.subn(lambda m: m[1] + attr(d, d_raw) + m[3], s, count=1)
            if k: break
    if rich:
        # share tags and the post's own data block get exactly the same lines (nothing else in the page is touched)
        for prop, val in (('og:title', t), ('twitter:title', t), ('og:description', d), ('twitter:description', d)):
            s = re.sub(r'(<meta\s+(?:property|name)="' + re.escape(prop) + r'"\s+content=")([^"]*)(")', lambda m: m[1] + attr(val, m[2]) + m[3], s, count=1)
        jd, jo = json.dumps(d, ensure_ascii=False)[1:-1], json.dumps(d_old, ensure_ascii=False)[1:-1]
        s = re.sub(r'("description":\s*")((?:[^"\\]|\\.)*)(")', lambda m: m[1] + jd + m[3] if (m[2].startswith(jd) or (jo and m[2].startswith(jo))) else m[0], s)
        js = j0 = open(src, encoding='utf8', newline='').read()
        for key, old, new in (('title', t_old, t), ('description', d_old, d)):
            m = re.search(r"^(\s*" + key + r":\s*)(['\"])(.*)\2,[ \t]*\r?$", js, re.M)
            if not m: problems.append(f'no {key} line in the post source: {slug}.js'); continue
            now = m[3].replace("\\'", "'").replace('\\"', '"')
            if now == new: continue
            if now != old: print(f'  note: {slug}.js {key} differed from the page ("{now[:50]}...")')
            js = js[:m.start(3) - 1] + "'" + new.replace('\\', '\\\\').replace("'", "\\'") + "'" + js[m.end(3) + 1:]
        if js != j0: open(src, 'w', encoding='utf8', newline='').write(js)
    if s != o:
        open(R + f, 'w', encoding='utf8', newline='').write(s); changed += 1

for i, name in ((0, 'title'), (1, 'description')):   # every page must keep its own line
    seen = {}
    for u, v in site.items():
        if v[i] and v[i] in seen: problems.append(f'same {name} on {seen[v[i]]} and {u}')
        seen.setdefault(v[i], u)

if REPORT:
    with open(REPORT, 'w', encoding='utf8', newline='\n') as fh:
        fh.write('page\told title\tnew title\told description\tnew description\tnote\n')
        for r in rows: fh.write('\t'.join(r) + '\n')
tt = sum(1 for r in rows if r[1] != r[2]); dd = sum(1 for r in rows if r[3] != r[4])
print(f'ctr_lines: {len(rows)} pages in the table, {tt} titles and {dd} descriptions differ from the page' + ('' if CHECK else f', {changed} files written'))
for p in problems: print('  PROBLEM ' + p)
sys.exit(1 if problems else 0)
