# Imatest 影像品質測試項目與數據說明書

影像品質是一個整體大於部分總和的概念，但若目標是產出最高品質的影像，系統中的每一個影像品質因子（Image Quality Factors，又稱關鍵績效指標 Key Performance Indicators，簡稱 KPIs）都至關重要。本說明書依據 Imatest 官方技術文件《Image Quality Factors (Key Performance Indicators)》編製，系統性整理 Imatest 支援的各項測試項目、對應測試圖卡（Charts）、分析軟體模組（Modules），以及各項量測數據的物理意義與判讀準則，作為影像品質測試工程師規劃實驗室量測與解析測試報告的參考基準。

---

## 1. 影像品質量測架構與三大影響層級

在解讀任何 Imatest 測試數據前，測試人員必須先釐清量測結果究竟反映的是光學硬體、感光元件，還是軟體演算法的表現。根據 Imatest 官方文件，影像品質的量測結果主要受三個系統層級的交互影響，不同層級的數據具備截然不同的客觀評價標準。

### 1.1 鏡頭（Lens）

Imatest 無法單獨對鏡頭進行獨立量測，因為所有影像都必須經過感光元件擷取才能進入軟體分析。然而，只要在單一機身上維持一致的影像處理設定，即可透過 Imatest 有效比較不同鏡頭之間的光學性能差異。

### 1.2 感測器（Sensor）與 RAW 原始影像

若系統能提供未經處理或僅經最低限度處理的 RAW 影像，Imatest 便能直接量測「鏡頭加上感測器」的綜合硬體性能。在此階段可量測的核心指標包含銳利度（Sharpness）、畸變（Distortion）、邊緣暗角（Vignetting）、橫向色差（Lateral Chromatic Aberration）、雜訊（Noise）以及動態範圍（Dynamic Range）。由於尚未經過非線性演算法修飾，這類 RAW 階段的量測數據大多能明確區分為「優異」或「不良」。

### 1.3 影像處理管線（Image Processing Pipeline）

一般相機輸出的 JPEG 影像皆經過完整的影像處理管線，通常包含去馬賽克（Demosaicing）、色彩校正（Color Correction）、白平衡（White Balance）、Gamma 與調性響應曲線（Tonal Response Curves）套用、銳化（Sharpening）以及降噪（Noise Reduction）。使用者亦可透過 Imatest 的 **Image Processing** 模組模擬這些處理流程，並將其輸出與經過最低限度轉換的 RAW 影像進行對比。

然而，影像處理管線對主觀視覺品質的影響高度取決於拍攝場景與應用目的，因此很難單純用「好」或「壞」來評斷，解讀 Imatest 數據時必須格外謹慎：

* **對比度與亮部裁剪的權衡**：在視覺品質評估測試中，高對比度的影像往往獲得較高評價，但在高反差（如強光照射）的場景中，過高的對比度容易導致亮部細節遺失或過曝裁剪（Clipping）。透過在調性響應曲線中加入「肩部（Shoulders）」平緩過渡，可有效緩解此問題，相關數據可由 **Color/Tone Interactive**、**Color/Tone Auto** 與 **Stepchart** 模組量測。
* **色彩準確度與視覺偏好**：多數消費者認為完全準確的色彩顯得平淡，因此相機製造商常透過提高色度（Chroma）等方式「增強」色彩表現，相關色彩偏移與飽和度數據可透過 **Color/Tone Interactive**、**Color/Tone Auto** 與 **Colorcheck** 模組檢視。
* **降噪處理與紋理流失**：消費者普遍不喜歡充滿雜訊的影像，但軟體降噪（通常在缺乏高對比特徵的平坦區域進行低通濾波）會抹除細微紋理，造成人物皮膚呈現宛如卡通般的「塑膠感（Plastic appearance）」。此類非線性處理造成的細節損失，需透過 **Log F-Contrast** 與 **Random/Dead Leaves** 模組進行檢測。

---

## 2. Imatest 測試項目、圖卡與軟體模組總覽

為協助測試人員快速對應測試目標與所需工具，下表完整彙整 Imatest 針對相機、鏡頭及列印品質所定義的關鍵績效指標（KPIs）、建議使用的測試圖卡、對應分析模組以及版本授權與圖卡取得上的注意事項。

| 測試項目 (KPI) | 對應測試圖卡 (Chart) | Imatest 分析模組 (Module) | 實務備註與版本限制 |
| :--- | :--- | :--- | :--- |
| **銳利度 (Sharpness / MTF)** | 斜邊圖卡 (Slanted-edge)、ISO 12233:2000 / 2014 | SFR、Rescharts | 可透過 Test Charts 模組自印斜邊，或向 Imatest Store 購買標準圖卡。 |
| **銳利度 (自動化多合一)** | SFRplus、eSFR ISO、SFRreg、Checkerboard | SFRplus、eSFR ISO、SFRreg、Checkerboard | 高度自動化，單次分析可同時取得多項影像品質因子。 |
| **銳利度 (替代圖案)** | Star、Spilled Coins、Wedge、Log Frequency、Log F-Contrast | Rescharts、Star、Log F-C、Random、Wedge | 包含互動式與固定式模組，各圖案對相機訊號處理的反應各異。 |
| **紋理細節 (Texture detail)** | Log F-Contrast、Spilled Coins (Dead Leaves) | Log F-Contrast、Random/Dead Leaves | 專門評估低對比細微紋理在降噪後的保留程度。 |
| **雜訊 (Noise)** | 灰階導表 (Step charts)、X-Rite ColorChecker (24 色塊) | Stepchart、Color/Tone Interactive、Color/Tone Auto、Colorcheck | 可提供極為詳盡的雜訊數據與各階調訊噪比。 |
| **雜訊 (多合一與RAW)** | SFRplus、eSFR ISO、各類灰階與色彩圖卡 | SFRplus、eSFR ISO、Color/Tone Interactive | SFRplus 建議使用 4:1 低對比圖卡；Color/Tone Interactive 支援感測器原始雜訊 (Raw noise) 量測。 |
| **資訊容量 (Information capacity)** | 西門子星圖 (Siemens star)、所有斜邊圖卡 | Star、SFR、SFRplus、eSFR ISO、SFRreg、Checkerboard | 結合銳利度、雜訊與偽影的綜合指標，於同一位置量測訊號與雜訊。 |
| **調性響應與對比 (Tonal response)** | 反射式/透射式灰階導表、ColorChecker、ColorChecker SG、IT8.7 | Color/Tone Interactive、Color/Tone Auto、Stepchart | Color/Tone Interactive 與 Auto 模組通用性最高，為官方推薦首選。 |
| **調性響應 (多合一)** | ISO 12233:2014 E-SFR、SFRplus | eSFR ISO、SFRplus | 可於量測解析度的同時取得調性響應數據。 |
| **動態範圍 (Dynamic range)** | 線性/多排灰階導表（以透射式為主，含 Imatest 36-Patch DR 圖卡） | Color/Tone Interactive、Color/Tone Auto、Stepchart | 動態範圍量測建議優先採用透射式圖卡以涵蓋足夠密度範圍。 |
| **動態範圍 (多曝光與自動化)** | 反射式灰階導表（多組曝光）、ISO 12233:2014 E-SFR | Dynamic Range、eSFR ISO | Dynamic Range 為後處理模組，可合併多張不同曝光影像；eSFR ISO 可量測 ISO 15739 DR。 |
| **曝光準確度 (Exposure accuracy)** | 反射式灰階導表、X-Rite ColorChecker | Color/Tone Interactive、Color/Tone Auto、Stepchart、Colorcheck | 評估實際曝光與目標灰階或標準色塊的偏差。 |
| **ISO 靈敏度 (ISO Sensitivity)** | 灰階導表、各類色彩圖卡、SFRplus、X-Rite ColorChecker | Stepchart、Color/Tone Interactive、Color/Tone Auto、SFRplus、Colorcheck | 與曝光指數 (Exposure Index) 密切相關，輸入入射光強度 (lux) 即可顯示兩項 ISO 靈敏度數值。 |
| **色彩準確度 (Color accuracy)** | X-Rite ColorChecker (24 色塊)、IT8.7、ColorChecker SG、$m \times n$ 網格 | Color/Tone Interactive、Color/Tone Auto、Colorcheck | ColorChecker SG 與部分進階功能僅限 Imatest Master 版本（Studio 版不支援）。 |
| **色彩準確度 (多合一)** | SFRplus、eSFR ISO 多功能圖卡 | SFRplus、eSFR ISO | 搭配 $L^*a^*b^*$ 參考數值檔使用可獲得最佳準確度。 |
| **鏡頭畸變 (Lens distortion)** | 正方形/矩形網格、棋盤格 (Checkerboard)、Dot pattern | Distortion、Checkerboard、Dot Pattern | 網格可由 Test Charts 列印或透過 Screen Patterns 顯示於 LCD 螢幕。 |
| **鏡頭畸變 (多合一)** | SFRplus、ISO 12233:2014 E-SFR | SFRplus、eSFR ISO | 結果顯示於 Image & Geometry 介面中。 |
| **周邊失光與暗角 (Light falloff)** | 均勻照明的平坦表面 (Flat field) | Light Falloff (Flatfield) | 可使用 Screen Patterns 顯示於平面螢幕，建議搭配乳白擴散玻璃 (Opal diffusing glass)。 |
| **感測器缺陷 (Blemishes)** | 均勻照明的平坦表面 (Flat field) | Blemish (Flatfield Blemish Detect) | 僅限 Imatest Master 版本（Studio 版不支援）；可搭配螢幕與乳白擴散玻璃。 |
| **橫向色差 (LCA)** | 斜邊圖卡、ISO 12233、SFRplus、eSFR ISO、Checkerboard、Dot pattern | SFR、SFRplus、eSFR ISO、SFRreg、Checkerboard、Dot Pattern | 可透過 Test Charts 自印，但官方建議直接購買標準圖卡以確保品質。 |
| **雜散光/眩光 (Veiling glare)** | 反射式 Q-13 / Q-14 導表、帶「黑洞」的白板 (ISO 18844) | Stepchart、Flatfield (ISO 18844 量測) | 僅限 Imatest Master 版本（Studio 版不支援）。 |
| **色彩摩爾紋 (Color moiré)** | ISO 12233:2000 與 eSFR ISO 中的雙曲線楔形圖 (Wedges) | eSFR ISO、Wedge | Imatest 5.2 起新增量化指標；Log F-Contrast 可觀察但無法直接量化。 |
| **軟體偽影 (Software artifacts)** | Log F-Contrast、任意影像 | Log F-Contrast、SSIM | 僅限 Imatest Master 版本；可透過 Image Processing 模組模擬偽影。 |
| **列印最大黑度 (Print Dmax) 與色域** | 自訂列印測試圖卡（經校正之平台掃描器掃描） | Print Test | Imatest 中已棄用 (Deprecated)，官方建議改用 Gamutvision 軟體提取 ICC 設定檔屬性。 |

上述總表揭示了 Imatest 測試設計的核心邏輯：單一指標的深度診斷通常依賴專用圖卡（如透射式 36 階導表或獨立平場光源），而產線或快速評估則可透過 **SFRplus** 與 **eSFR ISO** 這類整合型圖卡在單次拍攝中同步取得多維度數據。以下各節將針對每項測試的量測原理、數據定義與判讀重點進行詳細說明。

---

## 3. 空間解析力與紋理細節測試指標

空間解析力決定了影像系統所能傳遞的細節程度，是評估相機與鏡頭品質最核心的指標。在現代數位成像系統中，單純觀察高對比邊緣的銳利度已不足以代表真實畫質，必須同時結合低對比紋理的保留能力進行綜合評估。

### 3.1 銳利度（Sharpness / MTF）

銳利度被視為單一最重要的影像品質因子，直接決定影像能呈現多少細節。裝置或系統的銳利度係以 **空間頻率響應（Spatial Frequency Response, SFR）** 來衡量，亦稱為 **調制轉換函數（Modulation Transfer Function, MTF）**。

* **核心數據定義**：MTF 定義為在特定空間頻率（單位為每單位距離的週期數 cycles 或線對數 line pairs）下，影像對比度相對於低頻基準對比度的比值。其中，**50% MTF 對應的空間頻率（MTF50）** 與人眼主觀感知的銳利度具有高度相關性，遠優於過去僅標示細節完全消失點的「極限解析度（Vanishing resolution）」。
* **感知銳利度指標**：針對列印輸出或顯示螢幕的視覺銳利度，Imatest 提供 **主觀品質因子（Subjective Quality Factor, SQF）** 與 **Acutance** 指標，這些數據是將 MTF 曲線結合人眼對比敏感度函數（Contrast Sensitivity Function, CSF）與實際觀看條件計算而得。
* **主要量測方式與圖卡**：Imatest 最主要的銳利度測試採用斜邊法（Slanted-edge），支援模組包含 **SFR**、**Rescharts (Slanted-edge SFR)**，以及四種高度自動化的模組：**SFRplus**、**eSFR ISO**、**SFRreg** 與 **Checkerboard**。
* **替代量測圖案**：針對不同相機訊號處理（銳化與降噪）的敏感度差異，Imatest 亦支援多種替代圖卡（均需佔用較多畫面空間）：
  * **Log Frequency**：採用頻率呈對數遞增的正弦圖案，作為斜邊法結果的交叉驗證，方法較直接但精度略低。
  * **Log F-Contrast**：極佳的工具，專門用於檢視軟體降噪造成的細節流失。
  * **Star Chart（西門子星圖）**：多方向的正弦波輻射圖案，能同時評估各方向的解析力。
  * **Random / Dead Leaves**：專門用於量測紋理銳利度。
* **影響因素與過度銳化風險**：系統銳利度受鏡頭（設計與製造品質、視場位置、光圈大小、變焦焦距）、感測器（畫素數量、低通/抗混疊濾波器）與訊號處理影響；外拍時則受相機震動、對焦準確度與大氣擾動（熱效應與氣溶膠）影響。雖然後製銳化可恢復部分損失的銳利度，但當 MTF 低於約 **10%** 時便無法恢復細節；此外，過度銳化（常見於小型數位相機與手機）會在高對比邊界周圍產生明顯的「光暈（Halos）」，在放大檢視時嚴重破壞畫質。

### 3.2 紋理細節（Texture Detail）

許多消費級相機（特別是採用小尺寸感測器或微小畫素的行動裝置與輕便相機）會針對影像平面進行非均勻的訊號處理：在高對比邊緣進行強烈銳化，但在缺乏明顯邊緣的區域卻施加強力的低通濾波降噪。這會導致相機在傳統斜邊測試中獲得極高分數，但實際拍攝風景或人像時，樹叢、毛髮或皮膚的細微紋理卻完全流失。

* **Log F-Contrast 模組**：透過同時變化空間頻率（水平軸呈對數變化）與對比度（垂直軸呈對數變化）的圖卡，精確量化圖案對比度與紋理損失之間的關係。
* **Random / Dead Leaves 模組**：支援兩種圖卡類型。「尺度不變隨機圖案（Scale-invariant random pattern）」會將銳化降至最低並將降噪效應最大化；而「枯葉圖（Dead Leaves）」則更貼近真實世界的自然影像特徵，並受到 **I3A/IEEE 1858 手機影像品質工作組（CPIQ）** 的高度重視。Imatest 推出的 **Spilled Coins（落幣圖 / Dead Leaves）** 圖卡，在量測準確度上相較傳統枯葉圖具備顯著優勢。

---

## 4. 雜訊、調性響應、動態範圍與資訊容量指標

感測器的光電轉換特性與訊噪表現構成了影像品質的物理基礎。在 Imatest 中，雜訊、動態範圍與資訊容量並非孤立指標，而是彼此緊密連動：高雜訊會直接壓縮可用動態範圍，並降低系統所能傳遞的資訊總量。

### 4.1 雜訊（Noise）

雜訊是指影像密度的隨機變化，在傳統底片上表現為顆粒感，在數位影像中則表現為畫素階調的隨機跳動，其物理根源來自光子的量子特性與感光元件及放大器內部的熱能擾動。

* **主要量測模組與數據**：**Color/Tone Interactive**、**Color/Tone Auto** 與 **Stepchart** 能產出最詳盡的雜訊分析報告；**Colorcheck**、**SFR**、**SFRplus**、**eSFR ISO** 與 **Flatfield** 亦具備雜訊量測功能。其中，**ISO 15739 視覺雜訊（Visual Noise）** 結合雜訊頻譜、人眼視覺系統模型與觀看條件，用以評估人眼實際感受到的雜訊強度；而 **Color/Tone Interactive** 更能直接針對大面積色塊量測感測器原始雜訊（Raw noise）。
* **硬體與演算法影響**：雜訊強度與畫素尺寸高度相關。具備至少 4 微米平方（4 microns square）畫素的數位單眼相機（DSLR）雜訊極低；但微型感測器的輕便相機與手機在高 ISO 感光度或微光環境下，雜訊會顯著惡化。軟體降噪雖能透過平滑低對比區域來降低雜訊可見度，卻會犧牲細微紋理——**Random / Dead Leaves** 圖案正代表降噪效應最強的極端情境，與傾向最大化銳化、最小化降噪的 **斜邊（Slanted-edge）** 測試形成對比。

### 4.2 資訊容量與資訊指標（Information Capacity & Metrics）

**夏農資訊容量（Shannon Information Capacity）** 是一項強大的系統綜合評價指標（Figure of merit），它將銳利度、雜訊、對比度以及多種影像退化效應（包含混疊 Aliasing、資料壓縮與過曝裁剪 Clipping）整合為單一量化基準。

* **量測方式與單位**：可透過 **Siemens star（西門子星圖）** 或任何 **斜邊圖卡**（執行資訊指標測試時，建議圖卡對比度為 **4:1**）進行量測，單位為 **bits per pixel（每畫素位元數）** 或整張影像的總位元數。由於該方法在完全相同的空間位置同步量測訊號與雜訊，因此能大幅降低雙邊濾波（Bilateral filtering）等非均勻影像處理帶來的量測誤差。
* **衍生資訊指標**：Imatest 亦可從斜邊影像中計算多項原用於醫學影像領域的進階指標，包含 **雜訊功率譜（Noise Power Spectrum, NPS）**、**雜訊等效量子數（Noise Equivalent Quanta, NEQ）**、**SNRi**、**邊緣定位標準差（Edge location $\sigma$）** 以及 **物體可見度（Object visibility，例如測試邊長為 1、2、3、4、7、10、14 畫素且麥可遜對比度分別為 0.6、0.3、0.15 的方形目標）**。其中 SNRi 與 Edge location $\sigma$ 對於預測機器視覺與人工智慧（AI）系統的辨識效能極具價值。

### 4.3 調性響應與對比度（Tonal Response & Contrast）

調性響應描述入射光強度與輸出畫素階調之間的對應關係，而 **對比度（Contrast，亦稱 Gamma）** 則是對數調性響應曲線（Log pixel level vs. Log exposure）扣除最亮與最暗兩端區域後的平均斜率。

* **量測模組與圖卡**：可使用 **Color/Tone Interactive**、**Color/Tone Auto**、**Stepchart**、**Colorcheck** 搭配灰階導表或含灰階的色彩圖卡進行量測，亦可透過 **SFRplus** 與 **eSFR ISO** 同步取得。
* **數據判讀原則**：過高的對比度雖然在視覺上較討喜，但容易在顯示時造成亮部或暗部裁剪（Clipping）。許多消費級相機會在亮部區段設計「肩部（Shoulder）」——即斜率逐漸趨緩的曲線區段，藉由犧牲部分技術上的線性準確度來減少刺眼的亮部過曝，提升畫面觀感。因此調性響應並沒有絕對的「好」或「壞」，需視應用目標而定。

### 4.4 動態範圍（Dynamic Range, DR）

動態範圍定義為相機在維持良好對比度與訊噪比（SNR）的前提下，所能捕捉的最亮與最暗光線強度範圍。

* **量測單位**：常用單位包含 **f-stops**、**EV（曝光值）**、**zones（曝光量兩倍為一區）**、**dB（分貝）** 或 **OD（光學密度單位）**。Imatest 報告可同時顯示在不同品質門檻（SNR 水準）下的動態範圍數值。
* **圖卡與模組選用**：通常使用 **Color/Tone Interactive**、**Color/Tone Auto** 或 **Stepchart** 搭配最大密度範圍至少達 **3**（相當於 **10 f-stops**）的透射式灰階導表（例如 **Imatest 36-Patch Dynamic Range chart**）。若僅有反射式導表，則可透過 **Dynamic Range** 後處理模組結合多組不同曝光條件的拍攝影像進行計算；**eSFR ISO** 模組則支援自動化量測 **ISO 15739 DR**。
* **物理限制與測試規範**：動態範圍與感測器畫素尺寸（決定單一畫素可儲存的電子數量）高度相關，測試時應固定在相機的 **最低 ISO 感光度（Exposure Index）** 下進行。實務上，鏡頭內部的雜散光與眩光（Veiling glare）會使影像產生霧化並遮蔽暗部細節，成為限制相機真實動態範圍的主因；針對採用色調映射（Tone mapping，可透過 **Image Processing** 模組模擬）的 HDR 影像，建議使用 **Contrast Resolution** 圖卡與模組，以在存在眩光的環境下測得真實的動態範圍。此外，由於反射式印刷介質的最大動態範圍僅約 100:1（略高於 6 f-stops，極限約 200:1），遠低於現代相機超過 1000:1（10 f-stops）的能力，這也是動態範圍測試強烈建議採用透射式圖卡的原因。

### 4.5 曝光準確度與 ISO 靈敏度（Exposure Accuracy & ISO Sensitivity）

曝光準確度可透過 **Color/Tone Interactive**、**Color/Tone Auto**、**Stepchart** 與 **Colorcheck** 模組搭配反射式灰階導表或 ColorChecker 進行量測。針對與曝光指數（Exposure Index）密切相關的 **ISO 靈敏度**，只要在 **Stepchart**、**Color/Tone**、**Colorcheck** 或 **SFRplus** 等模組中輸入實際的入射光照度數值（單位為 **lux**），軟體即會自動計算並顯示兩項 ISO 靈敏度量測數據。

---

## 5. 色彩表現、幾何光學與感測器物理缺陷指標

除了亮度與細節解析力外，色彩還原的忠實度、鏡頭光學幾何誤差以及感測器表面的物理瑕疵，同樣決定了成像系統在專業檢驗與消費應用中的可用性。

### 5.1 色彩準確度與視覺吸引力（Color Accuracy vs. Appeal）

色彩準確度是一項重要但具備雙重標準的指標：在醫療與科學技術攝影中，精確還原真實色彩至關重要；但在一般消費性攝影中，觀賞者往往偏好針對「記憶色（Memory colors）」（如樹葉、天空與膚色）提高飽和度，認為完全準確的色彩過於平淡。

* **量測內容與模組**：**Color/Tone Interactive**、**Color/Tone Auto** 與 **Colorcheck** 可量測相機的色彩偏移（Color shifts）、飽和度與白平衡有效性，並提供色差數據及計算 **色彩校正矩陣（Color Correction Matrix, CCM）**。若使用 **SFRplus** 或 **eSFR ISO**，搭配 $L^*a^*b^*$ 參考檔案可獲得最佳色彩分析結果。
* **影響因素**：色彩表現受感測器 Bayer 色彩濾光陣列、相機或 RAW 轉檔軟體的訊號處理與白平衡演算法影響；此外，鏡頭眩光（Veiling glare）會顯著降低影像的色彩飽和度。

### 5.2 鏡頭幾何畸變（Lens / Optical Distortion）

鏡頭畸變是一種光學像差，會導致真實世界中的直線在影像邊緣呈現彎曲（如桶狀或枕狀變形），對建築攝影與攝影測量（Photogrammetry）影響甚鉅。其最簡化的數學近似為三階多項式模型（3rd order equation）。

* **量測工具**：可利用 **Distortion** 模組搭配網格或棋盤格圖卡（可自印或使用 **Screen Patterns** 顯示於 LCD 螢幕），或利用 **SFRplus**、**eSFR ISO**、**Checkerboard**（顯示於 Image & Geometry 介面）與 **Dot Pattern** 模組進行自動化量測。

### 5.3 周邊失光與不均勻性（Light Falloff, Vignetting & Nonuniformities）

此項目用於評估畫面中心至邊緣的亮度衰減（暗角）與光照不均勻現象。測試時需拍攝均勻照明的平坦表面（Flat field），亦可透過 **Screen Patterns** 在平面顯示器上呈現均勻畫面並建議搭配乳白擴散玻璃（Opal diffusing glass），再交由 **Light Falloff (Flatfield)** 模組分析。

### 5.4 可見感測器缺陷（Blemishes）

Blemishes 指影像中因感測器像素缺陷，或感測器前方濾光片（如 Bayer、抗混疊或紅外線濾光片）表面附著灰塵所產生的可見斑點，是產線製造品管極為重視的項目。測試時需拍攝均勻照明的平坦表面（Flat field），亦可透過 **Screen Patterns** 在平面顯示器上呈現均勻畫面並搭配乳白擴散玻璃（Opal diffusing glass）進行拍攝。

* **量測模組與人眼視覺過濾**：由 Imatest Master 專屬的 **Flatfield Blemish Detect** 模組量測。該模組採用近似於人眼視覺系統對比敏感度函數（CSF）的濾波器來過濾影像；只要參數設定得宜，系統便能精準標記人眼可見的瑕疵，同時忽略低於視覺閾值的微小缺陷，進而顯著提升工廠的生產良率。

### 5.5 橫向色差（Lateral Chromatic Aberration, LCA）

橫向色差（俗稱「紫邊」或 Color fringing）是一種鏡頭像差，導因於不同波長的色光無法聚焦在距離影像中心相同的位置上，在畫面角落處最為明顯。

* **量測方式與特性**：**SFR**、**SFRplus**、**eSFR ISO**、**SFRreg** 與 **Checkerboard** 模組主要利用影像邊界附近的切線方向斜邊進行量測；**Dot Pattern** 模組則使用點陣網格執行符合 **I3A CPIQ** 標準的 LCA 量測。LCA 在非對稱結構的鏡頭（如超廣角、望遠及變焦鏡頭）中最為嚴重，且極易受去馬賽克演算法影響；在去馬賽克「之前」可透過軟體完整校正，但「之後」僅能進行部分修正。

### 5.6 雜散光與眩光（Veiling Glare / Lens Flare）

Veiling glare 是指光線在鏡頭鏡片組與鏡筒內壁之間發生反射所產生的雜散光。它會導致影像整體霧化（喪失暗部細節與色彩飽和度）並產生「鬼影（Ghost images）」，也是限制相機實際動態範圍的主要元兇。

* **量測標準與模組**：Imatest Master 支援使用 **Stepchart** 模組搭配反射式 Q-13/Q-14 導表，或使用 **Flatfield** 模組搭配附有「黑洞（Black hole）」的純白圖卡執行符合 **ISO 18844** 標準的量測（此方法主要預測整體眩光嚴重度，不針對單一鬼影進行細節量測）。若需評估存在眩光干擾下的真實動態範圍，則應使用 **Contrast Resolution** 圖卡與模組。

### 5.7 色彩摩爾紋（Color Moiré / Aliasing）

當採用 Bayer 色彩濾光陣列的感光元件拍攝高空間頻率的重複圖案（如織品紋理或柵欄）時，若影像能量超過 **奈奎斯特頻率（Nyquist frequency）** 便會發生混疊（Aliasing），進而在畫面上產生異常的彩色條紋，即為色彩摩爾紋。此現象在最銳利的鏡頭上最容易出現，並受感測器抗混疊（低通）濾波器與去馬賽克演算法影響。

* **量化指標與計算公式**：可透過 **eSFR ISO** 與 **Wedge** 模組量測 ISO 12233:2000 或 eSFR ISO 圖卡上的雙曲線楔形圖（Hyperbolic wedges）；此外，在 **Log F-Contrast** 圖卡中雖可肉眼觀察到摩爾紋，但無法直接量化。自 Imatest 5.2 版本起，系統於楔形圖內部新增了一項色彩摩爾紋量化指標，定義為 CIELAB 色度平均值之最大值：

$$C^* = \sqrt{a^{*2} + b^{*2}}$$

此外，混疊對整體影像品質的負面影響，亦可透過 **Shannon information capacity** 的計算一併納入評估。

---

## 6. 動態對焦、軟體偽影、壓縮損失與列印指標

除了靜態單張影像的基礎光學與感測器表現，實際影像系統還必須面對對焦距離變化、後端演算法失真以及檔案壓縮傳輸帶來的畫質損耗。

### 6.1 對焦、失焦與距離效應（Focus, Defocus & Distance Effects）

當鏡頭處於失焦狀態，或在未改變對焦設定的情況下改變被攝物體距離時，會產生多項重要的光學變化。量測這類效應需要擷取多張不同拍攝距離（官方建議做法）或不同對焦設定（實務上較難具備高重複性）的影像進行比較分析。

### 6.2 軟體偽影（Software Artifacts）

影像處理軟體（特別是在 RAW 轉檔過程中執行的操作）容易引入明顯的視覺偽影，例如過度銳化產生的「光暈」，以及非線性、非均勻訊號處理（最常見為雙邊濾波 Bilateral filtering）造成的低對比細微紋理流失（例如人物皮膚呈現塑膠感）。這類處理雖然常能拉高傳統測量的銳利度分數，卻會損害主觀視覺品質。

* **量測與模擬模組**：此類細節流失可透過 Imatest Master 的 **Log F-Contrast** 模組，以及 **Random / Dead Leaves** 模組進行觀測與量化；亦可透過 **Image Processing** 模組模擬雙邊濾波的效應。至於去馬賽克混疊、資料壓縮與亮部裁剪等各類偽影的綜合影響，則可利用 **Star** 模組計算 **Shannon information capacity** 加以量化。

### 6.3 資料壓縮與傳輸損失（Data Compression & Transmission Losses）

影像壓縮（例如低品質的 JPEG 編碼）與傳輸過程會造成色階斷層（Banding）、低對比細節流失以及邊緣周圍出現「波浪狀（Waviness）」失真。

* **SSIM 結構相似性量測**：Imatest Master 的 **SSIM** 模組（以及 **Image Processing** 模組內建的 SSIM 計算功能）可針對兩張源自同一拍攝且具備相同畫素尺寸的影像（處理後影像 vs. 參考影像）進行精細比對，藉此量化壓縮或傳輸導致的畫質退化；該模組支援任何任意影像，包含各類 Imatest 測試圖卡。
* **其他輔助評估**：低對比細節的壓縮損失亦可透過 **Log F-Contrast** 與 **Random / Dead Leaves** 模組分析；而 **Star** 模組的資訊容量量測亦曾被用於比較 JPEG 與 JPEG 2000 之間的壓縮品質差異。

### 6.4 列印品質指標（已棄用：Print Dmax 與 Print Color Gamut）

針對印表機、墨水與紙張組合的列印品質評估，Imatest 過去提供 **Print Test** 模組搭配校正後的平台掃描器與灰階導表進行量測，但這些功能在 Imatest 中已標記為棄用（Deprecated），官方建議改用 **Gamutvision** 軟體直接從 ICC 設定檔中提取屬性：

* **Print Dmax（最大黑度）**：衡量列印組合所能再現的最深黑色調，計算公式為 $D_{max} = -\log_{10}(\text{minimum print reflectivity})$。Dmax 不佳會使列印成品顯得蒼白無力；一般而言，霧面紙（Matte）達到 **1.7**、亮面/半亮面/珍珠面紙（Glossy, semigloss, luster）達到 **2.0** 即屬優異水準，而使用 Epson Ultrachrome K3 搭配 Premium Luster 紙張甚至曾測得高達 **2.3** 的極致表現。
* **Print Color Gamut（列印色域）**：定義列印系統所能再現的色彩範圍。然而官方文件特別指出，色域的重要性有時被高估——人眼對列印品質的印象主要由膚色等低至中飽和度的「記憶色」主導，因此整體色彩響應（特別是低中飽和度色彩的準確度）比單純追求高飽和色域的極限更為重要。

---

## 7. 跨指標交互關係與測試實務判讀準則

綜觀 Imatest 的影像品質指標架構，單一數據的優異並不保證系統具備良好的實際成像表現。測試工程師在解讀報告與制定驗收標準時，應建立以下三項跨指標的系統性判讀準則：

1. **區分 RAW 與 JPEG 測試目的**：評估鏡頭與感測器物理極限（如真實 MTF、畸變、LCA、Raw 雜訊與動態範圍）時，應盡可能採用最低限度處理的 RAW 影像；評估終端產品視覺表現時，則必須將 ISP 演算法的副作用納入考量。
2. **建立成對的製衡指標**：切勿單獨以斜邊測試的 **MTF50** 作為畫質唯一標準，應搭配 **Spilled Coins / Dead Leaves** 或 **Log F-Contrast** 檢視降噪造成的紋理損失；同樣地，評估 **調性對比度（Gamma）** 時應同步檢查 **動態範圍** 與亮部裁剪狀況，避免為了追求高對比而犧牲動態範圍，並留意眩光對動態範圍與色彩飽和度的負面影響。
3. **善用整合型資訊指標**：對於機器視覺或需綜合評估銳利度、雜訊與偽影的複雜場景，可導入以 **Siemens star** 或 **4:1 斜邊** 量測的 **Shannon Information Capacity** 及 **SNRi**、**Edge location $\sigma$** 等資訊指標，確保量測結果能真實反映系統的資訊傳遞能力。
