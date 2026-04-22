// =============================================
// JOAN'S PROPERTY CARE — script.js
// =============================================

// ---- NAV: scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- BURGER MENU ----
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  // animate burger to X
  const spans = burger.querySelectorAll('span');
  burger.classList.toggle('active');
  if (burger.classList.contains('active')) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.classList.remove('active');
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// ---- REVEAL ON SCROLL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ---- SMOOTH SCROLL for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- QUOTE FORM SUBMISSION ----
function handleSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('quoteForm');
  const success = document.getElementById('formSuccess');

  // Basic validation
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const service = document.getElementById('service').value;

  if (!name || !email || !service) return;

  // Simulate form send (replace with your backend/Formspree/EmailJS endpoint)
  const submitBtn = form.querySelector('.btn-primary');
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  // ---- TO INTEGRATE WITH A REAL BACKEND ----
  // Option 1: Formspree (free) — replace action in HTML with https://formspree.io/f/YOUR_ID
  // Option 2: EmailJS — add their SDK and call emailjs.sendForm()
  // Option 3: Your own API endpoint using fetch() below

  // Example fetch (replace URL with your endpoint):
  // fetch('https://your-endpoint.com/contact', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ name, email, service })
  // });

  // Simulated delay
  setTimeout(() => {
    success.style.display = 'block';
    form.reset();
    submitBtn.textContent = 'Send My Quote Request →';
    submitBtn.disabled = false;
    setTimeout(() => { success.style.display = 'none'; }, 6000);
  }, 1200);
}

// ---- ANIMATE STATS ON SCROLL (count-up) ----
const stats = document.querySelectorAll('.stat-num');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      stats.forEach(stat => {
        const text = stat.textContent;
        const num = parseFloat(text.replace(/[^0-9.]/g, ''));
        const suffix = text.replace(/[0-9.]/g, '');
        if (!isNaN(num) && num > 1) {
          let start = 0;
          const duration = 1400;
          const step = 16;
          const increment = num / (duration / step);
          const timer = setInterval(() => {
            start += increment;
            if (start >= num) {
              start = num;
              clearInterval(timer);
            }
            stat.textContent = (Number.isInteger(num) ? Math.floor(start) : start.toFixed(1)) + suffix;
          }, step);
        }
      });
    }
  });
}, { threshold: 0.5 });

if (stats.length > 0) {
  statsObserver.observe(stats[0].closest('.hero-stats') || stats[0]);
}
