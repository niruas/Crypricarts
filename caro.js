let currentSlide = 1;
const slides = document.querySelectorAll('.carousel-images img');
const totalSlides = slides.length;
const slideWidth = 308; // Image width + gap
let autoSlideInterval;

function showSlide(index) {
    if (index >= totalSlides - 3) {
        currentSlide = 1;
        document.querySelector('.carousel-images').style.transition = 'none';
        document.querySelector('.carousel-images').style.transform = `translateX(-${currentSlide * slideWidth}px)`;
        setTimeout(() => {
            document.querySelector('.carousel-images').style.transition = 'transform 0.5s ease';
            currentSlide++;
            document.querySelector('.carousel-images').style.transform = `translateX(-${currentSlide * slideWidth}px)`;
        }, 100); // Increased timeout for smoother transitions
    } else if (index <= 0) {
        currentSlide = totalSlides - 4;
        document.querySelector('.carousel-images').style.transition = 'none';
        document.querySelector('.carousel-images').style.transform = `translateX(-${currentSlide * slideWidth}px)`;
        setTimeout(() => {
            document.querySelector('.carousel-images').style.transition = 'transform 0.5s ease';
            currentSlide--;
            document.querySelector('.carousel-images').style.transform = `translateX(-${currentSlide * slideWidth}px)`;
        }, 100);
    } else {
        currentSlide = index;
        const offset = -currentSlide * slideWidth;
        document.querySelector('.carousel-images').style.transform = `translateX(${offset}px)`;
    }
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

// Auto-slide with pause on hover
function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        changeSlide(1);
    }, 10000);
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Start auto-slide
startAutoSlide();

// Pause auto-slide on hover
document.querySelector('.carousel-images').addEventListener('mouseover', stopAutoSlide);
document.querySelector('.carousel-images').addEventListener('mouseout', startAutoSlide);
