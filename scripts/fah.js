(function () {
  var root = document.querySelector('.fah');
  if (!root || root.getAttribute('data-fah-ready')) return;
  root.setAttribute('data-fah-ready', '1');
  root.classList.add('is-js');
  var cfg = {};
  try { cfg = JSON.parse(root.getAttribute('data-fah')) || {}; } catch (err) { cfg = {}; }
  var $ = function (sel, el) { return (el || root).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || root).querySelectorAll(sel)); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Apply published content to previously pasted Tilda blocks. */
  var publication = /* TILDA_PAGE_COPY */ null;
  if (publication && root.closest('#allrecords')) {
    var copy = publication.languages[root.lang];
    if (copy) {
      var lead = $('.fah-cover__lead');
      if (lead) lead.textContent = copy.lead;
      var cover = $('.fah-cover__visual .fah-zoom');
      if (cover) cover.innerHTML = copy.heroImage;
      $$('[data-room]').forEach(function (room) {
        var id = room.dataset.room;
        var slides = copy.roomSlides[id];
        var track = $('.fah-track', room);
        if (slides && track) track.innerHTML = slides;
        var connecting = copy.connectingRooms[id];
        if (!connecting) return;
        var media = $('.fah-room__media', room);
        if (media) (media.closest('figure') || media).remove();
        var subtitle = $('.fah-room__subtitle', room);
        subtitle.textContent = connecting.subtitle;
        subtitle.parentElement.replaceChildren(connecting.name + ' ', subtitle);
        $('.fah-room__text', room).textContent = connecting.text;
        $('.fah-room__specs', room).textContent = connecting.specs;
        $('[data-room-tab="' + id + '"] .fah-tab__name').textContent = connecting.tab_name;
      });
      var foot = $('.fah-footer');
      $$('.fah-sky, .fah-city, .fah-skybar, .fah-footer__bottom .fah-langs', foot).forEach(function (el) { el.remove(); });
      $('h2', foot).textContent = copy.contactTitle;
      var roomTabs = $('.fah-tabs');
      if (roomTabs && !$('.fah-room-picker')) {
        roomTabs.id = 'fah-room-tabs';
        roomTabs.setAttribute('aria-label', copy.roomPickerLabel);
        roomTabs.insertAdjacentHTML('beforebegin', copy.roomPicker);
      }
      var benefits = $('.fah-benefits');
      var reviews = $('.fah-reviews');
      if (benefits) benefits.outerHTML = copy.benefits;
      else if (reviews) reviews.insertAdjacentHTML('beforebegin', copy.benefits);
      var checkin = $('.fah-stay li');
      if (checkin) {
        var label = document.createElement('span');
        var time = document.createElement('strong');
        label.textContent = copy.checkin[1];
        time.textContent = copy.checkin[0];
        checkin.replaceChildren(label, time);
      }
    }
    var contactMap = $('.fah-footer__actions a[href*="google.com/maps"]');
    if (contactMap && publication.contactMapUrl) contactMap.href = publication.contactMapUrl;
    var retiredQr = $('.fah-contact-qr');
    if (retiredQr) retiredQr.remove();
  }


  /* ---------- header (optional: on axis-hotels.com the site's Tilda menu is used instead) ---------- */
  var header = $('.fah-header');
  var hero = $('.fah-hero');
  var lastY = window.scrollY;
  function onScrollHeader() {
    if (!header) return;
    var y = window.scrollY;
    header.classList.toggle('is-solid', y > 40);
    header.classList.toggle('is-hidden', y > 500 && y > lastY + 4 && !header.classList.contains('is-menu'));
    if (y < lastY - 4) header.classList.remove('is-hidden');
    lastY = y;
  }
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  var burger = $('.fah-burger');
  var menu = $('.fah-menu');
  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.classList.toggle('is-open', open);
    header.classList.toggle('is-menu', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }
  if (burger) burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  if (menu) menu.addEventListener('click', function (ev) { if (ev.target.closest('a')) setMenu(false); });

  /* ---------- the site's fixed Tilda menu above the page: keep the hero clear of it ---------- */
  function measureSiteMenu() {
    var bottom = 0;
    Array.prototype.forEach.call(document.querySelectorAll('#axis-global-nav, #axis-nav, .tmenu-mobile, .t-menu-base, .t228__maincontainer, .t-menu__wrapper'), function (el) {
      if (root.contains(el)) return;
      var st = getComputedStyle(el);
      if (st.position !== 'fixed' || st.display === 'none' || st.visibility === 'hidden') return;
      var r = el.getBoundingClientRect();
      if (r.top <= 1 && r.height > 0 && r.height < 200) bottom = Math.max(bottom, r.bottom);
    });
    root.classList.toggle('fah-has-global-nav', bottom > 0);
    root.style.setProperty('--site-menu', Math.round(bottom) + 'px');
  }
  var mobileNavigation = $('.fah-netmobile');
  if (mobileNavigation) {
    mobileNavigation.addEventListener('click', function (ev) {
      if (ev.target.closest('a')) mobileNavigation.open = false;
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && mobileNavigation.open) {
        mobileNavigation.open = false;
        mobileNavigation.querySelector('summary').focus();
      }
    });
  }
  measureSiteMenu();
  window.addEventListener('load', measureSiteMenu);
  window.addEventListener('resize', measureSiteMenu);

  var offersTrack = $('.fah-offers__track');
  if (offersTrack) {
    var offerButtons = $$('[data-offer-step]');
    function updateOfferButtons() {
      offerButtons[0].disabled = offersTrack.scrollLeft < 2;
      offerButtons[1].disabled = offersTrack.scrollLeft + offersTrack.clientWidth >= offersTrack.scrollWidth - 2;
    }
    offerButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var slides = offersTrack.children;
        var distance = slides[1].offsetLeft - slides[0].offsetLeft;
        offersTrack.scrollBy({ left: Number(button.dataset.offerStep) * distance, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
    offersTrack.addEventListener('scroll', updateOfferButtons, { passive: true });
    window.addEventListener('resize', updateOfferButtons);
    updateOfferButtons();
  }

  /* hero slideshow */
  var slides = $$('.fah-arch__slide');
  var si = 0;
  if (slides.length > 1 && !reduce) {
    setInterval(function () {
      if (document.hidden) return;
      slides[si].classList.remove('is-on');
      si = (si + 1) % slides.length;
      slides[si].classList.add('is-on');
    }, 5200);
  }

  /* ---------- booking widget ---------- */
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addDays(s, n) { var d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); }
  function nightsBetween(a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5); }
  function nightsWord(n) {
    var f = cfg.nights || ['night', 'nights'];
    if (f.length === 3) { var m = n % 100, k = n % 10; return m > 10 && m < 20 ? f[2] : k === 1 ? f[0] : k > 1 && k < 5 ? f[1] : f[2]; }
    return n === 1 ? f[0] : f[1];
  }
  var today = iso(new Date());
  var bform = $('[data-fah-booking]');
  var bin = bform.elements.checkin, bout = bform.elements.checkout, nightsOut = $('.fah-booking__nights');
  bin.min = today; bin.value = today; bout.min = addDays(today, 1); bout.value = addDays(today, 1);
  function syncNights() {
    if (bout.value <= bin.value) bout.value = addDays(bin.value, 1);
    bout.min = addDays(bin.value, 1);
    var n = nightsBetween(bin.value, bout.value);
    nightsOut.textContent = n > 0 ? n + ' ' + nightsWord(n) : '';
  }
  bin.addEventListener('change', syncNights);
  bout.addEventListener('change', syncNights);
  syncNights();
  function barData() {
    return { checkin: bin.value, checkout: bout.value, guests: bform.elements.guests.value,
      nights: String(Math.max(1, nightsBetween(bin.value, bout.value))) };
  }
  function withDates(url, data) {
    var p = cfg.params || {}, q = [];
    Object.keys(p).forEach(function (k) { if (data && data[k]) q.push(encodeURIComponent(p[k]) + '=' + encodeURIComponent(data[k])); });
    return q.length ? url + (url.indexOf('?') < 0 ? '?' : '&') + q.join('&') : url;
  }
  bform.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var data = barData();
    location.href = cfg.booking ? withDates(cfg.booking, data) : '#fah-contacts';
  });
  $$('[data-fah-book]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      if (!cfg.booking) return;
      ev.preventDefault();
      location.href = withDates(a.getAttribute('href'), barData());
    });
  });

  /* ---------- intro: words light up while scrolling ---------- */
  var words = $$('[data-fah-words] span');
  var wordsBox = $('[data-fah-words]');
  function onWords() {
    var r = wordsBox.getBoundingClientRect(), vh = window.innerHeight;
    var p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
    var lit = Math.round(Math.max(0, Math.min(1, p)) * words.length);
    for (var i = 0; i < words.length; i++) words[i].classList.toggle('is-lit', i < lit);
  }
  if (!wordsBox) { /* no intro block */ }
  else if (reduce) words.forEach(function (w) { w.classList.add('is-lit'); });
  else { window.addEventListener('scroll', onWords, { passive: true }); onWords(); }

  /* ---------- galleries (rooms) ---------- */
  function gallery(box) {
    if (!box) return function () {};
    var track = $('.fah-track', box), prev = $('.fah-prev', box), next = $('.fah-next', box), count = $('.fah-count', box);
    if (!track) return function () {};
    var total = track.children.length;
    function idx() { return Math.round(track.scrollLeft / Math.max(track.clientWidth, 1)); }
    function update() { var i = idx(); count.textContent = (i + 1) + ' / ' + total; prev.disabled = i <= 0; next.disabled = i >= total - 1; }
    function go(step) { track.scrollTo({ left: (idx() + step) * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' }); }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    var t; track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
    update();
    return update;
  }
  var galleryUpdaters = {};
  $$('.fah-room').forEach(function (room) { galleryUpdaters[room.getAttribute('data-room')] = gallery($('.fah-room__media', room)); });

  /* ---------- rooms: tabs, "who's travelling", size to scale ---------- */
  var tabs = $$('[data-room-tab]');
  var rooms = $$('.fah-room');
  var squares = $$('.fah-scale rect');
  var pickerSteps = $$('[data-room-step]');
  var pickerCount = $('.fah-room-picker__count');
  var pickerDetails = $('.fah-room-picker__details');
  var selectedRoom = 0;
  function showRoom(id, scroll) {
    selectedRoom = tabs.findIndex(function (t) { return t.dataset.roomTab === id; });
    tabs.forEach(function (t) { var on = t.getAttribute('data-room-tab') === id; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); });
    rooms.forEach(function (r) { r.classList.toggle('is-on', r.getAttribute('data-room') === id); });
    squares.forEach(function (s) { s.classList.toggle('is-on', s.getAttribute('data-room-ref') === id); });
    if (galleryUpdaters[id]) setTimeout(galleryUpdaters[id], 30);
    var tab = tabs[selectedRoom];
    if (tab && tab.parentElement.scrollWidth > tab.parentElement.clientWidth) {
      var list = tab.parentElement;
      var offset = tab.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
      list.scrollTo({ left: offset - 2, behavior: reduce ? 'auto' : 'smooth' });
    }
    if (pickerCount) {
      pickerCount.textContent = (selectedRoom + 1) + ' / ' + tabs.length;
      pickerSteps[0].disabled = selectedRoom <= 0;
      pickerSteps[1].disabled = selectedRoom >= tabs.length - 1;
    }
    if (scroll && window.innerWidth < 900) $('.fah-rooms__stage').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  pickerSteps.forEach(function (button) {
    button.addEventListener('click', function () {
      var tab = tabs[selectedRoom + Number(button.dataset.roomStep)];
      if (tab) showRoom(tab.dataset.roomTab);
    });
  });
  if (pickerDetails) pickerDetails.addEventListener('click', function () {
    var heading = $('.fah-room.is-on .fah-room__main h3');
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
  tabs.forEach(function (t) { t.addEventListener('click', function () { showRoom(t.getAttribute('data-room-tab')); }); });
  squares.forEach(function (s) { s.style.cursor = 'pointer'; s.addEventListener('click', function () { showRoom(s.getAttribute('data-room-ref')); }); });
  showRoom(tabs[0].getAttribute('data-room-tab'));
  var fitChips = $$('[data-fit]');
  fitChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var on = chip.getAttribute('aria-pressed') !== 'true';
      fitChips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip && on ? 'true' : 'false'); });
      var fit = on ? chip.getAttribute('data-fit') : '';
      var first = null;
      tabs.forEach(function (t) {
        var m = fit && (' ' + t.getAttribute('data-fits') + ' ').indexOf(' ' + fit + ' ') > -1;
        t.classList.toggle('is-match', !!m);
        if (m && !first) first = t;
      });
      if (first) showRoom(first.getAttribute('data-room-tab'), true);
    });
  });
  if (location.hash) {
    var hashRoom = rooms.filter(function (r) { return '#' + r.id === location.hash; })[0];
    if (hashRoom) showRoom(hashRoom.getAttribute('data-room'));
  }

  /* ---------- hotel strip: drag to scroll ---------- */
  $$('[data-fah-drag]').forEach(function (strip) {
    var down = false, moved = false, x0 = 0, s0 = 0;
    strip.addEventListener('pointerdown', function (ev) { if (ev.pointerType !== 'mouse') return; down = true; moved = false; x0 = ev.clientX; s0 = strip.scrollLeft; });
    window.addEventListener('pointermove', function (ev) {
      if (!down) return;
      var dx = ev.clientX - x0;
      if (Math.abs(dx) > 5) { moved = true; strip.classList.add('is-grabbing'); }
      strip.scrollLeft = s0 - dx;
    });
    window.addEventListener('pointerup', function () { down = false; setTimeout(function () { strip.classList.remove('is-grabbing'); }, 0); });
    strip.addEventListener('click', function (ev) { if (moved) { ev.stopPropagation(); ev.preventDefault(); moved = false; } }, true);
  });

  /* ---------- neighbourhood map and public transport ---------- */
  var placeItems = $$('[data-place]', $('.fah-places'));
  var markers = $$('.fah-marker');
  var selectedPlace = $('.fah-map__selected');
  var placeToggle = $('.fah-places__toggle');
  var moreLabel = placeToggle.textContent;
  var allPlaces = false;
  var activeCategory = 'all';
  var activePlace;
  function focusPlace(id) {
    var place;
    activePlace = id;
    placeItems.forEach(function (li) {
      var on = li.getAttribute('data-place') === id;
      li.classList.toggle('is-on', on);
      $('button', li).setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) place = li;
    });
    markers.forEach(function (marker) {
      var on = marker.getAttribute('data-place') === id;
      marker.classList.toggle('is-on', on);
      if (on) marker.parentNode.appendChild(marker);
    });
    var pin = $('.fah-hotelpin');
    if (pin) pin.parentNode.appendChild(pin);
    if (place) {
      var name = $('.fah-place__name', place).firstChild.textContent;
      var time = $('.fah-place__min', place).textContent;
      selectedPlace.textContent = selectedPlace.getAttribute('data-place-label') + ': ' + name + ' · ' + time;
    }
  }
  function updatePlaces() {
    var first;
    placeItems.forEach(function (li, index) {
      li.hidden = activeCategory === 'all' ? !allPlaces && index >= 4 : li.getAttribute('data-cat') !== activeCategory;
      if (!li.hidden && !first) first = li;
    });
    placeToggle.hidden = activeCategory !== 'all' || placeItems.length <= 4;
    placeToggle.setAttribute('aria-expanded', allPlaces ? 'true' : 'false');
    placeToggle.textContent = allPlaces ? placeToggle.getAttribute('data-less') : moreLabel;
    markers.forEach(function (marker) {
      var place = placeItems.find(function (li) { return li.getAttribute('data-place') === marker.getAttribute('data-place'); });
      marker.classList.toggle('is-dim', place && place.hidden);
    });
    var currentVisible = placeItems.some(function (li) { return !li.hidden && li.getAttribute('data-place') === activePlace; });
    if (!currentVisible && first) focusPlace(first.getAttribute('data-place'));
  }
  placeItems.forEach(function (li) {
    $('button', li).addEventListener('click', function () { focusPlace(li.getAttribute('data-place')); });
  });
  markers.forEach(function (marker) {
    marker.addEventListener('click', function () { focusPlace(marker.getAttribute('data-place')); });
  });
  placeToggle.addEventListener('click', function () { allPlaces = !allPlaces; updatePlaces(); });
  $$('[data-cat]', $('.fah-area .fah-chips')).forEach(function (chip, _, all) {
    chip.addEventListener('click', function () {
      activeCategory = chip.getAttribute('data-cat');
      all.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      updatePlaces();
    });
  });
  updatePlaces();

  var routeSelect = $('[data-route-select]');
  var routes = $$('[data-route]');
  function showRoute() {
    routes.forEach(function (r) { r.classList.toggle('is-on', r.getAttribute('data-route') === routeSelect.value); });
    markers.forEach(function (marker) { marker.classList.remove('is-dim'); });
    focusPlace(routeSelect.options[routeSelect.selectedIndex].getAttribute('data-walk'));
  }
  routeSelect.addEventListener('change', showRoute);

  var segs = $$('.fah-seg__btn'), modePanels = $$('[data-mode-panel]');
  segs.forEach(function (button) {
    button.addEventListener('click', function () {
      var mode = button.getAttribute('data-mode');
      segs.forEach(function (b) {
        var on = b === button;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      modePanels.forEach(function (p) { p.classList.toggle('is-on', p.getAttribute('data-mode-panel') === mode); });
      if (mode === 'transit') showRoute();
      else updatePlaces();
    });
  });

  /* ---------- lightbox ---------- */
  var box = $('.fah-lightbox'), boxImg = $('img', box), caption = $('.fah-lightbox__caption', box);
  var items = [], pos = 0, lastFocus = null;
  function show(i) {
    pos = (i + items.length) % items.length;
    var im = items[pos];
    boxImg.src = im.getAttribute('data-full') || im.currentSrc || im.src;
    boxImg.alt = im.alt;
    caption.textContent = im.alt + '  ·  ' + (pos + 1) + ' / ' + items.length;
  }
  function close() { box.hidden = true; boxImg.removeAttribute('src'); document.documentElement.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  root.addEventListener('click', function (ev) {
    var btn = ev.target.closest('.fah-zoom');
    if (!btn) return;
    var group = btn.closest('.fah-track, .fah-strip__track, .fah-peek, .fah-hotel__photos, .fah-cover__visual');
    var all = $$('.fah-zoom', group);
    items = all.map(function (z) { return $('img', z); });
    lastFocus = btn;
    show(all.indexOf(btn));
    box.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    $('.fah-lb-close', box).focus();
  });
  $('.fah-lb-close', box).addEventListener('click', close);
  $('.fah-prev', box).addEventListener('click', function () { show(pos - 1); });
  $('.fah-next', box).addEventListener('click', function () { show(pos + 1); });
  box.addEventListener('click', function (ev) { if (ev.target === box) close(); });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && menu && menu.classList.contains('is-open')) setMenu(false);
    if (box.hidden) return;
    if (ev.key === 'Escape') close();
    else if (ev.key === 'ArrowLeft') show(pos - 1);
    else if (ev.key === 'ArrowRight') show(pos + 1);
  });
  var x0 = null;
  box.addEventListener('touchstart', function (ev) { x0 = ev.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (ev) {
    if (x0 === null) return;
    var dx = ev.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(pos + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  /* ---------- reveal on scroll, mobile booking bar ---------- */
  if ('IntersectionObserver' in window) {
    $$('.fah-head, .fah-numbers li, .fah-rooms__grid, .fah-hotel__head, .fah-stay, .fah-hotel__photos, .fah-area__grid, .fah-footer__grid')
      .forEach(function (el) { if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add('fah-reveal'); });
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); rio.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.fah-reveal').forEach(function (el) { rio.observe(el); });
    var bar = $('.fah-bookbar'), footer = $('.fah-footer'), heroOn = true, footOn = false;
    var bio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.target === hero) heroOn = en.isIntersecting; else footOn = en.isIntersecting; });
      bar.classList.toggle('is-visible', !heroOn && !footOn);
    });
    bio.observe(hero); bio.observe(footer);
  }
})();
