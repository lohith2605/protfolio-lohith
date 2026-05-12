// Enhanced Portfolio JavaScript with Premium Features

// Smooth scrolling for navigation links with enhanced offset calculation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const navbar = document.querySelector('.navbar');
            const navbarHeight = navbar ? navbar.offsetHeight : 80;
            const offsetTop = targetSection.offsetTop - navbarHeight - 20;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Update active link with smooth transition
            updateActiveLink(this);
        }
    });
});

// Enhanced mobile menu toggle with improved animations
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');

        // Prevent body scroll when menu is open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Enhanced navbar background and scroll effects
let lastScrollY = window.scrollY;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // Add scrolled class for enhanced styling
    if (currentScrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Hide/show navbar on scroll (optional - can be enabled)
    // if (currentScrollY > lastScrollY && currentScrollY > 100) {
    //     navbar.style.transform = 'translateY(-100%)';
    // } else {
    //     navbar.style.transform = 'translateY(0)';
    // }

    lastScrollY = currentScrollY;
});

// Enhanced active navigation link detection
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink(activeLink) {
    navLinks.forEach(link => link.classList.remove('active'));
    if (activeLink) activeLink.classList.add('active');
}

window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Enhanced scroll-triggered animations with Intersection Observer
const animateOnScroll = () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');

                // Special handling for skill bars
                if (entry.target.classList.contains('skill-progress')) {
                    const width = entry.target.dataset.width || '75%';
                    entry.target.style.width = width;
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.animate-on-scroll, .animate-scale, .animate-left, .animate-right').forEach(el => {
        observer.observe(el);
    });

    // Observe skill bars specifically
    document.querySelectorAll('.skill-progress').forEach(bar => {
        observer.observe(bar);
    });
};

// Enhanced skill bars animation with data attributes
const initializeSkillBars = () => {
    document.querySelectorAll('.skill-progress').forEach(bar => {
        const progress = bar.parentElement.previousElementSibling.querySelector('span').textContent;
        const percentage = progress.match(/\d+/)[0];
        bar.dataset.width = `${percentage}%`;
    });
};

// Enhanced form handling with better validation and feedback
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    const formGroups = contactForm.querySelectorAll('.form-group');

    // Real-time validation feedback
    formGroups.forEach(group => {
        const input = group.querySelector('input, textarea');
        if (input) {
            input.addEventListener('blur', () => {
                validateField(input);
            });

            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    validateField(input);
                }
            });
        }
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;
        formGroups.forEach(group => {
            const input = group.querySelector('input, textarea');
            if (input && !validateField(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            // Enhanced form submission with loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual backend call)
            setTimeout(() => {
                showNotification('Thank you for your message! I will get back to you soon.', 'success');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;

                // Clear validation states
                formGroups.forEach(group => {
                    const input = group.querySelector('input, textarea');
                    if (input) {
                        input.classList.remove('error', 'success');
                    }
                });
            }, 2000);
        } else {
            showNotification('Please fill in all required fields correctly.', 'error');
        }
    });
}

// Field validation function
function validateField(input) {
    const value = input.value.trim();
    let isValid = true;

    // Remove previous validation classes
    input.classList.remove('error', 'success');

    // Required field validation
    if (input.hasAttribute('required') && !value) {
        isValid = false;
    }

    // Email validation
    if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(value);
    }

    // Minimum length validation
    if (input.hasAttribute('minlength')) {
        const minLength = parseInt(input.getAttribute('minlength'));
        isValid = value.length >= minLength;
    }

    // Add appropriate class
    input.classList.add(isValid ? 'success' : 'error');

    return isValid;
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Add to page
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => notification.classList.add('show'), 10);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Enhanced typing effect with cursor
const heroSubtitle = document.querySelector('.hero-subtitle');
let isTyping = false;

const enhancedTypeWriter = (element, text, speed = 100) => {
    if (isTyping) return;
    isTyping = true;

    let i = 0;
    element.textContent = '';
    element.style.borderRight = '2px solid #22c55e';

    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            // Blink cursor for a bit then remove
            setTimeout(() => {
                element.style.borderRight = 'none';
                isTyping = false;
            }, 1000);
        }
    };

    type();
};

// Trigger typing effect when hero section is visible
if (heroSubtitle) {
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isTyping) {
                setTimeout(() => {
                    const originalText = heroSubtitle.textContent;
                    heroSubtitle.textContent = '';
                    enhancedTypeWriter(heroSubtitle, originalText);
                }, 500);
            }
        });
    }, { threshold: 0.5 });

    heroObserver.observe(document.querySelector('.hero'));
}

// Enhanced parallax and scroll effects
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;

            // Enhanced parallax for profile image
            const profileImage = document.querySelector('.profile-image');
            if (profileImage) {
                const rate = scrolled * -0.3;
                profileImage.style.transform = `translateY(${rate}px)`;
            }

            // Dynamic background movement
            const hero = document.querySelector('.hero');
            if (hero) {
                const rate = scrolled * 0.5;
                hero.style.backgroundPosition = `center ${rate}px`;
            }

            ticking = false;
        });
        ticking = true;
    }
});

// Enhanced project card interactions
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });

    // Add tilt effect on mouse move
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `translateY(-15px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// Enhanced loading animation with staggered elements
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Stagger animations for better visual flow
    const animatedElements = document.querySelectorAll('.animate-on-scroll, .animate-scale, .animate-left, .animate-right');
    animatedElements.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.1}s`;
    });
});

// Enhanced CSS for animations and effects
const enhancedStyles = document.createElement('style');
enhancedStyles.textContent = `
    /* Loading animation */
    body {
        opacity: 0;
        transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    body.loaded {
        opacity: 1;
    }

    /* Mobile menu styles */
    .nav-menu.active {
        display: flex;
        flex-direction: column;
        position: fixed;
        top: 100%;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(15, 23, 42, 0.98);
        backdrop-filter: blur(20px);
        padding: 2rem;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        z-index: 999;
        animation: slideDown 0.3s ease;
    }

    @keyframes slideDown {
        from { transform: translateY(-100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }

    /* Form validation styles */
    .form-group input.error,
    .form-group textarea.error {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }

    .form-group input.success,
    .form-group textarea.success {
        border-color: #22c55e !important;
        box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1) !important;
    }

    /* Notification styles */
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        backdrop-filter: blur(10px);
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification.success {
        background: rgba(34, 197, 94, 0.9);
        border: 1px solid rgba(34, 197, 94, 0.3);
    }

    .notification.error {
        background: rgba(239, 68, 68, 0.9);
        border: 1px solid rgba(239, 68, 68, 0.3);
    }

    /* Enhanced project card tilt effect */
    .project-card {
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    /* Smooth transitions for all interactive elements */
    .btn, .nav-link, .social-link, .contact-item, .stat, .skill-category, .project-card {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    /* Enhanced focus states for accessibility */
    .btn:focus-visible,
    .nav-link:focus-visible,
    .social-link:focus-visible,
    .form-group input:focus-visible,
    .form-group textarea:focus-visible {
        outline: 2px solid #4f46e5;
        outline-offset: 2px;
    }

    @media (min-width: 769px) {
        .nav-menu.active {
            display: flex !important;
            position: static !important;
            flex-direction: row !important;
            background: none !important;
            padding: 0 !important;
            border-top: none !important;
            animation: none !important;
        }
    }

    /* Performance optimizations */
    .animate-on-scroll,
    .animate-scale,
    .animate-left,
    .animate-right {
        will-change: transform, opacity;
    }

    .animate-on-scroll.animate,
    .animate-scale.animate,
    .animate-left.animate,
    .animate-right.animate {
        will-change: auto;
    }
`;

document.head.appendChild(enhancedStyles);

// Initialize all enhancements when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Set initial active link
    const homeLink = document.querySelector('a[href="#home"]');
    if (homeLink) {
        homeLink.classList.add('active');
    }

    // Initialize skill bars
    initializeSkillBars();

    // Initialize scroll animations
    animateOnScroll();

    // Add animation classes to elements
    document.querySelectorAll('.stat, .skill-category, .project-card, .contact-item').forEach(el => {
        el.classList.add('animate-on-scroll');
    });

    // Add specific animation classes
    document.querySelectorAll('.hero-text').forEach(el => {
        el.classList.add('animate-left');
    });

    document.querySelectorAll('.hero-image').forEach(el => {
        el.classList.add('animate-right');
    });

    // Trigger initial animations
    setTimeout(() => {
        animateOnScroll();
    }, 500);
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll-intensive functions
window.addEventListener('scroll', throttle(() => {
    // Throttled scroll handlers can be added here if needed
}, 16)); // ~60fps