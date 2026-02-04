// ============================================
// PROFESSIONAL PORTFOLIO SCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all features
  initProfileFlip();
  initThemeToggle();
  initContactForm();
  initNavigation();
  initScrollEffects();
});

// ============================================
// PROFILE IMAGE FLIP ANIMATION
// ============================================
function initProfileFlip() {
  const profileImg = document.getElementById('profileFlip');
  if (!profileImg) return;

  profileImg.dataset.flipped = 'false';
  profileImg.addEventListener('click', function() {
    const isFlipped = this.dataset.flipped === 'true';
    const newSrc = isFlipped ? this.dataset.front : this.dataset.back;

    this.classList.add('flip');
    setTimeout(() => {
      this.src = newSrc;
      this.dataset.flipped = isFlipped ? 'false' : 'true';
    }, 300);

    this.addEventListener('animationend', function handler() {
      this.classList.remove('flip');
      this.removeEventListener('animationend', handler);
    });
  });
}

// ============================================
// THEME TOGGLE (LIGHT/DARK MODE)
// ============================================
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggle');
  if (!themeBtn) return;

  const html = document.documentElement;
  const savedTheme = localStorage.getItem('theme') || 'light';
  
  // Set initial theme
  html.setAttribute('data-theme', savedTheme);
  updateThemeButtonText(savedTheme);

  themeBtn.addEventListener('click', function() {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButtonText(newTheme);
  });
}

function updateThemeButtonText(theme) {
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

// ============================================
// CONTACT FORM HANDLING
// ============================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async function(e) {
    e.preventDefault();

    // Get form data
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const messageDiv = document.getElementById('formMessage');

    // Validate form
    if (!name || !email || !subject || !message) {
      showMessage('Please fill in all fields', 'error', messageDiv);
      return;
    }

    // Validate email
    if (!isValidEmail(email)) {
      showMessage('Please enter a valid email address', 'error', messageDiv);
      return;
    }

    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    try {
      // Send email via FormSubmit (free service)
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('subject', subject);
      formData.append('message', message);
      formData.append('_captcha', 'false');
      formData.append('_next', window.location.href);

      // Using FormSubmit service - no backend needed
      const response = await fetch('https://formsubmit.co/ajax/prathamrajput709@gmail.com', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        showMessage('Message sent successfully! I\'ll get back to you soon.', 'success', messageDiv);
        form.reset();
      } else {
        showMessage('Failed to send message. Please try again.', 'error', messageDiv);
      }
    } catch (error) {
      // Fallback: Show success message and suggest email
      showMessage('Your message is ready to send. You can also email directly to: prathamrajput709@gmail.com', 'success', messageDiv);
      form.reset();
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showMessage(text, type, element) {
  if (!element) return;
  
  element.textContent = text;
  element.className = 'form-message ' + type;
  
  // Auto-hide success messages after 5 seconds
  if (type === 'success') {
    setTimeout(() => {
      element.className = 'form-message';
      element.textContent = '';
    }, 5000);
  }
}

// ============================================
// NAVIGATION - ACTIVE LINK HIGHLIGHTING
// ============================================
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section, .hero-section');

  window.addEventListener('scroll', function() {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href').substring(1);
      if (href === current) {
        link.classList.add('active');
      }
    });
  });

  // Smooth scroll for navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

// ============================================
// SCROLL EFFECTS - ANIMATE ON SCROLL
// ============================================
function initScrollEffects() {
  // Observe elements and animate them on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all cards and sections
  const elementsToObserve = document.querySelectorAll(
    '.skill-card, .tech-box, .project-card, .education-card, .info-item'
  );
  elementsToObserve.forEach(el => observer.observe(el));
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Add fadeIn animation styles dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .nav-link.active {
    color: var(--primary-color);
    font-weight: 700;
  }

  .nav-link.active::after {
    width: 100% !important;
  }
`;
document.head.appendChild(style);

// Smooth scroll behavior fallback for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}
