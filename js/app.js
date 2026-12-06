/**
 * 全国大学キャンパスマップ (Japan Campus Atlas) — Core Application
 */
(function () {
  'use strict';

  const RAW_CAMPUSES = Array.isArray(window.CAMPUS_DATA) ? window.CAMPUS_DATA : [];

  /* ---------- Constants & Taxonomy ---------- */
  const MIN_HENSACHI = 35.0;
  const MAX_HENSACHI = 72.5;
  const INITIAL_LIST_LIMIT = 60;
  const JAPAN_CENTER = [36.25, 137.9];
  const JAPAN_ZOOM = 6;
  const SAVED_STORAGE_KEY = 'jcm_saved_campuses_v1';
  const THEME_STORAGE_KEY = 'jcm_theme_v1';

  const CATEGORY_LABELS = {
    law: '法・政治',
    econ: '経済・経営・商',
    hum: '文・人文・外語',
    intl: '国際・総合政策',
    edu: '教育・心理・福祉',
    sci: '理・工・建築',
    info: '情報・DS',
    med: '医・歯・薬',
    nurse: '看護・医療',
    agri: '農・獣医・生命',
    art: '芸術・体育'
  };

  const REGION_PREFECTURES = [
    {
      region: '北海道・東北',
      prefs: ['北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県']
    },
    {
      region: '関東',
      prefs: ['茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県']
    },
    {
      region: '中部・北陸',
      prefs: ['新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県', '岐阜県', '静岡県', '愛知県']
    },
    {
      region: '近畿',
      prefs: ['三重県', '滋賀県', '京都府', '大阪府', '兵庫県', '奈良県', '和歌山県']
    },
    {
      region: '中国・四国',
      prefs: ['鳥取県', '島根県', '岡山県', '広島県', '山口県', '徳島県', '香川県', '愛媛県', '高知県']
    },
    {
      region: '九州・沖縄',
      prefs: ['福岡県', '佐賀県', '長崎県', '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県']
    }
  ];

  // Popular Japanese university groups & abbreviations
  const UNIVERSITY_GROUPS = {
    '旧帝大': ['北海道大学', '東北大学', '東京大学', '名古屋大学', '京都大学', '大阪大学', '九州大学'],
    '旧帝国大学': ['北海道大学', '東北大学', '東京大学', '名古屋大学', '京都大学', '大阪大学', '九州大学'],
    '東京一工': ['東京大学', '京都大学', '一橋大学', '東京科学大学'],
    '東京一科': ['東京大学', '京都大学', '一橋大学', '東京科学大学'],
    '早慶': ['早稲田大学', '慶應義塾大学'],
    '早慶上智': ['早稲田大学', '慶應義塾大学', '上智大学'],
    '早慶上理': ['早稲田大学', '慶應義塾大学', '上智大学', '東京理科大学'],
    'march': ['明治大学', '青山学院大学', '立教大学', '中央大学', '法政大学'],
    'gmarch': ['学習院大学', '明治大学', '青山学院大学', '立教大学', '中央大学', '法政大学'],
    '関関同立': ['関西大学', '関西学院大学', '同志社大学', '立命館大学'],
    '成成明学': ['成蹊大学', '成城大学', '明治学院大学'],
    '成成明学獨國武': ['成蹊大学', '成城大学', '明治学院大学', '獨協大学', '國學院大學', '武蔵大学'],
    '日東駒専': ['日本大学', '東洋大学', '駒澤大学', '専修大学'],
    '産近甲龍': ['京都産業大学', '近畿大学', '甲南大学', '龍谷大学'],
    '四工大': ['芝浦工業大学', '東京電機大学', '東京都市大学', '工学院大学'],
    '摂神追桃': ['摂南大学', '神戸学院大学', '追手門学院大学', '桃山学院大学'],
    '大東亜帝国': ['大東文化大学', '東海大学', '亜細亜大学', '帝京大学', '国士舘大学'],
    '愛愛名中': ['愛知大学', '愛知学院大学', '名城大学', '中京大学'],
    '南愛名中': ['南山大学', '愛知大学', '名城大学', '中京大学']
  };

  const UNIVERSITY_ALIASES = {
    '東大': '東京大学',
    '京大': '京都大学',
    '阪大': '大阪大学',
    '名大': '名古屋大学',
    '九大': '九州大学',
    '北大': '北海道大学',
    '東北大': '東北大学',
    '東工大': '東京科学大学',
    '東京工業大学': '東京科学大学',
    '東京医科歯科大学': '東京科学大学',
    '医科歯科': '東京科学大学',
    '外大': '東京外国語大学',
    '農工大': '東京農工大学',
    '電通大': '電気通信大学',
    '学芸大': '東京学芸大学',
    '藝大': '東京藝術大学',
    '芸大': '東京藝術大学',
    '横国': '横浜国立大学',
    '都立大': '東京都立大学',
    '早大': '早稲田大学',
    '慶大': '慶應義塾大学',
    '慶応': '慶應義塾大学',
    '理科大': '東京理科大学',
    '青学': '青山学院大学',
    '明大': '明治大学',
    '中大': '中央大学',
    '日大': '日本大学',
    '関学': '関西学院大学',
    '関大': '関西大学',
    '近大': '近畿大学',
    '立命': '立命館大学',
    '京産': '京都産業大学',
    '芝浦': '芝浦工業大学',
    '名工大': '名古屋工業大学',
    '九工大': '九州工業大学',
    '阪公大': '大阪公立大学',
    '昭和大学': '昭和医科大学',
    '多摩美': '多摩美術大学',
    'ムサビ': '武蔵野美術大学'
  };

  // Faculty search synonyms / hiragana expansion
  const FACULTY_SYNONYMS = {
    'りこう': ['理工'],
    'こうがく': ['工学部', '工学', '工学院'],
    'りがく': ['理学部', '理学', '理学院'],
    'じょうほう': ['情報', 'データサイエンス', 'コンピュータ', 'メディア', 'インフォマティクス'],
    'データ': ['データサイエンス', 'データ科学', '情報'],
    'ds': ['データサイエンス', 'データ科学'],
    'ai': ['データサイエンス', '情報', '知能', 'システム'],
    'いがく': ['医学部', '医学'],
    '医': ['医学', '医科'],
    'しか': ['歯学'],
    'やくがく': ['薬学'],
    'かんご': ['看護'],
    'ほう': ['法学', '法政経', '法文', '政治'],
    'けいざい': ['経済'],
    'けいえい': ['経営', 'ビジネス', '商学'],
    'しょう': ['商学'],
    'ぶんがく': ['文学', '人文', '文芸'],
    'がいこくご': ['外国語', '言語', '英語'],
    'こくさい': ['国際', 'グローバル', '多文化'],
    'きょういく': ['教育', '発達'],
    'しんり': ['心理'],
    'ふくし': ['福祉'],
    'けんちく': ['建築', '都市'],
    'のうがく': ['農学', '生物資源', '園芸', '応用生物', '畜産', '水産'],
    'じゅうい': ['獣医'],
    'びじゅつ': ['美術', '芸術', '造形', 'デザイン'],
    'おんがく': ['音楽'],
    'たいいく': ['体育', 'スポーツ'],
    'スポーツ': ['スポーツ', '体育']
  };

  const POPULAR_FACULTIES = [
    '理工', '工学部', '理学部', '情報', 'データサイエンス',
    '医学部', '薬学部', '歯学部', '看護', '建築',
    '法学部', '経済学部', '経営学部', '商学部',
    '文学部', '外国語', '国際', '教育学部', '心理',
    '農学部', '獣医', '芸術', 'スポーツ'
  ];

  /* ---------- Pre-compute Campus Metadata ---------- */
  const CAMPUSES = RAW_CAMPUSES.map(function (c) {
    let minH = 99;
    let maxH = 0;
    const catSet = new Set();
    c.f.forEach(function (f) {
      if (f.min < minH) minH = f.min;
      if (f.max > maxH) maxH = f.max;
      catSet.add(f.cat);
    });
    const searchBlob = normalizeText([c.u, c.c, c.p, c.r, c.addr, c.access, c.t].join(' '));
    return Object.assign({}, c, {
      minH: minH,
      maxH: maxH,
      cats: catSet,
      searchBlob: searchBlob,
      uNorm: normalizeText(c.u)
    });
  });

  const CAMPUS_BY_ID = new Map();
  const CAMPUSES_BY_UNIV = new Map();
  CAMPUSES.forEach(function (c) {
    CAMPUS_BY_ID.set(c.id, c);
    if (!CAMPUSES_BY_UNIV.has(c.u)) CAMPUSES_BY_UNIV.set(c.u, []);
    CAMPUSES_BY_UNIV.get(c.u).push(c);
  });

  /* ---------- Application State ---------- */
  const state = {
    facultyQuery: '',
    facultyCat: 'all',
    minHensachi: MIN_HENSACHI,
    maxHensachi: MAX_HENSACHI,
    keyword: '',
    type: 'all',
    pref: 'all',
    sort: 'hensachi-desc',
    savedOnly: false,
    selectedId: null,
    listLimit: INITIAL_LIST_LIMIT,
    layer: 'gsi-pale',
    userPos: null,
    savedIds: loadSavedIds(),
    filtered: [] // array of { campus, matchedFaculties, matchMinH, matchMaxH, distKm }
  };

  /* ---------- DOM References ---------- */
  const dom = {
    workspace: document.getElementById('workspace'),
    headerCampusCount: document.getElementById('header-campus-count'),
    headerUnivCount: document.getElementById('header-univ-count'),
    mobileCount: document.getElementById('mobile-count'),
    mobileTabMap: document.getElementById('mobile-tab-map'),
    mobileTabList: document.getElementById('mobile-tab-list'),

    facultyInput: document.getElementById('faculty-input'),
    facultyClearBtn: document.getElementById('faculty-clear-btn'),
    facultySuggestions: document.getElementById('faculty-suggestions'),
    facultyModeBadge: document.getElementById('faculty-mode-badge'),
    facultyCatChips: document.getElementById('faculty-cat-chips'),

    hensachiMin: document.getElementById('hensachi-min'),
    hensachiMax: document.getElementById('hensachi-max'),
    hensachiFill: document.getElementById('hensachi-fill'),
    hensachiReadout: document.getElementById('hensachi-readout'),
    hensachiPresets: document.getElementById('hensachi-presets'),

    keywordInput: document.getElementById('keyword-input'),
    keywordClearBtn: document.getElementById('keyword-clear-btn'),
    typeChips: document.getElementById('type-chips'),
    prefSelect: document.getElementById('pref-select'),
    sortSelect: document.getElementById('sort-select'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    shareUrlBtn: document.getElementById('share-url-btn'),

    savedFilterBtn: document.getElementById('saved-filter-btn'),
    savedCountBadge: document.getElementById('saved-count-badge'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    themeIconMoon: document.getElementById('theme-icon-moon'),
    themeIconSun: document.getElementById('theme-icon-sun'),

    resultsSummary: document.getElementById('results-summary'),
    sidebarFitBtn: document.getElementById('sidebar-fit-btn'),
    campusListWrap: document.getElementById('campus-list-wrap'),
    campusList: document.getElementById('campus-list'),
    loadMoreBtn: document.getElementById('load-more-btn'),

    mapFitBtn: document.getElementById('map-fit-btn'),
    mapResetBtn: document.getElementById('map-reset-btn'),
    mapLocateBtn: document.getElementById('map-locate-btn'),

    detailDrawer: document.getElementById('detail-drawer'),
    detailBadges: document.getElementById('detail-badges'),
    detailUniv: document.getElementById('detail-univ'),
    detailCampus: document.getElementById('detail-campus'),
    detailMeta: document.getElementById('detail-meta'),
    detailGmapLink: document.getElementById('detail-gmap-link'),
    detailOfficialLink: document.getElementById('detail-official-link'),
    detailFaculties: document.getElementById('detail-faculties'),
    detailSiblingsSection: document.getElementById('detail-siblings-section'),
    detailSiblings: document.getElementById('detail-siblings'),
    detailSaveBtn: document.getElementById('detail-save-btn'),
    detailSaveLabel: document.getElementById('detail-save-label'),
    detailCloseBtn: document.getElementById('detail-close-btn'),
    toast: document.getElementById('toast')
  };

  /* ---------- Utilities ---------- */
  function normalizeText(str) {
    if (!str) return '';
    return String(str)
      .normalize('NFKC')
      .toLowerCase()
      .trim();
  }

  function formatHensachi(val) {
    return Number(val).toFixed(1);
  }

  function formatHensachiRange(min, max) {
    if (min === max) return formatHensachi(min);
    return formatHensachi(min) + '〜' + formatHensachi(max);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!dom.toast) return;
    dom.toast.textContent = msg;
    dom.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      dom.toast.classList.remove('is-visible');
    }, 2600);
  }

  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(Array.from(state.savedIds)));
    } catch (_) {}
    updateSavedBadge();
  }

  function updateSavedBadge() {
    const count = state.savedIds.size;
    dom.savedCountBadge.textContent = String(count);
    dom.savedCountBadge.hidden = count === 0;
  }

  /* ---------- Theme Management ---------- */
  function applyTheme(theme) {
    const safe = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', safe);
    dom.themeIconMoon.style.display = safe === 'dark' ? 'none' : 'block';
    dom.themeIconSun.style.display = safe === 'dark' ? 'block' : 'none';
    updateMapDarkFilter();
    try { localStorage.setItem(THEME_STORAGE_KEY, safe); } catch (_) {}
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_STORAGE_KEY); } catch (_) {}
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('dark');
    } else {
      applyTheme('light');
    }
  }

  /* ---------- Populate Prefecture Select ---------- */
  function populatePrefSelect() {
    const prefCounts = new Map();
    const regionCounts = new Map();
    CAMPUSES.forEach(function (c) {
      prefCounts.set(c.p, (prefCounts.get(c.p) || 0) + 1);
      regionCounts.set(c.r, (regionCounts.get(c.r) || 0) + 1);
    });

    REGION_PREFECTURES.forEach(function (group) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = group.region + '（' + (regionCounts.get(group.region) || 0) + '）';

      const regionOpt = document.createElement('option');
      regionOpt.value = 'region:' + group.region;
      regionOpt.textContent = '【' + group.region + ' すべて】';
      optgroup.appendChild(regionOpt);

      group.prefs.forEach(function (p) {
        const opt = document.createElement('option');
        opt.value = p;
        opt.textContent = p + '（' + (prefCounts.get(p) || 0) + '）';
        optgroup.appendChild(opt);
      });
      dom.prefSelect.appendChild(optgroup);
    });
  }

  /* ---------- Leaflet Map Initialization ---------- */
  let map = null;
  let clusterGroup = null;
  let tileLayers = {};
  let activeTileLayer = null;
  let markersById = new Map();
  let userPosMarker = null;

  function updateMapDarkFilter() {
    if (!map) return;
    const pane = map.getPane('tilePane');
    if (!pane) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const shouldFilter = isDark && state.layer !== 'gsi-photo';
    pane.classList.toggle('map-dark-filter', shouldFilter);
  }

  function initMap() {
    map = L.map('campus-map', {
      center: JAPAN_CENTER,
      zoom: JAPAN_ZOOM,
      minZoom: 4,
      maxZoom: 18,
      zoomControl: false
    });

    L.control.zoom({ position: 'topleft' }).addTo(map);

    tileLayers = {
      'gsi-pale': L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png', {
        attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院</a>',
        maxZoom: 18
      }),
      'osm': L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
        maxZoom: 19
      }),
      'gsi-photo': L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg', {
        attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院 航空写真</a>',
        maxZoom: 18
      })
    };

    activeTileLayer = tileLayers['gsi-pale'];
    activeTileLayer.addTo(map);
    updateMapDarkFilter();

    clusterGroup = L.markerClusterGroup({
      maxClusterRadius: 46,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      iconCreateFunction: function (cluster) {
        const count = cluster.getChildCount();
        const cls = count >= 25 ? 'campus-cluster campus-cluster-lg' : 'campus-cluster';
        const size = count >= 25 ? 48 : 42;
        return L.divIcon({
          html: '<div class="campus-cluster-inner">' + count + '</div>',
          className: cls,
          iconSize: L.point(size, size)
        });
      }
    });
    map.addLayer(clusterGroup);

    map.on('click', function () {
      if (state.selectedId) closeDetailDrawer();
    });
  }

  function switchMapLayer(layerKey) {
    if (!tileLayers[layerKey] || state.layer === layerKey) return;
    if (activeTileLayer) map.removeLayer(activeTileLayer);
    activeTileLayer = tileLayers[layerKey];
    activeTileLayer.addTo(map);
    state.layer = layerKey;
    document.querySelectorAll('.map-layer-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.layer === layerKey);
    });
    updateMapDarkFilter();
  }

  function createCampusIcon(campus, displayScore, isSelected) {
    const scoreInt = Math.round(displayScore);
    return L.divIcon({
      className: 'campus-pin-wrapper',
      html:
        '<div class="campus-pin pin-' + escapeHtml(campus.t) + (isSelected ? ' is-selected' : '') + '">' +
        '<span class="campus-pin-inner">' + scoreInt + '</span>' +
        '</div>',
      iconSize: [26, 26],
      iconAnchor: [13, 26]
    });
  }

  /* ---------- Filtering Logic (Core Feature!) ---------- */
  function facultyMatchesQuery(fac, queryNorm) {
    if (!queryNorm) return true;
    const facNorm = normalizeText(fac.n);
    const catNorm = normalizeText(CATEGORY_LABELS[fac.cat] || '');

    const tokens = queryNorm.split(/\s+/).filter(Boolean);
    return tokens.every(function (tok) {
      if (facNorm.indexOf(tok) !== -1 || catNorm.indexOf(tok) !== -1) return true;
      // Check exact synonym key match (prevents single-char keys like '医' firing inside '医学部' and matching '獣医学科')
      if (Object.prototype.hasOwnProperty.call(FACULTY_SYNONYMS, tok)) {
        const alts = FACULTY_SYNONYMS[tok];
        if (alts.some(function (a) { return facNorm.indexOf(normalizeText(a)) !== -1; })) {
          return true;
        }
      }
      return false;
    });
  }

  function campusMatchesKeyword(campus, keywordNorm) {
    if (!keywordNorm) return true;
    const tokens = keywordNorm.split(/\s+/).filter(Boolean);
    return tokens.every(function (tok) {
      if (campus.searchBlob.indexOf(tok) !== -1) return true;
      // Check university group (MARCH, 旧帝大, 関関同立...)
      if (UNIVERSITY_GROUPS[tok]) {
        return UNIVERSITY_GROUPS[tok].indexOf(campus.u) !== -1;
      }
      // Check abbreviation alias (東大, 東工大, 青学...)
      if (UNIVERSITY_ALIASES[tok]) {
        return campus.u === UNIVERSITY_ALIASES[tok];
      }
      // Also allow matching faculty names from keyword input as convenience
      return campus.f.some(function (fac) {
        return normalizeText(fac.n).indexOf(tok) !== -1;
      });
    });
  }

  function runFilter(options) {
    const opts = options || {};
    const facQueryNorm = normalizeText(state.facultyQuery);
    const keyQueryNorm = normalizeText(state.keyword);
    const hasFacultyFilter = facQueryNorm.length > 0 || state.facultyCat !== 'all';
    const hasHensachiFilter = state.minHensachi > MIN_HENSACHI || state.maxHensachi < MAX_HENSACHI;

    dom.facultyModeBadge.hidden = !hasFacultyFilter;
    dom.facultyClearBtn.hidden = state.facultyQuery.length === 0;
    dom.keywordClearBtn.hidden = state.keyword.length === 0;

    const results = [];

    for (let i = 0; i < CAMPUSES.length; i++) {
      const c = CAMPUSES[i];

      if (state.savedOnly && !state.savedIds.has(c.id)) continue;
      if (state.type !== 'all' && c.t !== state.type) continue;

      if (state.pref !== 'all') {
        if (state.pref.indexOf('region:') === 0) {
          const targetRegion = state.pref.slice(7);
          if (c.r !== targetRegion) continue;
        } else if (c.p !== state.pref) {
          continue;
        }
      }

      if (!campusMatchesKeyword(c, keyQueryNorm)) continue;

      // Filter faculties inside this campus:
      // 1. Must match facultyCat (if set)
      // 2. Must match facultyQuery (if set)
      // 3. Must overlap [minHensachi, maxHensachi] (if set)
      const matchedFaculties = c.f.filter(function (fac) {
        if (state.facultyCat !== 'all' && fac.cat !== state.facultyCat) return false;
        if (!facultyMatchesQuery(fac, facQueryNorm)) return false;
        if (hasHensachiFilter) {
          if (fac.max < state.minHensachi || fac.min > state.maxHensachi) return false;
        }
        return true;
      });

      if (matchedFaculties.length === 0) continue;

      let matchMinH = 99;
      let matchMaxH = 0;
      matchedFaculties.forEach(function (fac) {
        if (fac.min < matchMinH) matchMinH = fac.min;
        if (fac.max > matchMaxH) matchMaxH = fac.max;
      });

      const distKm = state.userPos
        ? haversineKm(state.userPos.lat, state.userPos.lng, c.lat, c.lng)
        : null;

      results.push({
        campus: c,
        matchedFaculties: matchedFaculties,
        matchMinH: matchMinH,
        matchMaxH: matchMaxH,
        distKm: distKm,
        isFacultyFiltered: hasFacultyFilter || hasHensachiFilter
      });
    }

    // Sort results
    results.sort(function (a, b) {
      switch (state.sort) {
        case 'hensachi-desc':
          if (b.matchMaxH !== a.matchMaxH) return b.matchMaxH - a.matchMaxH;
          if (b.matchMinH !== a.matchMinH) return b.matchMinH - a.matchMinH;
          return a.campus.u.localeCompare(b.campus.u, 'ja');
        case 'hensachi-asc':
          if (a.matchMinH !== b.matchMinH) return a.matchMinH - b.matchMinH;
          if (a.matchMaxH !== b.matchMaxH) return a.matchMaxH - b.matchMaxH;
          return a.campus.u.localeCompare(b.campus.u, 'ja');
        case 'north-to-south':
          return b.campus.lat - a.campus.lat;
        case 'name':
          return a.campus.u.localeCompare(b.campus.u, 'ja') || a.campus.c.localeCompare(b.campus.c, 'ja');
        case 'distance':
          if (a.distKm !== null && b.distKm !== null) return a.distKm - b.distKm;
          return b.matchMaxH - a.matchMaxH;
        default:
          return 0;
      }
    });

    state.filtered = results;
    if (!opts.keepLimit) state.listLimit = INITIAL_LIST_LIMIT;

    renderCounts();
    renderMarkers();
    renderCampusList();
    if (state.selectedId) {
      const stillExists = results.find(function (item) { return item.campus.id === state.selectedId; });
      if (stillExists) {
        renderDetailDrawer(stillExists);
      }
    }
    if (opts.autoFit && results.length > 0) {
      fitMapToFiltered();
    }
    syncUrlParams();
  }

  function renderCounts() {
    const campusCount = state.filtered.length;
    const univSet = new Set();
    state.filtered.forEach(function (item) { univSet.add(item.campus.u); });
    const univCount = univSet.size;

    dom.headerCampusCount.textContent = campusCount.toLocaleString('ja-JP');
    dom.headerUnivCount.textContent = univCount.toLocaleString('ja-JP');
    dom.mobileCount.textContent = String(campusCount);
    dom.resultsSummary.innerHTML =
      '<strong>' + campusCount.toLocaleString('ja-JP') + '</strong> キャンパス（' +
      univCount.toLocaleString('ja-JP') + ' 大学）';
  }

  function renderMarkers() {
    clusterGroup.clearLayers();
    markersById.clear();

    const newMarkers = [];
    for (let i = 0; i < state.filtered.length; i++) {
      const item = state.filtered[i];
      const c = item.campus;
      const isSelected = state.selectedId === c.id;
      const marker = L.marker([c.lat, c.lng], {
        icon: createCampusIcon(c, item.matchMaxH, isSelected),
        zIndexOffset: isSelected ? 800 : 0
      });

      const facPreview = item.matchedFaculties
        .slice(0, 3)
        .map(function (f) { return f.n; })
        .join('・') + (item.matchedFaculties.length > 3 ? ' 他' : '');

      marker.bindTooltip(
        '<div class="tt-u">' + escapeHtml(c.u) + '</div>' +
        '<div class="tt-c">' + escapeHtml(c.c) + '（' + escapeHtml(c.p) + '）</div>' +
        '<div class="tt-h">偏差値 ' + formatHensachiRange(item.matchMinH, item.matchMaxH) + '</div>' +
        '<div style="font-size:10.5px;opacity:0.8;margin-top:2px;">' + escapeHtml(facPreview) + '</div>',
        { direction: 'top', offset: [0, -22], className: 'campus-tooltip' }
      );

      marker.on('click', function (ev) {
        L.DomEvent.stopPropagation(ev);
        selectCampus(c.id, { pan: true, source: 'map' });
      });

      markersById.set(c.id, marker);
      newMarkers.push(marker);
    }

    clusterGroup.addLayers(newMarkers);
  }

  function renderCampusList() {
    const items = state.filtered;
    if (items.length === 0) {
      dom.campusList.innerHTML =
        '<div class="empty-state">' +
        '<strong>条件に一致するキャンパスがありません</strong>' +
        '<p>学部名・偏差値範囲・エリアの条件を緩める</p>' +
        '<button type="button" class="btn btn-primary" id="empty-reset-btn">絞り込みをリセット</button>' +
        '</div>';
      dom.loadMoreBtn.hidden = true;
      const btn = document.getElementById('empty-reset-btn');
      if (btn) btn.addEventListener('click', resetAllFilters);
      return;
    }

    const slice = items.slice(0, state.listLimit);
    const htmlParts = [];

    for (let i = 0; i < slice.length; i++) {
      const item = slice[i];
      const c = item.campus;
      const isSelected = state.selectedId === c.id;
      const isSaved = state.savedIds.has(c.id);

      const maxShowFac = 4;
      const facHtml = item.matchedFaculties.slice(0, maxShowFac).map(function (f) {
        return '<span class="fac-tag' + (item.isFacultyFiltered ? ' is-matched' : '') + '">' +
          escapeHtml(f.n) + '</span>';
      }).join('') +
        (item.matchedFaculties.length > maxShowFac
          ? '<span class="fac-tag fac-tag-more">+' + (item.matchedFaculties.length - maxShowFac) + '学部</span>'
          : '');

      const distHtml = item.distKm !== null
        ? '<span class="dist-badge">' + (item.distKm < 10 ? item.distKm.toFixed(1) : Math.round(item.distKm)) + 'km</span>'
        : '';

      htmlParts.push(
        '<article class="campus-card' + (isSelected ? ' is-selected' : '') + '" data-id="' + escapeHtml(c.id) + '" role="listitem" tabindex="0">' +
          '<div class="card-top">' +
            '<div style="min-width:0;flex:1;">' +
              '<div class="card-badges">' +
                '<span class="type-badge type-' + escapeHtml(c.t) + '">' + escapeHtml(c.t) + '</span>' +
                '<span class="pref-badge">' + escapeHtml(c.p) + '</span>' +
                distHtml +
              '</div>' +
              '<div class="card-univ">' + escapeHtml(c.u) + '</div>' +
              '<div class="card-campus">' + escapeHtml(c.c) + '</div>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:4px;">' +
              '<span class="hensachi-pill">' + formatHensachiRange(item.matchMinH, item.matchMaxH) + '</span>' +
              '<button type="button" class="card-save-btn' + (isSaved ? ' is-saved' : '') + '" data-save-id="' + escapeHtml(c.id) + '" aria-label="志望校に保存" title="志望校リストに保存">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="' + (isSaved ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2">' +
                  '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>' +
                '</svg>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="card-access">' +
            '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="flex-shrink:0;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
            '<span>' + escapeHtml(c.access) + '</span>' +
          '</div>' +
          '<div class="card-faculties">' + facHtml + '</div>' +
        '</article>'
      );
    }

    dom.campusList.innerHTML = htmlParts.join('');

    const remaining = items.length - slice.length;
    if (remaining > 0) {
      dom.loadMoreBtn.hidden = false;
      dom.loadMoreBtn.textContent = '残りの ' + remaining + ' キャンパスを表示';
    } else {
      dom.loadMoreBtn.hidden = true;
    }
  }

  /* ---------- Campus Selection & Detail Drawer ---------- */
  function selectCampus(id, opts) {
    const options = opts || {};
    let item = state.filtered.find(function (x) { return x.campus.id === id; });
    if (!item) {
      const c = CAMPUS_BY_ID.get(id);
      if (!c) return;
      item = {
        campus: c,
        matchedFaculties: c.f,
        matchMinH: c.minH,
        matchMaxH: c.maxH,
        distKm: state.userPos ? haversineKm(state.userPos.lat, state.userPos.lng, c.lat, c.lng) : null,
        isFacultyFiltered: false
      };
    }

    const prevId = state.selectedId;
    state.selectedId = id;

    // Update marker icons
    if (prevId && markersById.has(prevId)) {
      const prevItem = state.filtered.find(function (x) { return x.campus.id === prevId; });
      if (prevItem) {
        markersById.get(prevId).setIcon(createCampusIcon(prevItem.campus, prevItem.matchMaxH, false));
        markersById.get(prevId).setZIndexOffset(0);
      }
    }
    if (markersById.has(id)) {
      markersById.get(id).setIcon(createCampusIcon(item.campus, item.matchMaxH, true));
      markersById.get(id).setZIndexOffset(800);
    }

    // Update card highlight
    document.querySelectorAll('.campus-card.is-selected').forEach(function (el) {
      el.classList.remove('is-selected');
    });
    const activeCard = dom.campusList.querySelector('.campus-card[data-id="' + CSS.escape(id) + '"]');
    if (activeCard) {
      activeCard.classList.add('is-selected');
      if (options.source === 'map') {
        activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    // Switch to map view on mobile when clicked from list
    if (options.source === 'list' && window.innerWidth <= 820) {
      setMobileView('map');
    }

    renderDetailDrawer(item);
    dom.detailDrawer.classList.add('is-open');
    dom.detailDrawer.setAttribute('aria-hidden', 'false');
    const mapStageOpen = dom.detailDrawer.parentElement;
    if (mapStageOpen) mapStageOpen.classList.add('has-drawer');

    if (options.pan !== false) {
      const targetZoom = Math.max(map.getZoom(), 14);
      map.flyTo([item.campus.lat, item.campus.lng], targetZoom, { duration: 0.65 });
    }
    syncUrlParams();
  }

  function closeDetailDrawer() {
    const prevId = state.selectedId;
    state.selectedId = null;
    dom.detailDrawer.classList.remove('is-open');
    dom.detailDrawer.setAttribute('aria-hidden', 'true');
    const mapStageClose = dom.detailDrawer.parentElement;
    if (mapStageClose) mapStageClose.classList.remove('has-drawer');

    if (prevId && markersById.has(prevId)) {
      const prevItem = state.filtered.find(function (x) { return x.campus.id === prevId; });
      if (prevItem) {
        markersById.get(prevId).setIcon(createCampusIcon(prevItem.campus, prevItem.matchMaxH, false));
        markersById.get(prevId).setZIndexOffset(0);
      }
    }
    document.querySelectorAll('.campus-card.is-selected').forEach(function (el) {
      el.classList.remove('is-selected');
    });
    syncUrlParams();
  }

  function renderDetailDrawer(item) {
    const c = item.campus;
    const isSaved = state.savedIds.has(c.id);
    const matchedSet = new Set(item.matchedFaculties);

    dom.detailBadges.innerHTML =
      '<span class="type-badge type-' + escapeHtml(c.t) + '">' + escapeHtml(c.t) + '</span>' +
      '<span class="pref-badge">' + escapeHtml(c.p) + '</span>' +
      '<span class="pref-badge">' + escapeHtml(c.r) + '</span>' +
      '<span class="hensachi-pill">偏差値 ' + formatHensachiRange(c.minH, c.maxH) + '</span>';

    dom.detailUniv.textContent = c.u;
    dom.detailCampus.textContent = c.c;

    dom.detailSaveBtn.classList.toggle('is-active', isSaved);
    dom.detailSaveBtn.setAttribute('aria-pressed', isSaved ? 'true' : 'false');
    dom.detailSaveLabel.textContent = isSaved ? '保存済み' : '保存';

    dom.detailMeta.innerHTML =
      '<div class="detail-meta-item">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
        '<span>' + escapeHtml(c.addr) + '</span>' +
      '</div>' +
      '<div class="detail-meta-item">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16M12 3v8M8 19l-2 3M16 19l2 3"/></svg>' +
        '<span>' + escapeHtml(c.access) + '</span>' +
      '</div>' +
      '<div class="detail-meta-item">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' +
        '<span style="font-family:var(--font-mono);font-size:11.5px;">' + c.lat.toFixed(4) + ', ' + c.lng.toFixed(4) + '</span>' +
      '</div>';

    const gmapQuery = encodeURIComponent(c.u + ' ' + c.c);
    dom.detailGmapLink.href = 'https://www.google.com/maps/search/?api=1&query=' + gmapQuery + '&center=' + c.lat + ',' + c.lng;
    dom.detailOfficialLink.href = c.url;

    // Sort faculties: matched first, then highest Hensachi
    const sortedFacs = c.f.slice().sort(function (a, b) {
      const am = item.isFacultyFiltered && matchedSet.has(a) ? 1 : 0;
      const bm = item.isFacultyFiltered && matchedSet.has(b) ? 1 : 0;
      if (bm !== am) return bm - am;
      return b.max - a.max;
    });

    dom.detailFaculties.innerHTML = sortedFacs.map(function (f) {
      const isMatched = item.isFacultyFiltered && matchedSet.has(f);
      const pct = Math.max(8, Math.min(100, ((f.max - MIN_HENSACHI) / (MAX_HENSACHI - MIN_HENSACHI)) * 100));
      const shortSearch = f.n.replace(/（.*）/, '');
      return (
        '<div class="faculty-row' + (isMatched ? ' is-matched' : '') + '">' +
          '<div class="faculty-row-top">' +
            '<button type="button" class="faculty-name-btn" data-search-faculty="' + escapeHtml(shortSearch) + '" title="この学部がある全国キャンパスを検索">' +
              escapeHtml(f.n) +
            '</button>' +
            '<span class="faculty-score">' + formatHensachiRange(f.min, f.max) + '</span>' +
          '</div>' +
          '<div class="faculty-row-sub">' +
            '<span>' + escapeHtml(CATEGORY_LABELS[f.cat] || '') + (f.note ? ' · ' + escapeHtml(f.note) : '') + '</span>' +
            (isMatched ? '<span style="color:var(--accent);font-weight:700;">条件一致</span>' : '') +
          '</div>' +
          '<div class="faculty-bar-track"><div class="faculty-bar-fill" style="width:' + pct.toFixed(1) + '%;"></div></div>' +
        '</div>'
      );
    }).join('');

    // Sibling campuses of the same university
    const siblings = (CAMPUSES_BY_UNIV.get(c.u) || []).filter(function (s) { return s.id !== c.id; });
    if (siblings.length > 0) {
      dom.detailSiblingsSection.hidden = false;
      dom.detailSiblings.innerHTML = siblings.map(function (s) {
        return '<button type="button" class="sibling-chip" data-sibling-id="' + escapeHtml(s.id) + '">' +
          escapeHtml(s.c) + '（' + escapeHtml(s.p) + '）</button>';
      }).join('');
    } else {
      dom.detailSiblingsSection.hidden = true;
      dom.detailSiblings.innerHTML = '';
    }
  }

  /* ---------- Hensachi Dual-Slider Control ---------- */
  function updateHensachiUI() {
    const min = state.minHensachi;
    const max = state.maxHensachi;
    dom.hensachiMin.value = String(min);
    dom.hensachiMax.value = String(max);

    const span = MAX_HENSACHI - MIN_HENSACHI;
    const leftPct = ((min - MIN_HENSACHI) / span) * 100;
    const rightPct = ((max - MIN_HENSACHI) / span) * 100;
    dom.hensachiFill.style.left = leftPct + '%';
    dom.hensachiFill.style.width = Math.max(0, rightPct - leftPct) + '%';

    const isAll = min <= MIN_HENSACHI && max >= MAX_HENSACHI;
    dom.hensachiReadout.textContent = isAll
      ? formatHensachi(min) + ' 〜 ' + formatHensachi(max) + '（すべて）'
      : '偏差値 ' + formatHensachi(min) + ' 〜 ' + formatHensachi(max);

    dom.hensachiPresets.querySelectorAll('.chip').forEach(function (btn) {
      const pMin = parseFloat(btn.dataset.min);
      const pMax = parseFloat(btn.dataset.max);
      btn.classList.toggle('is-active', pMin === min && pMax === max);
    });
  }

  /* ---------- Faculty Autocomplete Suggestions ---------- */
  function renderFacultySuggestions() {
    const q = normalizeText(state.facultyQuery);
    const matches = [];

    if (!q) {
      POPULAR_FACULTIES.forEach(function (label) {
        const count = CAMPUSES.filter(function (c) {
          return c.f.some(function (f) { return facultyMatchesQuery(f, normalizeText(label)); });
        }).length;
        if (count > 0) matches.push({ label: label, count: count });
      });
    } else {
      const seen = new Set();
      POPULAR_FACULTIES.forEach(function (label) {
        if (normalizeText(label).indexOf(q) !== -1) {
          const count = CAMPUSES.filter(function (c) {
            return c.f.some(function (f) { return facultyMatchesQuery(f, normalizeText(label)); });
          }).length;
          if (count > 0) {
            seen.add(label);
            matches.push({ label: label, count: count });
          }
        }
      });

      const exactFacMap = new Map();
      CAMPUSES.forEach(function (c) {
        c.f.forEach(function (f) {
          const clean = f.n.replace(/（.*）/, '');
          if (facultyMatchesQuery(f, q) && !seen.has(clean)) {
            exactFacMap.set(clean, (exactFacMap.get(clean) || 0) + 1);
          }
        });
      });

      Array.from(exactFacMap.entries())
        .sort(function (a, b) { return b[1] - a[1]; })
        .slice(0, 12)
        .forEach(function (pair) {
          matches.push({ label: pair[0], count: pair[1] });
        });
    }

    if (matches.length === 0) {
      dom.facultySuggestions.hidden = true;
      return;
    }

    dom.facultySuggestions.innerHTML = matches.slice(0, 12).map(function (m) {
      return (
        '<button type="button" class="suggestion-item" role="option" data-suggest="' + escapeHtml(m.label) + '">' +
          '<span>' + escapeHtml(m.label) + '</span>' +
          '<span class="suggestion-count">' + m.count + 'キャンパス</span>' +
        '</button>'
      );
    }).join('');
    dom.facultySuggestions.hidden = false;
  }

  /* ---------- Map Navigation Helpers ---------- */
  function fitMapToFiltered() {
    if (!map || state.filtered.length === 0) return;
    if (state.filtered.length === 1) {
      const c = state.filtered[0].campus;
      map.flyTo([c.lat, c.lng], 14, { duration: 0.6 });
      return;
    }
    const bounds = L.latLngBounds(
      state.filtered.map(function (item) { return [item.campus.lat, item.campus.lng]; })
    );
    map.fitBounds(bounds, { padding: [46, 46], maxZoom: 14 });
  }

  function resetMapView() {
    map.flyTo(JAPAN_CENTER, JAPAN_ZOOM, { duration: 0.65 });
  }

  function locateUser() {
    if (!navigator.geolocation) {
      showToast('このブラウザでは現在地取得に対応していません');
      return;
    }
    showToast('現在地を取得中...');
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        state.userPos = { lat: lat, lng: lng };
        state.sort = 'distance';
        dom.sortSelect.value = 'distance';

        if (userPosMarker) map.removeLayer(userPosMarker);
        userPosMarker = L.circleMarker([lat, lng], {
          radius: 8,
          color: '#ffffff',
          weight: 2.5,
          fillColor: '#2563eb',
          fillOpacity: 1
        }).addTo(map).bindTooltip('現在地', { direction: 'top' });

        map.flyTo([lat, lng], 11, { duration: 0.7 });
        runFilter();
        showToast('現在地から近い順に並び替えました');
      },
      function () {
        showToast('現在地の取得が許可されませんでした');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  }

  /* ---------- Reset & URL Query Sync ---------- */
  function resetAllFilters() {
    state.facultyQuery = '';
    state.facultyCat = 'all';
    state.minHensachi = MIN_HENSACHI;
    state.maxHensachi = MAX_HENSACHI;
    state.keyword = '';
    state.type = 'all';
    state.pref = 'all';
    state.sort = 'hensachi-desc';
    state.savedOnly = false;

    dom.facultyInput.value = '';
    dom.keywordInput.value = '';
    dom.prefSelect.value = 'all';
    dom.sortSelect.value = 'hensachi-desc';
    dom.savedFilterBtn.classList.remove('is-active');
    dom.savedFilterBtn.setAttribute('aria-pressed', 'false');

    dom.facultyCatChips.querySelectorAll('.chip').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.cat === 'all');
    });
    dom.typeChips.querySelectorAll('.chip').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.type === 'all');
    });

    updateHensachiUI();
    runFilter();
    resetMapView();
    showToast('絞り込み条件をリセットしました');
  }

  function syncUrlParams() {
    if (!window.history || !window.history.replaceState) return;
    const params = new URLSearchParams();
    if (state.facultyQuery) params.set('faculty', state.facultyQuery);
    if (state.facultyCat !== 'all') params.set('cat', state.facultyCat);
    if (state.minHensachi > MIN_HENSACHI) params.set('min', String(state.minHensachi));
    if (state.maxHensachi < MAX_HENSACHI) params.set('max', String(state.maxHensachi));
    if (state.keyword) params.set('q', state.keyword);
    if (state.type !== 'all') params.set('type', state.type);
    if (state.pref !== 'all') params.set('pref', state.pref);
    if (state.selectedId) params.set('campus', state.selectedId);

    const qs = params.toString();
    const newUrl = window.location.pathname + (qs ? '?' + qs : '');
    window.history.replaceState(null, '', newUrl);
  }

  function hydrateFromUrlParams() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('faculty')) {
      state.facultyQuery = params.get('faculty') || '';
      dom.facultyInput.value = state.facultyQuery;
    }
    if (params.has('cat') && CATEGORY_LABELS[params.get('cat')]) {
      state.facultyCat = params.get('cat');
      dom.facultyCatChips.querySelectorAll('.chip').forEach(function (b) {
        b.classList.toggle('is-active', b.dataset.cat === state.facultyCat);
      });
    }
    if (params.has('min')) {
      const v = parseFloat(params.get('min'));
      if (!isNaN(v) && v >= MIN_HENSACHI && v <= MAX_HENSACHI) state.minHensachi = v;
    }
    if (params.has('max')) {
      const v = parseFloat(params.get('max'));
      if (!isNaN(v) && v >= MIN_HENSACHI && v <= MAX_HENSACHI) state.maxHensachi = v;
    }
    if (state.minHensachi > state.maxHensachi) state.minHensachi = state.maxHensachi;

    if (params.has('q')) {
      state.keyword = params.get('q') || '';
      dom.keywordInput.value = state.keyword;
    }
    if (params.has('type') && ['国立', '公立', '私立'].indexOf(params.get('type')) !== -1) {
      state.type = params.get('type');
      dom.typeChips.querySelectorAll('.chip').forEach(function (b) {
        b.classList.toggle('is-active', b.dataset.type === state.type);
      });
    }
    if (params.has('pref')) {
      const p = params.get('pref');
      if (dom.prefSelect.querySelector('option[value="' + CSS.escape(p) + '"]')) {
        state.pref = p;
        dom.prefSelect.value = p;
      }
    }
    updateHensachiUI();
    return params.get('campus') || null;
  }

  function setMobileView(view) {
    dom.workspace.setAttribute('data-mobile-view', view);
    dom.mobileTabMap.classList.toggle('is-active', view === 'map');
    dom.mobileTabMap.setAttribute('aria-selected', view === 'map' ? 'true' : 'false');
    dom.mobileTabList.classList.toggle('is-active', view === 'list');
    dom.mobileTabList.setAttribute('aria-selected', view === 'list' ? 'true' : 'false');
    if (view === 'map' && map) {
      setTimeout(function () { map.invalidateSize(); }, 80);
    }
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    // Faculty text input & autocomplete
    let facDebounce = null;
    dom.facultyInput.addEventListener('input', function () {
      state.facultyQuery = dom.facultyInput.value;
      renderFacultySuggestions();
      clearTimeout(facDebounce);
      facDebounce = setTimeout(function () { runFilter(); }, 100);
    });

    dom.facultyInput.addEventListener('focus', function () {
      renderFacultySuggestions();
    });

    dom.facultyClearBtn.addEventListener('click', function () {
      state.facultyQuery = '';
      dom.facultyInput.value = '';
      dom.facultySuggestions.hidden = true;
      runFilter();
    });

    dom.facultySuggestions.addEventListener('mousedown', function (ev) {
      const btn = ev.target.closest('[data-suggest]');
      if (!btn) return;
      ev.preventDefault();
      state.facultyQuery = btn.dataset.suggest;
      dom.facultyInput.value = state.facultyQuery;
      dom.facultySuggestions.hidden = true;
      runFilter({ autoFit: true });
    });

    document.addEventListener('click', function (ev) {
      if (!ev.target.closest('#faculty-input') && !ev.target.closest('#faculty-suggestions')) {
        dom.facultySuggestions.hidden = true;
      }
    });

    // Faculty category chips
    dom.facultyCatChips.addEventListener('click', function (ev) {
      const btn = ev.target.closest('[data-cat]');
      if (!btn) return;
      state.facultyCat = btn.dataset.cat;
      dom.facultyCatChips.querySelectorAll('.chip').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      runFilter({ autoFit: state.facultyCat !== 'all' });
    });

    // Hensachi dual slider
    dom.hensachiMin.addEventListener('input', function () {
      let val = parseFloat(dom.hensachiMin.value);
      if (val > state.maxHensachi) val = state.maxHensachi;
      state.minHensachi = val;
      updateHensachiUI();
      runFilter();
    });

    dom.hensachiMax.addEventListener('input', function () {
      let val = parseFloat(dom.hensachiMax.value);
      if (val < state.minHensachi) val = state.minHensachi;
      state.maxHensachi = val;
      updateHensachiUI();
      runFilter();
    });

    dom.hensachiPresets.addEventListener('click', function (ev) {
      const btn = ev.target.closest('.chip');
      if (!btn) return;
      state.minHensachi = parseFloat(btn.dataset.min);
      state.maxHensachi = parseFloat(btn.dataset.max);
      updateHensachiUI();
      runFilter();
    });

    // Keyword search
    let keyDebounce = null;
    dom.keywordInput.addEventListener('input', function () {
      state.keyword = dom.keywordInput.value;
      clearTimeout(keyDebounce);
      keyDebounce = setTimeout(function () { runFilter(); }, 100);
    });

    dom.keywordClearBtn.addEventListener('click', function () {
      state.keyword = '';
      dom.keywordInput.value = '';
      runFilter();
    });

    // Establishment type chips
    dom.typeChips.addEventListener('click', function (ev) {
      const btn = ev.target.closest('[data-type]');
      if (!btn) return;
      state.type = btn.dataset.type;
      dom.typeChips.querySelectorAll('.chip').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      runFilter();
    });

    // Prefecture & sort selects
    dom.prefSelect.addEventListener('change', function () {
      state.pref = dom.prefSelect.value;
      runFilter({ autoFit: state.pref !== 'all' });
    });

    dom.sortSelect.addEventListener('change', function () {
      if (dom.sortSelect.value === 'distance' && !state.userPos) {
        locateUser();
        return;
      }
      state.sort = dom.sortSelect.value;
      runFilter();
    });

    // Reset & Share
    dom.resetFiltersBtn.addEventListener('click', resetAllFilters);
    dom.shareUrlBtn.addEventListener('click', function () {
      const url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          showToast('現在の検索条件URLをコピーしました');
        }).catch(function () {
          showToast('URL: ' + url);
        });
      } else {
        showToast('アドレスバーのURLをコピーして共有できます');
      }
    });

    // Saved filter toggle
    dom.savedFilterBtn.addEventListener('click', function () {
      state.savedOnly = !state.savedOnly;
      dom.savedFilterBtn.classList.toggle('is-active', state.savedOnly);
      dom.savedFilterBtn.setAttribute('aria-pressed', state.savedOnly ? 'true' : 'false');
      runFilter({ autoFit: state.savedOnly && state.savedIds.size > 0 });
    });

    // Theme toggle
    dom.themeToggleBtn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    // Campus list click & save button
    dom.campusList.addEventListener('click', function (ev) {
      const saveBtn = ev.target.closest('[data-save-id]');
      if (saveBtn) {
        ev.stopPropagation();
        toggleSaveCampus(saveBtn.dataset.saveId);
        return;
      }
      const card = ev.target.closest('.campus-card');
      if (!card) return;
      selectCampus(card.dataset.id, { pan: true, source: 'list' });
    });

    dom.campusList.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') {
        const card = ev.target.closest('.campus-card');
        if (card && !ev.target.closest('button')) {
          ev.preventDefault();
          selectCampus(card.dataset.id, { pan: true, source: 'list' });
        }
      }
    });

    dom.loadMoreBtn.addEventListener('click', function () {
      state.listLimit = state.filtered.length;
      renderCampusList();
    });

    // Map layer & action buttons
    document.querySelectorAll('.map-layer-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchMapLayer(btn.dataset.layer);
      });
    });

    dom.sidebarFitBtn.addEventListener('click', function () {
      if (window.innerWidth <= 820) setMobileView('map');
      fitMapToFiltered();
    });
    dom.mapFitBtn.addEventListener('click', fitMapToFiltered);
    dom.mapResetBtn.addEventListener('click', resetMapView);
    dom.mapLocateBtn.addEventListener('click', locateUser);

    // Detail drawer actions
    dom.detailCloseBtn.addEventListener('click', closeDetailDrawer);
    dom.detailSaveBtn.addEventListener('click', function () {
      if (state.selectedId) toggleSaveCampus(state.selectedId);
    });

    dom.detailFaculties.addEventListener('click', function (ev) {
      const btn = ev.target.closest('[data-search-faculty]');
      if (!btn) return;
      const facName = btn.dataset.searchFaculty;
      state.facultyQuery = facName;
      state.facultyCat = 'all';
      dom.facultyInput.value = facName;
      dom.facultyCatChips.querySelectorAll('.chip').forEach(function (b) {
        b.classList.toggle('is-active', b.dataset.cat === 'all');
      });
      closeDetailDrawer();
      runFilter({ autoFit: true });
      showToast('「' + facName + '」がある全国キャンパスを表示中');
    });

    dom.detailSiblings.addEventListener('click', function (ev) {
      const btn = ev.target.closest('[data-sibling-id]');
      if (!btn) return;
      selectCampus(btn.dataset.siblingId, { pan: true, source: 'sibling' });
    });

    // Mobile view switch
    dom.mobileTabMap.addEventListener('click', function () { setMobileView('map'); });
    dom.mobileTabList.addEventListener('click', function () { setMobileView('list'); });

    // Keyboard shortcuts
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && state.selectedId) {
        closeDetailDrawer();
      } else if (ev.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') {
        ev.preventDefault();
        dom.facultyInput.focus();
      }
    });
  }

  function toggleSaveCampus(id) {
    if (state.savedIds.has(id)) {
      state.savedIds.delete(id);
      showToast('志望校リストから削除しました');
    } else {
      state.savedIds.add(id);
      showToast('志望校リストに保存しました');
    }
    persistSavedIds();

    if (state.savedOnly) {
      runFilter({ keepLimit: true });
    } else {
      renderCampusList();
      if (state.selectedId === id) {
        const item = state.filtered.find(function (x) { return x.campus.id === id; });
        if (item) renderDetailDrawer(item);
      }
    }
  }

  /* ---------- Bootstrap ---------- */
  function init() {
    initTheme();
    populatePrefSelect();
    updateSavedBadge();
    initMap();
    bindEvents();

    const initialCampusId = hydrateFromUrlParams();
    const hasInitialFilters =
      state.facultyQuery || state.facultyCat !== 'all' || state.keyword ||
      state.type !== 'all' || state.pref !== 'all' ||
      state.minHensachi > MIN_HENSACHI || state.maxHensachi < MAX_HENSACHI;

    runFilter({ autoFit: hasInitialFilters && !initialCampusId });

    if (initialCampusId && CAMPUS_BY_ID.has(initialCampusId)) {
      selectCampus(initialCampusId, { pan: true, source: 'url' });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
