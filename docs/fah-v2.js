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
  var publication = {"languages": {"en": {"lead": "Walk to the BTS Skytrain, MRT, street food and Silom’s bars. Check in from 15:00 and settle into a clean, cosy room with reliable Wi-Fi for work.", "checkin": ["15:00", "Check-in from"], "heroImage": "<img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg 1400w\" sizes=\"(max-width: 680px) 100vw, 69vw\" alt=\"Penthouse Suite: Bed between two windows\" fetchpriority=\"high\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg\">", "roomSlides": {"standard-double": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 1 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: Bed and entryway\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 2 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: Bed and dressing table\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 3 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: TV and bathroom entrance\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 4 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: Bathroom\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-1400.jpg\"></button></li>", "deluxe-twin": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 1 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: Two separate beds\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 2 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: Beds by the window and TV\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 3 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: Table with kettle and TV\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 4 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: Bathroom\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-1400.jpg\"></button></li>", "deluxe-double": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 1 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: Bedroom with a large window\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 2 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: Room variant with a feature wall\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 3 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: Table by the window and TV\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 4 of 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: Bathroom\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-1400.jpg\"></button></li>", "penthouse-suite": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 1 of 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: Bed and wide view of the bedroom\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 2 of 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: Bed between two windows\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 3 of 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: Living area and bedroom\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 4 of 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: Kitchen\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Open photo 5 of 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: Bathroom\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-1400.jpg\"></button></li>"}}, "ru": {"lead": "До станций BTS и MRT, уличных закусочных и баров Силома легко дойти пешком. Заезд с 15:00. В номерах чисто и уютно, есть стабильный Wi-Fi для работы.", "checkin": ["15:00", "Заезд с"], "heroImage": "<img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg 1400w\" sizes=\"(max-width: 680px) 100vw, 69vw\" alt=\"Penthouse Suite: Кровать между двумя окнами\" fetchpriority=\"high\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg\">", "roomSlides": {"standard-double": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 1 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: Кровать и прихожая\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 2 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: Кровать и туалетный столик\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 3 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: Телевизор и вход в ванную\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 4 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: Ванная комната\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-1400.jpg\"></button></li>", "deluxe-twin": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 1 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: Две отдельные кровати\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 2 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: Кровати у окна и телевизор\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 3 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: Столик с чайником и телевизор\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 4 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: Ванная комната\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-1400.jpg\"></button></li>", "deluxe-double": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 1 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: Спальня с большим окном\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 2 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: Вариант оформления с акцентной стеной\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 3 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: Столик у окна и телевизор\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 4 из 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: Ванная комната\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-1400.jpg\"></button></li>", "penthouse-suite": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 1 из 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: Кровать и общий вид спальни\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 2 из 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: Кровать между двумя окнами\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 3 из 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: Гостиная и спальня\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 4 из 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: Кухня\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"Открыть фото 5 из 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: Ванная комната\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-1400.jpg\"></button></li>"}}, "th": {"lead": "เดินถึงสถานี BTS และ MRT ร้านอาหารริมทาง และบาร์ในสีลมได้สะดวก เช็กอินได้ตั้งแต่ 15:00 น. พักในห้องสะอาดและอบอุ่น พร้อม Wi-Fi ที่เสถียรสำหรับทำงาน", "checkin": ["15:00 น.", "เช็กอินได้ตั้งแต่"], "heroImage": "<img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg 1400w\" sizes=\"(max-width: 680px) 100vw, 69vw\" alt=\"Penthouse Suite: เตียงระหว่างหน้าต่างสองบาน\" fetchpriority=\"high\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg\">", "roomSlides": {"standard-double": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 1 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: เตียงและทางเข้าห้อง\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-12-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 2 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: เตียงและโต๊ะเครื่องแป้ง\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-17-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 3 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: ทีวีและทางเข้าห้องน้ำ\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-01-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 4 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Standard Double: ห้องน้ำ\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/standard-double-photo-13-1400.jpg\"></button></li>", "deluxe-twin": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 1 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: เตียงเดี่ยวสองเตียง\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0091-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 2 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: เตียงริมหน้าต่างและทีวี\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0094-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 3 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: โต๊ะพร้อมกาต้มน้ำและทีวี\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0106-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 4 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Twin: ห้องน้ำ\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-twin-0111-1400.jpg\"></button></li>", "deluxe-double": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 1 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: ห้องนอนพร้อมหน้าต่างบานใหญ่\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0145-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 2 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: ห้องอีกแบบพร้อมผนังตกแต่ง\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0117-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 3 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: โต๊ะริมหน้าต่างและทีวี\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0164-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 4 จาก 4\"><img src=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Deluxe Double: ห้องน้ำ\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/deluxe-double-0152-1400.jpg\"></button></li>", "penthouse-suite": "<li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 1 จาก 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: เตียงและภาพมุมกว้างของห้องนอน\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-15-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 2 จาก 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: เตียงระหว่างหน้าต่างสองบาน\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-30-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 3 จาก 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: ห้องนั่งเล่นและห้องนอน\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-40-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 4 จาก 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: ห้องครัว\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-08-1400.jpg\"></button></li><li><button type=\"button\" class=\"fah-zoom\" aria-label=\"เปิดรูป 5 จาก 5\"><img src=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-700.jpg\" srcset=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-700.jpg 700w, https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-1400.jpg 1400w\" sizes=\"(min-width: 900px) 60vw, 100vw\" alt=\"Penthouse Suite: ห้องน้ำ\" loading=\"lazy\" decoding=\"async\" data-full=\"https://axis-hotels.github.io/thefah-site/img/penthouse-photo-21-1400.jpg\"></button></li>"}}}, "contactMapUrl": "https://maps.app.goo.gl/B1QZEiZK7KxkENbh9"};
  if (publication && root.closest('#allrecords')) {
    var copy = publication.languages[root.lang];
    if (copy) {
      var lead = $('.fah-cover__lead');
      if (lead) lead.textContent = copy.lead;
      var cover = $('.fah-cover__visual .fah-zoom');
      if (cover) cover.innerHTML = copy.heroImage;
      $$('[data-room]').forEach(function (room) {
        var slides = copy.roomSlides[room.dataset.room];
        var track = $('.fah-track', room);
        if (slides && track) track.innerHTML = slides;
      });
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

  /* ---------- sky: Bangkok time, draggable sun ---------- */
  var skyPanel = $('.fah-footer');
  var KEYS = [
    [0, '#060F1E', '#0E2140', '#1B3358'], [4.8, '#0C1830', '#23335C', '#5A5584'], [6, '#3E5F98', '#C98E98', '#F4C49E'],
    [7.2, '#5E9BD4', '#A8CBEA', '#F3E1C6'], [12, '#3F86CC', '#86BCE8', '#D5E9F7'], [16.5, '#4C86C2', '#A7C4DF', '#F1DDBE'],
    [18.2, '#2D3D78', '#C0627A', '#F2A65A'], [19.3, '#141E44', '#3B3A6E', '#9A5C7A'], [20.5, '#081427', '#10264A', '#1F3A60'],
    [24, '#060F1E', '#0E2140', '#1B3358']
  ];
  function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function mix(a, b, t) { var x = hex(a), y = hex(b); return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(x[i] + (y[i] - x[i]) * t); }).join(',') + ')'; }
  function lum(rgb) { var p = rgb.match(/\d+/g).map(Number); return (0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2]) / 255; }
  function phaseOf(h) { return h < 5.3 || h >= 19.6 ? 'night' : h < 7 ? 'dawn' : h < 17.6 ? 'day' : 'dusk'; }
  function bangkokHours() { var d = new Date(); return ((d.getUTCHours() + 7) % 24) + d.getUTCMinutes() / 60; }
  var dial = $('.fah-dial__range');
  var timeOut = $('.fah-dial__time');
  var phaseOut = $('.fah-dial__phase');
  var nowBtn = $('.fah-dial__now');
  var phases = {};
  try { phases = JSON.parse(root.getAttribute('data-phases') || '{}'); } catch (err) { phases = {}; }
  function setSky(h, live) {
    var i = 0;
    while (i < KEYS.length - 2 && h >= KEYS[i + 1][0]) i++;
    var a = KEYS[i], b = KEYS[i + 1], t = (h - a[0]) / (b[0] - a[0]);
    var c1 = mix(a[1], b[1], t), c2 = mix(a[2], b[2], t), c3 = mix(a[3], b[3], t);
    var light = (lum(c1) + lum(c2)) / 2 > 0.55;
    var s = skyPanel.style;
    s.setProperty('--sky1', c1); s.setProperty('--sky2', c2); s.setProperty('--sky3', c3);
    var day = h >= 6 && h < 18.6;
    var p = day ? (h - 6) / 12.6 : ((h >= 18.6 ? h - 18.6 : h + 5.4) / 11.4);
    var x = 8 + p * 84, y = 62 - Math.sin(p * Math.PI) * 50;
    s.setProperty('--sun-x', x + '%'); s.setProperty('--sun-y', y + '%');
    s.setProperty('--sun-c', day ? (h < 7.5 || h > 17 ? '#FFC98A' : '#FFF4D6') : '#E9EEF6');
    s.setProperty('--sun-glow', day ? 'rgba(255,214,150,.45)' : 'rgba(233,238,246,.25)');
    s.setProperty('--sun-glow2', day ? 'rgba(255,214,150,.18)' : 'rgba(233,238,246,.08)');
    s.setProperty('--sun-s', day ? '54px' : '34px');
    var night = h < 5.6 || h >= 19.2 ? 1 : h < 6.6 ? (6.6 - h) : h > 18.2 ? (h - 18.2) : 0;
    s.setProperty('--stars', String(Math.min(1, night)));
    s.setProperty('--lights', String(Math.max(0.12, Math.min(1, night * 1.2 + (h > 17.4 && h < 19.2 ? 0.5 : 0)))));
    s.setProperty('--city', light ? 'rgba(16,40,67,.88)' : mix('#040A15', a[1], 0.25));
    var fg = light ? '#102843' : '#F7F4EE';
    s.setProperty('--hero-fg', fg);
    skyPanel.setAttribute('data-phase', phaseOf(h));
    skyPanel.setAttribute('data-fg', light ? 'dark' : 'light');
    var hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    if (mm === 60) { hh = (hh + 1) % 24; mm = 0; }
    timeOut.textContent = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
    phaseOut.textContent = (phases[phaseOf(h)] || phaseOf(h)) + (live ? ' · ' + (phases.now || 'now') : '');
    nowBtn.hidden = !!live;
  }
  var live = true;
  function tick() { if (live) { var h = bangkokHours(); dial.value = h; setSky(h, true); } }
  tick();
  setInterval(tick, 60000);
  dial.addEventListener('input', function () { live = false; skyPanel.classList.add('is-dragging'); setSky(parseFloat(dial.value), false); });
  dial.addEventListener('change', function () { skyPanel.classList.remove('is-dragging'); });
  nowBtn.addEventListener('click', function () { live = true; tick(); });
  window.addEventListener('resize', function () { setSky(parseFloat(dial.value), live); });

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
  function showRoom(id, scroll) {
    tabs.forEach(function (t) { var on = t.getAttribute('data-room-tab') === id; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); });
    rooms.forEach(function (r) { r.classList.toggle('is-on', r.getAttribute('data-room') === id); });
    squares.forEach(function (s) { s.classList.toggle('is-on', s.getAttribute('data-room-ref') === id); });
    if (galleryUpdaters[id]) setTimeout(galleryUpdaters[id], 30);
    var tab = tabs.filter(function (t) { return t.getAttribute('data-room-tab') === id; })[0];
    if (tab && tab.parentNode.scrollWidth > tab.parentNode.clientWidth) tab.parentNode.scrollTo({ left: tab.offsetLeft - 16, behavior: 'smooth' });
    if (scroll && window.innerWidth < 900) $('.fah-rooms__stage').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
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
