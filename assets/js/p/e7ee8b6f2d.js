document.addEventListener('DOMContentLoaded', function() {
    // --- Draggable Floating WhatsApp Widget Code ---
    (function() {
        const waButton = document.querySelector('.whatsapp-float');
        if (!waButton) return;

        let isDragging = false;
        let dragActive = false;
        let startX, startY;
        let initialX, initialY;

        // Mouse events
        waButton.addEventListener('mousedown', function(e) {
            if (e.button !== 0) return; // Only drag with left click
            dragActive = true;
            isDragging = false;
            startX = e.clientX;
            startY = e.clientY;
            const rect = waButton.getBoundingClientRect();
            initialX = rect.left;
            initialY = rect.top;
            waButton.style.transition = 'none';
            e.preventDefault();
        });

        document.addEventListener('mousemove', function(e) {
            if (!dragActive) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            
            if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
                isDragging = true;
            }

            if (isDragging) {
                waButton.style.left = (initialX + dx) + 'px';
                waButton.style.top = (initialY + dy) + 'px';
                waButton.style.bottom = 'auto';
                waButton.style.right = 'auto';
            }
        });

        document.addEventListener('mouseup', function(e) {
            if (!dragActive) return;
            dragActive = false;
            waButton.style.transition = '';
        });

        // Touch events for mobile
        waButton.addEventListener('touchstart', function(e) {
            dragActive = true;
            isDragging = false;
            const touch = e.touches[0];
            startX = touch.clientX;
            startY = touch.clientY;
            const rect = waButton.getBoundingClientRect();
            initialX = rect.left;
            initialY = rect.top;
            waButton.style.transition = 'none';
        });

        document.addEventListener('touchmove', function(e) {
            if (!dragActive) return;
            const touch = e.touches[0];
            const dx = touch.clientX - startX;
            const dy = touch.clientY - startY;

            if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
                isDragging = true;
            }

            if (isDragging) {
                waButton.style.left = (initialX + dx) + 'px';
                waButton.style.top = (initialY + dy) + 'px';
                waButton.style.bottom = 'auto';
                waButton.style.right = 'auto';
            }
        });

        document.addEventListener('touchend', function(e) {
            if (!dragActive) return;
            dragActive = false;
            waButton.style.transition = '';
        });

        // Intercept click to prevent navigations during drags
        waButton.addEventListener('click', function(e) {
            if (isDragging) {
                e.preventDefault();
                e.stopPropagation();
            }
        }, true);
    })();

    // --- Mobile Drawer Control ---
    const toggleBtn = document.querySelector('.mobile-menu-toggle');
    const closeBtn = document.querySelector('.close-drawer');
    const drawer = document.getElementById('mobileDrawer');
    const overlay = document.getElementById('drawerOverlay');
    
    if (toggleBtn && drawer) {
        toggleBtn.addEventListener('click', function() {
            drawer.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    function closeDrawer() {
        if (drawer) {
            drawer.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeDrawer);
    }
    if (overlay) {
        overlay.addEventListener('click', closeDrawer);
    }
    
    const drawerLinks = document.querySelectorAll('.drawer-nav a');
    drawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });
    // --- Website Audit intake Form Controller Code ---
    (function() {
        const auditForm = document.getElementById('hero-audit-form');
        if (!auditForm) return;

        auditForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const urlInput = document.getElementById('audit-url');
            const emailInput = document.getElementById('audit-email');
            const submitBtn = auditForm.querySelector('.submit-btn');
            const btnSpinner = submitBtn.querySelector('.btn-spinner');
            const btnText = submitBtn.querySelector('span');
            const loadingState = document.getElementById('audit-loading-state');
            const errorState = document.getElementById('audit-error-state');
            const resultsPanel = document.getElementById('audit-results-panel');

            // Reset states
            errorState.style.display = 'none';
            resultsPanel.style.display = 'none';
            loadingState.style.display = 'flex';
            submitBtn.disabled = true;
            btnSpinner.style.display = 'inline-block';
            btnText.textContent = 'Processing...';

            const steps = [
                { id: 'step-1', text: '🔍 Connecting to website...' },
                { id: 'step-2', text: '⚡ Running Google PageSpeed & Core Web Vitals...' },
                { id: 'step-3', text: '📊 Crawling On-Page SEO meta-tags (DataForSEO)...' },
                { id: 'step-4', text: '💾 Saving report metrics to database...' }
            ];

            // Progress steps updates
            const activateStep = (idx) => {
                steps.forEach((s, i) => {
                    const el = document.getElementById(s.id);
                    if (el) {
                        el.className = 'loader-step' + (i === idx ? ' active' : (i < idx ? ' completed' : ''));
                        if (i < idx) {
                            el.innerHTML = el.innerHTML.replace('🔍', '✅').replace('⚡', '✅').replace('📊', '✅').replace('💾', '✅');
                        }
                    }
                });
            };

            let currentStepIdx = 0;
            activateStep(0);

            // Change steps slowly
            const stepInterval = setInterval(() => {
                if (currentStepIdx < steps.length - 1) {
                    currentStepIdx++;
                    activateStep(currentStepIdx);
                }
            }, 3500);

            try {
                const response = await fetch('/api/audit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        url: urlInput.value,
                        email: emailInput.value
                    })
                });

                clearInterval(stepInterval);

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || 'Failed to complete audit scan.');
                }

                const result = await response.json();
                const data = result.data;

                // Mark all steps completed
                activateStep(steps.length);

                // Populate Results Panel
                document.getElementById('res-domain-name').textContent = data.domain;
                
                // Set radial score
                const setRadialScore = (elId, valId, score) => {
                    const el = document.getElementById(elId);
                    const valEl = document.getElementById(valId);
                    if (el && valEl) {
                        const finalScore = score !== null ? score : 0;
                        el.style.setProperty('--progress', `${finalScore}%`);
                        valEl.textContent = score !== null ? finalScore : 'N/A';
                        
                        // Color color based on score tier
                        if (finalScore >= 90) {
                            el.style.background = `radial-gradient(closest-side, #ffffff 79%, transparent 80% 100%), conic-gradient(#16a34a ${finalScore}%, #e5e7eb 0)`;
                        } else if (finalScore >= 50) {
                            el.style.background = `radial-gradient(closest-side, #ffffff 79%, transparent 80% 100%), conic-gradient(#f59e0b ${finalScore}%, #e5e7eb 0)`;
                        } else {
                            el.style.background = `radial-gradient(closest-side, #ffffff 79%, transparent 80% 100%), conic-gradient(#ef4444 ${finalScore}%, #e5e7eb 0)`;
                        }
                    }
                };

                setRadialScore('score-perf-dial', 'score-perf-val', data.performance_score);
                setRadialScore('score-seo-dial', 'score-seo-val', data.seo_score);
                setRadialScore('score-a11y-dial', 'score-a11y-val', data.accessibility_score);
                setRadialScore('score-bp-dial', 'score-bp-val', data.best_practices_score);

                // Core Web Vitals
                document.getElementById('res-lcp-val').textContent = data.lcp !== null ? `${data.lcp}s` : 'N/A';
                document.getElementById('res-fcp-val').textContent = data.fcp !== null ? `${data.fcp}s` : 'N/A';
                document.getElementById('res-cls-val').textContent = data.cls !== null ? data.cls : 'N/A';
                document.getElementById('res-inp-val').textContent = data.inp !== null ? `${data.inp}s` : 'N/A';

                // SEO Data
                document.getElementById('res-title-text').textContent = data.meta_title ? `"${data.meta_title}"` : 'N/A';
                document.getElementById('res-desc-text').textContent = data.meta_description ? `"${data.meta_description}"` : 'N/A';
                document.getElementById('res-h1-count').textContent = data.h1_count !== null ? data.h1_count : 0;
                document.getElementById('res-broken-count').textContent = data.broken_links !== null ? data.broken_links : 0;

                // Badges
                const setBadgeStatus = (elId, status) => {
                    const el = document.getElementById(elId);
                    if (el) {
                        el.textContent = status;
                        el.className = 'check-badge ' + (status === 'good' ? 'status-good' : (status === 'missing' ? 'status-danger' : 'status-warning'));
                    }
                };
                setBadgeStatus('res-title-status', data.meta_title_status);
                setBadgeStatus('res-desc-status', data.meta_desc_status);

                // Update screenshot and browser address bar
                document.getElementById('res-browser-address').textContent = 'https://' + data.domain;
                const screenshotImg = document.getElementById('res-screenshot-img');
                const screenshotPlaceholder = document.getElementById('res-screenshot-placeholder');
                const placeholderText = document.getElementById('screenshot-placeholder-text');

                if (data.screenshot) {
                    screenshotImg.src = data.screenshot;
                    screenshotImg.style.display = 'block';
                    screenshotPlaceholder.style.display = 'none';
                } else {
                    screenshotImg.style.display = 'none';
                    screenshotPlaceholder.style.display = 'flex';
                    placeholderText.textContent = 'Preview not available for this site';
                }

                // Show results
                loadingState.style.display = 'none';
                resultsPanel.style.display = 'block';
                
                // Smooth scroll to results
                resultsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });

            } catch (err) {
                clearInterval(stepInterval);
                loadingState.style.display = 'none';
                errorState.textContent = err.message || 'An unexpected error occurred during website analysis.';
                errorState.style.display = 'block';
            } finally {
                submitBtn.disabled = false;
                btnSpinner.style.display = 'none';
                btnText.textContent = 'Analyze My Site';
            }
        });
    })();
});
