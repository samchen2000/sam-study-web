# 設計系統規範 (DESIGN.md)：暗房與數位調光台風格
**主題代號**：Darkroom & Digital Grading Suite  
**適用專案**：ChromaOptics — 影像光學與色彩互動學習平台  
**設計核心**：光學中性（Optical Neutrality）、精密儀器觸感（Tactile Precision）、無干擾沉浸體驗。

---

## 1. 色彩系統 (Color System)

在影像與色彩學中，UI 介面的顏色會直接影響人眼對畫面的判斷（同時對比效應）。因此本系統嚴格遵守**「無彩色介面（Achromatic UI）」**原則，將所有高飽和度色彩保留給教學畫布與光學模擬器。

### 1.1 CSS 色彩變數定義 (`variables.css`)
```css
:root {
  /* --- 背景層級 (Surfaces) --- */
  --bg-canvas: #121212;        /* 最底層畫布：標準中性深灰，避免純黑帶來的強烈對比錯覺 */
  --bg-panel: #1A1A1A;         /* 儀器面板與側邊欄底色 */
  --bg-elevated: #242424;      /* 懸浮卡片、下拉選單、滑桿軌道底色 */
  --bg-glass: rgba(26, 26, 26, 0.82); /* 毛玻璃遮罩（用於浮動數據HUD） */

  /* --- 邊框與分隔線 (Borders & Dividers) --- */
  --border-subtle: #2A2A2A;    /* 面板區塊分隔線 (1px solid) */
  --border-strong: #3E3E3E;    /* 互動元件外框、聚焦狀態 */
  --border-reticle: rgba(255, 255, 255, 0.15); /* 觀景窗十字準星與網格線 */

  /* --- 文字層級 (Typography) --- */
  --text-primary: #F2F2F7;     /* 主要標題與核心數值（略帶柔和的亮白，不刺眼） */
  --text-secondary: #98989D;   /* 參數標籤、次要說明 */
  --text-muted: #5C5C60;       /* 禁用狀態、刻度尺標記 */

  /* --- 互動與功能強調色 (UI Accents) --- */
  --accent-primary: #FFFFFF;   /* 滑桿拇指(Thumb)、啟用狀態指示 */
  --accent-hover: #D1D1D6;     /* 按鈕懸停狀態 */
  --accent-active-bg: #2C2C2E; /* 選中項目的背景高亮 */

  /* --- 語意與光學原色 (Optical & Status - 僅限模擬器與指示燈使用) --- */
  --optical-red: #FF453A;      /* R 通道 / 過曝警告 (Clipping) */
  --optical-green: #32D74B;    /* G 通道 / 準焦與正常曝光指示 */
  --optical-blue: #0A84FF;     /* B 通道 / 冷色溫指示 */
  --optical-amber: #FF9F0A;    /* 暖色溫指示 / 錄影中指示燈 */
}
```

---

## 2. 字體排版規範 (Typography)

結合「現代幾何無襯線體」的易讀性，與「等寬字體」在顯示光圈、快門、色碼時的精密儀器感。

### 2.1 字體家族與載入
* **UI 與內文字體**：`'Inter', 'Noto Sans TC', -apple-system, BlinkMacSystemFont, sans-serif`
* **儀器數據與色碼字體**：`'JetBrains Mono', 'Fira Code', monospace`（**強制要求**：所有動態變化的數值都必須使用等寬字體，防止數字跳動時造成版面寬度抖動）。

### 2.2 字級與行高階梯

| 用途 | 字級 (Size) | 字重 (Weight) | 字距 (Tracking) | 適用字體 |
| :--- | :--- | :--- | :--- | :--- |
| **實驗室主標題 (H1)** | `1.5rem` (24px) | `600` (SemiBold) | `-0.02em` | Sans-serif |
| **控制面板標題 (H2)** | `0.875rem` (14px) | `600` (SemiBold) | `0.05em` (全大寫) | Sans-serif |
| **內文與理論說明** | `0.9375rem` (15px) | `400` (Regular) | `0.01em` (行高 `1.65`) | Sans-serif |
| **即時參數讀數** | `1.125rem` (18px) | `500` (Medium) | `0` | **Monospace** |
| **刻度尺 / 標籤 (Label)** | `0.75rem` (12px) | `500` (Medium) | `0.04em` | **Monospace** |

---

## 3. 空間佈局與光學格線 (Layout & Grid)

整個網站應像一套專業的桌面級非線性剪輯/調光軟體（如 DaVinci Resolve 或 Capture One），採用 **滿版視口工作站架構 (`100vh`)**。

### 3.1 視口結構 (Viewport Architecture)
* **頂部狀態列 (`48px` 高度)**：顯示專案名稱、當前實驗室路徑、環境光校準提示（例如：`18% Gray Calibrated` 指示燈）。
* **左側模組導覽列 (`240px` 寬度)**：可收合，條列「相機光學篇」與「色彩理論篇」的實驗項目。
* **中央工作區 (Flex 1)**：
  * **視覺畫布區 (Viewport Canvas - 佔比 65%)**：周圍保留至少 `24px` 的 `--bg-canvas` 安全緩衝區，確保圖像邊緣不與控制面板緊貼。畫布角落可疊加半透明的觀景窗資訊（HUD），如 `ISO 400 | f/2.8 | 1/250s`。
  * **調光控制台 (Grading Deck - 佔比 35%)**：網格化排列各種物理模擬滑桿、色輪與切換開關。

### 3.2 圓角與邊框規範 (Border & Radius)
拒絕過度圓潤的消費級 App 風格，採用硬朗、精準的工業設計比例：
* **面板與視窗容器**：`border-radius: 6px;`
* **按鈕與數值顯示框**：`border-radius: 4px;`
* **滑桿軌道**：`border-radius: 2px;`
* **邊框線條**：統一使用 `1px solid var(--border-subtle)`，營造精密儀器拼裝的結構感。

---

## 4. 核心互動元件規範 (UI Components)

為了讓使用者在操作 HTML/CSS/JS 模擬器時有「轉動鏡頭環」或「推拉調光台推桿」的物理手感，定義以下元件樣式：

### 4.1 調光台精密滑桿 (Precision Slider)
* **軌道 (Track)**：高度 `4px`，底色 `--bg-elevated`。若為色溫或色相滑桿，軌道背景可直接顯示對應的物理光譜漸層（如 `2000K` 琥珀色 到 `10000K` 冰藍色）。
* **滑塊 (Thumb)**：寬 `12px`、高 `20px` 的圓角矩形（模擬混音台/調光台實體推子），背景為 `--accent-primary`，中央有一條 `1px` 的深色刻痕。
* **雙向微調設計**：
  * 點擊數值標籤可直接輸入精準數字。
  * **雙擊滑桿或標籤**：自動重設回預設基準值（如色溫重設回 `5600K` 日光標準）。

### 4.2 數據讀數框 (Telemetry Readout Badge)
* 外觀為內凹微暗的方框（`background: #0D0D0D`, `border: 1px solid var(--border-subtle)`）。
* 數值與單位分離排版，例如：`5600` 為 `--text-primary`，後方的 `K` 為 `--text-muted`。

### 4.3 觀景窗輔助線 (Viewfinder Overlays)
* 在視覺模擬畫布上，提供可開關的「三分法網格線」、「安全框」或「色彩直方圖 (RGB Histogram)」。
* 線條一律使用 `1px` 細線搭配 `var(--border-reticle)`，確保不遮擋主體色彩。

---

## 5. 動態與微互動規範 (Motion & Micro-interactions)

光學與色彩的變化必須是「無延遲、線性且絲滑」的：
1. **即時回饋無過渡 (Zero-Latency Manipulation)**：使用者拖曳滑桿改變光圈、ISO 或色溫時，畫面濾鏡的 CSS 變數更新 **不可** 加上 `transition`，必須 1:1 跟著滑鼠與手指即時反應。
2. **狀態切換過渡 (UI State Transitions)**：面板收合、按鈕懸停、重設參數時，統一使用 `transition: all 0.18s cubic-bezier(0.2, 0, 0, 1);`，呈現乾淨俐落的機械阻尼感。
3. **吸管取色游標 (Eyedropper Loupe)**：在白平衡校正模組中，滑鼠移入圖片時游標隱藏，改以一個放大鏡圓環跟隨，即時顯示游標下方像素的 `RGB` 與 `HEX` 數值。

---

## 6. 程式碼實作範例 (HTML/CSS 參考片段)

以下展示一個符合本規範的「調光控制項」標準寫法：

```html
<div class="control-unit">
  <div class="control-header">
    <label for="kelvin-slider" class="control-label">COLOR TEMP (色溫)</label>
    <div class="telemetry-badge" title="雙擊重設為 5600K">
      <span id="kelvin-value" class="mono-num">5600</span><span class="unit">K</span>
    </div>
  </div>
  <input type="range" id="kelvin-slider" class="grading-slider kelvin-track" min="2000" max="10000" value="5600" step="50">
  <div class="ruler-ticks">
    <span>2000K</span>
    <span>5600K</span>
    <span>10000K</span>
  </div>
</div>
```
