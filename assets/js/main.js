/* Hu Lei | Independent Developer — progressive enhancement, no dependencies */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (error) { return null; }
  }
  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (error) {}
  }
  function isZh() { return root.lang === 'zh-CN'; }

  /* ---------- Theme ---------- */
  var themeToggle = document.getElementById('theme-toggle');
  var themeMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function updateThemeLabel() {
    if (!themeToggle) return;
    var dark = root.dataset.theme === 'dark';
    themeToggle.setAttribute('aria-label', isZh()
      ? (dark ? '切换到浅色模式' : '切换到深色模式')
      : (dark ? 'Switch to light mode' : 'Switch to dark mode'));
    themeToggle.setAttribute('title', themeToggle.getAttribute('aria-label'));
  }
  function applyTheme(theme) {
    root.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    var color = root.dataset.theme === 'dark' ? '#0b110e' : '#f5f1e8';
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) { meta.setAttribute('content', color); });
    updateThemeLabel();
  }
  if (themeToggle) {
    applyTheme(root.dataset.theme);
    themeToggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      safeSet('hl-theme', next);
    });
  }
  if (themeMedia) {
    var onThemeChange = function (event) {
      if (!safeGet('hl-theme')) applyTheme(event.matches ? 'dark' : 'light');
    };
    if (themeMedia.addEventListener) themeMedia.addEventListener('change', onThemeChange);
    else if (themeMedia.addListener) themeMedia.addListener(onThemeChange);
  }

  /* ---------- Language ---------- */
  var langButtons = document.querySelectorAll('[data-lang-btn]');
  function updateLangButtons() {
    langButtons.forEach(function (button) {
      var active = button.dataset.langBtn === (isZh() ? 'zh' : 'en');
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    updateThemeLabel();
    updateMenuLabel();
  }
  function applyLanguage(language) {
    var next = language === 'zh' ? 'zh' : 'en';
    root.lang = next === 'zh' ? 'zh-CN' : 'en';
    safeSet('hl-lang', next);
    updateLangButtons();
  }
  langButtons.forEach(function (button) {
    button.addEventListener('click', function () { applyLanguage(button.dataset.langBtn); });
  });

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var header = document.getElementById('site-header');

  function updateMenuLabel() {
    if (!menuToggle) return;
    var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    var label = isZh() ? (expanded ? '关闭菜单' : '打开菜单') : (expanded ? 'Close menu' : 'Open menu');
    menuToggle.setAttribute('aria-label', label);
  }
  function setMenu(open, restoreFocus) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenu.hidden = !open;
    body.classList.toggle('menu-open', open);
    if (header) header.classList.toggle('menu-active', open);
    updateMenuLabel();
    if (!open && restoreFocus) menuToggle.focus();
  }
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true', false);
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false, false); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false, true);
      }
    });
    document.addEventListener('click', function (event) {
      if (menuToggle.getAttribute('aria-expanded') !== 'true') return;
      if (!mobileMenu.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false, false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1100) setMenu(false, false);
    });
  }
  updateLangButtons();

  /* ---------- Scroll progress, header state and active navigation ---------- */
  var progressBar = document.getElementById('scroll-progress-bar');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[data-nav]'));
  var navSections = navLinks.map(function (link) { return document.getElementById(link.dataset.nav); }).filter(Boolean);
  var ticking = false;

  function updateScrollUI() {
    var scrollY = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', scrollY > 12);
    if (progressBar) {
      var doc = document.documentElement;
      var max = Math.max(1, doc.scrollHeight - window.innerHeight);
      var progress = Math.min(1, Math.max(0, scrollY / max));
      progressBar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
    }
    var activeId = '';
    var threshold = scrollY + Math.min(260, window.innerHeight * 0.36);
    navSections.forEach(function (section) {
      if (section.offsetTop <= threshold) activeId = section.id;
    });
    if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) activeId = '';
    navLinks.forEach(function (link) {
      var active = link.dataset.nav === activeId;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    ticking = false;
  }
  function requestScrollUI() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }
  window.addEventListener('scroll', requestScrollUI, { passive: true });
  window.addEventListener('resize', requestScrollUI);
  updateScrollUI();

  /* ---------- Reveal on scroll ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    revealItems.forEach(function (item) { observer.observe(item); });
  }

  /* Signal to the inline head fallback that enhancement booted. */
  window.__hlReady = true;
})();
