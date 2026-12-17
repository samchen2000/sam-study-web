/* ==========================================================================
   Sam Chen 的影像光學世界 — 首頁互動邏輯 (js/main.js)
   ========================================================================== */
(function () {
  'use strict';

  const YOUTUBE_URL = 'https://www.youtube.com/watch?v=vLJ7L4p3lg4';
  const titleEl = document.getElementById('yt-video-title');
  const statusEl = document.getElementById('yt-fetch-status');

  if (!titleEl || !statusEl) return;

  fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(YOUTUBE_URL))
    .then((res) => {
      if (!res.ok) throw new Error('oEmbed unavailable');
      return res.json();
    })
    .then((data) => {
      if (data && data.title) {
        titleEl.textContent = data.title;
        statusEl.textContent = 'SYNCED';
      }
    })
    .catch(() => {
      statusEl.textContent = 'FALLBACK';
    });
})();
