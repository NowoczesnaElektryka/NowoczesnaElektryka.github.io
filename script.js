(() => {
  'use strict';

  const panels = [...document.querySelectorAll('[data-panel]')];
  const navLinks = [...document.querySelectorAll('.nav .nav-link[data-tab]')];

  function showTab(name, { updateHash = true, scroll = true } = {}) {
    const exists = panels.some((panel) => panel.dataset.panel === name);
    if (!exists) return;

    panels.forEach((panel) => {
      const active = panel.dataset.panel === name;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    navLinks.forEach((link) => {
      const active = link.dataset.tab === name;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    if (updateHash) {
      history.replaceState(null, '', name === 'start' ? '#start' : '#' + name);
    }
    if (scroll) window.scrollTo(0, 0);
  }

  document.querySelectorAll('[data-tab]').forEach((el) => {
    el.addEventListener('click', (event) => {
      if (el.tagName === 'A') event.preventDefault();
      showTab(el.dataset.tab);
    });
  });

  function goToContact() {
    showTab('start', { updateHash: false, scroll: false });
    history.replaceState(null, '', '#kontakt');
    const target = document.getElementById('kontakt');
    if (target) target.scrollIntoView({ block: 'start' });
  }

  document.querySelectorAll('[data-go-contact]').forEach((el) => {
    el.addEventListener('click', goToContact);
  });

  // Kliknięcie miniaturki uruchamia odpowiedni film w tym samym miejscu
  document.querySelectorAll('[data-play-film]').forEach((el) => {
    el.addEventListener('click', () => {
      const frame = el.parentElement;
      const video = document.createElement('video');
      video.src = el.dataset.playFilm;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.setAttribute('aria-label', el.getAttribute('aria-label'));
      frame.replaceChildren(video);
      video.play().catch(() => {});
    });
  });

  // Głębokie linki: #realizacje / #realizacja-N otwierają zakładkę, #kontakt przewija do kontaktu
  function goToFilm(id) {
    showTab('realizacje', { updateHash: false, scroll: false });
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ block: 'start' });
  }
  if (location.hash === '#realizacje' || /^#realizacja-[12]$/.test(location.hash)) {
    goToFilm(location.hash.slice(1));
  }
  if (location.hash === '#kontakt') goToContact();
  window.addEventListener('hashchange', () => {
    if (location.hash === '#realizacje' || /^#realizacja-[12]$/.test(location.hash)) goToFilm(location.hash.slice(1));
    else if (location.hash === '#start') showTab('start', { updateHash: false });
  });

  // Tryb jasny / ciemny
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(mode) {
    root.dataset.theme = mode;
    if (themeMeta) themeMeta.setAttribute('content', mode === 'dark' ? '#1b1a18' : '#ffffff');
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(mode === 'dark'));
    if (themeLabel) themeLabel.textContent = mode === 'dark' ? 'Tryb jasny' : 'Tryb ciemny';
    try { localStorage.setItem('dejanex-theme', mode); } catch (e) {}
  }

  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  themeToggle?.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  // Rok w stopce
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
