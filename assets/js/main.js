/**
 * Elite Prestige Barber Shop - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Add subtle fade-in animation for services when scrolling into view
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                // Unobserve after animating
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply to service items
    const serviceItems = document.querySelectorAll('.service-item');
    serviceItems.forEach((item, index) => {
        // Initial state for animation
        item.style.opacity = 0;
        item.style.transform = 'translateY(20px)';
        item.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        
        observer.observe(item);
    });

    // Subtly rearrange masonry items to simulate real masonry 
    // Usually CSS column-count handles it fine, but sometimes images load late and ruin proportions.
    // This is just to ensure it looks sharp.
    const masonryContainer = document.getElementById('masonry-grid');
    if (masonryContainer) {
        // Simple listener for images loaded if we want to add any advanced JS Masonry library in the future.
        // For now, CSS column-count does the heavy lifting nicely without extra dependencies.
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
