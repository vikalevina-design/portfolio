/* Vika Levina — portfolio interactions */
(function () {
  'use strict';

  // Reveal on scroll — relies on the <html class="anim"> gate (set in <head>).
  function initReveal() {
    var root = document.documentElement;
    var els = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!els.length || !root.classList.contains('anim')) return;

    function reveal(el) { el.classList.add('in'); }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
      els.forEach(function (el) { io.observe(el); });

      // Reveal anything already in view on load, immediately.
      requestAnimationFrame(function () {
        var vh = window.innerHeight || document.documentElement.clientHeight;
        els.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.top < vh * 0.92 && r.bottom > 0) { reveal(el); io.unobserve(el); }
        });
      });
    } else {
      root.classList.remove('anim');
      return;
    }

    // Failsafe: after load, drop the gate entirely so nothing can stay hidden
    // (also covers throttled environments where transitions never settle).
    var drop = function () {
      setTimeout(function () { els.forEach(reveal); }, 1400);
      setTimeout(function () { root.classList.remove('anim'); }, 2600);
    };
    if (document.readyState === 'complete') drop();
    else window.addEventListener('load', drop);
  }

  // Header border on scroll
  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Active nav pill based on section in view (home only)
  function initNavSpy() {
    var links = document.querySelectorAll('[data-spy]');
    if (!links.length) return;
    var map = {};
    links.forEach(function (l) {
      var id = l.getAttribute('data-spy');
      var sec = document.getElementById(id);
      if (sec) map[id] = { link: l, sec: sec };
    });
    var ids = Object.keys(map);
    function update() {
      var pos = window.scrollY + window.innerHeight * 0.32;
      var current = ids[0];
      ids.forEach(function (id) {
        if (map[id].sec.offsetTop <= pos) current = id;
      });
      ids.forEach(function (id) {
        map[id].link.classList.toggle('active', id === current);
      });
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  // Subtle parallax tilt on project cards (pointer fine only)
  function initCardTilt() {
    if (!window.matchMedia('(pointer:fine)').matches) return;
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          'translateY(-10px) perspective(1200px) rotateX(' +
          (-py * 2.2).toFixed(2) + 'deg) rotateY(' +
          (px * 2.6).toFixed(2) + 'deg)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });
  }

  function init() {
    initReveal();
    initHeader();
    initNavSpy();
    initCardTilt();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
