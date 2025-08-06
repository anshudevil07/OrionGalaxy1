// script.js (FINAL CORRECTED VERSION)

document.addEventListener('DOMContentLoaded', () => {

    // --- Hamburger Menu ---
    const hamburger = document.getElementById('hamburger-menu');
    const nav = document.querySelector('.main-nav');
    hamburger.addEventListener('click', () => {
        nav.classList.toggle('mobile-active'); 
    });

    // --- Slideshow (from your homepage) ---
    const slideshow = document.querySelector('.slideshow-container');
    if (slideshow) {
        let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
        const slideCount = slides.length;
        if (slideCount > 0) {
            setInterval(() => {
                slides[currentSlide].classList.remove('slide-active');
                currentSlide = (currentSlide + 1) % slideCount;
                slides[currentSlide].classList.add('slide-active');
            }, 5000);
        }
    }

    // --- Scroll to Top Button (CORRECTED LOGIC) ---
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    if (scrollToTopBtn) { // Check if the button exists
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                // Use classList to let the CSS handle the animation
                scrollToTopBtn.classList.add('visible'); 
            } else {
                // Use classList to let the CSS handle the animation
                scrollToTopBtn.classList.remove('visible');
            }
        });

        scrollToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Dark Mode Toggle ---
    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) {
        const themeIcon = settingsBtn.querySelector('i');
        const body = document.body;

        const applyTheme = () => {
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme === 'dark') {
                body.classList.add('dark-mode');
                if(themeIcon) {
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                }
            } else {
                body.classList.remove('dark-mode');
                if(themeIcon) {
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                }
            }
        };

        settingsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            body.classList.toggle('dark-mode');
            
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                if(themeIcon) {
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                }
            } else {
                localStorage.setItem('theme', 'light');
                if(themeIcon) {
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                }
            }
        });

        applyTheme();
    }
});