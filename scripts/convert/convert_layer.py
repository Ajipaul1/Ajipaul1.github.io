# -*- coding: utf-8 -*-
"""Conversion layer on every page (24 Dec 2026).

Run from the site folder after EVERY build, AFTER scripts/forms/own_form.py:
    python -I scripts/convert/convert_layer.py
Report only, change nothing:
    python -I scripts/convert/convert_layer.py --check

Why: Clarity (11 to 24 Dec 2026) showed that about 8 in 10 visitors never scroll past the first screen,
that nobody clicked the main button on the new homepage in 3 days, and that the price pages and the
free-trial words are what people do click. So the offer, the proof and one clear action now sit on the
first screen of the most visited pages, and the offer follows the reader down the page.

The look and the behaviour are two hand-written files: assets/css/tap-convert.css and assets/js/tap-convert.js.
This script only puts them on the pages. Safe to run again: every block it writes sits between
<!--cv:NAME--> and <!--/cv:NAME--> and is replaced, never doubled.

 1. Every public page: the stylesheet and the script, and a guard in the Clarity tag so local previews,
    our own visits (?tap_internal=1) and automated browsers are not counted (--no-clarity-guard leaves it out).
 2. Homepage: the gift pill and a one-box "Get My Free 2 Weeks" form become the one action of the first
    screen; a white strip with the client names under the film shows there is more below.
 3. /in/ : real client websites beside the headline, the starter price, client names.
 4. /website-design/ : the same real-work panel, the starter prices, client names.
 5. /why-us/ : a "Check us yourself" card with four proof pages, so visitors need not leave to check us.
 6. /seo-free-trial/ : the application starts with one box on the first screen.
 7. Any old-style first screen with an empty trust strip gets the client names.
When the files change, raise VER so browsers fetch the new copy.
"""
import io, os, re, struct, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
CHECK = '--check' in sys.argv
GUARD = '--no-clarity-guard' not in sys.argv   # on since 28 Dec 2026 (his yes); scripts/seo/add_clarity.js carries the same guard
SKIP_DIRS = {'.git', 'node_modules', 'archive', 'scripts', 'api', 'quote'}
VER = '3'
CSS = '<link rel="stylesheet" href="/assets/css/tap-convert.css?v=%s">' % VER
JS = '<script src="/assets/js/tap-convert.js?v=%s" defer></script>' % VER
CSS_RE = re.compile(r'<link rel="stylesheet" href="/assets/css/tap-convert\.css\?v=[^"]*">\r?\n?')
JS_RE = re.compile(r'<script src="/assets/js/tap-convert\.js\?v=[^"]*" defer></script>\r?\n?')

ARR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
DOWN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>'
CLIENTS = [('oneiro', 'Oneiro Interiors'), ('telgo', 'Telgo Power Projects'), ('powerzone', 'PowerZone'), ('viraat', 'Viraat Marine')]
SHOTS = [('oneiro', 'oneirointeriors.in', 'Oneiro Interiors website, designed and built by TechAuditPros'),
         ('telgo', 'telgopowerprojects.com', 'Telgo Power Projects website, designed and built by TechAuditPros'),
         ('powerzone', 'powerzoneservices.com', 'PowerZone website, designed and built by TechAuditPros')]

# the guard that goes into the Clarity tag (kept the same in scripts/seo/add_clarity.js)
CL_FIND = re.compile(r'(\(function\(c,l,a,r,i,t,y\)\{\s*)(c\[a\]=c\[a\]\|\|function\(\)\{\(c\[a\]\.q=c\[a\]\.q\|\|\[\]\)\.push\(arguments\)\};)')
CL_GUARD = ('/* local previews, our own visits and automated browsers are not counted: open any page once with ?tap_internal=1 (0 to undo) */'
            'try{var h=l.location.hostname,q=l.location.search,S=c.localStorage,n=c.navigator||{};'
            'if(/[?&]tap_internal=1/.test(q))S.setItem("tap_internal","1");'
            'if(/[?&]tap_internal=0/.test(q))S.removeItem("tap_internal");'
            'if(h==="localhost"||h==="127.0.0.1"||h==="[::1]"||S.getItem("tap_internal")==="1"||n.webdriver||/bot[/]|crawl|spider|headless|lighthouse|pagespeed|gtmetrix|pingdom|phantomjs|slurp/i.test(n.userAgent||"")){c[a]=function(){};return;}}catch(e){}\n ')


def png_size(rel):
    with open(os.path.join(ROOT, rel), 'rb') as f:
        head = f.read(24)
    return struct.unpack('>II', head[16:24])


def trust(ink=False):
    imgs = []
    for f, name in CLIENTS:
        wd, ht = png_size('assets/images/home8/client-%s.png' % f)
        imgs.append('<img src="/assets/images/home8/client-%s.png" width="%d" height="%d" alt="%s" decoding="async">' % (f, wd, ht, name))
    return '<div class="cv-trust%s"><span>Clients we work with</span>%s</div>' % (' cv-trust--ink' if ink else '', ''.join(imgs))


def cvq(kind, label, placeholder, button, fine, n):
    return ('<form class="cvq" data-cvq="%s" novalidate><label class="cvq__l" for="cvq-%s">%s</label>'
            '<div class="cvq__box"><input id="cvq-%s" type="text" name="cvq" placeholder="%s" autocomplete="off" enterkeyhint="go" maxlength="120">'
            '<button type="submit">%s%s</button></div><p class="cvq__fine">%s</p></form>') % (kind, n, label, n, placeholder, button, ARR, fine)


def shots(cap, link_text, link_href, tag=None):
    frames = ''.join('<figure class="cv-shot"><div class="cv-shot__bar"><i></i><i></i><i></i><b>%s</b></div>'
                     '<img src="/assets/images/home8/%s.webp" width="1280" height="720" alt="%s" loading="lazy" decoding="async"></figure>' % (dom, f, alt)
                     for f, dom, alt in SHOTS)
    t = '<a class="cv-shots__tag" href="%s"><span>%s</span>%s</a>' % (tag[0], tag[1], ARR) if tag else ''
    return '<div class="cv-shots">%s%s<p class="cv-shots__cap">%s <a href="%s">%s</a></p></div>' % (t, frames, cap, link_href, link_text)


def chip(href, html, alt=True):
    return '<a class="cv-chip%s" href="%s"><span>%s</span>%s</a>' % (' cv-chip--alt' if alt else '', href, html, ARR)


def put(s, name, html, anchor, where='after'):
    """Write (or refresh) one marked block. Returns the new text, or None when the anchor is not on the page."""
    block = '<!--cv:%s-->%s<!--/cv:%s-->' % (name, html, name)
    old = re.compile(r'<!--cv:%s-->.*?<!--/cv:%s-->' % (re.escape(name), re.escape(name)), re.S)
    if old.search(s):
        return old.sub(lambda m: block, s, 1)
    m = anchor.search(s)
    if not m:
        return None
    i = m.end() if where == 'after' else m.start()
    return s[:i] + block + s[i:]


def need(s, what, notes):
    if s is None:
        notes.append('ANCHOR MISSING: ' + what)
    return s


# ---------- the pages ----------
def home(s, notes):
    a = s.find('<div class="x-hero x-hero--ad')
    b = s.find('<p class="x-hero__ai">', a)
    if a < 0 or b < 0:
        notes.append('ANCHOR MISSING: homepage film first screen'); return s
    hero = s[a:b]
    hero = hero.replace('<div class="x-hero x-hero--ad">', '<div class="x-hero x-hero--ad cv-hero">', 1)
    m = re.search(r'(<div class="x-hero__txt">\s*)(<a class="x-free"[^>]*>.*?</a>)\s*', hero, re.S)
    if m:                                            # the gift pill moves from the words to the action block
        pill = m.group(2)
        hero = hero[:m.start()] + m.group(1) + hero[m.end():]
        hero = re.sub(r'<div class="cta">\s*', lambda mm: '<div class="cta cta--cv">\n      ' + pill + '\n      ', hero, count=1)
    else:
        hero = hero.replace('<div class="cta">', '<div class="cta cta--cv">', 1)
    q = cvq('trial', 'Try us free for 2 weeks', 'Your website or business name', 'Get My Free 2 Weeks',
            'Real SEO work on your site, or your own ERP demo. No card needed.', 'home')
    anchor = re.compile(r'<div class="cta cta--cv">\s*(?:<a class="x-free"[^>]*>.*?</a>)?', re.S)
    r = need(put(hero, 'home-q', q, anchor), 'homepage action block', notes)
    if r is None:
        return s
    s = s[:a] + r + s[b:]
    fold = '<div class="cv-fold"><div class="cv-fold__in">%s<a class="cv-fold__go" href="#services">See what we do%s</a></div></div>' % (trust(True), DOWN)
    r = need(put(s, 'home-fold', fold, re.compile(r'<p class="x-hero__ai">[^<]*</p>\s*</div>')), 'end of the homepage film', notes)
    return s if r is None else r


def india(s, notes):
    if 'bh-hero' in s:  # page rebuilt 31-12-2026: it carries its own proof and price
        return s
    s = s.replace('<section class="tap-new-hero">', '<section class="tap-new-hero cv-has-shots">', 1)
    panel = shots('Live websites we designed and built.', 'See our work', '/results/')
    r = need(put(s, 'shots', panel, re.compile(r'<section class="tap-new-hero cv-has-shots">\s*')), '/in/ first screen', notes)
    s = s if r is None else r
    r = need(put(s, 'price', chip('/in/website-design-cost/', 'Starter business websites from <b>&#8377;7,999</b>'),
                 re.compile(r'<div class="hero-actions">.*?</div>', re.S)), '/in/ buttons', notes)
    return s if r is None else r


def webdesign(s, notes):
    s = s.replace('<section class="svc__hero" aria-labelledby="svc-h">', '<section class="svc__hero cv-has-shots" aria-labelledby="svc-h">', 1)
    panel = shots('Real sites, live today.', 'See the websites we built', '#work')
    r = need(put(s, 'shots', panel, re.compile(r'<section class="svc__hero cv-has-shots" aria-labelledby="svc-h">\s*')), '/website-design/ first screen', notes)
    s = s if r is None else r
    extra = chip('/website-design-pricing/', 'Starter websites from <b>&#8377;7,999</b> &middot; <b>$399</b> &middot; <b>&pound;299</b>') + \
        '<div class="cv-trust cv-trust--hero">' + trust()[len('<div class="cv-trust">'):]
    r = need(put(s, 'proof', extra, re.compile(r'<section class="svc__hero cv-has-shots".*?<div class="cta">.*?</div>', re.S)), '/website-design/ buttons', notes)
    return s if r is None else r


def whyus(s, notes):
    s = s.replace('<section class="tap-new-hero wu-hero">', '<section class="tap-new-hero wu-hero cv-has-check">', 1)
    row = lambda href, h, small: '<a href="%s"><span>%s<small>%s</small></span>%s</a>' % (href, h, small, ARR)
    card = ('<div class="cv-check"><p class="cv-check__h">Check us yourself</p>'
            '<p class="cv-check__p">Four pages where you can see the proof before you write to us.</p>' +
            row('/results/', 'Our live work', 'A shipyard ERP, client websites and our own app') +
            row('/demo/', 'Software you can open and try', 'Live demos you can click through') +
            row('/facts/', 'Company facts', 'The plain facts about TechAuditPros') +
            row('/how-we-collect-reviews/', 'How we collect reviews', 'Our rules for honest feedback') + '</div>')
    r = need(put(s, 'check', card, re.compile(r'<div class="wu-hero-cta">.*?</div>', re.S)), '/why-us/ buttons', notes)
    return s if r is None else r


def seotrial(s, notes):
    a = s.find('<section class="svc__hero trh"')
    b = s.find('</section>', a)
    if a < 0 or b < 0:
        notes.append('ANCHOR MISSING: /seo-free-trial/ first screen'); return s
    hero = s[a:b].replace('<div class="cta">', '<div class="cta cta--cvq">', 1)
    q = cvq('apply', 'Start your application with your website', 'yourwebsite.com', 'Start My Application',
            'This opens the application form on this page, with your website filled in.', 'trial')
    r = need(put(hero, 'trial-q', q, re.compile(r'<div class="cta cta--cvq">'), 'before'), '/seo-free-trial/ buttons', notes)
    return s if r is None else s[:a] + r + s[b:]


PAGES = {'index.html': home, 'in/index.html': india, 'website-design/index.html': webdesign,
         'why-us/index.html': whyus, 'seo-free-trial/index.html': seotrial}
# 8. the "found on Google" line, on every page that has the site footer (owner's words of 28 Dec 2026:
#    "if Google suggested this page, this is a sign we do good work ... highlight that too"). tap-convert.js changes the
#    word Google to the visitor's real source when that is Bing or an AI assistant.
FOUND = ('<section class="cv-found" aria-label="Found on Google"><div class="cv-found__in">'
         '<p><b>Did <span data-cv-src>Google</span> suggest this page to you?</b> That is a sign that we do good work. '
         'We can do the same for your business.</p>'
         '<a href="/contact/#enquiry">Grow My Business' + ARR + '</a></div></section>')
FOUND_AT = re.compile(r'<footer\b')
FOUND_SKIP = {'404.html'}
EMPTY_TS = re.compile(r'<div class="trust-strip">\s*</div>')
TS_BLOCK = re.compile(r'<!--cv:trust-->.*?<!--/cv:trust-->', re.S)


def run():
    changed, clarity_new, no_clarity, anchors, total = [], 0, [], [], 0
    for base, dirs, files in os.walk(ROOT):
        # a git worktree of another session placed inside the site folder is not part of this site
        dirs[:] = [d for d in dirs if not os.path.exists(os.path.join(base, d, '.git'))]
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for name in files:
            if not name.endswith('.html'):
                continue
            full = os.path.join(base, name)
            rel = os.path.relpath(full, ROOT).replace('\\', '/')
            with io.open(full, encoding='utf-8', newline='') as f:
                src = f.read()
            if '</head>' not in src or '</body>' not in src:
                continue
            total += 1
            s, notes = src, []
            # 1. the two files
            s = JS_RE.sub('', CSS_RE.sub('', s))
            i = s.rfind('</head>'); s = s[:i] + CSS + '\n' + s[i:]
            j = s.rfind('</body>'); s = s[:j] + JS + '\n' + s[j:]
            # 1b. Clarity guard
            if GUARD and 'clarity.ms/tag' in s:      # the same guard is in scripts/seo/add_clarity.js for new pages
                if 'tap_internal' not in s:
                    s2 = CL_FIND.sub(lambda m: m.group(1) + CL_GUARD + m.group(2), s, 1)
                    if s2 == s:
                        no_clarity.append(rel)
                    else:
                        s = s2; clarity_new += 1
            # 2 to 6. the named pages
            if rel in PAGES:
                s = PAGES[rel](s, notes)
            # 7. empty trust strips
            block = '<!--cv:trust-->' + trust() + '<!--/cv:trust-->'
            s = TS_BLOCK.sub(lambda m: block, s)
            s = EMPTY_TS.sub(lambda m: '<div class="trust-strip">' + block + '</div>', s)
            # 8. the found-on-Google line
            if rel not in FOUND_SKIP and FOUND_AT.search(s):
                s = put(s, 'found', FOUND, FOUND_AT, 'before')
            anchors += [rel + ': ' + n for n in notes]
            if s != src:
                changed.append(rel)
                if not CHECK:
                    with io.open(full, 'w', encoding='utf-8', newline='') as f:
                        f.write(s)
    print('%s %d of %d pages' % ('would change' if CHECK else 'changed', len(changed), total))
    print('Clarity guard added on %d pages; tag found but not in the expected form on %d' % (clarity_new, len(no_clarity)))
    for n in no_clarity[:8]:
        print('  check the Clarity tag by hand:', n)
    for n in anchors:
        print('  ' + n)
    return 1 if anchors else 0


if __name__ == '__main__':
    sys.exit(run())
