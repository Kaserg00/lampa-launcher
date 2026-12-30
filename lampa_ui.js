(function () {
  'use strict';
  if (window.ui_new_loaded) return;
  window.ui_new_loaded = true;

  var src = (document.currentScript && document.currentScript.src) || '';
  var base = src.slice(0, src.lastIndexOf('/') + 1);
  var cities = { tbilisi: ['Тбилиси', 41.72, 44.79], batumi: ['Батуми', 41.65, 41.64], kutaisi: ['Кутаиси', 42.27, 42.70], krasnodar: ['Краснодар', 45.04, 38.98], moscow: ['Москва', 55.75, 37.62] };
  var voices = [['santa.mp3', 'Ho ho ho! Merry Christmas!', 'en-US'], ['moroz.mp3', 'С Новым годом!', 'ru-RU'], ['grinch.mp3', 'Пойду украду ёлку!', 'ru-RU']];
  var sets = [
    ['Новогодние', 'with_keywords=207317'], ['На реальных событиях', 'with_keywords=9672'],
    ['Романтика 18+', 'with_genres=10749&certification_country=US&certification=R'], ['Спортивные', 'with_keywords=6075'],
    ['По книгам', 'with_keywords=818'], ['Ограбления', 'with_keywords=10051'],
    ['Для всей семьи', 'with_genres=10751'], ['На вечер (до 100 минут)', 'with_runtime.lte=100&with_runtime.gte=60']
  ];
  var lastVoice = -1, newYearList = false;

  function get(name, def) { var v = Lampa.Storage.get(name, def); return v === '' ? def : v; }
  function on(name) { var v = get(name, 'true'); return v === true || v === 'true'; }
  function holidays() { var d = new Date(), m = d.getMonth(), n = d.getDate(); return (m === 11 && n >= 15) || (m === 0 && n <= 14); }

  function styles() {
    var a = parseInt(get('ui_glass', '60'), 10) / 100;
    var css = '.settings__content,.selectbox__content{background:rgba(28,38,58,' + (1 - a * 0.7) + ')!important;-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px)}' +
      '.head__logo-icon,.head__title{visibility:hidden}.ui-info{position:fixed;left:1.5em;top:1.2em;z-index:20;pointer-events:none;display:flex;align-items:center;font-size:1.3em;white-space:nowrap}.ui-info b{font-size:1.4em;margin-right:.5em}' +
      '';
    if (get('ui_cards2', 'false') + '' === 'true') css += '.items-line .card{transition:width .3s .3s}.items-line .card.focus{width:19.1em!important}.items-line .card.focus .card__view{padding-bottom:100%!important}';
    css += '.ui-snow{position:fixed;top:-10px;width:6px;height:6px;border-radius:50%;background:#fff;pointer-events:none;z-index:9999;animation:ui-fall linear infinite}@keyframes ui-fall{to{transform:translate(40px,110vh)}}';
    $('#ui-new-css').remove();
    $('head').append('<style id="ui-new-css">' + css + '</style>');
  }

  function snow() {
    $('.ui-snow').remove();
    if (!on('ui_newyear') || !holidays()) return;
    for (var i = 0; i < 35; i++) {
      $('<i class="ui-snow"></i>').css({ left: (i * 37) % 100 + 'vw', opacity: 0.4 + (i % 5) * 0.12, animationDuration: 7 + (i * 3) % 9 + 's', animationDelay: -((i * 7) % 13) + 's' }).appendTo('body');
    }
  }

  function info() {
    var city = cities[get('ui_city', 'tbilisi')] || cities.tbilisi;
    var box = $('.ui-info');
    if (!box.length) box = $('<div class="ui-info"><b></b><span></span></div>').appendTo('body');
    var tick = function () { box.find('b').text(new Date().toTimeString().slice(0, 5)); };
    tick();
    clearInterval(window.ui_clock);
    clearInterval(window.ui_weather);
    window.ui_clock = setInterval(tick, 10000);
    var weather = function () {
      box.find('span').text(city[0]);
      $.getJSON('https://api.open-meteo.com/v1/forecast?latitude=' + city[1] + '&longitude=' + city[2] + '&current=temperature_2m', function (r) {
        if (r && r.current) box.find('span').text(city[0] + ', ' + Math.round(r.current.temperature_2m) + '°');
      });
    };
    weather();
    window.ui_weather = setInterval(weather, 1800000);
  }

  function voice() {
    var i = Math.floor(Math.random() * voices.length);
    if (i === lastVoice) i = (i + 1) % voices.length;
    lastVoice = i;
    var v = voices[i];
    var say = function () {
      if (!window.speechSynthesis) return;
      var u = new SpeechSynthesisUtterance(v[1]);
      u.lang = v[2];
      window.speechSynthesis.speak(u);
    };
    var p = new Audio(base + v[0]).play();
    if (p && p.catch) p.catch(say);
  }

  // Выбор: подборка, затем год и рейтинг
  function collections() {
    var back = Lampa.Controller.enabled().name;
    var close = function () { Lampa.Controller.toggle(back); };
    var ask = function (title, list, next) {
      Lampa.Select.show({ title: title, items: list.map(function (x) { return { title: x[0], value: x[1] }; }), onSelect: next, onBack: close });
    };
    ask('Подборки', sets, function (set) {
      ask('Год', [['Любой', ''], ['2026', '&primary_release_year=2026'], ['2025', '&primary_release_year=2025'], ['2020–2024', '&primary_release_date.gte=2020-01-01&primary_release_date.lte=2024-12-31'], ['До 2020', '&primary_release_date.lte=2019-12-31']], function (year) {
        ask('Рейтинг', [['Любой', ''], ['от 6', '&vote_average.gte=6'], ['от 7', '&vote_average.gte=7'], ['от 8', '&vote_average.gte=8']], function (rate) {
          close();
          newYearList = set.title === 'Новогодние';
          Lampa.Activity.push({ url: 'discover/movie?' + set.value + year.value + rate.value + '&vote_count.gte=50', title: set.title, component: 'category_full', source: 'tmdb', card_type: true, page: 1 });
        });
      });
    });
  }

  function menu() {
    var item = $('<li class="menu__item selector"><div class="menu__ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg></div><div class="menu__text">Подборки</div></li>');
    item.on('hover:enter', collections);
    $('.menu .menu__list').eq(0).append(item);
  }

  function settings() {
    Lampa.SettingsApi.addComponent({ component: 'ui_new', name: 'Новый интерфейс', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M10 8l6 4-6 4z"/></svg>' });
    var add = function (name, type, title, def, values) {
      var param = { name: name, type: type, default: def };
      if (values) param.values = values;
      Lampa.SettingsApi.addParam({ component: 'ui_new', param: param, field: { name: title }, onChange: function () { setTimeout(function () { styles(); snow(); info(); }, 50); } });
    };
    add('ui_glass', 'select', 'Прозрачность панелей', '60', { '0': '0%', '30': '30%', '60': '60%', '90': '90%' });
    add('ui_cards2', 'trigger', 'Раскрытие карточки (опыт)', false);
    add('ui_newyear', 'trigger', 'Снег и новогодние голоса', true);
    var names = {};
    Object.keys(cities).forEach(function (k) { names[k] = cities[k][0]; });
    add('ui_city', 'select', 'Город для погоды', 'tbilisi', names);
  }

  function start() {
    var log = [];
    [['настройки', settings], ['стиль', styles], ['меню', menu], ['часы', info], ['снег', snow]].forEach(function (s) {
      try { s[1](); log.push(s[0] + ' ок'); } catch (err) { log.push(s[0] + ': ' + err.message); }
    });
    Lampa.Noty.show('Интерфейс v2: ' + log.join(', '));
    Lampa.Listener.follow('full', function (e) {
      if (e.type === 'complite' && newYearList && on('ui_newyear') && holidays()) voice();
    });
    Lampa.Listener.follow('activity', function (e) {
      if (e.type === 'start' && e.component !== 'full' && e.object) newYearList = e.object.title === 'Новогодние';
    });
  }

  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type === 'ready') start(); });
})();
