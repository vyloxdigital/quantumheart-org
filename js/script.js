/* Quantum Heart (org) — script.js — tiny, deferred */
(function () {
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('site-nav');
  var bar = document.getElementById('sticky-cta');
  var hero = document.getElementById('top');

  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (bar && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      bar.classList.toggle('show', !entries[0].isIntersecting);
    }, { threshold: 0 }).observe(hero);
  }
})();
