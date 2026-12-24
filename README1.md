# ChromaOptics — 影像光學與色彩互動學習平台

> 結合「相機物理光學」與「數位色彩理論」的沉浸式網頁實驗室。採用專業影視級 **暗房與數位調光台（Darkroom & Digital Grading Suite）** 介面設計，透過無延遲的即時視覺模擬，將抽象的光影參數具象化。

![Version](https://shields.io)
![Tech Stack](https://shields.io)
![Design System](https://shields.io)

---

## 專案核心理念 (Core Concept)

在學習攝影與色彩學時，傳統的靜態圖文往往難以讓人直觀理解參數之間的連動關係，而過亮的網頁背景更會造成「同時對比」視覺錯覺。**ChromaOptics** 旨在解決這兩大痛點：

1. **光學中性介面（Optical Neutrality）**：全站採用中性深灰（`#121212`）與無彩色 UI 控件，消除環境色對人眼判斷色彩準確度的干擾。
2. **零延遲物理模擬（Zero-Latency Simulation）**：透過原生 JavaScript 與 CSS 變數即時連動，提供如同轉動鏡頭光圈環、推拉數位調光台推桿的真實操作手感。

---

## 核心功能模組 (Interactive Labs)

### 1. 相機光學實驗室 (`Camera Optics Lab`)
* **曝光三角模擬器**：即時連動光圈（景深模糊）、快門速度（動態殘影）與 ISO 感光度（Canvas 顆粒噪點），並附帶動態 EV 測光表。
* **焦距與透視模擬**：透過視角縮放與空間視差，對比廣角端（`16mm`）的張力與長焦端（`200mm`）的空間壓縮感。

### 2. 基礎色彩理論實驗室 (`Color Theory Lab`)
* **光線與顏料混合器**：支援切換加法混色（`RGB / Screen`）與減法混色（`CMY / Multiply`），直觀體驗螢幕與印刷顯色的物理差異。
* **色溫與白平衡校正**：模擬 `2000K` 至 `10000K` 的光線色偏，並內建**像素級吸管工具（Eyedropper）**進行一鍵灰點校正。
* **色彩和諧與視覺錯覺**：互動式 HSL 色輪與「同時對比實驗箱」，驗證環境色如何欺騙大腦。

---

## 技術架構與專案結構 (Architecture & Structure)

本專案堅持 **Zero-Dependency（零外部框架依賴）** 原則，完全使用現代原生網頁標準建構，確保極致的載入速度與運算效能：

```text
ChromaOptics/
├── index.html              # 語意化工作站主視口結構
├── PRD.md                  # 產品需求與功能規劃文件
├── DESIGN.md               # 暗房調光台設計系統與 UI 規範
├── README.md               # 專案入口說明與版本紀錄 (本文件)
├── css/
│   ├── variables.css       # 光學中性色彩與字體 CSS 變數
│   ├── layout.css          # 滿版工作站格線與響應式佈局
│   └── components.css      # 調光台推桿、數據讀數框與觀景窗 HUD 樣式
├── js/
│   ├── main.js             # 應用程式初始化與模組路由切換
│   ├── optics-engine.js    # 光學景深、曝光 EV 與焦距視角演算法
│   └── color-engine.js     # RGB/HSL/Kelvin 色彩空間轉換與 Canvas 像素處理
└── assets/                 # 高解析度標準測試圖卡與光學圖解向量檔
```

---

## 本地端執行方式 (Getting Started)

由於本專案採用純原生前端技術開發，無需安裝 Node.js 或任何打包工具即可運行：

1. 下載或複製本專案至本地資料夾。
2. 建議使用 VS Code 的 **Live Server** 擴充套件開啟 `index.html`（以確保 ES6 Modules 與 Canvas 像素讀取功能正常運作，避免瀏覽器 `file://` 跨來源限制）。

---

## 更新日誌與版本紀錄 (Changelog)

本專案採用 [語意化版本控制 (Semantic Versioning)](https://semver.org)：`主版號.次版號.修訂號`。

### `v0.1.0-alpha` — 2026-12-15
**專案啟動與系統架構確立（Architecture & Design Foundation）**
* **[新增]** 建立專案核心產品需求文件 (`PRD.md`)，定義光學與色彩兩大互動實驗室模組。
* **[新增]** 確立「暗房與數位調光台」視覺設計規範 (`DESIGN.md`)，完成光學中性色彩變數與精密滑桿元件定義。
* **[新增]** 初始化專案目錄架構與 `README.md` 說明入口。

*(後續版本預告：`v0.2.0` 將完成基礎暗房工作站 UI 骨架；`v0.3.0` 上線色溫與白平衡模擬器。)*

修改項目提示詞 (1)
在 sam-study-web 資料夾下
1. 依照網站架構修改 "README.md"
2. 依照 "contact.html" 的設計,幫我連結到 我的google 試算表中.
3. 遵循 "AGENTS.md"的規範與規定.

修改項目提示詞 (2)
在 sam-study-web 資料夾下
1. 將"學習資料\qualcomm\chromatix_7_IQ_tool.md" 做一個網頁"11-qualcomm_IQ_tuning_flow.html"在"isp_tuning" 資料夾下.
2. 將 "isp_tunning\"資料夾名稱改為 "isp_tuning\" 與 "isp_tunning.html" 更改名稱為"isp_tuning.html" 因為拼字寫錯, 檢查所有的連結有錯誤幫我修正. 
3. 將"學習資料\qualcomm\option_flow\"資料夾下的.md 檔案轉成網頁,依照資料夾放在 "isp_tuning\qualcomm\"資料夾下.
4. 依照 "11-qualcomm_IQ_tuning_flow.html" 的內容,幫我產生連結到對應的網頁 .
5. 在建立的 "isp_tuning\qualcomm\" 下的網頁,網頁文章下方增加 "上一篇" "下一篇"的按鍵,並增加"上一篇" "下一篇"的網頁說明.
3. 遵循 "AGENTS.md"的規範與規定.