# FreeCAD MCP 整合專案 (FreeCAD + Model Context Protocol)

本專案旨在透過 **Model Context Protocol (MCP)** 將開源 3D 參數化設計軟體 **FreeCAD** 與 AI 工具（**Google Antigravity** 或 **Google AI Studio / Gemini API**）串接，實現「以自然語言驅動 3D CAD 建模、腳本執行、模型檢視與檔案匯出」的自動化工作流。

> **文件導覽**
> - `README.md`（本文件）：完整安裝、設定與操作計畫（從零開始到實際建模）。
> - [`AGENTS.md`](AGENTS.md)：給 AI Agent（Antigravity / Gemini）閱讀的行為準則、建模規範與 MCP 安全守則。
> - [`PRO.md`](PRO.md)：專案需求與規格書（請依您的實際零件、尺寸、公差與輸出需求修改）。

---

## 1. 系統架構總覽

```text
┌──────────────────────────────────┐
│  AI 用戶端 (MCP Client)           │
│  - Google Antigravity (App/IDE/  │
│    agy CLI)                      │
│  - 或本機 Python + Gemini API    │
│    (Google AI Studio API Key)    │
└────────────────┬─────────────────┘
                 │ MCP (stdio)
                 ▼
┌──────────────────────────────────┐
│  FreeCAD MCP Server              │
│  (uvx freecad-mcp)               │
└────────────────┬─────────────────┘
                 │ XML-RPC (localhost:9875)
                 ▼
┌──────────────────────────────────┐
│  FreeCAD + FreeCADMCP Addon      │
│  (於 FreeCAD GUI 內啟動 RPC)     │
└──────────────────────────────────┘
```

---

## 2. 階段一：安裝 FreeCAD 與基礎環境

### 2.1 安裝 FreeCAD
建議安裝 **FreeCAD 1.0 以上版本**（支援最新拓撲命名穩定化與完整 Python 3.11+ 環境）。

- **Windows**：
  - 前往 [FreeCAD 官網下載頁](https://www.freecad.org/downloads.php) 下載 `.exe` 安裝檔，或使用 winget：
    ```powershell
    winget install FreeCAD.FreeCAD
    ```
- **macOS**：
  - 下載 `.dmg` 或使用 Homebrew：
    ```bash
    brew install --cask freecad
    ```
- **Linux (Ubuntu / Debian)**：
  - 建議使用官方 AppImage 或 Flatpak（避免系統套件版本過舊）：
    ```bash
    flatpak install flathub org.freecad.FreeCAD
    ```

### 2.2 安裝 `uv`（Python 套件與 MCP 執行工具）
FreeCAD MCP Server（以社群最主流的 `neka-nat/freecad-mcp` 為例）建議透過 `uvx` 啟動：

- **macOS / Linux**：
  ```bash
  curl -LsSf https://astral.sh/uv/install.sh | sh
  ```
- **Windows (PowerShell)**：
  ```powershell
  powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
  ```
安裝完成後，重開終端機並確認 `uvx --version` 可正常執行。

---

## 3. 階段二：安裝 FreeCAD MCP Addon（FreeCAD 端）

1. 下載 `freecad-mcp` 專案：
   ```bash
   git clone https://github.com/neka-nat/freecad-mcp.git
   ```
2. 將 `freecad-mcp/addon/FreeCADMCP` 資料夾複製到 FreeCAD 的 **Mod（Addon）目錄**：
   - **Windows**：`%APPDATA%\FreeCAD\Mod\FreeCADMCP`
   - **macOS**：`~/Library/Application Support/FreeCAD/Mod/FreeCADMCP`
   - **Linux**：`~/.local/share/FreeCAD/Mod/FreeCADMCP`（若使用 Flatpak，則為 `~/.var/app/org.freecad.FreeCAD/data/FreeCAD/Mod/FreeCADMCP`）
3. **啟動 RPC Server**：
   - 開啟 FreeCAD。
   - 在上方工作台選單（Workbench）選擇 **`MCP Addon`**。
   - 點擊工具列上的 **`Start RPC Server`**。
   - （選用）若需進階認證或無頭模式（Headless / CI），亦可改用 FreeCAD 官方文件收錄的 `Robust MCP Bridge Workbench`。

---

## 4. 階段三：設定 AI 端連線（Antigravity / Google AI Studio）

### 方案 A：使用 Google Antigravity（推薦，原生支援本機 MCP）

Antigravity App、IDE 與 CLI (`agy`) 皆原生支援 `stdio` 類型的 MCP Server。

1. **設定檔位置**：
   - 全域設定：`~/.gemini/config/mcp_config.json`（Windows 為 `%USERPROFILE%\.gemini\config\mcp_config.json`）
   - 專案工作區設定（CLI）：`<workspace>/.agents/mcp_config.json`
2. **加入 `freecad` MCP Server**：
   ```json
   {
     "mcpServers": {
       "freecad": {
         "command": "uvx",
         "args": ["freecad-mcp"]
       }
     }
   }
   ```
   *(若使用 Antigravity IDE / App，也可透過側邊欄 `...` -> `MCP Servers` 介面進行管理，或使用 `agy mcp` 指令。)*
3. **驗證連線**：
   - 確認 FreeCAD 已開啟且 `Start RPC Server` 運作中。
   - 重新載入 Antigravity，在對話中輸入：
     > 「請檢查 FreeCAD MCP 是否已連線，並建立一個 50x30x20 mm 的測試方塊。」

---

### 方案 B：使用 Google AI Studio（Gemini API）

> **重要架構說明**：Google AI Studio 網頁版運行於瀏覽器雲端沙盒，**無法直接連線到您本機的 `localhost` stdio MCP Server**。若要使用 Google AI Studio 的 Gemini 模型控制本機 FreeCAD，請採用「**Google AI Studio API Key + 本機 Python Agent (Google GenAI SDK / ADK)**」架構：

1. 前往 [Google AI Studio](https://aistudio.google.com/) 取得 `GEMINI_API_KEY`。
2. 在本機設定環境變數（請勿將金鑰寫入 Git）：
   ```bash
   export GEMINI_API_KEY="您的_API_KEY"
   ```
3. 使用 Google GenAI SDK 或 Google ADK（Agent Development Kit）於本機執行 MCP Client，掛載 `uvx freecad-mcp`（可參考 `neka-nat/freecad-mcp` 專案內 `examples/` 目錄的 ADK 範例）。

---

## 5. 階段四：日常操作流程（SOP）

1. **開啟專案與需求確認**：依需求更新 [`PRO.md`](PRO.md) 中的零件尺寸、材質與公差。
2. **啟動 FreeCAD**：開啟 FreeCAD -> 切換至 `MCP Addon` -> 點擊 `Start RPC Server`。
3. **啟動 AI 代理**：開啟 Antigravity（確保讀取本專案的 [`AGENTS.md`](AGENTS.md) 與 [`PRO.md`](PRO.md)）。
4. **下達建模指令**：
   - 先建立草圖或基礎幾何體，再進行布林運算（Union / Cut）或倒角（Fillet / Chamfer）。
   - 每次重大變更後，請 AI 呼叫截圖工具（Screenshot）或列出物件清單確認幾何正確性。
5. **儲存與匯出**：儲存為 `.FCStd` 原始檔，並依需求匯出 `.step`（工程交換）或 `.stl` / `.3mf`（3D 列印）。

---

## 6. 常見問題排查（Troubleshooting）

- **連線逾時 / 找不到 FreeCAD**：確認 FreeCAD 視窗未關閉，且已點擊 `Start RPC Server`（預設監聽 `localhost:9875`）。
- **`uvx` 指令找不到**：確認 `uv` 已加入系統 `PATH`，並重開 Antigravity 或終端機。
- **幾何錯誤 / 拓撲失敗**：要求 AI 先列出目前 Document 內的物件名稱與座標，避免對不存在的 Edge/Face 名稱直接倒角。
