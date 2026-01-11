// Mobile Navigation Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileToggle.querySelector('i').classList.toggle('fa-bars');
    mobileToggle.querySelector('i').classList.toggle('fa-times');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.querySelector('i').classList.remove('fa-times');
        mobileToggle.querySelector('i').classList.add('fa-bars');
    });
});

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    }
});

// Service Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Show corresponding content
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Appointment Form Submission
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        
        // Show success message
        const originalButton = bookingForm.querySelector('button');
        const originalText = originalButton.innerHTML;
        
        // Change button to show loading/success
        originalButton.innerHTML = '<i class="fas fa-check"></i> Appointment Booked!';
        originalButton.style.background = '#10B981';
        
        // Show alert with appointment details
        setTimeout(() => {
            alert(`✅ Appointment Request Received!\n\nName: ${name}\nPhone: ${phone}\nService: ${service || 'General Consultation'}\n\nWe will call you within 1 hour to confirm your appointment.`);
            
            // Reset form
            bookingForm.reset();
            
            // Reset button
            originalButton.innerHTML = originalText;
            originalButton.style.background = '';
        }, 500);
    });
}

// Set minimum date for appointment
const today = new Date().toISOString().split('T')[0];
const dateInput = document.getElementById('date');
if (dateInput) {
    dateInput.setAttribute('min', today);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#') return;
        
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            // Close mobile menu if open
            navMenu.classList.remove('active');
            mobileToggle.querySelector('i').classList.remove('fa-times');
            mobileToggle.querySelector('i').classList.add('fa-bars');
            
            // Scroll to target
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Set current year in footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe service cards, doctor cards, and feature cards
document.querySelectorAll('.service-card, .doctor-card, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
    
    // Add animation when observed
    observer.observe(el);
    el.classList.add('animate-on-scroll');
});

// Update CSS for animated elements
const style = document.createElement('style');
style.textContent = `
    .service-card.animated,
    .doctor-card.animated,
    .feature.animated {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// Map loading indicator
const mapIframe = document.querySelector('.map-wrapper iframe');
if (mapIframe) {
    mapIframe.addEventListener('load', () => {
        document.querySelector('.map-overlay').style.opacity = '1';
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Set default appointment date to tomorrow
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.value = tomorrow.toISOString().split('T')[0];
    }
    
    // Add loading animation delay for better UX
    setTimeout(() => {
        document.querySelectorAll('.service-card, .doctor-card').forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.1}s`;
        });
    }, 300);
});