(function () {
  'use strict';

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

  // Collapse the mobile menu after choosing a link.
  document.querySelectorAll('#navMenu .nav-link').forEach(function (a) {
    a.addEventListener('click', function () {
      if (window.jQuery) window.jQuery('#navMenu').collapse('hide');
    });
  });
})();
