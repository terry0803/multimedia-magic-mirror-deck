// 這個檔案是 tools/make_notes.js 從 簡報/talk.js 產生的，不要直接改
window.DECK_NOTES = {
 "1": {
  "en": "Good afternoon, everyone. I'm 林廷叡. My project is about real-time video effects in a web browser. In class, we learned many methods with still pictures. But real video moves, and some methods stop working well. This project makes four effects work on live video.",
  "zh": "大家午安，我是林廷叡。我的專題是在網頁瀏覽器裡做即時的影片特效。上課的時候，很多方法都是用靜態的圖片學的。可是真的影片會動，有些方法就沒那麼好用了。這個專題讓四個特效可以在即時的影片上執行。",
  "qa": []
 },
 "2": {
  "en": "There are four effects, each in its own corner of this room. First, chroma keying. It removes the green screen and adds a new background. Second, temporal clones. The same person appears at three moments. Third, the emoji mirror. It rebuilds the video with 256 emoji. Fourth, the wagon wheel. A fast wheel can look like it turns backwards. The pixel work runs in JavaScript, with no outside vision library.",
  "zh": "一共有四個特效，各在這個房間的一個角落。第一個是綠幕去背，把綠幕拿掉，換上新的背景。第二個是時間分身，同一個人同時出現在三個時間點。第三個是 Emoji 鏡子，用 256 個 emoji 把影片重新拼出來。第四個是車輪倒轉，轉得快的輪子看起來會像在倒轉。像素的計算都用 JavaScript，沒有用外部的影像套件。",
  "qa": [
   {
    "en": "The browser decodes and resizes the video, and draws the emoji, lines and text. The effect math for each pixel is the JavaScript of this project.",
    "zh": "瀏覽器負責解碼和縮小影片，畫 emoji、線條和文字；每個像素的特效計算是這個專題的 JavaScript。"
   },
   {
    "en": "Plugged in, chroma keying takes 17.4 milliseconds per frame. On battery, with other programs running, it was 78.",
    "zh": "插電時去背每個畫格 17.4 毫秒；用電池、背景又開著別的程式時量到 78 毫秒。"
   },
   {
    "en": "The ideas come from Chapters 2, 3, 5, 6 and 10, and syllabus slide 7. Tables 1.1 and 1.2 in the report list them.",
    "zh": "用到的觀念來自第 2、3、5、6、10 章和課綱第 7 張，報告的表 1.1、1.2 有列出來。"
   }
  ]
 },
 "3": {
  "en": "Let's start with chroma keying. This video shows six steps. First, the program reads the four corners to find the real green. On the color wheel, this green is at 94 degrees, not 120. Then every pixel must pass four checks. The color must be close, strong enough, and bright enough. And green must be bigger than both red and blue. A pixel is removed only when all four checks say yes. Then it cleans the edge and adds the new photo.",
  "zh": "先從綠幕去背開始。這段影片分成六個步驟。首先，程式看畫面的四個角，找出這塊綠幕真正的綠色。在色相環上，這塊綠是 94 度，不是純綠的 120 度。接著，每個像素都要通過四個條件。顏色要夠接近、夠飽和、夠亮。而且綠色要比紅色和藍色都多。四個條件都符合，這個像素才會被挖掉。最後把邊緣修乾淨，換上新的照片。",
  "qa": [
   {
    "en": "The HSV color model is from Chapter 6. Mixing two pictures with a mask, and the 3-by-3 average, are from Chapter 5.",
    "zh": "HSV 色彩模型在第六章；用遮罩混合兩張圖、3×3 平均在第五章。"
   },
   {
    "en": "HSV keeps hue apart from brightness. So a green screen with uneven light still has one hue.",
    "zh": "HSV 把色相和亮度分開，所以光線不均勻的綠幕還是同一個色相。"
   },
   {
    "en": "Chapter 10 calls a mask made for every frame a track matte, on slides 47 and 48.",
    "zh": "第十章第 47、48 張說，每個畫格都有一張的遮罩叫 track matte。"
   }
  ]
 },
 "4": {
  "en": "With a clean mask of the person, we can add a fun 3D trick. Two white bars sit between the photo and the person. When he lifts the map, he covers the bars. He seems to step out of the screen. The mask decides this in every frame, so no hand editing is needed.",
  "zh": "有了乾淨的人物遮罩，就可以再加一個好玩的立體效果。兩條白線放在照片和人物的中間。他舉起地圖的時候，就會蓋住白線。看起來就像他從螢幕裡走出來。每個畫格都由遮罩決定，不用手動修圖。",
  "qa": [
   {
    "en": "The idea comes from the course resource list of November 9: Stereoscopic effect with 2 lines.",
    "zh": "這個點子來自 11/9 的課程補充清單：Stereoscopic effect with 2 lines。"
   },
   {
    "en": "If the bars are drawn on top of him, they cut across his body, and the 3D look is gone.",
    "zh": "如果白線畫在人的上面，會切過他的身體，立體感就不見了。"
   }
  ]
 },
 "5": {
  "en": "This is a 12-second recording of the web page. With the fixed 120-degree green, a green fog covers the scene. With the automatic 94 degrees, the fog is gone. The background and the bars also change live.",
  "zh": "這是一段 12 秒的網頁操作錄影。用寫死的 120 度綠色，整個畫面蓋上一層綠霧。換成自動找到的 94 度，綠霧就不見了。背景和白線也都可以即時切換。",
  "qa": [
   {
    "en": "The number at the top right is the time for each frame. In this recording it reads about 45 milliseconds.",
    "zh": "右上角的數字是每個畫格花的時間，這段錄影大約是 45 毫秒。"
   },
   {
    "en": "The recording was made frame by frame by a script. Plugged in, the keying step alone takes 17.4 milliseconds.",
    "zh": "這段錄影是程式一格一格錄的；插電時單獨量去背是 17.4 毫秒。"
   }
  ]
 },
 "6": {
  "en": "So what is new here? The left picture uses pure green, 120 degrees. About 45 percent of the green stays, like a fog over the new photo. On the right, the corners set the color, so the fog is gone. Checking hue alone would cut about 2,400 extra pixels per frame. The four checks keep them.",
  "zh": "那這裡有什麼不一樣？左邊這張用的是純綠的 120 度。大約 45% 的綠色留了下來，像一層霧蓋在新照片上。右邊用四個角找顏色，綠霧就不見了。只看色相的話，每個畫格會多挖掉大約 2,400 個像素。四個條件一起判斷，就能保住它們。",
  "qa": [
   {
    "en": "Dark hair is the hard part, because its color is noisy.",
    "zh": "深色頭髮最難處理，因為它的顏色很雜。"
   },
   {
    "en": "Plugged in, removing the green takes about 17 milliseconds per frame.",
    "zh": "插電時去背每個畫格大約 17 毫秒。"
   },
   {
    "en": "Most of those 2,400 pixels are on his outline. Only 173 to 374 of them are holes inside the body.",
    "zh": "這 2,400 個像素大多在輪廓邊緣，身體裡面的破洞只有 173 到 374 個。"
   },
   {
    "en": "The edge is cleaned in three steps: shrink the mask by 1 pixel, average 3 by 3, and lower the green at the edge.",
    "zh": "邊緣分三步處理：遮罩縮 1 個像素、3×3 平均、再把邊緣的綠色壓低。"
   },
   {
    "en": "Very thin hair is still hard. A neural network for matting is listed as future work in Section 8.2.",
    "zh": "很細的頭髮還是不好處理，報告 8.2 節把神經網路去背列為之後可以做的事。"
   }
  ]
 },
 "7": {
  "en": "The second effect is temporal clones. These three players are the same person, at three moments. The program keeps the last 29 frames in memory. It draws him now, 0.6 seconds ago, and 1.2 seconds ago. The oldest is drawn first, so the newest stays in front. Each copy shrinks to 75 percent, so all three fit.",
  "zh": "第二個特效是時間分身。這三個球員其實是同一個人，在三個不同的時間點。程式把最近 29 個畫格存在記憶體裡。它同時畫出現在、0.6 秒前和 1.2 秒前的他。最舊的先畫，所以最新的會留在最前面。每個分身縮小成 75%，三個人才放得下。",
  "qa": [
   {
    "en": "Shrinking uses inverse mapping and bilinear interpolation from Chapter 5. The two copies move 203 pixels to the left and right.",
    "zh": "縮小用的是第五章的反向對應和雙線性內插，兩個分身各往左右移 203 像素。"
   }
  ]
 },
 "8": {
  "en": "The same memory gives two more effects. The first is a fading trail. Five poses are stacked, from light to dark. Each pose stays sharp, so his hands are easy to follow.",
  "zh": "同一塊記憶體還能做出兩個效果。第一個是漸淡殘影。五個動作疊在一起，從淡到濃。每個動作都很清楚，很容易看出他的手怎麼動。",
  "qa": [
   {
    "en": "The five layers have opacity 0.2, 0.35, 0.5, 0.7 and 1.0, five frames apart.",
    "zh": "五層的不透明度是 0.2、0.35、0.5、0.7、1.0，每層隔 5 個畫格。"
   },
   {
    "en": "Layers and transparency are from Chapter 3.",
    "zh": "圖層和透明度是第三章的內容。"
   }
  ]
 },
 "9": {
  "en": "The second is a time warp. The top row shows now. The bottom row shows one second ago. So when he moves, his body bends like rubber. Each row mixes two nearby frames, so the bend looks smooth.",
  "zh": "第二個是時間扭曲。最上面一列是現在，最下面一列是一秒前。所以他一動，身體就像橡皮一樣彎掉。每一列都混合相鄰的兩個畫格，彎的地方才會順。",
  "qa": [
   {
    "en": "Python recomputed all 540 rows, more than 1.5 million values, and none were different.",
    "zh": "Python 重算了全部 540 列、超過 150 萬個數值，沒有一個不一樣。"
   },
   {
    "en": "The closest idea in the lectures is interlaced scanning in Chapter 10.",
    "zh": "講義裡最接近的是第十章的交錯掃描。"
   }
  ]
 },
 "10": {
  "en": "This 13-second recording shows the controls. Moving the time slider spreads the three clones apart. The time warp also has a ring pattern and a ripple pattern.",
  "zh": "這段 13 秒的錄影是操作的畫面。拉動時間滑桿，三個分身就拉開了。時間扭曲還有同心圓和水波兩種樣子。",
  "qa": [
   {
    "en": "In the ring pattern, the time depends on the distance from the center. The ripple pattern uses a wave instead.",
    "zh": "同心圓是看離中心多遠來決定時間，水波則是用一圈一圈的波來決定。"
   },
   {
    "en": "The Python check covers the row pattern only.",
    "zh": "Python 只核對了逐列的那一種。"
   }
  ]
 },
 "11": {
  "en": "So what is new here? On the left, simple full-size copies cut off his shoulders. The program scans the whole clip first, then sets the size and place. Now all three fit. The memory holds only 29 frames, about 75 megabytes instead of 207. The fading trail shares that memory for free. The time warp mixes one second of frames in 2.3 milliseconds.",
  "zh": "那這裡有什麼不一樣？左邊直接疊原尺寸，肩膀就被切掉了。程式先掃過整段影片，再決定大小和位置。這樣三個人都放得進來。記憶體只存 29 個畫格，大約 75 MB，原本要 207 MB。漸淡殘影共用這塊記憶體，不用多花。時間扭曲混合一秒的畫格，只要 2.3 毫秒。",
  "qa": [
   {
    "en": "The first version kept 50 frames and used 207 megabytes. Keeping 29 frames and storing the mask in 8 bits brings it to 75.",
    "zh": "第一版存 50 個畫格、用掉 207 MB；改成存 29 個，遮罩改用 8 位元整數，就降到 75 MB。"
   },
   {
    "en": "In the first version, the side copies lost 53 and 64 pixels at the shoulders.",
    "zh": "第一版左右兩個分身的肩膀，分別被切掉 53 和 64 個像素。"
   },
   {
    "en": "This ring-buffer design is not in the lectures. It was added for this project.",
    "zh": "這種環狀緩衝的設計講義沒有教，是這個專題加的。"
   }
  ]
 },
 "12": {
  "en": "The third effect is the emoji mirror. The frame is cut into small squares, 20 by 20 pixels. Each square keeps one average color. Then each square gets the closest of 256 emoji. The color error goes to the next squares, so skin and sand look right. In the end, one frame is only 1,296 small numbers, one byte each.",
  "zh": "第三個特效是 Emoji 鏡子。畫面切成 20×20 像素的小方格。每個方格只留一個平均顏色。接著每個方格換成 256 個 emoji 裡最接近的那一個。顏色的誤差會傳給旁邊的方格，皮膚和沙灘的顏色才會對。最後，一個畫格只剩 1,296 個編號，每個一個位元組。",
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
    "en": "Passing the error to the neighbors is called error diffusion, or Floyd–Steinberg dithering.",
    "zh": "把誤差傳給鄰居叫誤差擴散，也就是 Floyd–Steinberg 抖動。"
   }
  ]
 },
 "13": {
  "en": "Each frame is now a small table of numbers. So the project adds a codec: EMJ2. A codec packs video into fewer bytes. EMJ2 only sends the squares that changed. They are the red boxes. It guesses each change from its neighbors and from older frames. On the dance clip, it needs 3.81 kilobytes per second. xz is a strong zip tool. We give it the same frames, in order. EMJ2 is still 7.8 percent smaller. A separate Python program decodes all 23 test files. They match bit for bit.",
  "zh": "現在每個畫格只是一張小小的編號表。所以這個專題再加一個編碼器：EMJ2。編碼器就是把影片壓成更少的位元組。EMJ2 只送有改變的方格，也就是這些紅框。它從旁邊的方格和之前的畫格，去猜每一個改變。在跳舞的影片上，它每秒只要 3.81 KB。xz 是很強的壓縮工具，我們給它同樣的畫格，照順序壓。EMJ2 還是小了 7.8%。另外一支 Python 程式解開全部 23 個測試檔，每個位元都一樣。",
  "qa": [
   {
    "en": "On the dance clip: zlib 5.33, the first version EMJ1 4.45, xz 4.13, and EMJ2 3.81 kilobytes per second.",
    "zh": "跳舞影片上：zlib 5.33、第一版 EMJ1 4.45、xz 4.13、EMJ2 3.81 KB/s。"
   },
   {
    "en": "With a full key frame every 4 seconds, the dance clip needs 4.00 kilobytes per second, still under xz.",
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
  "en": "This chart tests EMJ2 on four clips. On the three clips with a still background, EMJ2 is 2.4 to 7.8 percent smaller. When the camera moves, xz is still smaller: 10 against 13 kilobytes per second. One surprise: sending only the difference made the data bigger. The emoji numbers jump a lot, so their differences are messy. So EMJ2 copies an exact match from a neighbor instead.",
  "zh": "這張圖用四段影片來測 EMJ2。背景不動的三段影片，EMJ2 都比 xz 小 2.4% 到 7.8%。鏡頭在移動的那一段，xz 還是比較小：10 對 13 KB/s。一個意外的發現：只送差值，資料反而變大。emoji 的編號跳得很大，相減之後反而更亂。所以 EMJ2 改成直接沿用鄰居一模一樣的編號。",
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
    "en": "If xz can read the whole video first and reorder it, the dance clip gets 3.55 kilobytes per second. EMJ2 must send one frame at a time.",
    "zh": "如果 xz 可以先讀完整段影片再重新排列，跳舞影片可以到 3.55 KB/s；EMJ2 必須一個畫格一個畫格送。"
   },
   {
    "en": "With lossy settings from 4 to 32, EMJ2 is both smaller and closer in color than the first version.",
    "zh": "有損門檻從 4 到 32，EMJ2 都比第一版更小，遠看的顏色誤差也更小。"
   },
   {
    "en": "The difference trick raised the bits per number from 5.64 to 6.90.",
    "zh": "相減的做法讓每個編號從 5.64 位元變成 6.90 位元。"
   }
  ]
 },
 "15": {
  "en": "This 17-second recording tests flicker and lost data. With caching on, the red boxes stay on the dancer. With full re-dithering, the still background on his right and below starts to flicker. Next, the page encodes and decodes EMJ2 side by side. Dropping one frame breaks the picture on the right. Sending one key frame, a full picture, fixes it on the next frame.",
  "zh": "這段 17 秒的錄影測試閃爍和資料遺失。開啟快取時，紅框只留在舞者身上。改成每格全部重算，他右邊和下方不動的背景就開始閃。接著網頁左右兩邊同時編碼和解碼 EMJ2。丟掉一個畫格，右邊的畫面就壞掉了。補送一張完整的關鍵畫格，下一格就恢復了。",
  "qa": [
   {
    "en": "In a test file with a key frame every 4 seconds, dropping frame 50 breaks 18.6 percent of the squares, 49.5 percent one second later, and 0 at the next key frame.",
    "zh": "在每 4 秒一張關鍵畫格的測試檔裡，丟掉第 50 格之後，下一格錯 18.6%，一秒後錯 49.5%，到下一張關鍵畫格就歸零。"
   },
   {
    "en": "The web page sends a key frame only when you press the button. Sending one on a timer is called a GOP.",
    "zh": "網頁上要按按鈕才會補送關鍵畫格；固定時間自動送就叫 GOP。"
   }
  ]
 },
 "16": {
  "en": "So what is new here? Most photo mosaics are still. This one runs live, 24 frames per second. Each emoji is tried on a black and a white background. That gives 2,184 choices, and the program picks 256 that are far apart. The color error drops from 36.4 to 11.5. Without caching, 261 background squares flash at 6 seconds. With caching, the still background does not flash at all.",
  "zh": "那這裡有什麼不一樣？一般的照片馬賽克是靜態的，這個是每秒 24 格即時跑。每個 emoji 都放在黑底和白底上試。這樣有 2,184 個選擇，程式挑出 256 個彼此差最遠的。顏色誤差從 36.4 降到 11.5。沒有快取的話，第 6 秒有 261 個背景方格在閃。有快取的話，不動的背景完全不會閃。",
  "qa": [
   {
    "en": "The emoji step takes only 1.5 to 6.8 milliseconds per frame. Removing the green comes before it.",
    "zh": "光是 Emoji 這一步，每個畫格只要 1.5 到 6.8 毫秒；去背在它前面另外算。"
   },
   {
    "en": "36.4 is the palette with black backgrounds only. Using black and white brings it to 11.5.",
    "zh": "36.4 是只有黑底的調色盤，黑底白底一起用才降到 11.5。"
   },
   {
    "en": "Dithering lowers the far-away color error from 6.70 to 3.06. Over 8 frames, background flicker drops from 238 to 0.",
    "zh": "抖動讓遠看的顏色誤差從 6.70 降到 3.06；8 個畫格平均，背景閃爍從 238 降到 0。"
   },
   {
    "en": "Ordered dithering from Chapter 6 also does not flicker, but the sand turns pink. Its error is 5.63.",
    "zh": "第六章的點圖樣抖動也不會閃，但沙灘會變粉紅色，誤差是 5.63。"
   }
  ]
 },
 "17": {
  "en": "The last effect is the wagon wheel. A camera takes 24 separate pictures every second. This wheel has eight spokes that look the same. So the picture repeats eight times in one turn. Chapter 2's sampling rule says: stay under 1.5 turns per second. Faster than that, the wheel seems to slow down, turn backwards, or stop. We call this temporal aliasing.",
  "zh": "最後一個特效是車輪倒轉。相機每秒拍的是 24 張分開的照片。這個輪子有八根長得一樣的輻條。所以轉一圈，畫面會重複八次。照第二章的取樣定理，它必須低於每秒 1.5 圈。再快的話，輪子看起來會變慢、倒轉，甚至停住。這就叫時間上的混疊。",
  "qa": [
   {
    "en": "At 2 turns per second, the wheel turns 30 degrees between pictures. The spokes are 45 degrees apart, so the eye sees it move 15 degrees backwards.",
    "zh": "每秒 2 圈時，兩張照片之間轉了 30 度；輻條之間隔 45 度，所以眼睛看到它倒退 15 度。"
   },
   {
    "en": "The sampling theorem, the Nyquist rate and aliasing are in Chapter 2.",
    "zh": "取樣定理、Nyquist 頻率和混疊都在第二章。"
   }
  ]
 },
 "18": {
  "en": "Real cameras do not take a picture in zero time. So the project adds two real camera models. First, the shutter stays open for 1/24 of a second. The moving spokes get blurry. It works like a blur filter in time. At 3 turns per second, the spokes blend into smooth grey.",
  "zh": "真的相機拍照，不是一瞬間就完成。所以專題加了兩種真實相機的模型。第一種是快門打開 1/24 秒。轉動的輻條會變模糊，就像時間上的模糊濾鏡。每秒 3 圈的時候，輻條會糊成一片灰。",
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
  "en": "The second model is a rolling shutter, like most phone cameras. It reads the picture row by row, from top to bottom. The wheel keeps turning while it reads. So the straight spokes look bent. If you film a fan with your phone, you can see the same thing.",
  "zh": "第二種是捲動快門，大部分手機相機都是這樣。它從上到下，一列一列讀畫面。讀的時候，輪子還在轉。所以直的輻條看起來是彎的。用手機拍電風扇，也會看到一樣的情況。",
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
  "en": "This 14-second recording shows the wheel page. At 3 turns per second with 8 spokes, the wheel looks still. With 7 spokes it turns backwards, and with 9 it turns forwards. The prediction at the top is right each time. Last, a rolling shutter at 5 turns per second bends the spokes.",
  "zh": "這段 14 秒的錄影是車輪的網頁。每秒 3 圈、8 根輻條的時候，輪子看起來是停住的。改成 7 根就倒轉，改成 9 根就正轉。上面的預測每一次都對。最後打開捲動快門、每秒 5 圈，輻條就彎了。",
  "qa": [
   {
    "en": "Changing the frame rate also flips it. At 22 frames per second it looks forward, and at 26 it looks backwards.",
    "zh": "改相機每秒的張數也會反過來：每秒 22 張看起來正轉，26 張看起來倒轉。"
   }
  ]
 },
 "21": {
  "en": "So what is new here? Textbooks usually use a clock with one hand. A real wheel has many spokes, so the picture repeats more often. The program predicts what we see, for any spokes and any frame rate. The web page measured the blur at 98 points, and they follow the formula. The biggest error is only 0.0046. For the rolling shutter, the biggest error is 0.26 degrees.",
  "zh": "那這裡有什麼不一樣？課本通常用只有一根指針的時鐘來講。真的輪子有很多根一樣的輻條，所以畫面重複得更頻繁。程式可以預測我們看到的轉速和方向，輻條幾根、每秒幾張都可以。網頁量了 98 個點的模糊程度，都跟公式一樣。最大的誤差只有 0.0046。捲動快門的最大誤差是 0.26 度。",
  "qa": [
   {
    "en": "The 98 points are 49 speeds with two shutters, measured in the browser. Python measured 10 of them again and got the same numbers.",
    "zh": "98 個點是 49 種轉速乘兩種快門，在網頁上量的；Python 另外重量其中 10 個點，結果一樣。"
   },
   {
    "en": "The textbook's Figure 2.9 has one hand. This project extends it to any number of spokes.",
    "zh": "課本的 Figure 2.9 只有一根指針，這個專題推廣到任意根輻條。"
   },
   {
    "en": "In the exposure video, two wheels read 0.13 and 0.16, against 0.14 and 0.17 predicted. The video measures its own picture, dark spokes on a light background. The 98-point check uses white spokes on black, so the numbers differ by about 0.01.",
    "zh": "曝光影片裡有兩個輪子量到 0.13、0.16，預測是 0.14、0.17。影片量的是畫面上淺底深色的輪子，98 點的核對用的是黑底白輪子，所以會差 0.01 左右。"
   }
  ]
 },
 "22": {
  "en": "To finish, here are the four main points. Chroma keying finds the green by itself and adds a 3D trick. Temporal clones fit three people, a trail and a time warp in small memory. The emoji mirror does not flicker. Its codec beats xz when the background is still. The wagon wheel works for any spokes, with two real camera models. All four effects run live in the browser, and Python checks the key numbers.",
  "zh": "最後整理四個重點。綠幕去背會自己找綠色，還加上立體效果。時間分身用很少的記憶體，做出三個分身、殘影和時間扭曲。Emoji 鏡子不會閃，它的編碼器在背景不動的影片上贏過 xz。車輪倒轉適用任意根輻條，還有兩種真實相機的模型。四個特效都在瀏覽器即時執行，重要的數字都用 Python 核對過。",
  "qa": [
   {
    "en": "The lectures teach the ideas on single pictures. This project runs them on live video and adds auto calibration, ring buffers, cached dithering, the EMJ2 codec and checked camera models.",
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
  "en": "The videos come from Mixkit, and the photos come from Wikimedia Commons. They are free to use. The white bar idea comes from our course list.",
  "zh": "影片來自 Mixkit，照片來自 Wikimedia Commons。它們都可以免費使用，白線的點子來自課程補充清單。",
  "qa": []
 },
 "24": {
  "en": "That is all for my talk. Thank you for listening. I'm happy to take your questions.",
  "zh": "我的報告到這裡，謝謝大家聆聽。歡迎大家提問。",
  "qa": []
 }
};
