(function () {
  'use strict';

  if (window.atv_ui_plugin_loaded) return;
  window.atv_ui_plugin_loaded = true;

  var PLUGIN_ID = 'atv_ui';
  var STYLE_ID = 'atv-ui-css';
  var TOPBAR_ID = 'atv-topbar';
  var SNOW_ID = 'atv-snow-layer';
  var RING_ID = 'atv-sliding-ring';
  var TRAILER_BG_ID = 'atv-trailer-bg';
  var TRAILER_FS_ID = 'atv-trailer-fs';
  var PIN_MODAL_ID = 'atv-pin-modal';

  var currentScript = document.currentScript;
  var scriptSrc = (currentScript && currentScript.src) || '';
  var baseUrl = scriptSrc ? scriptSrc.slice(0, scriptSrc.lastIndexOf('/') + 1) : '';

  // =========================================================================
  // 1. CONSTANTS & DATA
  // =========================================================================

  var CITIES = {
    tbilisi: ['Тбилиси', 41.72, 44.79],
    batumi: ['Батуми', 41.65, 41.64],
    kutaisi: ['Кутаиси', 42.27, 42.70],
    krasnodar: ['Краснодар', 45.04, 38.98],
    moscow: ['Москва', 55.75, 37.62],
    spb: ['Санкт-Петербург', 59.93, 30.31],
    minsk: ['Минск', 53.90, 27.56],
    almaty: ['Алматы', 43.24, 76.89],
    yerevan: ['Ереван', 40.18, 44.51]
  };

  var VOICES = [
    ['santa.mp3', 'Ho ho ho! Merry Christmas!', 'en-US'],
    ['moroz.mp3', 'С Новым годом!', 'ru-RU'],
    ['grinch.mp3', 'Пойду украду ёлку!', 'ru-RU']
  ];

  var COLLECTIONS = [
    { id: 'any', title: 'Любая', query: '' },
    { id: 'newyear', title: 'Новогодние', query: 'with_keywords=207317' },
    { id: 'truestory', title: 'На реальных событиях', query: 'with_keywords=9672' },
    { id: 'romance18', title: 'Романтика 18+', query: 'with_genres=10749&certification_country=US&certification=R', adult: true },
    { id: 'sport', title: 'Спортивные', query: 'with_keywords=6075' },
    { id: 'books', title: 'По книгам', query: 'with_keywords=818' },
    { id: 'twist', title: 'С неожиданным финалом', query: 'with_keywords=10183' },
    { id: 'heist', title: 'Ограбления', query: 'with_keywords=10051' },
    { id: 'family', title: 'Для всей семьи', query: 'with_genres=10751' },
    { id: 'evening', title: 'На вечер', query: 'with_runtime.lte=105&with_runtime.gte=60' }
  ];

  var MOVIE_GENRES = [
    { id: '', title: 'Все' },
    { id: '18', title: 'Драма' },
    { id: '35', title: 'Комедия' },
    { id: '28', title: 'Боевик' },
    { id: '53', title: 'Триллер' },
    { id: '878', title: 'Фантастика' },
    { id: '27', title: 'Ужасы' },
    { id: '9648', title: 'Детектив' }
  ];

  var EXTRA_MOVIE_GENRES = [
    { id: '12', title: 'Приключения' },
    { id: '14', title: 'Фэнтези' },
    { id: '80', title: 'Криминал' },
    { id: '10749', title: 'Мелодрама' },
    { id: '16', title: 'Мультфильм' },
    { id: '99', title: 'Документальный' },
    { id: '36', title: 'История' },
    { id: '10752', title: 'Военный' },
    { id: '10402', title: 'Музыка' },
    { id: '37', title: 'Вестерн' }
  ];

  var TV_GENRES = [
    { id: '', title: 'Все' },
    { id: '18', title: 'Драма' },
    { id: '35', title: 'Комедия' },
    { id: '10759', title: 'Боевик' },
    { id: '9648', title: 'Детектив' },
    { id: '10765', title: 'Фантастика' },
    { id: '80', title: 'Криминал' },
    { id: '10751', title: 'Семейный' }
  ];

  var YEARS = [
    { id: 'any', title: 'Любой', from: '', to: '' },
    { id: '2026', title: '2026', from: '2026-01-01', to: '2026-12-31' },
    { id: '2025', title: '2025', from: '2025-01-01', to: '2025-12-31' },
    { id: '2020_2024', title: '2020–2024', from: '2020-01-01', to: '2024-12-31' },
    { id: '2010_2019', title: '2010–2019', from: '2010-01-01', to: '2019-12-31' },
    { id: 'before_2010', title: 'До 2010', from: '', to: '2009-12-31' },
    { id: 'custom', title: 'Свой период', from: '', to: '' }
  ];

  var RATINGS = [
    { id: 'any', title: 'Любой', val: '' },
    { id: '5', title: 'от 5', val: '5' },
    { id: '6', title: 'от 6', val: '6' },
    { id: '7', title: 'от 7', val: '7' },
    { id: '8', title: 'от 8', val: '8' },
    { id: '9', title: 'от 9', val: '9' }
  ];

  var GENRE_NAMES = {
    28: 'боевик', 12: 'приключения', 16: 'мультфильм', 35: 'комедия',
    80: 'криминал', 99: 'документальный', 18: 'драма', 10751: 'семейный',
    14: 'фэнтези', 36: 'история', 27: 'ужасы', 10402: 'музыка',
    9648: 'детектив', 10749: 'мелодрама', 878: 'фантастика', 53: 'триллер',
    10752: 'военный', 37: 'вестерн', 10759: 'боевик', 10765: 'фантастика'
  };

  var TOP_TABS = [
    { id: 'home', title: 'Главная' },
    { id: 'movies', title: 'Фильмы' },
    { id: 'tv', title: 'Сериалы' },
    { id: 'cartoons', title: 'Мультфильмы' },
    { id: 'my', title: 'Моё' },
    { id: 'search', title: 'Поиск' }
  ];

  var KB_RU = [
    ['й', 'ц', 'у', 'к', 'е', 'н', 'г', 'ш', 'щ', 'з', 'х', 'ъ'],
    ['ф', 'ы', 'в', 'а', 'п', 'р', 'о', 'л', 'д', 'ж', 'э'],
    ['я', 'ч', 'с', 'м', 'и', 'т', 'ь', 'б', 'ю']
  ];

  var KB_EN = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm']
  ];

  var KB_NUM = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    ['-', ':', '/', '(', ')', '!', '?', '.', ',']
  ];

  var DEFAULT_CUSTOM_CATS = [
    { id: 'anime', name: 'Аниме', items: [] },
    { id: 'evening', name: 'Для вечера', items: [] },
    { id: 'kids', name: 'С детьми', items: [] }
  ];

  // Runtime state
  var activeTabId = 'home';
  var clockTimer = null;
  var weatherTimer = null;
  var weatherNet = null;
  var lastVoice = -1;
  var newYearList = false;
  var playerActive = false;
  var currentScreenCtrl = null;
  var topbarFocusIdx = 0;

  // Trailer state
  var trailerHoverTimer = null;
  var trailerSoundTimer = null;
  var trailerProgressTimer = null;
  var trailerCurrentCard = null;
  var trailerYoutubeKey = null;
  var trailerFsOpen = false;
  var trailerReturnCtrl = 'content';
  var trailerVideoCache = {};

  // =========================================================================
  // 2. STORAGE & HELPERS
  // =========================================================================

  function getParam(name, def) {
    try {
      var v = Lampa.Storage.get(name, def);
      if (v === '' || v === null || typeof v === 'undefined') return def;
      return v;
    } catch (e) {
      return def;
    }
  }

  function setParam(name, val) {
    try {
      Lampa.Storage.set(name, val);
    } catch (e) {}
  }

  function isOn(name, def) {
    var fallback = typeof def === 'undefined' ? true : def;
    var v = getParam(name, fallback);
    if (typeof v === 'boolean') return v;
    return v === 'true' || v === '1' || v === 1;
  }

  function getJson(name, def) {
    try {
      var v = Lampa.Storage.get(name, '');
      if (!v) return def;
      if (typeof v === 'string') return JSON.parse(v);
      return v;
    } catch (e) {
      return def;
    }
  }

  function setJson(name, obj) {
    try {
      Lampa.Storage.set(name, JSON.stringify(obj));
    } catch (e) {}
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function notify(msg) {
    try {
      if (window.Lampa && Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(msg);
    } catch (e) {}
  }

  function isHolidaySeason() {
    var d = new Date();
    var m = d.getMonth();
    var day = d.getDate();
    return (m === 11 && day >= 15) || (m === 0 && day <= 14);
  }

  function shouldShowSnow() {
    var mode = String(getParam('ui_newyear', 'auto'));
    if (mode === 'false' || mode === 'off') return false;
    if (mode === 'on') return true;
    return isHolidaySeason();
  }

  function getCustomCats() {
    var cats = getJson('atv_custom_cats', null);
    if (!cats || !cats.length) {
      cats = JSON.parse(JSON.stringify(DEFAULT_CUSTOM_CATS));
      setJson('atv_custom_cats', cats);
    }
    return cats;
  }

  function saveCustomCats(cats) {
    setJson('atv_custom_cats', cats);
  }

  function getHiddenCollections() {
    return getJson('atv_hidden_cols', {});
  }

  function getVisibleCollections() {
    var hidden = getHiddenCollections();
    return COLLECTIONS.filter(function (c) {
      return c.id === 'any' || !hidden[c.id];
    });
  }

  function getCardTitle(card) {
    if (!card) return '';
    return card.title || card.name || card.original_title || card.original_name || 'Без названия';
  }

  function getCardYear(card) {
    if (!card) return '';
    var d = card.release_date || card.first_air_date || '';
    return d ? String(d).slice(0, 4) : '';
  }

  function isTvCard(card) {
    if (!card) return false;
    return !!(card.first_air_date || card.name || card.media_type === 'tv' || card.number_of_seasons);
  }

  function getCardMeta(card) {
    var parts = [];
    var yr = getCardYear(card);
    if (yr) parts.push(yr);
    if (card.genres && card.genres.length) {
      parts.push(card.genres[0].name.toLowerCase());
    } else if (card.genre_ids && card.genre_ids.length && GENRE_NAMES[card.genre_ids[0]]) {
      parts.push(GENRE_NAMES[card.genre_ids[0]]);
    }
    if (card.runtime) {
      var h = Math.floor(card.runtime / 60);
      var m = card.runtime % 60;
      parts.push((h ? h + ' ч ' : '') + (m < 10 ? '0' + m : m) + ' мин');
    } else if (card.number_of_seasons) {
      parts.push(card.number_of_seasons + ' сез.');
    }
    if (card.vote_average && card.vote_average > 0) {
      parts.push('рейтинг ' + Number(card.vote_average).toFixed(1).replace('.', ','));
    }
    return parts.join(', ');
  }

  function getImgUrl(path, size) {
    if (!path) return '';
    var str = String(path);
    if (/^https?:\/\//i.test(str)) return str;
    if (str.charAt(0) !== '/') str = '/' + str;
    var s = size || 'w500';
    try {
      if (window.Lampa && Lampa.TMDB && Lampa.TMDB.image) {
        return Lampa.TMDB.image('t/p/' + s + str);
      }
    } catch (e) {}
    return 'https://image.tmdb.org/t/p/' + s + str;
  }

  function getCardPoster(card) {
    if (!card) return '';
    if (card.poster_path) return getImgUrl(card.poster_path, 'w342');
    if (card.img) return getImgUrl(card.img, 'w342');
    if (card.poster) return getImgUrl(card.poster, 'w342');
    if (card.backdrop_path) return getImgUrl(card.backdrop_path, 'w500');
    return '';
  }

  function getCardBackdrop(card) {
    if (!card) return '';
    if (card.backdrop_path) return getImgUrl(card.backdrop_path, 'w1280');
    if (card.background_image) return getImgUrl(card.background_image, 'w1280');
    return getCardPoster(card);
  }

  function getCardWideThumb(card) {
    if (!card) return '';
    if (card.backdrop_path) return getImgUrl(card.backdrop_path, 'w780');
    if (card.background_image) return getImgUrl(card.background_image, 'w780');
    if (card.poster_path) return getImgUrl(card.poster_path, 'w500');
    if (card.img) return getImgUrl(card.img, 'w500');
    return '';
  }

  function cardColorFallback(card) {
    var palette = ['#27506b', '#6b3540', '#3d5a3a', '#4d3d73', '#73542c', '#285c5c'];
    var id = parseInt((card && card.id) || 0, 10) || getCardTitle(card).length;
    return palette[Math.abs(id) % palette.length];
  }

  function openFullCard(card) {
    if (!card) return;
    stopAllTrailers();
    var method = isTvCard(card) ? 'tv' : 'movie';
    Lampa.Activity.push({
      url: '',
      component: 'full',
      id: card.id,
      method: method,
      card: card,
      source: card.source || 'tmdb'
    });
  }

  function buildTmdbUrl(endpoint) {
    var key = '';
    try {
      if (window.Lampa && Lampa.TMDB && typeof Lampa.TMDB.key === 'function') {
        key = Lampa.TMDB.key();
      }
    } catch (e) {}
    if (!key) key = '4ef0d7355d9ffb5151e987764708ce96';

    var lang = 'ru';
    try {
      if (window.Lampa && Lampa.Storage && typeof Lampa.Storage.field === 'function') {
        lang = Lampa.Storage.field('tmdb_lang') || 'ru';
      }
    } catch (e) {}

    var u = endpoint;
    if (u.indexOf('api_key=') === -1) {
      u += (u.indexOf('?') >= 0 ? '&' : '?') + 'api_key=' + encodeURIComponent(key);
    }
    if (u.indexOf('language=') === -1) {
      u += '&language=' + encodeURIComponent(lang);
    }

    try {
      if (window.Lampa && Lampa.TMDB && typeof Lampa.TMDB.api === 'function') {
        return Lampa.TMDB.api(u);
      }
    } catch (e) {}
    return 'https://api.themoviedb.org/3/' + u;
  }

  function tmdbGet(endpoint, onOk, onErr) {
    var url = buildTmdbUrl(endpoint);

    function fallbackViaSource() {
      try {
        if (window.Lampa && Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb && typeof Lampa.Api.sources.tmdb.get === 'function') {
          Lampa.Api.sources.tmdb.get(
            endpoint,
            {},
            function (data) { if (onOk) onOk(data); },
            function () { if (onErr) onErr(); }
          );
          return;
        }
      } catch (e) {}
      if (onErr) onErr();
    }

    if (window.Lampa && Lampa.Reguest) {
      var net = new Lampa.Reguest();
      net.timeout(10000);
      net.silent(
        url,
        function (data) {
          if (typeof data === 'string') {
            try { data = JSON.parse(data); } catch (e) {}
          }
          if (data && typeof data === 'object' && !data.status_code) {
            if (onOk) onOk(data);
          } else {
            fallbackViaSource();
          }
        },
        fallbackViaSource
      );
      return net;
    }

    $.ajax({
      url: url,
      dataType: 'json',
      success: function (data) { if (onOk) onOk(data); },
      error: fallbackViaSource
    });
    return null;
  }

  function getTimelineInfo(card) {
    var res = { percent: 0, label: '' };
    try {
      if (window.Lampa && Lampa.Timeline && Lampa.Timeline.view && card) {
        var hash = Lampa.Utils && Lampa.Utils.hash ? Lampa.Utils.hash(getCardTitle(card)) : String(card.id);
        var view = Lampa.Timeline.view(hash);
        if (view && view.percent > 0) {
          res.percent = Math.min(100, Math.max(2, Math.round(view.percent)));
          if (view.duration && view.time && view.duration > view.time) {
            var leftMin = Math.max(1, Math.round((view.duration - view.time) / 60));
            if (leftMin >= 60) {
              res.label = 'Осталось ' + Math.floor(leftMin / 60) + ' ч ' + (leftMin % 60) + ' мин';
            } else {
              res.label = 'Осталось ' + leftMin + ' мин';
            }
          }
        }
      }
    } catch (e) {}
    if (!res.label) {
      if (isTvCard(card)) res.label = 'Сериал • ' + (getCardYear(card) || 'Продолжить');
      else res.label = getCardYear(card) || 'Продолжить просмотр';
    }
    return res;
  }

  function getContinueWatching() {
    var items = [];
    try {
      if (window.Lampa && Lampa.Favorite && Lampa.Favorite.get) {
        var hist = Lampa.Favorite.get({ type: 'history' }) || [];
        var seen = {};
        for (var i = 0; i < hist.length; i++) {
          var c = hist[i];
          if (c && c.id && !seen[c.id]) {
            seen[c.id] = true;
            items.push(c);
          }
          if (items.length >= 12) break;
        }
      }
    } catch (e) {}
    return items;
  }

  function getWatchedIdMap() {
    var map = {};
    try {
      if (window.Lampa && Lampa.Favorite && Lampa.Favorite.get) {
        var hist = Lampa.Favorite.get({ type: 'history' }) || [];
        for (var i = 0; i < hist.length; i++) {
          if (hist[i] && hist[i].id) map[String(hist[i].id)] = true;
        }
      }
    } catch (e) {}
    return map;
  }

  function weatherDesc(code) {
    if (code === 0) return 'ясно';
    if (code === 1 || code === 2) return 'малооблачно';
    if (code === 3) return 'облачно';
    if (code === 45 || code === 48) return 'туман';
    if (code >= 51 && code <= 57) return 'морось';
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'дождь';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'снег';
    if (code >= 95) return 'гроза';
    return '';
  }

  // =========================================================================
  // 3. STYLES (ALL 10 MOCKUP SCREENS + 4 FOCUS VARIANTS + GLASS)
  // =========================================================================

  function applyStyles() {
    $('#' + STYLE_ID).remove();

    var designOn = isOn('ui_enabled', true);
    var glassPct = parseInt(getParam('ui_glass', '60'), 10);
    if (isNaN(glassPct) || glassPct < 0) glassPct = 60;
    if (glassPct > 90) glassPct = 90;

    var glassAlpha = Math.max(0.08, Math.min(0.42, (1 - glassPct / 100) * 0.42 + 0.06)).toFixed(2);
    var panelAlpha = Math.max(0.32, Math.min(0.95, 0.95 - (glassPct / 100) * 0.65)).toFixed(2);
    var blurPx = glassPct === 0 ? 0 : 24;
    var focusStyle = String(getParam('ui_focus', 'scale'));

    if (designOn) {
      $('body').addClass('atv-mode');
    } else {
      $('body').removeClass('atv-mode');
    }

    $('body')
      .removeClass('atv-focus-scale atv-focus-ring atv-focus-glow atv-focus-expand')
      .addClass('atv-focus-' + focusStyle);

    var blurCss = blurPx > 0 ? '-webkit-backdrop-filter:blur(' + blurPx + 'px);backdrop-filter:blur(' + blurPx + 'px);' : '';

    var css = '';

    // Base Apple TV Mode overrides (non-destructive: restores stock Lampa if disabled)
    css +=
      'body.atv-mode{background:linear-gradient(135deg,#27506b,#3a2a4d 55%,#0c0e13)!important;color:#fff;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter",system-ui,sans-serif}' +
      'body.atv-mode .background{opacity:0.25!important;transition:opacity .4s ease}' +
      // Hide stock header & sidebar ONLY on our custom Apple TV screens
      'body.atv-mode.atv-custom-screen .head,body.atv-mode.atv-custom-screen .menu{display:none!important}' +
      'body.atv-mode.atv-custom-screen .wrap__left{display:none!important;width:0!important}' +
      'body.atv-mode.atv-custom-screen .wrap__content{padding:0!important;margin:0!important;width:100%!important}' +
      'body.atv-mode.atv-custom-screen .activitys,body.atv-mode.atv-custom-screen .activitys__slides,body.atv-mode.atv-custom-screen .activity,body.atv-mode.atv-custom-screen .activity__body{top:0!important;left:0!important;right:0!important;bottom:0!important;padding:0!important;margin:0!important}' +

      // Native Lampa panels & settings glass styling (Page 10)
      'body.atv-mode .settings{z-index:60!important}' +
      'body.atv-mode .selectbox{z-index:65!important}' +
      'body.atv-mode .modal{z-index:75!important}' +
      'body.atv-mode .settings__content,body.atv-mode .selectbox__content,body.atv-mode .modal__content{' +
        'background:rgba(20,26,42,' + panelAlpha + ')!important;' + blurCss +
        'border-left:1px solid rgba(255,255,255,0.14);' +
      '}' +
      'body.atv-mode .modal__content{border:1px solid rgba(255,255,255,0.18);border-radius:1.2em!important}' +
      'body.atv-mode .settings-folder,body.atv-mode .settings-param,body.atv-mode .selectbox-item{' +
        'border-radius:0.75em!important;background:rgba(255,255,255,' + glassAlpha + ');border:1px solid rgba(255,255,255,0.1);margin-bottom:0.45em;transition:background-color .16s ease,transform .16s ease' +
      '}' +
      'body.atv-mode .settings-folder.focus,body.atv-mode .settings-param.focus,body.atv-mode .selectbox-item.focus{' +
        'background:rgba(255,255,255,0.92)!important;color:#0c0e13!important;border-color:#fff!important' +
      '}' +
      'body.atv-mode .settings-folder.focus *,body.atv-mode .settings-param.focus *,body.atv-mode .selectbox-item.focus *{color:#0c0e13!important}' +
      'body.atv-mode .settings-param__value{color:#ffb547!important;font-weight:600}' +
      'body.atv-mode .settings-param.focus .settings-param__value{color:#9a5800!important}' +

      // Top Navigation Bar (Page 1, 4, 5, 6) — z-index below Lampa Settings/Select/Modal
      '#' + TOPBAR_ID + '{' +
        'position:fixed;top:0;left:0;right:0;z-index:15;height:4.8em;padding:0 3.2em;' +
        'display:none;align-items:center;justify-content:space-between;box-sizing:border-box;' +
        'background:linear-gradient(180deg,rgba(12,14,19,0.72) 0%,rgba(12,14,19,0) 100%);' +
        'transition:opacity .3s ease,transform .3s ease;' +
      '}' +
      'body.atv-mode.atv-custom-screen #' + TOPBAR_ID + '{display:flex}' +
      'body.settings--open #' + TOPBAR_ID + ',body.selectbox--open #' + TOPBAR_ID + ',body.modal--open #' + TOPBAR_ID + '{opacity:0.2;pointer-events:none}' +
      'body.atv-trailer-fs-active #' + TOPBAR_ID + '{opacity:0;pointer-events:none;transform:translateY(-1em)}' +
      '.atv-tb-info{display:flex;align-items:center;gap:0.75em;white-space:nowrap;min-width:11em}' +
      '.atv-tb-time{font-size:1.5em;font-weight:700;color:#fff;letter-spacing:-0.02em}' +
      '.atv-tb-weather{display:flex;flex-direction:column;font-size:0.8em;line-height:1.25;color:#d0d5de}' +
      '.atv-tb-city{font-weight:600;color:#fff}' +
      '.atv-tb-nav{display:flex;align-items:center;gap:0.35em}' +
      '.atv-tb-btn{' +
        'height:2.55em;padding:0 1.15em;border-radius:0.75em;border:0;background:transparent;' +
        'color:#c5cad5;font-size:0.98em;font-weight:600;display:flex;align-items:center;justify-content:center;' +
        'cursor:pointer;white-space:nowrap;transition:background-color .18s ease,color .18s ease,transform .18s ease,box-shadow .18s ease' +
      '}' +
      '.atv-tb-btn.atv-active{background:#fff;color:#0c0e13}' +
      '.atv-tb-btn.atv-focus{background:#fff!important;color:#0c0e13!important;transform:scale(1.06);box-shadow:0 0 0 3px #ffb547,0 6px 20px rgba(0,0,0,0.4)}' +
      '.atv-tb-settings{min-width:6.5em;justify-content:flex-end;display:flex}' +

      // Screen Container (exact deep Apple TV twilight gradient from PDF, transparent when trailer plays)
      '.atv-screen{' +
        'position:relative;z-index:5;width:100%;height:100vh;box-sizing:border-box;overflow-y:auto;overflow-x:hidden;' +
        'padding:5.4em 3.2em 3.5em;color:#fff;scroll-behavior:smooth;' +
        'background:linear-gradient(135deg,#27506b 0%,#3a2a4d 55%,#0c0e13 100%);transition:background .35s ease,opacity .45s ease' +
      '}' +
      'body.atv-trailer-playing .atv-screen{background:transparent}' +
      'body.atv-trailer-playing .background{opacity:0!important}' +
      'body.atv-trailer-playing .activitys,body.atv-trailer-playing .activity{background:transparent!important}' +
      '.atv-screen::-webkit-scrollbar{display:none}' +
      'body.atv-trailer-fs-active .atv-screen{opacity:0;pointer-events:none}' +

      // Shared Glass Panels & Pill Buttons (exact match to Pages 1, 4, 5, 6)
      '.atv-glass{' +
        'background:rgba(255,255,255,' + glassAlpha + ');border:1px solid rgba(255,255,255,0.16);' +
        blurCss + 'border-radius:1.35em' +
      '}' +
      '.atv-btn{' +
        'display:inline-flex;align-items:center;justify-content:center;gap:0.45em;' +
        'height:2.85em;padding:0 1.45em;border-radius:0.75em;border:1px solid rgba(255,255,255,0.12);' +
        'background:rgba(255,255,255,0.13);color:#fff;font-size:0.96em;font-weight:600;' +
        'cursor:pointer;white-space:nowrap;transition:background-color .16s ease,color .16s ease,transform .16s ease,box-shadow .16s ease' +
      '}' +
      '.atv-btn.atv-btn--sm{height:2.2em;padding:0 0.9em;font-size:0.86em;border-radius:0.62em}' +
      '.atv-btn.atv-btn--primary,.atv-btn.atv-btn--selected{background:#fff;border-color:#fff;color:#0c0e13}' +
      '.atv-btn.atv-focus{background:#fff!important;color:#0c0e13!important;border-color:#fff!important;transform:scale(1.06);box-shadow:0 0 0 3px #ffb547,0 8px 22px rgba(0,0,0,0.45)}' +

      // Page 1: Hero Banner
      '.atv-hero{' +
        'position:relative;min-height:14.2em;padding:1.8em 2.2em;margin-bottom:1.6em;overflow:hidden;' +
        'display:flex;flex-direction:column;justify-content:flex-end;gap:0.65em;box-sizing:border-box' +
      '}' +
      '.atv-hero__bg{position:absolute;top:0;left:0;right:0;bottom:0;overflow:hidden;z-index:0}' +
      '.atv-hero__img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;object-position:center 25%;opacity:0.5;display:block;pointer-events:none}' +
      '.atv-hero__scrim{position:absolute;top:0;left:0;right:0;bottom:0;z-index:1;background:linear-gradient(90deg,rgba(12,14,19,0.88) 0%,rgba(12,14,19,0.45) 55%,rgba(12,14,19,0.18) 100%)}' +
      '.atv-hero__inner{position:relative;z-index:2;display:flex;flex-direction:column;gap:0.6em;max-width:75%}' +
      '.atv-hero__title{margin:0;font-size:2.9em;font-weight:800;line-height:1.05;letter-spacing:-0.02em}' +
      '.atv-hero__meta{font-size:0.98em;color:#d0d5de;line-height:1.35}' +
      '.atv-hero__actions{display:flex;gap:0.75em;margin-top:0.35em}' +

      // Rows & Cards (Page 1, 4, 5, 6, 7)
      '.atv-row{margin-bottom:1.5em}' +
      '.atv-row__head{display:flex;align-items:center;justify-content:space-between;margin-bottom:0.75em;gap:1em}' +
      '.atv-row__title{margin:0;font-size:1.2em;font-weight:700;color:#fff}' +
      '.atv-row__track{display:flex;gap:1.15em;overflow-x:auto;overflow-y:visible;padding:0.65em 0.45em 0.9em;margin:-0.65em -0.45em 0;scroll-behavior:smooth}' +
      '.atv-row__track::-webkit-scrollbar{display:none}' +
      '.atv-card__img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;z-index:0;display:block;pointer-events:none}' +

      // Wide Continue Watching Card (Page 1)
      '.atv-card-wide{width:16.5em;flex:0 0 auto;display:flex;flex-direction:column;gap:0.45em;cursor:pointer;position:relative}' +
      '.atv-card-wide__box{' +
        'position:relative;height:7.6em;border-radius:0.85em;overflow:hidden;padding:0.75em;box-sizing:border-box;' +
        'display:flex;flex-direction:column;justify-content:flex-end;gap:0.45em;' +
        'transition:transform .22s cubic-bezier(.22,1,.36,1),box-shadow .22s ease' +
      '}' +
      '.atv-card-wide__box::before{content:"";position:absolute;top:0;left:0;right:0;bottom:0;z-index:1;background:linear-gradient(180deg,rgba(12,14,19,0.06) 15%,rgba(12,14,19,0.88) 100%)}' +
      '.atv-card-wide__title{position:relative;z-index:2;font-size:1em;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.atv-progress{position:relative;z-index:2;height:0.32em;background:rgba(0,0,0,0.52);border-radius:99px;overflow:hidden}' +
      '.atv-progress__bar{height:100%;background:#ffb547;border-radius:99px}' +
      '.atv-card-wide__sub{font-size:0.82em;color:#c5cad5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +

      // Standard Poster Card
      '.atv-card{' +
        'width:10.4em;flex:0 0 auto;display:flex;flex-direction:column;cursor:pointer;position:relative;' +
        'transition:width .26s cubic-bezier(.22,1,.36,1)' +
      '}' +
      '.atv-card__box{' +
        'position:relative;height:14.8em;border-radius:0.9em;overflow:hidden;padding:0.75em;box-sizing:border-box;' +
        'display:flex;flex-direction:column;justify-content:flex-end;gap:0.3em;' +
        'transition:transform .22s cubic-bezier(.22,1,.36,1),box-shadow .22s ease' +
      '}' +
      '.atv-card__box::before{content:"";position:absolute;top:0;left:0;right:0;bottom:0;z-index:1;background:linear-gradient(180deg,rgba(12,14,19,0) 42%,rgba(12,14,19,0.92) 100%)}' +
      '.atv-card__badge{position:absolute;top:0.55em;right:0.55em;z-index:2;background:rgba(12,14,19,0.78);color:#ffb547;font-size:0.74em;font-weight:700;padding:0.2em 0.48em;border-radius:0.45em}' +
      '.atv-card__title{position:relative;z-index:2;font-size:0.96em;font-weight:700;color:#fff;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '.atv-card__sub{position:relative;z-index:2;font-size:0.76em;color:#d5dbe6;display:none;line-height:1.3}' +

      // Grid layout (for My / Catalog / Search)
      '.atv-grid{display:flex;flex-wrap:wrap;gap:1.15em;padding:0.5em 0 1.5em}' +
      '.atv-grid .atv-card{width:10.4em}' +

      // === 4 FOCUS VARIANTS FROM PAGE 9 ===
      // 1. Увеличение
      'body.atv-focus-scale .atv-card.atv-focus,body.atv-focus-scale .atv-card-wide.atv-focus{z-index:10}' +
      'body.atv-focus-scale .atv-card.atv-focus .atv-card__box,body.atv-focus-scale .atv-card-wide.atv-focus .atv-card-wide__box{' +
        'transform:scale(1.08);box-shadow:0 0 0 3.5px #fff,0 14px 32px rgba(0,0,0,0.58)' +
      '}' +
      // 2. Скользящая рамка
      'body.atv-focus-ring .atv-card.atv-focus .atv-card__box,body.atv-focus-ring .atv-card-wide.atv-focus .atv-card-wide__box{transform:scale(1.04)}' +
      '#' + RING_ID + '{' +
        'position:fixed;top:0;left:0;pointer-events:none;z-index:18;border-radius:1em;' +
        'box-shadow:0 0 0 3.5px #fff,0 10px 28px rgba(0,0,0,0.45);opacity:0;' +
        'transition:transform .22s cubic-bezier(.22,1,.36,1),width .22s cubic-bezier(.22,1,.36,1),height .22s cubic-bezier(.22,1,.36,1),opacity .15s ease' +
      '}' +
      // 3. Подъём и свечение
      'body.atv-focus-glow .atv-card.atv-focus,body.atv-focus-glow .atv-card-wide.atv-focus{z-index:10}' +
      'body.atv-focus-glow .atv-card.atv-focus .atv-card__box,body.atv-focus-glow .atv-card-wide.atv-focus .atv-card-wide__box{' +
        'transform:translateY(-0.55em) scale(1.08);box-shadow:0 16px 36px 4px rgba(255,181,71,0.62)' +
      '}' +
      // 4. Раскрытие (фиксированная высота -> НОЛЬ прыжков ряда!)
      'body.atv-focus-expand .atv-row__track .atv-card.atv-focus{width:18.2em;z-index:10}' +
      'body.atv-focus-expand .atv-row__track .atv-card.atv-focus .atv-card__box{box-shadow:0 0 0 3.5px #fff,0 14px 32px rgba(0,0,0,0.6)}' +
      'body.atv-focus-expand .atv-row__track .atv-card.atv-focus .atv-card__sub{display:block}' +
      'body.atv-focus-expand .atv-grid .atv-card.atv-focus .atv-card__box,body.atv-focus-expand .atv-card-wide.atv-focus .atv-card-wide__box{' +
        'transform:scale(1.08);box-shadow:0 0 0 3.5px #fff,0 14px 32px rgba(0,0,0,0.58)' +
      '}' +

      // Page 4: My Categories bar
      '.atv-cats-bar{display:flex;flex-wrap:wrap;gap:0.55em;padding:0.7em 0.9em;margin-bottom:1.25em;align-items:center}' +
      '.atv-cat-actions{display:flex;gap:0.7em;margin-top:0.5em}' +

      // Page 5: Filters screen
      '.atv-filters-box{display:flex;flex-direction:column;gap:0.65em;margin-bottom:1.15em}' +
      '.atv-filter-row{display:flex;align-items:center;gap:0.45em;flex-wrap:wrap}' +
      '.atv-filter-label{width:5.6em;flex:0 0 auto;font-size:0.88em;color:#d0d5de;font-weight:500}' +
      '.atv-filter-toolbar{display:flex;align-items:center;gap:0.55em;flex-wrap:wrap;margin:0.4em 0 1em}' +
      '.atv-filter-toolbar__title{flex:1;font-size:1.12em;font-weight:700;min-width:12em}' +

      // Page 6: Search & Keyboard
      '.atv-search-top{display:flex;gap:0.75em;margin-bottom:1.1em;align-items:center}' +
      '.atv-search-input{' +
        'flex:1;height:3em;padding:0 1.2em;border-radius:0.85em;display:flex;align-items:center;' +
        'font-size:1.15em;font-weight:500;color:#fff;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.18)' +
      '}' +
      '.atv-search-cursor{display:inline-block;width:2px;height:1.15em;background:#ffb547;margin-left:2px;animation:atv-blink 1s step-end infinite}' +
      '@keyframes atv-blink{50%{opacity:0}}' +
      '.atv-kb{display:flex;flex-direction:column;gap:0.42em;margin-bottom:1.1em}' +
      '.atv-kb-row{display:flex;gap:0.38em}' +
      '.atv-kb-key{' +
        'flex:1;height:2.45em;border-radius:0.62em;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.1);' +
        'color:#fff;font-size:0.95em;font-weight:600;display:flex;align-items:center;justify-content:center;cursor:pointer;' +
        'transition:background-color .12s ease,color .12s ease,transform .12s ease' +
      '}' +
      '.atv-kb-key.atv-focus{background:#fff!important;color:#0c0e13!important;transform:scale(1.06)}' +
      '.atv-recent-row{display:flex;align-items:center;gap:0.55em;flex-wrap:wrap;margin-bottom:1em;font-size:0.92em;color:#c5cad5}' +

      // Page 7 & 8: Background Trailer & Fullscreen Delay Trailer Overlay
      '#' + TRAILER_BG_ID + '{position:fixed;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity .5s ease;overflow:hidden;background:#07090d}' +
      '#' + TRAILER_BG_ID + '.atv-active{opacity:1}' +
      '#' + TRAILER_BG_ID + ' iframe{position:absolute;top:50%;left:50%;width:120vw;height:120vh;transform:translate(-50%,-50%);border:0;pointer-events:none}' +
      '#' + TRAILER_BG_ID + ' .atv-trailer-backdrop{position:absolute;inset:0;background-size:cover;background-position:center;animation:atv-kenburns 18s ease-in-out infinite alternate}' +
      '@keyframes atv-kenburns{from{transform:scale(1)}to{transform:scale(1.12)}}' +
      '#' + TRAILER_BG_ID + ' .atv-trailer-vignette{position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,9,13,0.45) 0%,rgba(7,9,13,0.28) 45%,rgba(7,9,13,0.92) 100%)}' +
      '.atv-trailer-badge{position:fixed;top:5.2em;right:3.2em;z-index:16;font-size:0.88em;color:#d5dbe6;background:rgba(12,14,19,0.55);padding:0.4em 0.85em;border-radius:0.65em;border:1px solid rgba(255,255,255,0.14);display:none}' +
      'body.atv-mode:not(.atv-custom-screen) .atv-trailer-badge{top:1.6em;right:3.2em}' +
      'body.atv-trailer-playing .atv-trailer-badge{display:block}' +
      'body.settings--open .atv-trailer-badge,body.selectbox--open .atv-trailer-badge,body.modal--open .atv-trailer-badge,body.atv-trailer-fs-active .atv-trailer-badge{display:none!important}' +

      '#' + TRAILER_FS_ID + '{' +
        'position:fixed;inset:0;z-index:70;padding:3em 3.6em;box-sizing:border-box;display:none;' +
        'flex-direction:column;justify-content:flex-end;gap:0.9em;pointer-events:none;' +
        'background:linear-gradient(180deg,rgba(7,9,13,0) 40%,rgba(7,9,13,0.88) 100%)' +
      '}' +
      'body.atv-trailer-fs-active #' + TRAILER_FS_ID + '{display:flex}' +
      '.atv-tfs__title{margin:0;font-size:3.1em;font-weight:800;color:#fff}' +
      '.atv-tfs__bar{height:0.35em;border-radius:99px;background:rgba(255,255,255,0.26);overflow:hidden}' +
      '.atv-tfs__fill{height:100%;width:0%;background:#ffb547;border-radius:99px;transition:width .5s linear}' +
      '.atv-tfs__hint{font-size:0.96em;color:#d5dbe6}' +

      // Page 2 & 3: Native Full Card Enhancements (keeps Showy / Torrent / MODS intact!)
      'body.atv-mode .full-start-new__poster,body.atv-mode .full-start__poster{border-radius:1.1em!important;overflow:hidden;box-shadow:0 16px 40px rgba(0,0,0,0.5)}' +
      'body.atv-mode .full-start-new__buttons .full-start__button,body.atv-mode .full-start__buttons .full-start__button{' +
        'border-radius:0.85em!important;background:rgba(255,255,255,0.14)!important;border:1px solid rgba(255,255,255,0.16)!important;' +
        blurCss + 'transition:transform .16s ease,background-color .16s ease,color .16s ease' +
      '}' +
      'body.atv-mode .full-start-new__buttons .full-start__button.focus,body.atv-mode .full-start__buttons .full-start__button.focus{' +
        'background:#fff!important;color:#0c0e13!important;transform:scale(1.05)' +
      '}' +
      'body.atv-mode .full-start-new__rate-line>div,body.atv-mode .full-start__rate{border-radius:0.75em!important;background:rgba(255,255,255,0.12)!important;border:1px solid rgba(255,255,255,0.14)}' +
      'body.atv-mode .full-start__rate>div:first-child{color:#ffb547!important;font-weight:700}' +
      '.atv-read-more-btn{display:inline-flex;align-items:center;margin-top:0.55em;padding:0.35em 0.85em;border-radius:0.6em;background:rgba(255,255,255,0.16);color:#fff;font-size:0.85em;font-weight:600;cursor:pointer}' +
      '.atv-read-more-btn.focus{background:#fff!important;color:#0c0e13!important}' +
      'body.atv-mode .full-person__photo{border-radius:50%!important}' +
      'body.atv-mode .full-episode,body.atv-mode .full-review{' +
        'border-radius:0.95em!important;background:rgba(255,255,255,' + glassAlpha + ')!important;border:1px solid rgba(255,255,255,0.14)!important;' + blurCss +
      '}' +
      '.atv-full-prefs{' +
        'margin-top:1.1em;padding:1.1em 1.25em;border-radius:1.1em;background:rgba(255,255,255,' + glassAlpha + ');' +
        'border:1px solid rgba(255,255,255,0.16);' + blurCss + 'display:flex;flex-wrap:wrap;gap:1.1em;align-items:flex-start' +
      '}' +
      '.atv-full-prefs__group{display:flex;flex-direction:column;gap:0.45em}' +
      '.atv-full-prefs__label{font-size:0.82em;color:#d0d5de;font-weight:600}' +
      '.atv-full-prefs__pills{display:flex;gap:0.4em;flex-wrap:wrap}' +
      '.atv-pref-pill{' +
        'padding:0.42em 0.85em;border-radius:0.6em;background:rgba(255,255,255,0.14);color:#fff;font-size:0.85em;font-weight:600;cursor:pointer' +
      '}' +
      '.atv-pref-pill.atv-active{background:rgba(255,181,71,0.28);border:1px solid #ffb547;color:#ffb547}' +
      '.atv-pref-pill.focus{background:#fff!important;color:#0c0e13!important}' +

      // PIN Modal (for «Романтика 18+»)
      '#' + PIN_MODAL_ID + '{' +
        'position:fixed;inset:0;z-index:95;background:rgba(7,9,13,0.78);' + blurCss +
        'display:flex;align-items:center;justify-content:center' +
      '}' +
      '.atv-pin-card{width:24em;padding:1.8em;border-radius:1.4em;background:rgba(24,32,52,0.92);border:1px solid rgba(255,255,255,0.18);text-align:center}' +
      '.atv-pin-dots{display:flex;justify-content:center;gap:0.8em;margin:1.1em 0 1.3em}' +
      '.atv-pin-dot{width:0.9em;height:0.9em;border-radius:50%;border:2px solid rgba(255,255,255,0.5)}' +
      '.atv-pin-dot.filled{background:#ffb547;border-color:#ffb547}' +
      '.atv-pin-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:0.55em}' +
      '.atv-pin-key{height:2.7em;border-radius:0.7em;background:rgba(255,255,255,0.14);color:#fff;font-size:1.1em;font-weight:700;display:flex;align-items:center;justify-content:center;cursor:pointer}' +
      '.atv-pin-key.atv-focus{background:#fff!important;color:#0c0e13!important}' +

      // Snow layer (below topbar and Settings, auto-hidden during video playback)
      '#' + SNOW_ID + '{position:fixed;inset:0;pointer-events:none;z-index:8;overflow:hidden}' +
      'body.player--open #' + SNOW_ID + '{display:none!important}' +
      '.atv-snow-flake{position:absolute;top:-12px;border-radius:50%;background:#fff;pointer-events:none;will-change:transform;animation:atv-snow-fall linear infinite}' +
      '@keyframes atv-snow-fall{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(34px,106vh,0)}}' +
      '@media (prefers-reduced-motion:reduce){#' + SNOW_ID + '{display:none!important}}' +

      // Empty & Loader states
      '.atv-empty{padding:2.5em 0;text-align:center;color:#c5cad5;font-size:1.05em}';

    $('head').append('<style id="' + STYLE_ID + '">' + css + '</style>');
  }

  // =========================================================================
  // 4. SNOW & HOLIDAY VOICES
  // =========================================================================

  function applySnow() {
    $('#' + SNOW_ID).remove();
    if (playerActive || !shouldShowSnow()) return;
    var layer = $('<div id="' + SNOW_ID + '" aria-hidden="true"></div>');
    for (var i = 0; i < 34; i++) {
      var size = 3 + (i % 4);
      $('<i class="atv-snow-flake"></i>')
        .css({
          left: ((i * 37) % 100) + '%',
          width: size + 'px',
          height: size + 'px',
          opacity: (0.35 + (i % 5) * 0.13).toFixed(2),
          animationDuration: (7 + ((i * 3) % 8)) + 's',
          animationDelay: (-((i * 7) % 13)) + 's'
        })
        .appendTo(layer);
    }
    $('body').append(layer);
  }

  function playHolidayVoice() {
    try {
      var idx = Math.floor(Math.random() * VOICES.length);
      if (idx === lastVoice) idx = (idx + 1) % VOICES.length;
      lastVoice = idx;
      var v = VOICES[idx];
      var speakFallback = function () {
        try {
          if (window.speechSynthesis && window.SpeechSynthesisUtterance) {
            var u = new SpeechSynthesisUtterance(v[1]);
            u.lang = v[2];
            window.speechSynthesis.speak(u);
          }
        } catch (e) {}
      };
      if (baseUrl) {
        var p = new Audio(baseUrl + v[0]).play();
        if (p && typeof p.catch === 'function') p.catch(speakFallback);
      } else {
        speakFallback();
      }
    } catch (e) {}
  }

  // =========================================================================
  // 5. SLIDING FOCUS RING (VARIANT #2)
  // =========================================================================

  function ensureSlidingRing() {
    var ring = $('#' + RING_ID);
    if (!ring.length) {
      ring = $('<div id="' + RING_ID + '"></div>').appendTo('body');
    }
    return ring;
  }

  function updateSlidingRing(el) {
    var ring = ensureSlidingRing();
    if (String(getParam('ui_focus', 'scale')) !== 'ring' || !el || !el.length) {
      ring.css('opacity', 0);
      return;
    }
    var box = el.find('.atv-card__box, .atv-card-wide__box').first();
    var target = box.length ? box[0] : el[0];
    if (!target || !target.getBoundingClientRect) {
      ring.css('opacity', 0);
      return;
    }
    var rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      ring.css('opacity', 0);
      return;
    }
    ring.css({
      opacity: 1,
      width: rect.width + 'px',
      height: rect.height + 'px',
      transform: 'translate3d(' + rect.left + 'px,' + rect.top + 'px,0)'
    });
  }

  function hideSlidingRing() {
    $('#' + RING_ID).css('opacity', 0);
  }

  // =========================================================================
  // 6. BACKGROUND & FULLSCREEN DELAY TRAILERS (PAGES 7 & 8)
  // =========================================================================

  function ensureTrailerDom() {
    if (!$('#' + TRAILER_BG_ID).length) {
      $('body').append(
        '<div id="' + TRAILER_BG_ID + '">' +
          '<div class="atv-trailer-backdrop"></div>' +
          '<div class="atv-trailer-video"></div>' +
          '<div class="atv-trailer-vignette"></div>' +
        '</div>' +
        '<div class="atv-trailer-badge">Идёт трейлер без звука</div>' +
        '<div id="' + TRAILER_FS_ID + '">' +
          '<h1 class="atv-tfs__title"></h1>' +
          '<div class="atv-tfs__bar"><div class="atv-tfs__fill"></div></div>' +
          '<div class="atv-tfs__hint">Звук включён. OK: смотреть фильм. Вниз или «Назад»: вернуть карточки</div>' +
        '</div>'
      );
    }
  }

  function stopAllTrailers() {
    if (trailerHoverTimer) { clearTimeout(trailerHoverTimer); trailerHoverTimer = null; }
    if (trailerSoundTimer) { clearTimeout(trailerSoundTimer); trailerSoundTimer = null; }
    if (trailerProgressTimer) { clearInterval(trailerProgressTimer); trailerProgressTimer = null; }

    var wasFs = trailerFsOpen;
    trailerFsOpen = false;
    trailerCurrentCard = null;
    trailerYoutubeKey = null;

    $('body').removeClass('atv-trailer-playing atv-trailer-fs-active');
    $('#' + TRAILER_BG_ID).removeClass('atv-active');
    $('#' + TRAILER_BG_ID + ' .atv-trailer-video').empty();
    $('#' + TRAILER_FS_ID + ' .atv-tfs__fill').css('width', '0%');

    if (wasFs && trailerReturnCtrl) {
      try { Lampa.Controller.toggle(trailerReturnCtrl); } catch (e) {}
    }
  }

  function fetchTrailerKey(card, cb) {
    if (!card || !card.id) return cb(null);
    var cacheKey = (isTvCard(card) ? 'tv_' : 'm_') + card.id;
    if (cacheKey in trailerVideoCache) return cb(trailerVideoCache[cacheKey]);

    var method = isTvCard(card) ? 'tv' : 'movie';
    tmdbGet(method + '/' + card.id + '/videos', function (data) {
      var list = (data && data.results) || [];
      var pick = null;
      for (var i = 0; i < list.length; i++) {
        if (list[i].site === 'YouTube' && (list[i].type === 'Trailer' || list[i].type === 'Teaser')) {
          pick = list[i].key;
          break;
        }
      }
      trailerVideoCache[cacheKey] = pick;
      cb(pick);
    }, function () {
      trailerVideoCache[cacheKey] = null;
      cb(null);
    });
  }

  function renderTrailerIframe(ytKey, muted) {
    var wrap = $('#' + TRAILER_BG_ID + ' .atv-trailer-video');
    wrap.empty();
    if (!ytKey) return;
    var src =
      'https://www.youtube.com/embed/' +
      encodeURIComponent(ytKey) +
      '?autoplay=1&controls=0&rel=0&modestbranding=1&playsinline=1&loop=1&playlist=' +
      encodeURIComponent(ytKey) +
      '&mute=' + (muted ? '1' : '0');
    wrap.html('<iframe src="' + src + '" allow="autoplay; encrypted-media" allowfullscreen></iframe>');
  }

  function enterTrailerFullscreen(card, returnCtrlName) {
    if (!card || !isOn('ui_trailers', true)) return;
    var soundMode = String(getParam('ui_trailer_sound', '5'));
    if (soundMode === 'off') return;

    trailerFsOpen = true;
    trailerReturnCtrl = returnCtrlName || 'content';
    hideSlidingRing();

    var fs = $('#' + TRAILER_FS_ID);
    fs.find('.atv-tfs__title').text(getCardTitle(card));
    fs.find('.atv-tfs__fill').css('width', '0%');
    fs.find('.atv-tfs__hint').text('Звук включён. OK: смотреть фильм. Вниз или «Назад»: вернуть карточки');

    $('body').addClass('atv-trailer-fs-active');

    if (trailerYoutubeKey) {
      renderTrailerIframe(trailerYoutubeKey, false);
    }

    var pct = 0;
    if (trailerProgressTimer) clearInterval(trailerProgressTimer);
    trailerProgressTimer = setInterval(function () {
      pct = (pct + 2) % 100;
      fs.find('.atv-tfs__fill').css('width', pct + '%');
    }, 600);

    Lampa.Controller.add('atv_trailer_fs', {
      toggle: function () {},
      enter: function () {
        var c = trailerCurrentCard;
        stopAllTrailers();
        if (c) openFullCard(c);
      },
      down: function () { stopAllTrailers(); },
      up: function () { stopAllTrailers(); },
      left: function () { stopAllTrailers(); },
      right: function () { stopAllTrailers(); },
      back: function () { stopAllTrailers(); }
    });
    Lampa.Controller.toggle('atv_trailer_fs');
  }

  function scheduleCardTrailer(card, returnCtrlName) {
    stopAllTrailers();
    if (!isOn('ui_enabled', true) || !isOn('ui_trailers', true) || !card) return;

    ensureTrailerDom();
    trailerCurrentCard = card;

    var delayMs = parseInt(getParam('ui_trailer_delay', '1500'), 10);
    if (isNaN(delayMs)) delayMs = 1500;

    trailerHoverTimer = setTimeout(function () {
      if (trailerCurrentCard !== card) return;
      var bg = getCardBackdrop(card);
      $('#' + TRAILER_BG_ID + ' .atv-trailer-backdrop').css('background-image', bg ? 'url("' + bg + '")' : 'none');
      $('#' + TRAILER_BG_ID).addClass('atv-active');
      $('body').addClass('atv-trailer-playing');

      fetchTrailerKey(card, function (ytKey) {
        if (trailerCurrentCard !== card) return;
        trailerYoutubeKey = ytKey;
        var soundMode = String(getParam('ui_trailer_sound', '5'));
        var startMuted = soundMode !== '0';
        if (ytKey) renderTrailerIframe(ytKey, startMuted);
        if (!startMuted) {
          $('.atv-trailer-badge').text('Идёт трейлер со звуком');
        } else {
          $('.atv-trailer-badge').text('Идёт трейлер без звука');
        }

        if (soundMode === '3' || soundMode === '5') {
          var sec = parseInt(soundMode, 10) * 1000;
          trailerSoundTimer = setTimeout(function () {
            if (trailerCurrentCard === card) {
              enterTrailerFullscreen(card, returnCtrlName);
            }
          }, sec);
        }
      });
    }, delayMs);
  }

  // =========================================================================
  // 7. TOP NAVIGATION BAR + CLOCK & WEATHER (PAGES 1, 4, 5, 6)
  // =========================================================================

  function formatTime() {
    var d = new Date();
    return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  }

  function fetchWeather(city, onDone) {
    var url =
      'https://api.open-meteo.com/v1/forecast?latitude=' +
      city[1] + '&longitude=' + city[2] + '&current=temperature_2m,weather_code';
    if (window.Lampa && Lampa.Reguest) {
      if (!weatherNet) weatherNet = new Lampa.Reguest();
      weatherNet.clear();
      weatherNet.silent(url, onDone, function () { $.getJSON(url, onDone); });
    } else {
      $.getJSON(url, onDone);
    }
  }

  function updateTopbarClockWeather() {
    if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
    if (weatherTimer) { clearInterval(weatherTimer); weatherTimer = null; }

    var bar = $('#' + TOPBAR_ID);
    if (!bar.length) return;

    var city = CITIES[getParam('ui_city', 'tbilisi')] || CITIES.tbilisi;

    function tick() {
      bar.find('.atv-tb-time').text(formatTime());
    }
    function loadWeather() {
      bar.find('.atv-tb-city').text(city[0]);
      fetchWeather(city, function (r) {
        if (r && r.current && typeof r.current.temperature_2m === 'number') {
          var t = Math.round(r.current.temperature_2m);
          var sign = t > 0 ? '+' : '';
          var desc = weatherDesc(r.current.weather_code);
          bar.find('.atv-tb-temp').text(sign + t + '°' + (desc ? ', ' + desc : ''));
        }
      });
    }

    tick();
    loadWeather();
    clockTimer = setInterval(tick, 10000);
    weatherTimer = setInterval(loadWeather, 1800000);
  }

  function setActiveTopTab(tabId) {
    activeTabId = tabId;
    var bar = $('#' + TOPBAR_ID);
    bar.find('.atv-tb-btn').removeClass('atv-active');
    bar.find('.atv-tb-btn[data-tab="' + tabId + '"]').addClass('atv-active');
  }

  function openLampaSettings() {
    stopAllTrailers();
    hideSlidingRing();

    function isSettingsOpen() {
      if ($('body').hasClass('settings--open')) return true;
      try {
        var enabled = window.Lampa && Lampa.Controller && typeof Lampa.Controller.enabled === 'function' ? Lampa.Controller.enabled() : null;
        if (enabled && (enabled.name === 'settings' || enabled.name === 'settings_component')) return true;
      } catch (e) {}
      return false;
    }

    try {
      if (window.Lampa && Lampa.Controller && typeof Lampa.Controller.toggle === 'function') {
        Lampa.Controller.toggle('settings');
      }
    } catch (e) {}

    setTimeout(function () {
      if (isSettingsOpen()) return;
      try {
        if (window.Lampa && Lampa.Settings && typeof Lampa.Settings.open === 'function') {
          Lampa.Settings.open();
          if (isSettingsOpen()) return;
        }
      } catch (e) {}
      try {
        var gear = $('.head__action.open--settings, .open--settings, .menu__item[data-action="settings"]').first();
        if (gear.length) {
          gear.trigger('hover:enter');
          if (!isSettingsOpen()) gear.trigger('click');
          if (isSettingsOpen()) return;
        }
      } catch (e) {}
      try {
        if (window.Lampa && Lampa.Settings && typeof Lampa.Settings.create === 'function') {
          Lampa.Settings.create('main');
        }
      } catch (e) {}
    }, 60);
  }

  function navigateToTab(tabId) {
    stopAllTrailers();
    hideSlidingRing();
    if (tabId === 'settings') {
      openLampaSettings();
      return;
    }

    var targetComp =
      tabId === 'home' ? 'atv_home' :
      (tabId === 'my' ? 'atv_my' :
      (tabId === 'search' ? 'atv_search' : 'atv_catalog'));
    var targetMedia = tabId === 'tv' ? 'tv' : (tabId === 'cartoons' ? 'cartoon' : 'movie');

    try {
      var cur = Lampa.Activity && Lampa.Activity.active ? Lampa.Activity.active() : null;
      if (cur && cur.component === targetComp && (targetComp !== 'atv_catalog' || cur.media === targetMedia)) {
        setActiveTopTab(tabId);
        Lampa.Controller.toggle('content');
        return;
      }
    } catch (e) {}

    setActiveTopTab(tabId);
    if (tabId === 'home') {
      Lampa.Activity.push({ url: '', title: 'Главная', component: 'atv_home', page: 1 });
    } else if (tabId === 'movies') {
      Lampa.Activity.push({ url: '', title: 'Фильмы', component: 'atv_catalog', media: 'movie', page: 1 });
    } else if (tabId === 'tv') {
      Lampa.Activity.push({ url: '', title: 'Сериалы', component: 'atv_catalog', media: 'tv', page: 1 });
    } else if (tabId === 'cartoons') {
      Lampa.Activity.push({ url: '', title: 'Мультфильмы', component: 'atv_catalog', media: 'cartoon', page: 1 });
    } else if (tabId === 'my') {
      Lampa.Activity.push({ url: '', title: 'Моё', component: 'atv_my', page: 1 });
    } else if (tabId === 'search') {
      Lampa.Activity.push({ url: '', title: 'Поиск', component: 'atv_search', page: 1 });
    }
  }

  function mountTopbar() {
    if ($('#' + TOPBAR_ID).length) {
      updateTopbarClockWeather();
      return;
    }

    var navHtml = '';
    for (var i = 0; i < TOP_TABS.length; i++) {
      navHtml += '<button type="button" class="atv-tb-btn" data-tab="' + TOP_TABS[i].id + '">' + TOP_TABS[i].title + '</button>';
    }

    var bar = $(
      '<div id="' + TOPBAR_ID + '">' +
        '<div class="atv-tb-info">' +
          '<div class="atv-tb-time"></div>' +
          '<div class="atv-tb-weather">' +
            '<span class="atv-tb-city"></span>' +
            '<span class="atv-tb-temp"></span>' +
          '</div>' +
        '</div>' +
        '<nav class="atv-tb-nav">' + navHtml + '</nav>' +
        '<div class="atv-tb-settings">' +
          '<button type="button" class="atv-tb-btn" data-tab="settings">Настройки</button>' +
        '</div>' +
      '</div>'
    );

    bar.on('click', '.atv-tb-btn', function () {
      var tab = $(this).attr('data-tab');
      navigateToTab(tab);
    });

    $('body').append(bar);
    setActiveTopTab(activeTabId);
    updateTopbarClockWeather();
  }

  function focusTopbar(initialTabId) {
    stopAllTrailers();
    hideSlidingRing();
    var bar = $('#' + TOPBAR_ID);
    var btns = bar.find('.atv-tb-btn');
    if (!btns.length) return;

    if (initialTabId) {
      btns.each(function (i) {
        if ($(this).attr('data-tab') === initialTabId) topbarFocusIdx = i;
      });
    }

    function paint() {
      btns.removeClass('atv-focus');
      btns.eq(topbarFocusIdx).addClass('atv-focus');
    }

    Lampa.Controller.add('atv_topbar', {
      toggle: function () {
        paint();
      },
      left: function () {
        if (topbarFocusIdx > 0) {
          topbarFocusIdx--;
          paint();
        }
      },
      right: function () {
        if (topbarFocusIdx < btns.length - 1) {
          topbarFocusIdx++;
          paint();
        }
      },
      down: function () {
        btns.removeClass('atv-focus');
        Lampa.Controller.toggle('content');
      },
      enter: function () {
        var tab = btns.eq(topbarFocusIdx).attr('data-tab');
        btns.removeClass('atv-focus');
        navigateToTab(tab);
      },
      back: function () {
        btns.removeClass('atv-focus');
        Lampa.Controller.toggle('content');
      }
    });

    Lampa.Controller.toggle('atv_topbar');
  }

  // =========================================================================
  // 8. ROW-BASED REMOTE NAVIGATION HELPER (APPLE TV SIRI REMOTE SAFE)
  // =========================================================================

  function createRowNavigator(root, ctrlName, opts) {
    opts = opts || {};
    var rowIdx = 0;
    var colIdx = 0;

    function getRows() {
      var list = [];
      root.find('[data-atv-row]').each(function () {
        var items = $(this).find('[data-atv-focusable]:visible');
        if (items.length) list.push({ el: $(this), items: items });
      });
      return list;
    }

    function focusCurrent() {
      root.find('.atv-focus').removeClass('atv-focus');
      var rows = getRows();
      if (!rows.length) {
        hideSlidingRing();
        return null;
      }
      if (rowIdx < 0) rowIdx = 0;
      if (rowIdx >= rows.length) rowIdx = rows.length - 1;
      var items = rows[rowIdx].items;
      if (colIdx < 0) colIdx = 0;
      if (colIdx >= items.length) colIdx = items.length - 1;

      var target = items.eq(colIdx);
      target.addClass('atv-focus');

      // Smooth vertical + horizontal scroll into view
      try {
        var node = target[0];
        if (node && node.scrollIntoView) {
          node.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        }
      } catch (e) {}

      if (target.hasClass('atv-card') || target.hasClass('atv-card-wide')) {
        setTimeout(function () { updateSlidingRing(target); }, 30);
      } else {
        hideSlidingRing();
      }

      if (opts.onFocus) opts.onFocus(target, rowIdx, colIdx);
      return target;
    }

    function bindController() {
      currentScreenCtrl = 'content';
      Lampa.Controller.add('content', {
        toggle: function () {
          $('#' + TOPBAR_ID + ' .atv-tb-btn').removeClass('atv-focus');
          focusCurrent();
        },
        left: function () {
          var rows = getRows();
          if (!rows.length) return;
          if (colIdx > 0) {
            colIdx--;
            focusCurrent();
          }
        },
        right: function () {
          var rows = getRows();
          if (!rows.length) return;
          if (colIdx < rows[rowIdx].items.length - 1) {
            colIdx++;
            focusCurrent();
          } else if (opts.onRowEnd) {
            opts.onRowEnd(rows[rowIdx].el, rowIdx);
          }
        },
        up: function () {
          if (rowIdx > 0) {
            rowIdx--;
            focusCurrent();
          } else {
            root.find('.atv-focus').removeClass('atv-focus');
            focusTopbar(activeTabId);
          }
        },
        down: function () {
          var rows = getRows();
          if (rowIdx < rows.length - 1) {
            rowIdx++;
            focusCurrent();
          } else if (opts.onBottom) {
            opts.onBottom();
          }
        },
        enter: function () {
          var cur = root.find('.atv-focus').first();
          if (cur.length) cur.trigger('atv:enter');
        },
        back: function () {
          stopAllTrailers();
          hideSlidingRing();
          if (opts.onBack) opts.onBack();
          else Lampa.Activity.backward();
        }
      });
      Lampa.Controller.toggle('content');
    }

    root.on('scroll', function () {
      var cur = root.find('.atv-focus').first();
      if (cur.length && (cur.hasClass('atv-card') || cur.hasClass('atv-card-wide'))) {
        updateSlidingRing(cur);
      }
    });

    root.on('click', '[data-atv-focusable]', function (e) {
      e.stopPropagation();
      var clicked = $(this);
      var rows = getRows();
      for (var r = 0; r < rows.length; r++) {
        var idx = rows[r].items.index(clicked);
        if (idx >= 0) {
          rowIdx = r;
          colIdx = idx;
          break;
        }
      }
      focusCurrent();
      clicked.trigger('atv:enter');
    });

    return {
      bind: bindController,
      focus: focusCurrent,
      setPos: function (r, c) { rowIdx = r; colIdx = c; }
    };
  }

  // =========================================================================
  // 9. PARENTAL PIN MODAL (FOR «РОМАНТИКА 18+»)
  // =========================================================================

  function openPinModal(mode, onSuccess, onCancel) {
    // mode: 'verify' | 'set'
    $('#' + PIN_MODAL_ID).remove();
    var savedPin = String(getParam('atv_parent_pin', ''));
    var digits = '';
    var padKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Очист.', '0', 'Отмена'];
    var keyIdx = 0;
    var prevCtrl = (Lampa.Controller.enabled() && Lampa.Controller.enabled().name) || currentScreenCtrl || 'content';

    var titleText = mode === 'set' ? 'Задайте ПИН (4 цифры)' : 'Введите родительский ПИН';
    var padHtml = '';
    for (var i = 0; i < padKeys.length; i++) {
      padHtml += '<div class="atv-pin-key" data-k="' + padKeys[i] + '">' + padKeys[i] + '</div>';
    }

    var modal = $(
      '<div id="' + PIN_MODAL_ID + '">' +
        '<div class="atv-pin-card">' +
          '<div style="font-size:1.15em;font-weight:700">' + titleText + '</div>' +
          '<div class="atv-pin-err" style="font-size:0.85em;color:#ff8a80;min-height:1.2em;margin-top:0.3em"></div>' +
          '<div class="atv-pin-dots">' +
            '<span class="atv-pin-dot"></span><span class="atv-pin-dot"></span><span class="atv-pin-dot"></span><span class="atv-pin-dot"></span>' +
          '</div>' +
          '<div class="atv-pin-pad">' + padHtml + '</div>' +
        '</div>' +
      '</div>'
    );

    function close(ok) {
      modal.remove();
      Lampa.Controller.toggle(prevCtrl);
      if (ok && onSuccess) onSuccess(digits);
      if (!ok && onCancel) onCancel();
    }

    function paint() {
      modal.find('.atv-pin-key').removeClass('atv-focus').eq(keyIdx).addClass('atv-focus');
      modal.find('.atv-pin-dot').each(function (idx) {
        $(this).toggleClass('filled', idx < digits.length);
      });
    }

    function pressKey(k) {
      modal.find('.atv-pin-err').text('');
      if (k === 'Отмена') { close(false); return; }
      if (k === 'Очист.') { digits = ''; paint(); return; }
      if (digits.length < 4) {
        digits += k;
        paint();
        if (digits.length === 4) {
          if (mode === 'set') {
            setParam('atv_parent_pin', digits);
            notify('Родительский ПИН сохранён');
            close(true);
          } else if (digits === savedPin) {
            close(true);
          } else {
            digits = '';
            modal.find('.atv-pin-err').text('Неверный ПИН');
            paint();
          }
        }
      }
    }

    modal.on('click', '.atv-pin-key', function () {
      pressKey($(this).attr('data-k'));
    });

    $('body').append(modal);
    paint();

    Lampa.Controller.add('atv_pin', {
      toggle: paint,
      left: function () { if (keyIdx % 3 > 0) { keyIdx--; paint(); } },
      right: function () { if (keyIdx % 3 < 2) { keyIdx++; paint(); } },
      up: function () { if (keyIdx >= 3) { keyIdx -= 3; paint(); } },
      down: function () { if (keyIdx < 9) { keyIdx += 3; paint(); } },
      enter: function () { pressKey(padKeys[keyIdx]); },
      back: function () { close(false); }
    });
    Lampa.Controller.toggle('atv_pin');
  }

  // =========================================================================
  // 10. SHARED CARD BUILDER
  // =========================================================================

  function attachImg(container, url) {
    if (!url) return;
    var img = $('<img class="atv-card__img" alt="" loading="lazy" />');
    img.on('error', function () { $(this).remove(); });
    img.attr('src', url);
    container.prepend(img);
  }

  function buildPosterCard(card, extraAction) {
    var title = getCardTitle(card);
    var meta = getCardMeta(card);
    var poster = getCardPoster(card);
    var rate = card.vote_average && card.vote_average > 0 ? Number(card.vote_average).toFixed(1) : '';

    var el = $(
      '<div class="atv-card" data-atv-focusable="1">' +
        '<div class="atv-card__box">' +
          (rate ? '<div class="atv-card__badge">' + rate + '</div>' : '') +
          '<div class="atv-card__title">' + escHtml(title) + '</div>' +
          '<div class="atv-card__sub">' + escHtml(meta) + '</div>' +
        '</div>' +
      '</div>'
    );

    var box = el.find('.atv-card__box');
    box.css('background-color', cardColorFallback(card));
    attachImg(box, poster);

    el.data('atvCard', card);
    el.on('atv:enter', function () {
      if (extraAction) extraAction(card);
      else openFullCard(card);
    });
    return el;
  }

  function buildWideCard(card) {
    var title = getCardTitle(card);
    var imgUrl = getCardWideThumb(card);
    var tl = getTimelineInfo(card);
    var pct = tl.percent || 35;

    var el = $(
      '<div class="atv-card-wide" data-atv-focusable="1">' +
        '<div class="atv-card-wide__box">' +
          '<div class="atv-card-wide__title">' + escHtml(title) + '</div>' +
          '<div class="atv-progress"><div class="atv-progress__bar" style="width:' + pct + '%"></div></div>' +
        '</div>' +
        '<div class="atv-card-wide__sub">' + escHtml(tl.label) + '</div>' +
      '</div>'
    );

    var box = el.find('.atv-card-wide__box');
    box.css('background-color', cardColorFallback(card));
    attachImg(box, imgUrl);

    el.data('atvCard', card);
    el.on('atv:enter', function () { openFullCard(card); });
    return el;
  }

  // =========================================================================
  // 11. SCREEN 1: HOME (ГЛАВНАЯ — PAGE 1 + PAGE 7/8 TRAILERS)
  // =========================================================================

  function AtvHomeComponent(object) {
    var root = $('<div class="atv-screen atv-home-screen"></div>');
    var nav = null;
    var heroCard = null;
    var heroReason = '';

    function renderHero(card, reason) {
      heroCard = card;
      heroReason = reason || '';
      var wrap = root.find('.atv-hero-slot');
      wrap.empty();
      if (!card) return;

      var bg = getCardBackdrop(card);
      var metaLine = (heroReason ? heroReason + '. ' : '') + getCardMeta(card);

      var hero = $(
        '<div class="atv-hero atv-glass" data-atv-row="hero">' +
          '<div class="atv-hero__bg"></div>' +
          '<div class="atv-hero__scrim"></div>' +
          '<div class="atv-hero__inner">' +
            '<h1 class="atv-hero__title">' + escHtml(getCardTitle(card)) + '</h1>' +
            '<div class="atv-hero__meta">' + escHtml(metaLine) + '</div>' +
            '<div class="atv-hero__actions">' +
              '<button type="button" class="atv-btn atv-btn--primary atv-hero-watch" data-atv-focusable="1">Смотреть</button>' +
              '<button type="button" class="atv-btn atv-hero-more" data-atv-focusable="1">Подробнее</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );

      if (bg) {
        var heroImg = $('<img class="atv-hero__img" alt="" />');
        heroImg.on('error', function () { $(this).remove(); });
        heroImg.attr('src', bg);
        hero.find('.atv-hero__bg').append(heroImg);
      }

      hero.find('.atv-hero-watch').on('atv:enter', function () { openFullCard(heroCard); });
      hero.find('.atv-hero-more').on('atv:enter', function () { openFullCard(heroCard); });
      wrap.append(hero);
    }

    function appendRow(title, cards, isWide) {
      if (!cards || !cards.length) return;
      var row = $(
        '<div class="atv-row" data-atv-row="cards">' +
          '<div class="atv-row__head"><h2 class="atv-row__title">' + escHtml(title) + '</h2></div>' +
          '<div class="atv-row__track"></div>' +
        '</div>'
      );
      var track = row.find('.atv-row__track');
      for (var i = 0; i < cards.length; i++) {
        track.append(isWide ? buildWideCard(cards[i]) : buildPosterCard(cards[i]));
      }
      root.find('.atv-rows-slot').append(row);
    }

    this.create = function () {
      $('body').addClass('atv-custom-screen');
      setActiveTopTab('home');
      if (this.activity && this.activity.loader) this.activity.loader(false);

      root.html(
        '<div class="atv-hero-slot"></div>' +
        '<div class="atv-rows-slot"></div>'
      );

      nav = createRowNavigator(root, 'content', {
        onFocus: function (el) {
          var c = el.data('atvCard');
          if (c) scheduleCardTrailer(c, 'content');
          else stopAllTrailers();
        },
        onBack: function () {
          focusTopbar('home');
        }
      });

      var cont = getContinueWatching();
      if (cont.length) {
        renderHero(cont[0], 'Продолжить просмотр');
        appendRow('Продолжить просмотр', cont, true);
      }

      // Hero recommendation based on history (if enabled)
      var recEnabled = isOn('ui_recs', true);
      var recClearedAt = getParam('atv_recs_cleared', '');
      if (recEnabled && cont.length && !recClearedAt) {
        var seed = cont[0];
        var seedMethod = isTvCard(seed) ? 'tv' : 'movie';
        tmdbGet(seedMethod + '/' + seed.id + '/recommendations', function (res) {
          var list = (res && res.results) || [];
          if (list.length) {
            renderHero(list[0], 'Потому что вы смотрели «' + getCardTitle(seed) + '»');
            if (!root.find('.atv-focus').length) nav.focus();
          } else {
            loadFallbackHero();
          }
        }, loadFallbackHero);
      } else {
        loadFallbackHero();
      }

      function loadFallbackHero() {
        tmdbGet('trending/all/week', function (res) {
          var list = (res && res.results) || [];
          if (list.length) {
            renderHero(list[0], recEnabled ? 'Рекомендация дня' : 'В тренде сейчас');
            if (!root.find('.atv-focus').length) nav.focus();
          }
        });
      }

      // Main catalog rows
      var feedSpecs = [
        { title: 'Новинки', url: 'movie/now_playing' },
        { title: 'Популярные фильмы', url: 'movie/popular' },
        { title: 'Популярные сериалы', url: 'tv/popular' },
        { title: 'Мультфильмы', url: 'discover/movie?with_genres=16&sort_by=popularity.desc&vote_count.gte=50' },
        { title: 'Высокий рейтинг', url: 'movie/top_rated' }
      ];

      if (shouldShowSnow()) {
        feedSpecs.splice(1, 0, {
          title: 'Новогоднее настроение',
          url: 'discover/movie?with_keywords=207317&sort_by=popularity.desc&vote_count.gte=30'
        });
      }

      var slots = [];
      for (var s = 0; s < feedSpecs.length; s++) {
        var slot = $('<div class="atv-row-slot"></div>');
        root.find('.atv-rows-slot').append(slot);
        slots.push(slot);
      }

      feedSpecs.forEach(function (spec, idx) {
        tmdbGet(spec.url, function (res) {
          var items = (res && res.results) || [];
          if (!items.length) return;
          var row = $(
            '<div class="atv-row" data-atv-row="cards">' +
              '<div class="atv-row__head"><h2 class="atv-row__title">' + escHtml(spec.title) + '</h2></div>' +
              '<div class="atv-row__track"></div>' +
            '</div>'
          );
          var track = row.find('.atv-row__track');
          var lim = Math.min(items.length, 18);
          for (var i = 0; i < lim; i++) {
            track.append(buildPosterCard(items[i]));
          }
          slots[idx].empty().append(row);
          if (!root.find('.atv-focus').length) nav.focus();
        });
      });

      return this.render();
    };

    this.start = function () {
      $('body').addClass('atv-custom-screen');
      setActiveTopTab('home');
      if (this.activity && this.activity.loader) this.activity.loader(false);
      if (nav) nav.bind();
    };

    this.pause = function () {
      stopAllTrailers();
      hideSlidingRing();
    };

    this.stop = function () {
      stopAllTrailers();
    };

    this.render = function () {
      return root;
    };

    this.destroy = function () {
      stopAllTrailers();
      hideSlidingRing();
      root.remove();
    };
  }

  // =========================================================================
  // 12. SCREEN 4: «МОЁ: СВОИ КАТЕГОРИИ» (PAGE 4)
  // =========================================================================

  function AtvMyComponent() {
    var root = $('<div class="atv-screen atv-my-screen"></div>');
    var nav = null;
    var activeCatId = 'favorite';

    function getItemsForCategory(catId) {
      if (catId === 'favorite') {
        try {
          var book = (Lampa.Favorite.get({ type: 'book' }) || []).concat(Lampa.Favorite.get({ type: 'like' }) || []);
          var seen = {};
          return book.filter(function (c) {
            if (!c || !c.id || seen[c.id]) return false;
            seen[c.id] = true;
            return true;
          });
        } catch (e) { return []; }
      }
      if (catId === 'history') {
        return getContinueWatching();
      }
      var cats = getCustomCats();
      for (var i = 0; i < cats.length; i++) {
        if (cats[i].id === catId) return cats[i].items || [];
      }
      return [];
    }

    function isCustom(catId) {
      return catId !== 'favorite' && catId !== 'history';
    }

    function findCustomIndex(cats, id) {
      for (var i = 0; i < cats.length; i++) {
        if (cats[i].id === id) return i;
      }
      return -1;
    }

    function promptText(title, value, cb) {
      if (window.Lampa && Lampa.Input && Lampa.Input.edit) {
        Lampa.Input.edit({ title: title, value: value || '', free: true, nosave: true }, function (res) {
          var v = String(res || '').trim();
          if (v) cb(v);
          if (nav) nav.bind();
        });
      } else {
        var v = window.prompt(title, value || '');
        if (v && v.trim()) cb(v.trim());
      }
    }

    function renderAll() {
      var cats = getCustomCats();
      var currentTitle = activeCatId === 'favorite' ? 'Избранное' : (activeCatId === 'history' ? 'История' : '');
      for (var i = 0; i < cats.length; i++) {
        if (cats[i].id === activeCatId) currentTitle = cats[i].name;
      }
      if (!currentTitle) {
        activeCatId = 'favorite';
        currentTitle = 'Избранное';
      }

      root.empty();

      // Category Tabs Glass Bar
      var bar = $('<div class="atv-cats-bar atv-glass" data-atv-row="tabs"></div>');
      var allTabs = [{ id: 'favorite', name: 'Избранное' }, { id: 'history', name: 'История' }].concat(cats);

      allTabs.forEach(function (cat) {
        var btn = $('<button type="button" class="atv-btn atv-btn--sm' + (cat.id === activeCatId ? ' atv-btn--selected' : '') + '" data-atv-focusable="1">' + escHtml(cat.name) + '</button>');
        btn.on('atv:enter', function () {
          activeCatId = cat.id;
          renderAll();
          nav.focus();
        });
        bar.append(btn);
      });

      var addBtn = $('<button type="button" class="atv-btn atv-btn--sm" data-atv-focusable="1">+ Добавить категорию</button>');
      addBtn.on('atv:enter', function () {
        promptText('Название новой категории', '', function (name) {
          var list = getCustomCats();
          var newId = 'cat_' + Date.now();
          list.push({ id: newId, name: name, items: [] });
          saveCustomCats(list);
          activeCatId = newId;
          renderAll();
          notify('Категория «' + name + '» создана');
        });
      });
      bar.append(addBtn);
      root.append(bar);

      // Category Heading + Cards
      root.append('<h2 class="atv-row__title" style="margin:0 0 0.75em">' + escHtml(currentTitle) + '</h2>');
      var items = getItemsForCategory(activeCatId);

      if (items.length) {
        var perRow = 6;
        for (var r = 0; r < items.length; r += perRow) {
          var rowEl = $('<div class="atv-grid" data-atv-row="cards"></div>');
          var slice = items.slice(r, r + perRow);
          for (var j = 0; j < slice.length; j++) {
            rowEl.append(buildPosterCard(slice[j]));
          }
          root.append(rowEl);
        }
      } else {
        root.append('<div class="atv-empty">Пока пусто. Откройте любой фильм и нажмите «В Моё», чтобы добавить его сюда.</div>');
      }

      // Custom Category Management Buttons (Page 4 bottom row)
      if (isCustom(activeCatId)) {
        var actRow = $('<div class="atv-cat-actions" data-atv-row="actions"></div>');

        var renameBtn = $('<button type="button" class="atv-btn atv-btn--sm" data-atv-focusable="1">Переименовать</button>');
        renameBtn.on('atv:enter', function () {
          promptText('Новое название категории', currentTitle, function (newName) {
            var list = getCustomCats();
            var idx = findCustomIndex(list, activeCatId);
            if (idx >= 0) {
              list[idx].name = newName;
              saveCustomCats(list);
              renderAll();
              notify('Переименовано в «' + newName + '»');
            }
          });
        });

        var moveBtn = $('<button type="button" class="atv-btn atv-btn--sm" data-atv-focusable="1">Переместить</button>');
        moveBtn.on('atv:enter', function () {
          var list = getCustomCats();
          var idx = findCustomIndex(list, activeCatId);
          if (idx < 0 || list.length < 2) return;
          var nextIdx = (idx + 1) % list.length;
          var moved = list.splice(idx, 1)[0];
          list.splice(nextIdx, 0, moved);
          saveCustomCats(list);
          renderAll();
          notify('Позиция категории обновлена');
        });

        var delBtn = $('<button type="button" class="atv-btn atv-btn--sm" data-atv-focusable="1">Удалить категорию</button>');
        delBtn.on('atv:enter', function () {
          var list = getCustomCats();
          var idx = findCustomIndex(list, activeCatId);
          if (idx >= 0) {
            var removed = list.splice(idx, 1)[0];
            saveCustomCats(list);
            activeCatId = 'favorite';
            renderAll();
            notify('Категория «' + removed.name + '» удалена');
          }
        });

        actRow.append(renameBtn, moveBtn, delBtn);
        root.append(actRow);
      }
    }

    this.create = function () {
      $('body').addClass('atv-custom-screen');
      setActiveTopTab('my');
      if (this.activity && this.activity.loader) this.activity.loader(false);
      nav = createRowNavigator(root, 'content', {
        onFocus: function (el) {
          var c = el.data('atvCard');
          if (c) scheduleCardTrailer(c, 'content');
          else stopAllTrailers();
        }
      });
      renderAll();
      return this.render();
    };

    this.start = function () {
      $('body').addClass('atv-custom-screen');
      setActiveTopTab('my');
      if (this.activity && this.activity.loader) this.activity.loader(false);
      renderAll();
      if (nav) nav.bind();
    };

    this.pause = function () { stopAllTrailers(); hideSlidingRing(); };
    this.stop = function () { stopAllTrailers(); };
    this.render = function () { return root; };
    this.destroy = function () { stopAllTrailers(); hideSlidingRing(); root.remove(); };
  }

  // =========================================================================
  // 13. SCREEN 5: «ФИЛЬМЫ / СЕРИАЛЫ / МУЛЬТФИЛЬМЫ С ФИЛЬТРАМИ» (PAGE 5)
  // =========================================================================

  function AtvCatalogComponent(object) {
    var root = $('<div class="atv-screen atv-catalog-screen"></div>');
    var mediaMode = (object && object.media) || 'movie'; // 'movie' | 'tv' | 'cartoon'
    var tabKey = mediaMode === 'tv' ? 'tv' : (mediaMode === 'cartoon' ? 'cartoons' : 'movies');
    var nav = null;

    var state = {
      collectionId: 'any',
      genres: [], // multi-select array of genre IDs
      yearId: 'any',
      customFrom: '',
      customTo: '',
      ratingId: 'any',
      hideWatched: false,
      sortBy: 'popularity.desc',
      country: '',
      page: 1,
      cards: [],
      loading: false,
      totalPages: 1
    };

    function getGenresBase() {
      return mediaMode === 'tv' ? TV_GENRES : MOVIE_GENRES;
    }

    function buildDiscoverEndpoint(pageNum) {
      var isTv = mediaMode === 'tv';
      var endpoint = isTv ? 'discover/tv' : 'discover/movie';
      var parts = ['sort_by=' + state.sortBy, 'page=' + pageNum, 'vote_count.gte=20'];
      var genreList = state.genres.slice();

      // Collection query (merge with_genres if present; skip movie-only certification on TV)
      var cols = COLLECTIONS;
      for (var i = 0; i < cols.length; i++) {
        if (cols[i].id === state.collectionId && cols[i].query) {
          newYearList = cols[i].id === 'newyear';
          var qParts = cols[i].query.split('&');
          for (var qi = 0; qi < qParts.length; qi++) {
            var kv = qParts[qi];
            if (kv.indexOf('with_genres=') === 0) {
              var gVal = kv.slice('with_genres='.length);
              if (genreList.indexOf(gVal) === -1) genreList.push(gVal);
            } else if (isTv && (kv.indexOf('certification') === 0 || kv.indexOf('with_runtime') === 0)) {
              // skip movie-only filters on discover/tv
            } else {
              parts.push(kv);
            }
          }
          break;
        }
      }
      if (state.collectionId === 'any') newYearList = false;

      // Genres (cartoon tab enforces genre 16)
      if (mediaMode === 'cartoon' && genreList.indexOf('16') === -1) {
        genreList.push('16');
      }
      if (genreList.length) {
        parts.push('with_genres=' + genreList.join(','));
      }

      // Year
      var dateField = isTv ? 'first_air_date' : 'primary_release_date';
      if (state.yearId === 'custom') {
        if (state.customFrom) parts.push(dateField + '.gte=' + state.customFrom + '-01-01');
        if (state.customTo) parts.push(dateField + '.lte=' + state.customTo + '-12-31');
      } else {
        for (var y = 0; y < YEARS.length; y++) {
          if (YEARS[y].id === state.yearId) {
            if (YEARS[y].from) parts.push(dateField + '.gte=' + YEARS[y].from);
            if (YEARS[y].to) parts.push(dateField + '.lte=' + YEARS[y].to);
            break;
          }
        }
      }

      // Rating
      for (var r = 0; r < RATINGS.length; r++) {
        if (RATINGS[r].id === state.ratingId && RATINGS[r].val) {
          parts.push('vote_average.gte=' + RATINGS[r].val);
          break;
        }
      }

      if (state.country) {
        parts.push('with_origin_country=' + state.country);
      }

      return endpoint + '?' + parts.join('&');
    }

    function renderResults() {
      var slot = root.find('.atv-catalog-results');
      slot.empty();
      var watched = state.hideWatched ? getWatchedIdMap() : {};
      var visible = state.cards.filter(function (c) {
        return c && c.id && !watched[String(c.id)];
      });

      root.find('.atv-filter-toolbar__title').text(
        'Найдено по вашим фильтрам' + (visible.length ? ' (' + visible.length + ')' : '')
      );

      if (!visible.length) {
        slot.html('<div class="atv-empty">' + (state.loading ? 'Загрузка...' : 'По выбранным фильтрам ничего не найдено.') + '</div>');
        return;
      }

      var perRow = 6;
      for (var i = 0; i < visible.length; i += perRow) {
        var rowEl = $('<div class="atv-grid" data-atv-row="cards"></div>');
        var chunk = visible.slice(i, i + perRow);
        for (var j = 0; j < chunk.length; j++) {
          rowEl.append(buildPosterCard(chunk[j]));
        }
        slot.append(rowEl);
      }
    }

    function loadPage(pageNum, append) {
      if (state.loading) return;
      state.loading = true;
      if (!append) {
        state.cards = [];
        renderResults();
      }
      var url = buildDiscoverEndpoint(pageNum);
      tmdbGet(url, function (res) {
        state.loading = false;
        state.page = pageNum;
        state.totalPages = (res && res.total_pages) || 1;
        var items = (res && res.results) || [];
        state.cards = append ? state.cards.concat(items) : items;
        renderResults();
        if (!append && nav) nav.focus();
      }, function () {
        state.loading = false;
        renderResults();
      });
    }

    function selectCollection(col) {
      var pin = String(getParam('atv_parent_pin', ''));
      if (col.adult && pin) {
        openPinModal('verify', function () {
          state.collectionId = col.id;
          renderFilters();
          loadPage(1, false);
        });
        return;
      }
      state.collectionId = col.id;
      renderFilters();
      loadPage(1, false);
    }

    function renderFilters() {
      var box = root.find('.atv-filters-slot');
      box.empty();

      // Row 1: Подборка
      var rCol = $('<div class="atv-filter-row" data-atv-row="f_col"><span class="atv-filter-label">Подборка</span></div>');
      var visCols = getVisibleCollections();
      visCols.forEach(function (col) {
        var b = $('<button type="button" class="atv-btn atv-btn--sm' + (state.collectionId === col.id ? ' atv-btn--selected' : '') + '" data-atv-focusable="1">' + escHtml(col.title) + '</button>');
        b.on('atv:enter', function () { selectCollection(col); });
        rCol.append(b);
      });
      box.append(rCol);

      // Row 2: Жанр (multi-select!)
      var rGen = $('<div class="atv-filter-row" data-atv-row="f_gen"><span class="atv-filter-label">Жанр</span></div>');
      getGenresBase().forEach(function (g) {
        var isSel = g.id === '' ? state.genres.length === 0 : state.genres.indexOf(g.id) >= 0;
        var b = $('<button type="button" class="atv-btn atv-btn--sm' + (isSel ? ' atv-btn--selected' : '') + '" data-atv-focusable="1">' + escHtml(g.title) + '</button>');
        b.on('atv:enter', function () {
          if (g.id === '') {
            state.genres = [];
          } else {
            var pos = state.genres.indexOf(g.id);
            if (pos >= 0) state.genres.splice(pos, 1);
            else state.genres.push(g.id);
          }
          renderFilters();
          loadPage(1, false);
        });
        rGen.append(b);
      });
      var moreGenBtn = $('<button type="button" class="atv-btn atv-btn--sm" data-atv-focusable="1">Ещё</button>');
      moreGenBtn.on('atv:enter', function () {
        Lampa.Select.show({
          title: 'Дополнительные жанры',
          items: EXTRA_MOVIE_GENRES.map(function (g) {
            return { title: g.title, id: g.id, selected: state.genres.indexOf(g.id) >= 0 };
          }),
          onSelect: function (item) {
            var pos = state.genres.indexOf(item.id);
            if (pos >= 0) state.genres.splice(pos, 1);
            else state.genres.push(item.id);
            setTimeout(function () {
              renderFilters();
              loadPage(1, false);
              if (nav) nav.bind();
            }, 25);
          },
          onBack: function () { if (nav) nav.bind(); }
        });
      });
      rGen.append(moreGenBtn);
      box.append(rGen);

      // Row 3: Год
      var rYear = $('<div class="atv-filter-row" data-atv-row="f_year"><span class="atv-filter-label">Год</span></div>');
      YEARS.forEach(function (y) {
        var label = y.id === 'custom' && state.yearId === 'custom' && (state.customFrom || state.customTo)
          ? (state.customFrom || '...') + '–' + (state.customTo || '...')
          : y.title;
        var b = $('<button type="button" class="atv-btn atv-btn--sm' + (state.yearId === y.id ? ' atv-btn--selected' : '') + '" data-atv-focusable="1">' + escHtml(label) + '</button>');
        b.on('atv:enter', function () {
          if (y.id === 'custom') {
            if (window.Lampa && Lampa.Input && Lampa.Input.edit) {
              Lampa.Input.edit({ title: 'Период (например 2015-2022)', value: '2015-2022', free: true, nosave: true }, function (val) {
                var m = String(val || '').match(/(\d{4})\D*(\d{4})?/);
                if (m) {
                  state.yearId = 'custom';
                  state.customFrom = m[1];
                  state.customTo = m[2] || m[1];
                  renderFilters();
                  loadPage(1, false);
                }
                if (nav) nav.bind();
              });
            }
          } else {
            state.yearId = y.id;
            renderFilters();
            loadPage(1, false);
          }
        });
        rYear.append(b);
      });
      box.append(rYear);

      // Row 4: Рейтинг
      var rRate = $('<div class="atv-filter-row" data-atv-row="f_rate"><span class="atv-filter-label">Рейтинг</span></div>');
      RATINGS.forEach(function (rt) {
        var b = $('<button type="button" class="atv-btn atv-btn--sm' + (state.ratingId === rt.id ? ' atv-btn--selected' : '') + '" data-atv-focusable="1">' + escHtml(rt.title) + '</button>');
        b.on('atv:enter', function () {
          state.ratingId = rt.id;
          renderFilters();
          loadPage(1, false);
        });
        rRate.append(b);
      });
      box.append(rRate);

      // Row 5: Action Toolbar (Ещё фильтры / Скрыть просмотренное / Сохранить в Моё / Сбросить)
      var tb = $('<div class="atv-filter-toolbar" data-atv-row="f_tools"><div class="atv-filter-toolbar__title">Найдено по вашим фильтрам</div></div>');

      var extraBtn = $('<button type="button" class="atv-btn atv-btn--sm" data-atv-focusable="1">Ещё фильтры</button>');
      extraBtn.on('atv:enter', function () {
        Lampa.Select.show({
          title: 'Сортировка и страна',
          items: [
            { title: 'Сортировка: Популярные', sort: 'popularity.desc' },
            { title: 'Сортировка: По рейтингу', sort: 'vote_average.desc' },
            { title: 'Сортировка: Сначала новые', sort: mediaMode === 'tv' ? 'first_air_date.desc' : 'primary_release_date.desc' },
            { title: 'Страна: Любая', country: '' },
            { title: 'Страна: США', country: 'US' },
            { title: 'Страна: Россия', country: 'RU' },
            { title: 'Страна: Франция', country: 'FR' },
            { title: 'Страна: Южная Корея', country: 'KR' },
            { title: 'Страна: Япония', country: 'JP' }
          ],
          onSelect: function (it) {
            if (it.sort) state.sortBy = it.sort;
            if (typeof it.country !== 'undefined') state.country = it.country;
            setTimeout(function () {
              loadPage(1, false);
              if (nav) nav.bind();
            }, 25);
          },
          onBack: function () { if (nav) nav.bind(); }
        });
      });

      var hideBtn = $('<button type="button" class="atv-btn atv-btn--sm' + (state.hideWatched ? ' atv-btn--selected' : '') + '" data-atv-focusable="1">Скрыть просмотренное</button>');
      hideBtn.on('atv:enter', function () {
        state.hideWatched = !state.hideWatched;
        renderFilters();
        renderResults();
        nav.focus();
      });

      var saveBtn = $('<button type="button" class="atv-btn atv-btn--sm" data-atv-focusable="1">Сохранить в Моё</button>');
      saveBtn.on('atv:enter', function () {
        if (!state.cards.length) { notify('Нет фильмов для сохранения'); return; }
        var cats = getCustomCats();
        var colObj = COLLECTIONS.filter(function (c) { return c.id === state.collectionId; })[0];
        var label = (colObj && colObj.id !== 'any' ? colObj.title : 'Подборка') + ' ' + new Date().toLocaleDateString('ru-RU');
        cats.push({ id: 'saved_' + Date.now(), name: label, items: state.cards.slice(0, 18) });
        saveCustomCats(cats);
        notify('Сохранено в «Моё» → ' + label);
      });

      var resetBtn = $('<button type="button" class="atv-btn atv-btn--sm" data-atv-focusable="1">Сбросить</button>');
      resetBtn.on('atv:enter', function () {
        state.collectionId = 'any';
        state.genres = [];
        state.yearId = 'any';
        state.customFrom = '';
        state.customTo = '';
        state.ratingId = 'any';
        state.hideWatched = false;
        state.sortBy = 'popularity.desc';
        state.country = '';
        renderFilters();
        loadPage(1, false);
      });

      tb.append(extraBtn, hideBtn, saveBtn, resetBtn);
      box.append(tb);
      if (nav) nav.focus();
    }

    this.create = function () {
      $('body').addClass('atv-custom-screen');
      setActiveTopTab(tabKey);
      if (this.activity && this.activity.loader) this.activity.loader(false);
      root.html('<div class="atv-filters-box atv-filters-slot"></div><div class="atv-catalog-results"></div>');

      nav = createRowNavigator(root, 'content', {
        onFocus: function (el) {
          var c = el.data('atvCard');
          if (c) scheduleCardTrailer(c, 'content');
          else stopAllTrailers();
        },
        onBottom: function () {
          if (!state.loading && state.page < state.totalPages) {
            loadPage(state.page + 1, true);
          }
        }
      });

      renderFilters();
      loadPage(1, false);
      return this.render();
    };

    this.start = function () {
      $('body').addClass('atv-custom-screen');
      setActiveTopTab(tabKey);
      if (this.activity && this.activity.loader) this.activity.loader(false);
      if (nav) nav.bind();
    };

    this.pause = function () { stopAllTrailers(); hideSlidingRing(); };
    this.stop = function () { stopAllTrailers(); };
    this.render = function () { return root; };
    this.destroy = function () { stopAllTrailers(); hideSlidingRing(); root.remove(); };
  }

  // =========================================================================
  // 14. SCREEN 6: «ПОИСК» (PAGE 6 — ON-SCREEN KEYBOARD + VOICE + RECENT)
  // =========================================================================

  function AtvSearchComponent() {
    var root = $('<div class="atv-screen atv-search-screen"></div>');
    var nav = null;
    var query = '';
    var layout = 'ru'; // 'ru' | 'en' | 'num'
    var searchTimer = null;

    function getRecent() {
      return getJson('atv_search_history', ['Северный путь', 'комедии 2026']);
    }

    function pushRecent(q) {
      q = String(q || '').trim();
      if (q.length < 2) return;
      var list = getRecent().filter(function (x) { return x.toLowerCase() !== q.toLowerCase(); });
      list.unshift(q);
      setJson('atv_search_history', list.slice(0, 8));
    }

    function runSearch() {
      if (searchTimer) clearTimeout(searchTimer);
      var q = query.trim();
      root.find('.atv-search-q').text(q);
      var slot = root.find('.atv-search-results');

      if (!q) {
        slot.html('<div class="atv-empty">Введите название фильма, сериала или актёра</div>');
        return;
      }

      searchTimer = setTimeout(function () {
        slot.html('<div class="atv-empty">Поиск «' + escHtml(q) + '»...</div>');
        tmdbGet('search/multi?query=' + encodeURIComponent(q), function (res) {
          var items = ((res && res.results) || []).filter(function (x) {
            return x && (x.media_type === 'movie' || x.media_type === 'tv' || x.title || x.name);
          });
          slot.empty();
          if (!items.length) {
            slot.html('<div class="atv-empty">По запросу «' + escHtml(q) + '» ничего не найдено</div>');
            return;
          }
          pushRecent(q);
          renderRecent();
          var perRow = 6;
          for (var i = 0; i < Math.min(items.length, 18); i += perRow) {
            var rowEl = $('<div class="atv-grid" data-atv-row="cards"></div>');
            var chunk = items.slice(i, i + perRow);
            for (var j = 0; j < chunk.length; j++) {
              rowEl.append(buildPosterCard(chunk[j]));
            }
            slot.append(rowEl);
          }
        });
      }, 320);
    }

    function renderRecent() {
      var wrap = root.find('.atv-recent-slot');
      wrap.empty();
      var list = getRecent();
      if (!list.length) return;
      var row = $('<div class="atv-recent-row" data-atv-row="recent"><span>Недавние:</span></div>');
      list.forEach(function (term) {
        var b = $('<button type="button" class="atv-btn atv-btn--sm" data-atv-focusable="1">' + escHtml(term) + '</button>');
        b.on('atv:enter', function () {
          query = term;
          runSearch();
        });
        row.append(b);
      });
      wrap.append(row);
    }

    function renderKeyboard() {
      var wrap = root.find('.atv-kb-slot');
      wrap.empty();
      var rows = layout === 'en' ? KB_EN : (layout === 'num' ? KB_NUM : KB_RU);
      var kb = $('<div class="atv-kb"></div>');

      rows.forEach(function (keys, rIdx) {
        var rowEl = $('<div class="atv-kb-row" data-atv-row="kb_' + rIdx + '"></div>');
        keys.forEach(function (ch) {
          var k = $('<div class="atv-kb-key" data-atv-focusable="1">' + escHtml(ch) + '</div>');
          k.on('atv:enter', function () {
            query += ch;
            runSearch();
          });
          rowEl.append(k);
        });
        kb.append(rowEl);
      });

      var ctrlRow = $('<div class="atv-kb-row" data-atv-row="kb_ctrl"></div>');

      var kNum = $('<div class="atv-kb-key" data-atv-focusable="1">' + (layout === 'num' ? 'АБВ' : '123') + '</div>');
      kNum.on('atv:enter', function () {
        layout = layout === 'num' ? 'ru' : 'num';
        renderKeyboard();
        nav.focus();
      });

      var kLang = $('<div class="atv-kb-key" data-atv-focusable="1">' + (layout === 'en' ? 'RU' : 'EN') + '</div>');
      kLang.on('atv:enter', function () {
        layout = layout === 'en' ? 'ru' : 'en';
        renderKeyboard();
        nav.focus();
      });

      var kSpace = $('<div class="atv-kb-key" data-atv-focusable="1">Пробел</div>');
      kSpace.on('atv:enter', function () {
        query += ' ';
        runSearch();
      });

      var kDel = $('<div class="atv-kb-key" data-atv-focusable="1">Стереть</div>');
      kDel.on('atv:enter', function () {
        query = query.slice(0, -1);
        runSearch();
      });

      ctrlRow.append(kNum, kLang, kSpace, kDel);
      kb.append(ctrlRow);
      wrap.append(kb);
    }

    this.create = function () {
      $('body').addClass('atv-custom-screen');
      setActiveTopTab('search');
      if (this.activity && this.activity.loader) this.activity.loader(false);

      root.html(
        '<div class="atv-search-top" data-atv-row="search_bar">' +
          '<div class="atv-search-input" data-atv-focusable="1"><span class="atv-search-q"></span><span class="atv-search-cursor"></span></div>' +
          '<button type="button" class="atv-btn atv-voice-btn" data-atv-focusable="1">Голосовой поиск</button>' +
        '</div>' +
        '<div class="atv-kb-slot"></div>' +
        '<div class="atv-recent-slot"></div>' +
        '<div class="atv-search-results"></div>'
      );

      // System / Siri dictation input on Apple TV
      function openSystemInput() {
        if (window.Lampa && Lampa.Input && Lampa.Input.edit) {
          Lampa.Input.edit({ title: 'Поиск (или диктовка Siri)', value: query, free: true, nosave: true }, function (val) {
            query = String(val || '');
            runSearch();
            if (nav) nav.bind();
          });
        }
      }

      root.find('.atv-search-input').on('atv:enter', openSystemInput);
      root.find('.atv-voice-btn').on('atv:enter', openSystemInput);

      nav = createRowNavigator(root, 'content', {
        onFocus: function (el) {
          var c = el.data('atvCard');
          if (c) scheduleCardTrailer(c, 'content');
          else stopAllTrailers();
        }
      });

      renderKeyboard();
      renderRecent();
      runSearch();
      return this.render();
    };

    this.start = function () {
      $('body').addClass('atv-custom-screen');
      setActiveTopTab('search');
      if (this.activity && this.activity.loader) this.activity.loader(false);
      if (nav) nav.bind();
    };

    this.pause = function () { stopAllTrailers(); hideSlidingRing(); };
    this.stop = function () { stopAllTrailers(); };
    this.render = function () { return root; };
    this.destroy = function () { stopAllTrailers(); hideSlidingRing(); root.remove(); };
  }

  // =========================================================================
  // 15. PAGES 2 & 3: ENHANCE NATIVE FULL CARD (KEEPS SHOWY / TORRENT / MODS!)
  // =========================================================================

  function openAddToMyDialog(card, prevCtrl) {
    var cats = getCustomCats();
    var items = cats.map(function (c) {
      var exists = (c.items || []).some(function (x) { return x && x.id === card.id; });
      return {
        title: (exists ? '✓ ' : '+ ') + c.name,
        catId: c.id,
        exists: exists
      };
    });

    items.push({ title: '+ Создать новую категорию', createNew: true });

    Lampa.Select.show({
      title: 'В Моё: выберите категорию',
      items: items,
      onSelect: function (chosen) {
        setTimeout(function () {
          if (chosen.createNew) {
            if (Lampa.Input && Lampa.Input.edit) {
              Lampa.Input.edit({ title: 'Название категории', value: '', free: true, nosave: true }, function (val) {
                var name = String(val || '').trim();
                if (name) {
                  var list = getCustomCats();
                  list.push({ id: 'cat_' + Date.now(), name: name, items: [card] });
                  saveCustomCats(list);
                  notify('Добавлено в «' + name + '»');
                }
                Lampa.Controller.toggle(prevCtrl || 'full_start');
              });
            }
            return;
          }

          var list = getCustomCats();
          for (var i = 0; i < list.length; i++) {
            if (list[i].id === chosen.catId) {
              list[i].items = list[i].items || [];
              if (chosen.exists) {
                list[i].items = list[i].items.filter(function (x) { return x && x.id !== card.id; });
                notify('Удалено из «' + list[i].name + '»');
              } else {
                list[i].items.unshift(card);
                notify('Добавлено в «' + list[i].name + '»');
              }
              break;
            }
          }
          saveCustomCats(list);
          Lampa.Controller.toggle(prevCtrl || 'full_start');
        }, 25);
      },
      onBack: function () {
        Lampa.Controller.toggle(prevCtrl || 'full_start');
      }
    });
  }

  function enhanceFullScreen(e) {
    if (!isOn('ui_enabled', true)) return;
    try {
      var render = e.object && e.object.activity && e.object.activity.render ? e.object.activity.render() : $('.full-start-new, .full-start').closest('.activity');
      if (!render || !render.length) return;
      var movie = (e.data && e.data.movie) || (e.object && e.object.card);
      if (!movie) return;

      // 1. Кнопка «В Моё» рядом с Showy / Torrent / MODS (не трогает сторонние кнопки!)
      var btnWrap = render.find('.full-start-new__buttons, .full-start__buttons').first();
      if (btnWrap.length && !btnWrap.find('.atv-add-my-btn').length) {
        var myBtn = $(
          '<div class="full-start__button selector atv-add-my-btn">' +
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>' +
            '<span>В Моё</span>' +
          '</div>'
        );
        myBtn.on('hover:enter', function () {
          var prev = (Lampa.Controller.enabled() && Lampa.Controller.enabled().name) || 'full_start';
          openAddToMyDialog(movie, prev);
        });
        btnWrap.append(myBtn);
      }

      // 2. Панель быстрых настроек воспроизведения (Озвучка / Субтитры / Качество — как на стр. 2 и 3)
      var detailsHost = render.find('.full-start-new__details, .full-start__details, .full-start-new__body').first();
      if (detailsHost.length && !render.find('.atv-full-prefs').length) {
        var curDub = getParam('atv_pref_dub', 'Дубляж');
        var curSub = getParam('atv_pref_sub', 'Выключены');
        var curQual = getParam('atv_pref_qual', '4K');

        var prefs = $(
          '<div class="atv-full-prefs">' +
            '<div class="atv-full-prefs__group" data-pref="atv_pref_dub">' +
              '<div class="atv-full-prefs__label">Озвучка</div>' +
              '<div class="atv-full-prefs__pills"></div>' +
            '</div>' +
            '<div class="atv-full-prefs__group" data-pref="atv_pref_sub">' +
              '<div class="atv-full-prefs__label">Субтитры</div>' +
              '<div class="atv-full-prefs__pills"></div>' +
            '</div>' +
            '<div class="atv-full-prefs__group" data-pref="atv_pref_qual">' +
              '<div class="atv-full-prefs__label">Качество</div>' +
              '<div class="atv-full-prefs__pills"></div>' +
            '</div>' +
          '</div>'
        );

        var groups = [
          { key: 'atv_pref_dub', cur: curDub, vals: ['Дубляж', 'Многоголосая', 'Оригинал'] },
          { key: 'atv_pref_sub', cur: curSub, vals: ['Выключены', 'Русские', 'English'] },
          { key: 'atv_pref_qual', cur: curQual, vals: ['4K', '1080p', '720p'] }
        ];

        groups.forEach(function (g) {
          var cont = prefs.find('[data-pref="' + g.key + '"] .atv-full-prefs__pills');
          g.vals.forEach(function (v) {
            var p = $('<div class="atv-pref-pill selector' + (g.cur === v ? ' atv-active' : '') + '">' + v + '</div>');
            p.on('hover:enter click', function () {
              setParam(g.key, v);
              if (g.key === 'atv_pref_qual') {
                setParam('video_quality_default', v === '4K' ? '2160' : (v === '1080p' ? '1080' : '720'));
              }
              if (g.key === 'atv_pref_sub') {
                setParam('subtitles_start', v !== 'Выключены');
              }
              cont.find('.atv-pref-pill').removeClass('atv-active');
              p.addClass('atv-active');
              notify(v);
            });
            cont.append(p);
          });
        });

        detailsHost.after(prefs);
      }

      // 3. Кнопка «Читать полностью» для длинного описания (как на стр. 2 и 3)
      var descrEl = render.find('.full-start-new__description, .full-descr__text').first();
      if (descrEl.length && movie.overview && movie.overview.length > 100 && !render.find('.atv-read-more-btn').length) {
        var readBtn = $('<div class="atv-read-more-btn selector">Читать полностью</div>');
        readBtn.on('hover:enter click', function () {
          var prev = (Lampa.Controller.enabled() && Lampa.Controller.enabled().name) || 'full_start';
          if (window.Lampa && Lampa.Modal && Lampa.Modal.open) {
            Lampa.Modal.open({
              title: getCardTitle(movie),
              html: $('<div style="font-size:1.15em;line-height:1.55;padding:0.5em 0">' + escHtml(movie.overview) + '</div>'),
              size: 'medium',
              onBack: function () {
                Lampa.Modal.close();
                Lampa.Controller.toggle(prev);
              }
            });
          } else {
            notify(movie.overview);
          }
        });
        descrEl.after(readBtn);
      }

      // 4. Фоновый трейлер на странице карточки (если включён в настройках)
      if (isOn('ui_trailers', true)) {
        scheduleCardTrailer(movie, 'full_start');
      }
    } catch (err) {}
  }

  // =========================================================================
  // 16. PAGE 10: SETTINGS («НОВЫЙ ИНТЕРФЕЙС»)
  // =========================================================================

  function openCategoriesManager() {
    var hidden = getHiddenCollections();
    var items = COLLECTIONS.filter(function (c) { return c.id !== 'any'; }).map(function (c) {
      var enabled = !hidden[c.id];
      return {
        title: (enabled ? '✓ ' : '✕ ') + c.title,
        colId: c.id,
        enabled: enabled
      };
    });

    Lampa.Select.show({
      title: 'Подборки в фильтрах (нажмите, чтобы скрыть/показать)',
      items: items,
      onSelect: function (it) {
        var map = getHiddenCollections();
        if (it.enabled) map[it.colId] = true;
        else delete map[it.colId];
        setJson('atv_hidden_cols', map);
        setTimeout(openCategoriesManager, 25);
      },
      onBack: function () {
        Lampa.Controller.toggle('settings_component');
      }
    });
  }

  function registerSettings() {
    if (!Lampa.SettingsApi) return;

    var icon =
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<rect x="3" y="3" width="18" height="18" rx="5"/>' +
        '<polygon points="10 8 16 12 10 16 10 8"/>' +
      '</svg>';

    Lampa.SettingsApi.addComponent({
      component: PLUGIN_ID,
      name: 'Новый интерфейс',
      icon: icon
    });

    function addOpt(name, type, title, descr, def, values, onChange) {
      var param = { name: name, type: type, default: def };
      if (values) param.values = values;
      Lampa.SettingsApi.addParam({
        component: PLUGIN_ID,
        param: param,
        field: { name: title, description: descr || '' },
        onChange: onChange || function () { applyAll(); }
      });
    }

    // 1. Новый дизайн
    addOpt('ui_enabled', 'trigger', 'Новый дизайн', 'Интерфейс в стиле Apple TV', true, null, function () {
      applyAll();
      if (isOn('ui_enabled', true)) {
        navigateToTab('home');
      } else {
        $('body').removeClass('atv-custom-screen');
        Lampa.Activity.push({ url: '', title: 'Главная', component: 'main', page: 1 });
      }
    });

    // 2. Прозрачность панелей
    addOpt('ui_glass', 'select', 'Прозрачность панелей', 'Степень прозрачности стекла', '60', {
      '0': '0%',
      '20': '20%',
      '40': '40%',
      '60': '60%',
      '80': '80%',
      '90': '90%'
    });

    // 3. Стиль фокуса (все 4 варианта со стр. 9!)
    addOpt('ui_focus', 'select', 'Стиль фокуса карточек', '4 варианта анимации из макета', 'scale', {
      scale: '1. Увеличение',
      ring: '2. Скользящая рамка',
      glow: '3. Подъём и свечение',
      expand: '4. Раскрытие'
    });

    // 4. Трейлеры
    addOpt('ui_trailers', 'trigger', 'Трейлеры', 'Фоновый предпросмотр трейлеров при наведении', true);

    // 5. Звук в трейлерах
    addOpt('ui_trailer_sound', 'select', 'Звук в трейлерах', 'Переход в полноэкранный режим со звуком', '5', {
      '5': 'Через 5 секунд',
      '3': 'Через 3 секунды',
      '0': 'Сразу',
      off: 'Без звука'
    });

    // 6. Задержка перед трейлером
    addOpt('ui_trailer_delay', 'select', 'Задержка перед трейлером', 'Пауза перед запуском трейлера на карточке', '1500', {
      '500': '0,5 секунды',
      '1500': '1,5 секунды',
      '3000': '3 секунды'
    });

    // 7. Рекомендации в баннере
    addOpt('ui_recs', 'trigger', 'Рекомендации в баннере', 'Персональный выбор на главном экране', true);

    // 8. Очистить историю рекомендаций
    Lampa.SettingsApi.addParam({
      component: PLUGIN_ID,
      param: { name: 'ui_recs_clear', type: 'button' },
      field: { name: 'Очистить историю рекомендаций', description: 'Сбросить персональную привязку в баннере' },
      onChange: function () {
        setParam('atv_recs_cleared', String(Date.now()));
        notify('История рекомендаций очищена');
      }
    });

    // 9. Категории и подборки
    Lampa.SettingsApi.addParam({
      component: PLUGIN_ID,
      param: { name: 'ui_cats_manage', type: 'button' },
      field: { name: 'Категории и подборки', description: 'Настроить видимые подборки в фильтрах' },
      onChange: openCategoriesManager
    });

    // 10. Родительский ПИН для «Романтики 18+»
    Lampa.SettingsApi.addParam({
      component: PLUGIN_ID,
      param: { name: 'ui_parent_pin', type: 'button' },
      field: {
        name: 'Родительский ПИН для «Романтики 18+»',
        description: 'Задать или сбросить 4-значный ПИН-код'
      },
      onChange: function () {
        var existing = String(getParam('atv_parent_pin', ''));
        if (existing) {
          Lampa.Select.show({
            title: 'Родительский ПИН',
            items: [
              { title: 'Изменить ПИН', act: 'change' },
              { title: 'Удалить ПИН', act: 'remove' }
            ],
            onSelect: function (it) {
              setTimeout(function () {
                if (it.act === 'remove') {
                  setParam('atv_parent_pin', '');
                  notify('Родительский ПИН удалён');
                  Lampa.Controller.toggle('settings_component');
                } else {
                  openPinModal('set');
                }
              }, 25);
            },
            onBack: function () { Lampa.Controller.toggle('settings_component'); }
          });
        } else {
          openPinModal('set');
        }
      }
    });

    // 11. Город для погоды
    var cityMap = {};
    Object.keys(CITIES).forEach(function (k) { cityMap[k] = CITIES[k][0]; });
    addOpt('ui_city', 'select', 'Город для погоды', 'Показывается в левом верхнем углу', 'tbilisi', cityMap);

    // 12. Новогодний снег и голоса
    addOpt('ui_newyear', 'select', 'Снег и новогодние голоса', 'Авто: 15 декабря – 14 января', 'auto', {
      auto: 'Авто (праздники)',
      on: 'Всегда включено',
      off: 'Выключено'
    });
  }

  // =========================================================================
  // 17. BOOTSTRAP & LIFECYCLE
  // =========================================================================

  function applyAll() {
    applyStyles();
    mountTopbar();
    applySnow();
  }

  function startPlugin() {
    Lampa.Component.add('atv_home', AtvHomeComponent);
    Lampa.Component.add('atv_catalog', AtvCatalogComponent);
    Lampa.Component.add('atv_my', AtvMyComponent);
    Lampa.Component.add('atv_search', AtvSearchComponent);

    registerSettings();
    applyAll();

    // Sync settings changes
    if (Lampa.Storage && Lampa.Storage.listener) {
      Lampa.Storage.listener.follow('change', function (e) {
        if (e && e.name && e.name.indexOf('ui_') === 0) applyAll();
      });
    }

    // Hide snow & trailers during playback
    if (Lampa.Player && Lampa.Player.listener) {
      Lampa.Player.listener.follow('start', function () {
        playerActive = true;
        stopAllTrailers();
        $('#' + SNOW_ID).hide();
      });
      Lampa.Player.listener.follow('destroy', function () {
        playerActive = false;
        applySnow();
      });
    }

    // Track activity transitions (toggle custom screen chrome vs native Lampa screens)
    if (Lampa.Listener) {
      Lampa.Listener.follow('activity', function (e) {
        if (e.type !== 'start') return;
        stopAllTrailers();
        hideSlidingRing();

        var comp = e.component || (e.object && e.object.component) || '';
        var isCustom = comp === 'atv_home' || comp === 'atv_catalog' || comp === 'atv_my' || comp === 'atv_search';

        if (isCustom) {
          $('body').addClass('atv-custom-screen');
        } else {
          $('body').removeClass('atv-custom-screen');
          // Redirect stock 'main' into Apple TV Home when design is enabled
          if (comp === 'main' && isOn('ui_enabled', true)) {
            setTimeout(function () {
              Lampa.Activity.replace({ url: '', title: 'Главная', component: 'atv_home', page: 1 });
            }, 30);
          }
        }
      });

      Lampa.Listener.follow('full', function (e) {
        if (e.type === 'complite') {
          enhanceFullScreen(e);
          if (newYearList && shouldShowSnow()) {
            playHolidayVoice();
          }
        }
      });
    }

    // If Lampa is already on 'main' when plugin loads, switch smoothly to Apple TV Home
    if (isOn('ui_enabled', true)) {
      try {
        var cur = Lampa.Activity && Lampa.Activity.active ? Lampa.Activity.active() : null;
        if (!cur || cur.component === 'main') {
          setTimeout(function () {
            if (Lampa.Activity && Lampa.Activity.replace) {
              Lampa.Activity.replace({ url: '', title: 'Главная', component: 'atv_home', page: 1 });
            } else if (Lampa.Activity && Lampa.Activity.push) {
              Lampa.Activity.push({ url: '', title: 'Главная', component: 'atv_home', page: 1 });
            }
          }, 120);
        }
      } catch (e) {}
    }
  }

  if (window.appready) {
    startPlugin();
  } else if (window.Lampa && Lampa.Listener) {
    Lampa.Listener.follow('app', function (e) {
      if (e.type === 'ready') startPlugin();
    });
  }
})();
