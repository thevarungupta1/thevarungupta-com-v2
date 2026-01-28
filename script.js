// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and timeline items
    const animatedElements = document.querySelectorAll('.card, .timeline-item, .section-header');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Animate skill progress bars when they come into view
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                
                setTimeout(() => {
                    progressBar.style.transition = 'width 1s ease-in-out';
                    progressBar.style.width = width;
                }, 200);
            }
        });
    }, observerOptions);

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

    // Add click handlers for buttons
    const buttons = document.querySelectorAll('.btn, .quick-action-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);

            // Handle different button actions
            const buttonText = this.textContent.trim();
            
            switch(buttonText) {
                case 'Download Resume':
                    // Download actual CV PDF from root
                    window.open('Varun_Gupta_CV.pdf', '_blank');
                    break;
                case 'Get In Touch':
                case 'Send Message':
                    window.location.href = 'mailto:thevarungupta5@gmail.com?subject=Professional Inquiry from Website';
                    break;
                case 'Book a Call':
                    window.location.href = 'mailto:thevarungupta5@gmail.com?subject=Book a 30-minute call';
                    break;
                case 'Start Discussion':
                    window.location.href = 'mailto:thevarungupta5@gmail.com?subject=Project Discussion';
                    break;
                case 'View Portfolio':
                    window.open('https://github.com/thevarungupta1', '_blank');
                    break;
                default:
                    console.log('Button clicked:', buttonText);
            }
        });
    });

    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.card, .contact-method, .quick-action');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Parallax effect for floating elements
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        const floatingElements = document.querySelectorAll('.float-element');
        
        floatingElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.2);
            element.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });

    // Dark mode toggle (if you want to add this feature)
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    function toggleDarkMode() {
        if (prefersDarkScheme.matches) {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
    }

    // Initial dark mode check
    toggleDarkMode();
    
    // Listen for changes in system preference
    prefersDarkScheme.addEventListener('change', toggleDarkMode);

    // Form validation (if contact forms are added)
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Typing animation for hero text (optional enhancement)
    function typeWriter(element, text, speed = 100, onComplete) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (typeof onComplete === 'function') {
                onComplete();
            }
        }
        
        type();
    }

    // Add loading animation for the page
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Trigger initial animations
        setTimeout(() => {
            const heroElements = document.querySelectorAll('.fade-in, .slide-up');
            heroElements.forEach((el, index) => {
                setTimeout(() => {
                    el.style.animationDelay = `${index * 0.1}s`;
                    el.classList.add('animate');
                }, index * 100);
            });

            // Typing effect cycling multiple subtitle phrases
            const subtitleEl = document.querySelector('.hero-header .subtitle');
            if (subtitleEl) {
                const phrases = [
                    'Designing AI / ML Solutions',
                    'Designing & leading cloud-native platforms',
                    'Microservice for Enterprise'
                ];
                let currentIndex = 0;

                function cycleSubtitles() {
                    const phrase = phrases[currentIndex];
                    typeWriter(subtitleEl, phrase, 70, () => {
                        setTimeout(() => {
                            currentIndex = (currentIndex + 1) % phrases.length;
                            cycleSubtitles();
                        }, 1500);
                    });
                }

                cycleSubtitles();
            }
        }, 500);
    });

    // Add scroll indicator functionality
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const nextSection = document.querySelector('.timeline-section');
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Contact method click handlers
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach(method => {
        method.addEventListener('click', function() {
            const methodType = this.querySelector('h3').textContent;
            const methodValue = this.querySelector('p').textContent;
            
            switch(methodType) {
                case 'Email':
                    window.location.href = `mailto:${methodValue}`;
                    break;
                case 'Phone':
                    window.location.href = `tel:${methodValue}`;
                    break;
                case 'LinkedIn':
                    window.open(`https://${methodValue}`, '_blank');
                    break;
                case 'GitHub':
                    window.open(`https://${methodValue}`, '_blank');
                    break;
            }
        });
    });

    console.log('Varun Gupta Portfolio - Initialized Successfully!');
});