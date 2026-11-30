(() => {
  'use strict';
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const english = root.lang.toLowerCase().startsWith('en');
  const themeButton = document.querySelector('.theme-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-nav');

  // Start in the designed dark theme unless the visitor chose another one.
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('zm-portfolio-theme'); } catch (_) {}
  const preferredTheme = savedTheme === 'dark' || savedTheme === 'light'
    ? savedTheme
    : 'dark';
  root.dataset.theme = preferredTheme;
  const updateThemeLabel = () => {
    if (!themeButton) return;
    themeButton.setAttribute('aria-label', root.dataset.theme === 'light' ? (english ? 'Switch to dark mode' : 'Uključi tamnu temu') : (english ? 'Switch to light mode' : 'Uključi svijetlu temu'));
    themeButton.title = root.dataset.theme === 'light' ? (english ? 'Dark mode' : 'Tamna tema') : (english ? 'Light mode' : 'Svijetla tema');
  };
  updateThemeLabel();
  themeButton?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('zm-portfolio-theme', root.dataset.theme); } catch (_) {}
    updateThemeLabel();
  });

  // Accessible mobile navigation.
  function closeMenu() {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', english ? 'Open menu' : 'Otvori izbornik');
    mobileMenu.hidden = true;
  }
  menuButton?.addEventListener('click', () => {
    if (!mobileMenu) return;
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    if (isOpen) { closeMenu(); return; }
    mobileMenu.hidden = false;
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', english ? 'Close menu' : 'Zatvori izbornik');
  });
  mobileMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 860) closeMenu(); }, { passive: true });

  // Language links also work without JavaScript. With JS, preserve the active section.
  document.querySelectorAll('.language-switch a').forEach(link => {
    link.addEventListener('click', () => {
      if (!location.hash) return;
      const target = new URL(link.getAttribute('href'), location.href);
      target.hash = location.hash;
      link.href = target.href;
    });
  });

  // Project filters.
  const filters = Array.from(document.querySelectorAll('.filter'));
  const projects = Array.from(document.querySelectorAll('.project-card'));
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    projects.forEach(project => {
      project.hidden = filter !== 'all' && project.dataset.category !== filter;
      if (!project.hidden) project.classList.add('is-visible');
    });
  }));

  // Reveal only when JS is active. Without JS all content stays visible.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    root.classList.add('js-ready');
    const observer = new IntersectionObserver((entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px 50px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
