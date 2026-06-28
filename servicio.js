// Parallax effect for page-header
function handleParallax() {
    const header = document.querySelector('.page-header');
    if (header) {
        const scrollPosition = window.scrollY;
        header.style.backgroundPositionY = `${scrollPosition * 0.4}px`;
    }
}

// Animate cards on scroll with highlight effect
function animateCards() {
    const cards = document.querySelectorAll('.activity-card, .info-card');
    cards.forEach((card, index) => {
        if (isElementInViewport(card)) {
            card.classList.add('animate');
            setTimeout(() => {
                card.classList.add('highlight');
            }, index * 200);
        }
    });
}

// Check if element is in viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8
    );
}

// Initialize animations
function initAnimations() {
    const cards = document.querySelectorAll('.activity-card, .info-card');
    cards.forEach(card => {
        card.classList.add('animate-on-scroll');
    });
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Parallax effect
    window.addEventListener('scroll', handleParallax);

    // Card animations
    initAnimations();
    window.addEventListener('scroll', animateCards);
    animateCards(); // Initial check

    // Initial header animation
    const header = document.querySelector('.page-header');
    if (header) {
        header.classList.add('animate');
    }
});