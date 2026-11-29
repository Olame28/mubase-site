(function () {
  'use strict';

  // Numéro WhatsApp principal (format international, chiffres uniquement)
  var WHATSAPP = '243979373663';

  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(el.getAttribute('data-wa'));
    el.target = '_blank';
    el.rel = 'noopener';
  });

  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav__toggle');
  var links = document.getElementById('nav-links');
  function setMenu(open) {
    links.classList.toggle('is-open', open);
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  toggle.addEventListener('click', function () { setMenu(!links.classList.contains('is-open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 20); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Événements : masquer automatiquement ceux dont la date est passée
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var events = document.querySelectorAll('.event[data-until]');
  var upcoming = 0;
  events.forEach(function (ev) {
    var end = new Date(ev.getAttribute('data-until') + 'T23:59:59');
    if (end < today) ev.hidden = true; else upcoming++;
  });
  var empty = document.querySelector('.events__empty');
  if (empty && events.length && !upcoming) empty.hidden = false;

  function fmtPrice(p) {
    if (p.fc) return p.fc.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ') + ' FC';
    return (p.usd % 1 === 0 ? p.usd : p.usd.toFixed(2).replace('.', ',')) + ' $';
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var menuEl = document.getElementById('menu');
  function renderMenu(group) {
    menuEl.innerHTML = (window.MUBASE_MENU || []).filter(function (c) { return c.group === group; }).map(function (c) {
      return '<article class="menu__cat"><h3>' + escapeHtml(c.cat) + '</h3><ul>' +
        c.items.map(function (it) {
          return '<li><div><span class="menu__name">' + escapeHtml(it[0]) + '</span>' +
            (it[2] ? '<small>' + escapeHtml(it[2]) + '</small>' : '') +
            '</div><span class="menu__dots" aria-hidden="true"></span><span class="menu__price">' + fmtPrice(it[1]) + '</span></li>';
        }).join('') + '</ul>' + (c.note ? '<p class="menu__note">' + escapeHtml(c.note) + '</p>' : '') + '</article>';
    }).join('');
  }

  document.querySelectorAll('.menu-tabs .tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.menu-tabs .tab').forEach(function (t) {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      renderMenu(tab.getAttribute('data-group'));
    });
  });
  renderMenu('food');

  // Apparition au défilement
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Lien actif dans la navigation
  var navLinks = Array.prototype.slice.call(links.querySelectorAll('a[href^="#"]:not(.btn)'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec) spy.observe(sec);
    });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
