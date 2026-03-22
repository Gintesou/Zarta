// Preloader
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.classList.add('hidden');
    setTimeout(() => preloader.remove(), 600);
  }
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });
  // Close on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Sticky header shadow
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (header) {
    header.style.boxShadow = window.scrollY > 20
      ? '0 4px 24px rgba(0,0,0,0.12)'
      : '0 2px 20px rgba(0,0,0,0.08)';
  }
});

// Contact form
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');
const errorMsg = document.getElementById('formError');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    successMsg.style.display = 'none';
    errorMsg.style.display = 'none';

    const btn = form.querySelector('.send-btn');
    btn.disabled = true;
    btn.textContent = 'Sending...';

    // Simulate send (replace with real backend/Firebase)
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = 'Send Message';
      successMsg.style.display = 'block';
      form.reset();
      setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
    }, 1200);
  });
}

// Mobile OS detection — redirect to app stores
(function () {
  const ua = navigator.userAgent || navigator.vendor || window.opera;
  const storeLinks = document.querySelectorAll('.store-btn');

  const isAndroid = /android/i.test(ua);
  const isIOS = /iphone|ipad|ipod/i.test(ua);

  if (isAndroid || isIOS) {
    const url = isAndroid
      ? 'https://play.google.com/store/apps/details?id=com.potensas.zarta'
      : 'https://apps.apple.com/app/id1547682248';

    storeLinks.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        window.location.href = url;
      });
    });
  }
})();

// Intersection Observer for scroll animations
const observeEls = document.querySelectorAll(
  '.screenshot-item, .testimonial-card, .section-header'
);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

observeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
