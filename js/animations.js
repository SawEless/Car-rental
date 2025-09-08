// ===== AUTOELITE MOTORS - LUXURY CAR ANIMATION ENGINE =====
class LuxuryCarAnimations {
    constructor() {
        this.currentPage = document.body.getAttribute('data-page') || 'home';
        this.isMobile = window.innerWidth < 768;
        this.init();
    }

    init() {
        this.createLuxuryBackground();
        this.initSuperCarLoading();
        this.initScrollAnimations();
        this.initPageTransitions();
        this.initNavbarEffects();
        this.initHoverEffects();
        this.initPageSpecificAnimations();
        this.initInteractiveElements();
        this.initParallaxEffects();
        this.initFooterAnimations();
    }

    // ===== LUXURY BACKGROUND =====
    createLuxuryBackground() {
        const bgContainer = document.createElement('div');
        bgContainer.className = 'luxury-bg';
        document.body.appendChild(bgContainer);

        // Carbon fiber texture
        const carbonFiber = document.createElement('div');
        carbonFiber.className = 'carbon-fiber';
        bgContainer.appendChild(carbonFiber);

        // Luxury particles
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'luxury-particle';
            bgContainer.appendChild(particle);
        }

        // Chrome accents
        for (let i = 0; i < 4; i++) {
            const chrome = document.createElement('div');
            chrome.className = 'chrome-accent';
            chrome.style.width = `${100 + Math.random() * 200}px`;
            chrome.style.height = `${2 + Math.random() * 3}px`;
            chrome.style.top = `${Math.random() * 100}%`;
            chrome.style.left = `${Math.random() * 100}%`;
            chrome.style.animationDelay = `${Math.random() * 8}s`;
            bgContainer.appendChild(chrome);
        }
    }

    // ===== SUPER CAR LOADING ANIMATION =====
    initSuperCarLoading() {
        const loadingOverlay = document.createElement('div');
        loadingOverlay.className = 'supercar-loading';
        loadingOverlay.innerHTML = `
            <div class="supercar-container">
                <div class="supercar">🏎️</div>
                <div class="loading-track"></div>
                <div class="loading-text">STARTING ENGINE</div>
            </div>
        `;
        document.body.appendChild(loadingOverlay);

        // Simulate engine start sequence
        const texts = ['STARTING ENGINE', 'CHECKING SYSTEMS', 'READY TO DRIVE'];
        let currentText = 0;
        
        const textElement = loadingOverlay.querySelector('.loading-text');
        const interval = setInterval(() => {
            currentText = (currentText + 1) % texts.length;
            textElement.textContent = texts[currentText];
        }, 666);

        // Remove loading after animation
        setTimeout(() => {
            clearInterval(interval);
            loadingOverlay.style.opacity = '0';
            loadingOverlay.style.transform = 'translateY(-50px)';
            loadingOverlay.style.transition = 'all 0.8s ease';
            
            setTimeout(() => {
                loadingOverlay.remove();
            }, 800);
        }, 3000);
    }

    // ===== SCROLL ANIMATIONS =====
    initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('active');
                        this.animateStaggeredElements(entry.target);
                    }, 100);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.reveal, .slide-in-left, .slide-in-right, .zoom-in, .rotate-in, .stagger-item').forEach(el => {
            observer.observe(el);
        });

        document.querySelectorAll('section').forEach(section => {
            section.classList.add('reveal');
            observer.observe(section);
        });
    }

    // ===== PREMIUM FOOTER ANIMATIONS =====
    initFooterAnimations() {
        const footer = document.querySelector('.luxury-footer');
        if (!footer) return;

        const bgEffect = document.createElement('div');
        bgEffect.className = 'footer-bg-effect';
        footer.appendChild(bgEffect);

        // Animate footer elements on scroll
        const footerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.querySelectorAll('.footer-column').forEach((col, index) => {
                        col.style.transitionDelay = `${index * 0.2}s`;
                        col.classList.add('reveal');
                    });
                }
            });
        }, { threshold: 0.3 });

        footerObserver.observe(footer);
    }

    // ===== OTHER ANIMATION METHODS (similar to previous but enhanced) =====
    animateStaggeredElements(parent) {
        const staggerItems = parent.querySelectorAll('.stagger-item');
        staggerItems.forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.1}s`;
        });
    }

    initPageTransitions() {
        document.body.classList.add('page-transition');
        // ... existing page transition logic
    }

    initNavbarEffects() {
        // ... enhanced navbar effects
    }

    initHoverEffects() {
        // ... premium hover effects
    }

    initPageSpecificAnimations() {
        // ... page-specific luxury animations
    }

    initInteractiveElements() {
        // ... premium interactive elements
    }

    initParallaxEffects() {
        // ... smooth parallax effects
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    const page = path.split('/').pop().replace('.html', '') || 'home';
    document.body.setAttribute('data-page', page);

    // Initialize luxury animations
    window.luxuryCarAnimations = new LuxuryCarAnimations();
});

// Add Google Fonts to your HTML head:
// <link href="https://fonts.googleapis.com/css2?family=Racing+Sans+One&display=swap" rel="stylesheet">