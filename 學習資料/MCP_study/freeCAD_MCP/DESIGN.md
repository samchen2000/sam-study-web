# DESIGN.md — FreeCAD MCP 系統與參數化設計文件

> **文件定位**：本文件負責將 [`PRO.md`](PRO.md) 的「專案需求」轉化為具體的 **CAD 幾何架構、參數設計與裝配藍圖**，並作為 AI 代理執行 [`AGENTS.md`](AGENTS.md) 時的詳細設計依據。

---

## 1. 系統與自動化設計架構

### 1.1 MCP 工具使用策略
- **基礎建模**：優先使用具語意化的參數化 Python 腳本（透過 FreeCAD MCP 的程式碼執行工具）建立穩定特徵，或使用 MCP 內建幾何工具進行快速原型驗證。
- **視覺與幾何驗證**：每次完成主體特徵或布林運算後，透過截圖（Screenshot）與邊界盒（BoundingBox）檢查模型方向、尺寸與干涉情形。
- **檔案管理原則**：
  - 主模型檔案存放於 `./models/<project_name>.FCStd`。
  - 匯出成品存放於 `./exports/`（含 `.step`、`.stl` / `.3mf`）。

---

## 2. 全域座標與基準設計（Datum & Coordinate System）

- **原點定義 `(0, 0, 0)`**：`[例如：主零件底座中心點於 X-Y 平面，Z=0 為底面貼合面]`
- **方向約定**：
  - `+X`：右方 / 寬度方向
  - `+Y`：後方 / 深度方向
  - `+Z`：上方 / 高度與 3D 列印堆疊方向
- **對稱策略**：`[例如：左右對稱於 YZ 平面，方便孔位鏡像與裝配對齊]`

---

## 3. 全域設計參數表（Parametric Variables）

> AI 代理撰寫 FreeCAD Python 腳本時，應優先引用以下集中管理的參數變數，以便日後單點修改：

| 參數變數名稱 | 預設值 | 單位 | 說明 |
| :--- | :--- | :--- | :--- |
| `base_length` | `100.0` | mm | 底座總長度 (X) |
| `base_width` | `60.0` | mm | 底座總寬度 (Y) |
| `base_height` | `5.0` | mm | 底座厚度 (Z) |
| `wall_thickness` | `2.5` | mm | 側壁厚度（需符合製程最小壁厚） |
| `clearance_fit` | `0.2` | mm | 滑動配合單邊間隙補償 |
| `m3_hole_dia` | `3.4` | mm | M3 螺絲通孔直徑 |
| `fillet_radius` | `2.0` | mm | 外觀邊緣圓角半徑（最後階段套用） |

---

## 4. 零件設計藍圖與特徵樹規劃（Feature Tree）

### 4.1 零件 P01：`[底座 Base]`
- **建議 Workbench**：`PartDesign`（或 `Part` 布林建模）
- **建模步驟拆解**：
  1. `BaseSketch`：於 XY 平面繪製 `base_length × base_width` 矩形，以原點置中。
  2. `Pad_Base`：沿 `+Z` 方向拉伸 `base_height`。
  3. `MountHoles`：於四角建立 `m3_hole_dia` 貫穿孔（Pocket / Cut）。
  4. `EdgeFillet`：**最後**對外圍垂直邊緣套用 `fillet_radius` 圓角。

### 4.2 零件 P02：`[上蓋 Cover]`
- **建模步驟拆解**：
  1. 依 `base_length`、`base_width` 扣除或加上 `clearance_fit` 建立外殼輪廓。
  2. 進行抽殼（Thickness）或內腔挖空（Pocket），保留 `wall_thickness`。
  3. 加入散熱孔陣列或卡扣特徵。

---

## 5. 裝配與干涉檢查（Assembly & Tolerance）

- **配合檢查重點**：
  - 確認 P01 與 P02 之間預留 `clearance_fit`（預設 `0.2 mm`），避免 3D 列印膨脹導致無法組裝。
  - 檢查螺絲孔與螺帽沉頭空間是否與側壁干涉（孔緣距側壁建議 $\ge 1.5 \times \text{wall\_thickness}$）。
- **匯出網格設定（STL / 3MF）**：
  - 線性偏差（Linear Deflection）：`0.05 mm`（兼顧曲面平滑度與檔案大小）。
  - 角度偏差（Angular Deflection）：`5.0 deg`。

---

## 6. 設計決策紀錄（Design Decisions）

| 編號 | 設計決策內容 | 原因說明 | 日期 |
| :--- | :--- | :--- | :--- |
| DD-01 | 圓角與倒角統一於特徵樹最後執行 | 避免 FreeCAD 拓撲命名問題導致後續草圖或孔位參照失效 | 2026-12-23 |
| DD-02 | 採用參數變數集中定義 | 方便透過 AI 快速調整尺寸並重新生成幾何 | 2026-12-23 |
