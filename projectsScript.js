// projectsScript.js

document.addEventListener('DOMContentLoaded', () => {

    // --- Image Slider Logic ---
    const slides = document.querySelectorAll('.project-slide');
    if (slides.length > 0) {
        const nextBtn = document.querySelector('.slide-nav.next');
        const prevBtn = document.querySelector('.slide-nav.prev');
        const dotsContainer = document.querySelector('.slide-dots');
        let currentSlide = 0;
        let slideInterval;
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => { showSlide(i); resetInterval(); });
            dotsContainer.appendChild(dot);
        });
        const dots = document.querySelectorAll('.dot');
        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.remove('active');
                dots[i].classList.remove('active');
            });
            currentSlide = (index + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }
        function nextSlide() { showSlide(currentSlide + 1); }
        function prevSlide() { showSlide(currentSlide - 1); }
        function startInterval() { slideInterval = setInterval(nextSlide, 5000); }
        function resetInterval() { clearInterval(slideInterval); startInterval(); }
        nextBtn.addEventListener('click', () => { nextSlide(); resetInterval(); });
        prevBtn.addEventListener('click', () => { prevSlide(); resetInterval(); });
        startInterval();
    }


    // --- Read More / Read Less Logic ---
    const readMoreBtn = document.getElementById('read-more-btn');
    const moreContent = document.getElementById('more-content-area');
    const buttonContainer = document.getElementById('button-container');

    if (readMoreBtn && moreContent && buttonContainer) {
        readMoreBtn.addEventListener('click', () => {
            moreContent.classList.toggle('expanded');
            buttonContainer.classList.toggle('expanded'); // Toggle class on button container
            readMoreBtn.classList.toggle('active');
                                                                                                                           
            if (moreContent.classList.contains('expanded')) {
                moreContent.style.maxHeight = moreContent.scrollHeight + 'px';
                readMoreBtn.innerHTML = 'Read Less <i class="fas fa-arrow-up"></i>';
            } else {
                moreContent.style.maxHeight = null;
                readMoreBtn.innerHTML = 'Read More <i class="fas fa-arrow-down"></i>';
            }
        });
    }

});