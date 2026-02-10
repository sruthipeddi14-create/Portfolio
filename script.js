// Initialize Animations on Scroll
AOS.init({ duration: 1200 });

// Particle JS Configuration (The moving dots)
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 80 },
    "color": { "value": "#00ffcc" },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.5 },
    "size": { "value": 3 },
    "line_linked": {
      "enable": true,
      "distance": 150,
      "color": "#00ffcc",
      "opacity": 0.2,
      "width": 1
    },
    "move": { "enable": true, "speed": 2 }
  }
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
// Add this to your existing script.js

const words = ["Senior SDET", "Automation Architect", "QA Leader", "Full Stack Tester"];
let i = 0;
let counter = 0;
let currentWord = "";
let isDeleting = false;

function type() {
    const target = document.getElementById("typed");
    if (!target) return;

    const fullWord = words[i % words.length];
    
    if (isDeleting) {
        currentWord = fullWord.substring(0, currentWord.length - 1);
    } else {
        currentWord = fullWord.substring(0, currentWord.length + 1);
    }

    target.textContent = currentWord;

    let typeSpeed = 150;
    if (isDeleting) typeSpeed /= 2;

    if (!isDeleting && currentWord === fullWord) {
        typeSpeed = 2000; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && currentWord === "") {
        isDeleting = false;
        i++;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// Initialize on load
document.addEventListener("DOMContentLoaded", () => {
    type();
});
// Add to your script.js

// Change Nav Style on Scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Active Link Highlighter
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// Mobile Menu Toggle Logic
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active'); // You can add CSS for .nav-links.active
    mobileMenu.classList.toggle('is-active');
});

// Animate Domain Pills sequentially
const observerOptions = { threshold: 0.5 };
const pillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const pills = entry.target.querySelectorAll('.domain-pills span');
            pills.forEach((pill, index) => {
                setTimeout(() => {
                    pill.style.opacity = "1";
                    pill.style.transform = "translateY(0)";
                }, index * 100);
            });
        }
    });
}, observerOptions);

document.addEventListener("DOMContentLoaded", () => {
    const domainSection = document.querySelector('.domain-expertise');
    if (domainSection) pillObserver.observe(domainSection);
});

// Add to your script.js

const contactForm = document.getElementById('portfolio-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Visual feedback for sending
    const btn = this.querySelector('.send-btn');
    const originalContent = btn.innerHTML;
    
    btn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
    btn.style.opacity = '0.7';
    btn.disabled = true;

    // Simulate an API call
    setTimeout(() => {
        btn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
        btn.style.background = '#00ffcc';
        
        // Reset form after a delay
        setTimeout(() => {
            btn.innerHTML = originalContent;
            btn.style.background = '';
            btn.style.opacity = '1';
            btn.disabled = false;
            contactForm.reset();
        }, 3000);
    }, 1500);
});