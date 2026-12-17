/* ==========================================================================
   Sam Chen 的影像光學世界 — 聯絡表單本地儲存與 CSV 匯出 (js/contact.js)
   ========================================================================== */
(function () {
  'use strict';

  const form = document.getElementById('contactForm');
  const downloadBtn = document.getElementById('downloadBtn');
  const feedbackEl = document.getElementById('formFeedback');

  if (!form || !downloadBtn) return;

  function showFeedback(msg) {
    if (feedbackEl) feedbackEl.textContent = msg;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const timestamp = new Date().toLocaleString('zh-TW');

    const submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
    submissions.push({
      id: submissions.length + 1,
      name: name,
      email: email,
      subject: subject,
      message: message,
      timestamp: timestamp
    });

    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
    showFeedback('STATUS: OK — 訊息已儲存（目前共 ' + submissions.length + ' 筆紀錄）。');
    form.reset();
  });

  downloadBtn.addEventListener('click', function () {
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
    if (submissions.length === 0) {
      showFeedback('STATUS: EMPTY — 目前沒有可下載的聯絡資料。');
      return;
    }

    const headers = ['編號', '稱呼', '電子郵件', '主旨', '訊息內容', '存入時間'];
    let csvContent = headers.join(',') + '\n';
    submissions.forEach(function (sub) {
      const row = [
        sub.id,
        '"' + String(sub.name).replace(/"/g, '""') + '"',
        '"' + String(sub.email).replace(/"/g, '""') + '"',
        '"' + String(sub.subject).replace(/"/g, '""') + '"',
        '"' + String(sub.message).replace(/"/g, '""') + '"',
        '"' + String(sub.timestamp).replace(/"/g, '""') + '"'
      ];
      csvContent += row.join(',') + '\n';
    });

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'contact_submissions.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showFeedback('STATUS: EXPORTED — 已下載 contact_submissions.csv。');
  });
})();
