// nav_v4: two-pane dropdowns and nested drawer accordions
    (function () {
        // desktop: hovering or focusing a rail tab swaps the pane beside it
        [].slice.call(document.querySelectorAll('.nav-dropdown-panel .mg2')).forEach(function (menu) {
            var tabs = [].slice.call(menu.querySelectorAll('.mg2-tab'));
            function show(tab) {
                tabs.forEach(function (t) {
                    var on = t === tab;
                    t.classList.toggle('is-active', on);
                    t.setAttribute('aria-selected', on ? 'true' : 'false');
                    var pane = document.getElementById(t.getAttribute('data-pane'));
                    if (pane) pane.classList.toggle('is-active', on);
                });
            }
            tabs.forEach(function (tab) {
                tab.addEventListener('mouseenter', function () { show(tab); });
                tab.addEventListener('focus', function () { show(tab); });
                tab.addEventListener('click', function (e) { e.preventDefault(); show(tab); });
            });
        });
        // the triggers point at #services / #regions, anchors that exist on no page: open on click too
        [].slice.call(document.querySelectorAll('.nav-dropdown > a')).forEach(function (a) {
            var href = a.getAttribute('href') || '';
            if (href.indexOf('#services') < 0 && href.indexOf('#regions') < 0) return;
            a.setAttribute('aria-haspopup', 'true');
            a.setAttribute('aria-expanded', 'false');
            a.addEventListener('click', function (e) {
                e.preventDefault();
                var wrap = a.parentNode, open = wrap.classList.contains('is-open');
                [].slice.call(document.querySelectorAll('.nav-dropdown.is-open')).forEach(function (w) {
                    w.classList.remove('is-open');
                    var t = w.firstElementChild; if (t && t.tagName === 'A') t.setAttribute('aria-expanded', 'false');
                });
                if (!open) { wrap.classList.add('is-open'); a.setAttribute('aria-expanded', 'true'); }
            });
        });
        document.addEventListener('click', function (e) {
            if (e.target.closest && e.target.closest('.nav-dropdown')) return;
            [].slice.call(document.querySelectorAll('.nav-dropdown.is-open')).forEach(function (w) { w.classList.remove('is-open'); });
        });
        // mobile: two levels of accordion. Buttons, so the drawer's close-on-link-tap handler is unaffected.
        function wire(sel, attr) {
            var btns = [].slice.call(document.querySelectorAll(sel));
            btns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var panel = document.getElementById(btn.getAttribute(attr));
                    var isOpen = btn.getAttribute('aria-expanded') === 'true';
                    btns.forEach(function (other) {              // one open at a time, per level
                        if (other === btn || other.parentNode !== btn.parentNode) return;
                        other.setAttribute('aria-expanded', 'false');
                        var op = document.getElementById(other.getAttribute(attr));
                        if (op) op.hidden = true;
                    });
                    btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
                    if (panel) panel.hidden = isOpen;
                });
            });
        }
        wire('.drawer-acc', 'data-acc');
        wire('.drawer-acc2', 'data-acc2');
    })();
