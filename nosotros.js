// Parallax effect for hero section
function handleParallax() {
    const hero = document.querySelector('.about-hero');
    if (hero) {
        const scrollPosition = window.scrollY;
        hero.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
    }
}

// Fade-in animation on scroll
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.vision-card, .mission-card, .objective-card, .team-image-container, .timeline-item');
    elements.forEach((element, index) => {
        if (isElementInViewport(element)) {
            element.classList.add('animate');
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

// Timeline auto-scroll effect
let currentTimelineIndex = 0;
let autoScrollTimeline = true;

function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (!autoScrollTimeline || timelineItems.length === 0) return;

    // Remove animation from previous item
    timelineItems.forEach(item => item.classList.remove('highlight'));

    // Add animation to current item
    timelineItems[currentTimelineIndex].classList.add('highlight');
    timelineItems[currentTimelineIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Move to next item
    currentTimelineIndex = (currentTimelineIndex + 1) % timelineItems.length;

    // Repeat every 5 seconds
    setTimeout(animateTimeline, 5000);
}

// Toggle auto-scroll on click
function toggleTimelineAutoScroll() {
    autoScrollTimeline = !autoScrollTimeline;
    const historySection = document.querySelector('.history-section');
    historySection.classList.toggle('paused', !autoScrollTimeline);

    if (autoScrollTimeline) {
        animateTimeline();
    }
}

// Scroll to top button
function setupScrollToTop() {
    const scrollToTopBtn = document.createElement('div');
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(scrollToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Parallax effect
    window.addEventListener('scroll', handleParallax);

    // Scroll animations
    window.addEventListener('scroll', handleScrollAnimations);
    handleScrollAnimations(); // Initial check

    // Timeline animation
    animateTimeline();
    document.querySelector('.history-section') ? addEventListener('click', toggleTimelineAutoScroll);

    // Scroll to top button
    setupScrollToTop();

    // Initial hero animation
    const hero = document.querySelector('.about-hero');
    if (hero) {
        hero.classList.add('animate');
    }
});