/* =========================================================================
   Kiki Noviandi — Portfolio (versi SPA, Vue.js 3)
   Memakai data & stylesheet yang sama dengan versi utama:
     ../data/content.js, ../data/projects.js, ../assets/css/style.css
   Rute: #/p/<slug>/<nomor> membuka dialog project (tombol Back menutupnya).
   ========================================================================= */
(function () {
  'use strict';

  var Vue = window.Vue;
  var createApp = Vue.createApp, reactive = Vue.reactive, ref = Vue.ref, computed = Vue.computed,
    watch = Vue.watch, onMounted = Vue.onMounted, onBeforeUnmount = Vue.onBeforeUnmount, nextTick = Vue.nextTick;

  var C = window.PORTFOLIO_CONTENT;
  var P = window.PORTFOLIO_PROJECTS;
  var BASE = '../';
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- state global ---------- */
  var store = reactive({
    lang: root.lang === 'id' ? 'id' : 'en',
    filter: 'all',
    viewer: { slug: null, index: 0, pushed: false, opener: null }
  });

  function L(obj) { return obj && typeof obj === 'object' ? (obj[store.lang] || obj.id || obj.en || '') : (obj || ''); }
  function t(key) {
    var s = (C.ui[store.lang] && C.ui[store.lang][key]) || C.ui.en[key] || '';
    return s.replace(/\{(\w+)\}/g, function (_, k) { return P.stats[k] != null ? P.stats[k] : ''; });
  }
  function asset(p) { return p ? BASE + p : ''; }
  function catLabel(key) {
    var c = C.categories.filter(function (x) { return x.key === key; })[0];
    return c ? L(c.label) : t('nav.architecture');
  }
  function moduleBySlug(slug) { return P.modules.filter(function (m) { return m.slug === slug; })[0] || null; }
  function pad(n) { return String(n).padStart(2, '0'); }

  watch(function () { return store.lang; }, function (l) {
    root.lang = l;
    document.title = t('metaTitle');
    try { localStorage.setItem('lang', l); } catch (e) {}
  });

  /* ---------- router mini untuk dialog project ---------- */
  var ROUTE = /^#\/p\/([\w-]+)(?:\/(\d+))?$/;
  function readRoute() {
    var m = ROUTE.exec(location.hash);
    if (m && moduleBySlug(m[1])) {
      var mod = moduleBySlug(m[1]);
      store.viewer.slug = m[1];
      store.viewer.index = Math.min(Math.max((parseInt(m[2], 10) || 1) - 1, 0), mod.assets.length - 1);
    } else {
      store.viewer.slug = null;
      store.viewer.pushed = false;
    }
  }
  function openProject(slug, index, opener) {
    store.viewer.opener = opener || document.activeElement;
    var url = '#/p/' + slug + '/' + ((index || 0) + 1);
    if (!store.viewer.slug) { history.pushState({ viewer: true }, '', url); store.viewer.pushed = true; }
    else history.replaceState(history.state, '', url);
    readRoute();
  }
  function goTo(i) {
    var m = moduleBySlug(store.viewer.slug); if (!m) return;
    var n = m.assets.length;
    store.viewer.index = (i + n) % n;
    history.replaceState(history.state, '', '#/p/' + m.slug + '/' + (store.viewer.index + 1));
  }
  function closeProject() {
    if (store.viewer.pushed) { history.back(); return; } // popstate akan menutup dialog
    history.replaceState(null, '', location.pathname + location.search);
    readRoute();
  }
  window.addEventListener('popstate', readRoute);
  window.addEventListener('hashchange', readRoute);

  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---------- directive: reveal saat di-scroll ---------- */
  var revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); revealIO.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  var vReveal = {
    mounted: function (el, binding) {
      el.setAttribute('data-reveal', '');
      if (binding.value) el.style.setProperty('--d', binding.value + 's');
      if (revealIO && !reduceMotion) revealIO.observe(el); else el.classList.add('is-visible');
    },
    unmounted: function (el) { if (revealIO) revealIO.unobserve(el); }
  };

  /* ---------- komponen ---------- */
  var AppIcon = {
    props: { name: String, fill: Boolean },
    template: '<svg class="icon" :class="{ fill: fill }" aria-hidden="true"><use :href="\'#i-\' + name"/></svg>'
  };

  var SiteNav = {
    setup: function () {
      var scrolled = ref(false), open = ref(false), active = ref('');
      var links = ['expertise', 'projects', 'architecture', 'experience', 'certifications', 'contact'];
      var keys = { expertise: 'nav.expertise', projects: 'nav.projects', architecture: 'nav.architecture', experience: 'nav.experience', certifications: 'nav.certs', contact: 'nav.contact' };
      var spy;
      function onScroll() { scrolled.value = window.scrollY > 24; }
      function onKey(e) { if (e.key === 'Escape') open.value = false; }
      onMounted(function () {
        window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
        document.addEventListener('keydown', onKey);
        if ('IntersectionObserver' in window) {
          spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) { if (en.isIntersecting) active.value = en.target.id; });
          }, { rootMargin: '-45% 0px -50% 0px' });
          links.forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
        }
      });
      onBeforeUnmount(function () { window.removeEventListener('scroll', onScroll); document.removeEventListener('keydown', onKey); if (spy) spy.disconnect(); });
      function go(id) { open.value = false; scrollToId(id); }
      return { store: store, scrolled: scrolled, open: open, active: active, links: links, keys: keys, go: go, cv: asset(C.profile.cv) };
    },
    template:
      '<header class="nav" :class="{ \'is-scrolled\': scrolled, \'is-open\': open }">' +
        '<div class="container nav-inner">' +
          '<a class="brand" href="#" aria-label="Kiki Noviandi" @click.prevent="go(\'top\')"><span class="brand-mark">K</span><span class="brand-name">Kiki Noviandi</span></a>' +
          '<nav aria-label="Primary"><ul class="nav-links" id="nav-links">' +
            '<li v-for="id in links" :key="id"><a :href="\'#\' + id" :class="{ \'is-active\': active === id }" @click.prevent="go(id)">{{ t(keys[id]) }}</a></li>' +
          '</ul></nav>' +
          '<div class="nav-actions">' +
            '<div class="lang-toggle" role="group" :aria-label="t(\'nav.lang\')" :data-lang="store.lang">' +
              '<span class="pill" aria-hidden="true"></span>' +
              '<button type="button" lang="id" :aria-pressed="store.lang === \'id\'" @click="store.lang = \'id\'">ID</button>' +
              '<button type="button" lang="en" :aria-pressed="store.lang === \'en\'" @click="store.lang = \'en\'">EN</button>' +
            '</div>' +
            '<a class="btn btn-ghost btn-sm nav-cv" :href="cv" download><app-icon name="download" class="icon-down"/><span>{{ t(\'nav.cv\') }}</span></a>' +
            '<button class="icon-btn menu-toggle" type="button" :aria-expanded="open" aria-controls="nav-links" :aria-label="t(\'nav.menu\')" @click="open = !open">' +
              '<span class="bars" aria-hidden="true"><span></span><span></span><span></span></span></button>' +
          '</div>' +
        '</div>' +
      '</header>'
  };

  var HeroSection = {
    setup: function () {
      var stack = ref(null);
      var stats = [
        { n: 15, plus: true, key: 'stat.years' },
        { n: P.stats.apps, key: 'stat.apps' },
        { n: 7, key: 'stat.llm' },
        { n: C.certifications.length, key: 'stat.certs' }
      ];
      var shown = reactive(stats.map(function (s) { return s.n; }));
      var raf = null;
      function onMove(e) {
        if (!finePointer || reduceMotion || raf || !stack.value) return;
        raf = requestAnimationFrame(function () {
          var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
          stack.value.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
          stack.value.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg');
          raf = null;
        });
      }
      function onLeave() { if (stack.value) { stack.value.style.setProperty('--ry', '0deg'); stack.value.style.setProperty('--rx', '0deg'); } }
      onMounted(function () {
        if (reduceMotion) return;
        var t0 = null;
        function step(ts) {
          if (t0 === null) t0 = ts;
          var p = Math.min((ts - t0) / 1400, 1), e = 1 - Math.pow(1 - p, 4);
          stats.forEach(function (s, i) { shown[i] = Math.round(s.n * e); });
          if (p < 1) requestAnimationFrame(step);
        }
        setTimeout(function () { requestAnimationFrame(step); }, 650);
        // pengaman bila frame animasi tertahan (mis. tab di latar belakang)
        setTimeout(function () { t0 = -Infinity; stats.forEach(function (s, i) { shown[i] = s.n; }); }, 2500);
      });
      return {
        stack: stack, stats: stats, shown: shown, onMove: onMove, onLeave: onLeave,
        cv: asset(C.profile.cv), location: C.profile.location,
        go: function () { scrollToId('projects'); },
        shots: [
          { src: asset('projects/single-sign-on/web/single-sign-on-02-ringkasan-sso-dan-akses.webp'), label: 'portal / sso', cls: 'w1' },
          { src: asset('projects/hris/web/hris-01-dashboard-hris.webp'), label: 'portal / hris', cls: 'w2' },
          { src: asset('projects/threeway-matching/web/threeway-matching-04-pencocokan-dokumen-ocr.webp'), label: 'three-way-matching / ocr', cls: 'w3' }
        ]
      };
    },
    template:
      '<section class="hero" id="top" @pointermove="onMove" @pointerleave="onLeave">' +
        '<div class="container hero-grid">' +
          '<div class="hero-copy">' +
            '<span class="hero-badge" data-hero style="--d:.05s"><span class="pulse"></span>{{ location }}</span>' +
            '<p class="hero-hello" data-hero style="--d:.15s">{{ t(\'hero.hello\') }}</p>' +
            '<h1 class="display hero-name" data-hero style="--d:.25s"><span class="line">Kiki</span><span class="line"><em>Noviandi</em></span></h1>' +
            '<p class="hero-role" data-hero style="--d:.4s">{{ t(\'hero.role\') }}</p>' +
            '<p class="hero-lead" data-hero style="--d:.5s">{{ t(\'hero.lead\') }}</p>' +
            '<div class="hero-ctas" data-hero style="--d:.6s">' +
              '<a class="btn btn-primary" href="#projects" @click.prevent="go"><span>{{ t(\'hero.ctaProjects\') }}</span><app-icon name="arrow-right" class="icon-arrow"/></a>' +
              '<a class="btn btn-ghost" :href="cv" download><app-icon name="download" class="icon-down"/><span>{{ t(\'hero.ctaCv\') }}</span></a>' +
            '</div>' +
            '<div class="hero-stats" data-hero style="--d:.75s">' +
              '<div class="stat" v-for="(s, i) in stats" :key="s.key"><div class="stat-num">{{ shown[i] }}<sup v-if="s.plus">+</sup></div><div class="stat-label">{{ t(s.key) }}</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="hero-visual" data-hero style="--d:.35s" aria-hidden="true">' +
            '<div class="stack" ref="stack">' +
              '<div v-for="s in shots" :key="s.cls" class="window" :class="s.cls"><div class="window-bar"><i></i><i></i><i></i><span>{{ s.label }}</span></div>' +
              '<img :src="s.src" alt="" width="1600" height="900" decoding="async"></div>' +
            '</div>' +
            '<div class="float-chip c1"><span class="dot"></span>LLM · <b>RAG</b></div>' +
            '<div class="float-chip c2"><b>OCR</b> → SAP B1</div>' +
            '<div class="float-chip c3">SSO · <b>OAuth2</b></div>' +
          '</div>' +
        '</div>' +
        '<span class="scroll-cue" aria-hidden="true"><span>{{ t(\'hero.scroll\') }}</span><span class="rail"></span></span>' +
      '</section>'
  };

  var MarqueeStrip = {
    setup: function () { return { items: C.marquee.concat(C.marquee) }; },
    template: '<div class="marquee" aria-hidden="true"><div class="marquee-track"><span class="marquee-item" v-for="(x, i) in items" :key="i">{{ x }}</span></div></div>'
  };

  var SectionHead = {
    props: { num: String, eyebrow: String, title: String, lead: String, stacked: Boolean },
    template:
      '<div class="section-head" :class="{ stacked: stacked }">' +
        '<div v-reveal><span class="eyebrow"><span class="num">{{ num }}</span><span>{{ eyebrow }}</span></span>' +
        '<h2 class="section-title" v-html="title"></h2></div>' +
        '<p v-if="lead" class="section-lead" v-reveal="0.1">{{ lead }}</p>' +
      '</div>'
  };

  function spotlight(e) {
    if (!finePointer) return;
    var r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    e.currentTarget.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }

  var SkillsSection = {
    setup: function () { return { skills: C.skills, spotlight: spotlight, icons: { spark: 'spark', code: 'code', shield: 'shield', server: 'server' } }; },
    template:
      '<section class="section" id="expertise"><div class="container">' +
        '<section-head num="01" :eyebrow="t(\'skills.eyebrow\')" :title="t(\'skills.title\')" :lead="t(\'skills.lead\')"/>' +
        '<div class="skills">' +
          '<article v-for="(s, i) in skills" :key="i" class="skill-card" v-reveal="(i % 2) * 0.1" @pointermove="spotlight">' +
            '<span class="glow" aria-hidden="true"></span>' +
            '<div class="skill-top"><span class="skill-icon"><app-icon :name="icons[s.icon]"/></span><span class="skill-index">0{{ i + 1 }} / 0{{ skills.length }}</span></div>' +
            '<h3>{{ L(s.title) }}</h3><p>{{ L(s.text) }}</p>' +
            '<div class="chips"><span class="chip" v-for="c in s.chips" :key="c">{{ c }}</span></div>' +
          '</article>' +
        '</div>' +
      '</div></section>'
  };

  var ProjectCard = {
    props: { module: Object, hidden: Boolean, delay: Number },
    emits: ['open'],
    setup: function (props) {
      var active = ref(0), timer = null, el = ref(null);
      // animasi masuk ulang setiap filter berubah
      watch(function () { return store.filter; }, function () {
        var node = el.value;
        if (!node || props.hidden) return;
        node.classList.remove('is-entering'); void node.offsetWidth;
        node.classList.add('is-visible', 'is-entering');
      }, { flush: 'post' });
      function enter() {
        if (!finePointer || reduceMotion || props.module.previews.length < 2) return;
        clearInterval(timer);
        timer = setInterval(function () { active.value = (active.value + 1) % props.module.previews.length; }, 1300);
      }
      function leave() { clearInterval(timer); active.value = 0; }
      onBeforeUnmount(function () { clearInterval(timer); });
      return { el: el, active: active, enter: enter, leave: leave, spotlight: spotlight, asset: asset, catLabel: catLabel };
    },
    template:
      '<button ref="el" type="button" class="project-card" :class="{ \'is-wide\': module.wide, \'is-hidden\': hidden }" v-reveal="delay"' +
        ' @click="$emit(\'open\', module.slug, $event.currentTarget)" @mouseenter="enter" @mouseleave="leave" @pointermove="spotlight">' +
        '<span class="glow" aria-hidden="true"></span>' +
        '<span class="project-media">' +
          '<img v-for="(src, k) in module.previews" :key="src" :src="asset(src)" :alt="k === 0 ? L(module.name) : \'\'" width="640" height="360" loading="lazy" decoding="async" :class="{ \'is-active\': k === active }">' +
          '<span class="media-badges">' +
            '<span v-if="module.videoCount" class="badge badge-accent"><app-icon name="play" fill/>{{ t(\'projects.demo\') }}</span><span v-else></span>' +
            '<span v-if="module.featured" class="badge"><app-icon name="star"/>{{ t(\'projects.featured\') }}</span>' +
          '</span>' +
          '<span v-if="module.previews.length > 1" class="preview-dots" aria-hidden="true"><i v-for="(p, k) in module.previews" :key="k" :class="{ \'is-active\': k === active }"></i></span>' +
        '</span>' +
        '<span class="project-body">' +
          '<span class="project-cat">{{ catLabel(module.category) }}</span>' +
          '<span class="project-title">{{ L(module.name) }}</span>' +
          '<span class="project-summary">{{ L(module.summary) }}</span>' +
          '<span class="chips"><span class="chip" v-for="tg in module.tags.slice(0, 3)" :key="tg">{{ tg }}</span></span>' +
          '<span class="project-foot"><span class="project-meta">' +
            '<span v-if="module.videoCount"><app-icon name="play"/>{{ module.videoCount }}</span>' +
            '<span><app-icon name="image"/>{{ module.imageCount }} {{ t(\'projects.shots\') }}</span></span>' +
            '<span class="project-go" aria-hidden="true"><app-icon name="arrow-right"/></span>' +
          '</span>' +
        '</span>' +
        '<span class="sr-only">{{ t(\'projects.open\') }}</span>' +
      '</button>'
  };

  var ProjectsSection = {
    components: { ProjectCard: ProjectCard },
    setup: function () {
      var modules = P.modules.filter(function (m) { return m.category !== 'architecture'; });
      var filters = computed(function () {
        return C.categories.map(function (c) {
          var n = c.key === 'all' ? modules.length : modules.filter(function (m) { return m.category === c.key; }).length;
          return { key: c.key, label: L(c.label), count: pad(n), n: n };
        }).filter(function (f) { return f.n > 0; });
      });
      function setFilter(k) { store.filter = k; }
      return { store: store, modules: modules, filters: filters, setFilter: setFilter, open: openProject };
    },
    template:
      '<section class="section" id="projects"><div class="container">' +
        '<section-head num="02" :eyebrow="t(\'projects.eyebrow\')" :title="t(\'projects.title\')" :lead="t(\'projects.lead\')"/>' +
        '<div class="filters" role="group" v-reveal>' +
          '<button v-for="f in filters" :key="f.key" type="button" class="filter" :aria-pressed="store.filter === f.key" @click="setFilter(f.key)">{{ f.label }}<span class="count">{{ f.count }}</span></button>' +
        '</div>' +
        '<div class="projects-grid" :data-filter="store.filter">' +
          '<project-card v-for="(m, i) in modules" :key="m.slug" :module="m" :delay="(i % 3) * 0.08"' +
            ' :hidden="store.filter !== \'all\' && m.category !== store.filter" @open="(slug, el) => open(slug, 0, el)"/>' +
        '</div>' +
        '<p class="projects-note"><app-icon name="info"/><span>{{ t(\'projects.note\') }}</span></p>' +
      '</div></section>'
  };

  var ArchitectureSection = {
    setup: function () {
      var m = P.modules.filter(function (x) { return x.category === 'architecture'; })[0];
      return {
        integrations: C.integrations, img: m ? asset(m.coverWeb) : '',
        open: function (e) { if (m) openProject(m.slug, 0, e.currentTarget); }
      };
    },
    template:
      '<section class="section" id="architecture"><div class="container arch">' +
        '<div v-reveal><span class="eyebrow"><span class="num">03</span><span>{{ t(\'arch.eyebrow\') }}</span></span>' +
          '<h2 class="section-title" v-html="t(\'arch.title\')"></h2>' +
          '<p class="section-lead">{{ t(\'arch.lead\') }}</p>' +
          '<ul class="integrations"><li class="integration" v-for="x in integrations" :key="x.name"><strong>{{ x.name }}</strong><span class="via">{{ x.via }}</span><span>{{ L(x.text) }}</span></li></ul>' +
        '</div>' +
        '<button type="button" class="arch-figure" v-reveal="0.15" @click="open">' +
          '<span class="arch-figure-clip"><img :src="img" alt="Integration architecture diagram" width="1600" height="900" loading="lazy" decoding="async"></span>' +
          '<span class="zoom"><app-icon name="expand"/><span>{{ t(\'arch.open\') }}</span></span>' +
        '</button>' +
      '</div></section>'
  };

  var ExperienceSection = {
    setup: function () { return { jobs: C.experience, edu: C.education }; },
    template:
      '<section class="section" id="experience"><div class="container">' +
        '<section-head num="04" :eyebrow="t(\'exp.eyebrow\')" :title="t(\'exp.title\')" stacked/>' +
        '<ol class="timeline">' +
          '<li v-for="(j, i) in jobs" :key="j.company" class="job" :class="{ \'is-current\': j.current }" v-reveal="Math.min(i, 2) * 0.06">' +
            '<span class="job-dot" aria-hidden="true"></span>' +
            '<div class="job-period">{{ L(j.period) }}</div>' +
            '<div class="job-body"><div class="job-head"><h3 class="job-company">{{ j.company }}</h3>' +
              '<span v-if="j.current" class="job-now"><span class="pulse"></span>{{ t(\'exp.now\') }}</span></div>' +
              '<p class="job-role">{{ j.role }} <span>· {{ L(j.industry) }}</span></p>' +
              '<ul class="job-points"><li v-for="p in L(j.points)" :key="p">{{ p }}</li></ul></div>' +
          '</li>' +
        '</ol>' +
        '<div class="education card-surface" v-reveal>' +
          '<span class="skill-icon"><app-icon name="cap"/></span>' +
          '<div><span class="label">{{ t(\'exp.education\') }}</span><strong>{{ L(edu.degree) }}</strong><span class="meta">{{ edu.school }}</span></div>' +
          '<span class="year">{{ edu.year }}</span>' +
        '</div>' +
      '</div></section>'
  };

  var CertsSection = {
    setup: function () { return { certs: C.certifications }; },
    template:
      '<section class="section" id="certifications"><div class="container">' +
        '<section-head num="05" :eyebrow="t(\'certs.eyebrow\')" :title="t(\'certs.title\')" stacked/>' +
        '<ul class="certs">' +
          '<li v-for="(c, i) in certs" :key="i" class="cert card-surface" v-reveal="i * 0.06">' +
            '<span class="skill-icon"><app-icon name="award"/></span>' +
            '<h3>{{ L(c.title) }}</h3><span v-if="c.note" class="note">{{ L(c.note) }}</span>' +
            '<span class="foot"><span>BNSP</span><b>{{ c.year }}</b></span>' +
          '</li>' +
        '</ul>' +
        '<div class="cert-issuer" v-reveal><span>{{ t(\'certs.issuer\') }}</span><span><b>{{ t(\'certs.languages\') }}</b> — {{ t(\'certs.langList\') }}</span></div>' +
      '</div></section>'
  };

  var ContactSection = {
    setup: function () {
      var copied = ref(false);
      function copy() {
        var done = function () { copied.value = true; setTimeout(function () { copied.value = false; }, 1800); };
        if (navigator.clipboard) navigator.clipboard.writeText(C.profile.email).then(done, function () {}); else done();
      }
      return { p: C.profile, cv: asset(C.profile.cv), copied: copied, copy: copy };
    },
    template:
      '<section class="section contact" id="contact"><div class="container"><div class="contact-panel" v-reveal>' +
        '<span class="eyebrow"><span class="num">06</span><span>{{ t(\'contact.eyebrow\') }}</span></span>' +
        '<h2 class="contact-title" v-html="t(\'contact.title\')"></h2>' +
        '<p class="contact-lead">{{ t(\'contact.lead\') }}</p>' +
        '<div class="contact-email"><a :href="\'mailto:\' + p.email">{{ p.email }}</a>' +
          '<button type="button" class="copy" @click="copy"><app-icon :name="copied ? \'check\' : \'copy\'"/><span>{{ copied ? t(\'contact.copied\') : t(\'contact.copy\') }}</span></button></div>' +
        '<div class="contact-links">' +
          '<a class="btn btn-primary" :href="\'mailto:\' + p.email"><app-icon name="mail"/><span>{{ t(\'contact.email\') }}</span></a>' +
          '<a class="btn btn-ghost" :href="p.linkedin" target="_blank" rel="noopener"><app-icon name="linkedin"/>LinkedIn</a>' +
          '<a class="btn btn-ghost" :href="p.github" target="_blank" rel="noopener"><app-icon name="github"/>GitHub</a>' +
          '<a class="btn btn-ghost" :href="cv" download><app-icon name="download" class="icon-down"/><span>{{ t(\'nav.cv\') }}</span></a>' +
        '</div>' +
      '</div></div></section>'
  };

  var SiteFooter = {
    setup: function () { return { year: new Date().getFullYear(), top: function () { scrollToId('top'); } }; },
    template:
      '<footer class="footer"><div class="container footer-inner">' +
        '<span>© {{ year }} Kiki Noviandi · {{ t(\'footer.builtVue\') }}</span>' +
        '<span class="footer-links">' +
          '<a href="../"><span>{{ t(\'footer.altBack\') }}</span><app-icon name="arrow-up-right"/></a>' +
          '<a href="#top" @click.prevent="top"><span>{{ t(\'footer.top\') }}</span><app-icon name="arrow-up"/></a>' +
        '</span>' +
      '</div></footer>'
  };

  var ProjectViewer = {
    setup: function () {
      var dlg = ref(null), stage = ref(null), strip = ref(null), video = ref(null);
      var closing = ref(false), loaded = ref(false), tick = ref(0);
      var mod = computed(function () { return moduleBySlug(store.viewer.slug); });
      var lastMod = ref(null);
      watch(mod, function (m) { if (m) lastMod.value = m; });
      var m = computed(function () { return mod.value || lastMod.value; });
      var a = computed(function () { return m.value ? m.value.assets[store.viewer.index] : null; });
      var total = computed(function () { return m.value ? m.value.assets.length : 0; });

      function show() {
        var d = dlg.value; if (!d || d.open) return;
        closing.value = false;
        if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
        document.body.classList.add('is-locked');
        nextTick(function () { var b = d.querySelector('.js-close'); if (b) b.focus(); });
      }
      function hide() {
        var d = dlg.value; if (!d || !d.open) return;
        if (video.value) video.value.pause();
        if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
        document.body.classList.remove('is-locked');
        var finish = function () {
          closing.value = false;
          if (typeof d.close === 'function') d.close(); else d.removeAttribute('open');
          lastMod.value = null;
          var o = store.viewer.opener;
          if (o && document.contains(o)) o.focus({ preventScroll: true });
        };
        if (reduceMotion) return finish();
        closing.value = true;
        setTimeout(finish, 280);
      }
      watch(function () { return store.viewer.slug; }, function (s) { if (s) show(); else hide(); });

      // tiap ganti aset: reset loader, scroll filmstrip, autoplay video, preload tetangga
      watch(function () { return [store.viewer.slug, store.viewer.index]; }, function () {
        if (!m.value) return;
        loaded.value = false; tick.value++;
        nextTick(function () {
          var s = strip.value, b = s && s.querySelector('.is-active');
          if (b) s.scrollTo({ left: b.offsetLeft - s.clientWidth / 2 + b.clientWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
          if (video.value && !reduceMotion) { var p = video.value.play(); if (p && p.catch) p.catch(function () {}); }
        });
        var n = total.value, i = store.viewer.index;
        [i + 1, i - 1].forEach(function (k) { var nb = m.value.assets[(k + n) % n]; if (nb && nb.web) { var im = new Image(); im.src = asset(nb.web); } });
      }, { immediate: true });

      function onKey(e) {
        if (e.target.tagName === 'VIDEO' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); goTo(store.viewer.index + 1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(store.viewer.index - 1); }
      }
      function onCancel(e) { e.preventDefault(); closeProject(); }
      function onBackdrop(e) { if (e.target === dlg.value || e.target.classList.contains('viewer-shell')) closeProject(); }
      function fullscreen() {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (stage.value && stage.value.requestFullscreen) stage.value.requestFullscreen().catch(function () {});
      }
      var x0 = null, y0 = null;
      function touchStart(e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }
      function touchEnd(e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(store.viewer.index + (dx < 0 ? 1 : -1));
        x0 = null;
      }
      onMounted(function () { if (store.viewer.slug) show(); });

      return {
        store: store, dlg: dlg, stage: stage, strip: strip, video: video, closing: closing, loaded: loaded, tick: tick,
        m: m, a: a, total: total, pad: pad, asset: asset, catLabel: catLabel, reduceMotion: reduceMotion,
        go: goTo, close: closeProject, onKey: onKey, onCancel: onCancel, onBackdrop: onBackdrop,
        fullscreen: fullscreen, touchStart: touchStart, touchEnd: touchEnd
      };
    },
    template:
      '<dialog ref="dlg" class="viewer" :class="{ \'is-closing\': closing }" aria-labelledby="viewer-title" @cancel="onCancel" @click="onBackdrop" @keydown="onKey">' +
        '<div class="viewer-shell" v-if="m && a">' +
          '<div class="viewer-stage" ref="stage" @touchstart.passive="touchStart" @touchend="touchEnd">' +
            '<div class="viewer-bar">' +
              '<span class="badge viewer-type"><app-icon :name="a.type === \'video\' ? \'play\' : \'image\'" :fill="a.type === \'video\'"/>{{ a.type === \'video\' ? t(\'dlg.video\') : t(\'dlg.image\') }}</span>' +
              '<span class="viewer-counter"><b>{{ pad(store.viewer.index + 1) }}</b> / {{ pad(total) }}</span>' +
              '<a class="icon-btn" :href="asset(a.src)" target="_blank" rel="noopener" :aria-label="t(\'dlg.original\')" :title="t(\'dlg.original\')"><app-icon name="external"/></a>' +
              '<button class="icon-btn" type="button" :aria-label="t(\'dlg.fullscreen\')" :title="t(\'dlg.fullscreen\')" @click="fullscreen"><app-icon name="expand"/></button>' +
              '<button class="icon-btn js-close" type="button" :aria-label="t(\'dlg.close\')" :title="t(\'dlg.close\')" @click="close"><app-icon name="close"/></button>' +
            '</div>' +
            '<div class="viewer-media" :key="tick">' +
              '<video v-if="a.type === \'video\'" ref="video" controls playsinline preload="metadata" :poster="asset(a.poster)" :src="asset(a.src)" :aria-label="L(a.title)"></video>' +
              '<template v-else><span v-if="!loaded" class="spinner" aria-hidden="true"></span>' +
              '<img :src="asset(a.web)" :alt="L(a.title)" decoding="async" :style="{ opacity: loaded ? \'\' : 0 }" @load="loaded = true"></template>' +
            '</div>' +
            '<template v-if="total > 1">' +
              '<button class="icon-btn viewer-nav prev" type="button" :aria-label="t(\'dlg.prev\')" @click="go(store.viewer.index - 1)"><app-icon name="chevron-left"/></button>' +
              '<button class="icon-btn viewer-nav next" type="button" :aria-label="t(\'dlg.next\')" @click="go(store.viewer.index + 1)"><app-icon name="chevron-right"/></button>' +
            '</template>' +
          '</div>' +
          '<div v-if="total > 1" class="viewer-strip" ref="strip">' +
            '<button v-for="(x, i) in m.assets" :key="x.src" type="button" :class="{ \'is-active\': i === store.viewer.index }" :aria-current="i === store.viewer.index ? \'true\' : null"' +
              ' :aria-label="(i + 1) + \'. \' + L(x.title)" @click="go(i)">' +
              '<img :src="asset(x.thumb)" alt="" loading="lazy" decoding="async">' +
              '<span v-if="x.type === \'video\'" class="play"><app-icon name="play" fill/></span>' +
            '</button>' +
          '</div>' +
          '<aside class="viewer-info">' +
            '<span class="project-cat">{{ catLabel(m.category) }}</span>' +
            '<h2 class="viewer-title" id="viewer-title">{{ L(m.name) }}</h2>' +
            '<p class="viewer-summary">{{ L(m.summary) }}</p>' +
            '<div class="chips"><span class="chip chip-accent" v-for="tg in m.tags" :key="tg">{{ tg }}</span></div>' +
            '<div class="viewer-asset is-changing" :key="\'a\' + tick" aria-live="polite">' +
              '<span class="label">{{ a.type === \'video\' ? t(\'dlg.video\') : t(\'dlg.image\') }} · {{ store.viewer.index + 1 }}/{{ total }}</span>' +
              '<h3>{{ L(a.title) }}</h3><p>{{ L(a.caption) }}</p>' +
              '<div class="viewer-progress"><span :style="{ width: ((store.viewer.index + 1) / total * 100) + \'%\' }"></span></div>' +
            '</div>' +
            '<p class="viewer-hint">{{ t(\'dlg.hint\') }}</p>' +
          '</aside>' +
        '</div>' +
      '</dialog>'
  };

  /* ---------- app ---------- */
  var App = {
    components: {
      SiteNav: SiteNav, HeroSection: HeroSection, MarqueeStrip: MarqueeStrip, SkillsSection: SkillsSection,
      ProjectsSection: ProjectsSection, ArchitectureSection: ArchitectureSection, ExperienceSection: ExperienceSection,
      CertsSection: CertsSection, ContactSection: ContactSection, SiteFooter: SiteFooter, ProjectViewer: ProjectViewer
    },
    setup: function () {
      onMounted(function () {
        document.title = t('metaTitle');
        setTimeout(function () { root.classList.add('is-ready'); }, 30);
      });
      return {};
    },
    template:
      '<a class="skip-link" href="#main">{{ t(\'skip\') }}</a>' +
      '<site-nav/>' +
      '<main id="main"><hero-section/><marquee-strip/><skills-section/><projects-section/>' +
      '<architecture-section/><experience-section/><certs-section/><contact-section/></main>' +
      '<site-footer/><project-viewer/>'
  };

  readRoute();
  var app = createApp(App);
  app.config.globalProperties.t = t;
  app.config.globalProperties.L = L;
  app.component('AppIcon', AppIcon);
  app.component('SectionHead', SectionHead);
  app.directive('reveal', vReveal);
  app.mount('#app');
})();
