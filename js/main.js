
// Nav scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Roadmap tabs
function switchTab(name) {
  document.querySelectorAll('.roadmap-content').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.rtab').forEach(t => t.classList.remove('active'));
  document.getElementById('rm-' + name).classList.add('active');
  event.target.classList.add('active');
}

// Roadmap accordion
function toggleModule(el) {
  el.classList.toggle('open');
}

// FAQ accordion
function toggleFaq(el) {
  const wasOpen = el.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('open'));
  if (!wasOpen) el.classList.add('open');
}

// Counter animation for stats
function animateCount(el, target, suffix='') {
  const duration = 1800;
  const start = performance.now();
  const update = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const isFloat = String(target).includes('.');
    el.textContent = isFloat
      ? (eased * target).toFixed(1) + suffix
      : Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-num').forEach(el => {
        // Only animate if it's a number (skip placeholders like [N]+)
        const txt = el.textContent;
        if (txt === '8') animateCount(el, 8, '');
        statsObserver.unobserve(e.target);
      });
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('#stats').forEach(el => statsObserver.observe(el));

// Smooth scroll offset for fixed nav
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});
