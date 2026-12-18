// =========================================
// ANIMATIONS - Reveal, Counters, Intersection Observer
// =========================================

class AnimationManager {
    constructor() {
        this.revealElements = [];
        this.counterElements = [];
        this.init();
    }
    
    init() {
        this.setupRevealAnimations();
        this.setupCounterAnimations();
    }
    
    setupRevealAnimations() {
        const elements = document.querySelectorAll('.fade-in, .experience-content, .expertise-category, .project-card, .achievement-card, .education-card, .metric-card, .contact-item');
        
        elements.forEach(el => {
            el.classList.add('fade-in');
            this.revealElements.push(el);
        });
        
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        this.revealElements.forEach(el => observer.observe(el));
    }
    
    setupCounterAnimations() {
        const counters = document.querySelectorAll('.metric-value, .hero-metric-value');
        
        counters.forEach(counter => {
            const targetValue = counter.getAttribute('data-ar') || counter.textContent;
            const numericValue = parseInt(targetValue.replace(/\D/g, ''));
            
            if (numericValue) {
                counter.setAttribute('data-target', numericValue);
                counter.setAttribute('data-original', counter.textContent);
                this.counterElements.push(counter);
            }
        });
        
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        this.counterElements.forEach(counter => observer.observe(counter));
    }
    
    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            
            if (current >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + '+';
            }
        }, 16);
    }
    
    // Re-trigger animations when language changes
    refresh() {
        // Re-observe elements that may have been re-rendered
        document.querySelectorAll('.fade-in').forEach(el => {
            el.classList.remove('visible');
        });
    }
}

// Initialize animation manager
const animationManager = new AnimationManager();

// Listen for language change to refresh animations if needed
window.addEventListener('langChanged', () => {
    animationManager.refresh();
});