// 這個檔案是 tools/make_notes.js 從 簡報/talk.js 產生的，不要直接改
window.DECK_NOTES = {
 "1": {
  "en": "Good afternoon, everyone! I'm 林廷叡. Today, I'll show you real-time video effects right in a web browser. In class, we mostly learn these ideas on still pictures. Once the video moves, some methods stop working well. Here, we make four effects run smoothly on live video.",
  "zh": "大家午安，我是林廷叡。今天我要展示怎麼在網頁瀏覽器裡，直接跑即時的影片特效。上課的時候，我們大多是用靜態圖片來學這些概念。影片一動起來，有些方法就沒那麼好用了。這個專題要讓四個特效，在即時影片上也能順順地跑。",
  "qa": []
 },
 "2": {
  "en": "Look around this room. Each corner shows one effect. First, chroma keying — it cuts out green screens and swaps backgrounds. Second, temporal clones — the same guy shows up at three moments. Third, the emoji mirror — it turns video into 256 emoji. Fourth, the wagon wheel — a fast wheel looks like it's going backwards. All the pixel math runs in JavaScript, with no outside vision library.",
  "zh": "看看這間攝影棚，每個角落都是一個特效。第一個是綠幕去背，把綠幕挖掉，換上新背景。第二個是時間分身，同一個人同時出現在三個時間點。第三個是 Emoji 鏡子，把影片換成 256 個 emoji。第四個是車輪倒轉，轉很快的輪子看起來反而像在倒轉。所有像素計算都用 JavaScript，沒有用外部影像套件。",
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
  "en": "Let's start here at the green screen with chroma keying. This video shows six quick steps. First, it checks the four corners to find the real green. On the color wheel, this green is 94 degrees, not 120. Next, each pixel has to pass four checks. Its color must be close, strong, and bright enough. And green must beat both red and blue. We cut a pixel out only when all four say yes. Then we clean the edge and add the new photo.",
  "zh": "我們先從綠幕這裡開始，看第一個特效：綠幕去背。這段影片帶你看六個步驟。首先，程式會看畫面的四個角，找出這塊綠幕真正的綠色。在色相環上，這塊綠是 94 度，不是純綠的 120 度。接著，每個像素都要通過四個條件。顏色要夠接近、夠飽和、也夠亮。而且綠色要比紅色和藍色都多。四個條件全部符合，我們才會把這個像素挖掉。最後把邊緣修乾淨，換上新的照片。",
  "qa": [
   {
    "en": "The HSV color model is from Chapter 6. Mixing two pictures with a mask, and the 3-by-3 average, are from Chapter 5.",
    "zh": "HSV 色彩模型在第六章；用遮罩混合兩張圖、3×3 平均在第五章。"
   },
   {
    "en": "HSV splits hue from brightness, so a green screen with uneven light still stays near one hue.",
    "zh": "HSV 把色相和亮度分開，所以光線不均勻的綠幕還是會落在相近的色相。"
   },
   {
    "en": "Chapter 10 calls a per-frame mask a track matte, on slides 47 and 48.",
    "zh": "第十章第 47、48 張說，每個畫格都有一張的遮罩叫 track matte。"
   }
  ]
 },
 "4": {
  "en": "With a clean mask, we can do a fun 3D trick. See those two white bars? They sit between the photo and him. When he lifts the map, he blocks the bars. So he looks like he's stepping out of the screen. The mask handles every frame, so there's no hand editing.",
  "zh": "有了乾淨的人物遮罩，就能再玩一個有趣的立體效果。看到那兩條白線嗎？它們夾在背景照片和人物中間。他舉起地圖的時候，就會擋住白線。所以看起來就像他從螢幕裡走出來一樣。每個畫格都由遮罩自動處理，完全不用手動修圖。",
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
  "en": "Here's a 12-second recording of the web page. Look at fixed 120-degree green — green fog covers the whole scene. Switch to auto 94, and the fog is gone. We can swap the beach and white bars live too.",
  "zh": "這裡是一段 12 秒的網頁操作錄影。你看寫死的 120 度綠色，整個畫面馬上蓋滿綠霧。換回自動找的 94 度，綠霧就不見了。換海灘背景和開關白線，也都能即時切換。",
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
  "en": "So what's new here? Look on the left — that uses pure 120-degree green. About 45 percent of the green stays, like fog over the photo. On the right, checking the corners clears the fog right away. Checking hue alone would cut about 2,400 extra pixels per frame. All four checks keep them safe.",
  "zh": "那這裡哪裡不一樣呢？看左邊那張，它用的是純綠的 120 度。大約 45% 的綠色留了下來，像一層霧蓋在新照片上。右邊用四個角找顏色，綠霧立刻消失。只看色相的話，每個畫格會多挖掉大約 2,400 個像素。四個條件一起把關，就能保住它們。",
  "qa": [
   {
    "en": "Dark hair is the tricky part, because its hue is really noisy.",
    "zh": "深色頭髮最難處理，因為它的色相雜訊很多。"
   },
   {
    "en": "Plugged in, removing the green takes about 17 milliseconds per frame.",
    "zh": "插電時去背每個畫格大約 17 毫秒。"
   },
   {
    "en": "Most of those 2,400 pixels are on his outline. Only 173 to 374 are holes inside the body.",
    "zh": "這 2,400 個像素大多在輪廓邊緣，身體裡面的破洞只有 173 到 374 個。"
   },
   {
    "en": "We clean the edge in three steps: shrink the mask by 1 pixel, average 3 by 3, and lower the green at the edge.",
    "zh": "邊緣分三步處理：遮罩縮 1 個像素、3×3 平均、再把邊緣的綠色壓低。"
   },
   {
    "en": "Very thin hair is still hard. Section 8.2 lists a neural network for matting as future work.",
    "zh": "很細的頭髮還是不好處理，報告 8.2 節把神經網路去背列為之後可以做的事。"
   }
  ]
 },
 "7": {
  "en": "Now let's head left for our second effect: temporal clones. See these three players? They're the same guy at three moments. We keep the last 29 frames in memory. Then we draw him now, 0.6 seconds ago, and 1.2 seconds ago. We draw the oldest first, so the newest stays in front. Each copy shrinks to 75 percent so all three fit.",
  "zh": "現在我們走到左邊，看第二個特效：時間分身。看到這三個球員嗎？他們是同一個人，在三個不同時間點。我們把最近 29 個畫格存在記憶體裡。然後同時畫出現在、0.6 秒前，和 1.2 秒前的他。最舊的先畫，這樣最新的就會留在最前面。每個分身縮小成 75%，三個人才放得下。",
  "qa": [
   {
    "en": "Shrinking uses inverse mapping and bilinear interpolation from Chapter 5. The two side copies shift 203 pixels left and right.",
    "zh": "縮小用的是第五章的反向對應和雙線性內插，左右兩個分身各移 203 像素。"
   }
  ]
 },
 "8": {
  "en": "That same memory gives us two more cool effects. First is a fading trail. We stack five poses together, from light to dark. Each pose stays sharp, so his hands are easy to follow.",
  "zh": "同一塊記憶體還能做出兩個好玩的效果。第一個是漸淡殘影。我們把五個動作疊在一起，從淡到濃。每個動作都很清楚，很容易看出他的手怎麼動。",
  "qa": [
   {
    "en": "The five layers use opacity 0.2, 0.35, 0.5, 0.7 and 1.0, five frames apart.",
    "zh": "五層的不透明度是 0.2、0.35、0.5、0.7、1.0，每層隔 5 個畫格。"
   },
   {
    "en": "Layers and transparency come from Chapter 3.",
    "zh": "圖層和透明度是第三章的內容。"
   }
  ]
 },
 "9": {
  "en": "Next is a time warp. The top row is now, and the bottom row is one second ago. So when he moves, his body bends like rubber. Each row blends two nearby frames, so the curve stays smooth.",
  "zh": "第二個是時間扭曲。最上面一列是現在，最下面一列是一秒前。所以他一動起來，身體就像橡皮一樣彎掉。每一列都混合相鄰的兩個畫格，彎起來才會順。",
  "qa": [
   {
    "en": "Python recomputed all 540 rows — over 1.5 million values — and none were different.",
    "zh": "Python 重算了全部 540 列、超過 150 萬個數值，沒有一個不一樣。"
   },
   {
    "en": "The closest idea in class is interlaced scanning from Chapter 10.",
    "zh": "講義裡最接近的是第十章的交錯掃描。"
   }
  ]
 },
 "10": {
  "en": "Here's a 13-second web recording. Watch how dragging the time slider spreads the three clones apart. Then we switch to time warp, with rings and ripples too.",
  "zh": "這裡是一段 13 秒的網頁操作錄影。你看，拉動時間滑桿，三個分身馬上就拉開了。接著切到時間扭曲，還有同心圓和水波兩種樣子。",
  "qa": [
   {
    "en": "In the ring pattern, time depends on distance from the center. The ripple pattern uses a wave instead.",
    "zh": "同心圓是看離中心多遠來決定時間，水波則是用一圈一圈的波來決定。"
   },
   {
    "en": "Our Python check covers the row pattern only.",
    "zh": "Python 只核對了逐列的那一種。"
   }
  ]
 },
 "11": {
  "en": "So what's new here? Look on the left — full-size copies cut off his shoulders. Our tool scans the clip first, then picks the size and spot. Now all three fit cleanly. We keep just 29 frames — about 75 megabytes instead of 207. The fading trail shares that memory for free. And time warp blends one second in 2.3 milliseconds.",
  "zh": "那這裡哪裡不一樣呢？看左邊那張，直接疊原尺寸，肩膀就被切掉了。程式會先掃過整段影片，再決定大小和位置。這樣三個人都能完整放進來。記憶體只存 29 個畫格，大約 75 MB，原本要 207 MB。漸淡殘影共用這塊記憶體，不用多花空間。時間扭曲混合一秒的畫格，只要 2.3 毫秒。",
  "qa": [
   {
    "en": "The first version kept 50 frames and used 207 megabytes. Keeping 29 frames and using an 8-bit mask brings it to 75.",
    "zh": "第一版存 50 個畫格、用掉 207 MB；改成存 29 個，遮罩改用 8 位元整數，就降到 75 MB。"
   },
   {
    "en": "In that first version, the side copies lost 53 and 64 pixels at the shoulders.",
    "zh": "第一版左右兩個分身的肩膀，分別被切掉 53 和 64 個像素。"
   },
   {
    "en": "This ring-buffer design isn't in the lectures — it was added for this project.",
    "zh": "這種環狀緩衝的設計講義沒有教，是這個專題加的。"
   }
  ]
 },
 "12": {
  "en": "Now let's walk to the mirror for our third effect: the emoji mirror. We cut the frame into tiny 20-by-20 pixel squares. Each square keeps one average color. Then we pick the closest match from 256 emoji. We pass color error to nearby squares, so skin and sand look right. Now one frame is just 1,296 small numbers — one byte each.",
  "zh": "接著我們走到化妝鏡前，看第三個特效：Emoji 鏡子。我們把畫面切成 20×20 像素的小方格。每個方格只留一個平均顏色。接著從 256 個 emoji 裡，挑出顏色最接近的那一個。我們把顏色誤差傳給旁邊的方格，皮膚和沙灘看起來才會對。最後一個畫格只剩 1,296 個編號，每個只要一個位元組。",
  "qa": [
   {
    "en": "Before, one frame was 1,555,200 bytes. Now it is 1,296 bytes plus the emoji list.",
    "zh": "原本一個畫格是 1,555,200 個位元組，現在只要 1,296 個，再加一份 emoji 清單。"
   },
   {
    "en": "This is indexed color from Chapter 6 and vector quantization from Chapter 10, slide 32. The 256 emoji are the codebook.",
    "zh": "這就是第六章的索引色和第十章第 32 張的向量量化，256 個 emoji 就是碼本。"
   },
   {
    "en": "Passing the error to nearby squares is called error diffusion, or Floyd–Steinberg dithering.",
    "zh": "把誤差傳給鄰居叫誤差擴散，也就是 Floyd–Steinberg 抖動。"
   }
  ]
 },
 "13": {
  "en": "Each frame is now a tiny grid of numbers. So we add a codec, EMJ2, to pack it smaller. See the red boxes on the left? EMJ2 only sends squares that changed. It guesses each change from nearby squares and older frames. On the right chart, the dance clip takes just 3.81 kilobytes per second. We also test xz, a strong zip tool, on the same frames in order. Even then, EMJ2 is 7.8 percent smaller. A separate Python script decodes all 23 test files — every bit matches.",
  "zh": "現在每個畫格只是一張小小的編號表。所以我們加了一個編碼器 EMJ2，把影片壓得更小。看到左邊的紅框嗎？EMJ2 只送有改變的方格。它會從旁邊的方格和舊畫格，去猜每一個改變。看右邊的長條圖，跳舞影片每秒只要 3.81 KB。我們也把同樣的畫格照順序交給很強的壓縮工具 xz 來壓。就算這樣，EMJ2 還是小了 7.8%。另外一支 Python 程式解開全部 23 個測試檔，每個位元都一樣。",
  "qa": [
   {
    "en": "On the dance clip: zlib 5.33, our first version EMJ1 4.45, xz 4.13, and EMJ2 3.81 kilobytes per second.",
    "zh": "跳舞影片上：zlib 5.33、第一版 EMJ1 4.45、xz 4.13、EMJ2 3.81 KB/s。"
   },
   {
    "en": "With a full key frame every 4 seconds, the dance clip takes 4.00 kilobytes per second — still under xz.",
    "zh": "每 4 秒插一張完整的關鍵畫格，跳舞影片要 4.00 KB/s，還是比 xz 小。"
   },
   {
    "en": "Encoding the dance clip takes about 0.1 milliseconds per frame.",
    "zh": "跳舞影片每個畫格的編碼大約 0.1 毫秒。"
   },
   {
    "en": "Run-length and Huffman coding are in Chapter 5. Arithmetic coding is on syllabus slide 7.",
    "zh": "RLE 和 Huffman 編碼在第五章，算術編碼在課綱第 7 張。"
   },
   {
    "en": "Motion compensation and key frames are in Chapter 10, slides 39 and 41.",
    "zh": "運動補償和關鍵畫格在第十章第 39、41 張。"
   }
  ]
 },
 "14": {
  "en": "Here on the mirror, we test EMJ2 on four clips. On all three clips with still backgrounds, EMJ2 beats xz by 2.4 to 7.8 percent. When the camera moves, xz still wins — 10 to 13 kilobytes per second. Look at the orange box below — here's a surprise. Sending just the difference between numbers made the file bigger! Emoji numbers jump around, so subtracting them gets messy. So EMJ2 copies an exact match from a neighbor instead.",
  "zh": "化妝鏡上這張圖，用四段影片來測 EMJ2。背景不動的三段影片，EMJ2 都比 xz 小 2.4% 到 7.8%。鏡頭在移動的那一段，還是 xz 比較小：10 對 13 KB/s。看下面的橘色框框，這裡有個意外的發現。原本只送編號的差值，結果檔案反而變大了！emoji 的編號跳得很大，相減之後反而更亂。所以 EMJ2 改成直接沿用鄰居一模一樣的編號。",
  "qa": [
   {
    "en": "On the moving clip, EMJ2 is 31 percent smaller than the first version, EMJ1.",
    "zh": "在移動的那一段，EMJ2 比第一版 EMJ1 小 31%。"
   },
   {
    "en": "On the moving clip, turning on motion compensation saves another 7.9 percent compared with turning it off.",
    "zh": "在移動的那一段，開運動補償比不開再省 7.9%。"
   },
   {
    "en": "If xz can read the whole video first and reorder it, the dance clip drops to 3.55 kilobytes per second. EMJ2 has to send one frame at a time.",
    "zh": "如果 xz 可以先讀完整段影片再重新排列，跳舞影片可以到 3.55 KB/s；EMJ2 必須一個畫格一個畫格送。"
   },
   {
    "en": "With lossy settings from 4 to 32, EMJ2 is both smaller and closer in color than EMJ1.",
    "zh": "有損門檻從 4 到 32，EMJ2 都比第一版更小，遠看的顏色誤差也更小。"
   },
   {
    "en": "The difference trick raised the bits per number from 5.64 to 6.90.",
    "zh": "相減的做法讓每個編號從 5.64 位元變成 6.90 位元。"
   }
  ]
 },
 "15": {
  "en": "Watch this 17-second recording — it tests flicker and lost data. With caching on, red boxes stay right on the dancer. With full re-dithering, the still background on his right and below flickers. Next, the page encodes EMJ2 on the left and decodes on the right. Drop one frame, and the right picture breaks. Send one full key frame, and the next frame snaps right back.",
  "zh": "看這段 17 秒的錄影，來測試閃爍和資料遺失。開著快取時，紅框只留在舞者身上。改成每格全部重算，他右邊和下方不動的背景馬上開始閃。接著網頁左邊編碼 EMJ2、右邊即時解碼。丟掉一個畫格，右邊的畫面立刻壞掉。補送一張完整的關鍵畫格，下一格馬上恢復正常。",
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
  "en": "So what's new here? Most photo mosaics are still, but ours runs live at 24 frames per second. We test each emoji on black and on white. From 2,184 choices, we pick 256 colors that are far apart. Color error drops from 36.4 to 11.5. Without caching, 261 background squares flash at 6 seconds. With caching on, the still background doesn't flash at all.",
  "zh": "那這裡哪裡不一樣呢？一般的照片馬賽克是靜態的，但這個每秒 24 格即時跑。我們把每個 emoji 都放在黑底和白底上試。從 2,184 個選擇裡，挑出 256 個彼此差最遠的顏色。顏色誤差從 36.4 降到 11.5。沒有快取的話，第 6 秒有 261 個背景方格在閃。打開快取後，不動的背景完全不會閃。",
  "qa": [
   {
    "en": "The emoji step alone takes just 1.5 to 6.8 milliseconds per frame. Green-screen removal comes before it.",
    "zh": "光是 Emoji 這一步，每個畫格只要 1.5 到 6.8 毫秒；去背在它前面另外算。"
   },
   {
    "en": "36.4 is the palette with black backgrounds only. Adding white brings it down to 11.5.",
    "zh": "36.4 是只有黑底的調色盤，黑底白底一起用才降到 11.5。"
   },
   {
    "en": "Dithering lowers the far-away color error from 6.70 to 3.06. Over 8 frames, background flicker drops from 238 to 0.",
    "zh": "抖動讓遠看的顏色誤差從 6.70 降到 3.06；8 個畫格平均，背景閃爍從 238 降到 0。"
   },
   {
    "en": "Ordered dithering from Chapter 6 doesn't flicker either, but the sand turns pink. Its error is 5.63.",
    "zh": "第六章的點圖樣抖動也不會閃，但沙灘會變粉紅色，誤差是 5.63。"
   }
  ]
 },
 "17": {
  "en": "Let's head to our last corner: the wagon wheel. A camera doesn't record smooth motion — it takes 24 pictures a second. This wheel has eight spokes that look the same. So in one turn, the picture repeats eight times. By Chapter 2's sampling rule, stay under 1.5 turns per second. Go faster, and it looks slow, goes backwards, or stops. We call that temporal aliasing.",
  "zh": "接著到最後一個角落：車輪倒轉。相機不是錄連續動作，而是每秒拍 24 張分開的照片。這個輪子有八根長得一樣的輻條。所以轉一圈，畫面會重複八次。照第二章的取樣定理，轉速要低於每秒 1.5 圈。再快的話，輪子看起來就會變慢、倒轉，甚至停住。我們把這叫做時間混疊。",
  "qa": [
   {
    "en": "At 2 turns per second, the wheel turns 30 degrees between shots. Since the spokes are 45 degrees apart, your eye sees it go 15 degrees backwards.",
    "zh": "每秒 2 圈時，兩張照片之間轉了 30 度；輻條之間隔 45 度，所以眼睛看到它倒退 15 度。"
   },
   {
    "en": "The sampling theorem, the Nyquist rate and aliasing are all in Chapter 2.",
    "zh": "取樣定理、Nyquist 頻率和混疊都在第二章。"
   }
  ]
 },
 "18": {
  "en": "Real cameras don't take a picture in zero time. So we add two real camera models. First, the shutter stays open for 1/24 of a second. Moving spokes blur out — like a blur filter in time. At 3 turns per second, they blend into smooth grey.",
  "zh": "真的相機拍照，不是一瞬間就完成。所以我們加了兩種真實相機的模型。第一種是快門打開 1/24 秒。轉動的輻條會變模糊，就像時間上的模糊濾鏡。每秒 3 圈的時候，輻條會糊成一片均勻的灰。",
  "qa": [
   {
    "en": "Each picture averages 64 small pictures taken inside that 1/24 second.",
    "zh": "每張照片是把那 1/24 秒裡的 64 張小照片平均起來。"
   },
   {
    "en": "With a 1/48-second shutter, the contrast at 3 turns per second comes back to 0.64.",
    "zh": "快門改成 1/48 秒，每秒 3 圈的對比會回到 0.64。"
   },
   {
    "en": "The blur follows the formula sin(πx) divided by πx.",
    "zh": "模糊的程度照 sin(πx)/(πx) 這個公式。"
   }
  ]
 },
 "19": {
  "en": "Second is a rolling shutter, like the camera in your phone. It reads the image row by row, top to bottom. But the wheel keeps turning while it reads. So straight spokes end up looking bent. Film a fan on your phone, and you'll see the same thing.",
  "zh": "第二種是捲動快門，跟你手機裡的相機一樣。它從上到下，一列一列讀畫面。可是它讀的時候，輪子還在繼續轉。所以直的輻條看起來就變彎了。用手機拍電風扇，你也會看到一模一樣的畫面。",
  "qa": [
   {
    "en": "At 5 turns per second, each row turns 0.139 degrees more. Across 140 measured rows, the biggest error is 0.26 degrees.",
    "zh": "每秒 5 圈時，每往下一列多轉 0.139 度；量了 140 列，最多差 0.26 度。"
   },
   {
    "en": "Drawing the wheel once and reading it row by row made each frame 16 times faster, from 58 to 3.6 milliseconds.",
    "zh": "先畫好輪子再一列一列取，每個畫格快了 16 倍，從 58 毫秒變 3.6 毫秒。"
   }
  ]
 },
 "20": {
  "en": "Here's our last recording — 14 seconds on the wheel page. At 3 turns per second with 8 spokes, it looks still. Try 7 spokes — it turns backwards. Try 9 — it turns forwards. The prediction at the top gets it right every time. Last, rolling shutter at 5 turns per second bends the spokes.",
  "zh": "這是最後一段錄影，14 秒看車輪的網頁。每秒 3 圈、8 根輻條的時候，它看起來是停住的。試試 7 根輻條就倒轉，試試 9 根就正轉。最上面的預測每一次都對。最後開捲動快門、每秒 5 圈，輻條馬上就彎了。",
  "qa": [
   {
    "en": "Changing the frame rate also flips it. At 22 frames per second it looks forward, and at 26 it looks backwards.",
    "zh": "改相機每秒的張數也會反過來：每秒 22 張看起來正轉，26 張看起來倒轉。"
   }
  ]
 },
 "21": {
  "en": "So what's new here? Textbooks usually show a clock with one hand. Real wheels have many spokes, so the picture repeats faster. Our tool predicts what you'll see for any spokes and frame rate. Look below — our web page measured blur at 98 points. They all sit on the formula, with a max error of 0.0046. For rolling shutter, the biggest error is 0.26 degrees.",
  "zh": "那這裡哪裡不一樣呢？課本通常用一根指針的時鐘來講。真的輪子有很多根輻條，畫面重複得快得多。我們的程式不管幾根輻條、每秒幾張，都能預測你看到的樣子。看下面這張圖，我們的網頁量了 98 個點的模糊程度。它們全都貼在公式上，最大誤差只有 0.0046。捲動快門的最大誤差，則是 0.26 度。",
  "qa": [
   {
    "en": "Those 98 points are 49 speeds with two shutters, measured in the browser. Python re-checked 10 of them and got the same numbers.",
    "zh": "98 個點是 49 種轉速乘兩種快門，在網頁上量的；Python 另外重量其中 10 個點，結果一樣。"
   },
   {
    "en": "Textbook Figure 2.9 has one hand. This project extends it to any number of spokes.",
    "zh": "課本的 Figure 2.9 只有一根指針，這個專題推廣到任意根輻條。"
   },
   {
    "en": "In the exposure video, two wheels read 0.13 and 0.16, against 0.14 and 0.17 predicted. The video measures dark spokes on light, while the 98-point check uses white on black, so they differ by about 0.01.",
    "zh": "曝光影片裡有兩個輪子量到 0.13、0.16，預測是 0.14、0.17。影片量的是畫面上淺底深色的輪子，98 點的核對用的是黑底白輪子，所以會差 0.01 左右。"
   }
  ]
 },
 "22": {
  "en": "Let's zoom out and wrap up four main points. First, chroma keying finds the real green by itself and adds 3D. Second, temporal clones fit three people, a trail, and time warp in small memory. Third, the emoji mirror doesn't flicker, and EMJ2 beats xz on still backgrounds. Fourth, the wagon wheel works for any spokes, with two real camera models. All four run live in the browser, and Python checks our key numbers.",
  "zh": "我們把鏡頭拉遠，整理這四個重點。第一，綠幕去背會自己找真正的綠色，還加上立體效果。第二，時間分身用很少的記憶體，做出三個分身、殘影跟時間扭曲。第三，Emoji 鏡子不會閃，EMJ2 在靜止背景的影片上還贏過 xz。第四，車輪倒轉適用任意根輻條，還有兩種真實相機模型。四個特效都在瀏覽器即時執行，關鍵數字也用 Python 核對過。",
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
  "en": "The videos come from Mixkit, and the photos from Wikimedia Commons. They're free to use, and the white bars came from our course list.",
  "zh": "影片來自 Mixkit，照片來自 Wikimedia Commons。這些都可以免費使用，白線的點子來自課程補充清單。",
  "qa": []
 },
 "24": {
  "en": "That's all for my talk. Thanks so much for listening! I'm happy to take any questions.",
  "zh": "我的報告就到這邊，非常謝謝大家聆聽！歡迎大家提問。",
  "qa": []
 }
};
