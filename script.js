// =============================================
// JOAN'S PROPERTY CARE — script.js v2
// =============================================

// ---- STICKY NAV ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ---- MOBILE BURGER MENU ----
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const burgerSpans = burger.querySelectorAll('span');

burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  burger.setAttribute('aria-expanded', isOpen);
  if (isOpen) {
    burgerSpans[0].style.transform = 'translateY(7px) rotate(45deg)';
    burgerSpans[1].style.opacity  = '0';
    burgerSpans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    burgerSpans[0].style.transform = '';
    burgerSpans[1].style.opacity  = '';
    burgerSpans[2].style.transform = '';
  }
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burgerSpans[0].style.transform = '';
    burgerSpans[1].style.opacity  = '';
    burgerSpans[2].style.transform = '';
  });
});

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
  });
});

// ---- COUNT-UP STATS ----
let statsAnimated = false;
const statsContainer = document.querySelector('.hero-stats');
if (statsContainer) {
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !statsAnimated) {
      statsAnimated = true;
      document.querySelectorAll('.stat-num').forEach(el => {
        const original = el.textContent;
        const num = parseFloat(original.replace(/[^0-9.]/g, ''));
        const suffix = original.replace(/[0-9.]/g, '');
        if (!isNaN(num) && num > 1) {
          let current = 0;
          const step = 16;
          const increment = num / (1400 / step);
          const timer = setInterval(() => {
            current += increment;
            if (current >= num) { current = num; clearInterval(timer); }
            el.textContent = (Number.isInteger(num) ? Math.floor(current) : current.toFixed(1)) + suffix;
          }, step);
        }
      });
    }
  }, { threshold: 0.5 });
  statsObserver.observe(statsContainer);
}

// ---- PRICING TABS ----
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + target).classList.add('active');
  });
});

// ---- FAQ ACCORDION ----
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    // Close all
    document.querySelectorAll('.faq-question').forEach(q => {
      q.setAttribute('aria-expanded', 'false');
      q.nextElementSibling.classList.remove('open');
    });
    // Open clicked (if it was closed)
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      btn.nextElementSibling.classList.add('open');
    }
  });
});

// ---- SERVICE CARD "BOOK NOW" → PREFILL FORM ----
document.querySelectorAll('.service-link[data-prefill]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const value = link.dataset.prefill;
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
      serviceSelect.value = value;
      serviceSelect.dispatchEvent(new Event('change'));
    }
    const target = document.querySelector('#quote');
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  });
});

// ---- DYNAMIC FORM FIELDS + INSTANT PRICE ESTIMATE ----
const serviceSelect = document.getElementById('service');
const allDynamic   = document.querySelectorAll('.dynamic-fields');
const estimateBox  = document.getElementById('estimateBox');
const estimatePrice = document.getElementById('estimatePrice');

const estimates = {
  residential: {
    weekly:      'from £55',
    fortnightly: 'from £65',
    oneoff:      'from £85',
    deep:        'from £145',
    default:     'from £55'
  },
  airbnb: {
    studio: 'from £75',
    '2bed': 'from £95',
    '3bed': 'from £125',
    default: 'from £75'
  },
  commercial: {
    default: 'from £20/hr (one-off from £120)'
  },
  eot: {
    studio: 'from £160',
    '1bed': 'from £190',
    '2bed': 'from £240',
    '3bed': 'from £320',
    default: 'from £160'
  }
};

function updateEstimate() {
  const svc = serviceSelect.value;
  if (!svc || !estimates[svc]) { estimateBox.style.display = 'none'; return; }

  let price = estimates[svc].default;

  if (svc === 'residential') {
    const freq = document.getElementById('res-frequency');
    if (freq && freq.value) price = estimates.residential[freq.value] || price;
  } else if (svc === 'airbnb') {
    const size = document.getElementById('airbnb-size');
    if (size && size.value) price = estimates.airbnb[size.value] || price;
    // Add-ons
    const addons = document.querySelectorAll('input[name="airbnb-addon"]:checked');
    const addonLabels = [];
    addons.forEach(a => {
      if (a.value === 'linen')   addonLabels.push('+ linen £15–£30');
      if (a.value === 'sameday') addonLabels.push('+ urgent surcharge £20–£35');
    });
    if (addonLabels.length) price += ' (' + addonLabels.join(', ') + ')';
  } else if (svc === 'eot') {
    const size = document.getElementById('eot-size');
    if (size && size.value) price = estimates.eot[size.value] || price;
    const ovenCheck = document.querySelector('input[name="eot-addon"][value="oven"]');
    if (ovenCheck && ovenCheck.checked) price += ' + oven £40–£60';
  }

  estimatePrice.textContent = price;
  estimateBox.style.display = 'block';
}

function showDynamicFields(svc) {
  allDynamic.forEach(el => el.classList.remove('active'));
  if (svc) {
    const target = document.getElementById('fields-' + svc);
    if (target) target.classList.add('active');
  }
}

if (serviceSelect) {
  serviceSelect.addEventListener('change', () => {
    const svc = serviceSelect.value;
    showDynamicFields(svc);
    updateEstimate();
  });
}

// Listen for changes inside dynamic fields to update estimate
document.addEventListener('change', (e) => {
  const parent = e.target.closest('.dynamic-fields');
  if (parent) updateEstimate();
});

// ---- FORM VALIDATION + SUBMISSION ----
const quoteForm = document.getElementById('quoteForm');

function showError(inputId, errorId, show) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (!input || !error) return;
  if (show) {
    input.classList.add('error');
    error.classList.add('visible');
  } else {
    input.classList.remove('error');
    error.classList.remove('visible');
  }
}

// Inline validation on blur
['name', 'email', 'postcode'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('blur', () => validateField(id));
  el.addEventListener('input', () => {
    if (el.classList.contains('error')) validateField(id);
  });
});

function validateField(id) {
  const el = document.getElementById(id);
  if (!el) return true;
  const val = el.value.trim();
  if (id === 'name') {
    showError('name', 'nameError', val.length < 2);
    return val.length >= 2;
  }
  if (id === 'email') {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    showError('email', 'emailError', !valid);
    return valid;
  }
  if (id === 'postcode') {
    showError('postcode', 'postcodeError', val.length < 3);
    return val.length >= 3;
  }
  return true;
}

if (quoteForm) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate required fields
    const nameOk    = validateField('name');
    const emailOk   = validateField('email');
    const postcodeOk = validateField('postcode');
    const svc        = document.getElementById('service').value;
    const svcOk = !!svc;
    showError('service', 'serviceError', !svcOk);

    if (!nameOk || !emailOk || !postcodeOk || !svcOk) {
      // Scroll to first error
      const firstError = quoteForm.querySelector('.error');
      if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const submitBtn = document.getElementById('submitBtn');
    const successMsg = document.getElementById('formSuccess');

    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    // ─────────────────────────────────────────────────────
    // TO CONNECT TO A REAL BACKEND, use one of these:
    //
    // OPTION 1 — Formspree (free, easiest):
    //   1. Sign up at formspree.io
    //   2. Replace the <form> onsubmit with action="https://formspree.io/f/YOUR_ID" method="POST"
    //   3. Remove this JS submit handler
    //
    // OPTION 2 — EmailJS (send without a server):
    //   emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', '#quoteForm', 'PUBLIC_KEY')
    //     .then(() => showSuccess())
    //     .catch(err => console.error(err));
    //
    // OPTION 3 — Your own API:
    //   fetch('/api/quote', { method: 'POST', body: new FormData(quoteForm) })
    //     .then(r => r.ok ? showSuccess() : alert('Error, please try again.'));
    // ─────────────────────────────────────────────────────

    // Simulated send for now
    setTimeout(() => {
      successMsg.style.display = 'block';
      quoteForm.reset();
      allDynamic.forEach(el => el.classList.remove('active'));
      estimateBox.style.display = 'none';
      submitBtn.textContent = 'Send My Quote Request →';
      submitBtn.disabled = false;
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => { successMsg.style.display = 'none'; }, 7000);
    }, 1200);
  });
}

// ---- SET MIN DATE for date picker ----
const datePicker = document.getElementById('preferred-date');
if (datePicker) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm   = String(today.getMonth() + 1).padStart(2, '0');
  const dd   = String(today.getDate()).padStart(2, '0');
  datePicker.min = `${yyyy}-${mm}-${dd}`;
}
