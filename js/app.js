/* Barefoot Travel — 100% Static Interactive App (Vanilla JS, Zero Dependencies) */
(function () {
  'use strict';

  var DATA = window.BAREFOOT_DATA;
  if (!DATA) return;

  var STORAGE_LANG = 'barefoot_travel_lang';
  var STORAGE_TOURS = 'barefoot_travel_tours_v3';
  var STORAGE_REVIEWS = 'barefoot_travel_reviews';

  /* ---------- SVG Icon Library (Crisp Lucide-style paths) ---------- */
  var ICONS = {
    menu: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    messageCircle: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    arrowDownRight: '<line x1="7" y1="7" x2="17" y2="17"/><polyline points="17 7 17 17 7 17"/>',
    arrowUpRight: '<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3" fill="currentColor" stroke="none"/>',
    expand: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    chevronLeft: '<polyline points="15 18 9 12 15 6"/>',
    chevronRight: '<polyline points="9 18 15 12 9 6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  };

  function icon(name, cls) {
    var path = ICONS[name] || '';
    return (
      '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      path +
      '</svg>'
    );
  }

  function starIcon(filled, cls) {
    return (
      '<svg class="icon ' + (cls || 'icon-sm') + ' ' + (filled ? 'star-filled' : 'star-empty') +
      '" viewBox="0 0 24 24" fill="' + (filled ? 'currentColor' : 'none') +
      '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      ICONS.star +
      '</svg>'
    );
  }

  /* ---------- Safety Helpers ---------- */
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    var str = String(url == null ? '' : url).trim();
    if (!str) return '';
    if (/^(\.\/|\/|https?:\/\/|mailto:)/i.test(str)) {
      return escapeHtml(str);
    }
    return '';
  }

  function buildWhatsAppUrl(message) {
    var base = 'https://wa.me/' + DATA.siteConfig.whatsappNumber;
    return base + '?text=' + encodeURIComponent(message || '');
  }

  function defaultWaMessage(lang) {
    return lang === 'es'
      ? '¡Hola Barefoot Travel! Me gustaría consultar información y disponibilidad sobre sus tours y traslados en Guanacaste.'
      : 'Hi Barefoot Travel! I would love to ask about availability and details for your tours and transfers in Guanacaste.';
  }

  function readStorage(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Ignore quota/privacy errors
    }
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function locText(obj, lang) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.en || obj.es || '';
  }

  /* ---------- App State ---------- */
  function loadInitialLang() {
    try {
      var stored = window.localStorage.getItem(STORAGE_LANG);
      return stored === 'es' || stored === 'en' ? stored : 'en';
    } catch (_err) {
      return 'en';
    }
  }

  function loadInitialTours() {
    var saved = readStorage(STORAGE_TOURS, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return deepClone(DATA.defaultTours);
  }

  function loadInitialReviews() {
    var saved = readStorage(STORAGE_REVIEWS, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return deepClone(DATA.defaultReviews);
  }

  var state = {
    lang: loadInitialLang(),
    tours: loadInitialTours(),
    hasCustomTours: Array.isArray(readStorage(STORAGE_TOURS, null)),
    reviews: loadInitialReviews(),
    heroIndex: 0,
    galleryFilter: 'all',
    tourFilter: 'all',
    faqOpenId: DATA.faqItems[0] ? DATA.faqItems[0].id : null,
    mobileMenuOpen: false,
    lightboxIndex: null,
    activeTourId: null,
    activeTourImageIdx: 0,
    managerOpen: false,
    editingTourId: null,
    reviewModalOpen: false,
    reviewRating: 5,
    reviewError: '',
    showOriginalMap: {},
    contactSubmitted: false,
    contactWaUrl: '',
    contactError: '',
    contactDraft: {
      name: '',
      email: '',
      tour: 'custom',
      date: '',
      guests: '2',
      message: '',
    },
  };

  var heroTimer = null;
  var scrollInitialized = false;

  /* ---------- Helpers for Categories & Copy ---------- */
  function t() {
    return DATA.copy[state.lang] || DATA.copy.en;
  }

  function categoryLabel(catId) {
    var cats = t().experiences.categories;
    return cats[catId] ? cats[catId].title : catId;
  }

  function getFilteredGallery() {
    if (state.galleryFilter === 'all') return DATA.galleryItems;
    return DATA.galleryItems.filter(function (item) {
      return item.category === state.galleryFilter;
    });
  }

  function getFilteredTours() {
    if (state.tourFilter === 'all') return state.tours;
    return state.tours.filter(function (tour) {
      return tour.category === state.tourFilter;
    });
  }

  function findTour(id) {
    for (var i = 0; i < state.tours.length; i++) {
      if (state.tours[i].id === id) return state.tours[i];
    }
    return null;
  }

  function syncBodyLock() {
    var locked =
      state.mobileMenuOpen ||
      state.lightboxIndex !== null ||
      state.activeTourId !== null ||
      state.managerOpen ||
      state.reviewModalOpen;
    document.body.classList.toggle('no-scroll', locked);
  }

  /* ---------- Render Helpers ---------- */
  function renderLangToggle(extraClass) {
    return (
      '<div class="lang-toggle ' + (extraClass || '') + '" role="group" aria-label="' + escapeHtml(t().nav.language) + '">' +
      '<button type="button" class="lang-btn ' + (state.lang === 'en' ? 'is-active' : '') + '" data-action="set-lang" data-lang="en">EN</button>' +
      '<button type="button" class="lang-btn ' + (state.lang === 'es' ? 'is-active' : '') + '" data-action="set-lang" data-lang="es">ES</button>' +
      '</div>'
    );
  }

  function renderHeader() {
    var c = t();
    var navItems = [
      { href: '#home', label: c.nav.home },
      { href: '#experiences', label: c.nav.experiences },
      { href: '#gallery', label: c.nav.gallery },
      { href: '#about', label: c.nav.about },
      { href: '#reviews', label: c.nav.reviews },
      { href: '#faq', label: c.nav.faq },
      { href: '#contact', label: c.nav.contact },
    ];
    var waUrl = safeUrl(buildWhatsAppUrl(defaultWaMessage(state.lang)));

    return (
      '<header id="site-header" class="site-header' + (window.scrollY > 40 ? ' is-scrolled' : '') + '">' +
      '<div class="container nav-inner">' +
      '<a href="#home" class="brand-link">' +
      '<span class="brand-mark-wrap"><img src="' + safeUrl(DATA.siteConfig.logoMark) + '" alt="Barefoot Travel" class="brand-mark" width="28" height="28" /></span>' +
      '<span class="brand-wordmark">Barefoot Travel</span>' +
      '</a>' +
      '<nav class="nav-links" aria-label="Main navigation">' +
      navItems.map(function (item) {
        return '<a href="' + item.href + '" class="nav-link">' + escapeHtml(item.label) + '</a>';
      }).join('') +
      '</nav>' +
      '<div class="nav-actions">' +
      '<div class="nav-lang-wrap">' + renderLangToggle('nav-lang') + '</div>' +
      '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm nav-wa-btn">' +
      icon('messageCircle', 'icon-sm') + '<span>' + escapeHtml(c.nav.whatsapp) + '</span></a>' +
      '<button type="button" class="mobile-menu-btn" data-action="open-menu" aria-label="Open menu">' +
      icon('menu', 'icon-xl') + '</button>' +
      '</div></div></header>'
    );
  }

  function renderHero() {
    var c = t();
    var waUrl = safeUrl(buildWhatsAppUrl(defaultWaMessage(state.lang)));
    return (
      '<section id="home" class="hero">' +
      '<div class="hero-slides">' +
      DATA.heroScenes.map(function (scene, idx) {
        return (
          '<img src="' + safeUrl(scene.image) + '" alt="' + escapeHtml(scene.alt) +
          '" data-scene="' + escapeHtml(scene.id) + '" class="hero-slide-img' +
          (idx === state.heroIndex ? ' is-active' : '') + '" />'
        );
      }).join('') +
      '<div class="hero-scrim"></div></div>' +
      '<div class="container hero-content">' +
      '<div class="hero-main">' +
      '<p class="hero-kicker">' + escapeHtml(DATA.siteConfig.locationKicker) + '</p>' +
      '<h1 class="hero-headline">' + escapeHtml(c.hero.headline) + '</h1>' +
      '<p class="hero-subheadline">' + escapeHtml(c.hero.subheadline) + '</p>' +
      '<div class="hero-ctas">' +
      '<a href="#experiences" class="btn btn-white btn-lg">' + escapeHtml(c.hero.primaryCta) + icon('arrowDownRight') + '</a>' +
      '<a href="#contact" class="btn btn-outline-light btn-lg">' + escapeHtml(c.hero.secondaryCta) + '</a>' +
      '</div></div>' +
      '<div class="hero-footer">' +
      '<p class="hero-tag">' + escapeHtml(c.hero.secondaryTag) + '</p>' +
      '<div class="hero-scenes" role="tablist" aria-label="Hero scenes">' +
      c.hero.scenes.map(function (sc, idx) {
        return (
          '<button type="button" class="hero-scene-btn' + (idx === state.heroIndex ? ' is-active' : '') +
          '" data-action="set-hero" data-index="' + idx + '" role="tab" aria-selected="' +
          (idx === state.heroIndex ? 'true' : 'false') + '">' +
          '<div class="hero-scene-bar"></div>' +
          '<div class="hero-scene-label">' + escapeHtml(sc.label) + '</div>' +
          '<div class="hero-scene-caption">' + escapeHtml(sc.caption) + '</div>' +
          '</button>'
        );
      }).join('') +
      '</div></div></div>' +
      '<a href="' + waUrl + '" class="sr-only">WhatsApp Barefoot Travel</a>' +
      '</section>'
    );
  }

  function renderGallery() {
    var c = t();
    var filters = ['all', 'beaches', 'volcanoes', 'rainforest', 'culture', 'moments'];
    var items = getFilteredGallery();

    return (
      '<section id="gallery" class="section section-sand">' +
      '<div class="container">' +
      '<div class="section-header">' +
      '<div class="section-header-main">' +
      '<p class="eyebrow">' + escapeHtml(c.gallery.eyebrow) + '</p>' +
      '<h2 class="section-title">' + escapeHtml(c.gallery.title) + '</h2>' +
      '</div>' +
      '<div class="section-header-side">' +
      '<p class="section-subtitle">' + escapeHtml(c.gallery.subtitle) + '</p>' +
      '</div></div>' +
      '<div class="filter-bar no-scrollbar" role="tablist" aria-label="Gallery filters">' +
      filters.map(function (f) {
        return (
          '<button type="button" class="filter-pill' + (state.galleryFilter === f ? ' is-active' : '') +
          '" data-action="gallery-filter" data-filter="' + f + '" role="tab" aria-selected="' +
          (state.galleryFilter === f ? 'true' : 'false') + '">' +
          escapeHtml(c.gallery.filters[f]) + '</button>'
        );
      }).join('') +
      '</div>' +
      '<div class="gallery-grid">' +
      items.map(function (item, idx) {
        var spanClass = '';
        if (state.galleryFilter === 'all') {
          if (idx === 0) spanClass = ' is-hero-tile';
          else if (idx === 2 || idx === 5) spanClass = ' is-tall';
          else if (idx === 7 || idx === 13) spanClass = ' is-wide';
        }
        var mediaHtml =
          item.type === 'video'
            ? '<video src="' + safeUrl(item.src) + '" poster="' + safeUrl(item.poster) +
              '" muted loop playsinline preload="metadata" class="gallery-video"></video>'
            : '<img src="' + safeUrl(item.src) + '" alt="' + escapeHtml(locText(item.title, state.lang)) +
              '" loading="lazy" />';
        var badgeHtml =
          item.type === 'video'
            ? '<span class="gallery-play-badge" aria-label="' + escapeHtml(c.gallery.videoLabel) + '">' + icon('play', 'icon-sm') + '</span>'
            : '<span class="gallery-expand-badge" aria-hidden="true">' + icon('expand', 'icon-sm') + '</span>';

        return (
          '<button type="button" class="gallery-tile' + spanClass + '" data-action="open-lightbox" data-index="' + idx + '">' +
          mediaHtml +
          '<div class="gallery-tile-scrim"></div>' +
          badgeHtml +
          '<div class="gallery-tile-caption">' +
          '<p class="gallery-tile-loc">' + escapeHtml(locText(item.location, state.lang)) + '</p>' +
          '<h3 class="gallery-tile-title">' + escapeHtml(locText(item.title, state.lang)) + '</h3>' +
          '</div></button>'
        );
      }).join('') +
      '</div></div></section>'
    );
  }

  function renderExperiences() {
    var c = t();
    return (
      '<section id="experiences" class="section section-sand">' +
      '<div class="container">' +
      '<div class="section-header">' +
      '<div class="section-header-main">' +
      '<p class="eyebrow eyebrow-palm">' + escapeHtml(c.experiences.eyebrow) + '</p>' +
      '<h2 class="section-title">' + escapeHtml(c.experiences.title) + '</h2>' +
      '</div>' +
      '<div class="section-header-side">' +
      '<p class="section-subtitle">' + escapeHtml(c.experiences.subtitle) + '</p>' +
      '</div></div>' +
      '<div class="experiences-grid">' +
      DATA.categoryCards.map(function (card, idx) {
        var meta = c.experiences.categories[card.id];
        var isLarge = idx < 2;
        var isActive = state.tourFilter === card.id;
        return (
          '<button type="button" class="exp-card' + (isLarge ? ' is-large' : '') + (isActive ? ' is-active' : '') +
          '" data-action="select-experience" data-category="' + escapeHtml(card.id) + '">' +
          '<img src="' + safeUrl(card.image) + '" alt="' + escapeHtml(meta.title) + '" loading="lazy" />' +
          '<div class="exp-card-scrim"></div>' +
          '<div class="exp-card-inner">' +
          '<div class="exp-card-top">' +
          '<span class="exp-num tabular-nums">0' + (idx + 1) + '</span>' +
          '<span class="exp-arrow">' + icon('arrowUpRight') + '</span>' +
          '</div>' +
          '<div>' +
          '<h3 class="exp-title">' + escapeHtml(meta.title) + '</h3>' +
          '<p class="exp-desc">' + escapeHtml(meta.description) + '</p>' +
          '</div></div></button>'
        );
      }).join('') +
      '</div></div></section>'
    );
  }

  function renderTours() {
    var c = t();
    var filtered = getFilteredTours();
    var filterKeys = ['all', 'nature', 'adventure', 'beaches', 'culture', 'international'];

    return (
      '<section id="tours" class="section section-ivory">' +
      '<div class="container">' +
      '<div class="section-header">' +
      '<div class="section-header-main">' +
      '<p class="eyebrow">' + escapeHtml(c.tours.eyebrow) + '</p>' +
      '<h2 class="section-title">' + escapeHtml(c.tours.title) + '</h2>' +
      '<p class="section-subtitle" style="margin-top:0.75rem;">' + escapeHtml(c.tours.subtitle) + '</p>' +
      '</div>' +
      '<div>' +
      '<button type="button" class="btn btn-outline-soft" data-action="open-manager">' +
      icon('sliders', 'icon-sm') + '<span>' + escapeHtml(c.tours.manageBtn) + '</span></button>' +
      '</div></div>' +
      '<div class="filter-bar no-scrollbar" role="tablist" aria-label="Tour category filters">' +
      filterKeys.map(function (key) {
        var label = key === 'all' ? c.tours.filterAll : c.experiences.categories[key].title;
        return (
          '<button type="button" class="filter-pill' + (state.tourFilter === key ? ' is-active' : '') +
          '" data-action="tour-filter" data-filter="' + key + '" role="tab" aria-selected="' +
          (state.tourFilter === key ? 'true' : 'false') + '">' +
          escapeHtml(label) + '</button>'
        );
      }).join('') +
      '</div>' +
      (filtered.length === 0
        ? '<div class="empty-state">' +
          '<p class="section-subtitle" style="margin-bottom:1rem;">' + escapeHtml(c.tours.emptyTitle) + '</p>' +
          '<button type="button" class="btn btn-ocean" data-action="tour-filter" data-filter="all">' +
          escapeHtml(c.tours.emptyAction) + '</button></div>'
        : '<div class="tours-grid">' +
          filtered.map(function (tour) {
            var title = locText(tour.title, state.lang);
            var imgSrc = (tour.images && tour.images[0]) || DATA.siteConfig.logoFull;
            var msg =
              state.lang === 'es'
                ? '¡Hola Barefoot Travel! Me interesa información y tarifas para: ' + title + '.'
                : 'Hi Barefoot Travel! I would like to ask about availability and pricing for: ' + title + '.';
            return (
              '<article class="tour-card">' +
              '<button type="button" class="tour-img-btn" data-action="open-tour" data-id="' + escapeHtml(tour.id) + '" aria-label="' + escapeHtml(title) + '">' +
              '<img src="' + safeUrl(imgSrc) + '" alt="' + escapeHtml(title) + '" loading="lazy" />' +
              '</button>' +
              '<div class="tour-body">' +
              '<p class="tour-meta-line">' + escapeHtml(categoryLabel(tour.category)) + ' · ' + escapeHtml(locText(tour.duration, state.lang)) + '</p>' +
              '<h3 class="tour-title">' + escapeHtml(title) + '</h3>' +
              '<p class="tour-desc">' + escapeHtml(locText(tour.shortDescription, state.lang)) + '</p>' +
              '<div class="tour-specs">' +
              '<div class="tour-spec-row">' + icon('clock', 'icon-sm') + '<span><strong>' + escapeHtml(c.tours.departureLabel) + ':</strong> ' + escapeHtml(locText(tour.departure, state.lang)) + '</span></div>' +
              '<div class="tour-spec-row">' + icon('compass', 'icon-sm') + '<span><strong>' + escapeHtml(c.tours.pricingLabel) + ':</strong> ' + escapeHtml(locText(tour.priceLabel, state.lang)) + '</span></div>' +
              '</div>' +
              '<div class="tour-actions">' +
              '<button type="button" class="btn btn-outline-dark btn-details" data-action="open-tour" data-id="' + escapeHtml(tour.id) + '">' + escapeHtml(c.tours.viewDetails) + '</button>' +
              '<a href="' + safeUrl(buildWhatsAppUrl(msg)) + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm" aria-label="' + escapeHtml(c.tours.inquireBtn + ' - ' + title) + '" title="' + escapeHtml(c.tours.inquireBtn) + '">' +
              icon('messageCircle', 'icon-sm') + '</a>' +
              '</div></div></article>'
            );
          }).join('') +
          '</div>') +
      '</div></section>'
    );
  }

  function renderReviews() {
    var c = t();
    return (
      '<section id="reviews" class="section section-ocean">' +
      '<div class="container">' +
      '<div class="section-header">' +
      '<div class="section-header-main">' +
      '<p class="eyebrow eyebrow-warm">' + escapeHtml(c.reviews.eyebrow) + '</p>' +
      '<h2 class="section-title section-title-light">' + escapeHtml(c.reviews.title) + '</h2>' +
      '<p class="section-subtitle section-subtitle-light" style="margin-top:0.75rem;">' + escapeHtml(c.reviews.subtitle) + '</p>' +
      '</div>' +
      '<div class="reviews-controls">' +
      '<div class="carousel-nav-group">' +
      '<button type="button" class="round-icon-btn" data-action="reviews-scroll" data-dir="prev" aria-label="Previous reviews">' + icon('chevronLeft') + '</button>' +
      '<button type="button" class="round-icon-btn" data-action="reviews-scroll" data-dir="next" aria-label="Next reviews">' + icon('chevronRight') + '</button>' +
      '</div>' +
      '<button type="button" class="btn btn-warm" data-action="open-review-modal">' + escapeHtml(c.reviews.leaveReviewBtn) + '</button>' +
      '</div></div>' +
      '<div id="reviews-track" class="reviews-track no-scrollbar">' +
      state.reviews.map(function (rev) {
        var showingOrig = Boolean(state.showOriginalMap[rev.id]);
        var hasTranslation = Boolean(rev.translatedQuote && rev.originalLanguage && rev.originalLanguage !== state.lang);
        var quoteText =
          showingOrig || !rev.translatedQuote
            ? rev.quote
            : locText(rev.translatedQuote, state.lang) || rev.quote;
        var starsHtml = '';
        for (var s = 1; s <= 5; s++) {
          starsHtml += starIcon(s <= (rev.rating || 5));
        }
        var photosHtml =
          Array.isArray(rev.photos) && rev.photos.length
            ? '<div class="review-photos">' +
              rev.photos.map(function (p) {
                return '<img src="' + safeUrl(p) + '" alt="Traveler photo from ' + escapeHtml(rev.name) + '" loading="lazy" />';
              }).join('') +
              '</div>'
            : '';
        return (
          '<article class="review-card">' +
          '<div>' +
          '<div class="review-head">' +
          '<div class="stars" aria-label="' + escapeHtml(String(rev.rating || 5)) + ' out of 5 stars">' + starsHtml + '</div>' +
          '<span class="review-date">' + escapeHtml(rev.platform || 'Verified') + ' · ' + escapeHtml(rev.date || '') + '</span>' +
          '</div>' +
          '<p class="review-quote">&ldquo;' + escapeHtml(quoteText) + '&rdquo;</p>' +
          (hasTranslation
            ? '<button type="button" class="review-translate-btn" data-action="toggle-review-lang" data-id="' + escapeHtml(rev.id) + '">' +
              escapeHtml(showingOrig ? c.reviews.showTranslation : c.reviews.showOriginal) + '</button>'
            : '') +
          photosHtml +
          '</div>' +
          '<div class="review-footer">' +
          '<p class="review-author">' + escapeHtml(rev.name) + '</p>' +
          (rev.tripLabel ? '<p class="review-trip">' + escapeHtml(locText(rev.tripLabel, state.lang)) + '</p>' : '') +
          '</div></article>'
        );
      }).join('') +
      '</div></div></section>'
    );
  }

  function renderAbout() {
    var c = t();
    return (
      '<section id="about" class="section section-sand">' +
      '<div class="container">' +
      '<div class="about-split">' +
      '<div class="about-text-col">' +
      '<p class="eyebrow eyebrow-palm">' + escapeHtml(c.about.eyebrow) + '</p>' +
      '<h2 class="section-title" style="margin-bottom:1.5rem;">' + escapeHtml(c.about.title) + '</h2>' +
      '<p class="about-prose">' + escapeHtml(c.about.p1) + '</p>' +
      '<p class="about-prose about-prose-muted">' + escapeHtml(c.about.p2) + '</p>' +
      '<ul class="about-checklist">' +
      c.about.highlights.map(function (h) {
        return '<li>' + icon('check', 'icon-sm') + '<span>' + escapeHtml(h) + '</span></li>';
      }).join('') +
      '</ul>' +
      '<div class="founder-block">' +
      '<div class="founder-photo-wrap">' +
      '<img src="' + safeUrl(DATA.siteConfig.founderPhoto) + '" alt="Oscar — Barefoot Travel founder" loading="lazy" />' +
      '</div>' +
      '<div>' +
      '<p class="founder-kicker">' + escapeHtml(c.about.founderKicker) + '</p>' +
      '<h3 class="founder-title">' + escapeHtml(c.about.founderTitle) + '</h3>' +
      '<p class="founder-note">' + escapeHtml(c.about.founderNote) + '</p>' +
      '</div></div></div>' +
      '<div class="about-media-col">' +
      '<div class="about-img-wide about-img-top"><img src="./assets/aistudio/WhatsApp_Image_2026-12-30_at_3.06.12_PM_f8ab5c78.jpeg" alt="Oscar welcoming happy travelers in Guanacaste" loading="lazy" /></div>' +
      '<div class="about-img-half about-img-top"><img src="./assets/aistudio/WhatsApp_Image_2026-12-30_at_3.06.12_PM__1__8459b5b4.jpeg" alt="Family boarding a guided river boat tour" loading="lazy" /></div>' +
      '<div class="about-img-half about-img-top"><img src="./assets/aistudio/WhatsApp_Image_2026-12-30_at_6.39.43_AM_33c02cd6.jpeg" alt="Sportfishing excursion with roosterfish in Guanacaste" loading="lazy" /></div>' +
      '</div></div>' +
      '<div class="why-section">' +
      '<div class="why-head">' +
      '<h3 class="section-title">' + escapeHtml(c.about.whyTitle) + '</h3>' +
      '<p class="section-subtitle" style="max-width:26rem;">' + escapeHtml(c.about.whySubtitle) + '</p>' +
      '</div>' +
      '<div class="why-grid">' +
      c.about.whyItems.map(function (item) {
        return (
          '<div class="why-item">' +
          '<span class="why-num tabular-nums">' + escapeHtml(item.num) + '</span>' +
          '<h4 class="why-title">' + escapeHtml(item.title) + '</h4>' +
          '<p class="why-body">' + escapeHtml(item.body) + '</p>' +
          '</div>'
        );
      }).join('') +
      '</div></div></div></section>'
    );
  }

  function renderFaq() {
    var c = t();
    var waUrl = safeUrl(buildWhatsAppUrl(defaultWaMessage(state.lang)));
    return (
      '<section id="faq" class="section section-ivory">' +
      '<div class="container faq-container">' +
      '<div class="faq-layout">' +
      '<div class="faq-intro">' +
      '<p class="eyebrow">' + escapeHtml(c.faq.eyebrow) + '</p>' +
      '<h2 class="section-title" style="margin-bottom:1rem;">' + escapeHtml(c.faq.title) + '</h2>' +
      '<p class="section-subtitle">' + escapeHtml(c.faq.subtitle) + '</p>' +
      '<div class="faq-help">' +
      '<p class="section-subtitle" style="font-size:0.875rem;margin-bottom:1rem;">' + escapeHtml(c.faq.stillHave) + '</p>' +
      '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">' +
      icon('messageCircle', 'icon-sm') + '<span>' + escapeHtml(c.faq.askWhatsapp) + '</span></a>' +
      '</div></div>' +
      '<div class="faq-list">' +
      DATA.faqItems.map(function (item) {
        var open = state.faqOpenId === item.id;
        return (
          '<div class="faq-item' + (open ? ' is-open' : '') + '">' +
          '<button type="button" class="faq-trigger" data-action="toggle-faq" data-id="' + escapeHtml(item.id) + '" aria-expanded="' + (open ? 'true' : 'false') + '">' +
          '<div>' +
          '<p class="faq-topic">' + escapeHtml(locText(item.topic, state.lang)) + '</p>' +
          '<h3 class="faq-q">' + escapeHtml(locText(item.question, state.lang)) + '</h3>' +
          '</div>' +
          '<span class="faq-plus" aria-hidden="true">' + icon('plus', 'icon-sm') + '</span>' +
          '</button>' +
          (open ? '<div class="faq-answer">' + escapeHtml(locText(item.answer, state.lang)) + '</div>' : '') +
          '</div>'
        );
      }).join('') +
      '</div></div></div></section>'
    );
  }

  function renderContact() {
    var c = t();
    var waUrl = safeUrl(buildWhatsAppUrl(defaultWaMessage(state.lang)));
    var d = state.contactDraft;

    var formContent = state.contactSubmitted
      ? '<div class="form-success">' +
        '<div style="color:var(--whatsapp);">' + icon('checkCircle', 'icon-xl') + '</div>' +
        '<h3 class="section-title" style="font-size:2rem;">' + escapeHtml(c.contact.successTitle) + '</h3>' +
        '<p class="section-subtitle" style="max-width:28rem;">' + escapeHtml(c.contact.successBody) + '</p>' +
        '<div class="form-actions" style="justify-content:center;">' +
        '<a href="' + safeUrl(state.contactWaUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg">' +
        icon('messageCircle') + '<span>' + escapeHtml(c.contact.whatsappCta) + '</span></a>' +
        '<button type="button" class="btn btn-outline-dark" data-action="reset-contact">' + escapeHtml(c.contact.resetForm) + '</button>' +
        '</div></div>'
      : '<h3 class="section-title" style="font-size:2rem;margin-bottom:1.5rem;">' + escapeHtml(c.contact.formTitle) + '</h3>' +
        '<form id="contact-form" class="form-grid" novalidate>' +
        '<div class="form-grid form-grid-2">' +
        '<div class="field"><label class="field-label" for="cf-name">' + escapeHtml(c.contact.nameLabel) + ' *</label>' +
        '<input id="cf-name" name="name" type="text" required class="field-input" value="' + escapeHtml(d.name) + '" placeholder="' + escapeHtml(c.contact.namePlaceholder) + '" /></div>' +
        '<div class="field"><label class="field-label" for="cf-email">' + escapeHtml(c.contact.emailFieldLabel) + '</label>' +
        '<input id="cf-email" name="email" type="email" class="field-input" value="' + escapeHtml(d.email) + '" placeholder="' + escapeHtml(c.contact.emailPlaceholder) + '" /></div>' +
        '</div>' +
        '<div class="form-grid form-grid-3">' +
        '<div class="field"><label class="field-label" for="cf-tour">' + escapeHtml(c.contact.tourLabel) + '</label>' +
        '<select id="cf-tour" name="tour" class="field-select">' +
        '<option value="custom"' + (d.tour === 'custom' ? ' selected' : '') + '>' + escapeHtml(c.contact.customTourOption) + '</option>' +
        state.tours.map(function (tour) {
          var label = locText(tour.title, state.lang);
          return '<option value="' + escapeHtml(tour.id) + '"' + (d.tour === tour.id ? ' selected' : '') + '>' + escapeHtml(label) + '</option>';
        }).join('') +
        '</select></div>' +
        '<div class="field"><label class="field-label" for="cf-date">' + escapeHtml(c.contact.dateLabel) + '</label>' +
        '<input id="cf-date" name="date" type="date" class="field-input" value="' + escapeHtml(d.date) + '" /></div>' +
        '<div class="field"><label class="field-label" for="cf-guests">' + escapeHtml(c.contact.guestsLabel) + '</label>' +
        '<input id="cf-guests" name="guests" type="number" min="1" max="50" class="field-input" value="' + escapeHtml(d.guests) + '" /></div>' +
        '</div>' +
        '<div class="field"><label class="field-label" for="cf-message">' + escapeHtml(c.contact.messageLabel) + ' *</label>' +
        '<textarea id="cf-message" name="message" required class="field-textarea" placeholder="' + escapeHtml(c.contact.messagePlaceholder) + '">' + escapeHtml(d.message) + '</textarea></div>' +
        (state.contactError ? '<p class="form-error" role="alert">' + escapeHtml(state.contactError) + '</p>' : '') +
        '<div class="form-actions">' +
        '<button type="submit" class="btn btn-whatsapp btn-lg">' + icon('send', 'icon-sm') + '<span>' + escapeHtml(c.contact.submitBtn) + '</span></button>' +
        '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">' +
        icon('messageCircle', 'icon-sm') + '<span>' + escapeHtml(c.contact.submitViaWhatsapp) + '</span></a>' +
        '</div></form>';

    return (
      '<section id="contact" class="section section-sand">' +
      '<div class="container">' +
      '<div class="section-header">' +
      '<div class="section-header-main">' +
      '<p class="eyebrow eyebrow-palm">' + escapeHtml(c.contact.eyebrow) + '</p>' +
      '<h2 class="section-title">' + escapeHtml(c.contact.title) + '</h2>' +
      '</div>' +
      '<div class="section-header-side">' +
      '<p class="section-subtitle">' + escapeHtml(c.contact.subtitle) + '</p>' +
      '</div></div>' +
      '<div class="contact-grid">' +
      '<div class="contact-info-card">' +
      '<div>' +
      '<h3 class="section-title section-title-light" style="font-size:2rem;margin-bottom:0.75rem;">' + escapeHtml(c.contact.whatsappTitle) + '</h3>' +
      '<p class="section-subtitle section-subtitle-light" style="font-size:0.9rem;margin-bottom:1.5rem;">' + escapeHtml(c.contact.whatsappDesc) + '</p>' +
      '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg" style="width:100%;">' +
      icon('messageCircle') + '<span>' + escapeHtml(c.contact.whatsappCta) + '</span></a>' +
      '<p class="contact-phone tabular-nums">' + escapeHtml(DATA.siteConfig.whatsappDisplay) + '</p>' +
      '</div>' +
      '<div class="contact-details">' +
      '<div class="contact-detail-row">' + icon('mail') + '<div><p class="contact-detail-label">' + escapeHtml(c.contact.emailLabel) + '</p>' +
      '<a href="mailto:' + escapeHtml(DATA.siteConfig.email) + '" class="contact-detail-value">' + escapeHtml(DATA.siteConfig.email) + '</a></div></div>' +
      '<div class="contact-detail-row">' + icon('mapPin') + '<div><p class="contact-detail-label">' + escapeHtml(c.contact.locationLabel) + '</p>' +
      '<p class="contact-detail-value">' + escapeHtml(locText(DATA.siteConfig.location, state.lang)) + '</p></div></div>' +
      '<div><p class="contact-detail-label">' + escapeHtml(c.contact.socialLabel) + '</p>' +
      '<div class="social-row">' +
      '<a href="' + safeUrl(DATA.siteConfig.social.facebook) + '" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Facebook">' + icon('facebook', 'icon-sm') + '</a>' +
      '<a href="' + safeUrl(DATA.siteConfig.social.tripadvisor) + '" target="_blank" rel="noopener noreferrer" class="social-btn social-btn-wide">Tripadvisor</a>' +
      '</div></div></div></div>' +
      '<div class="contact-form-card">' + formContent + '</div>' +
      '</div></div></section>'
    );
  }

  function renderFooter() {
    var c = t();
    var waUrl = safeUrl(buildWhatsAppUrl(defaultWaMessage(state.lang)));
    var navItems = [
      { href: '#home', label: c.nav.home },
      { href: '#experiences', label: c.nav.experiences },
      { href: '#gallery', label: c.nav.gallery },
      { href: '#tours', label: c.tours.eyebrow },
      { href: '#about', label: c.nav.about },
      { href: '#reviews', label: c.nav.reviews },
      { href: '#faq', label: c.nav.faq },
      { href: '#contact', label: c.nav.contact },
    ];
    return (
      '<footer class="site-footer">' +
      '<div class="container">' +
      '<div class="footer-grid">' +
      '<div class="footer-col-brand">' +
      '<img src="' + safeUrl(DATA.siteConfig.logoFull) + '" alt="Barefoot Travel" class="footer-logo" />' +
      '<p class="section-subtitle" style="max-width:24rem;font-size:0.9rem;">' + escapeHtml(c.footer.description) + '</p>' +
      '</div>' +
      '<div class="footer-col-nav">' +
      '<p class="footer-heading">' + escapeHtml(c.footer.navTitle) + '</p>' +
      '<ul class="footer-links">' +
      navItems.map(function (n) {
        return '<li><a href="' + n.href + '">' + escapeHtml(n.label) + '</a></li>';
      }).join('') +
      '</ul></div>' +
      '<div class="footer-col-contact">' +
      '<p class="footer-heading">' + escapeHtml(c.footer.contactTitle) + '</p>' +
      '<div class="footer-contact-list">' +
      '<div class="footer-contact-item">' + icon('mapPin', 'icon-sm') + '<span>' + escapeHtml(locText(DATA.siteConfig.location, state.lang)) + '</span></div>' +
      '<div class="footer-contact-item">' + icon('mail', 'icon-sm') + '<a href="mailto:' + escapeHtml(DATA.siteConfig.email) + '">' + escapeHtml(DATA.siteConfig.email) + '</a></div>' +
      '<div class="footer-contact-item">' + icon('messageCircle', 'icon-sm') + '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="footer-wa tabular-nums">' + escapeHtml(DATA.siteConfig.whatsappDisplay) + '</a></div>' +
      '</div>' +
      '<div class="footer-bottom-row">' +
      '<a href="' + safeUrl(DATA.siteConfig.social.facebook) + '" target="_blank" rel="noopener noreferrer" class="footer-social-btn" aria-label="Facebook">' + icon('facebook', 'icon-sm') + '</a>' +
      '<a href="' + safeUrl(DATA.siteConfig.social.tripadvisor) + '" target="_blank" rel="noopener noreferrer" class="footer-social-btn" style="width:auto;padding:0 0.9rem;font-size:0.75rem;font-weight:600;">Tripadvisor</a>' +
      renderLangToggle('') +
      '</div></div></div>' +
      '<div class="footer-copyright">' +
      '<p>&copy; ' + new Date().getFullYear() + ' Barefoot Travel. ' + escapeHtml(c.footer.rights) + '</p>' +
      '<p>' + escapeHtml(DATA.siteConfig.locationKicker) + '</p>' +
      '</div></div></footer>'
    );
  }

  function renderFloatingWhatsApp() {
    var waUrl = safeUrl(buildWhatsAppUrl(defaultWaMessage(state.lang)));
    return (
      '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="floating-wa" aria-label="Chat on WhatsApp">' +
      icon('messageCircle', 'icon-xl') +
      '</a>'
    );
  }

  /* ---------- Overlays: Mobile Drawer, Lightbox, Tour Modal, Manager, Review Modal ---------- */
  function renderMobileDrawer() {
    if (!state.mobileMenuOpen) return '';
    var c = t();
    var navItems = [
      { href: '#home', label: c.nav.home },
      { href: '#experiences', label: c.nav.experiences },
      { href: '#gallery', label: c.nav.gallery },
      { href: '#about', label: c.nav.about },
      { href: '#reviews', label: c.nav.reviews },
      { href: '#faq', label: c.nav.faq },
      { href: '#contact', label: c.nav.contact },
    ];
    var waUrl = safeUrl(buildWhatsAppUrl(defaultWaMessage(state.lang)));
    return (
      '<div class="drawer-backdrop" data-action="close-overlays">' +
      '<div class="mobile-drawer" role="dialog" aria-modal="true" aria-label="Navigation menu" data-stop-prop="true">' +
      '<div>' +
      '<div class="mobile-drawer-head">' +
      '<span class="brand-wordmark" style="color:var(--ocean-ink);">Barefoot Travel</span>' +
      '<button type="button" class="icon-action-btn" data-action="close-overlays" aria-label="Close menu">' + icon('x', 'icon-lg') + '</button>' +
      '</div>' +
      '<nav class="mobile-nav-list">' +
      navItems.map(function (n) {
        return '<a href="' + n.href + '" class="mobile-nav-link" data-action="close-overlays">' + escapeHtml(n.label) + '</a>';
      }).join('') +
      '</nav></div>' +
      '<div style="display:flex;flex-direction:column;gap:1rem;padding-top:1.5rem;border-top:1px solid var(--border-subtle);">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;">' +
      '<span style="font-size:0.8rem;font-weight:600;color:var(--driftwood);">' + escapeHtml(c.nav.language) + '</span>' +
      renderLangToggle('') +
      '</div>' +
      '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg" style="width:100%;">' +
      icon('messageCircle') + '<span>' + escapeHtml(c.nav.whatsapp) + '</span></a>' +
      '</div></div></div>'
    );
  }

  function renderLightbox() {
    if (state.lightboxIndex === null) return '';
    var items = getFilteredGallery();
    var item = items[state.lightboxIndex];
    if (!item) return '';
    var numStr = String(state.lightboxIndex + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
    var mediaHtml =
      item.type === 'video'
        ? '<video src="' + safeUrl(item.src) + '" poster="' + safeUrl(item.poster) + '" controls autoplay playsinline class="lightbox-media"></video>'
        : '<img src="' + safeUrl(item.src) + '" alt="' + escapeHtml(locText(item.title, state.lang)) + '" class="lightbox-media" />';
    return (
      '<div class="lightbox" role="dialog" aria-modal="true" aria-label="Media gallery viewer" data-action="close-overlays">' +
      '<div class="lightbox-top" data-stop-prop="true">' +
      '<span class="tabular-nums" style="font-size:0.875rem;color:rgba(255,255,255,0.8);">' + numStr + '</span>' +
      '<button type="button" class="round-icon-btn" data-action="close-overlays" aria-label="' + escapeHtml(t().gallery.close) + '">' + icon('x') + '</button>' +
      '</div>' +
      '<div class="lightbox-stage" data-stop-prop="true">' +
      '<button type="button" class="lightbox-arrow lightbox-prev" data-action="lightbox-nav" data-dir="prev" aria-label="Previous">' + icon('chevronLeft', 'icon-lg') + '</button>' +
      mediaHtml +
      '<button type="button" class="lightbox-arrow lightbox-next" data-action="lightbox-nav" data-dir="next" aria-label="Next">' + icon('chevronRight', 'icon-lg') + '</button>' +
      '</div>' +
      '<div class="lightbox-caption" data-stop-prop="true">' +
      '<p style="font-size:0.75rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--sand-warm);margin-bottom:0.25rem;">' + escapeHtml(locText(item.location, state.lang)) + '</p>' +
      '<h3 class="font-editorial" style="font-size:1.75rem;font-weight:500;margin-bottom:0.35rem;">' + escapeHtml(locText(item.title, state.lang)) + '</h3>' +
      '<p style="font-size:0.875rem;color:rgba(255,255,255,0.78);">' + escapeHtml(locText(item.caption, state.lang)) + '</p>' +
      '<div class="lightbox-mobile-arrows">' +
      '<button type="button" class="round-icon-btn" data-action="lightbox-nav" data-dir="prev" aria-label="Previous">' + icon('chevronLeft') + '</button>' +
      '<button type="button" class="round-icon-btn" data-action="lightbox-nav" data-dir="next" aria-label="Next">' + icon('chevronRight') + '</button>' +
      '</div></div></div>'
    );
  }

  function renderTourModal() {
    if (!state.activeTourId) return '';
    var tour = findTour(state.activeTourId);
    if (!tour) return '';
    var c = t();
    var images = Array.isArray(tour.images) && tour.images.length ? tour.images : [DATA.siteConfig.logoFull];
    var activeImg = images[state.activeTourImageIdx] || images[0];
    var title = locText(tour.title, state.lang);
    var msg =
      state.lang === 'es'
        ? '¡Hola Barefoot Travel! Quiero consultar disponibilidad y tarifas para: ' + title + '.'
        : 'Hi Barefoot Travel! I would like to ask about availability and pricing for: ' + title + '.';

    return (
      '<div class="modal-backdrop" data-action="close-overlays">' +
      '<div class="modal-panel" role="dialog" aria-modal="true" aria-label="' + escapeHtml(title) + '" data-stop-prop="true">' +
      '<div class="tour-modal-stage">' +
      '<img src="' + safeUrl(activeImg) + '" alt="' + escapeHtml(title) + '" />' +
      '<div class="tour-modal-scrim"></div>' +
      '<button type="button" class="modal-close-float" data-action="close-overlays" aria-label="' + escapeHtml(c.tours.close) + '">' + icon('x') + '</button>' +
      '<div class="tour-modal-heading">' +
      '<p style="font-size:0.75rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--sand-warm);margin-bottom:0.25rem;">' + escapeHtml(categoryLabel(tour.category)) + '</p>' +
      '<h3 class="font-editorial" style="font-size:clamp(1.75rem,3vw,2.5rem);font-weight:500;line-height:1.1;">' + escapeHtml(title) + '</h3>' +
      '</div></div>' +
      (images.length > 1
        ? '<div class="tour-modal-thumbs no-scrollbar">' +
          images.map(function (img, idx) {
            return (
              '<button type="button" class="tour-thumb' + (idx === state.activeTourImageIdx ? ' is-active' : '') +
              '" data-action="set-tour-img" data-index="' + idx + '" aria-label="View photo ' + (idx + 1) + '">' +
              '<img src="' + safeUrl(img) + '" alt="" /></button>'
            );
          }).join('') +
          '</div>'
        : '') +
      '<div class="tour-modal-body">' +
      '<p class="about-prose" style="margin-bottom:0;">' + escapeHtml(locText(tour.fullDescription || tour.shortDescription, state.lang)) + '</p>' +
      '<div class="quick-guide">' +
      '<div><p class="quick-guide-label">' + escapeHtml(c.tours.durationLabel) + '</p><p>' + escapeHtml(locText(tour.duration, state.lang)) + '</p></div>' +
      '<div><p class="quick-guide-label">' + escapeHtml(c.tours.departureLabel) + '</p><p>' + escapeHtml(locText(tour.departure, state.lang)) + '</p></div>' +
      (tour.drivingTime ? '<div><p class="quick-guide-label">' + escapeHtml(c.tours.drivingLabel) + '</p><p>' + escapeHtml(locText(tour.drivingTime, state.lang)) + '</p></div>' : '') +
      (tour.hikeLevel ? '<div><p class="quick-guide-label">' + escapeHtml(c.tours.levelLabel) + '</p><p>' + escapeHtml(locText(tour.hikeLevel, state.lang)) + '</p></div>' : '') +
      '<div><p class="quick-guide-label">' + escapeHtml(c.tours.pricingLabel) + '</p><p>' + escapeHtml(locText(tour.priceLabel, state.lang)) + '</p></div>' +
      '</div>' +
      '<div class="modal-lists">' +
      (Array.isArray(tour.includes) && tour.includes.length
        ? '<div><h4 class="font-editorial" style="font-size:1.5rem;margin-bottom:0.75rem;">' + escapeHtml(c.tours.includesTitle) + '</h4>' +
          '<ul class="check-list">' +
          tour.includes.map(function (inc) { return '<li>' + icon('check', 'icon-sm') + '<span>' + escapeHtml(locText(inc, state.lang)) + '</span></li>'; }).join('') +
          '</ul></div>'
        : '') +
      (Array.isArray(tour.whatToBring) && tour.whatToBring.length
        ? '<div><h4 class="font-editorial" style="font-size:1.5rem;margin-bottom:0.75rem;">' + escapeHtml(c.tours.bringTitle) + '</h4>' +
          '<ul class="check-list">' +
          tour.whatToBring.map(function (b) { return '<li>' + icon('check', 'icon-sm') + '<span>' + escapeHtml(locText(b, state.lang)) + '</span></li>'; }).join('') +
          '</ul></div>'
        : '') +
      '</div>' +
      (Array.isArray(tour.whatNotToBring) && tour.whatNotToBring.length
        ? '<div class="not-bring-box"><h4 class="font-editorial" style="font-size:1.35rem;margin-bottom:0.5rem;">' + escapeHtml(c.tours.notBringTitle) + '</h4>' +
          '<ul class="check-list">' +
          tour.whatNotToBring.map(function (nb) { return '<li>' + icon('x', 'icon-sm') + '<span>' + escapeHtml(locText(nb, state.lang)) + '</span></li>'; }).join('') +
          '</ul></div>'
        : '') +
      '<div class="tour-modal-footer">' +
      '<button type="button" class="btn btn-outline-dark" data-action="close-overlays">' + escapeHtml(c.tours.close) + '</button>' +
      '<a href="' + safeUrl(buildWhatsAppUrl(msg)) + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg">' +
      icon('messageCircle') + '<span>' + escapeHtml(c.tours.inquireBtn) + '</span></a>' +
      '</div></div></div></div>'
    );
  }

  function renderManagerDrawer() {
    if (!state.managerOpen) return '';
    var m = t().tours.manager;
    var editing = null;
    if (state.editingTourId === '__new__') {
      editing = {
        id: '',
        category: 'nature',
        title: { en: '', es: '' },
        duration: { en: '', es: '' },
        departure: { en: '', es: '' },
        priceLabel: { en: 'Request quote via WhatsApp', es: 'Solicitar tarifa por WhatsApp' },
        shortDescription: { en: '', es: '' },
        images: ['./assets/aistudio/IMG_0122_fd73e674.jpeg'],
      };
    } else if (state.editingTourId) {
      editing = findTour(state.editingTourId);
    }

    var bodyHtml = editing
      ? '<form id="manager-form" class="form-grid" style="margin-top:1rem;">' +
        '<div class="form-grid form-grid-2">' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.titleEn) + ' *</label><input name="titleEn" required class="field-input field-input-white" value="' + escapeHtml(editing.title.en) + '" /></div>' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.titleEs) + ' *</label><input name="titleEs" required class="field-input field-input-white" value="' + escapeHtml(editing.title.es) + '" /></div>' +
        '</div>' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.category) + '</label>' +
        '<select name="category" class="field-select field-input-white">' +
        ['nature', 'adventure', 'beaches', 'culture', 'international'].map(function (cat) {
          return '<option value="' + cat + '"' + (editing.category === cat ? ' selected' : '') + '>' + escapeHtml(categoryLabel(cat)) + '</option>';
        }).join('') +
        '</select></div>' +
        '<div class="form-grid form-grid-2">' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.durationEn) + '</label><input name="durationEn" class="field-input field-input-white" value="' + escapeHtml(editing.duration.en) + '" /></div>' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.durationEs) + '</label><input name="durationEs" class="field-input field-input-white" value="' + escapeHtml(editing.duration.es) + '" /></div>' +
        '</div>' +
        '<div class="form-grid form-grid-2">' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.departureEn) + '</label><input name="departureEn" class="field-input field-input-white" value="' + escapeHtml(editing.departure.en) + '" /></div>' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.departureEs) + '</label><input name="departureEs" class="field-input field-input-white" value="' + escapeHtml(editing.departure.es) + '" /></div>' +
        '</div>' +
        '<div class="form-grid form-grid-2">' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.priceEn) + '</label><input name="priceEn" class="field-input field-input-white" value="' + escapeHtml(editing.priceLabel.en) + '" /></div>' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.priceEs) + '</label><input name="priceEs" class="field-input field-input-white" value="' + escapeHtml(editing.priceLabel.es) + '" /></div>' +
        '</div>' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.shortEn) + '</label><textarea name="shortEn" class="field-textarea field-input-white" rows="2">' + escapeHtml(editing.shortDescription.en) + '</textarea></div>' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.shortEs) + '</label><textarea name="shortEs" class="field-textarea field-input-white" rows="2">' + escapeHtml(editing.shortDescription.es) + '</textarea></div>' +
        '<div class="field"><label class="field-label">' + escapeHtml(m.image) + '</label><input name="image" class="field-input field-input-white" value="' + escapeHtml((editing.images && editing.images[0]) || '') + '" /></div>' +
        '<div class="form-actions">' +
        '<button type="submit" class="btn btn-ocean">' + escapeHtml(m.save) + '</button>' +
        '<button type="button" class="btn btn-outline-dark" data-action="manager-cancel">' + escapeHtml(m.cancel) + '</button>' +
        '</div></form>'
      : '<div style="display:flex;flex-wrap:wrap;gap:0.625rem;margin:1rem 0 1.25rem;">' +
        '<button type="button" class="btn btn-ocean btn-sm" data-action="manager-new">' + icon('plus', 'icon-sm') + '<span>' + escapeHtml(m.addNew) + '</span></button>' +
        '<button type="button" class="btn btn-outline-dark btn-sm" data-action="manager-reset">' + icon('rotateCcw', 'icon-sm') + '<span>' + escapeHtml(m.reset) + '</span></button>' +
        '</div>' +
        (state.hasCustomTours ? '<p style="font-size:0.75rem;color:var(--palm);margin-bottom:0.75rem;">' + escapeHtml(t().tours.resetNotice) + '</p>' : '') +
        '<div style="display:flex;flex-direction:column;gap:0.625rem;">' +
        state.tours.map(function (tour) {
          return (
            '<div class="manager-row">' +
            '<img src="' + safeUrl((tour.images && tour.images[0]) || DATA.siteConfig.logoFull) + '" alt="" />' +
            '<div class="manager-row-info">' +
            '<p class="manager-row-title">' + escapeHtml(locText(tour.title, state.lang)) + '</p>' +
            '<p class="manager-row-sub">' + escapeHtml(categoryLabel(tour.category)) + '</p>' +
            '</div>' +
            '<button type="button" class="icon-action-btn" data-action="manager-edit" data-id="' + escapeHtml(tour.id) + '" aria-label="Edit">' + icon('pencil', 'icon-sm') + '</button>' +
            '<button type="button" class="icon-action-btn is-danger" data-action="manager-delete" data-id="' + escapeHtml(tour.id) + '" aria-label="Delete">' + icon('trash', 'icon-sm') + '</button>' +
            '</div>'
          );
        }).join('') +
        '</div>';

    return (
      '<div class="drawer-backdrop" data-action="close-overlays">' +
      '<div class="manager-drawer" role="dialog" aria-modal="true" aria-label="' + escapeHtml(m.title) + '" data-stop-prop="true">' +
      '<div class="mobile-drawer-head">' +
      '<div><h3 class="font-editorial" style="font-size:1.75rem;">' + escapeHtml(m.title) + '</h3>' +
      '<p style="font-size:0.8rem;color:var(--driftwood);margin-top:0.2rem;">' + escapeHtml(m.subtitle) + '</p></div>' +
      '<button type="button" class="icon-action-btn" data-action="close-overlays" aria-label="Close">' + icon('x', 'icon-lg') + '</button>' +
      '</div>' +
      bodyHtml +
      '</div></div>'
    );
  }

  function renderReviewModal() {
    if (!state.reviewModalOpen) return '';
    var r = t().reviews;
    var starsHtml = '';
    for (var s = 1; s <= 5; s++) {
      starsHtml +=
        '<button type="button" class="star-picker-btn" data-action="set-review-rating" data-rating="' + s + '" aria-label="' + s + ' stars">' +
        starIcon(s <= state.reviewRating, 'icon-lg') + '</button>';
    }
    return (
      '<div class="modal-backdrop" data-action="close-overlays">' +
      '<div class="modal-panel modal-panel-sm" role="dialog" aria-modal="true" aria-label="' + escapeHtml(r.modalTitle) + '" data-stop-prop="true">' +
      '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;margin-bottom:1.25rem;">' +
      '<div><h3 class="font-editorial" style="font-size:1.85rem;line-height:1.1;">' + escapeHtml(r.modalTitle) + '</h3>' +
      '<p style="font-size:0.85rem;color:var(--driftwood);margin-top:0.35rem;">' + escapeHtml(r.modalSubtitle) + '</p></div>' +
      '<button type="button" class="icon-action-btn" data-action="close-overlays" aria-label="' + escapeHtml(r.cancelBtn) + '">' + icon('x') + '</button>' +
      '</div>' +
      '<form id="review-form" class="form-grid" novalidate>' +
      '<div class="field"><label class="field-label" for="rf-name">' + escapeHtml(r.nameLabel) + ' *</label>' +
      '<input id="rf-name" name="name" required class="field-input field-input-white" /></div>' +
      '<div class="field"><label class="field-label" for="rf-trip">' + escapeHtml(r.tripLabel) + '</label>' +
      '<input id="rf-trip" name="trip" class="field-input field-input-white" /></div>' +
      '<div class="field"><span class="field-label">' + escapeHtml(r.ratingLabel) + '</span>' +
      '<div class="star-picker">' + starsHtml + '</div></div>' +
      '<div class="field"><label class="field-label" for="rf-quote">' + escapeHtml(r.quoteLabel) + ' *</label>' +
      '<textarea id="rf-quote" name="quote" required class="field-textarea field-input-white" rows="4"></textarea></div>' +
      (state.reviewError ? '<p class="form-error" role="alert">' + escapeHtml(state.reviewError) + '</p>' : '') +
      '<div class="form-actions">' +
      '<button type="submit" class="btn btn-ocean">' + escapeHtml(r.submitBtn) + '</button>' +
      '<button type="button" class="btn btn-outline-dark" data-action="close-overlays">' + escapeHtml(r.cancelBtn) + '</button>' +
      '</div></form></div></div>'
    );
  }

  /* ---------- Full Render ---------- */
  function render() {
    document.documentElement.lang = state.lang;
    document.title = t().pageTitle;

    var root = document.getElementById('app');
    if (root) {
      root.innerHTML =
        renderHeader() +
        '<main>' +
        renderHero() +
        renderExperiences() +
        renderTours() +
        renderGallery() +
        renderReviews() +
        renderAbout() +
        renderFaq() +
        renderContact() +
        '</main>' +
        renderFooter() +
        renderFloatingWhatsApp();
    }

    var modalRoot = document.getElementById('modal-root');
    if (modalRoot) {
      modalRoot.innerHTML =
        renderMobileDrawer() +
        renderLightbox() +
        renderTourModal() +
        renderManagerDrawer() +
        renderReviewModal();
    }

    syncBodyLock();
    attachVideoHoverHandlers();
    attachFormHandlers();
  }

  function renderOverlaysOnly() {
    var modalRoot = document.getElementById('modal-root');
    if (modalRoot) {
      modalRoot.innerHTML =
        renderMobileDrawer() +
        renderLightbox() +
        renderTourModal() +
        renderManagerDrawer() +
        renderReviewModal();
    }
    syncBodyLock();
    attachFormHandlers();
  }

  function updateHeroSlideUI() {
    var slides = document.querySelectorAll('.hero-slide-img');
    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.toggle('is-active', i === state.heroIndex);
    }
    var btns = document.querySelectorAll('.hero-scene-btn');
    for (var j = 0; j < btns.length; j++) {
      var active = j === state.heroIndex;
      btns[j].classList.toggle('is-active', active);
      btns[j].setAttribute('aria-selected', active ? 'true' : 'false');
    }
  }

  function startHeroTimer() {
    if (heroTimer) window.clearInterval(heroTimer);
    heroTimer = window.setInterval(function () {
      state.heroIndex = (state.heroIndex + 1) % DATA.heroScenes.length;
      updateHeroSlideUI();
    }, 7500);
  }

  /* ---------- Video Hover Playback ---------- */
  function attachVideoHoverHandlers() {
    var tiles = document.querySelectorAll('.gallery-tile');
    for (var i = 0; i < tiles.length; i++) {
      (function (tile) {
        var video = tile.querySelector('video');
        if (!video) return;
        tile.addEventListener('mouseenter', function () {
          var p = video.play();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        });
        tile.addEventListener('mouseleave', function () {
          video.pause();
        });
      })(tiles[i]);
    }
  }

  /* ---------- Form Submissions ---------- */
  function attachFormHandlers() {
    var contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('input', function (e) {
        var target = e.target;
        if (target && target.name && Object.prototype.hasOwnProperty.call(state.contactDraft, target.name)) {
          state.contactDraft[target.name] = target.value;
        }
      });
      contactForm.addEventListener('change', function (e) {
        var target = e.target;
        if (target && target.name && Object.prototype.hasOwnProperty.call(state.contactDraft, target.name)) {
          state.contactDraft[target.name] = target.value;
        }
      });
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = String(state.contactDraft.name || '').trim();
        var message = String(state.contactDraft.message || '').trim();
        if (!name || !message) {
          state.contactError = t().contact.validationError;
          render();
          return;
        }
        state.contactError = '';
        var selectedTourLabel = t().contact.customTourOption;
        if (state.contactDraft.tour && state.contactDraft.tour !== 'custom') {
          var found = findTour(state.contactDraft.tour);
          if (found) selectedTourLabel = locText(found.title, state.lang);
        }
        var lines =
          state.lang === 'es'
            ? [
                '¡Hola Barefoot Travel! Me gustaría consultar disponibilidad:',
                '',
                '• Nombre: ' + name,
                state.contactDraft.email ? '• Correo: ' + state.contactDraft.email.trim() : '',
                '• Experiencia: ' + selectedTourLabel,
                state.contactDraft.date ? '• Fecha estimada: ' + state.contactDraft.date : '',
                '• Viajeros: ' + (state.contactDraft.guests || '1'),
                '• Mensaje: ' + message,
              ]
            : [
                'Hi Barefoot Travel! I would like to inquire about availability:',
                '',
                '• Name: ' + name,
                state.contactDraft.email ? '• Email: ' + state.contactDraft.email.trim() : '',
                '• Experience: ' + selectedTourLabel,
                state.contactDraft.date ? '• Preferred Date: ' + state.contactDraft.date : '',
                '• Travelers: ' + (state.contactDraft.guests || '1'),
                '• Message: ' + message,
              ];
        var waUrl = buildWhatsAppUrl(lines.filter(Boolean).join('\n'));
        state.contactWaUrl = waUrl;
        state.contactSubmitted = true;
        render();

        window.requestAnimationFrame(function () {
          var link = document.createElement('a');
          link.href = waUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.className = 'hidden';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        });
      });
    }

    var managerForm = document.getElementById('manager-form');
    if (managerForm) {
      managerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var fd = new FormData(managerForm);
        var titleEn = String(fd.get('titleEn') || '').trim();
        var titleEs = String(fd.get('titleEs') || '').trim() || titleEn;
        if (!titleEn) return;
        var imgPath = String(fd.get('image') || '').trim() || './assets/aistudio/IMG_0122_fd73e674.jpeg';
        var newTour = {
          id: state.editingTourId && state.editingTourId !== '__new__' ? state.editingTourId : 'tour-' + Date.now(),
          category: String(fd.get('category') || 'nature'),
          title: { en: titleEn, es: titleEs },
          duration: { en: String(fd.get('durationEn') || 'Flexible'), es: String(fd.get('durationEs') || 'Flexible') },
          departure: { en: String(fd.get('departureEn') || 'Confirm via WhatsApp'), es: String(fd.get('departureEs') || 'Confirmar por WhatsApp') },
          priceLabel: { en: String(fd.get('priceEn') || 'Request quote via WhatsApp'), es: String(fd.get('priceEs') || 'Solicitar tarifa por WhatsApp') },
          shortDescription: { en: String(fd.get('shortEn') || ''), es: String(fd.get('shortEs') || '') },
          fullDescription: { en: String(fd.get('shortEn') || ''), es: String(fd.get('shortEs') || '') },
          images: [imgPath],
          includes: [],
          whatToBring: [],
        };
        if (state.editingTourId === '__new__') {
          state.tours.push(newTour);
        } else {
          state.tours = state.tours.map(function (item) {
            if (item.id !== state.editingTourId) return item;
            newTour.includes = item.includes || [];
            newTour.whatToBring = item.whatToBring || [];
            newTour.whatNotToBring = item.whatNotToBring || [];
            newTour.drivingTime = item.drivingTime;
            newTour.hikeLevel = item.hikeLevel;
            if (Array.isArray(item.images) && item.images.length > 1 && item.images[0] === imgPath) {
              newTour.images = item.images;
            }
            return newTour;
          });
        }
        state.hasCustomTours = true;
        writeStorage(STORAGE_TOURS, state.tours);
        state.editingTourId = null;
        render();
      });
    }

    var reviewForm = document.getElementById('review-form');
    if (reviewForm) {
      reviewForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var fd = new FormData(reviewForm);
        var name = String(fd.get('name') || '').trim();
        var trip = String(fd.get('trip') || '').trim();
        var quote = String(fd.get('quote') || '').trim();
        if (!name || !quote) {
          state.reviewError = t().reviews.validationError;
          renderOverlaysOnly();
          return;
        }
        state.reviewError = '';
        var now = new Date();
        var monthLabel = now.toLocaleString(state.lang === 'es' ? 'es-CR' : 'en-US', { month: 'short', year: 'numeric' });
        state.reviews.unshift({
          id: 'rev-' + Date.now(),
          name: name,
          date: monthLabel,
          rating: state.reviewRating,
          platform: 'Barefoot Guest',
          quote: quote,
          tripLabel: trip ? { en: trip, es: trip } : undefined,
        });
        writeStorage(STORAGE_REVIEWS, state.reviews);
        state.reviewModalOpen = false;
        state.reviewRating = 5;
        render();
      });
    }
  }

  /* ---------- Delegated Click & Keyboard Events ---------- */
  function closeAllOverlays() {
    state.mobileMenuOpen = false;
    state.lightboxIndex = null;
    state.activeTourId = null;
    state.managerOpen = false;
    state.editingTourId = null;
    state.reviewModalOpen = false;
    state.reviewError = '';
    renderOverlaysOnly();
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;

    // Ignore clicks that originated inside a modal panel when backdrop has close-overlays
    if (el.getAttribute('data-action') === 'close-overlays' && e.target !== el) {
      var inStopProp = e.target.closest('[data-stop-prop="true"]');
      if (inStopProp && el.contains(inStopProp) && !el.matches('a, button')) {
        return;
      }
    }

    var action = el.getAttribute('data-action');
    switch (action) {
      case 'set-lang': {
        var lang = el.getAttribute('data-lang');
        if (lang === 'en' || lang === 'es') {
          state.lang = lang;
          try { window.localStorage.setItem(STORAGE_LANG, lang); } catch (_err) {}
          render();
        }
        break;
      }
      case 'open-menu':
        state.mobileMenuOpen = true;
        renderOverlaysOnly();
        break;
      case 'close-overlays':
        closeAllOverlays();
        break;
      case 'set-hero': {
        var idx = Number(el.getAttribute('data-index'));
        if (!Number.isNaN(idx)) {
          state.heroIndex = idx;
          updateHeroSlideUI();
          startHeroTimer();
        }
        break;
      }
      case 'gallery-filter':
        state.galleryFilter = el.getAttribute('data-filter') || 'all';
        render();
        break;
      case 'open-lightbox':
        state.lightboxIndex = Number(el.getAttribute('data-index')) || 0;
        renderOverlaysOnly();
        break;
      case 'lightbox-nav': {
        var items = getFilteredGallery();
        if (!items.length || state.lightboxIndex === null) break;
        var dir = el.getAttribute('data-dir');
        state.lightboxIndex =
          dir === 'prev'
            ? (state.lightboxIndex - 1 + items.length) % items.length
            : (state.lightboxIndex + 1) % items.length;
        renderOverlaysOnly();
        break;
      }
      case 'select-experience': {
        state.tourFilter = el.getAttribute('data-category') || 'all';
        render();
        var toursSection = document.getElementById('tours');
        if (toursSection) toursSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        break;
      }
      case 'tour-filter':
        state.tourFilter = el.getAttribute('data-filter') || 'all';
        render();
        break;
      case 'open-tour':
        state.activeTourId = el.getAttribute('data-id');
        state.activeTourImageIdx = 0;
        renderOverlaysOnly();
        break;
      case 'set-tour-img':
        state.activeTourImageIdx = Number(el.getAttribute('data-index')) || 0;
        renderOverlaysOnly();
        break;
      case 'open-manager':
        state.managerOpen = true;
        state.editingTourId = null;
        renderOverlaysOnly();
        break;
      case 'manager-new':
        state.editingTourId = '__new__';
        renderOverlaysOnly();
        break;
      case 'manager-edit':
        state.editingTourId = el.getAttribute('data-id');
        renderOverlaysOnly();
        break;
      case 'manager-cancel':
        state.editingTourId = null;
        renderOverlaysOnly();
        break;
      case 'manager-delete': {
        var delId = el.getAttribute('data-id');
        state.tours = state.tours.filter(function (item) { return item.id !== delId; });
        state.hasCustomTours = true;
        writeStorage(STORAGE_TOURS, state.tours);
        render();
        break;
      }
      case 'manager-reset':
        state.tours = deepClone(DATA.defaultTours);
        state.hasCustomTours = false;
        try { window.localStorage.removeItem(STORAGE_TOURS); } catch (_err) {}
        render();
        break;
      case 'reviews-scroll': {
        var track = document.getElementById('reviews-track');
        if (track) {
          track.scrollBy({ left: el.getAttribute('data-dir') === 'prev' ? -380 : 380, behavior: 'smooth' });
        }
        break;
      }
      case 'toggle-review-lang': {
        var revId = el.getAttribute('data-id');
        state.showOriginalMap[revId] = !state.showOriginalMap[revId];
        render();
        break;
      }
      case 'open-review-modal':
        state.reviewModalOpen = true;
        state.reviewRating = 5;
        state.reviewError = '';
        renderOverlaysOnly();
        break;
      case 'set-review-rating':
        state.reviewRating = Number(el.getAttribute('data-rating')) || 5;
        renderOverlaysOnly();
        break;
      case 'toggle-faq': {
        var faqId = el.getAttribute('data-id');
        state.faqOpenId = state.faqOpenId === faqId ? null : faqId;
        render();
        break;
      }
      case 'reset-contact':
        state.contactSubmitted = false;
        state.contactWaUrl = '';
        state.contactDraft = { name: '', email: '', tour: 'custom', date: '', guests: '2', message: '' };
        render();
        break;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (state.mobileMenuOpen || state.lightboxIndex !== null || state.activeTourId || state.managerOpen || state.reviewModalOpen) {
        closeAllOverlays();
      }
    } else if (state.lightboxIndex !== null) {
      var items = getFilteredGallery();
      if (!items.length) return;
      if (e.key === 'ArrowLeft') {
        state.lightboxIndex = (state.lightboxIndex - 1 + items.length) % items.length;
        renderOverlaysOnly();
      } else if (e.key === 'ArrowRight') {
        state.lightboxIndex = (state.lightboxIndex + 1) % items.length;
        renderOverlaysOnly();
      }
    }
  });

  function initScrollListener() {
    if (scrollInitialized) return;
    scrollInitialized = true;
    window.addEventListener('scroll', function () {
      var header = document.getElementById('site-header');
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* ---------- Boot ---------- */
  function init() {
    render();
    initScrollListener();
    startHeroTimer();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
