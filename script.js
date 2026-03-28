/* ================================
   Portfolio JavaScript
   ================================ */

// ---- Sticky header shadow on scroll ----
(function initStickyHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();

// ---- Mobile navigation toggle ----
(function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ---- Animate skill bars on scroll (IntersectionObserver) ----
(function initSkillBars() {
  const skillFills = document.querySelectorAll('.skill-fill');
  if (!skillFills.length) return;

  function animateBars(entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const targetWidth = fill.getAttribute('data-width') || '0';
        fill.style.width = targetWidth + '%';
        observer.unobserve(fill);
      }
    });
  }

  const observer = new IntersectionObserver(animateBars, {
    threshold: 0.3,
  });

  skillFills.forEach(function (fill) {
    observer.observe(fill);
  });
})();

// ---- Contact form validation and submission ----
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');

  if (!form || !statusEl) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    // Clear previous status
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    // Basic validation
    if (!name || !email || !message) {
      statusEl.textContent = 'Please fill in all fields.';
      statusEl.classList.add('error');
      return;
    }

    if (!isValidEmail(email)) {
      statusEl.textContent = 'Please enter a valid email address.';
      statusEl.classList.add('error');
      return;
    }

    // Simulate form submission (replace with real endpoint as needed)
    statusEl.textContent = 'Sending…';
    setTimeout(function () {
      statusEl.textContent = 'Thank you! Your message has been sent.';
      statusEl.classList.add('success');
      form.reset();
    }, 1000);
  });

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
})();

// ---- Update footer year ----
(function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
