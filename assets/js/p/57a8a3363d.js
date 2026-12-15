// Sector buttons: scroll to the matching card on the page (all content is static HTML)
        var KC_TARGET = { general: 'services', techaudit: 'kc-checks' };
        function switchIndustry(industry, element) {
            var id = KC_TARGET[industry] || ('kochi-sector-' + industry);
            var el = document.getElementById(id);
            document.querySelectorAll('.industry-pills .pill').forEach(function (p) { p.classList.toggle('active', p === element); });
            document.querySelectorAll('.kc-sector.is-picked').forEach(function (c) { c.classList.remove('is-picked'); });
            if (!el) return;
            if (el.classList.contains('kc-sector')) el.classList.add('is-picked');
            var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        }

        // Mobile Drawer Logic
        function initMobileDrawer() {
            const menuToggle = document.querySelector('.mobile-menu-toggle');
            const closeDrawer = document.querySelector('.close-drawer');
            const drawer = document.getElementById('mobile-drawer');

            menuToggle.addEventListener('click', function() {
                drawer.classList.add('active');
                document.body.style.overflow = 'hidden';
            });

            closeDrawer.addEventListener('click', function() {
                drawer.classList.remove('active');
                document.body.style.overflow = '';
            });

            // Close on overlay click
            document.querySelector('.drawer-overlay').addEventListener('click', function() {
                drawer.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Initialize on DOM load
        document.addEventListener('DOMContentLoaded', function() {
            initMobileDrawer();
        });

        // Audit Modal Functions
        function openAuditModal() {
            document.getElementById('auditModal').style.display = 'flex';
            document.body.style.overflow = 'hidden';
            gtag('event', 'modal_open', { event_category: 'engagement', event_label: 'audit_modal' });
        }

        function closeAuditModal() {
            document.getElementById('auditModal').style.display = 'none';
            document.body.style.overflow = '';
        }

        // Close modal on outside click
        document.addEventListener('click', function(event) {
            const modal = document.getElementById('auditModal');
            if (event.target === modal) {
                closeAuditModal();
            }
            const exitPopup = document.getElementById('exitPopup');
            if (event.target === exitPopup) {
                closeExitPopup();
            }
        });

        // Exit Intent Popup
        let exitIntentShown = false;
        document.addEventListener('mouseleave', function(e) {
            if (!exitIntentShown && e.clientY <= 0) {
                document.getElementById('exitPopup').classList.add('show');
                document.body.style.overflow = 'hidden';
                exitIntentShown = true;
                gtag('event', 'exit_intent_popup_shown', { event_category: 'engagement', event_label: 'kochi_page' });
            }
        });

        function closeExitPopup() {
            document.getElementById('exitPopup').classList.remove('show');
            document.body.style.overflow = '';
        }
