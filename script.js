// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(139, 92, 246, 0.2)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.project-card, .principle, .recommendation-card, .academic-category, .course-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Project card hover effects
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Newsletter form submission
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        if (email) {
            // Show success message
            showNotification('Thank you for subscribing!', 'success');
            this.reset();
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#3b82f6'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    });
}

// Parallax effect for floating shapes
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        shape.style.transform = `translateY(${yPos}px)`;
    });
});

// Typing effect for hero title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Optional: Add typing effect to hero title
    // const titleName = document.querySelector('.title-name');
    // if (titleName) {
    //     typeWriter(titleName, 'Ethan Yip', 150);
    // }
});

// Smooth reveal animation for sections
function revealOnScroll() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const windowHeight = window.innerHeight;
        const scrollTop = window.pageYOffset;
        
        if (scrollTop + windowHeight > sectionTop + sectionHeight * 0.3) {
            section.classList.add('revealed');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Add CSS for revealed sections
const style = document.createElement('style');
style.textContent = `
    section {
        opacity: 0;
        transform: translateY(50px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    section.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    .hero-section {
        opacity: 1 !important;
        transform: none !important;
    }
    
    .notification-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
    
    body.loaded .hero-section .hero-content > * {
        animation-play-state: running;
    }
    
    .hero-section .hero-content > * {
        animation-play-state: paused;
    }
`;
document.head.appendChild(style);

// Initialize reveal on load
document.addEventListener('DOMContentLoaded', () => {
    revealOnScroll();
});

// Add hover effects for contact methods
document.querySelectorAll('.contact-method').forEach(method => {
    method.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    method.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Add click effects for buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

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

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    revealOnScroll();
}, 16)); // ~60fps

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Close notifications
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notification => notification.remove());
    }
});

// Add focus management for accessibility
document.querySelectorAll('a, button, input').forEach(element => {
    element.addEventListener('focus', function() {
        this.style.outline = '2px solid #8B5CF6';
        this.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', function() {
        this.style.outline = 'none';
    });
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Ethan Yip Personal Website loaded successfully!');
    
    // Add loading class to body
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    // Initialize gallery functionality
    initializeGallery();
});

// Photo Gallery Functionality
const galleryData = {
    crdo: [
        {
            src: "https://media.licdn.com/dms/image/v2/D4E22AQHlJyZ4TtlEig/feedshare-shrink_800/B4EZians9RGwAk-/0/1754940756574?e=1759363200&v=beta&t=RnYJXHH5xT7gSQKufAUlOdvy9yjulJ5H2PpoZIyD7zM",
            alt: "CRDO Fitness Platform - Main Interface"
        },
        {
            src: "https://media.licdn.com/dms/image/v2/D4E22AQEadFxpNY_kVA/feedshare-shrink_800/B4EZh.KJ0lGwAk-/0/1754463248239?e=1759363200&v=beta&t=Vs7n2rHeXXBrIhm1U3QJaQZTqWFDyhcFprsBiinKMgY",
            alt: "CRDO Fitness Platform - User Experience"
        },
        {
            src: "https://media.licdn.com/dms/image/v2/D4E22AQEMn1sjNLTz2w/feedshare-shrink_800/B4EZh7UXPOHIAg-/0/1754415593512?e=1759363200&v=beta&t=eobU8UUGGbcLXvFiVZq5x1-Ap3u4EKyoxG1_xnUIMO4",
            alt: "CRDO Fitness Platform - Features"
        }
    ]
};

let currentGallery = null;
let currentImageIndex = 0;

// Initialize gallery functionality
function initializeGallery() {
    // Gallery click handlers
    document.querySelectorAll('[data-gallery]').forEach(element => {
        element.addEventListener('click', function() {
            const galleryName = this.getAttribute('data-gallery');
            openGallery(galleryName);
        });
    });
    
    // Close button
    document.querySelector('.gallery-close').addEventListener('click', closeGallery);
    
    // Navigation buttons
    document.getElementById('galleryPrev').addEventListener('click', previousImage);
    document.getElementById('galleryNext').addEventListener('click', nextImage);
    
    // Close on outside click
    document.getElementById('galleryModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeGallery();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (document.getElementById('galleryModal').style.display === 'block') {
            if (e.key === 'Escape') {
                closeGallery();
            } else if (e.key === 'ArrowLeft') {
                previousImage();
            } else if (e.key === 'ArrowRight') {
                nextImage();
            }
        }
    });
}

// Open gallery modal
function openGallery(galleryName) {
    currentGallery = galleryName;
    currentImageIndex = 0;
    
    const modal = document.getElementById('galleryModal');
    const mainImage = document.getElementById('galleryMainImage');
    const thumbsContainer = document.getElementById('galleryThumbs');
    
    // Set main image
    mainImage.src = galleryData[galleryName][0].src;
    mainImage.alt = galleryData[galleryName][0].alt;
    
    // Create thumbnails
    thumbsContainer.innerHTML = '';
    galleryData[galleryName].forEach((image, index) => {
        const thumb = document.createElement('div');
        thumb.className = `gallery-thumb ${index === 0 ? 'active' : ''}`;
        thumb.innerHTML = `<img src="${image.src}" alt="${image.alt}">`;
        thumb.addEventListener('click', () => selectImage(index));
        thumbsContainer.appendChild(thumb);
    });
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Select image from thumbnail
function selectImage(index) {
    currentImageIndex = index;
    const mainImage = document.getElementById('galleryMainImage');
    const thumbs = document.querySelectorAll('.gallery-thumb');
    
    // Update main image
    mainImage.src = galleryData[currentGallery][index].src;
    mainImage.alt = galleryData[currentGallery][index].alt;
    
    // Update active thumbnail
    thumbs.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

// Navigate to previous image
function previousImage() {
    if (currentGallery && galleryData[currentGallery]) {
        currentImageIndex = (currentImageIndex - 1 + galleryData[currentGallery].length) % galleryData[currentGallery].length;
        selectImage(currentImageIndex);
    }
}

// Navigate to next image
function nextImage() {
    if (currentGallery && galleryData[currentGallery]) {
        currentImageIndex = (currentImageIndex + 1) % galleryData[currentGallery].length;
        selectImage(currentImageIndex);
    }
}

// Close gallery modal
function closeGallery() {
    const modal = document.getElementById('galleryModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}
