/* ==========================================================================
   Sam Chen 的影像光學世界 — 教學文章頁互動邏輯 (js/article.js)
   包含：返回頂部按鈕、影像圖表滑鼠懸停放大預覽與點擊燈箱檢視
   ========================================================================== */
(function () {
  'use strict';

  /* --- 1. 返回頂部按鈕 --- */
  const backBtn = document.getElementById('back-to-top-btn');
  if (backBtn) {
    function toggleVisibility() {
      const scrolled = window.scrollY || document.documentElement.scrollTop || 0;
      backBtn.classList.toggle('is-visible', scrolled > 240);
    }

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    backBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --- 2. 影像圖表種類：滑鼠懸停放大預覽 + 點擊燈箱檢視 --- */
  const chartCatalog = document.querySelector('.chart-catalog');
  if (!chartCatalog) return;

  const zoomImages = chartCatalog.querySelectorAll('table img');
  if (zoomImages.length === 0) return;

  // 建立懸停放大浮窗 (Popover)
  const popover = document.createElement('div');
  popover.className = 'chart-zoom-popover';
  popover.setAttribute('aria-hidden', 'true');
  popover.innerHTML =
    '<div class="chart-zoom-popover__header">' +
      '<span class="chart-zoom-popover__name"></span>' +
      '<span class="chart-zoom-popover__tag">HOVER ZOOM · CLICK FULL</span>' +
    '</div>' +
    '<div class="chart-zoom-popover__stage">' +
      '<img class="chart-zoom-popover__img" alt="">' +
    '</div>';
  document.body.appendChild(popover);

  const popName = popover.querySelector('.chart-zoom-popover__name');
  const popImg = popover.querySelector('.chart-zoom-popover__img');

  // 建立點擊全尺寸燈箱 (Lightbox)
  const lightbox = document.createElement('div');
  lightbox.className = 'chart-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.innerHTML =
    '<div class="chart-lightbox__dialog">' +
      '<div class="chart-lightbox__bar">' +
        '<span class="chart-lightbox__title"></span>' +
        '<button type="button" class="chart-lightbox__close">ESC / 關閉 ✕</button>' +
      '</div>' +
      '<div class="chart-lightbox__stage">' +
        '<img class="chart-lightbox__img" alt="">' +
      '</div>' +
    '</div>';
  document.body.appendChild(lightbox);

  const lbTitle = lightbox.querySelector('.chart-lightbox__title');
  const lbImg = lightbox.querySelector('.chart-lightbox__img');
  const lbClose = lightbox.querySelector('.chart-lightbox__close');

  function getChartLabel(img) {
    const row = img.closest('tr');
    if (row) {
      const firstCell = row.querySelector('td');
      if (firstCell && firstCell.textContent.trim()) {
        return firstCell.textContent.trim();
      }
    }
    return img.alt || 'Test Chart Preview';
  }

  function positionPopover(clientX, clientY) {
    const gap = 20;
    const rect = popover.getBoundingClientRect();
    const popW = rect.width || 440;
    const popH = rect.height || 320;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let left = clientX + gap;
    if (left + popW > vw - 12) {
      left = clientX - popW - gap;
    }
    if (left < 12) left = 12;

    let top = clientY - popH / 2;
    if (top + popH > vh - 12) {
      top = vh - popH - 12;
    }
    if (top < 12) top = 12;

    popover.style.left = Math.round(left) + 'px';
    popover.style.top = Math.round(top) + 'px';
  }

  function hidePopover() {
    popover.classList.remove('is-visible');
  }

  function openLightbox(img) {
    hidePopover();
    const label = getChartLabel(img);
    lbTitle.textContent = label;
    lbImg.src = img.src;
    lbImg.alt = label;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  const isTouchOnly = window.matchMedia('(hover: none)').matches;

  zoomImages.forEach(function (img) {
    img.setAttribute('tabindex', '0');
    img.setAttribute('title', '移入放大預覽，點擊開啟全尺寸檢視');

    if (!isTouchOnly) {
      img.addEventListener('mouseenter', function (e) {
        const label = getChartLabel(img);
        popName.textContent = label;
        popImg.src = img.src;
        popImg.alt = label;
        popover.classList.add('is-visible');
        positionPopover(e.clientX, e.clientY);
      });

      img.addEventListener('mousemove', function (e) {
        if (popover.classList.contains('is-visible')) {
          positionPopover(e.clientX, e.clientY);
        }
      });

      img.addEventListener('mouseleave', hidePopover);
    }

    img.addEventListener('click', function () {
      openLightbox(img);
    });

    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(img);
      }
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
})();
