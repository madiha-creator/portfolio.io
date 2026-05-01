document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', currentTheme);
    updateToggleIcon(currentTheme);

    // Theme toggle functionality
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateToggleIcon(newTheme);
    });

    function updateToggleIcon(theme) {
        themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            const offsetTop = targetSection.offsetTop - 80;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);

    // Observe animated elements
    const animatedElements = document.querySelectorAll('.timeline-item, .work-card, .skill-badge, .contact-item');
    animatedElements.forEach((element, index) => {
        element.style.setProperty('--item-index', index);
        element.style.animationPlayState = 'paused';
        observer.observe(element);
    });

    // 3D Tilt effect on mouse move
    const tiltElements = document.querySelectorAll('.work-card, .skill-badge, .contact-item');
    
    tiltElements.forEach(element => {
        element.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * 8;
            const rotateY = ((centerX - x) / centerX) * 8;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });

    // Parallax effect on geometric circles
    const geometricCircles = document.querySelectorAll('.geometric-circle');
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;
        
        geometricCircles.forEach((circle, index) => {
            const moveX = (mouseX - 0.5) * (index + 1) * 40;
            const moveY = (mouseY - 0.5) * (index + 1) * 40;
            const rotate = Math.atan2(moveY, moveX) * (180 / Math.PI);
            
            circle.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${rotate}deg)`;
        });
    });

    // Add floating animation to logo
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.style.animation = 'float 3s ease-in-out infinite';
    }

    // Enhanced scroll parallax for sections
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        
        // Parallax background shift
        const sections = document.querySelectorAll('section');
        sections.forEach((section, index) => {
            if (index % 2 === 0) {
                const offset = scrollY * 0.5;
                section.style.backgroundPosition = `0 ${offset}px`;
            }
        });
    });

    // Add interaction to timeline dots
    const timelineDots = document.querySelectorAll('.timeline-dot');
    timelineDots.forEach(dot => {
        dot.addEventListener('click', function() {
            this.style.animation = 'pulse3D 0.8s ease-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 800);
        });
    });

    // Add interaction to skill badges with rotation
    const skillBadges = document.querySelectorAll('.skill-badge');
    skillBadges.forEach(badge => {
        badge.addEventListener('click', function() {
            this.style.animation = 'rotateCard 0.6s ease-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
        });
    });

    // Add interaction to work cards with flip effect
    const workCards = document.querySelectorAll('.work-card');
    workCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.animation = 'bounceScale 0.6s ease-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
        });
    });

    // Scroll trigger for animations with stagger effect
    const allAnimatedElements = document.querySelectorAll('[class*="card"], [class*="badge"], [class*="item"]');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    allAnimatedElements.forEach(element => {
        scrollObserver.observe(element);
    });

    // Add perspective to body for 3D effects
    document.body.style.perspective = '1200px';
});