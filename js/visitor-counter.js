/**
 * 全国大学キャンパスマップ — 来客数カウンター (Visitor Counter)
 *
 * Uses Abacus (https://abacus.jasoncameron.dev) — a free, CORS-enabled, Valkey-backed
 * public hit counter API — to track total and JST-daily visitors across GitHub Pages.
 * - Counts at most once per browser session (sessionStorage) to prevent reload inflation.
 * - Caches the last known count in localStorage and degrades gracefully if offline.
 */
(function () {
  'use strict';

  const NAMESPACE = 'pg-darksan.github.io';
  const TOTAL_KEY = 'japan-campus-map-total';
  const SESSION_FLAG = 'jcm_visit_counted_v1';
  const CACHE_KEY = 'jcm_visit_cache_v1';

  function getJstDateKey() {
    try {
      const now = new Date();
      const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
      const yyyy = jst.getUTCFullYear();
      const mm = String(jst.getUTCMonth() + 1).padStart(2, '0');
      const dd = String(jst.getUTCDate()).padStart(2, '0');
      return 'japan-campus-map-d-' + yyyy + mm + dd;
    } catch (_) {
      return 'japan-campus-map-today';
    }
  }

  function renderCounts(totalVal, todayVal) {
    const totalText = typeof totalVal === 'number' && Number.isFinite(totalVal)
      ? totalVal.toLocaleString('ja-JP')
      : '—';
    const todayText = typeof todayVal === 'number' && Number.isFinite(todayVal)
      ? todayVal.toLocaleString('ja-JP')
      : '—';

    ['visitor-total', 'footer-visitor-total'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.textContent = totalText;
    });
    ['visitor-today', 'footer-visitor-today'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.textContent = todayText;
    });
  }

  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function writeCache(todayKey, total, today) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        todayKey: todayKey,
        total: total,
        today: today,
        updatedAt: Date.now()
      }));
    } catch (_) {}
  }

  async function fetchCounter(action, key) {
    const url = 'https://abacus.jasoncameron.dev/' + action + '/' + encodeURIComponent(NAMESPACE) + '/' + encodeURIComponent(key);
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(function () { controller.abort(); }, 6500) : null;
    try {
      const res = await fetch(url, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (typeof data.value !== 'number') throw new Error('Invalid counter payload');
      return data.value;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function initVisitorCounter() {
    const todayKey = getJstDateKey();
    const cached = readCache();
    if (cached && typeof cached.total === 'number') {
      renderCounts(cached.total, cached.todayKey === todayKey ? cached.today : 1);
    }

    let alreadyCounted = false;
    try {
      alreadyCounted = sessionStorage.getItem(SESSION_FLAG) === todayKey;
    } catch (_) {}

    const action = alreadyCounted ? 'get' : 'hit';

    try {
      const [totalVal, todayVal] = await Promise.all([
        fetchCounter(action, TOTAL_KEY).catch(function () {
          return action === 'get' ? fetchCounter('hit', TOTAL_KEY) : null;
        }),
        fetchCounter(action, todayKey).catch(function () {
          return action === 'get' ? fetchCounter('hit', todayKey) : null;
        })
      ]);

      if (typeof totalVal === 'number') {
        try { sessionStorage.setItem(SESSION_FLAG, todayKey); } catch (_) {}
        const safeToday = typeof todayVal === 'number' ? todayVal : 1;
        renderCounts(totalVal, safeToday);
        writeCache(todayKey, totalVal, safeToday);
        return;
      }
      throw new Error('Counter unavailable');
    } catch (_) {
      // Graceful local fallback when offline or blocked by strict privacy extensions
      const fallbackTotal = (cached && typeof cached.total === 'number')
        ? (alreadyCounted ? cached.total : cached.total + 1)
        : 1;
      const fallbackToday = (cached && cached.todayKey === todayKey && typeof cached.today === 'number')
        ? (alreadyCounted ? cached.today : cached.today + 1)
        : 1;
      try { sessionStorage.setItem(SESSION_FLAG, todayKey); } catch (_) {}
      renderCounts(fallbackTotal, fallbackToday);
      writeCache(todayKey, fallbackTotal, fallbackToday);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVisitorCounter);
  } else {
    initVisitorCounter();
  }
})();
