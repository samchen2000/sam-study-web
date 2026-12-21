# SNR 參數原理

在影像光學（Imaging Optics）與感光元件（如 CMOS/CCD）中，訊雜比（Signal-to-Noise Ratio, SNR）是衡量影像純淨度與畫質的核心指標，代表「有效光訊號」與「背景雜訊」的強度比值。SNR 越高，代表影像越乾淨、雜訊越少。

## 一、 核心原理：訊號與雜訊從哪裡來？

當光子穿過光學鏡頭打在感光元件（Sensor）的像素上時，會透過光電效應轉換成電子（$e^{-}$）。在這個過程中，除了我們想要的「訊號」外，還會伴隨各種物理與電路「雜訊」。

![影像光學 SNR 核心原理：訊號與三大雜訊來源](../image/Study_note_image/SNR/01_snr_signal_and_noise_sources.jpg "影像光學 SNR 核心原理：訊號與三大雜訊來源")

### 1. 訊號（Signal, $S$）

由目標物體發出的光子，經鏡頭收集並由感光元件轉換成的光電子數量（單位通常為電子數 $e^{-}$）：

$$S = P \cdot QE \cdot t$$

- $P$：每秒到達單一像素的光子通量（Photons/sec，與光圈 F 值、鏡頭穿透率、光源亮度有關）。
- $QE$：量子效率（Quantum Efficiency，感光元件將光子轉為電子的比例）。
- $t$：曝光時間（Integration / Exposure Time）。

### 2. 三大主要雜訊來源（Noise, $N$）

在影像光學系統中，總雜訊通常由三種互不相關的隨機雜訊組成：

- **散粒雜訊（Shot Noise / Photon Noise, $\sigma_{\text{shot}}$）**：
  - 原理：光是由離散的光子組成，光子抵達感光元件的時間具有隨機性（符合卜瓦松分佈 Poisson Distribution）。即使在完全均勻的光源下，每個像素接收到的光子數仍會有微小起伏。
  - 特性：這是光學物理的極限，無法透過電路消除。其標準差等於訊號電子數的平方根：$\sigma_{\text{shot}} = \sqrt{S}$。
- **暗電流雜訊（Dark Current Noise, $\sigma_{\text{dark}}$）**：
  - 原理：即使在完全無光的環境下，感光元件因熱能激發仍會產生微小的漏電流（暗電流）。
  - 特性：與溫度及曝光時間成正比（溫度每升高約 6–8°C，暗電流會翻倍）。若暗電流產生的電子數為 $D \cdot t$（$D$ 為暗電流速率），其雜訊標準差為 $\sigma_{\text{dark}} = \sqrt{D \cdot t}$。
- **讀取雜訊（Read Noise, $\sigma_{\text{read}}$）**：
  - 原理：感光元件在將電子轉換為電壓、經過放大器與類比數位轉換器（ADC）讀出時，電路本身產生的熱雜訊與量化雜訊。
  - 特性：與曝光時間無關，是感光元件硬體設計的固有底噪（單位為 $e^{-}$ rms）。

## 二、 SNR 計算公式

由於上述三種雜訊在統計上是獨立的，總雜訊（Total Noise, $N_{\text{total}}$）為各雜訊變異數總和的平方根（均方根相加）：

$$N_{\text{total}} = \sqrt{\sigma_{\text{shot}}^{2} + \sigma_{\text{dark}}^{2} + \sigma_{\text{read}}^{2}} = \sqrt{S + D \cdot t + \sigma_{\text{read}}^{2}}$$

因此，影像光學中的 SNR 基本定義公式為：

$$\text{SNR} = \frac{S}{N_{\text{total}}} = \frac{P \cdot QE \cdot t}{\sqrt{P \cdot QE \cdot t + D \cdot t + \sigma_{\text{read}}^{2}}}$$

### 轉換為分貝（dB）單位

在光學工程與相機規格書（如 EMVA 1288 標準）中，SNR 常以分貝（dB）表示。因為光電子數代表「振幅 / 電荷量」而非功率，換算時需乘以 $20$：

$$\text{SNR}_{\text{dB}} = 20 \cdot \log_{10}(\text{SNR})$$

- $\text{SNR} = 1$（$0\text{ dB}$）：訊號與雜訊一樣強，影像幾乎無法辨識。
- $\text{SNR} = 10$（$20\text{ dB}$）：可勉強辨識輪廓，但顆粒感明顯（一般視為可接受的最低門檻）。
- $\text{SNR} = 100$（$40\text{ dB}$）：畫質極佳，肉眼幾乎察覺不到雜訊。

![SNR 分貝（dB）換算與影像畫質純淨度對照](../image/Study_note_image/SNR/02_snr_db_visual_comparison.jpg "SNR 分貝（dB）換算與影像畫質純淨度對照")

## 三、 不同光照條件下的計算簡化

在實際評估光學系統時，我們常根據環境亮度將公式簡化為兩種極端情況：

![不同光照條件下的 SNR 變化曲線（低照度 vs 高照度）](../image/Study_note_image/SNR/03_snr_illumination_regimes.jpg "不同光照條件下的 SNR 變化曲線（低照度 vs 高照度）")

| 光照環境 | 主導雜訊 | 簡化公式 | 物理意義與改善方式 |
| :--- | :--- | :--- | :--- |
| 高照度（明亮環境）（Shot Noise Limited） | 散粒雜訊 | 當 $S \gg D \cdot t + \sigma_{\text{read}}^{2}$ 時：<br>$\text{SNR} \approx \frac{S}{\sqrt{S}} = \sqrt{S}$ | SNR 受限於像素能容納的最大電子數（滿井容量 Full Well Capacity）。像素面積越大，上限越高。 |
| 低照度（微光環境）（Read Noise Limited） | 讀取雜訊 | 當 $\sigma_{\text{read}}^{2} \gg S + D \cdot t$ 時：<br>$\text{SNR} \approx \frac{S}{\sigma_{\text{read}}}$ | 訊號微弱，系統底噪成為瓶頸。需靠大光圈鏡頭、高 $QE$ 感光元件或低讀取雜訊的相機來提升。 |

## 四、 從「影像像素灰階值（DN）」反推實測 SNR

如果您手邊已經有一張拍攝好的照片，想在軟體（如 ImageJ、MATLAB 或 Python）中計算特定均勻區域（ROI）的實際 SNR，公式為：

$$\text{SNR}_{\text{image}} = \frac{\mu_{\text{signal}} - \mu_{\text{dark}}}{\sigma_{\text{signal}}}$$

- $\mu_{\text{signal}}$：目標均勻區域的平均像素灰階值（Mean Digital Number）。
- $\mu_{\text{dark}}$：蓋上鏡頭蓋拍攝的全黑影像（Dark Frame）平均灰階值（用來扣除 Black Level 偏壓）。
- $\sigma_{\text{signal}}$：該區域像素灰階值的標準差（Standard Deviation）。

> **註**：此處假設鏡頭照度完全均勻；若要排除鏡頭邊角暗角或光源不均帶來的空間雜訊（PRNU），實務上常將兩張相同條件拍攝的影像相減，再除以 $\sqrt{2}$ 來計算純時間雜訊。

## 五、 提升光學系統 SNR 的關鍵手段

![提升光學系統 SNR 的四大關鍵手段](../image/Study_note_image/SNR/04_snr_optical_improvement.jpg "提升光學系統 SNR 的四大關鍵手段")

1. **增大鏡頭光圈（降低 F-number）**：進光量與光圈值的平方成反比（$S \propto 1/F^{2}$），光圈大一級，訊號量翻倍。
2. **選用大像素尺寸（Pixel Pitch）的 Sensor**：像素面積越大，單一像素接收的光子越多（$S \propto \text{Area}$），滿井容量也越大。
3. **降低工作溫度**：在天文攝影或科學級相機（sCMOS / Cooled CCD）中，透過製冷（TEC）降低感光元件溫度，可大幅壓低暗電流雜訊（$D$）。
4. **像素合併（Pixel Binning）**：將相鄰的 $2 \times 2$ 個像素訊號合併為 $1$ 個大像素，訊號變為 $4$ 倍，散粒雜訊變為 $\sqrt{4} = 2$ 倍，可使整體 SNR 提升約 $2$ 倍（代價是空間解析度減半）。

---

# ISP 影像調校中的 R / G / B / Y-SNR 優化策略

在 ISP（Image Signal Processor）影像調校（Tuning）中，R-SNR、G-SNR、B-SNR 分別代表紅、綠、藍三個色彩通道的訊雜比，而 Y-SNR 則代表亮度（Luminance）通道的訊雜比。  
要在實驗室測試（如 Imatest 拍灰階卡）中有效拉高這四個數值，核心策略是「在訊號還原與降噪之間取得平衡，並優先處理 RAW 域與 YUV 域的雜訊源頭」。  
以下按照 ISP 處理管線（Pipeline）的先後順序，為您拆解具體的調校手段與對應影響的指標：

![ISP 影像管線各階段 R / G / B / Y-SNR 調校架構圖](../image/Study_note_image/SNR/05_isp_snr_tuning_pipeline.jpg "ISP 影像管線各階段 R / G / B / Y-SNR 調校架構圖")

## 一、 RAW 域處理（源頭抑制：同時提升 R / G / B / Y-SNR）

在影像進入色彩插值（Demosaic）之前，雜訊尚未被放大或擴散，這裡是提升所有通道 SNR 效率最高的地方。

### 1. 調整黑電平校正（BLC, Black Level Correction）

- 原理：BLC 決定了暗部的基準底線。如果 BLC 扣太少，暗部會有底噪殘留；如果 BLC 扣太多，會把暗部訊號截斷（Clipping），導致灰階色塊平均值 $S$ 下降，直接拉低 SNR。
- 調校做法：在全黑環境下（蓋鏡頭蓋）針對不同 ISO（Analog Gain）精準標定 BLC 值，確保黑塊的平均值貼近設計目標（例如 8-bit 下的 0~2），不要過度裁切。

### 2. RAW 域降噪（RawNR / Bayer Denoise / 2D-3DNR）

- 原理：在 Bayer Pattern 階段直接針對 R、Gr、Gb、B 像素進行空間域（2D）與時間域（3D）濾波。
- 調校做法：
  - 開啟並增強 3DNR（時域降噪）：若測試環境是靜態圖卡，拉高 3DNR 的混合權重（Blending Weight）與運動偵測門檻（Motion Threshold），能在完全不損失解析度（MTF）的情況下，大幅降低時間雜訊，讓 R/G/B/Y-SNR 同步飆升。
  - 調整 Raw 2DNR 強度：針對高增益（High Gain）場景，適度提高局部平滑濾波強度。

### 3. 壞點校正（DPC, Dead Pixel Correction）

- 原理：暗電流過高的熱像素（Hot Pixel）會形成極端亮點，大幅拉高該色塊的標準差 $\sigma$。
- 調校做法：在低照度高增益下，適度調嚴動態壞點偵測的門檻值，消除孤立的亮暗噪點。

## 二、 RGB 域處理（防止色彩雜訊放大：重點影響 R-SNR 與 B-SNR）

許多工程師在調校時會發現 G-SNR 很高，但 R-SNR 與 B-SNR 卻偏低，這通常是因為白平衡與色彩矩陣放大了紅藍通道的雜訊。

### 1. 自動白平衡（AWB）增益控制

- 原理：在低色溫（如 2800K 暖光）下，環境缺藍光，AWB 必須給 B 通道極高的數位增益（B-Gain）；在偏冷光下則會給高 R-Gain。增益會把訊號與雜訊等比例放大，但經過後續的伽瑪壓縮與飽和度拉伸後，雜訊會變得更明顯。
- 調校做法：檢查 AWB 曲線，避免在極端色溫下給予過度激進的 R/B Gain；或針對高 Gain 通道（如低色溫下的 B 通道）在 RawNR 階段設定獨立的、更強的降噪曲線。

### 2. 色彩校正矩陣（CCM, Color Correction Matrix）

- 原理：CCM 為了讓色彩鮮豔，對角線數值通常大於 1，非對角線為負值（例如：$R_{\text{out}} = 1.5 R_{\text{in}} - 0.3 G_{\text{in}} - 0.2 B_{\text{in}}$）。這會把 G 通道的雜訊混入 R 和 B 通道，導致雜訊變異數相加（$\sigma_{\text{out}}^{2} = 1.5^{2}\sigma_{R}^{2} + 0.3^{2}\sigma_{G}^{2} + 0.2^{2}\sigma_{B}^{2}$），大幅拉低 R-SNR 與 B-SNR。
- 調校做法：
  - 在低照度（高 ISO）場景下，啟用 CCM 隨增益衰減（CCM De-saturation），讓高 ISO 下的 CCM 矩陣逐步向單位矩陣（Identity Matrix）靠攏，犧牲一點色彩飽和度來換取 R/B-SNR 的大幅提升。

### 3. 伽瑪曲線（Gamma Curve）調整

- 原理：在 Imatest 的 Pixel SNR 計算中，暗部 Gamma 曲線拉得越陡（斜率越大），暗部色塊的標準差 $\sigma$ 就會被放得越大，導致暗部灰階的 Pixel SNR 看起來很差。
- 調校做法：在低照度或高雜訊場景下，適度壓低暗部 Gamma 曲線的斜率（Toe 區間放平），不要過度提亮死黑區域。

## 三、 YUV 域處理（精準分離調校：直接決定 Y-SNR 與 R/G/B-SNR）

影像轉入 YUV（或 YCbCr）空間後，亮度（Y）與色度（UV）分離，這也是最後衝刺 SNR 數據的關鍵階段。

### 1. 色度降噪（CNR / UV Denoise）—— 專攻 R-SNR 與 B-SNR

- 原理：RGB 與 YUV 轉換時，R 與 B 通道包含大量來自 U（Cb）與 V（Cr）的色度資訊。若色度雜訊（彩噪）高，轉回 RGB 後會直接導致 R-SNR 與 B-SNR 暴跌。
- 調校做法：大膽拉高 UV 通道的降噪半徑（Radius）與強度。因為人眼對色彩解析度不敏感，強力濾除 UV 雜訊幾乎不會影響邊緣銳利度（MTF），卻能讓 R-SNR 與 B-SNR 獲得顯著提升，同時改善 Visual SNR。

### 2. 亮度降噪（YNR / Luma Denoise）—— 專攻 Y-SNR

- 原理：YNR 直接平滑亮度通道的像素起伏，減少標準差 $\sigma_{Y}$。
- 調校做法：調整 YNR 的平坦區域（Flat Area）降噪權重。由於測試 SNR 是在均勻的「灰階色塊（平坦區）」內測量，只要提高平坦區的濾波強度，同時保護邊緣區域（Edge），就能在不影響解析度的前提下直接拉高 Y-SNR。

### 3. 銳化模組（Sharpening / EE, Edge Enhancement）—— 避免誤傷 SNR

- 原理：銳化模組如果門檻設太低，會把灰階色塊裡的微弱雜訊誤判為「紋理細節」並加以放大，導致所有通道的 SNR 瞬間暴跌。
- 調校做法：調高銳化模組中的 Coring（核心門檻 / 死區）或 Noise Threshold（雜訊抑制門檻），確保平坦的灰階色塊內完全不觸發銳化增益。

## 四、 ISP 調校總結速查表

| 目標提升指標 | 最直接有效的 ISP 模組 | 核心調整方向 | 常見副作用（需權衡） |
| :--- | :--- | :--- | :--- |
| 全通道同步提升（R, G, B, Y-SNR） | 3DNR（時域降噪）、RawNR（Bayer 降噪）、Sharpening Coring | 提高靜態時域混合權重；拉高銳化雜訊門檻（平坦區不銳化） | 3DNR 過強會導致動態物體拖影（Ghosting） |
| 專攻 Y-SNR（亮度純淨度） | YNR（亮度空間降噪）、Gamma 曲線 | 加強平坦區（Flat Area）亮度平滑；放緩暗部 Gamma 提亮斜率 | 過強會使畫面產生油畫感、細節塗抹 |
| 專攻 R-SNR & B-SNR（紅藍通道與彩噪） | CNR（色度降噪）、CCM（色彩校正矩陣） | 強力拉高 UV 通道濾波強度；高 ISO 下降低 CCM 色彩飽和度係數 | 過強會導致細小彩色物體溢色或色彩變淡 |
