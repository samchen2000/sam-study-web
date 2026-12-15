---
version: alpha
name: "Sam Chen 的生活探索 — 溫潤人文閱讀風設計系統"
description: "以雪花白畫布、深灰藍人文字色與溫暖橘點綴構成的個人生活與知識探索網站設計系統，結合思源宋體與思源黑體，強調呼吸感、溫暖質感與清晰閱讀節奏。"
colors:
  bgCanvas: "#FDFDFD"
  bgSurface: "#FFFFFF"
  bgWarmSubtle: "#FFFBE6"
  bgMediaDark: "#000000"
  primaryDark: "#2C3E50"
  textSecondary: "#6A737D"
  textOnDark: "#FDFDFD"
  accentOrange: "#E67E22"
  accentOrangeHover: "#D35400"
typography:
  headingFont: "'Noto Serif TC', serif"
  bodyFont: "'Noto Sans TC', sans-serif"
  heroTitleSize: "3.8rem"
  heroTitleMobileSize: "2.5rem"
  sectionTitleSize: "2.5rem"
  sectionTitleMobileSize: "2rem"
  articleTitleSize: "1.6rem"
  cardTitleSize: "1.4rem"
  navBrandSize: "1.5rem"
  taglineSize: "1.25rem"
  bodySize: "1rem"
  cardBodySize: "0.95rem"
  aboutBodySize: "1.1rem"
  headingWeight: "600"
  bodyWeight: "400"
  boldWeight: "700"
  bodyLineHeight: "1.7"
rounded:
  none: "0px"
  sm: "6px"
  md: "8px"
  pill: "50px"
  full: "50%"
spacing:
  containerMaxWidth: "1100px"
  heroContentMaxWidth: "800px"
  sectionPaddingY: "80px"
  sectionPaddingMobileY: "60px"
  containerPaddingX: "20px"
  navbarPadding: "15px 30px"
  cardPadding: "20px"
  gridGap: "30px"
  articleGap: "40px"
  aboutGap: "50px"
components:
  navbar:
    background: "{colors.bgSurface}"
    brandFont: "{typography.headingFont}"
    brandColor: "{colors.primaryDark}"
    linkColor: "{colors.primaryDark}"
    linkHoverColor: "{colors.accentOrange}"
    padding: "{spacing.navbarPadding}"
  heroSection:
    textColor: "{colors.textOnDark}"
    titleFont: "{typography.headingFont}"
    titleSize: "{typography.heroTitleSize}"
    taglineSize: "{typography.taglineSize}"
    contentMaxWidth: "{spacing.heroContentMaxWidth}"
  ctaButton:
    background: "{colors.accentOrange}"
    hoverBackground: "{colors.accentOrangeHover}"
    textColor: "{colors.textOnDark}"
    fontWeight: "{typography.boldWeight}"
    rounded: "{rounded.pill}"
  pillarCard:
    background: "{colors.bgSurface}"
    titleFont: "{typography.headingFont}"
    titleColor: "{colors.primaryDark}"
    bodyColor: "{colors.textSecondary}"
    padding: "{spacing.cardPadding}"
    rounded: "{rounded.md}"
  articleItem:
    background: "{colors.bgSurface}"
    titleFont: "{typography.headingFont}"
    titleColor: "{colors.primaryDark}"
    bodyColor: "{colors.textSecondary}"
    linkColor: "{colors.accentOrange}"
    padding: "{spacing.cardPadding}"
    rounded: "{rounded.md}"
    imageRounded: "{rounded.sm}"
  aboutSection:
    background: "{colors.bgWarmSubtle}"
    textColor: "{colors.primaryDark}"
    avatarRounded: "{rounded.full}"
  footer:
    background: "{colors.primaryDark}"
    textColor: "{colors.textOnDark}"
    headingFont: "{typography.headingFont}"
---

## Overview

「Sam Chen 的生活探索」採用**溫潤人文編輯風（Warm Editorial Minimalism）**設計語言。整體以潔淨的雪花白（`#FDFDFD`）作為主畫布，搭配深灰藍（`#2C3E50`）建立沈穩知性的品牌基調，並以溫暖橘（`#E67E22`）作為互動與行動呼籲（CTA）的視覺焦點。透過充裕的區塊留白、柔和陰影與中文字體的宋黑混排，營造出兼具專業技術筆記感與生活溫度感的個人品牌空間。

## Colors

| 角色 | Token 名稱 | 色碼 | 使用說明 |
| :--- | :--- | :--- | :--- |
| 主畫布背景 | `bgCanvas` | `#FDFDFD` | 全站背景色（雪花白），降低純白刺眼感 |
| 卡片與導覽列底色 | `bgSurface` | `#FFFFFF` | 導覽列、主題分類卡片、精選筆記卡片底色 |
| 溫暖強調背景 | `bgWarmSubtle` | `#FFFBE6` | 「關於我」區塊專用淡米黃底色，與上下白色區塊形成溫馨區隔 |
| 主品牌深色 / 標題字色 | `primaryDark` | `#2C3E50` | 全站主標題、卡片標題、導覽列文字、頁尾背景與 Hero 半透明遮罩基底 |
| 預設內文字色 | `textSecondary` | `#6A737D` | 一般段落、卡片摘要與輔助說明文字 |
| 強調色 / 互動主色 | `accentOrange` | `#E67E22` | CTA 按鈕底色、導覽列 Hover 狀態、文章「繼續閱讀」連結 |
| 強調色懸停狀態 | `accentOrangeHover` | `#D35400` | CTA 按鈕 Hover 時加深色階，提供明確點擊回饋 |
| 深底反白文字 | `textOnDark` | `#FDFDFD` | Hero 主視覺文字、CTA 按鈕文字、Footer 頁尾文字與社群圖示 |

- **Hero 遮罩疊加層**：`rgba(44, 62, 80, 0.5)`（以 `primaryDark` 疊加 50% 不透明度，確保背景照片上文字清晰可讀）。

## Typography

- **Google Fonts CDN**：
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700&family=Noto+Serif+TC:wght@600&display=swap" rel="stylesheet">
  ```
- **標題字型（Serif）**：`Noto Serif TC`（字重 `600`），用於品牌名稱、Hero 主標題（`3.8rem` / 手機 `2.5rem`）、各區塊標題（`2.5rem` / 手機 `2rem`）、卡片與文章標題（`1.4rem`～`1.6rem`）與頁尾欄標題（`1.2rem`），賦予人文雜誌般的典雅氣質。
- **內文字型（Sans-serif）**：`Noto Sans TC`（一般 `400`、粗體 `700`），行高 `1.7`，用於內文段落、導覽連結、按鈕與摘要文字，確保長時間閱讀與小字清晰度。

## Layout

- **頁面結構**：單欄垂直流式版面，依序由「頁首導覽列 → Hero 主視覺 → 最新影像 → 主題分類 → 精選筆記 → 關於我 → 頁尾」組成。
- **核心容器**：`.container` 最大寬度 `1100px`、水平置中，桌機內距 `80px 20px`、手機內距 `60px 20px`。
- **網格規範**：
  - **主題分類（`.pillars-grid`）**：桌機 4 欄（`repeat(4, 1fr)`，間距 `30px`）→ 平板（`≤ 992px`）2 欄 → 手機（`≤ 768px`）1 欄。
  - **精選筆記（`.articles-list` / `.article-item`）**：桌機左圖右文 `300px 1fr`（間距 `30px`）→ 平板（`≤ 992px`）`200px 1fr` → 手機（`≤ 768px`）單欄置中堆疊。
  - **關於我（`.about-wrapper`）**：桌機左圖右文 `250px 1fr`（間距 `50px`）→ 手機（`≤ 768px`）單欄置中，頭像縮為 `180px`。
  - **頁尾（`.footer-grid`）**：桌機 3 欄（`repeat(3, 1fr)`）→ 手機（`≤ 768px`）單欄置中堆疊。

## Elevation & Depth

本系統採用**輕盈低對比柔和陰影**來建立層次，避免厚重黑影：
- **導覽列（Navbar）**：`0 2px 10px rgba(0, 0, 0, 0.05)`，配合 `position: sticky; top: 0; z-index: 100` 固定於頂部。
- **靜態卡片（Pillar Card / Article Item）**：`0 4px 15px rgba(0, 0, 0, 0.05)`。
- **卡片懸停狀態（Pillar Card Hover）**：`0 8px 25px rgba(44, 62, 80, 0.1)`，結合向上微幅浮起營造輕盈互動感。
- **影片容器（Video Wrapper）**：`0 10px 20px rgba(0, 0, 0, 0.1)`，凸顯影音焦點。
- **個人圓形頭像**：`0 0 20px rgba(0, 0, 0, 0.1)`，柔和光暈感。

## Shapes

- **卡片與媒體區塊**：統一使用溫和的 `8px` 圓角（卡片內部縮圖為 `6px`），兼顧現代俐落與親和力。
- **行動呼籲按鈕（CTA Button）**：採用 `50px` 膠囊圓角（Pill Shape），在方形卡片群中形成視覺焦點。
- **個人頭像**：`50%` 正圓形，強化親近與溫暖感。

## Motion & Micro-interaction

- **統一轉場節奏**：所有互動轉場統一為 `0.3s ease`，平順而不浮誇。
- **導覽連結**：Hover 時文字由 `#2C3E50` 平滑過渡至 `#E67E22`。
- **主題分類卡片**：Hover 時向上位移 `translateY(-5px)` 並加深柔和陰影。
- **CTA 按鈕**：Hover 時背景由 `#E67E22` 轉深為 `#D35400`。
- **社群圖示與頁尾連結**：透過 `opacity`（`1 ↔ 0.7` 或 `0.8 ↔ 1`）提供柔和回饋。

## Voice & Content Strategy

- **語氣定位**：真誠、溫暖、具探索精神且條理清晰；融合「生活旅行感性敘事」與「AI / 影像技術理性拆解」。
- **標題策略**：善用適度 Emoji（🎬、✍️）與「中文｜英文」雙語副標（如 `最新影像｜Latest Story`、`精選筆記｜Featured Notes`），兼顧親切感與現代部落格質感。
- **語言**：全面採用繁體中文（`lang="zh-Hant"`）。

## Components

1. **黏性頂部導覽列（`.navbar`）**：白色底、左側宋體品牌名、右側粗體導覽連結；於 `≤ 768px` 改為垂直置中排列並取消 `sticky`。
2. **全幅主視覺橫幅（`.hero-section`）**：滿版背景照（`background-size: cover; background-position: center`）、桌機高度 `40vh`（手機 `80vh`）、深灰藍 50% 遮罩、置中主副標語與 28px 社群 SVG 圖示列。
3. **16:9 影音播放器（`.video-wrapper`）**：等比響應式黑底圓角容器搭配置中橘色膠囊 CTA 按鈕。
4. **四宮格主題分類卡（`.pillar-card`）**：上方固定高度 `180px` 滿版裁切封面圖（`object-fit: cover`），下方 `20px` 內距文字區（宋體 H3 ＋ 簡短說明）。
5. **橫向圖文精選筆記卡（`.article-item`）**：左側圓角封面圖、右側宋體標題＋摘要＋溫暖橘「繼續閱讀...」連結。
6. **淡米黃關於我區塊（`#about`）**：滿版淡米黃底（`#FFFBE6`）內含左圓形頭像與右雙段自我介紹。
7. **三欄深藍灰頁尾（`.footer`）**：深灰藍滿版底色，分為「網站導覽」、「在其他地方找到我（社群圖示）」與「版權資訊」三欄。

## Do's and Don'ts

### Do's（建議做法）
- 維持 **宋體（標題）＋ 黑體（內文）** 的字體階層，強化閱讀節奏。
- 將溫暖橘（`#E67E22`）保留給 CTA 按鈕、重點連結與 Hover 狀態，讓視覺焦點集中。
- 卡片與區塊間保持充裕留白（`30px`～`80px`），延續乾淨透氣的編輯風版面。
- 新增子頁面（如 `study_notes.html`、`travel_log.html`）時，沿用相同的色票變數與導覽／頁尾結構。

### Don'ts（避免做法）
- 不要使用純黑（`#000000`）作為大面積文字或背景色（影音播放器黑底除外），請以 `#2C3E50` 取代。
- 不要同時導入過多高飽和霓虹色或雜亂漸層，以免破壞人文平靜感。
- 不要使用尖銳 0px 直角重邊框或過深、擴散過大的投影，以免顯得生硬沉重。
- 不要在手機版保留過高或過擠的橫向雙欄卡片，務必於 `768px` 斷點轉為單欄。
