(function () {
  'use strict';

  // Numéro WhatsApp principal (format international, chiffres uniquement)
  var WHATSAPP = '243825451103';

  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(el.getAttribute('data-wa'));
    el.target = '_blank';
    el.rel = 'noopener';
  });

  var toggle = document.querySelector('.nav__toggle');
  var links = document.getElementById('nav-links');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  var nav = document.querySelector('.nav');
  var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 20); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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

  document.getElementById('year').textContent = new Date().getFullYear();
})();
