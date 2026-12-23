# ACP MCP 差異
### MCP（Model Context Protocol）是讓單一 AI 模型連接「外部工具與資料」的標準；而 ACP 在 AI 領域則同時指稱三種不同用途的協定（其中最常與 MCP 拿來對比的是 Agent Communication Protocol 與 Agent Client Protocol）。
### 簡單來說：MCP 是「AI 接工具」，ACP 是「AI 接 AI / 接編輯器 / 接結帳系統」。

### 1. MCP vs. 三種常見的 ACP

| 協定名稱 | 全名與主導者 | 核心定位 | 溝通對象 |
| ---- | ---- | ---- | ---- |
| MCP	| Model Context Protocol（Anthropic 提出） | 讓大型語言模型安全、統一地存取外部資料庫、API 與本地工具。 | AI 模型 ↔ 外部工具/資料 |
| ACP（代理互通） | Agent Communication Protocol（IBM 提出，現已併入 Linux 基金會 A2A 生態） | 讓不同框架或團隊開發的多個 AI 代理（Agent）互相溝通、委派任務與回報進度。 | 	AI 代理 ↔ 另一個 AI 代理 |
| ACP（編輯器整合） | Agent Client Protocol（Zed 等開發工具陣營推動） | 讓程式碼編輯器（IDE）與 AI 寫程式代理之間建立標準通訊（傳送檔案差異、執行權限請求等）。 | IDE 編輯器 ↔ 程式開發 AI 代理 |
| ACP（代理商務） | Agentic Commerce Protocol（OpenAI 與 Stripe 推出） | 讓 AI 助理在對話中直接幫使用者建立購物車、驗證身分並完成付款結帳。	| AI 購物代理 ↔ 電商結帳系統 |

### 2. 兩者如何搭配運作？（互補而非取代）

在實際架構中，MCP 與 ACP 通常是上下游互補的關係：
* 開發者工具場景（IDE + Agent Client Protocol + MCP）：你在編輯器裡請 AI 修改專案程式碼時，編輯器透過 ACP（Agent Client Protocol） 把你的指令與進度同步給 AI 代理；而這個 AI 代理在執行任務時，則透過 MCP 去讀取本地資料庫、查詢 API 文件或執行終端機工具。
* 多代理協作場景（Agent Communication Protocol + MCP）：一個負責規劃的「主控 Agent」透過 ACP（Agent Communication Protocol） 將子任務分派給「資料分析 Agent」；而「資料分析 Agent」再透過 MCP 連進公司的 SQL 資料庫撈取數據。