// ========== MOBILE MENU TOGGLE ==========
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu when hamburger is clicked
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    const isClickInsideNav = navMenu.contains(e.target);
    const isClickOnHamburger = hamburger.contains(e.target);

    if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ========== SCROLL ANIMATION ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements that should animate on scroll
document.querySelectorAll('.timeline-item, .skill-category, .project-card, .education-card').forEach(el => {
    observer.observe(el);
});

// ========== CONTACT FORM HANDLING ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        // Simple validation
        if (name && email && message) {
            // Create mailto link
            const mailtoLink = `mailto:mouhssine.oubardan@hotmail.com?subject=New Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + email)}`;
            window.location.href = mailtoLink;

            // Reset form
            contactForm.reset();

            // Show success message
            showNotification('Message sent! Thank you for reaching out.');
        } else {
            showNotification('Please fill in all fields.', 'error');
        }
    });
}

// ========== NOTIFICATION ==========
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(0, 212, 255, 0.15)' : 'rgba(255, 0, 110, 0.15)'};
        color: ${type === 'success' ? '#00d4ff' : '#ff006e'};
        padding: 16px 24px;
        border-radius: 8px;
        border: 1px solid ${type === 'success' ? 'rgba(0, 212, 255, 0.4)' : 'rgba(255, 0, 110, 0.4)'};
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 8px 32px ${type === 'success' ? 'rgba(0, 212, 255, 0.2)' : 'rgba(255, 0, 110, 0.2)'};
        backdrop-filter: blur(10px);
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========== SMOOTH SCROLL FOR NAV LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== ACTIVE NAV LINK ==========
window.addEventListener('scroll', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.style.color = 'var(--neon-cyan)';
        } else {
            link.style.color = '';
        }
    });
});

// ========== PARALLAX EFFECT ==========
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');

    if (parallax) {
        parallax.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    }
});

// ========== NAVBAR BACKGROUND ON SCROLL ==========
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');

    if (window.pageYOffset > 50) {
        navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.15)';
        navbar.style.boxShadow = '0 8px 40px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.1)';
        navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
    }
});

// ========== CARD HOVER EFFECT ==========
document.querySelectorAll('.skill-tag, .project-card, .education-card, .stat-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;

        // Optional: Add subtle light effect
        card.style.backgroundPosition = `${xPercent}% ${yPercent}%`;
    });
});

// ========== PAGE LOAD ANIMATION ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ========== COPY TO CLIPBOARD ==========
document.querySelectorAll('.contact-link[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', (e) => {
        // Allow default mailto behavior
    });
});

// ========== KEYBOARD NAVIGATION ==========
document.querySelectorAll('.nav-link, .btn, .contact-link, input, textarea').forEach(element => {
    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            element.style.outline = '2px solid #00d4ff';
            element.style.outlineOffset = '2px';
        }
    });

    element.addEventListener('blur', () => {
        element.style.outline = 'none';
    });
});

// ========== INITIALIZE ==========
console.log('%c👋 Welcome to Mouhssine Oubardan Portfolio!', 'color: #00d4ff; font-size: 16px; font-weight: bold; text-shadow: 0 0 10px #00d4ff;');
console.log('%cFull Stack Developer | React | Node.js | TypeScript', 'color: #ff006e; font-size: 14px;');
