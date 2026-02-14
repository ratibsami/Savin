/* ===========================
   MOBILE NAVIGATION MENU
   =========================== */

// Get DOM elements
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');

// Function to show menu (Mobile)
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Function to hide menu (Mobile)
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Close menu when clicking on nav links (Mobile)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

/* ===========================
   SCROLL HEADER SHADOW
   =========================== */

// Add shadow to header on scroll
function scrollHeader() {
    const header = document.getElementById('header');
    
    // When scroll is greater than 50 viewport height, add shadow class
    if (window.scrollY >= 50) {
        header.style.boxShadow = '0 4px 12px rgba(10, 35, 81, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(10, 35, 81, 0.08)';
    }
}

window.addEventListener('scroll', scrollHeader);

/* ===========================
   SMOOTH SCROLLING
   =========================== */

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        
        // Skip if it's just '#' (empty hash)
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* ===========================
   ACTIVE LINK ON SCROLL
   =========================== */

// Function to highlight active section in navigation
function activeLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href*="${sectionId}"]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        }
    });
}

window.addEventListener('scroll', activeLink);

/* ===========================
   SCROLL ANIMATIONS (AOS-style)
   =========================== */

// Simple scroll-triggered animations
function animateOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('aos-animate');
        }
    });
}

// Run on load
window.addEventListener('load', animateOnScroll);

// Run on scroll
window.addEventListener('scroll', animateOnScroll);

/* ===========================
   FORM SUBMISSION HANDLER
   =========================== */

// Handle contact form submission
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        
        // In a real application, you would send this data to a server
        // For demo purposes, we'll just show an alert
        alert('Thank you for your inquiry! Our team will contact you within 24 hours.');
        
        // Reset form
        contactForm.reset();
        
        // Scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ===========================
   LOADING PERFORMANCE
   =========================== */

// Optimize images - add loading lazy to all images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.setAttribute('loading', 'lazy');
    });
});

/* ===========================
   MOBILE MENU OUTSIDE CLICK
   =========================== */

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const isClickInsideMenu = navMenu.contains(e.target);
    const isClickOnToggle = navToggle.contains(e.target);
    
    if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('show-menu')) {
        navMenu.classList.remove('show-menu');
    }
});

/* ===========================
   VIEWPORT HEIGHT FIX (Mobile)
   =========================== */

// Fix for mobile browsers where 100vh doesn't account for address bar
function setViewportHeight() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

// Set on load
setViewportHeight();

// Update on resize
window.addEventListener('resize', setViewportHeight);

/* ===========================
   CONSOLE WELCOME MESSAGE
   =========================== */

console.log('%c GlobalTrade - B2B Export Solutions ', 
    'background: #0A2351; color: #C9A961; font-size: 16px; padding: 10px; font-weight: bold;');
console.log('%c Your Direct Bridge to China\'s Manufacturing Power ', 
    'background: #C9A961; color: #0A2351; font-size: 14px; padding: 8px;');
console.log('Website crafted with precision and care.');