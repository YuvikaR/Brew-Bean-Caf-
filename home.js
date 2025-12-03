// JavaScript for Brew & Bean Café

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    const navbar = document.getElementById('navbar');
    const heroImage = document.getElementById('hero-image');
    
    // Mobile Menu Toggle
    mobileMenuButton.addEventListener('click', function() {
        const isOpen = mobileMenu.classList.toggle('open');
        
        // Toggle icons
        if (isOpen) {
            menuIcon.classList.add('hidden');
            closeIcon.classList.remove('hidden');
        } else {
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        }
    });
    
    // Close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('a, button');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('open');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        });
    });
    
    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Parallax effect for hero image
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        if (heroImage) {
            heroImage.style.transform = `translateY(${rate}px) scale(1.05)`;
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                mobileMenu.classList.remove('open');
                menuIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
                
                // Smooth scroll
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Image fallback
    if (heroImage) {
        heroImage.onerror = function() {
            this.src = 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800&q=80';
        };
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!mobileMenuButton.contains(event.target) && !mobileMenu.contains(event.target)) {
            mobileMenu.classList.remove('open');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        }
    });
    
    // Add animation classes on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.hero-badge, .hero-subtext, .hero-buttons, .hero-stats').forEach(el => {
        observer.observe(el);
    });
    
    // Initialize with scrolled check
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }

        // Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form elements
            const fullName = document.getElementById('fullName');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const message = document.getElementById('message');
            
            // Validate form
            let isValid = true;
            
            // Check full name
            if (!fullName.value.trim() || fullName.value.trim().length < 2) {
                fullName.classList.add('invalid');
                isValid = false;
            } else {
                fullName.classList.remove('invalid');
            }
            
            // Check email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value)) {
                email.classList.add('invalid');
                isValid = false;
            } else {
                email.classList.remove('invalid');
            }
            
            // Check phone (optional, but validate if filled)
            if (phone.value.trim() && !/^[\d\s\-\+\(\)]{10,}$/.test(phone.value.replace(/[\s\-\+\(\)]/g, ''))) {
                phone.classList.add('invalid');
                isValid = false;
            } else {
                phone.classList.remove('invalid');
            }
            
            // Check message
            if (!message.value.trim() || message.value.trim().length < 10) {
                message.classList.add('invalid');
                isValid = false;
            } else {
                message.classList.remove('invalid');
            }
            
            // If valid, submit form (in real app, this would be an AJAX call)
            if (isValid) {
                // Show success message
                alert('Thank you for your message! We\'ll get back to you soon.');
                contactForm.reset();
                
                // In a real application, you would send the data to a server here
                // Example: fetch('/api/contact', { method: 'POST', body: new FormData(contactForm) })
            }
        });
        
        // Add real-time validation
        const inputs = contactForm.querySelectorAll('.form-input');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                this.classList.remove('invalid');
                const errorElement = this.nextElementSibling;
                if (errorElement && errorElement.classList.contains('form-error')) {
                    errorElement.style.display = 'none';
                }
            });
            
            input.addEventListener('blur', function() {
                this.classList.remove('invalid');
                this.reportValidity();
            });
        });
    }

        // Footer smooth scroll
    const footerLinks = document.querySelectorAll('.footer-link[href^="#"]');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});