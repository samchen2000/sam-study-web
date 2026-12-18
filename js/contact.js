/* ==========================================================================
   Sam Chen 的影像光學世界 — 聯絡表單 Google 試算表同步、本機備份與 CSV 匯出
   檔案：js/contact.js
   規範：純原生 Vanilla JS (ES6+)，零外部依賴，純函數與 DOM 操作分離
   ========================================================================== */
(function () {
  'use strict';

  /**
   * 對應 Google 試算表：《Sam_Chen_IQ網站聯絡紀錄表》（分頁：聯絡紀錄）
   * https://docs.google.com/spreadsheets/d/1JEyZVdmNhUTDCRQkonkzolXI2UCAarvUKsQLVLGUYS4/edit
   *
   * 請填入由該試算表「擴充功能 → Apps Script」部署後的「網頁應用程式網址」（Web App URL）。
   * 範例：'https://script.google.com/macros/s/AKfycbxxxxxxxxxxxxxxxx/exec'
   * 留空時表單會自動退回僅使用瀏覽器 localStorage 本機儲存。
   */
  const GOOGLE_SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbzR9OHQCvNgD9GyrzDNhTxyxez8A5VaeWWpxLwXHYQn8ggY0H2zUIbq1hxVe7nj8cR0/exec';

  const STORAGE_KEY = 'contactSubmissions';
  const CSV_FILENAME = 'contact_submissions.csv';
  const CSV_HEADERS = ['編號', '稱呼', '電子郵件', '主旨', '訊息內容', '存入時間'];

  /* ------------------------------------------------------------------------
     純函數區 (Pure Functions — 不接觸 DOM)
     ------------------------------------------------------------------------ */

  function isRemoteSyncEnabled(url) {
    return typeof url === 'string' && /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(url.trim());
  }

  function buildSubmissionRecord(id, fields, timestamp) {
    return {
      id: id,
      name: fields.name,
      email: fields.email,
      subject: fields.subject,
      message: fields.message,
      timestamp: timestamp
    };
  }

  function escapeCsvCell(value) {
    return '"' + String(value).replace(/"/g, '""') + '"';
  }

  function buildCsvContent(submissions) {
    const lines = [CSV_HEADERS.join(',')];
    submissions.forEach(function (sub) {
      lines.push([
        sub.id,
        escapeCsvCell(sub.name),
        escapeCsvCell(sub.email),
        escapeCsvCell(sub.subject),
        escapeCsvCell(sub.message),
        escapeCsvCell(sub.timestamp)
      ].join(','));
    });
    return '\uFEFF' + lines.join('\n') + '\n';
  }

  /* ------------------------------------------------------------------------
     DOM 綁定與事件處理
     ------------------------------------------------------------------------ */

  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const downloadBtn = document.getElementById('downloadBtn');
  const feedbackEl = document.getElementById('formFeedback');
  const syncBadgeDot = document.getElementById('syncBadgeDot');
  const syncBadgeText = document.getElementById('syncBadgeText');

  if (!form || !downloadBtn) return;

  const remoteEnabled = isRemoteSyncEnabled(GOOGLE_SHEETS_WEBAPP_URL);

  function updateSyncBadge(mode) {
    if (!syncBadgeDot || !syncBadgeText) return;
    syncBadgeDot.classList.remove('status-dot--green', 'status-dot--blue', 'status-dot--red');

    if (mode === 'synced') {
      syncBadgeDot.classList.add('status-dot--green');
      syncBadgeText.textContent = 'SHEETS SYNC';
    } else if (mode === 'error') {
      syncBadgeDot.classList.add('status-dot--red');
      syncBadgeText.textContent = 'SYNC RETRY';
    } else {
      syncBadgeDot.classList.add('status-dot--blue');
      syncBadgeText.textContent = 'LOCAL LOG';
    }
  }

  function showFeedback(msg) {
    if (feedbackEl) feedbackEl.textContent = msg;
  }

  function loadSubmissions() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (_err) {
      return [];
    }
  }

  function saveSubmissions(submissions) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
  }

  async function sendToGoogleSheets(record) {
    // 使用 text/plain + no-cors 避開 Google Apps Script 跨網域預檢 (CORS preflight)
    await fetch(GOOGLE_SHEETS_WEBAPP_URL.trim(), {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(record)
    });
  }

  // 初始化狀態指示燈
  updateSyncBadge(remoteEnabled ? 'synced' : 'local');

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const fields = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      subject: document.getElementById('subject').value.trim(),
      message: document.getElementById('message').value.trim()
    };

    const timestamp = new Date().toLocaleString('zh-TW', { hour12: false });
    const submissions = loadSubmissions();
    const record = buildSubmissionRecord(submissions.length + 1, fields, timestamp);

    // 1. 先寫入本機 localStorage 確保資料不遺失
    submissions.push(record);
    saveSubmissions(submissions);

    // 2. 若已設定 Google Apps Script 網址，同步送至 Google 試算表
    if (remoteEnabled) {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '傳送中...';
      }
      showFeedback('STATUS: SENDING — 正在同步訊息至 Google 試算表...');

      try {
        await sendToGoogleSheets(record);
        updateSyncBadge('synced');
        showFeedback('STATUS: SYNCED — 訊息已寫入 Google 試算表並備份於本機（共 ' + submissions.length + ' 筆紀錄）。');
        form.reset();
      } catch (_err) {
        updateSyncBadge('error');
        showFeedback('STATUS: OFFLINE — 雲端同步失敗，訊息已安全備份於本機（共 ' + submissions.length + ' 筆紀錄）。');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = '送出訊息 →';
        }
      }
    } else {
      updateSyncBadge('local');
      showFeedback('STATUS: LOCAL ONLY — 訊息已儲存於本機（請於 js/contact.js 填入 Google 試算表 Web App 網址以啟用雲端同步，目前共 ' + submissions.length + ' 筆紀錄）。');
      form.reset();
    }
  });

  downloadBtn.addEventListener('click', function () {
    const submissions = loadSubmissions();
    if (submissions.length === 0) {
      showFeedback('STATUS: EMPTY — 目前沒有可下載的聯絡資料。');
      return;
    }

    const csvContent = buildCsvContent(submissions);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', CSV_FILENAME);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showFeedback('STATUS: EXPORTED — 已下載 ' + CSV_FILENAME + '（共 ' + submissions.length + ' 筆紀錄）。');
  });
})();
