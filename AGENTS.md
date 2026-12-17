# AGENTS.md — AI 開發協作與程式碼規範

本文件定義 AI 程式設計助手（AI Coding Agents）在參與 **Sam Chen 的影像光學世界（ChromaOptics / `IQ_WEB`）** 專案開發、改版與維護時，必須嚴格遵守的架構邊界、設計系統限制、目錄規則與驗收標準。

---

## 1. 專案權威文件 (Source of Truth)

在新增、修改或重構任何檔案前，Agent 必須先參照以下核心文件：
* **`PRD.md`**：頁面區塊結構、文案內容、導覽動線與功能需求的最高準則。
* **`DESIGN.md`**：暗房與數位調光台（Darkroom & Digital Grading Suite）視覺風格、色彩變數、字體排版與微互動的強制規範。
* **`README.md`**：專案實際目錄結構、四大模組清單與版本更新紀錄（Changelog）。
* **`AGENTS.md`**（本文件）：程式碼架構鐵律、目錄對應規則與任務完成檢查清單。

---

## 2. 技術棧與架構鐵律 (Tech Stack & Architecture Rules)

### 2.1 嚴格零依賴原則 (Strict Zero-Dependency)
* **禁止引入前端框架**：嚴禁使用 React、Vue、Svelte、Angular 或 jQuery。
* **禁止引入外部 CSS 框架**：嚴禁使用 Tailwind CSS、Bootstrap 或任何第三方 UI 元件庫。
* **無需打包編譯**：所有程式碼必須能直接在現代瀏覽器中以原生 **HTML5 + CSS3 + Vanilla JavaScript (ES6+)** 運行，不可假設存在 Webpack、Vite 或 Babel 編譯步驟。

### 2.2 檔案職責分離 (Separation of Concerns)
* **HTML (`*.html`)**：
  * 僅負責語意化結構（`<header>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`）與無障礙屬性（ARIA、`alt`）。
  * **嚴禁**寫入行內樣式（Inline `style="..."`）或行內腳本（`onclick="..."`）。
* **CSS (`css/variables.css`, `css/site.css`)**：
  * 所有色彩、字體、圓角與過渡參數必須定義於 `css/variables.css`，並在 `css/site.css` 中透過 `var(--...)` 引用。
  * **嚴禁**在元件樣式中寫死（Hardcode）Hex 色碼。
* **JavaScript (`js/*.js`)**：
  * 頁面互動邏輯統一抽離至 `js/`（如 `js/main.js`、`js/contact.js`）。
  * 未來若擴充光學或色彩演算法模組（如 `optics-engine.js`、`color-engine.js`），演算法純函數（Pure Functions）必須與 DOM 操作分離。

---

## 3. 視覺與互動設計規範 (UI & UX Constraints)

Agent 在實作或修改任何頁面與元件時，必須嚴格遵守 `DESIGN.md`：

1. **無彩色介面強制令（Achromatic UI）**：
   * 導覽列、卡片、按鈕、邊框、表單與控制項**只能使用黑、白與中性灰階變數**（`--bg-*`、`--border-*`、`--text-*`、`--accent-*`）。
   * 只有「影像/封面圖片內容」、「光學模擬畫布」、「色溫/色相光譜軌道」與「RGB/狀態指示燈（`--optical-*`）」允許使用高飽和度色彩。
2. **數值防抖動（Zero Layout Shift）**：
   * 所有編號、光學參數、色碼與會動態變化的數字（如 `f/2.8`、`1/250s`、`5600K`、`MOD 01`、`EV 0.0`），必須套用等寬字體（`font-family: var(--font-mono)`）並設定 `font-variant-numeric: tabular-nums;`。
3. **零延遲物理操作（Zero-Latency Feedback）**：
   * 互動實驗室中綁定於 `<input type="range">` `input` 事件的視覺濾鏡更新（景深模糊、色溫、曝光、Gamma 等），**不可**加上 CSS `transition`，必須確保滑桿拖曳與畫面 1:1 同步。
   * 一般 UI 狀態切換（按鈕懸停、卡片微抬升、側欄收合）統一使用 `var(--transition-ui)`（`all 0.18s cubic-bezier(0.2, 0, 0, 1)`）。
4. **雙擊重設機制（Double-Click Reset）**：
   * 互動實驗室的調光滑桿（`.grading-slider`）與數據讀數框（`.telemetry-badge`），皆須支援 `dblclick` 雙擊重設回預設基準值（如 `5600K`）。
5. **頁首與響應式規則（RWD）**：
   * 頁首（`.site-header`）在桌機版維持頂部黏性固定（`position: sticky; top: 0;`），在手機版（`≤ 768px`）改為靜態垂直排列（`position: static;`）。
   * 桌機寬螢幕（`1440px`）與行動裝置（`≤ 768px`）皆不得出現水平捲軸溢出。

---

## 4. 網站目錄對應與內容維護規則 (Site Structure & Assets)

### 4.1 四大主題資料夾與入口頁對應
新增或調整頁面時，必須嚴格維持以下一對一對應關係：

| 主題模組 | 分類入口頁 | 子頁面資料夾 | 對應圖片素材資料夾 |
| :--- | :--- | :--- | :--- |
| **IQ 影像教學（影像光學說明）** | `study_notes.html` | `study_notes/` | `image/Study_note_image/` |
| **ISP 影像調整（影像調整）** | `isp_tunning.html` | `isp_tunning/` | `image/isp_tuning_image/` |
| **基礎色彩理論實驗室** | `image_lab.html` | `image_lab/` | `image/image_lab_image/`（或共用 `Study_note_image/`） |
| **AI 互動學習（AI 學習）** | `ai_interactive.html` | `ai_interactive/` | `image/ai_interactive_image/` |

### 4.2 分類頁四欄卡片佈局規則
* 所有主題分類入口頁統一使用 `.cards-grid` 與 `.catalog-card` 元件：
  * 桌機版每列橫向排列 **4 張卡片**，超過自動向下換列依序排列。
  * 平板（`≤ 1080px`）自動為 **2 欄**，手機（`≤ 768px`）自動為 **1 欄**。
* 每張卡片必須包含：代表性圖片、模組編號角標（如 `IQ-01`、`ISP-01`、`LAB-01`、`AI-01`）、主題名稱與簡短描述。

### 4.3 圖片嵌入與預設佔位圖規則
* **缺圖強制回退**：若某網頁尚無專屬代表圖片，封面圖**必須**統一指向 `image/index_image/coming_soon.png`，並套用 `.catalog-thumb__img--contain` 避免裁切；禁止留空 `src`、使用外部失效圖床或讓畫面出現破圖。
* **建置中頁面導向**：尚未完成獨立內容頁的卡片，統一導向 `Coming_soon.html`。
* **檔名與路徑衛生**：
  * 新增 `.html` 或圖片檔名時，禁止在副檔名前留有空白字元（例如避免 `name .html`）。
  * 搬移任何子頁面或圖片資料夾後，必須同步更新該頁面內部所有相對路徑（如 `../image/...`）與上層分類頁卡片連結。

---

## 5. 效能、命名與註解標準 (Performance & Code Quality)

* **Canvas 像素操作最佳化**：實作高 ISO 噪點生成、直方圖計算或白平衡吸管取色（`getImageData`）時，必須加上 `{ willReadFrequently: true }`，避免在滑桿拖曳期間重複配置大型陣列物件。
* **命名規範**：
  * CSS 類別採用語意化 BEM 風格（如 `.catalog-card`、`.telemetry-badge__val`、`--optical-green`）。
  * JavaScript 變數與函數使用 `camelCase`，物理與系統常數使用 `UPPER_SNAKE_CASE`（如 `DEFAULT_KELVIN = 5600`）。
* **公式註解**：凡涉及光學公式（EV 計算、景深/超焦距、視角 FOV）或色彩空間轉換（Kelvin 轉 RGB、CCM 矩陣運算）的程式碼，須附上簡潔的繁體中文公式說明註解。

---

## 6. 任務完成與交付檢查清單 (Agent Definition of Done)

每次 Agent 完成功能開發、頁面改版或檔案搬移後，必須執行以下驗證：
1. **連結與圖片零錯誤驗證**：確認所有主頁、分類頁與受影響子頁面的相對連結（`href`）與圖片路徑（`src`）皆存在於磁碟，無任何斷鏈或斷圖。
2. **無報錯與無行內樣式檢查**：確認瀏覽器 Console 無 JS 錯誤或資源載入失敗，且新增/修改的 HTML 無行內 `style="..."` 或 `onclick="..."`。
3. **響應式版面檢查**：確認桌機（`1440px`）與行動裝置（`≤ 768px`）皆正常換行且無水平捲軸溢出。
4. **文件與版本同步**：若本次變更涉及新增頁面、搬移分類或架構調整，必須同步更新對應分類入口頁，並提醒或協助更新 `README.md` 的目錄數量與 `Changelog`。
