/* =========================================
   NAVIGATION : SCROLL & MENU MOBILE
   ========================================= */
const navbar = document.querySelector('.navbar');
const burger = document.querySelector('.nav-burger');
const navLinks = document.querySelector('.nav-links');
const desktopQuery = window.matchMedia('(min-width: 901px)');

// Ombre sous la barre dès qu'on défile
if (navbar) {
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

if (burger && navLinks) {
  navLinks.id = navLinks.id || 'menu-principal';
  burger.setAttribute('aria-controls', navLinks.id);

  const setMenu = (open, returnFocus = false) => {
    navLinks.classList.toggle('nav-open', open);
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    document.documentElement.classList.toggle('menu-open', open);
    if (!open && returnFocus) burger.focus();
  };

  burger.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('nav-open'));
  });

  // Fermer au clic sur un lien
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
  });

  // Fermer avec la touche Échap
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('nav-open')) setMenu(false, true);
  });

  // Fermer si on repasse en affichage bureau (rotation, redimensionnement)
  desktopQuery.addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
  });
}

/* =========================================
   LIEN ACTIF DANS LA NAV
   ========================================= */
function setActiveNavLink() {
  const currentPath = window.location.pathname;
  const currentFile = currentPath.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links a').forEach(link => {
    const linkFile = link.getAttribute('href').split('/').pop();
    if (
      linkFile === currentFile ||
      (currentFile === '' && linkFile === 'index.html') ||
      (currentFile === 'index.html' && linkFile === 'index.html')
    ) {
      link.classList.add('active');
    }
  });
}

setActiveNavLink();

/* =========================================
   ANIMATION APPARITION AU SCROLL
   La classe .reveal est ajoutée ici (et non
   dans le HTML) : sans JS, tout reste visible.
   ========================================= */
const revealSelector = [
  '.article-card',
  '.card-featured',
  '.section-header',
  '.hero-content',
  '.page-hero .container',
  '.chapter-item',
  '.sidebar-card',
  '.cast-member',
  '.interest-tag',
  '.timeline-item',
  '.contact-link-item',
  '.contact-form',
  '.teaser-stat',
  '.memoire-teaser-text'
].join(', ');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(revealSelector).forEach((el, i) => {
  el.classList.add('reveal');
  el.style.setProperty('--reveal-delay', `${(i % 5) * 70}ms`);
  revealObserver.observe(el);
});

/* =========================================
   BARRES DE PROGRESSION (page mémoire)
   ========================================= */
function animateProgressBars() {
  const bars = document.querySelectorAll('.progress-fill');
  if (!bars.length) return;

  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.dataset.width || '0%';
        progressObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => {
    const targetWidth = bar.style.width;
    bar.dataset.width = targetWidth;
    bar.style.width = '0%';
    progressObserver.observe(bar);
  });
}

animateProgressBars();

/* =========================================
   FORMULAIRE CONTACT — FEEDBACK
   ========================================= */
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    btn.textContent = 'Message envoyé !';
    btn.disabled = true;
    btn.style.backgroundColor = '#107657';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      btn.style.backgroundColor = '';
      contactForm.reset();
    }, 3000);
  });
}
