// D1 Web Design — Main JS

// ===== PIXEL TRAIL =====
function initPixelTrail() {
  const container = document.getElementById('pixelTrail');
  if (!container) return;

  const PIXEL_SIZE = window.innerWidth < 768 ? 48 : 64;
  const FADE_DELAY = 1200;

  let columns = 0;
  let rows = 0;
  let pixels = [];

  function buildGrid() {
    const w = container.offsetWidth;
    const h = container.offsetHeight;
    columns = Math.ceil(w / PIXEL_SIZE);
    rows = Math.ceil(h / PIXEL_SIZE);

    container.innerHTML = '';
    pixels = [];

    for (let r = 0; r < rows; r++) {
      const row = document.createElement('div');
      row.className = 'pixel-row';
      for (let c = 0; c < columns; c++) {
        const dot = document.createElement('div');
        dot.className = 'pixel-dot';
        dot.style.width = PIXEL_SIZE + 'px';
        dot.style.height = PIXEL_SIZE + 'px';
        row.appendChild(dot);
        pixels.push(dot);
      }
      container.appendChild(row);
    }
  }

  function handleMove(e) {
    const rect = container.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    const col = Math.floor((clientX - rect.left) / PIXEL_SIZE);
    const row = Math.floor((clientY - rect.top) / PIXEL_SIZE);

    if (col < 0 || col >= columns || row < 0 || row >= rows) return;

    const dot = pixels[row * columns + col];
    if (!dot) return;

    dot.classList.remove('fading');
    dot.classList.add('lit');
    clearTimeout(dot._fadeTimer);

    dot._fadeTimer = setTimeout(() => {
      dot.classList.remove('lit');
      dot.classList.add('fading');
    }, FADE_DELAY);
  }

  buildGrid();
  container.addEventListener('mousemove', handleMove);
  container.addEventListener('touchmove', handleMove, { passive: true });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(buildGrid, 300);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPixelTrail);
} else {
  initPixelTrail();
}

(function () {
  'use strict';

  // Header scroll effect
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  });

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Scroll-triggered reveal animations
  const revealElements = document.querySelectorAll(
    '.statement__text, .work__project, .work__cta-card, .service-card, .why__stat, .process__step, .about__inner, .cta__inner'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  // Add stagger class to grid children
  document.querySelectorAll('.service-card, .why__stat').forEach(el => {
    el.classList.add('reveal-stagger');
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealElements.forEach(el => observer.observe(el));

  // Screenshot auto-scroll — set correct translateY based on actual image height
  document.querySelectorAll('.work__project-img--scroll').forEach(container => {
    const img = container.querySelector('.work__project-screenshot');
    if (!img) return;

    function setScrollAnim() {
      const containerH = container.offsetHeight;
      const imgH = img.offsetHeight;
      if (imgH > containerH) {
        const dist = imgH - containerH;
        img.style.setProperty('--scroll-dist', `-${dist}px`);
      }
    }

    img.addEventListener('load', setScrollAnim);
    if (img.complete) setScrollAnim();
    window.addEventListener('resize', setScrollAnim);
  });

  // Contact form handler — submits to Formspree
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(response => {
        if (response.ok) {
          btn.textContent = 'Sent!';
          btn.style.background = '#28CA41';
          form.reset();
        } else {
          btn.textContent = 'Error — try again';
          btn.style.background = '#FF5F57';
        }
      }).catch(() => {
        btn.textContent = 'Error — try again';
        btn.style.background = '#FF5F57';
      }).finally(() => {
        btn.disabled = false;
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
        }, 3000);
      });
    });
  }
})();
