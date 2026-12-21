# Python網路爬蟲與資料處理實作 上課課程內容與筆記
## 🌸 (新北) Python網路爬蟲與資料處理實作班第01期
## ✔️報名連結：https://ojt.wda.gov.tw/ClassSearch/Detail?OCID=173376&plantype=1
## ✔️上課日期：115/11/29 ~ 116/01/31
## ✔️上課時間：每週日09:00~12:00 ; 13:30~16:30
## ✔️上課地點：新北市板橋區文化路一段313號(致理科技大學-圖書館B1A電腦教室)

## 課程內容
| 上課日期 | 授課時間 | 時數 | 課程進度／內容 | 授課師資 |
| ---- | ---- | ---- | ---- | ---- |
| 115/11/29(星期日) | 09:00~12:00 | 3 | 認識Python與編譯環境、資料型態I（數值、字串） | 陳毅 |		
| 115/11/29(星期日)	| 13:30~16:30 | 3 | 資料型態II（清單、字典）、定型化內容產出實作 | 陳毅		
| 115/12/06(星期日)	| 09:00~12:00 | 3 | 布林值、條件判斷 | 陳毅		
| 115/12/06(星期日)	| 13:30~16:30 | 3 | 迴圈、函數、自製函數入門實作 | 陳毅		
| 115/12/13(星期日)	| 09:00~12:00 | 3 | Facebook API應用與資料庫架構 | 陳毅		
| 115/12/13(星期日)	| 13:30~16:30 | 3 | Facebook貼文爬蟲撰寫實務 | 陳毅		
| 115/12/20(星期日)	| 09:00~12:00 | 3 | Html語法與BeautifulSoup模組介紹 | 陳毅		
| 115/12/20(星期日)	| 13:30~16:30 | 3 | Python網頁爬蟲撰寫實務：以人力銀行職缺資料為例 | 陳毅		
| 116/01/10(星期日)	| 09:00~12:00 | 3 | Python+Excel網頁爬蟲人力銀行職缺清單自動報表製作 | 陳毅		
| 116/01/10(星期日)	| 13:30~16:30 | 3 | 人力銀行職缺資料清洗ETL與資料視覺化產出 | 陳毅		
| 116/01/17(星期日)	| 09:00~12:00 | 3 | Python程式語言撰寫實務：open,read,write,append,with基礎檔案操作與os模組練習 | 陳毅		
| 116/01/17(星期日)	| 13:30~16:30 | 3 | selenium介紹與基礎指令練習：以自動登入fb頁面為例 | 陳毅		
| 116/01/24(星期日)	| 09:00~12:00 | 3 | selenium爬蟲撰寫實務：以在職訓練網為例 | 陳毅		
| 116/01/24(星期日)	| 13:30~16:30 |	3 | selenium爬蟲撰寫實務：以在職訓練網為例 | 陳毅		
| 116/01/31(星期日)	| 09:00~12:00 |	3 | selenium爬蟲撰寫進階實務：從網站分析至圖片下載 | 陳毅		
| 116/01/31(星期日)	| 13:30~16:30 | 3 | selenium爬蟲撰寫進階實務：從網站分析至圖片下載 | 陳毅	

## 上課內容
### 第一周
### - 認識Python與編譯環境、資料型態I（數值、字串） 
### - 資料型態II（清單、字典）、定型化內容產出實作 
### 上課前學習
### 一、認識Python與編譯環境、資料型態I（數值、字串）
1. Python 編譯環境 : 
- 在開始寫程式前，需要了解 Python 的運作方式與撰寫工具。
    - 直譯式特性。 Python 透過直譯器逐行讀取並執行程式碼，不需要像傳統編譯語言那樣先耗時編譯整份檔案。程式執行時會自動判斷資料型態，讓語法保持簡短與高度彈性。
    - 雲端免安裝環境。 新手最推薦使用 Google Colab(https://colab.research.google.com/)，只要打開瀏覽器就能直接寫程式與執行，省去本機環境設定的麻煩。
    - 本機開發環境。 若要在電腦端長期開發，可先至 Python 官方網站(https://www.python.org/downloads/) 下載核心程式，再搭配 VS Code 編輯器或 Anaconda 套件管理工具來撰寫專案。
2. 資料型態I : 數值（Numeric）
- 數值型態專門用來儲存數字與進行數學計算，在宣告變數時不需要特別指定型別。
    - 整數（int）。 用來表示沒有小數點的正負整數與零，例如 10、-50 或 0。
    - 浮點數（float）。 用來表示帶有小數點的數值，例如 3.14、-0.5 或 2.0。
    - 布林值（bool）。 在 Python 中屬於整數的子類別，只有 True（真，等同於 1）與 False（假，等同於 0）兩種狀態，常用於邏輯判斷。
    - 常用算術運算子。 除了基本的加減乘除（+、-、*、/），Python 還支援取整數商數（//）、取餘數（%）以及次方運算（**）。
3. 資料型態 I ： 字串（String）
- 字串（str）用來處理文字與符號資訊，在 Python 中具備「不可變性」，建立後無法直接修改其中單一字元。
    - 建立方式。 文字內容必須使用成對的單引號（' '）或雙引號（" "）包起來，若為多行文字則可使用三個引號（""" """）。
    - 串接與重複。 使用加號（+）可以將兩個字串頭尾相連，使用乘號（*）則可以讓字串重複出現指定次數。
    - 索引與切片。 透過中括號 [] 可以取出特定位置的字元，且編號（索引值）固定從 0 開始計算。
4. 型態檢查與轉換
- 不同資料型態無法直接混合運算，例如將數字與字串相加會導致程式報錯。

| 內建函式 | 功能說明 | 使用範例 | 執行結果 |
| ---- | ---- | ---- | ---- |
| type() | 檢查資料目前的型態 | type(3.14) | <class 'float'> |
| int()	| 將浮點數或純數字字串轉為整數 | int("100") + 5	| 105 |
| float() | 將整數或數字字串轉為浮點數 | float("3.5") | 3.5 |
| str()	| 將數值轉為字串以便與文字串接 | "年齡：" + str(18) | "年齡：18" |

### 二、資料型態II（清單、字典）、定型化內容產出實作 
Python 的容器型別用來在單一變數中一次儲存多筆資料。 根據資料是否需要順序、能否修改以及是否允許重複，主要分為串列（list）、元組（tuple）、字典（dict）與集合（set）四種。
1. 在選擇要使用哪種容器前，可以先透過下表快速掌握它們的核心差異。

| 容器名稱 | 關鍵字 | 括號符號 | 是否有序 | 能否修改 | 允許重複資料 | 適用情境 |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| 串列 | list | [ ] | 有序 | 可以 | 允許 | 儲存需要隨時新增、刪除或排序的清單 |
| 元組 | tuple | ( ) | 有序 | 不可 | 允許 | 儲存固定不變的設定值（如座標、日期）|
| 字典 | dict | { } | 有序 | 可以 | 鍵不可重複 | 透過「名稱（鍵）」快速查詢對應的「內容（值）」 |
| 集合 | set | { } | 無序 | 可以 | 不允許 | 過濾重複項目，或進行交集、聯集等數學運算 |

2. 串列（List）：最靈活的資料清單
- 串列就像一張可隨時塗改的購物清單，裡面可以混合放進數字、字串甚至另一個串列。
    - **建立與取值**。 使用中括號 [] 建立資料，並透過從 0 開始的索引編號來讀取或修改特定位置的項目。
    - **新增與刪除**。 常用 .append() 將新資料加到清單最後面，或使用 .remove() 刪除指定的資料內容。
```python
# 建立串列
fruits = ["蘋果", "香蕉", "橘子"]

# 讀取與修改資料 (索引從 0 開始)
print(fruits[0])        # 印出：蘋果
fruits[1] = "草莓"      # 將第 2 個項目改為草莓

# 新增與刪除資料
fruits.append("葡萄")   # 在最後面加入葡萄
fruits.remove("蘋果")   # 刪除蘋果
print(fruits)           # 結果為 ['草莓', '橘子', '葡萄']
```
3. 元組（Tuple）：不可修改的安全清單
- 元組的操作方式與串列非常相似，但一旦建立後就無法新增、刪除或修改裡面的任何資料。
    - **建立與讀取**。 使用小括號 () 包住資料，同樣支援使用中括號 [] 搭配索引編號來讀取內容。
    - **存在意義**。 因為資料無法被意外更動，執行速度比串列更快，適合用來保護程式中的重要常數。
```python
# 建立元組 (例如經緯度座標)
location = (25.0330, 121.5654)

# 讀取資料
print(location[0])      # 印出：25.0330

# 若嘗試修改會直接報錯 (TypeError)
# location[0] = 24.0    # 這行執行會失敗
```
4. 字典（Dict）：鍵值對的查詢表
- 字典不依賴數字編號找資料，而是採用「鍵（Key）對應值（Value）」的方式來管理資訊。
    - **建立結構**。 使用大括號 {} 建立，每筆資料由 鍵: 值 組成，不同筆資料之間用逗號隔開。
    - **讀取與更新**。 在中括號內填入「鍵」的名稱即可取得對應的值，若指定的鍵不存在，直接賦值就會自動新增該筆資料。
```python
# 建立字典 (儲存學生資料)
student = {
    "name": "王小明",
    "age": 18,
    "scores": [85, 92, 78]
}

# 透過鍵 (Key) 讀取與修改資料
print(student["name"])          # 印出：王小明
student["age"] = 19             # 修改年齡為 19
student["city"] = "新北市"       # 新增 city 鍵值對

print(student)                  # 印出完整的更新後字典
```
5. 集合（Set）：自動去重的資料袋
- 集合專門用來處理不重複的資料群組，裡面的項目沒有固定順序，因此無法使用索引編號取值。
    - 自動過濾重複。 使用大括號 {} 建立（若為空集合需寫 set()），放進去的重複項目會自動被合併為一筆。
    - 集合運算。 支援用 & 找出兩組資料的共同項目（交集），或用 | 合併兩組資料（聯集）。
```python
# 建立集合 (重複的 2 會自動被移除)
nums_a = {1, 2, 2, 3, 4}
nums_b = {3, 4, 5, 6}

print(nums_a)               # 結果為 {1, 2, 3, 4}
print(nums_a & nums_b)      # 交集 (兩者皆有)：{3, 4}
print(nums_a | nums_b)      # 聯集 (全部合併)：{1, 2, 3, 4, 5, 6}
```
### 上課筆記
1. 上課會議室網址 : https://meet.google.com/bsp-czbs-qvk?authuser=0&pli=1
2. 安裝 Anaconda Navigator (Anaconda3)
3. 進入 Jupyter
4. 建立一個 Folder, 再增加file ,  因為是使用 Jupyter, 所以副檔名為 ipynb .
5. 如果要使用 Anaconda 安裝 延伸程式 "! pip install "
6. 第一支程式 " print("Hello, World")
7. 執行快捷鍵 `Ctrl` + `Enter` or `Shift` + `Enter`
   ```python
   # x = 變數是一個箱子, 只能裝一份資料(值) 變數不能憑空存在的, 必須要有值才能使用(呼叫)
   # 變數要使用必須先賦值
   # 賦值 "= " , 例: x=3 把3 這個值 賦予到變數x
   x=3 
   print(2 * x * 1 + 3 )
   #值可以是各式各樣的格式
   #變數可以重賦賦值, 會把舊值覆蓋掉
   首飾 = "項鍊", "手環", "戒指"
   print(首飾)
   ```
8. 資料型態
   
```python
#數字 運算
# 檢查格式的函示 type()
#int 整數 integer
#float 浮點數
print(3 + 4)#加法
print(3 - 4, type(3-4))#減法
print(3 * 4)#乘法
print(3 / 4, type(3/4))#除法, 除法的輸出必為浮點數
print(3 ** 4)#n次法
print(3 // 4)#商數整數方法
print(3 % 4)#取餘數法
```
```python
#晚餐 1000元, 外加稅額5% 服務費一成, 請計算出總應付額?
#denner = 1000
denner = input("輸入晚餐菜單金額")
denner = int(denner)
other = 5 # %
service = 10 # %
denner_1 = denner + denner * (service/100)
denner_2 = denner_1 * (other/100) 
list = "應付總額 : "
print("晚餐+服務費 : ", denner_1)
print("外加稅額 : ", denner_2)
print(list, denner_1 + denner_1 * (other/100))
```
```python
# str 字串 string 任意文字與符號以""或'' 標註, 按照順序排列而組成的一個值(一個字叫做字元, 但python 將兩者融合.
hello = "Hello, World!!"
print(hello,type(hello))
#字串運算
print(hello+"!?")# 串接, 字串+字串, 按照順序組成新字串
print(hello*3)#重複 字串*整數 重複幾次組成新字串
print("10"+"3"*2)
```
```python
#輸入 input("提示詞(純文字)") 產生輸入框, 在程式執行中取得人工輸入的資料, 輸出必為字串
輸入 = input("請輸入數字")
print(輸入, type(輸入))
輸入 = int(輸入)
print(輸入, )
```
```python
old = input("輸入你的年齡")
old_year = input("輸入你的年分")
old = int(old)
old_year = int(old_year)
西元 =  old + 1911
退休年 = old_year + 65 
工作年 = 65 - old
今年_西元 = 2026
今年_國曆 = 105
result = 工作年
if result > 31:
    print ("辛苦了還有", result , "年, 慢慢熬吧!" )
elif result <= 30 and result >= 10:
    print ("辛苦了只剩", result, "年,撐一下就過去了!")
else:
    print ("撐住阿!! 剩下", result, "年就可以退休了!!!")
print("退休預計年(西元) : ", 今年_西元 + 工作年, "年")
print("退休預計年(國曆) : ", 今年_國曆 + 工作年, "年")
print("退休年(西元)", 退休年)
```
9. 索引
```python
#索引選取 [] index 從集合中特定資料 集合[索引值]
n = "-3"
print(hello, hello[0])
print(hello[int(n)-3])
print (hello[3:7])# 選取區間,有頭沒尾
print (hello[-4:-2])#選取區間可以超過範圍
print (hello[3:]) #從頭
print (hello[:7]) #到尾
print (hello[:])#從頭到尾
print(hello[1:9:2])#1~9(捨去9), 間隔2, 取得1,3,5,7
print(hello[8:2:-2])#倒選
```
```python
alphabet = "abcdefghijklmnopqrstuvwxyz"
#1. cfilo
print(alphabet, alphabet[2:15:3])
#2. Z~a
print(alphabet, alphabet[-1:-27:-1])
print(alphabet, alphabet[::-1])
#3. xsni
print(alphabet, alphabet[23:6:-5])
```
10 清單(list)
```python
#清單 list 由多個值按照順序排列而成的值
number = [1,2,"3","四",[5,6,"七"],8,"nine"]
print(number[4][1])
print(number[6][1])
print(number[-1][2])
print(number[1:5])
print(number[2] + "10") #串接 字串只能加字串
print(number + ["10"]) #串接 清單只能加清單
print(number*3) #重複
number.append(["10"])#添加項目
print(number)
number[0] = "壹"#修改指定位置的值
print(number)
number.insert(2,"0")#插入值到指定位置
print(number)
number.remove("0")#刪除指定的值
print(number)
del number[-1]
print(number)
```
```python
#補充:tuple 元組, 是建立後就不能變更的list
tup = (1, "2", "三")
print(tup[1])
one, two, three = tup #可一次拆開賦值
print(one, two, three)
tup[1] = "two" #無法修改
```
11. 字典 (disctionary)
```python
#字典 dictuinary 由鍵值對組合而成, 值沒有順序, 鍵只能是數字或字串
#movie = {"名稱"":"","上映日":{"年":,"月":,"日":}, "演員":[], "時長":}
movie = {"名稱":"復仇者聯盟",
         "上映日":{"年":2021,"月":7,"日":25}, 
         "演員":["美國隊長","鋼鐵人","雷神","綠巨人","黑寡婦","鷹眼"], 
         "時長":134, 3.14 :"pi",
         "演員":["美國隊長","鋼鐵人","雷神","綠巨人","黑寡婦","鷹眼", "蜘蛛人", "奇異博士"] #有重複key時 ,會在先出現的位置採用後出現的值.
        }   
print(movie)
print(movie["名稱"])#不能用順序選取值
print(movie[3.14])
movie["導演"] = "約翰"#新增與修改都是指定key後賦值
movie[3.13] = "p1p"
del movie["時長"]#刪除
print(movie)
print(movie.keys()) #取得key
print(movie.values()) # 取得value
print(movie.items()) # 取得key:value
```
```python
#集合 set{,} 沒有順序,可修改,不會重複的list,方便處理文氏圖計算
set1={1,2,3,4}
set2={2,5,8,2}
#set1.add(0)
print(set1,set2)
#集合運算
print(set1|set2)#合集
print(set1&set2)#交集
print(set1-set2)#只在set1
print(set2-set1)#只在set2
```
---
### 第二周
### - 布林值、條件判斷 
### - 迴圈、函數、自製函數入門實作 
### 上課前學習

1. 布林值 (Boolean)
- 定義：用來表示「真」或「假」的資料型態，只有 True 與 False 兩種值（注意首字母必須大寫）。
- 用途：作為程式做決策的依據，通常透過比較運算子（如 == 等於、!= 不等於、> 大於、< 小於）或邏輯運算子（and、or、not）產生。
```py
is_raining = True
temperature = 28

print(temperature > 30)  # 輸出：False
print(is_raining and temperature < 30)  # 輸出：True

```

2. 條件判斷 (Conditional Statements)

- 定義：根據布林值的結果（True 或 False），決定程式要執行哪一段程式碼。
- 關鍵字：if（如果）、elif（否則如果）、else（否則）。
- 注意：Python 依靠縮排（通常為 4 個空格）來區分程式碼的層級。
```py
score = 85

if score >= 90:
    print("等級：A")
elif score >= 80:
    print("等級：B")  # 符合此條件，會印出這行
else:
    print("等級：C")

```

3. 迴圈 (Loops)

- 定義：讓電腦重複執行特定任務，直到滿足停止條件為止。
- 常見種類：

| 迴圈類型 | 適用情境 | 運作邏輯 |
| ---- | ---- | ---- |
| for 迴圈 | 已知重複次數，或要逐一取出清單中的資料 | 依序走訪序列（如數字範圍、串列）中的每個元素 |
| while 迴圈 | 不確定重複次數，只知道停止條件 | 只要條件為 True，就會一直重複執行 |

```py
# for 迴圈範例：印出 0 到 2
for i in range(3):
    print(f"第 {i} 次執行")

# while 迴圈範例：倒數計時
count = 3
while count > 0:
    print(count)
    count -= 1  # 每次減 1，避免變成無窮迴圈

```

4. 函數 (Functions)

- 定義：將一段可重複使用的程式碼打包起來並命名，方便隨時呼叫，避免重複寫相同的邏輯。
- 關鍵字：def（定義函數）、return（回傳計算結果）。
```py
# 1. 定義函數：計算含稅價格
def calculate_tax(price, tax_rate=0.05):
    total = price * (1 + tax_rate)
    return round(total)

# 2. 呼叫函數
final_price = calculate_tax(1000)
print(f"含稅總金額為：{final_price} 元")  # 輸出：1050 元
```

### 綜合應用：串聯四個概念
將上述四個元素組合，就能完成一個實用的小程式（例如：篩選及格分數）：
```py
def check_passing(scores):
    passed_count = 0
    for s in scores:               # 迴圈：逐一檢查分數
        is_pass = (s >= 60)        # 布林值：判斷是否及格
        if is_pass:                # 條件判斷：及格才計數
            passed_count += 1
    return passed_count            # 函數：回傳及格總人數

class_scores = [45, 78, 92, 55, 60]
print(f"及格人數：{check_passing(class_scores)} 人")  # 輸出：3 人

```
### 上課筆記
1. 下周上課前 申請 facebook Developers.
2. 學習 在自己Facebook 貼文中抓資料. 

---
### 第三周
### - Facebook API應用與資料庫架構 
### - Facebook貼文爬蟲撰寫實務
### 上課前學習

#### 一、 Facebook 官方 API 應用 (Meta Graph API)
在接觸非官方爬蟲前，先掌握官方提供的標準資料通道（Graph API），這是最穩定且合規的做法。
1. 前置準備與概念
	- 註冊開發者帳號：前往 Meta for Developers 建立應用程式（App）。
	- 理解權限與 Token：學習 Access Token（存取權杖）的種類（短期、長期、粉絲專頁權杖）與權限範圍（Permissions，如 pages_read_engagement）。
	- Graph API Explorer：善用官方網頁測試工具，練習發送 GET 請求並觀察回傳的 JSON 結構。
2. Python 串接實務
	- 使用 requests 套件向 https://facebook.com{page-id}/posts（版本號依官方最新為準）發送請求。
	- 學習處理分頁機制（Pagination），透過回傳 JSON 中的 paging.next 網址自動抓取歷史貼文。
3. 官方限制（痛點）
	- 只能抓取您自己管理的粉絲專頁，或經過官方嚴格商業審查（App Review）核准的公開資料，無法隨意抓取他人或社團貼文。

#### 二、 資料庫架構設計 (Database Architecture)
抓取下來的貼文通常包含巢狀結構（貼文底下有留言、留言底下有回覆），建議先從關聯式資料庫開始建立資料模型。
1. 核心資料表設計 (ER Model 概念)
	- 粉絲專頁/社團表 (Pages)：page_id (主鍵)、page_name、category、updated_at
	- 貼文表 (Posts)：post_id (主鍵)、page_id (外鍵)、content (內文)、created_time (發文時間)、likes_count、comments_count、shares_count
	- 留言表 (Comments)：comment_id (主鍵)、post_id (外鍵)、user_name、message、created_time
2. 資料庫選型建議
	- 初學與結構化分析：使用 SQLite（免安裝，單一檔案）或 PostgreSQL / MySQL，練習 SQL 語法與資料表關聯（JOIN）。
	- 高彈性與非結構化儲存：若欄位常變動（例如有時抓影片、有時抓多圖），可學習 MongoDB 直接存入原始 JSON 格式。
3. Python 寫入實務
	- 學習使用 ORM 工具（如 SQLAlchemy）或資料庫驅動套件，並務必實作 Upsert（存在則更新、不存在則新增） 邏輯，避免重複抓取時產生髒資料。

#### 三、 Facebook 貼文爬蟲撰寫實務 (Web Scraping)
當官方 API 無法滿足需求（例如分析公開社團或競品粉專）時，才需要撰寫爬蟲。由於 Facebook 是高度動態渲染的網站，傳統的 requests + BeautifulSoup 無法運作。
1. 必備技術工具
	- 瀏覽器自動化工具：學習 Playwright（推薦，速度較快且支援非同步）或 Selenium，模擬真人開啟瀏覽器、滾動頁面（Infinite Scroll）以觸發動態載入。
	- HTML 解析：搭配 BeautifulSoup 或內建的 CSS Selector / XPath 提取貼文內容、時間與互動數。
2. 實務關鍵挑戰與應對
	- 登入狀態維持：不要每次執行程式都重新輸入帳密，容易觸發安全驗證。應先手動登入一次，將瀏覽器的 Cookies 或 Session 狀態儲存下來，後續爬蟲直接載入該狀態。
	- 動態載入與展開：貼文過長會有「查看更多」按鈕，留言區預設也只會顯示部分內容，需在程式中設計自動點擊展開的邏輯。
	- 反爬蟲與風控規避：
		• 加入隨機延遲（如 time.sleep(random.uniform(2, 5))），模仿人類閱讀速度。
		• 避免使用真實個人主帳號進行測試，以免帳號遭停權或限制功能。
		• Facebook 網頁的 HTML class 名稱（例如 x1yztbdb）會頻繁更動，定位元素時應盡量依賴較穩定的屬性（如 role="article" 或 aria-label）。

### 上課筆記
1. 申請 facebook Developers
```python
import requests
#facebool Token 為暫時性的,過一段時間會更新,所以需要重新更新.
token = "EAAaM5jzE868BTCB531Dc5xOLbsNdEkZCArVrCYr99YhIxSbLRzSBuAAThMGKJnEM4EJLU71W2tYwAZAboAS4Ah78aO7AG6pG8sOZCYVRzaI1HJM2z9GIKgS5MiTDYPSu5QEBZBmMYnpjJdBHE2XLP8Gw7H5Xm52LR2ikhyy5Rq1wuzycxmM7Blc9Myze8lOMaTiDHSNxUsXXAor5QBwOGsDDSSA3dhDHImh1w3Tb7Q4tJsyROQLiZCVfXcK4UfpwU2c9JKHwbJcVH9agCmjhCY3XyEmx5qCen371JCOaKWvSJnp9CfzGZBWQkXTWyVB3TQ"
url="https://graph.facebook.com/v27.0/me/posts?access_token="+token
res = requests.get(url)
print(res.text)
import json
jd = json.loads(res.text)
print(jd)
```

```python
message = jd["data"][1]["message"]
print(message)
print()
message = jd["data"][2]["message"]
print(message)
print()
message = jd["data"][3]["message"]
print(message)
print()
message = jd["data"][4]["message"]
print(message)
print()
#print(target_text)
```

```python
for mas in range(1,10):
  print("第",mas,"段貼文")
  print(jd["data"][mas]["message"])
  print()
```

```python
import requests
token = "EAAaM5jzE868BTIWttnNJTaYKSDlTxyejSb0e6eKd1iZAfOEncQpPqZCzrw04w1rCKvv2gHbzZBGHTVAjnaBkxh0HJpmNYVJhus7qAZCP5KRqEX1ic0ZBVN1C8XKt0JT9O5kIN1c1ZARPwEko17ZCzh6hpEoxRXSmgAGmUdCeBET89bZCEOh26OvmnK6KMQ3Ed06jXPT2BpCq1ljPgZCsddsRgnKoYmuljHfAyr93oCekjr53TPFqGUjWA49mENwBlGycx42oBVROYc1ZBZBZA2GScQ4Kfk2cmDwLOJ9DZCAO3cVZCLkR3QjbQ3alMnZAlPTROnt3"
url="https://graph.facebook.com/v27.0/me/posts?access_token="+token
res = requests.get(url)
print(res.text)
import json
jd = json.loads(res.text)
#for post in jd["data"]:
  #print("第",post,"段貼文")
  #if "message" in post :
  #print(post)
  #else:
  #  print("結束")
    #break
print(jd)
res1 = requests.get(jd["paging"]["next"])
jd1=json.loads(res1.text)
print(jd1)
for post1 in jd1["data"]:
  #print("第",post1,"段貼文")
  if "message" in post1 :
    print(post1)
  #else:
  #  print("結束")
    #break
  #print()
```
---
### 第四周
### - Html語法與BeautifulSoup模組介紹 
### - Python網頁爬蟲撰寫實務：以人力銀行職缺資料為例 
### 上課前學習
### Python 網頁爬蟲撰寫實務：從 HTML 到人力銀行職缺擷取
#### 一、 爬蟲必備的 HTML 基礎語法
網頁爬蟲的核心原理是「下載網頁原始碼」並「根據標籤定位資料」。在瀏覽器中按 F12（開發人員工具）即可觀察網頁結構。
1. 常見 HTML 標籤結構
HTML 是由成對的「標籤（Tag）」與「屬性（Attribute）」組成的樹狀結構。以典型的職缺卡片為例：
```html
<!-- 每一筆職缺的獨立區塊 -->
<div class="job-item" data-job-id="1001">
    <h2 class="job-title">
        <a href="https://example.com" target="_blank">Python 後端工程師</a>
    </h2>
    <div class="company-name">未來科技股份有限公司</div>
    <ul class="job-info">
        <li class="location">新北市中和區</li>
        <li class="salary">月薪 50,000 ~ 70,000 元</li>
    </ul>
</div>
```

2. 爬蟲最常鎖定的 4 個要素

| 要素 | 說明 | 範例 | 爬蟲用途 |
| ---- | ---- | ---- | ---- |
| 標籤名稱 (Tag) | 定義資料類型 | div, a, h2, li, span | 初步篩選特定元素 |
| Class 屬性 | 網頁樣式分類（可重複） | class="job-title" | 最常用，用來批次抓取多筆相同結構的資料 |
| ID 屬性 | 唯一識別碼（不可重複） | id="job-list-container" | 精準定位頁面中唯一的區塊 |
| Href 屬性 | 超連結目標網址 | href="https://..." | 取得職缺詳細頁面的網址，進行下一層爬取 |

#### 二、 BeautifulSoup 模組核心語法
BeautifulSoup（通常簡稱為 bs4）能將雜亂的 HTML 字串轉換為可程式化搜尋的物件。
1. 環境安裝
在終端機（Terminal）執行以下指令安裝套件：
```bash
pip install requests beautifulsoup4
```
2. 核心搜尋方法比較

| 方法 | 回傳結果 | 適用情境 |
| ---- | ---- | ---- |
| soup.find() | 符合條件的第一筆標籤物件（找不到回傳 None） | 抓取唯一標題、單一欄位 |
| soup.find_all() | 符合條件的所有標籤，組成一個 List | 抓取多筆職缺卡片、列表項目 |
| soup.select_one() | 使用 CSS 選擇器抓取第一筆符合的元素 | 處理多層巢狀結構（如 div.job-item > h2 > a）|
| soup.select() | 使用 CSS 選擇器抓取所有符合的元素（回傳 List） | 結合多重條件（如同時具備兩個 class）的批次篩選 |

3. 擷取標籤內的資料
定位到標籤物件 tag 後，使用以下方式取出內容：
* 取得純文字：tag.text.strip()（.strip() 用於清除前後多餘的空白與換行符號）
* 取得屬性值（如網址）：tag["href"] 或 tag.get("href")（建議用 .get()，若屬性不存在不會報錯）

#### 三、 實務演練：爬取人力銀行職缺資料
在實際操作前，請先在目標人力銀行網頁上觀察網址規律（例如換頁參數 P-1, P-2 或 page=1）以及職缺卡片的 HTML 標籤。
1. 完整實作程式碼
以下範例示範如何模擬瀏覽器發送請求、解析職缺資訊，並將結果儲存為解決中文亂碼的 CSV 檔案：
```python
import csv
import time
import requests
from bs4 import BeautifulSoup

# 1. 設定目標網址與請求標頭（模擬一般瀏覽器，避免被網站直接阻擋）
url = "https://example-jobbank.com"
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}

# 2. 發送 GET 請求取得網頁原始碼
response = requests.get(url, headers=headers)
response.encoding = "utf-8"  # 確保編碼正確

# 檢查狀態碼是否為 200（成功）
if response.status_code == 200:
    # 3. 使用 BeautifulSoup 解析 HTML
    soup = BeautifulSoup(response.text, "html.parser")

    # 4. 找出所有職缺卡片區塊（請依實際網頁 F12 看到的 class 修改）
    job_cards = soup.select("div.job-item")

    job_list = []

    for card in job_cards:
        # 使用 select_one 定位單一卡片內的各個欄位
        title_tag = card.select_one("h2.job-title a")
        company_tag = card.select_one("div.company-name")
        location_tag = card.select_one("li.location")
        salary_tag = card.select_one("li.salary")

        # 防呆機制：確保標籤存在才取值，避免程式因單筆資料缺漏而中斷
        title = title_tag.text.strip() if title_tag else "未提供"
        link = title_tag.get("href", "") if title_tag else ""
        company = company_tag.text.strip() if company_tag else "未提供"
        location = location_tag.text.strip() if location_tag else "未提供"
        salary = salary_tag.text.strip() if salary_tag else "面議"

        job_list.append([title, company, location, salary, link])

    # 5. 將資料寫入 CSV 檔案（使用 utf-8-sig 確保 Excel 開啟不亂碼）
    with open("jobs_data.csv", mode="w", newline="", encoding="utf-8-sig") as file:
        writer = csv.writer(file)
        # 寫入欄位標題
        writer.writerow(["職缺名稱", "公司名稱", "工作地點", "薪資待遇", "職缺連結"])
        # 寫入多筆職缺資料
        writer.writerows(job_list)

    print(f"成功擷取 {len(job_list)} 筆職缺資料並儲存至 jobs_data.csv")
else:
    print(f"請求失敗，HTTP 狀態碼：{response.status_code}")
```
#### 四、 人力銀行爬蟲常見挑戰與注意事項
1. 動態網頁載入（AJAX / JavaScript 渲染）
	* 現象：requests.get() 抓回來的 HTML 找不到職缺文字，因為資料是透過背景 API 非同步載入的。
	* 解法：打開瀏覽器 F12 -> 切換到 Network（網路） 分頁 -> 篩選 Fetch/XHR，直接尋找回傳 JSON 格式職缺資料的 API 網址，或改用 Selenium / Playwright 模擬瀏覽器操作。
2. 反爬蟲機制與請求頻率
	* 做法：在爬取多頁資料（例如使用 while 或 for 迴圈翻頁）時，務必加入 time.sleep(2) 讓程式暫停 2~3 秒，避免短時間大量請求導致 IP 被封鎖，同時遵守網站的 robots.txt 規範。
3. CSS 選擇器精準度
	* 當網頁中有多個相同標籤（例如多個 `<li>` 或 `<span>`）且沒有專屬 class 時，可利用 select() 取得串列後透過索引值（如 tags[1]）取值，或使用 CSS 偽類選擇器（如 li:nth-of-type(2)）。
### 上課筆記
1. 觀察html 是否可以正常 print
```html
"""html格式:
<tag_name attribute_name=attribute_value>
  <標籤名稱 屬性名稱=屬性值>
    text 文字內容
  <標籤結尾>
</tag_name>
"""
from bs4 import BeautifulSoup
web="""
<body>
  <h1 class="title">"小巷咖啡"</h1>
  <a href="/menu">"菜單"</a>
  <a href="/shop">"門市"</a>
  <div class="item">
    <h2>"拿鐵"</h2>
    <p class="price">"120元"</p>
  </div>
</body>
"""
soup = BeautifulSoup(web)
print(soup.prettify())
```
2. 取得資料內所有文字
```python
print(soup.text) #取得資料內所有文字
```
3. 取得第一個符合的tag資料
```python
print(soup.a) #取得第一個符合的tag資料
```
```python
print(soup.find_all("a",)[1].text)#取得所有符合條件的資料,放在清單中.
print(soup.a["href"])#取得屬性的值
print(soup.select('div[class="price"]'))
print(soup.select_one('div.item>h2'))
```
---
4. 在518 熊班 網站找資料
```python
import requests
from bs4 import BeautifulSoup

res = requests.get('https://www.518.com.tw/job-index-P-1.html?ad=%E5%BD%B1%E5%83%8F')
soup = BeautifulSoup(res.text, 'html.parser')

# 職缺名稱
print("職缺名稱 :", soup.find("a", class_="job__title").text)
# 公司名稱
print("公司名稱 :", soup.find("a", class_="job__comp").text)
# 工作區域
print("工作區域 :", soup.find("ul", class_="job__summaries").li.text)
# 薪資待遇
print("薪資待遇 :", soup.find("p", class_="job__salary").text)

# 職缺網址 (從 class 含有 job__card 的標籤中提取 data-url 屬性)
#print("職缺網址 :", soup.find(class_="job__card"['data-url']))
job_card = soup.find(class_="job__card")
if job_card and job_card.has_attr('data-url'):
    print("職缺網址 :", job_card['data-url'])
else:
    # 備用方案：如果找不到 job__card，也可以直接拿職缺標題 a 標籤的 href
    job_link = soup.find("a", class_="job__title")
    if job_link:
        print("職缺網址 (備用) :", job_link['href'])
```
### 第五周
### - Excel網頁爬蟲人力銀行職缺清單自動報表製作 
### - 人力銀行職缺資料清洗ETL與資料視覺化產出 
### 上課前學習
### 上課筆記
---
### 第六周
### - Python程式語言撰寫實務：open,read,write,append,with基礎檔案操作與os模組練習 
### - selenium介紹與基礎指令練習：以自動登入fb頁面為例 
### 上課前學習
### 上課筆記
---
### 第七周
### - selenium爬蟲撰寫實務：以在職訓練網為例 
### - selenium爬蟲撰寫實務：以在職訓練網為例 
### 上課前學習
### 上課筆記
---
### 第八周
### - selenium爬蟲撰寫進階實務：從網站分析至圖片下載 
### - selenium爬蟲撰寫進階實務：從網站分析至圖片下載 
### 上課前學習
### 上課筆記
---
