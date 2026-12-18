/* =========================================================================
   Kiki Noviandi — Portfolio (versi HTML + jQuery)
   Data: window.PORTFOLIO_CONTENT (data/content.js)
         window.PORTFOLIO_PROJECTS (data/projects.js, dari Excel)
   ========================================================================= */
(function ($) {
  'use strict';

  var C = window.PORTFOLIO_CONTENT;
  var P = window.PORTFOLIO_PROJECTS;
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var lang = root.lang === 'id' ? 'id' : 'en';
  var activeFilter = 'all';
  var SKILL_ICONS = { spark: 'i-spark', code: 'i-code', shield: 'i-shield', server: 'i-server' };

  var gridModules = P.modules.filter(function (m) { return m.category !== 'architecture'; });
  var archModule = P.modules.filter(function (m) { return m.category === 'architecture'; })[0];

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function L(obj) { return obj && typeof obj === 'object' ? (obj[lang] || obj.id || obj.en || '') : (obj || ''); }
  function t(key) {
    var s = (C.ui[lang] && C.ui[lang][key]) || C.ui.en[key] || '';
    return s.replace(/\{(\w+)\}/g, function (_, k) { return P.stats[k] != null ? P.stats[k] : ''; });
  }
  function icon(id, cls) { return '<svg class="icon ' + (cls || '') + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function catLabel(key) {
    var c = C.categories.filter(function (x) { return x.key === key; })[0];
    return c ? L(c.label) : (archModule && key === 'architecture' ? t('nav.architecture') : key);
  }

  /* ---------- i18n ---------- */
  function applyI18n() {
    root.lang = lang;
    document.title = t('metaTitle');
    $('[data-i18n]').each(function () {
      var v = t(this.getAttribute('data-i18n'));
      if (/<[a-z]/i.test(v)) this.innerHTML = v; else this.textContent = v;
    });
    $('[data-i18n-attr]').each(function () {
      var el = this;
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var p = pair.split(':');
        el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    $('.lang-toggle').attr('data-lang', lang).find('button').each(function () {
      this.setAttribute('aria-pressed', String(this.getAttribute('data-lang') === lang));
    });
    renderSkills(); renderIntegrations(); renderFilters(); renderProjects(); renderTimeline(); renderCerts();
    if (viewer.isOpen) viewer.renderAll();
    observeReveal();
  }

  function setLang(l) {
    if (l === lang) return;
    lang = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
    applyI18n();
  }

  /* ---------- renderers ---------- */
  function renderMarquee() {
    var items = C.marquee.map(function (x) { return '<span class="marquee-item">' + esc(x) + '</span>'; }).join('');
    $('#marquee').html(items + items);
  }

  function renderSkills() {
    $('#skills').html(C.skills.map(function (s, i) {
      return '<article class="skill-card" data-reveal style="--d:' + (i % 2) * 0.1 + 's">' +
        '<span class="glow" aria-hidden="true"></span>' +
        '<div class="skill-top"><span class="skill-icon">' + icon(SKILL_ICONS[s.icon]) + '</span>' +
        '<span class="skill-index">0' + (i + 1) + ' / 0' + C.skills.length + '</span></div>' +
        '<h3>' + esc(L(s.title)) + '</h3><p>' + esc(L(s.text)) + '</p>' +
        '<div class="chips">' + s.chips.map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join('') + '</div>' +
        '</article>';
    }).join(''));
  }

  function renderIntegrations() {
    $('#integrations').html(C.integrations.map(function (x) {
      return '<li class="integration"><strong>' + esc(x.name) + '</strong><span class="via">' + esc(x.via) + '</span><span>' + esc(L(x.text)) + '</span></li>';
    }).join(''));
  }

  function renderFilters() {
    $('#filters').html(C.categories.map(function (c) {
      var n = c.key === 'all' ? gridModules.length : gridModules.filter(function (m) { return m.category === c.key; }).length;
      if (!n) return '';
      return '<button type="button" class="filter" data-filter="' + c.key + '" aria-pressed="' + (c.key === activeFilter) + '">' +
        esc(L(c.label)) + '<span class="count">' + (n < 10 ? '0' : '') + n + '</span></button>';
    }).join(''));
  }

  function renderProjects() {
    $('#projects-grid').attr('data-filter', activeFilter).html(gridModules.map(function (m, i) {
      var hidden = activeFilter !== 'all' && m.category !== activeFilter;
      var imgs = m.previews.map(function (src, k) {
        return '<img src="' + esc(src) + '" alt="' + (k === 0 ? esc(L(m.name)) : '') + '" width="640" height="360" loading="lazy" decoding="async"' + (k === 0 ? ' class="is-active"' : '') + '>';
      }).join('');
      var dots = m.previews.length > 1 ? '<span class="preview-dots" aria-hidden="true">' + m.previews.map(function (_, k) { return '<i' + (k === 0 ? ' class="is-active"' : '') + '></i>'; }).join('') + '</span>' : '';
      return '<button type="button" class="project-card' + (m.wide ? ' is-wide' : '') + (hidden ? ' is-hidden' : '') + '" data-slug="' + esc(m.slug) + '" data-category="' + m.category + '" data-reveal style="--d:' + (i % 3) * 0.08 + 's">' +
        '<span class="glow" aria-hidden="true"></span>' +
        '<span class="project-media">' + imgs +
        '<span class="media-badges">' +
          (m.videoCount ? '<span class="badge badge-accent">' + icon('i-play', 'fill') + esc(t('projects.demo')) + '</span>' : '<span></span>') +
          (m.featured ? '<span class="badge">' + icon('i-star') + esc(t('projects.featured')) + '</span>' : '') +
        '</span>' + dots + '</span>' +
        '<span class="project-body">' +
          '<span class="project-cat">' + esc(catLabel(m.category)) + '</span>' +
          '<span class="project-title">' + esc(L(m.name)) + '</span>' +
          '<span class="project-summary">' + esc(L(m.summary)) + '</span>' +
          '<span class="chips">' + m.tags.slice(0, 3).map(function (tg) { return '<span class="chip">' + esc(tg) + '</span>'; }).join('') + '</span>' +
          '<span class="project-foot"><span class="project-meta">' +
            (m.videoCount ? '<span>' + icon('i-play') + m.videoCount + '</span>' : '') +
            '<span>' + icon('i-image') + m.imageCount + ' ' + esc(t('projects.shots')) + '</span></span>' +
            '<span class="project-go" aria-hidden="true">' + icon('i-arrow-right') + '</span>' +
          '</span>' +
        '</span>' +
        '<span class="sr-only">' + esc(t('projects.open')) + '</span>' +
      '</button>';
    }).join(''));
  }

  function renderTimeline() {
    $('#timeline').html(C.experience.map(function (j, i) {
      return '<li class="job' + (j.current ? ' is-current' : '') + '" data-reveal style="--d:' + Math.min(i, 2) * 0.06 + 's">' +
        '<span class="job-dot" aria-hidden="true"></span>' +
        '<div class="job-period">' + esc(L(j.period)) + '</div>' +
        '<div class="job-body"><div class="job-head"><h3 class="job-company">' + esc(j.company) + '</h3>' +
        (j.current ? '<span class="job-now"><span class="pulse"></span>' + esc(t('exp.now')) + '</span>' : '') + '</div>' +
        '<p class="job-role">' + esc(j.role) + ' <span>· ' + esc(L(j.industry)) + '</span></p>' +
        '<ul class="job-points">' + L(j.points).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div></li>';
    }).join(''));
    var e = C.education;
    $('#education').html('<span class="skill-icon">' + icon('i-cap') + '</span><div><span class="label">' + esc(t('exp.education')) + '</span>' +
      '<strong>' + esc(L(e.degree)) + '</strong><span class="meta">' + esc(e.school) + '</span></div><span class="year">' + esc(e.year) + '</span>');
  }

  function renderCerts() {
    $('#certs').html(C.certifications.map(function (c, i) {
      return '<li class="cert card-surface" data-reveal style="--d:' + i * 0.06 + 's">' +
        '<span class="skill-icon">' + icon('i-award') + '</span>' +
        '<h3>' + esc(L(c.title)) + '</h3>' + (c.note ? '<span class="note">' + esc(L(c.note)) + '</span>' : '') +
        '<span class="foot"><span>BNSP</span><b>' + esc(c.year) + '</b></span></li>';
    }).join(''));
  }

  /* ---------- project filter & card interactions ---------- */
  $(document).on('click', '.filter', function () {
    var f = $(this).data('filter');
    if (f === activeFilter) return;
    activeFilter = f;
    $('#projects-grid').attr('data-filter', f);
    $('.filter').attr('aria-pressed', 'false');
    $(this).attr('aria-pressed', 'true');
    $('.project-card').each(function (i) {
      var show = f === 'all' || this.getAttribute('data-category') === f;
      var $c = $(this).toggleClass('is-hidden', !show).removeClass('is-entering');
      if (show) { this.offsetWidth; $c.addClass('is-visible is-entering').css('animation-delay', (i % 6) * 0.05 + 's'); }
    });
  });

  $(document).on('click', '.project-card', function () { viewer.open($(this).data('slug'), 0, this); });

  if (finePointer) {
    // sorotan cahaya mengikuti kursor
    $(document).on('pointermove', '.project-card, .skill-card', function (e) {
      var r = this.getBoundingClientRect();
      this.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      this.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    // thumbnail berganti otomatis saat kartu di-hover
    var cycleTimer = null;
    $(document).on('mouseenter', '.project-card', function () {
      var $imgs = $(this).find('.project-media img'), $dots = $(this).find('.preview-dots i'), k = 0;
      if ($imgs.length < 2 || reduceMotion) return;
      clearInterval(cycleTimer);
      cycleTimer = setInterval(function () {
        k = (k + 1) % $imgs.length;
        $imgs.removeClass('is-active').eq(k).addClass('is-active');
        $dots.removeClass('is-active').eq(k).addClass('is-active');
      }, 1300);
    }).on('mouseleave', '.project-card', function () {
      clearInterval(cycleTimer);
      $(this).find('.project-media img').removeClass('is-active').first().addClass('is-active');
      $(this).find('.preview-dots i').removeClass('is-active').first().addClass('is-active');
    });
  }

  /* ---------- viewer dialog ---------- */
  var viewer = {
    el: document.getElementById('viewer'),
    isOpen: false, module: null, index: 0, opener: null,

    open: function (slug, index, opener) {
      var m = P.modules.filter(function (x) { return x.slug === slug; })[0];
      if (!m) return;
      this.module = m;
      this.index = Math.max(0, Math.min(index || 0, m.assets.length - 1));
      this.opener = opener || document.activeElement;
      this.renderAll();
      if (!this.isOpen) {
        this.el.classList.remove('is-closing');
        if (typeof this.el.showModal === 'function') this.el.showModal(); else this.el.setAttribute('open', '');
        this.isOpen = true;
        document.body.classList.add('is-locked');
        $('#viewer-close').trigger('focus');
      }
    },

    close: function () {
      if (!this.isOpen) return;
      var self = this;
      this.pauseVideo();
      if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
      this.isOpen = false;
      document.body.classList.remove('is-locked');
      history.replaceState(null, '', location.pathname + location.search);
      var finish = function () {
        self.el.classList.remove('is-closing');
        if (self.el.open) { if (typeof self.el.close === 'function') self.el.close(); else self.el.removeAttribute('open'); }
        $('#viewer-media').empty();
        if (self.opener && document.contains(self.opener)) self.opener.focus({ preventScroll: true });
      };
      if (reduceMotion) return finish();
      this.el.classList.add('is-closing');
      setTimeout(finish, 280);
    },

    renderAll: function () {
      var m = this.module;
      $('#viewer-cat').text(catLabel(m.category));
      $('#viewer-title').text(L(m.name));
      $('#viewer-summary').text(L(m.summary));
      $('#viewer-tags').html(m.tags.map(function (tg) { return '<span class="chip chip-accent">' + esc(tg) + '</span>'; }).join(''));
      $('#viewer-strip').html(m.assets.length > 1 ? m.assets.map(function (a, i) {
        return '<button type="button" data-index="' + i + '" aria-label="' + esc((i + 1) + '. ' + L(a.title)) + '">' +
          '<img src="' + esc(a.thumb) + '" alt="" loading="lazy" decoding="async">' +
          (a.type === 'video' ? '<span class="play">' + icon('i-play', 'fill') + '</span>' : '') + '</button>';
      }).join('') : '').toggle(m.assets.length > 1);
      $('#viewer-prev, #viewer-next').toggle(m.assets.length > 1);
      this.show(this.index, true);
    },

    show: function (i, force) {
      var m = this.module, n = m.assets.length;
      i = (i + n) % n;
      if (i === this.index && !force) return;
      this.pauseVideo();
      this.index = i;
      var a = m.assets[i], $media = $('#viewer-media');

      if (a.type === 'video') {
        $media.html('<video controls playsinline preload="metadata" poster="' + esc(a.poster) + '" src="' + esc(a.src) + '" aria-label="' + esc(L(a.title)) + '"></video>');
        var v = $media.find('video')[0];
        if (!reduceMotion) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      } else {
        $media.html('<span class="spinner" aria-hidden="true"></span><img src="' + esc(a.web) + '" alt="' + esc(L(a.title)) + '" decoding="async">');
        var $img = $media.find('img');
        $img.css('opacity', 0).on('load', function () { $media.find('.spinner').remove(); $img.css('opacity', ''); });
        if ($img[0].complete) $img.trigger('load');
      }

      $('#viewer-type').html(a.type === 'video' ? icon('i-play', 'fill') + esc(t('dlg.video')) : icon('i-image') + esc(t('dlg.image')));
      $('#viewer-counter').html('<b>' + String(i + 1).padStart(2, '0') + '</b> / ' + String(n).padStart(2, '0'));
      $('#viewer-original').attr('href', a.src);
      $('#viewer-asset-label').text((a.type === 'video' ? t('dlg.video') : t('dlg.image')) + ' · ' + (i + 1) + '/' + n);
      $('#viewer-asset-title').text(L(a.title));
      $('#viewer-asset-caption').text(L(a.caption));
      $('#viewer-progress').css('width', ((i + 1) / n * 100) + '%');
      var $asset = $('#viewer-asset').removeClass('is-changing'); $asset[0].offsetWidth; $asset.addClass('is-changing');

      var $btn = $('#viewer-strip button').removeClass('is-active').removeAttr('aria-current').eq(i).addClass('is-active').attr('aria-current', 'true');
      if ($btn.length) {
        var strip = $('#viewer-strip')[0], b = $btn[0];
        strip.scrollTo({ left: b.offsetLeft - strip.clientWidth / 2 + b.clientWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
      history.replaceState(null, '', '#p/' + m.slug + '/' + (i + 1));

      // muat gambar tetangga lebih dulu agar navigasi terasa instan
      [i + 1, i - 1].forEach(function (k) {
        var nb = m.assets[(k + n) % n];
        if (nb && nb.web) { var im = new Image(); im.src = nb.web; }
      });
    },

    pauseVideo: function () { var v = $('#viewer-media video')[0]; if (v) v.pause(); }
  };

  $('#viewer-close').on('click', function () { viewer.close(); });
  $('#viewer-prev').on('click', function () { viewer.show(viewer.index - 1); });
  $('#viewer-next').on('click', function () { viewer.show(viewer.index + 1); });
  $('#viewer-strip').on('click', 'button', function () { viewer.show(+$(this).data('index')); });
  $('#viewer-fs').on('click', function () {
    var stage = document.getElementById('viewer-stage');
    if (document.fullscreenElement) document.exitFullscreen();
    else if (stage.requestFullscreen) stage.requestFullscreen().catch(function () {});
  });
  $(viewer.el).on('cancel', function (e) { e.preventDefault(); viewer.close(); })
    .on('click', function (e) { if (e.target === viewer.el || $(e.target).hasClass('viewer-shell')) viewer.close(); })
    .on('keydown', function (e) {
      if (e.target.tagName === 'VIDEO' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); viewer.show(viewer.index + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); viewer.show(viewer.index - 1); }
    });
  // swipe di layar sentuh
  (function () {
    var x0 = null, y0 = null;
    $('#viewer-stage').on('touchstart', function (e) { var p = e.originalEvent.touches[0]; x0 = p.clientX; y0 = p.clientY; })
      .on('touchend', function (e) {
        if (x0 === null) return;
        var p = e.originalEvent.changedTouches[0], dx = p.clientX - x0, dy = p.clientY - y0;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) viewer.show(viewer.index + (dx < 0 ? 1 : -1));
        x0 = null;
      });
  })();

  $('#arch-open').on('click', function () { if (archModule) viewer.open(archModule.slug, 0, this); });

  function openFromHash() {
    var m = /^#p\/([\w-]+)(?:\/(\d+))?$/.exec(location.hash);
    if (m) viewer.open(m[1], (parseInt(m[2], 10) || 1) - 1);
  }
  $(window).on('hashchange', openFromHash);

  /* ---------- navigation ---------- */
  var $nav = $('#nav');
  function onScroll() { $nav.toggleClass('is-scrolled', window.scrollY > 24); }
  $(window).on('scroll', onScroll);
  onScroll();

  $('.menu-toggle').on('click', function () {
    var open = !$nav.hasClass('is-open');
    $nav.toggleClass('is-open', open);
    $(this).attr('aria-expanded', String(open));
  });
  $('#nav-links a').on('click', function () { $nav.removeClass('is-open'); $('.menu-toggle').attr('aria-expanded', 'false'); });
  $(document).on('keydown', function (e) { if (e.key === 'Escape' && $nav.hasClass('is-open')) $('.menu-toggle').trigger('click'); });

  $('.lang-toggle').on('click', 'button', function () { setLang($(this).data('lang')); });

  if ('IntersectionObserver' in window) {
    var links = {};
    $('#nav-links a').each(function () { links[this.getAttribute('href').slice(1)] = this; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          $('#nav-links a').removeClass('is-active');
          $(links[en.target.id]).addClass('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $('main section[id]').each(function () { spy.observe(this); });
  }

  /* ---------- reveal on scroll ---------- */
  var revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); revealObserver.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;

  function observeReveal() {
    $('[data-reveal]:not(.is-visible)').each(function () {
      if (revealObserver && !reduceMotion) revealObserver.observe(this); else this.classList.add('is-visible');
    });
  }

  /* ---------- hero: counters & parallax ---------- */
  function countUp() {
    $('[data-count]').each(function () {
      // angka asli sudah ada di HTML; animasi hanya berjalan bila browser merender frame
      var el = this, end = +el.getAttribute('data-count'), t0 = null, dur = 1400;
      el.textContent = end;
      if (reduceMotion) return;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(end * e);
        if (p < 1) requestAnimationFrame(step); else el.textContent = end;
      }
      setTimeout(function () { requestAnimationFrame(step); }, 650);
      setTimeout(function () { t0 = -Infinity; el.textContent = end; }, 2500); // pengaman bila frame tertahan
    });
  }

  if (finePointer && !reduceMotion) {
    var stack = document.getElementById('hero-stack'), raf = null;
    $('.hero').on('pointermove', function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
        stack.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
        stack.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg');
        raf = null;
      });
    }).on('pointerleave', function () { stack.style.setProperty('--ry', '0deg'); stack.style.setProperty('--rx', '0deg'); });
  }

  /* ---------- contact ---------- */
  $('#copy-email').on('click', function () {
    var $b = $(this), email = C.profile.email;
    var done = function () {
      $b.find('use').attr('href', '#i-check'); $b.find('span').text(t('contact.copied'));
      setTimeout(function () { $b.find('use').attr('href', '#i-copy'); $b.find('span').text(t('contact.copy')); }, 1800);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(done, function () {}); else done();
  });

  /* ---------- init ---------- */
  $('#year').text(new Date().getFullYear());
  $('#stat-apps').attr('data-count', P.stats.apps).text(P.stats.apps);
  renderMarquee();
  applyI18n();
  setTimeout(function () { root.classList.add('is-ready'); countUp(); }, 30);
  openFromHash();
})(jQuery);
