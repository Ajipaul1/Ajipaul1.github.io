# -*- coding: utf-8 -*-
"""Own enquiry form on every page (21 Dec 2026). The Zoho form is gone.

Run from the site folder after EVERY build:   python -I scripts/forms/own_form.py
Report only, change nothing:                  python -I scripts/forms/own_form.py --check

The form itself is two hand-written files: assets/js/tap-enquiry.js (the pop-up, the sender, the key)
and assets/css/tap-enquiry.css (the look). This script only makes every page use them. Safe to run again.
 1. Takes the old pop-up (<dialog class="pop enq">, with its Zoho block) and the old Zoho scripts out of the page.
 2. Every link to the old Zoho form becomes /contact/#enquiry: the script opens the pop-up on it.
 3. Embedded Zoho forms (iframes) become a button that opens the pop-up.
 4. Adds <script src="/assets/js/tap-enquiry.js"> to every page that has an enquiry link.
 5. Button wording: "Start a Project" on enquiry buttons becomes LABEL below.
 6. SEO trial, ERP trial and newsletter forms: their last step sends through the same sender (TAPForms).
"""
import io, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
CHECK = '--check' in sys.argv
SKIP_DIRS = {'.git', 'node_modules', 'archive', 'scripts', 'api'}
LABEL = 'Grow My Business'          # his word 21-12: a button name tied to the service, to draw more clicks
VER = '3'
TAG = '<script src="/assets/js/tap-enquiry.js?v=%s" defer></script>' % VER
Z = r'https://forms\.zohopublic\.in/[^"\']*'
ZHREF = re.compile(r'href="%s"' % Z)
ZFRAME = re.compile(r'<iframe\b[^>]*\bsrc="%s"[^>]*>\s*</iframe>' % Z, re.S)
OLDPOP = re.compile(r'<dialog class="pop enq[^>]*>.*?</dialog>\s*', re.S)
ZSCRIPT = re.compile(r"<script>\s*document\.addEventListener\('click', function \(e\) \{\s*if \(!e\.target\.closest \|\| !e\.target\.closest\('a\[href=\"#enquiry\"\]'\)\) return;\s*var f = document\.querySelector\('\.enq__frame'\);.*?</script>\s*", re.S)
ZMODAL = re.compile(r'<!-- Zoho Form Modal Overlay -->\s*<div id="zoho-modal".*?const formUrl = "%s";.*?</script>\s*' % Z, re.S)
NLSCRIPT = re.compile(r"<script>\s*\(function\(\)\{ var Z='%s';\s*var n=document\.getElementById\('nlf'\);.*?</script>\s*" % Z, re.S)
ENQ_A = re.compile(r'(<a\b[^>]*href="(?:#enquiry|/contact/#enquiry)"[^>]*>)(.*?)(</a>)', re.S)
CTA = ('<div class="tapf-cta" style="text-align:center;padding:1.2rem .5rem">'
       '<a href="/contact/#enquiry" style="display:inline-block;padding:1rem 1.9rem;border-radius:.8rem;background:#D9531E;color:#fff;'
       'font-weight:600;font-size:1.05rem;text-decoration:none">' + LABEL + ' &rarr;</a>'
       '<p style="margin:.9rem 0 0;font-size:.92rem;opacity:.75">Opens our short enquiry form. Or write to '
       '<a href="mailto:info@techauditpros.com" style="color:inherit">info@techauditpros.com</a>.</p></div>')


def tfl(label, extra=''):
    return ('<div class="tfl"><div class="af__row"><label>Your name<input type="text" name="tname" autocomplete="name" data-tf-name></label>'
            '<label>Work email<input type="email" name="temail" autocomplete="email" data-tf-email></label></div>'
            '<input class="tfl__hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" data-tf-hp>'
            '<div class="ef__send tfl__go"><button class="btn btn--pri" type="button" data-tf-send>%s</button>%s</div>'
            '<p class="af__err" role="alert" data-tf-err></p></div>' % (label, extra))


AFOK = (re.compile(r'(<div class="af__msg af__msg--ok" id="afok" tabindex="-1"><h3>Good news: your business is a fit\.</h3>)<p>Last step: add your name and email below.*?</p></div>\s*<div class="zstep" id="afz" hidden>.*?</div>', re.S),
        r'\1<p>Last step: add your name and email, then press Send. All your answers go with it. We reply within 1 working day to book your 30-minute call.</p>' + tfl('Send My Application') + '</div>')
EFOK = (re.compile(r'(<div class="af__msg af__msg--ok" id="efok" tabindex="-1"><h3>Thank you\. Your request is ready to send\.</h3>)<p>Choose how to send it\..*?</p>\s*<div class="ef__send">.*?</div></div>\s*<div class="zstep" id="efz" hidden>.*?</div>', re.S),
        r'\1<p>Last step: add your name and email, then press Send. All your answers go with it. We reply within 1 working day.</p>'
        + tfl('Send My Request', '<a class="btn btn--wa" id="efwa" target="_blank" rel="noopener">Or Send on WhatsApp</a>') + '</div>')
NLF = re.compile(r'<form id="nlf" novalidate>(<label><input type="checkbox" name="ok" required>.*?</label>)(<button class="btn btn--pri" type="submit">(.*?)</button>)</form>', re.S)
NLZ = re.compile(r'\s*<div class="zstep" id="nlz" hidden>.*?</div>', re.S)

# the two trial page scripts (already moved out of the page into assets/js/p/)
JS_FIXES = {
    'assets/js/p/1f3914b340.js': [
        (re.compile(r"[ \t]*var Z='%s';\r?\n" % Z), ''),
        (re.compile(r"var sum='SEO FREE TRIAL \| '.*?encodeURIComponent\(f\.site\.value\); \} \}\);", re.S),
         "window.TAPForms.last(m, function(){ return { kind:'SEO', form:'SEO free trial application', subject:'SEO free trial: '+f.site.value.trim()+' ('+t('country')+')', thanks:'We reply by email within 1 working day to book your 30-minute call.',\n"
         "        fields:[['Website', f.site.value.trim()], ['Country', t('country')], ['Role', t('role')], ['Budget '+price(f.country.value)+' a month', t('budget')], ['Start', t('when')], ['Search Console access', t('access')], ['Goal', t('goal')], ['Feedback', 'agreed'], ['Monthly email', f.news.checked?'yes':'no']] }; }); } });"),
        (re.compile(r"[ \t]*var n=document\.getElementById\('nlf'\);\r?\n.*?n\.hidden=true; \}\);\r?\n", re.S), ''),
    ],
    'assets/js/p/cebf64afc3.js': [
        (re.compile(r"var Z='%s', WA=" % Z), 'var WA='),
        (re.compile(r"var sum='ERP TRIAL \| '.*?window\.scrollBy\(0,-110\); \};", re.S),
         "window.TAPForms.last(document.getElementById('efok'), function(){ return { kind:'ERP', form:'ERP free trial request', subject:'ERP free trial: '+co+' ('+txt('country')+')', thanks:'We reply by email within 1 working day.',\n"
         "      fields:L.slice(1).map(function(x){ var i=x.indexOf(': '); return [x.slice(0,i), x.slice(i+2)]; }) }; });"),
    ],
}


def read(p):
    return io.open(p, encoding='utf-8', newline='').read()


def write(p, s):
    io.open(p, 'w', encoding='utf-8', newline='').write(s)


def pages():
    for d, dirs, files in os.walk(ROOT):
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for f in files:
            if f.endswith('.html'):
                yield os.path.join(d, f)


def relabel(m):
    return m.group(1) + re.sub(r'Start a Project', LABEL, m.group(2), flags=re.I) + m.group(3)


def fix(s):
    n = {}
    s, n['old pop-up'] = OLDPOP.subn('', s)
    s, n['old pop-up script'] = ZSCRIPT.subn('', s)
    s, n['old Zoho modal'] = ZMODAL.subn('', s)
    s, n['newsletter script'] = NLSCRIPT.subn('', s)
    s, n['SEO last step'] = AFOK[0].subn(AFOK[1], s)
    s, n['ERP last step'] = EFOK[0].subn(EFOK[1], s)
    s, n['newsletter box'] = NLF.subn(lambda m: '<form id="nlf" novalidate data-tf-news="%s"><input type="email" name="email" autocomplete="email" placeholder="Your email" aria-label="Your email" required>%s%s</form>'
                                       % ('Monthly SEO email and the trial waiting list' if 'Waiting' in m.group(3) else 'Monthly SEO email', m.group(2), m.group(1)), s)
    s, n['newsletter Zoho step'] = NLZ.subn('', s)
    s, n['links'] = ZHREF.subn('href="/contact/#enquiry"', s)
    s, n['embedded forms'] = ZFRAME.subn(CTA, s)
    before = s
    s = ENQ_A.sub(relabel, s)
    n['buttons renamed'] = len(re.findall(re.escape(LABEL), s)) - len(re.findall(re.escape(LABEL), before))
    if '#enquiry"' in s:
        s2, k = re.subn(r'<script src="/assets/js/tap-enquiry\.js[^"]*" defer></script>', TAG, s)
        if k:
            s = s2
        else:
            low = s.lower(); i = low.rfind('</body>')
            if i < 0:
                i = low.rfind('</html>')
            if i < 0:
                i = len(s)
            nl = '\r\n' if '\r\n' in s else '\n'
            s = s[:i] + TAG + nl + s[i:]; n['script added'] = 1
    return s, {k: v for k, v in n.items() if v}


def main():
    total, changed, left, nopop = {}, 0, [], []
    for rel, fixes in JS_FIXES.items():
        p = os.path.join(ROOT, rel)
        if not os.path.exists(p):
            print('missing', rel); continue
        s = t = read(p)
        for rx, new in fixes:
            t = rx.sub(lambda m, new=new: new.replace('\n', '\r\n' if '\r\n' in s else '\n'), t)
        if t != s and not CHECK:
            write(p, t)
        print(rel, 'changed' if t != s else 'already done', '| Zoho left:', 'zohopublic' in t)
    for p in pages():
        s = read(p)
        t, n = fix(s)
        for k, v in n.items():
            total[k] = total.get(k, 0) + v
        if t != s:
            changed += 1
            if not CHECK:
                write(p, t)
        if 'zohopublic' in t:
            left.append(os.path.relpath(p, ROOT))
        if '#enquiry"' in t and 'tap-enquiry.js' not in t:
            nopop.append(os.path.relpath(p, ROOT))
    print(('would change' if CHECK else 'changed'), changed, 'pages', total)
    print('pages that still load the Zoho form:', len(left), left[:12])
    print('pages with an enquiry link but no form script:', len(nopop), nopop[:12])


if __name__ == '__main__':
    main()
