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
    menuEl.innerHTML = (window.MUBASE_MENU || []).filter(function (c) { return c.group === group; }).map(function (c, i) {
      return '<article class="menu__cat" style="--i:' + i + '"><h3>' + escapeHtml(c.cat) + '</h3><ul>' +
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

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Titre du héros : apparition mot par mot
  var h1 = document.querySelector('.hero h1');
  if (h1 && !reduceMotion) {
    var wi = 0;
    (function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 1) { split(n); return; }
        if (n.nodeType !== 3 || !n.textContent.trim()) return;
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var w = document.createElement('span');
          w.className = 'w';
          w.innerHTML = '<span style="--i:' + (wi++) + '">' + escapeHtml(part) + '</span>';
          frag.appendChild(w);
        });
        node.replaceChild(frag, n);
      });
    })(h1);
  }
  if (h1) h1.classList.add('is-split');

  // Cascade : les éléments d'une grille apparaissent l'un après l'autre
  document.querySelectorAll('.pricing.reveal, .tiles.reveal, .strip.reveal').forEach(function (group) {
    group.classList.remove('reveal');
    Array.prototype.forEach.call(group.children, function (child) {
      child.classList.add('reveal');
      if (group.classList.contains('strip')) child.classList.add('reveal--img');
    });
  });
  document.querySelectorAll('.promo img, .map').forEach(function (el) { el.classList.add('reveal', 'reveal--img'); });
  document.querySelectorAll('.services, .pricing, .tiles, .strip, .events, .gallery').forEach(function (group) {
    var i = 0;
    Array.prototype.forEach.call(group.children, function (child) {
      if (child.classList.contains('reveal')) child.style.setProperty('--d', (i++ * 110) + 'ms');
    });
  });

  // Apparition au défilement
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    // Les images masquées par clip-path n'ont pas de surface visible : on observe leur parent
    var watched = [];
    function show(el) {
      el.classList.add('is-visible');
      setTimeout(function () {
        el.classList.remove('reveal', 'reveal--img', 'is-visible');
        el.style.removeProperty('--d');
      }, (parseInt(el.style.getPropertyValue('--d'), 10) || 0) + 1500);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        watched.forEach(function (pair) { if (pair[0] === en.target) show(pair[1]); });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) {
      var target = el.classList.contains('reveal--img') ? el.parentElement : el;
      watched.push([target, el]);
      io.observe(target);
    });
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

  // Compteurs animés
  function fmtCount(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = +el.getAttribute('data-count');
    var suffix = el.getAttribute('data-suffix') || '';
    var start = null;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / 1800, 1);
      el.textContent = fmtCount(Math.round(target * (1 - Math.pow(1 - p, 4)))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { cio.unobserve(en.target); setTimeout(function () { runCounter(en.target); }, 900); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { el.textContent = '0' + (el.getAttribute('data-suffix') || ''); cio.observe(el); });
  }

  // Barre de progression, menu qui se cache en descendant, parallaxe du héros
  var progress = document.querySelector('.progress');
  var heroMedia = document.querySelector('.hero__media');
  var lastY = window.scrollY;
  var ticking = false;
  function onFrame() {
    ticking = false;
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    if (!links.classList.contains('is-open')) nav.classList.toggle('is-hidden', y > lastY && y > 500);
    lastY = y;
    if (heroMedia && !reduceMotion && y < window.innerHeight * 1.2) heroMedia.style.translate = '0 ' + (y * -0.12).toFixed(1) + 'px';
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
  }, { passive: true });
  onFrame();

  if (finePointer && !reduceMotion) {
    // Halo qui suit la souris dans le héros
    var hero = document.querySelector('.hero');
    var glow = document.querySelector('.hero__glow');
    if (hero && glow) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        glow.style.setProperty('--hx', (e.clientX - r.left) + 'px');
        glow.style.setProperty('--hy', (e.clientY - r.top) + 'px');
      });
    }

    // Cartes : inclinaison 3D et reflet qui suit la souris
    document.querySelectorAll('.svc, .tiles li, .event').forEach(function (card) {
      card.classList.add('fx-card');
      var tilt = !card.classList.contains('event');
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (x * 100) + '%');
        card.style.setProperty('--my', (y * 100) + '%');
        if (tilt) {
          card.classList.add('is-tilting');
          card.style.transform = 'perspective(800px) rotateX(' + ((0.5 - y) * 8).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 10).toFixed(2) + 'deg) translateY(-4px)';
        }
      });
      card.addEventListener('pointerleave', function () {
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });

    // Boutons magnétiques
    document.querySelectorAll('.hero__cta .btn, .btn--red, .social-cta .btn').forEach(function (btn) {
      btn.classList.add('is-magnetic');
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.translate = ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px';
      });
      btn.addEventListener('pointerleave', function () { btn.style.translate = ''; });
    });

    // Photos du héros : légère parallaxe à la souris
    if (heroMedia && hero) {
      var imgs = heroMedia.querySelectorAll('.hero__img');
      hero.addEventListener('pointermove', function (e) {
        var cx = e.clientX / window.innerWidth - 0.5;
        var cy = e.clientY / window.innerHeight - 0.5;
        imgs.forEach(function (img, i) {
          var depth = [18, 30, 24][i] || 20;
          img.style.marginLeft = (cx * depth).toFixed(1) + 'px';
          img.style.marginTop = (cy * depth).toFixed(1) + 'px';
        });
      });
    }
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
