# Sam Chen 的影像光學世界（ChromaOptics）

結合 **「相機光學與 IQ 影像原理」**、**「各家 SoC ISP 影像調校流程」**、**「互動式色彩與光學實驗室」** 與 **「AI 互動學習紀錄」** 的原生靜態網站平台。

全站採用 **暗房與數位調光台（Darkroom & Digital Grading Suite）** 視覺設計系統，以 `18%` 中性深灰（`#121212`）無彩色介面消除環境色對人眼判斷影像與色彩的干擾，將視覺焦點完整保留給光學圖表、實拍影像與互動模擬器。

---

## 1. 專案特色與技術架構

* **純原生零依賴（Zero-Dependency）**：使用原生 **Semantic HTML5 + Modern CSS3 + Vanilla JavaScript (ES6+)** 開發，不依賴 React、Vue、Tailwind、Bootstrap 或任何打包工具，直接以瀏覽器開啟即可運行。
* **暗房無彩色介面（Achromatic UI）**：所有導覽、卡片、邊框與按鈕皆引用 `css/variables.css` 中性灰階變數，僅在影像內容、光譜軌道與 RGB/狀態指示燈呈現飽和色彩。
* **響應式設計（RWD）**：桌機版採用頂部黏性導覽列（Sticky Header）與四欄式卡片網格；平板（`≤ 1080px`）自動調整為雙欄；手機版（`≤ 768px`）切換為靜態垂直導覽與單欄堆疊。
* **核心規範文件**：
  * `PRD.md`：產品需求、頁面區塊文案與網站導覽規劃。
  * `DESIGN.md`：暗房與數位調光台視覺規範、色彩變數、字體與微互動標準。
  * `AGENTS.md`：AI 協作開發規範、目錄對應規則與驗收清單。

---

## 2. 網站架構圖

```mermaid
flowchart TD
    Home["index.html<br/>Sam Chen 的影像光學世界"] --> About["#about<br/>關於我"]
    Home --> Video["#latest-video<br/>最新影像 Latest Story"]
    Home --> Notes["#featured-notes<br/>精選圖文筆記"]
    Home --> Pillars["#pillars<br/>四大主題分類"]
    Home --> Contact["contact.html<br/>聯絡我 (Google Sheets 同步)"]

    Pillars --> P1["study_notes.html<br/>影像光學說明 (IQ 影像教學)"]
    Pillars --> P2["isp_tuning.html<br/>影像調整 (ISP 影像調整)"]
    Pillars --> P3["image_lab.html<br/>色彩理論實驗室 (互動演示)"]
    Pillars --> P4["ai_interactive.html<br/>AI 學習 (AI 互動學習)"]

    P1 --> D1["study_notes/ (25 篇)"]
    P2 --> D2["isp_tuning/ (11 篇 + qualcomm 114 篇)"]
    P3 --> D3["image_lab/ (15 支互動頁)"]
    P4 --> D4["ai_interactive/ + Coming_soon.html"]
```

---

## 3. 專案目錄結構

```text
sam-study-web/
├── index.html                  # 網站首頁（7 大區塊：Header、Hero、最新影片、主題分類、精選筆記、關於我、Footer）
├── study_notes.html            # 分類頁：IQ 影像教學（四欄卡片，對應 study_notes/）
├── isp_tuning.html            # 分類頁：ISP 影像調整（四欄卡片，對應 isp_tuning/）
├── image_lab.html              # 分類頁：色彩理論實驗室（四欄卡片，對應 image_lab/）
├── ai_interactive.html         # 分類頁：AI 互動學習（四欄卡片，對應 ai_interactive/）
├── contact.html                # 聯絡我（支援 Google 試算表同步、localStorage 本機備份與 CSV 匯出）
├── Coming_soon.html            # 建置中提示頁（使用 image/index_image/coming_soon.png）
│
├── css/
│   ├── variables.css           # 全站設計系統 CSS Custom Properties（色彩、字體、圓角、遮罩）
│   ├── site.css                # 全站共用暗房風格與響應式佈局樣式表
│   └── article.css             # 教學文章內頁共用排版、表格與圖文樣式表
│
├── js/
│   ├── main.js                 # 首頁邏輯（YouTube oEmbed 自動抓取最新影片標題）
│   ├── article.js              # 文章內頁共用互動腳本（返回頂部等）
│   └── contact.js              # 聯絡表單 Google 試算表同步、本機備份與 CSV 下載邏輯
│
├── study_notes/                # IQ 影像教學文章頁面（25 篇編號 HTML：01 ~ 25）
├── isp_tuning/                 # 各平台 ISP IQ Tuning 教學與參數說明（11 篇主頁 + qualcomm/ 114 篇子頁）
├── image_lab/                  # 光學與色彩互動模擬器（15 支編號 HTML：01 ~ 15）
├── ai_interactive/             # AI 互動學習課程與實作資料夾（study_class/）
│
├── image/
│   ├── my_logo.jpg             # 網站品牌 Logo
│   ├── index_image/            # 首頁背景、四大主題封面、個人頭像與 coming_soon.png 預設圖
│   ├── Study_note_image/       # IQ 影像教學文章與測試圖表素材
│   ├── isp_tuning_image/       # 各 SoC（ESP32-P4、RockChip、SigmaStar、STM32）調校截圖
│   ├── image_lab_image/        # 互動實驗室專用素材
│   └── ai_interactive_image/   # AI 短劇製作與學習成果素材
│
├── 學習資料/                    # 原始 Markdown 筆記、Python 測試腳本與參考資料（非公開展示頁）
├── PRD.md                      # 產品需求與文案規格書
├── DESIGN.md                   # 暗房與數位調光台設計系統規範
├── AGENTS.md                   # AI 開發協作與程式碼規範
└── README.md                   # 本專案說明文件與版本紀錄
```

---

## 4. 四大主題內容總覽

### 模組 01｜影像光學說明 (`study_notes/` · 共 25 篇)
涵蓋影像感測與光學基礎理論、ISP 管線原理、測試標準與圖表應用：
* **ISP 概論與測試環境（01–05）**：`01-isp_tuneing_and_image_process_1.html`、`02-isp_tuneing_and_image_process_2.html`、`03-test_chart_introduction.html`、`04-light_box_study.html`、`05-image_flow.html`
* **曝光、白平衡與 RAW 前處理（06–11）**：`06-Auto_Exposure.html`、`07_AWB_計算與說明.html`、`08-blc_study.html`、`09-Demosaic_study.html`、`10-ISP_DPC.html`、`11-LSC成因與說明.html`
* **色彩、降噪、幾何與動態範圍（12–19）**：`12-ccm_study.html`、`13-3D_2D_NR.html`、`14-MTF與SFR的差異與說明.html`、`15-WDR與HDR差異與說明.html`、`16-LDC計算與說明.html`、`17-CPROC影像處理與說明.html`、`18-gamma_explanation.html`、`19-gamma_study_page.html`
* **測試標準與專題應用（20–25）**：`20-gary_step_chart_study.html`、`21-imatest_introduction.html`、`22-Teams_IQ_test_flow.html`、`23-Focus_distance_explanation.html`、`24-Digital_Intraoral_Camera_IQ_test_flow.html`、`25-SNR參數原理.html`

### 模組 02｜影像調整 (`isp_tuning/` · 共 11 篇主頁 + `qualcomm/` 114 篇子頁)
整理各主流嵌入式 SoC 平台的 IQ Tuning Tool 操作流程與參數定義：
* **ESP32-P4（01–03）**：`01-esp_32_p4_IQ_tune_flow.html`、`02-esp_IQ_param_instructions.html`、`03-esp_isp_tuning_tool_flow.html`
* **RockChip（04–05）**：`04-Rockchip_IQ_tool_flow.html`、`05-RockChip_IQ_tune_flow.html`
* **SigmaStar（06）**：`06-sigmastar_iq_tune_flow.html`
* **STM32（07–08）**：`07-STM-32_IQ_參數說明.html`、`08-STM-32_IQ_tune_flow.html`
* **Infinite-ISP（09–10）**：`09-infinite_isp_調整工作計畫.html`、`10-infinite_isp_tool.html`
* **Qualcomm Chromatix 7（11）**：`11-qualcomm_IQ_tuning_flow.html`（串連 `qualcomm/ISP_option_flow/`、`qualcomm/3A_adjust_flow/`、`qualcomm/CAFscan_flow/` 共 114 篇含上下篇導覽之繁體中文手冊）

### 模組 03｜色彩理論實驗室 (`image_lab/` · 共 15 支互動工具)
以原生 HTML5 / CSS3 / Canvas 打造的即時光學與色彩模擬演示：
* **曝光、白平衡與 RAW 校正（01–06）**：`01-AE_test.html`、`02-awb_test.html`、`03-Demosaic_test.html`、`04-ISP_DPC_test.html`、`05-lens_shading_test.html`、`06-lens_shading.html`
* **色彩、解析度與階調動態範圍（07–12）**：`07-ccm_test.html`、`08-SFR_MTF_test.html`、`09-Depth_of_field_calculator_test.html`、`10-gamma_test.html`、`11-HUV_test.html`、`12-WDR_HDR_test_1.html`
* **對焦、畸變與鏡頭幾何（13–15）**：`13-focus_Zoom_test.html`、`14-LDC_test.html`、`15-lens_2d_dimensions.html`

### 模組 04｜AI 互動學習 (`ai_interactive/`)
記錄 AI 輔助網站實作、Python 網路爬蟲資料處理與 AI 短劇影音生成實驗，待整理完成後陸續上線（目前透過 `ai_interactive.html` 與 `Coming_soon.html` 展示進度）。

---

## 5. 聯絡表單串接 Google 試算表設定指南 (`contact.html`)

`contact.html` 與 `js/contact.js` 已內建 **Google Apps Script Web App** 串接機制（純前端零依賴，支援 GitHub Pages 靜態託管），並保留 `localStorage` 本機備份與 CSV 匯出功能。

### 啟用步驟（約 3 分鐘完成）

1. **建立 Google 試算表**：
   * 新增一份 Google 試算表，在第 1 列依序填入欄位標題：`存入時間`、`稱呼`、`電子郵件`、`主旨`、`訊息內容`。
2. **建立並部署 Google Apps Script**：
   * 點選試算表上方選單 **「擴充功能」→「Apps Script」**，貼上以下程式碼並儲存：

   ```javascript
   function doPost(e) {
     const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     const data = JSON.parse(e.postData.contents);

     sheet.appendRow([
       data.timestamp || new Date().toLocaleString('zh-TW'),
       data.name || '',
       data.email || '',
       data.subject || '',
       data.message || ''
     ]);

     return ContentService
       .createTextOutput(JSON.stringify({ status: 'ok' }))
       .setMimeType(ContentService.MimeType.JSON);
   }
   ```

   * 點選右上角 **「部署」→「新增部署作業」**，類型選擇 **「網頁應用程式」**：
     * 執行身分：**我**
     * 誰可以存取：**所有人**
   * 完成授權後複製產生的 **網頁應用程式網址**（格式為 `https://script.google.com/macros/s/.../exec`）。
3. **貼上網址至 `js/contact.js`**：
   * 開啟 `js/contact.js`，將網址貼入最上方的 `GOOGLE_SHEETS_WEBAPP_URL` 常數即可生效；頁面右上角狀態徽章會自動切換為綠燈 `SHEETS SYNC`。

---

## 6. 本地預覽與維護指南

1. **直接預覽**：無需安裝套件或執行建置指令，直接以現代瀏覽器開啟 `index.html`（或搭配 VS Code Live Server 開啟以利 YouTube 嵌入與本地 API 測試）。
2. **新增文章或互動頁面**：
   * 將編號 `.html` 檔案放入對應主題資料夾（`study_notes/`、`isp_tuning/`、`image_lab/` 或 `ai_interactive/`）。
   * 圖片請放置於對應的 `image/` 子資料夾；若尚未製作封面圖，卡片縮圖請統一使用 `image/index_image/coming_soon.png`。
   * 在對應的分類入口頁（`study_notes.html`、`isp_tuning.html`、`image_lab.html`、`ai_interactive.html`）新增一張 `.catalog-card` 卡片。
3. **檔案搬移注意事項**：若在資料夾間搬移子頁面，請同步確認頁面內相對路徑（如 `../image/...` 或跨資料夾超連結）與分類入口頁卡片連結是否更新。

---

## 7. 版本更新紀錄 (Changelog)

* **v2.3.0（2026-12-24）**
  * 將 `isp_tunning/` 與 `isp_tunning.html` 全面更正拼字為 `isp_tuning/` 與 `isp_tuning.html`，並同步更新全站所有超連結與規範文件。
  * 新增 Qualcomm Chromatix 7 主頁 `isp_tuning/11-qualcomm_IQ_tuning_flow.html`（`ISP-11`）並轉換 `qualcomm/` 下 114 篇繁體中文 ISP / 3A / CAF Scan 調校子頁（全面內建暗房風格「上一篇 / 下一篇」含摘要導覽按鈕）。
* **v2.2.0（2026-12-21）**
  * 新增暗房風格教學文章 `study_notes/25-SNR參數原理.html`（`IQ-25`），搭配 5 張編號說明圖表（`image/Study_note_image/SNR/01~05`），並同步更新 `study_notes.html` 分類卡片與 `README.md`。
* **v2.1.0（2026-12-18）**
  * 同步 `README.md` 與實際專案目錄架構：更新根目錄名稱（`sam-study-web/`）、新增 `css/article.css` 與 `js/article.js`，並全面校對四大模組實際篇數與編號檔名（`study_notes` 24 篇、`isp_tuning` 10 篇、`image_lab` 15 支）。
  * 升級 `contact.html` 與 `js/contact.js`，支援透過 Google Apps Script Web App 將聯絡表單即時同步寫入 Google 試算表，並動態顯示 `SHEETS SYNC` / `LOCAL LOG` 狀態燈號與保留本機備份／CSV 匯出。
* **v2.0.0（2026-12-16）**
  * 全站全面改版為 **Darkroom & Digital Grading Suite** 暗房無彩色設計系統，抽離共用 `css/variables.css`、`css/site.css` 與 `js/main.js`、`js/contact.js`。
  * 重構網站架構為四大核心模組：`study_notes`（IQ 影像教學）、`isp_tuning`（ISP 影像調整）、`image_lab`（色彩理論實驗室）、`ai_interactive`（AI 互動學習）。
  * 修復所有搬移後的 ISP 圖片路徑（`image/isp_tuning_image/`）與跨資料夾連結，並建立新版 `README.md` 與 `AGENTS.md` 開發規範。
* **v1.0.0（2025）**
  * 網站初版上線，包含個人生活紀錄、旅遊筆記與初期影像光學學習筆記。
