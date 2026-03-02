// Set Current Year in Footer
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
        hamburger.style.color = 'var(--text-dark)';
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
        if (window.scrollY <= 50) {
            hamburger.style.color = 'white';
        }
    }
});

// Language Toggle functionality
const langToggleBtn = document.getElementById('langToggle');
let currentLang = 'en';

const updateLanguage = (lang) => {
    currentLang = lang;
    
    // Update HTML dir attribute for RTL support
    if (lang === 'ur') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ur');
        langToggleBtn.textContent = 'English';
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', 'en');
        langToggleBtn.textContent = 'اردو';
    }

    // Update Text Content
    const elementsToTranslate = document.querySelectorAll('[data-en][data-ur]');
    elementsToTranslate.forEach(el => {
        el.textContent = el.getAttribute(`data-${lang}`);
    });
};

langToggleBtn.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'ur' : 'en';
    updateLanguage(newLang);
});

// Scroll Animations using Intersection Observer
const animationElements = document.querySelectorAll('.fade-up, .fade-in, .fade-in-left, .fade-in-right');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once it's visible
        }
    });
}, observerOptions);

animationElements.forEach(el => {
    observer.observe(el);
});

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        navLinks.classList.remove('active'); // Close mobile menu if open
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70, // offset for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});
