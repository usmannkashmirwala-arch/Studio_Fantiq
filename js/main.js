/* ============================================================
   main.js — Studio Fantiq
   ============================================================ */

// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const mobileNav  = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('is-open');
  mobileNav.classList.toggle('is-open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
  mobileNav.setAttribute('aria-hidden',   String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile nav on link click
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMobileNav);
});

function closeMobileNav() {
  hamburger.classList.remove('is-open');
  mobileNav.classList.remove('is-open');
  hamburger.setAttribute('aria-expanded', 'false');
  mobileNav.setAttribute('aria-hidden',   'true');
  document.body.style.overflow = '';
}

// Nav background on scroll
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 20);
}, { passive: true });

// Trigger once on load in case page is already scrolled
nav.classList.toggle('is-scrolled', window.scrollY > 20);


// ============================================================
// Video Modal
// ============================================================
const modal       = document.getElementById('videoModal');
const modalIframe = document.getElementById('modalIframe');
const modalClose  = document.getElementById('modalClose');
const modalOverlay = document.getElementById('modalOverlay');

document.querySelectorAll('.work-card').forEach(card => {
  card.addEventListener('click', () => openModal(card));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(card);
    }
  });
});

function openModal(card) {
  const videoId = card.dataset.videoId;
  const title   = card.dataset.title || 'Video';
  modalIframe.src   = `https://www.youtube.com/embed/${videoId}?autoplay=1&iv_load_policy=3&rel=0&modestbranding=1&playsinline=1`;
  modalIframe.title = title;
  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeModal() {
  modal.classList.remove('is-open');
  modalIframe.src = '';
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) {
    closeModal();
  }
});


// ============================================================
// Scroll-triggered animations (Intersection Observer)
// ============================================================
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      animObserver.unobserve(entry.target);
    }
  });
}, {
  threshold:  0.08,
  rootMargin: '0px 0px -32px 0px'
});

document.querySelectorAll('.animate-in').forEach(el => animObserver.observe(el));
