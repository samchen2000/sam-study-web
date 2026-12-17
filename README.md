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
    Home --> Contact["contact.html<br/>聯絡我"]

    Pillars --> P1["study_notes.html<br/>影像光學說明 (IQ 影像教學)"]
    Pillars --> P2["isp_tunning.html<br/>影像調整 (ISP 影像調整)"]
    Pillars --> P3["image_lab.html<br/>色彩理論實驗室 (互動演示)"]
    Pillars --> P4["ai_interactive.html<br/>AI 學習 (AI 互動學習)"]

    P1 --> D1["study_notes/ (25 篇)"]
    P2 --> D2["isp_tunning/ (10 篇)"]
    P3 --> D3["image_lab/ (16 支互動頁)"]
    P4 --> D4["ai_interactive/ + Coming_soon.html"]
```

---

## 3. 專案目錄結構

```text
IQ_WEB/
├── index.html                  # 網站首頁（7 大區塊：Header、Hero、最新影片、主題分類、精選筆記、關於我、Footer）
├── study_notes.html            # 分類頁：IQ 影像教學（四欄卡片，對應 study_notes/）
├── isp_tunning.html            # 分類頁：ISP 影像調整（四欄卡片，對應 isp_tunning/）
├── image_lab.html              # 分類頁：色彩理論實驗室（四欄卡片，對應 image_lab/）
├── ai_interactive.html         # 分類頁：AI 互動學習（四欄卡片，對應 ai_interactive/）
├── contact.html                # 聯絡我（支援瀏覽器 localStorage 儲存與 CSV 匯出）
├── Coming_soon.html            # 建置中提示頁（使用 image/index_image/coming_soon.png）
│
├── css/
│   ├── variables.css           # 全站設計系統 CSS Custom Properties（色彩、字體、圓角、遮罩）
│   └── site.css                # 全站共用暗房風格與響應式佈局樣式表
│
├── js/
│   ├── main.js                 # 首頁邏輯（YouTube oEmbed 自動抓取最新影片標題）
│   └── contact.js              # 聯絡表單提交、本地紀錄與 CSV 下載邏輯
│
├── study_notes/                # IQ 影像教學文章頁面（25 篇 HTML）
├── isp_tunning/                # 各平台 ISP IQ Tuning 教學與參數說明（10 篇 HTML）
├── image_lab/                  # 光學與色彩互動模擬器（16 支 HTML）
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
* **曝光與動態範圍**：`Auto_Exposure_1.html`、`blc_study.html`、`WDR與HDR差異與說明.html`、`gamma_explanation.html`、`gamma_study_page.html`
* **色彩與白平衡**：`AWB_計算與說明.html`、`ccm_study.html`、`ccm_study_1.html`、`CPROC影像處理與說明.html`、`light_box_study.html`
* **光學與空間校正**：`Demosaic_study.html`、`ISP_DPC.html`、`3D_2D_NR.html`、`LDC計算與說明.html`、`LSC成因與說明.html`、`Focus_distance_explanation.html`
* **ISP 概論與測試標準**：`isp_tuneing_and_image_process_1.html`、`isp_tuneing_and_image_process_2.html`、`image_flow.html`、`MTF與SFR的差異與說明.html`、`gary_step_chart_study.html`、`imatest_introduction.html`、`test_chart_introduction.html`、`Teams_IQ_test_flow.html`、`Digital_Intraoral_Camera_IQ_test_flow.html`

### 模組 02｜影像調整 (`isp_tunning/` · 共 10 篇)
整理各主流嵌入式 SoC 平台的 IQ Tuning Tool 操作流程與參數定義：
* **ESP32-P4 / Infinite-ISP**：`esp_32_p4_IQ_tune_flow.html`、`esp_isp_tuning_tool_flow.html`、`esp_IQ_param_instructions.html`、`infinite_isp_tool.html`、`infinite_isp_調整工作計畫.html`
* **RockChip**：`RockChip_IQ_tune_flow.html`、`Rockchip_IQ_tool_flow.html`
* **SigmaStar**：`sigmastar_iq_tune_flow.html`
* **STM32**：`STM-32_IQ_tune_flow.html`、`STM-32_IQ_參數說明.html`

### 模組 03｜色彩理論實驗室 (`image_lab/` · 共 16 支互動工具)
以原生 HTML5 / CSS3 / Canvas 打造的即時光學與色彩模擬演示：
* **曝光、對焦與鏡頭光學**：`AE_test.html`、`Depth_of_field_calculator_test.html`、`focus_Zoom_test.html`、`lens_2d_dimensions.html`、`LDC_test.html`、`lens_shading.html`、`lens_shading_test.html`、`SFR_MTF_test.html`
* **色彩、灰階與 ISP 演算法**：`awb_test.html`、`ccm_test.html`、`gamma_test.html`、`HUV_test.html`、`Demosaic_test.html`、`ISP_DPC_test.html`、`WDR_HDR_test.html`、`WDR_HDR_test_1.html`

### 模組 04｜AI 互動學習 (`ai_interactive/`)
記錄 AI 輔助網站實作、Python 網路爬蟲資料處理與 AI 短劇影音生成實驗，待整理完成後陸續上線（目前透過 `ai_interactive.html` 與 `Coming_soon.html` 展示進度）。

---

## 5. 本地預覽與維護指南

1. **直接預覽**：無需安裝套件或執行建置指令，直接以現代瀏覽器開啟 `index.html`（或搭配 VS Code Live Server 開啟以利 YouTube 嵌入與本地 API 測試）。
2. **新增文章或互動頁面**：
   * 將 `.html` 檔案放入對應主題資料夾（`study_notes/`、`isp_tunning/`、`image_lab/` 或 `ai_interactive/`）。
   * 圖片請放置於對應的 `image/` 子資料夾；若尚未製作封面圖，卡片縮圖請統一使用 `image/index_image/coming_soon.png`。
   * 在對應的分類入口頁（`study_notes.html`、`isp_tunning.html`、`image_lab.html`、`ai_interactive.html`）新增一張 `.catalog-card` 卡片。
3. **檔案搬移注意事項**：若在資料夾間搬移子頁面，請同步確認頁面內相對路徑（如 `../image/...` 或跨資料夾超連結）與分類入口頁卡片連結是否更新。

---

## 6. 版本更新紀錄 (Changelog)

* **v2.0.0（2026-12-16）**
  * 全站全面改版為 **Darkroom & Digital Grading Suite** 暗房無彩色設計系統，抽離共用 `css/variables.css`、`css/site.css` 與 `js/main.js`、`js/contact.js`。
  * 重構網站架構為四大核心模組：`study_notes`（IQ 影像教學）、`isp_tunning`（ISP 影像調整）、`image_lab`（色彩理論實驗室）、`ai_interactive`（AI 互動學習）。
  * 修復所有搬移後的 ISP 圖片路徑（`image/isp_tuning_image/`）與跨資料夾連結，並建立新版 `README.md` 與 `AGENTS.md` 開發規範。
* **v1.0.0（2025）**
  * 網站初版上線，包含個人生活紀錄、旅遊筆記與初期影像光學學習筆記。
