// 這個檔案是 tools/make_notes.js 從 簡報/talk.js 產生的，不要直接改
window.DECK_NOTES = {
 "1": {
  "en": "Good afternoon, everyone! I'm 林廷叡. Today, I'd like to show you four live video effects in a web browser. In class, we usually learn these ideas with still pictures. Once a video starts moving, though, some of them stop working well. So this project makes all four run smoothly on live video.",
  "zh": "大家午安，我是林廷叡。今天想給大家看四個直接在網頁瀏覽器裡即時跑的影片特效。上課的時候，我們大多是用靜態圖片來學這些概念。可是影片一旦動起來，有些做法就沒那麼好用了。所以這個專題，就是要讓這四個特效在動態影片上也能順順地跑。",
  "qa": []
 },
 "2": {
  "en": "Look around this room. Each corner has one effect. First is chroma keying — it removes the green screen and adds a photo. Second is temporal clones — you see the same guy three times at once. Third is the emoji mirror — it turns live video into tiny emoji. And fourth is the wagon wheel — a fast wheel looks like it spins backwards. All the pixel math runs in JavaScript, with no outside vision library.",
  "zh": "先看看這間房間，四個角落各放了一個特效。第一個是綠幕去背，把綠幕拿掉，換上新的風景照。第二個是時間分身，你會同時看到同一個人在三個時間點。第三個是 Emoji 鏡子，把即時影片變成小小的 emoji。第四個是車輪倒轉，轉很快的輪子看起來反而像在倒轉。所有像素計算都在 JavaScript 裡跑，沒有用外部的影像套件。",
  "qa": [
   {
    "en": "The browser decodes and resizes the video, and draws the emoji, lines and text. The effect math for each pixel runs in JavaScript.",
    "zh": "瀏覽器負責解碼和縮小影片，畫 emoji、線條和文字；每個像素的特效計算都在 JavaScript 裡跑。"
   },
   {
    "en": "Plugged in, chroma keying takes 17.4 milliseconds per frame. On battery, with other apps open, it was 78.",
    "zh": "插電時去背每個畫格 17.4 毫秒；用電池、背景又開著別的程式時量到 78 毫秒。"
   },
   {
    "en": "The ideas come from Chapters 2, 3, 5, 6 and 10, plus syllabus slide 7. Tables 1.1 and 1.2 in the report list them.",
    "zh": "用到的觀念來自第 2、3、5、6、10 章和課綱第 7 張，報告的表 1.1、1.2 有列出來。"
   }
  ]
 },
 "3": {
  "en": "Let's start right here at the green screen. First, our tool checks the four corners to find the real green. Real green screens aren't pure green — this one is a bit yellow. Next, we ask four simple questions at every pixel. Is the color close, strong, and bright enough? And does green beat both red and blue? If a pixel passes all four, we cut it out and add the new photo.",
  "zh": "我們先從綠幕這個角落開始。首先，程式會看畫面的四個角，找出這塊綠幕真正的綠色。因為真實的綠幕不是純綠色，像這一塊就有一點偏黃。接著，我們對每個像素問四個簡單的問題。顏色夠接近、夠鮮豔、也夠亮嗎？而且綠色有比紅跟藍都多嗎？四題都通過，就把它挖掉，換上新照片。",
  "qa": [
   {
    "en": "On the color wheel, this green screen is at 94 degrees, not pure 120-degree green.",
    "zh": "在色相環上，這塊綠幕是 94 度，不是純綠的 120 度。"
   },
   {
    "en": "The HSV color model is from Chapter 6. Mixing two pictures with a mask, and the 3-by-3 average, are from Chapter 5.",
    "zh": "HSV 色彩模型在第六章；用遮罩混合兩張圖、3×3 平均在第五章。"
   },
   {
    "en": "HSV splits hue from brightness, so a green screen with uneven light still stays near one hue. Chapter 10 calls a per-frame mask a track matte, on slides 47 and 48.",
    "zh": "HSV 把色相和亮度分開，光線不均勻的綠幕還是落在相近色相；第十章第 47、48 張把逐格遮罩叫做 track matte。"
   }
  ]
 },
 "4": {
  "en": "With a clean cutout, we can add a fun 3D trick. See those two white lines? They sit between the man and the photo. When he lifts his map, he blocks the white lines. To your eyes, he looks like he's stepping out of the screen. And this updates by itself on every frame, with no hand editing.",
  "zh": "有了乾淨的人物去背，就能順手加一個好玩的立體效果。看到那兩條白線嗎？它們就夾在人物和背景照片中間。他一舉起地圖，就會擋住白線。在眼睛看來，就會覺得他好像走出螢幕一樣。而且每個畫格都會自動更新，完全不用手動修圖。",
  "qa": [
   {
    "en": "This idea comes from the November 9 course list: Stereoscopic effect with 2 lines.",
    "zh": "這個點子來自 11/9 的課程補充清單：Stereoscopic effect with 2 lines。"
   },
   {
    "en": "If we draw the bars on top of him, they cut across his body, and the 3D look is gone.",
    "zh": "如果白線畫在人的上面，會切過他的身體，立體感就不見了。"
   }
  ]
 },
 "5": {
  "en": "Here's how it looks on our web page. With fixed pure green, green fog covers the whole scene. Switch back to auto green, and the fog is gone right away. We can also change the photo or add the white lines live.",
  "zh": "來看看在網頁上實際操作的樣子。如果用寫死的純綠色，整個畫面馬上蓋滿綠霧。切回自動找綠色，綠霧馬上就不見了。旁邊也能即時換背景照片，或打開立體白線。",
  "qa": [
   {
    "en": "The number at the top right shows the time per frame. In this recording it reads about 45 milliseconds.",
    "zh": "右上角的數字是每個畫格花的時間，這段錄影大約是 45 毫秒。"
   },
   {
    "en": "A script made this recording frame by frame. Plugged in, the keying step alone takes 17.4 milliseconds.",
    "zh": "這段錄影是程式一格一格錄的；插電時單獨量去背是 17.4 毫秒。"
   }
  ]
 },
 "6": {
  "en": "So what did we improve here? Look at the two pictures below. On the left, pure green leaves almost half the green behind, like fog. On the right, the four corners find the real green, so the sky stays clean. Also, dark hair can trick a simple color check. Without all four checks, it cuts out over two thousand extra pixels.",
  "zh": "那這一段改良了什麼？請看下面兩張圖。左邊用純綠，結果留下快一半的綠色，像一層霧。右邊用四個角找真正的綠色，天空就乾乾淨淨。另外，深色頭髮很容易騙過單純的顏色檢查。沒有四關一起把關的話，會多挖掉兩千多個像素。",
  "qa": [
   {
    "en": "Exact numbers: fixed 120-degree green leaves 45 percent of the green screen behind; auto calibration finds 94 degrees. Checking hue alone cuts about 2,400 extra pixels per frame (mostly on the outline; 173 to 374 are holes inside the body).",
    "zh": "精確數字：寫死 120 度會留下 45% 的綠幕；自動校準抓到 94 度。只看色相每格多挖約 2,400 個像素（大多在輪廓邊緣，身體內破洞為 173 到 374 個）。"
   },
   {
    "en": "Plugged in, removing the green takes about 17 milliseconds per frame. Edge cleanup shrinks the mask by 1 pixel, averages 3 by 3, and lowers green at the edge.",
    "zh": "插電時去背每格約 17 毫秒；邊緣處理包含遮罩內縮 1 像素、3×3 平均與壓低邊緣綠光。"
   },
   {
    "en": "Very thin hair is still hard. Section 8.2 lists a neural network for matting as future work.",
    "zh": "很細的頭髮還是不好處理，報告 8.2 節把神經網路去背列為之後可以做的事。"
   }
  ]
 },
 "7": {
  "en": "Now let's move to the left wall for temporal clones. Look at these three players — they're all the same guy! We save around thirty recent frames in memory. Then we draw him now, about half a second ago, and one second ago. We draw the oldest first, so the newest stays in front. And we shrink each one a bit so all three fit.",
  "zh": "接著移到左邊牆面，看第二個特效：時間分身。你看這三個打球的人，其實全都是同一個人！我們在記憶體裡存了最近大約三十張畫面。然後同時畫出現在、大約半秒前，還有一秒前的他。最舊的先畫，這樣最新的他就會留在最前面。再把每個人稍微縮小一點，三個人就都放得下了。",
  "qa": [
   {
    "en": "Exact numbers: the ring buffer holds 29 frames, showing him now, 0.58 seconds ago, and 1.17 seconds ago (14 and 28 frames at 24 fps). Each copy scales to 75 percent via Chapter 5 inverse mapping and bilinear interpolation, shifted 203 pixels left and right.",
    "zh": "精確數字：環狀緩衝存 29 格，顯示現在、0.58 秒前與 1.17 秒前（24 fps 下隔 14 與 28 格）；每個分身以第五章反向對應與雙線性內插縮為 75%，左右各移 203 像素。"
   }
  ]
 },
 "8": {
  "en": "Using this same memory idea, we added two more time effects. The first one is a fading trail. We stack five moments together, from light to dark. Every pose stays sharp, so his hands are easy to follow.",
  "zh": "利用同樣的記憶體概念，我們又多做了兩個時間特效。第一個是漸淡殘影。我們把五個時間點的動作疊在一起，由淡到濃。每個動作都很清楚，很容易看出手怎麼揮。",
  "qa": [
   {
    "en": "The five layers use opacity 0.2, 0.35, 0.5, 0.7 and 1.0, five frames apart. Layers and transparency come from Chapter 3.",
    "zh": "五層的不透明度是 0.2、0.35、0.5、0.7、1.0，每層隔 5 個畫格；圖層和透明度來自第三章。"
   }
  ]
 },
 "9": {
  "en": "The second one is a time warp. Here, the top row shows right now, and the bottom row shows one second ago. So when he dances, his body bends like rubber. We blend nearby frames on every row to keep the curve smooth.",
  "zh": "第二個是時間扭曲。這裡最上面一列是現在，最下面一列是一秒前。所以他一跳舞，身體就像橡皮一樣彎掉。每一列都會混合相鄰的畫面，讓彎曲的地方保持平順。",
  "qa": [
   {
    "en": "Python recomputed all 540 rows — over 1.5 million values — and none were different. The closest idea in class is interlaced scanning from Chapter 10.",
    "zh": "Python 重算了全部 540 列、超過 150 萬個數值，完全一致；講義最接近的是第十章的交錯掃描。"
   }
  ]
 },
 "10": {
  "en": "Let's watch the controls on the web page. Dragging the time slider spreads the three clones apart. Then we switch to time warp, and try out rings and water ripples too.",
  "zh": "來看看網頁上的操作畫面。拉動時間滑桿，三個分身的動作馬上就拉開了。接著切到時間扭曲，還能現場換成同心圓跟水波紋。",
  "qa": [
   {
    "en": "In the ring pattern, time depends on distance from the center. The ripple pattern uses a wave instead. Our Python check covers the row pattern only.",
    "zh": "同心圓依離中心距離決定時間，水波則用波浪決定；Python 只核對了逐列模式。"
   }
  ]
 },
 "11": {
  "en": "So what's new here? On the left, full-size copies cut off his shoulders. Instead, our tool scans the video first so all three fit cleanly. We also cut memory down to almost a third of our first try. The fading trail shares that same memory for free. And time warp blends a full second of video right away.",
  "zh": "那這一部分哪裡不一樣？看左邊那張，直接把原尺寸疊上去，肩膀就被切掉了。所以我們讓程式先掃過整段影片，讓三個人都能完整放進來。記憶體用量也壓到原本第一版的差不多三分之一。漸淡殘影直接共用同一塊記憶體，完全不多花空間。而時間扭曲也能瞬間混合整整一秒的影片。",
  "qa": [
   {
    "en": "Exact numbers: our first version kept 50 frames (207 MB) and clipped shoulders by 53 and 64 pixels. Keeping 29 frames with an 8-bit mask cuts memory to about 75 MB; time warp uses a separate 1-second buffer and blends in 2.3 ms.",
    "zh": "精確數字：第一版存 50 格（207 MB），左右肩膀被切掉 53 與 64 像素；改存 29 格並用 8 位元遮罩後降為約 75 MB。時間扭曲另用一秒緩衝，混合耗時 2.3 毫秒。"
   },
   {
    "en": "This ring-buffer design isn't in the lectures — it was added for this project.",
    "zh": "這種環狀緩衝的設計講義沒有教，是這個專題加的。"
   }
  ]
 },
 "12": {
  "en": "Next, let's walk to the mirror for the emoji mirror. We cut each frame into tiny squares and find each square's color. Then we swap each square for the closest emoji in our list. Since emoji colors aren't exact, we pass the leftover error to nearby squares. That keeps skin and sand looking natural. In the end, one frame is just a small grid of one-byte numbers.",
  "zh": "接下來走到化妝鏡前，看第三個特效：Emoji 鏡子。我們先把每個畫格切成小方格，算出每一格的平均顏色。接著把每一格換成清單裡顏色最接近的 emoji。因為 emoji 顏色不會剛好一樣，我們把剩下的色差傳給旁邊的方格。這樣皮膚和沙灘看起來才會自然。到最後，一整個畫格就只剩一張很小的編號表，每格一個位元組。",
  "qa": [
   {
    "en": "Exact numbers: at 20-by-20 pixel squares, a 960×540 frame shrinks from 1,555,200 bytes to 1,296 one-byte indices plus a 256-emoji palette.",
    "zh": "精確數字：切成 20×20 像素方格後，960×540 畫面從 1,555,200 位元組縮小成 1,296 個 1-byte 編號加上 256 色調色盤。"
   },
   {
    "en": "This is indexed color from Chapter 6 and vector quantization from Chapter 10, slide 32. Passing error to neighbors is Floyd–Steinberg dithering.",
    "zh": "對應第六章索引色與第十章第 32 張向量量化；把色差傳給鄰居就是 Floyd–Steinberg 誤差擴散抖動。"
   }
  ]
 },
 "13": {
  "en": "Now each frame is a tiny grid of numbers. So we added a video codec called EMJ2. See the red boxes? EMJ2 only sends the squares that changed. It predicts each change from nearby squares and the last frame. On this dance video, it uses under four KB a second. Even if xz packs the same frames in order, EMJ2 is nearly eight percent smaller. And a Python script checks every test file, bit for bit.",
  "zh": "現在每個畫格都只是一張小編號表。所以我們加了一個叫 EMJ2 的影片編碼器。看到左邊的紅框嗎？EMJ2 只傳送有變動的方格。它會從旁邊的方格和上一張畫面，去猜每一個變化。在這支跳舞影片上，每秒用不到 4 KB。就算讓很強的 xz 照同樣順序來壓，EMJ2 還是小了將近百分之八。另外一支獨立的 Python 程式也核對了所有測試檔，每個位元都一樣。",
  "qa": [
   {
    "en": "Exact dance-clip bitrates: zlib 5.33, EMJ1 4.45, frame-order xz 4.13, and EMJ2 3.81 KB/s (7.8 percent smaller than xz; ~0.1 ms/frame encode). All 23 test files match bit for bit in Python.",
    "zh": "跳舞影片精確位元率：zlib 5.33、EMJ1 4.45、畫格順序 xz 4.13、EMJ2 3.81 KB/s（比 xz 小 7.8%，編碼每格約 0.1 毫秒）；全部 23 個測試檔經 Python 逐位元驗證一致。"
   },
   {
    "en": "With a full key frame every 4 seconds, the dance clip takes 4.00 KB/s — still under xz.",
    "zh": "每 4 秒插一張完整關鍵畫格，跳舞影片為 4.00 KB/s，依然低於 xz。"
   },
   {
    "en": "Run-length and Huffman coding are in Chapter 5; arithmetic coding is on syllabus slide 7; motion compensation and key frames are in Chapter 10, slides 39 and 41.",
    "zh": "RLE 與 Huffman 在第五章、算術編碼在課綱第 7 張、運動補償與關鍵畫格在第十章第 39、41 張。"
   }
  ]
 },
 "14": {
  "en": "Here we tested EMJ2 on four videos. On all three videos with a still background, EMJ2 beats xz. When the whole camera moves, though, xz is still smaller. Look at the orange box below — here's a funny surprise. Sending just the difference between numbers actually made the file bigger! Emoji numbers jump around a lot, so taking the difference makes a mess. Instead, EMJ2 copies an exact match from a neighbor.",
  "zh": "這張圖是用四支影片測試 EMJ2 的結果。在背景不動的三支影片上，EMJ2 全都贏過 xz。不過當整個鏡頭左右移動時，還是 xz 比較小。看下面的橘色框框，這裡有個有趣的意外發現。原本只送編號的差值，結果檔案反而變大了！因為 emoji 編號跳來跳去，取差值反而更亂。所以 EMJ2 改成直接從鄰居複製一模一樣的編號。",
  "qa": [
   {
    "en": "Exact numbers: on the three still-background clips, EMJ2 beats frame-order xz by 2.4 to 7.8 percent. On the synthetic moving-camera clip, xz is 10.04 KB/s vs EMJ2 13.00 KB/s (EMJ2 is 31 percent smaller than EMJ1, and motion compensation saves 7.9 percent vs turning it off).",
    "zh": "精確數字：三支靜止背景影片 EMJ2 比畫格順序 xz 小 2.4% 到 7.8%；合成運鏡影片 xz 為 10.04 KB/s、EMJ2 為 13.00 KB/s（比 EMJ1 小 31%，開運動補償比不開省 7.9%）。"
   },
   {
    "en": "If xz can read the whole video first and reorder it, the dance clip reaches 3.55 KB/s. Subtracting indices raised entropy from 5.64 to 6.90 bits per number.",
    "zh": "若允許 xz 先讀完整支影片再重排，跳舞片可達 3.55 KB/s；索引相減使每格熵從 5.64 升至 6.90 位元。"
   }
  ]
 },
 "15": {
  "en": "Let's watch this live on the web page. When we save the background, red boxes stay on the dancer. If we redo every frame, the background on his right and below flashes. Next, the page packs EMJ2 on the left and opens it on the right. Drop one frame, and the right side breaks. Send one full key frame, and the next frame is clean again.",
  "zh": "接著直接看網頁上的操作錄影。把背景存起來時，紅框只會留在舞者身上。如果每格重算，他右邊跟下面的背景就會開始閃。接著左邊壓縮 EMJ2，右邊即時解開。丟掉一個畫格，右邊畫面馬上壞掉。補送一張完整的關鍵畫格，下一格馬上就恢復乾淨了。",
  "qa": [
   {
    "en": "In a test file with a key frame every 4 seconds, dropping frame 50 breaks 18.6 percent of the squares, 49.5 percent one second later, and 0 at the next key frame.",
    "zh": "在每 4 秒一張關鍵畫格的測試檔裡，丟掉第 50 格之後，下一格錯 18.6%，一秒後錯 49.5%，到下一張關鍵畫格就歸零。"
   },
   {
    "en": "The web page sends a key frame only when you click the button. Sending one on a timer is called a GOP.",
    "zh": "網頁上要按按鈕才會補送關鍵畫格；固定時間自動送就叫 GOP。"
   }
  ]
 },
 "16": {
  "en": "So what makes this emoji mirror special? Most mosaics online are still pictures, but ours runs live on video. We also test every emoji on both black and white backgrounds. From over two thousand choices, we pick the most spread-out colors. That cuts color error down to about a third. And below, without saving the background, hundreds of squares flash. Once we save it, the still background stays calm.",
  "zh": "那這個 Emoji 鏡子特別在哪裡？網路上的馬賽克大多是靜態圖，但我們這個能在影片上即時跑。我們也把每個 emoji 分別放在黑底跟白底上測試。從兩千多種組合裡，挑出顏色最分散的一組。這讓顏色誤差直接降到大約三分之一。再看下面：沒把背景存起來的話，有幾百格背景在閃。存起來之後，不動的背景就完全安靜了。",
  "qa": [
   {
    "en": "Exact numbers: 2,184 candidates → 256 tiles; color error drops from 36.4 (black only) to 11.5 (black + white). At 6.0 s, 261 background squares flash without caching (238 average over 8 frames) vs 0 with caching.",
    "zh": "精確數字：2,184 個候選挑出 256 色，色差從 36.4（純黑底）降到 11.5（黑底加白底）；第 6 秒背景閃爍從 261 格（8 格平均 238 格）降為 0。"
   },
   {
    "en": "Live speed: the emoji step alone takes 1.5 to 6.8 ms per frame at 24 fps (green-screen removal runs before it). Chapter 6 ordered dithering also has 0 flicker, but turns the sand pink (error 5.63 vs 3.06).",
    "zh": "速度與對照：單算 Emoji 這步在 24 fps 下每格 1.5 到 6.8 毫秒（去背在前面先算）；第六章點圖樣抖動雖也不閃，但沙灘會偏粉紅（誤差 5.63 對 3.06）。"
   }
  ]
 },
 "17": {
  "en": "Now let's head to our last corner: the wagon wheel. A camera doesn't record smooth motion — it takes twenty-four frames a second. This wheel has eight spokes that look the same. So the picture repeats eight times in one turn. By our class rule, stay under one and a half turns a second. Spin faster, and your eyes get tricked — it slows, goes backwards, or stops. We call this temporal aliasing.",
  "zh": "最後來到右邊角落，看車輪倒轉。相機不是錄連續動作，而是每秒拍二十四個畫格。這個輪子有八根長得一樣的輻條。所以每轉一圈，畫面就會重複八次。照上課學的取樣規則，轉速要低於每秒一圈半。轉得更快，眼睛就會被騙——看起來變慢、倒轉，甚至停住。這就叫做時間混疊。",
  "qa": [
   {
    "en": "At 2 turns per second, the wheel turns 30 degrees between shots. Since the spokes are 45 degrees apart, your eye sees it go 15 degrees backwards. Sampling theorem and Nyquist rate are in Chapter 2.",
    "zh": "每秒 2 圈時兩張之間轉 30 度，因輻條間隔 45 度，眼睛會看成倒退 15 度；取樣定理與 Nyquist 頻率都在第二章。"
   }
  ]
 },
 "18": {
  "en": "Real cameras don't snap a photo in zero time, so we added two camera models. First, the shutter stays open for a split second on each frame. The moving spokes blur out, just like a filter in time. At three turns a second, they blend into smooth grey.",
  "zh": "真實相機不會在零秒內拍完照，所以我們加了兩種相機模型。第一種，拍每一張時，快門都會打開一小段時間。轉動中的輻條就會糊掉，像時間上的濾鏡一樣。轉到每秒三圈時，就會糊成一片均勻的灰色。",
  "qa": [
   {
    "en": "Exact shutter time is 1/24 second, averaging 64 sub-frames. With a 1/48-second shutter, contrast at 3 turns/s comes back to 0.64. Blur follows sin(πx)/(πx).",
    "zh": "快門打開時間為 1/24 秒，由 64 張子畫面平均；若快門縮短為 1/48 秒，每秒 3 圈時對比回到 0.64，模糊度符合 sin(πx)/(πx)。"
   }
  ]
 },
 "19": {
  "en": "Second is a rolling shutter, like the camera in your phone. It scans the picture from top to bottom, row by row. The wheel keeps spinning as it scans, so lower rows catch it later. That's why straight spokes look curved, like filming a fan on your phone.",
  "zh": "第二種是捲動快門，跟手機裡的相機一樣。它會從上到下，一列一列掃描畫面。掃描時輪子還在轉，所以越下面的列拍到的時間越晚。所以直的輻條拍出來會變彎，就像用手機拍電風扇一樣。",
  "qa": [
   {
    "en": "At 5 turns per second, each row turns 0.139 degrees more. Across 140 measured rows, max error is 0.26 degrees. Pre-drawing the wheel once cut frame time 16× from 58 to 3.6 ms.",
    "zh": "每秒 5 圈時每往下一列多轉 0.139 度，實測 140 列最大誤差 0.26 度；先畫好輪子再逐列取樣讓每格時間從 58 毫秒降到 3.6 毫秒（快 16 倍）。"
   }
  ]
 },
 "20": {
  "en": "Here's our last web recording. With eight spokes, the wheel on the right looks frozen. With seven spokes it goes backwards, and with nine it goes forwards. At the top, our formula predicts it right every time. At the end, rolling shutter bends the fast spokes.",
  "zh": "來看最後一段網頁操作錄影。八根輻條時，右邊轉動中的輪子看起來完全停住。改成七根就倒轉，改成九根就變正轉。最上面的公式每一次都準確預測出來。最後打開捲動快門，高速的輻條就彎了。",
  "qa": [
   {
    "en": "Exact speeds shown: 3 turns/s for 8→7→9→8 spokes, then 5 turns/s for rolling shutter (14-second clip). Changing camera fps flips direction too (22 fps forward, 26 fps backward).",
    "zh": "錄影精確參數：前段為每秒 3 圈測試 8→7→9→8 根輻條，末段為每秒 5 圈開捲動快門（共 14 秒）；改相機每秒張數同樣會反轉方向（22 張正轉、26 張倒轉）。"
   }
  ]
 },
 "21": {
  "en": "So what did we add beyond the textbook? Textbooks use a clock with one hand, but real wheels have many spokes. Our tool predicts what you'll see for any spokes and any frame rate. Look at the curve below — the web page tested nearly a hundred points. Every dot sits right on the formula, and rolling shutter matches closely too.",
  "zh": "那這一段我們比課本多做了什麼？課本只用一根指針的時鐘來講，但真的輪子有很多根輻條。我們的網頁不管幾根輻條、每秒幾張，都能算出眼睛看到的樣子。看下面的曲線圖，網頁測了將近一百個點。每個點都落在公式上，捲動快門也跟理論非常接近。",
  "qa": [
   {
    "en": "Exact numbers: 98 points (49 speeds × 2 shutters) measured in the browser, max error 0.0046 (Python re-checked 10 points and matched). Rolling shutter max error is 0.26 degrees across 140 rows.",
    "zh": "精確數字：網頁實測 98 點（49 種轉速 × 2 種快門），最大誤差 0.0046（Python 抽驗重算 10 點完全一致）；捲動快門 140 列最大誤差為 0.26 度。"
   },
   {
    "en": "In the exposure video, two wheels read 0.13 and 0.16 vs 0.14 and 0.17 predicted, because the video measures dark spokes on light while the 98-point check uses white on black (~0.01 difference).",
    "zh": "曝光影片中兩輪讀數 0.13、0.16（預測 0.14、0.17），因影片直接量淺底深色輪，而 98 點核對用黑底白輪，故相差約 0.01。"
   }
  ]
 },
 "22": {
  "en": "Let's zoom back out and wrap up our four main points. Chroma keying finds the real green on its own and adds a 3D effect. Temporal clones fit three people, a trail, and a time warp in small memory. The emoji mirror doesn't flash, and EMJ2 beats xz on still backgrounds. And the wagon wheel works for any wheel, with two real camera models. All four run live in the browser, and Python checks our key numbers.",
  "zh": "最後鏡頭拉遠，快速整理四個重點。綠幕去背會自己找真正的綠色，還加上立體效果。時間分身用很少的記憶體，做出三個分身、殘影與時間扭曲。Emoji 鏡子不會閃爍，EMJ2 在靜止背景影片上贏過 xz。車輪倒轉適用任意車輪，還有兩種真實相機模型。四個特效都在瀏覽器即時執行，關鍵數字也都用 Python 核對過。",
  "qa": [
   {
    "en": "The lectures teach these ideas on single pictures. This project runs them on live video and adds auto calibration, ring buffers, cached dithering, the EMJ2 codec and checked camera models.",
    "zh": "講義是用單張圖片講觀念；這個專題把它們放到即時影片上，並加上自動校準、環狀緩衝、快取抖動、EMJ2 編碼器和核對過的相機模型。"
   },
   {
    "en": "Some numbers are measured only in the browser, like the 98 blur points and the speeds. Python re-checks the key numbers listed in Section 2.3 of the report.",
    "zh": "有些數字只在瀏覽器量，例如 98 個模糊點和速度；Python 核對的是報告 2.3 節列的重要數字。"
   },
   {
    "en": "The webcam version was tested only with a recorded video, not with a real camera.",
    "zh": "鏡頭的版本只用錄好的影片測試過，沒有用真的鏡頭測。"
   }
  ]
 },
 "23": {
  "en": "Our test videos come from Mixkit, and the background photos come from Wikimedia Commons. They're all free to use, and the two-line 3D idea came from our class list.",
  "zh": "測試影片來自 Mixkit，背景風景照來自 Wikimedia Commons。這些都可免費使用，兩條白線的立體點子則來自課程補充清單。",
  "qa": []
 },
 "24": {
  "en": "That's my whole project. Thanks so much for listening!",
  "zh": "以上就是我的期末專題，非常謝謝大家聆聽！",
  "qa": []
 }
};
