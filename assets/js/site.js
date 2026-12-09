(function () {
  'use strict';

  // Typing effect in the hero: cycles through the headline roles.
  var typed = document.getElementById('typed');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typed && !reduceMotion) {
    var words = (typed.getAttribute('data-words') || '').split('|');
    var wi = 0, ci = 0, deleting = false;
    var tick = function () {
      var word = words[wi];
      if (!deleting) {
        ci++;
        typed.textContent = word.slice(0, ci);
        if (ci === word.length) { deleting = true; return setTimeout(tick, 1700); }
        return setTimeout(tick, 70);
      }
      ci--;
      typed.textContent = word.slice(0, ci);
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; return setTimeout(tick, 350); }
      setTimeout(tick, 35);
    };
    typed.textContent = '';
    tick();
  }

  // Count-up stats (values are the numbers shown in the hero).
  var counters = document.querySelectorAll('[data-count]');
  var countUp = function (el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (reduceMotion || !target) return;
    var start = null, dur = 1100;
    var step = function (ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window && !reduceMotion) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  // Scroll reveal.
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // Gallery filter.
  var filters = document.querySelectorAll('.filter');
  var shots = document.querySelectorAll('.shot');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.classList.toggle('active', b === btn); });
      shots.forEach(function (s) {
        s.classList.toggle('hidden', f !== 'all' && s.getAttribute('data-cat') !== f);
      });
    });
  });

  // Back-to-top visibility.
  var top = document.querySelector('.back-to-top');
  var onScroll = function () { if (top) top.classList.toggle('show', window.scrollY > 600); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Collapse the mobile menu after choosing a link.
  document.querySelectorAll('#navMenu .nav-link').forEach(function (a) {
    a.addEventListener('click', function () {
      if (window.jQuery) window.jQuery('#navMenu').collapse('hide');
    });
  });
})();
