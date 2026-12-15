document.addEventListener('DOMContentLoaded', function() {
    // --- Draggable Floating Tidio Custom Badge Code ---
    (function() {
        const tidioButton = document.querySelector('.tidio-custom-float');
        if (!tidioButton) return;

        let isDragging = false;
        let dragActive = false;
        let startX, startY;
        let initialX, initialY;

        // Mouse events
        tidioButton.addEventListener('mousedown', function(e) {
            if (e.button !== 0) return;
            dragActive = true;
            isDragging = false;
            startX = e.clientX;
            startY = e.clientY;
            const rect = tidioButton.getBoundingClientRect();
            initialX = rect.left;
            initialY = rect.top;
            tidioButton.style.transition = 'none';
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
                tidioButton.style.left = (initialX + dx) + 'px';
                tidioButton.style.top = (initialY + dy) + 'px';
                tidioButton.style.bottom = 'auto';
                tidioButton.style.right = 'auto';
            }
        });

        document.addEventListener('mouseup', function(e) {
            if (!dragActive) return;
            dragActive = false;
            tidioButton.style.transition = '';
        });

        // Touch events
        tidioButton.addEventListener('touchstart', function(e) {
            dragActive = true;
            isDragging = false;
            const touch = e.touches[0];
            startX = touch.clientX;
            startY = touch.clientY;
            const rect = tidioButton.getBoundingClientRect();
            initialX = rect.left;
            initialY = rect.top;
            tidioButton.style.transition = 'none';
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
                tidioButton.style.left = (initialX + dx) + 'px';
                tidioButton.style.top = (initialY + dy) + 'px';
                tidioButton.style.bottom = 'auto';
                tidioButton.style.right = 'auto';
            }
        });

        document.addEventListener('touchend', function(e) {
            if (!dragActive) return;
            dragActive = false;
            tidioButton.style.transition = '';
        });

        // Click event opens Tidio
        tidioButton.addEventListener('click', function(e) {
            if (isDragging) {
                e.preventDefault();
                e.stopPropagation();
                return;
            }
            if (window.tidioChatApi) {
                window.tidioChatApi.open();
            }
        });
    })();

    // Hide Tidio default launcher
    function onTidioChatApiReady() {
        window.tidioChatApi.hide();
        window.tidioChatApi.on("close", function() {
            const tidioButton = document.querySelector('.tidio-custom-float');
            if (tidioButton) tidioButton.style.display = 'flex';
        });
    }

    if (window.tidioChatApi) {
        onTidioChatApiReady();
    } else {
        document.addEventListener("tidioChat-ready", onTidioChatApiReady);
    }
});
