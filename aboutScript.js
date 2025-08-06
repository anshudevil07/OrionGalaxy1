// aboutScript.js

document.addEventListener('DOMContentLoaded', () => {

    // --- Interactive Accordion Logic ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            header.classList.toggle('active');
            const content = header.nextElementSibling;
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                content.style.paddingTop = null;
                content.style.paddingBottom = null;
            } else {
                content.style.paddingTop = '20px';
                content.style.paddingBottom = '20px';
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // --- Animated Number Counter Function ---
    const animateCounter = (el) => {
        const target = +el.getAttribute('data-target');
        let count = 0;
        const duration = 2000; // Animation duration in ms
        const increment = target / (duration / 16); // Calculate increment per frame

        // Check if the counter has already started for this specific element
        // This prevents the counter from restarting if you just slightly scroll in/out of threshold
        if (el.hasAttribute('data-counting')) {
            return;
        }
        el.setAttribute('data-counting', 'true'); // Mark as currently animating

        const updateCount = () => {
            if (!el.hasAttribute('data-counting')) { // Stop if element scrolled out of view during animation
                return;
            }

            count += increment;
            if (count < target) {
                el.innerText = Math.ceil(count);
                requestAnimationFrame(updateCount);
            } else {
                el.innerText = target; // Ensure it ends on the exact target
                el.removeAttribute('data-counting'); // Animation complete
            }
        };
        requestAnimationFrame(updateCount);
    };

    // --- Advanced Intersection Observer for all animations ---
    const animatedElements = document.querySelectorAll('[data-animation]');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the element is visible
    };

    const observer = new IntersectionObserver((entries) => { // Removed 'observer' parameter as it's not needed for unobserve
        entries.forEach(entry => {
            const el = entry.target;
            const delay = el.getAttribute('data-delay');

            if (entry.isIntersecting) {
                // Element is entering the viewport
                if (delay) { // Apply delay every time it becomes visible
                    el.style.transitionDelay = delay + 's';
                }
                el.classList.add('visible');

                // Handle number counters
                if (el.classList.contains('stats-section')) {
                    const counters = el.querySelectorAll('.stat-number');
                    counters.forEach(counterEl => {
                        // Only animate if the counter is currently 0 (or not fully animated yet)
                        if (parseInt(counterEl.innerText) === 0 || !counterEl.hasAttribute('data-counting')) {
                            animateCounter(counterEl);
                        }
                    });
                }
            } else {
                // Element is leaving the viewport
                el.classList.remove('visible');
                // Reset transition delay so it animates immediately on next scroll in
                el.style.transitionDelay = '0s';

                // Reset number counters when the stat section scrolls out of view
                if (el.classList.contains('stats-section')) {
                    const counters = el.querySelectorAll('.stat-number');
                    counters.forEach(counterEl => {
                        counterEl.innerText = '0'; // Reset text content
                        counterEl.removeAttribute('data-counting'); // Allow re-animation
                    });
                }
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });
});