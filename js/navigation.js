// =========================================
// NAVIGATION - Smooth Scroll, Mobile Menu, Navbar
// =========================================

class NavigationManager {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navbarLinks = document.getElementById('navbar-links');
        this.mobileMenuBtn = document.getElementById('mobile-menu-btn');
        this.mobileMenu = document.getElementById('mobile-menu');
        this.mobileMenuClose = document.getElementById('mobile-menu-close');
        this.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        this.backToTop = document.getElementById('back-to-top');
        
        this.scrollPosition = 0;
        this.lastScrollPosition = 0;
        
        this.init();
    }
    
    init() {
        this.setupNavbarScroll();
        this.setupMobileMenu();
        this.setupSmoothScroll();
        this.setupBackToTop();
        this.setupActiveLinkHighlighting();
    }
    
    setupNavbarScroll() {
        window.addEventListener('scroll', () => {
            this.scrollPosition = window.scrollY;
            
            // Add scrolled class to navbar
            if (this.scrollPosition > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
            
            // Show/hide back to top button
            if (this.scrollPosition > 300) {
                this.backToTop.classList.add('visible');
            } else {
                this.backToTop.classList.remove('visible');
            }
        });
    }
    
    setupMobileMenu() {
        if (this.mobileMenuBtn) {
            this.mobileMenuBtn.addEventListener('click', () => {
                const isOpen = this.mobileMenu.classList.contains('open');
                
                if (isOpen) {
                    this.closeMobileMenu();
                } else {
                    this.openMobileMenu();
                }
            });
        }
        
        if (this.mobileMenuClose) {
            this.mobileMenuClose.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        }
        
        // Close mobile menu when clicking a link
        this.mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.mobileMenu.classList.contains('open')) {
                this.closeMobileMenu();
            }
        });
    }
    
    openMobileMenu() {
        this.mobileMenu.classList.add('open');
        this.mobileMenuBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }
    
    closeMobileMenu() {
        this.mobileMenu.classList.remove('open');
        this.mobileMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
    
    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    const navbarHeight = this.navbar.offsetHeight;
                    const targetPosition = target.offsetTop - navbarHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update URL without scrolling
                    history.pushState(null, '', href);
                    
                    // Close mobile menu if open
                    this.closeMobileMenu();
                }
            });
        });
    }
    
    setupBackToTop() {
        if (this.backToTop) {
            this.backToTop.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }
    
    setupActiveLinkHighlighting() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-link, .mobile-nav-link');
        
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        const linkHref = link.getAttribute('href');
                        if (linkHref === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);
        
        sections.forEach(section => observer.observe(section));
    }
}

// Initialize navigation manager
const navigationManager = new NavigationManager();