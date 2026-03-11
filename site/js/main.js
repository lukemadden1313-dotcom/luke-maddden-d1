/* ==========================================================================
   RALLE MOVEMENTS — Main JavaScript
   Navigation, page routing, dropdowns, hero slideshow, interactions
   ========================================================================== */

(function () {
  'use strict';

  // --- DOM Elements ---
  const navLinks = document.querySelectorAll('.nav__link[data-dropdown]');
  const dropdowns = document.querySelectorAll('.mega-dropdown');
  const pages = document.querySelectorAll('.page');
  const pageTriggers = document.querySelectorAll('[data-page]');
  const mobileToggle = document.querySelector('.nav__mobile-toggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const footer = document.getElementById('siteFooter');
  const heroTime = document.getElementById('heroTime');
  const heroPause = document.getElementById('heroPause');
  const heroVideo = document.querySelector('.hero__video');
  const filterToggle = document.querySelector('.events-filters__toggle');
  const filterPanel = document.getElementById('eventsFilterPanel');
  const faqItems = document.querySelectorAll('.faq-item__q');

  let activeDropdown = null;

  // --- Navigation Dropdowns ---
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.dataset.dropdown;
      const dropdown = document.getElementById('dropdown-' + target);

      if (activeDropdown === dropdown) {
        closeDropdowns();
        return;
      }

      closeDropdowns();
      dropdown.classList.add('open');
      link.classList.add('active');
      activeDropdown = dropdown;
    });
  });

  function closeDropdowns() {
    dropdowns.forEach(d => d.classList.remove('open'));
    navLinks.forEach(l => l.classList.remove('active'));
    activeDropdown = null;
  }

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-header')) {
      closeDropdowns();
    }
  });

  // --- Page Navigation ---
  pageTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const target = trigger.dataset.page;
      showPage(target);
      closeDropdowns();
      closeMobileMenu();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  function showPage(pageId) {
    pages.forEach(p => p.classList.remove('active'));
    const targetPage = document.getElementById('page-' + pageId);
    if (targetPage) {
      targetPage.classList.add('active');
    }

    // Show footer on non-home pages
    if (pageId === 'home') {
      footer.classList.remove('visible');
    } else {
      footer.classList.add('visible');
    }

    // Update active nav link highlight
    navLinks.forEach(l => {
      l.classList.toggle('active', l.dataset.dropdown === pageId);
    });
  }

  // --- Mobile Menu ---
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
  }

  function closeMobileMenu() {
    if (mobileToggle) mobileToggle.classList.remove('open');
    if (mobileMenu) mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  // --- Hero Clock ---
  function updateClock() {
    if (!heroTime) return;
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    const period = now.getHours() >= 12 ? 'PM' : 'AM';
    heroTime.textContent = h + ':' + m + ':' + s + period;
  }

  updateClock();
  setInterval(updateClock, 1000);

  // --- Hero Video Pause/Play ---
  if (heroPause && heroVideo) {
    let playing = true;
    heroPause.addEventListener('click', () => {
      if (playing) {
        heroVideo.pause();
        heroPause.innerHTML = '&#9654; PLAY';
      } else {
        heroVideo.play();
        heroPause.innerHTML = '&#9646;&#9646; PAUSE';
      }
      playing = !playing;
    });
  }

  // --- Pause section videos when not visible ---
  const sectionVideos = document.querySelectorAll('.page__header-video, .connect-video-banner__video, .about-pillar__video, .events-img-card__video');
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.play().catch(() => {});
      } else {
        entry.target.pause();
      }
    });
  }, { threshold: 0.2 });

  sectionVideos.forEach(v => videoObserver.observe(v));

  // --- Events Filter Toggle ---
  if (filterToggle && filterPanel) {
    filterToggle.addEventListener('click', () => {
      filterPanel.classList.toggle('open');
      const isOpen = filterPanel.classList.contains('open');
      filterToggle.innerHTML = isOpen
        ? '<span>&#9776;</span> HIDE FILTERS <span>&times;</span>'
        : '<span>&#9776;</span> SHOW FILTERS <span>+</span>';
    });
  }

  // --- FAQ Accordion ---
  faqItems.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const wasOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

      // Toggle clicked
      if (!wasOpen) {
        item.classList.add('open');
      }
    });
  });

  // --- Shop Filter Buttons ---
  const shopFilterBtns = document.querySelectorAll('.shop-filters__btn');
  shopFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      shopFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // --- Scroll-aware nav background ---
  const nav = document.querySelector('.nav');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      nav.style.background = 'rgba(10, 14, 22, 0.95)';
    } else {
      nav.style.background = 'rgba(10, 14, 22, 0.85)';
    }
  }, { passive: true });

  // --- Scroll Reveal for sections ---
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.about-pillar, .partner-card, .connect-photo, .about-value').forEach(el => {
    el.classList.add('reveal-on-scroll');
    revealObserver.observe(el);
  });

})();
