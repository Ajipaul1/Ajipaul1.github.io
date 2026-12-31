"""Adds the country picker for phones to every page with the new header (.mnav).
Run again after a page build: it replaces its own block, so it is safe to repeat.
  python -I scripts/nav/mobile_countries.py"""
import re, glob
C = [('in', 'India', 'India'), ('ae', 'UAE', 'UAE'), ('uk', 'United Kingdom', 'UK'),
     ('us', 'United States', 'USA'), ('ca', 'Canada', 'Canada'), ('au', 'Australia', 'Australia')]
A, Z = '<!-- cc:nav -->', '<!-- /cc:nav -->'
CSS = '<link rel="stylesheet" href="/assets/css/tap-country.css?v=3">'
JS = '<script src="/assets/js/tap-country.js?v=1" defer></script>'
TOGGLE = re.compile(r'<button[^>]*class="[^"]*mobile-menu-toggle[^>]*>')
GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>'
n = 0
for p in glob.glob('**/*.html', recursive=True):
    p = p.replace('\\', '/')
    if p.startswith(('archive/', 'scratch/', 'node_modules/')): continue
    s = open(p, encoding='utf8', newline='').read()
    old = '<details class="mnav">' not in s   # older pages: the button goes beside the three-line menu
    if old and not TOGGLE.search(s): continue
    s0 = s
    s = re.sub(re.escape(A) + '.*?' + re.escape(Z) + r'\s*', '', s, flags=re.S)
    here = p.split('/')[0]
    label = next((k for c, _, k in C if c == here), 'Global')
    links = ''.join('<a href="/%s/"%s>%s</a>' % (c, ' aria-current="%s"' % ('page' if p == c + '/index.html' else 'true') if c == here else '', t) for c, t, _ in C)
    block = (A + '<details class="ccnav"><summary aria-label="Choose your country, now %s"><svg aria-hidden="true"><use href="#i-globe"/></svg>'
             '<span class="ccnav__t">%s</span><svg class="chev" aria-hidden="true"><use href="#i-chev"/></svg></summary>'
             '<nav class="ccnav__panel" aria-label="Choose your country">%s</nav></details>' % (label, label, links) + Z + '\n    ')
    if old:
        block = re.sub(r'<svg aria-hidden="true"><use href="#i-globe"/></svg>', lambda m: GLOBE, block.replace('class="ccnav"', 'class="ccnav ccnav--light"'))
        block = re.sub(r'<svg class="chev".*?</svg>', '', block)
        s = TOGGLE.sub(lambda m: block + m.group(0), s, count=1)
    else:
        s = s.replace('<details class="mnav">', block + '<details class="mnav">', 1)
    s = re.sub(r'tap-country\.css\?v=\d+', 'tap-country.css?v=3', s)
    if 'tap-country.css' not in s: s = s.replace('</head>', CSS + '\n</head>', 1) if '</head>' in s else s.replace('<link rel="preconnect"', CSS + '\n<link rel="preconnect"', 1)
    if 'tap-country.js' not in s: s = s.replace('</body>', JS + '\n</body>', 1)
    if s != s0:
        open(p, 'w', encoding='utf8', newline='').write(s); n += 1
print('pages changed:', n)
