// 這個檔案是 tools/make_notes.js 從 簡報/talk.js 產生的，不要直接改
window.DECK_NOTES = {
 "1": {
  "en": "Good afternoon everyone, I'm 林廷叡. My final project is Design and Implementation of Browser-Based Real-Time Video Effects: From Chroma Keying to Temporal Aliasing. For short, I call it the Multimedia Magic Mirror. In class, every method is shown on one clean still image. The moment you run them on live video, every single one breaks. I solved those failures from scratch in the browser, verified independently in Python.",
  "zh": "各位老師、同學大家好，我是林廷叡。我的期末專題題目是「網頁端即時影片特效之設計與實作：從去背合成到取樣混疊」。簡稱多媒體魔術鏡。上課講義都是用單張靜態圖片講公式。但只要放進真實動態影片即時跑，每一招都會當場壞掉。我不用外部視覺套件，親手在瀏覽器解決這些問題，並以 Python 獨立驗證。",
  "qa": []
 },
 "2": {
  "en": "Here are the four effects running across this virtual studio. Chroma keying replaces the green screen automatically, and adds split-depth 3D. Temporal clones show the same person at three moments, plus a fading trail and time warp. The emoji mirror builds a 256-emoji mosaic, plus our EMJ2 streaming video codec. And wagon-wheel aliasing predicts backwards spin for any wheel, plus two real-camera shutter models. After each effect, I will also show a short browser recording of its interactive controls.",
  "zh": "先快速看過這四個特效。自動綠幕去背可以即時換背景，還加上立體錯覺。時間分身讓同一個人同時出現三個時間點，再延伸出殘影跟時間扭曲。Emoji 鏡子把影片即時拼成 256 色馬賽克，還附帶自製的 EMJ2 視訊編碼器。車輪倒轉能預測任意輻條的倒轉現象，並模擬兩種真實相機快門效應。每個特效後面我都會穿插一段十幾秒的瀏覽器實作錄影，直接看即時操作效果。",
  "qa": [
   {
    "en": "If asked how one frame is made: JavaScript reads each pixel's RGBA values, computes the effect, and writes back to the HTML5 Canvas. The browser only decodes video and draws emoji glyphs.",
    "zh": "如果被問一格畫面怎麼做：JavaScript 讀出每個像素的 RGBA，逐像素算完再寫回 HTML5 Canvas，瀏覽器只負責影片解碼跟畫 Emoji。"
   },
   {
    "en": "Plugged in on this laptop, chroma keying takes 17.4 ms per frame; on battery it slows to 78 ms due to CPU throttling.",
    "zh": "插電時去背加合成每格約 17.4 毫秒，用電池因降頻會掉到 78 毫秒。"
   },
   {
    "en": "Lecture mapping: concepts build on Chapters 2, 3, 5, 6, and 10 (sampling, layers, compositing, colour models, and temporal video) plus Syllabus slide 7 (arithmetic coding). Table 1.2 in the report maps every item.",
    "zh": "對應講義第 2、3、5、6、10 章及課綱第 7 張算術編碼，報告表 1.2 有完整對照。"
   }
  ]
 },
 "3": {
  "en": "Let's start with chroma keying. This breakdown shows one frame going through six steps. First, the program samples the four corners to find the screen's actual green hue. Then each pixel must pass four checks in HSV and RGB space. Close hue, enough saturation, enough brightness, and green stronger than red and blue. Only pixels passing all four are removed, followed by edge cleanup and compositing.",
  "zh": "先從綠幕去背開始。這段影片把一格畫面拆成六個步驟。程式先抓畫面四個角，自動算出這塊綠幕真實的色相。接著每個像素都要通過 HSV 跟 RGB 的四個條件。色相要夠近、飽和度跟亮度要夠，而且綠要比紅跟藍多。四個都符合才會挖掉，最後修乾淨邊緣再合成到新背景。",
  "qa": [
   {
    "en": "Lecture link: HSV colour space is from Chapter 6; alpha compositing p = αp1 + (1 − α)p2 and 3×3 averaging are from Chapter 5.",
    "zh": "講義對應：HSV 色彩空間在第六章，Alpha 合成公式 p = αp1 + (1 − α)p2 跟 3×3 平均濾波在第五章。"
   },
   {
    "en": "Why HSV instead of YCbCr: HSV separates hue from brightness, keeping unevenly lit green inside one hue band. The fourth gate, G − max(R, B), acts as a chroma-difference check like U/V in Chapter 6, slide 28.",
    "zh": "為什麼用 HSV 不用 YCbCr：HSV 把色相跟亮度分開，受光不均的綠幕仍會落在同段色相；第四條件 G − max(R, B) 就是色差判斷，跟第六章第 28 張的 U、V 類似。"
   },
   {
    "en": "Chapter 10 link: a per-frame mask is a track matte (slides 47–48), generated automatically here.",
    "zh": "第十章連結：逐格產生的遮罩就是 track matte（第 47、48 張），這裡全自動生成。"
   }
  ]
 },
 "4": {
  "en": "With a clean foreground mask, we can add a split-depth 3D effect. Two white bars sit right between the background photo and the person. When he steps forward or lifts the map, the foreground covers the bars. That occlusion tricks the eye into seeing him step out of the screen. No manual masking — the matte decides it frame by frame.",
  "zh": "有了乾淨的前景遮罩，就可以順勢加上立體錯覺。把兩條白線夾在背景照片跟人物中間。他往前走或舉起地圖時，前景就會自然蓋住白線。這個前後遮擋關係會讓眼睛覺得他直接走出螢幕。完全不用手動修圖，每一格都由遮罩自動決定。",
  "qa": [
   {
    "en": "Idea source: course resource list (Nov 9), \"Stereoscopic effect with 2 lines.\"",
    "zh": "靈感來自 11/9 課程補充清單：Stereoscopic effect with 2 lines。"
   },
   {
    "en": "Drawing the bars on top slices across the subject and flattens the depth. The report compares both orders side by side.",
    "zh": "白線若畫在最上層會切過人物，立體感就不見了，報告裡有兩種畫法對照圖。"
   }
  ]
 },
 "5": {
  "en": "Here is a 12-second recording of our browser interface running live. Turning on fixed 120-degree green immediately washes the fjord in green fog. Switching back to auto 94-degree clears it, and scenes or split-depth bars toggle live.",
  "zh": "這裡直接看一段 12 秒的瀏覽器實作錄影。打開寫死 120 度，整片峽灣瞬間罩上綠霧。切回自動 94 度立刻清澈，換背景跟立體錯覺白線也能即時切換。",
  "qa": [
   {
    "en": "Top right readout shows real per-frame computation time in milliseconds (~17 ms on AC power).",
    "zh": "右上角即時顯示單格運算毫秒數（插電約 17 毫秒）。"
   }
  ]
 },
 "6": {
  "en": "Look at the comparison: hard-coding fixed 120-degree green leaves a 45-percent veil over the sky. Sampling the four corners calibrates the real 94-degree backdrop automatically — zero sliders needed. Real screens are never pure green, and dark hair has noisy hue in HSV space. Combining all four checks avoids ~2,400 false holes per frame, running live in 17 ms.",
  "zh": "看這組對照圖：未校準寫死純綠 120 度，整片天空會罩上一層 45% 的綠霧。我改成從四角自動抓真實的 94 度背景色相，換影片完全不用拉滑桿。而且深色頭髮在低飽和下色相雜訊很多，只看色相容易破洞。四個條件同時把關，每格少掉約 2,400 個誤挖破洞，即時跑只要約 17 毫秒。",
  "qa": [
   {
    "en": "Exact numbers: screen hue is 94° (not 120° pure green). Hue alone cuts ~2,400 extra pixels per frame inside hair and shadows.",
    "zh": "具體數據：這支影片綠幕色相是 94 度（不是純綠 120 度）；只看色相每格會多誤刪約 2,400 個像素。"
   },
   {
    "en": "Edge pipeline: 1-px erosion, 3×3 box blur, and green capped at the average of red and blue along the boundary.",
    "zh": "邊緣處理：遮罩縮 1 像素、3×3 平均柔化，邊緣處將綠色壓到不超過紅藍平均。"
   },
   {
    "en": "Scope vs. deep matting: fixed HSV/RGB gates assume a saturated green screen and cannot resolve sub-pixel hair strands; deep neural matting is noted in Section 8.2 as future work.",
    "zh": "邊界與深度摳圖對照：四條件色鍵假設均勻綠幕，無法單獨分離極細髮絲，報告 8.2 節已將輕量級神經網路去背列為未來延伸。"
   }
  ]
 },
 "7": {
  "en": "Second effect: temporal clones. All three players are the same person from three moments in time. The program buffers the last 29 pre-keyed frames in a rolling ring buffer. It composites him now, 0.6 seconds ago, and 1.2 seconds ago — oldest first.",
  "zh": "第二個特效是時間分身。畫面上三位其實是同一個人，來自三個不同時間點。程式會把最近 29 格去背好的畫面存在環狀緩衝區裡。同時畫出現在、0.6 秒前跟 1.2 秒前的他，由舊到新疊加讓現在留在最前面。",
  "qa": [
   {
    "en": "Each clone scales to 75% via inverse mapping + bilinear interpolation (Chapter 5), shifted ±203 pixels.",
    "zh": "每個分身用第五章反向對應加雙線性內插縮成 75%，左右各偏移 203 像素。"
   }
  ]
 },
 "8": {
  "en": "Building on that ring-buffer design, I added two temporal extensions. First is a fading motion trail: five copies layered with rising opacity. Unlike motion blur, every pose stays sharp, making fast hand motion easy to trace.",
  "zh": "沿用這個環狀緩衝架構，我再延伸出兩個時間特效。第一個是漸淡殘影，把五個時間點由淡到濃疊在原位。跟一般動態模糊不同，每個動作都清清楚楚，手部軌跡一目了然。",
  "qa": [
   {
    "en": "Opacities are 0.2, 0.35, 0.5, 0.7, and 1.0, spaced 5 frames apart at 24 fps.",
    "zh": "五層不透明度為 0.2、0.35、0.5、0.7、1.0，在 24 fps 下各隔 5 格。"
   },
   {
    "en": "Lecture link: layer transparency and alpha compositing from Chapter 3.",
    "zh": "對應講義第三章的圖層透明度與疊合。"
   }
  ]
 },
 "9": {
  "en": "Second is a slit-scan time warp. The top row shows the present, while the bottom row shows one second ago. When the dancer moves, his body bends like rubber. Each row blends two neighbouring frames so the curve stays smooth.",
  "zh": "第二個是逐列時間扭曲。畫面最上面是現在，越往下時間越舊，最下面是一秒前。人物一動，身體上下對應不同時間點，看起來就像橡皮一樣彎掉。每一列都對相鄰兩格做線性內插，彎曲邊緣才不會一階一階的。",
  "qa": [
   {
    "en": "Python verification recomputed all 540 rows (1,555,200 pixel values) with zero mismatch.",
    "zh": "Python 從儲存資料逐列重算全部 540 列、155 萬個數值，跟網頁完全一致。"
   },
   {
    "en": "Closest lecture concept: interlaced scanning in Chapter 10; row blending is 1D linear interpolation in time.",
    "zh": "講義最接近的是第十章交錯掃描，逐列混合則是時間軸上的一維線性內插。"
   }
  ]
 },
 "10": {
  "en": "Watch this 13-second recording of our browser interface. Dragging the time offset slider spreads the three poses further apart. Switching to time warp lets us toggle rows, radial rings, and spacetime ripples live.",
  "zh": "接著看這段 13 秒的時間分身介面實作錄影。拉大時間間隔滑桿，三個分身的動作立刻拉開。切到時間扭曲後，還能即時切換逐列、同心圓擴散與時空水波。",
  "qa": [
   {
    "en": "Radial maps time by distance from the frame center; Ripple applies a sinusoidal radial time wave.",
    "zh": "Radial 依距畫面中心距離取樣時間；Ripple 以正弦同心波交替現在與 1 秒前。"
   }
  ]
 },
 "11": {
  "en": "Look at the naive version: stacking full-size copies clips both shoulders off the frame. My pre-scan measures clip bounds first so all three clones scale and fit automatically. Trimming the ring buffer to 29 frames cuts memory from 207 down to 75 megabytes. Fading trail reuses those exact 29 frames with zero extra memory. Time warp uses a separate 1-second ring buffer and blends 540 rows in 2.3 ms.",
  "zh": "看左邊的直覺做法：直接疊原尺寸，左右分身的肩膀整塊被切掉。我改成先預掃整段活動範圍再自動縮放排版，三個人都完整入鏡。環狀緩衝區壓到剛好 29 格，記憶體從 207 MB 降到約 75 MB。漸淡殘影直接共用這 29 格，完全不佔額外記憶體。時間扭曲另用同架構存 1 秒畫格，混合全 540 列只要 2.3 毫秒。",
  "qa": [
   {
    "en": "First prototype buffered 50 frames (207 MB) and clipped left/right clones by 53 and 64 pixels.",
    "zh": "第一版存 50 格吃掉 207 MB，左右分身還分別被切掉 53 跟 64 像素。"
   },
   {
    "en": "Ring-buffered video compositing is not in the lectures — added specifically for this project.",
    "zh": "環狀畫格緩衝講義沒教，是本專題自己設計的架構。"
   }
  ]
 },
 "12": {
  "en": "Third effect: the live emoji mirror. Each frame splits into small square cells, keeping one average colour per cell. Each cell maps to our 256-emoji palette using error diffusion to preserve skin and sand. A full 960-by-540 frame shrinks to just 1,296 single-byte indices.",
  "zh": "第三個特效是即時 Emoji 鏡子。畫面切成小方格，每格取平均顏色。接著對應到 256 色 Emoji 調色盤，並用誤差擴散保留自然色調。處理完後，一整張 960×540 畫面就只剩 1,296 個 1-byte 編號。",
  "qa": [
   {
    "en": "At 20-px cells, raw frame data drops from 1,555,200 bytes to 1,296 bytes plus the palette.",
    "zh": "20 像素方格下，資料量從 155 萬位元組降到 1,296 位元組加一份調色盤。"
   },
   {
    "en": "Lecture link: indexed colour (Chapter 6) and vector quantization (Chapter 10, slide 32), with the 256 emoji as the codebook.",
    "zh": "對應第六章索引色與第十章第 32 張向量量化，256 個 Emoji 就是碼本。"
   },
   {
    "en": "Block averaging acts as a box low-pass pre-filter, reducing spatial aliasing.",
    "zh": "每格先平均等於取樣前低通濾波，能降低空間混疊。"
   }
  ]
 },
 "13": {
  "en": "Since each frame is a tiny index grid, I built a streaming codec — EMJ2. My first RLE-plus-Huffman version hit 4.45 KB/s, beating zlib, but still trailed frame-order xz. EMJ2 uses 30-bit arithmetic coding and a 32-context 2D change mask. It adds an 8-neighbour exact-match cascade plus global and 6-by-3 motion compensation. It hits 3.81 KB/s — beating frame-order xz on all three static clips at 0.11 ms. An independent pure-Python decoder verifies all 23 unique bitstreams bit for bit.",
  "zh": "既然每格只是一張小編號表，我設計了一套時空脈絡視訊編碼器 EMJ2。第一版 RLE 加 Huffman 壓到 4.45 KB/s，贏了 zlib，但還輸畫格順序的 xz。EMJ2 改用 30 位元算術編碼與 32 脈絡二維變動遮罩。再加上 8 鄰居精確預測，以及全域與 6×3 區塊運動補償。最終壓到每秒 3.81 KB，三段靜止背景全勝畫格順序 xz，編碼只要 0.11 毫秒。獨立寫的純 Python 解碼器逐位元核對了全部 23 份獨立位元流，完全零誤差。",
  "qa": [
   {
    "en": "Ablation on 384-frame dancing clip (61 KB): zlib 5.33, bz2 4.91, EMJ1 4.45, frame-order xz -9e 4.13, EMJ2 3.81 KB/s (−7.8% vs xz). Even with 4-second GOP I-frames (GOP=96), EMJ2 is 4.00 KB/s — still beating frame-order xz.",
    "zh": "384 格跳舞影片消融（61 KB）：zlib 5.33、bz2 4.91、EMJ1 4.45、畫格順序 xz -9e 4.13、EMJ2 3.81 KB/s（省 7.8%）；連每 4 秒插一次關鍵畫格（GOP=96）也只要 4.00 KB/s，依然勝過畫格順序 xz。"
   },
   {
    "en": "Lecture link: RLE and Huffman (Ch 5, slides 10–11), arithmetic coding (Syllabus, slide 7 Extra Materials), motion compensation and GOP I-pictures (Ch 10, slides 39 & 41).",
    "zh": "對應第五章第 10～11 張 RLE 與 Huffman、課綱第 7 張算術編碼補充教材，以及第十章第 39、41 張運動補償與 GOP 關鍵畫格。"
   }
  ]
 },
 "14": {
  "en": "Here are the full four-clip benchmarks, rate–distortion curves, and ablation steps. Across all three static clips, EMJ2 beats frame-order xz by 2.4 to 7.8 percent. On synthetic panning, EMJ2 cuts EMJ1 31 percent, including 7.9 percent net from motion vectors. For every lossy threshold from 4 to 32, EMJ2 beats EMJ1 on both axes. One counterintuitive finding: standard DPCM differencing worsens entropy from 5.64 to 6.90 bits. Subtracting hue-grouped indices scatters jumps across 255 values, so EMJ2 uses exact-match prediction instead. We also note honest limits: panning drops across rows 0 to 4, and offline transposed xz hits 3.55 KB/s.",
  "zh": "這張圖整理了完整的四段影片實測、率失真曲線與消融階梯。三段靜止背景實拍影片上，EMJ2 全面勝過畫格順序 xz 2.4% 到 7.8%。合成運鏡上，EMJ2 比 EMJ1 省下 31%，其中運動補償單獨淨省 7.9%。在所有有損門檻 4 到 32，EMJ2 在位元率跟遠看誤差兩軸都嚴格領先 EMJ1。我們還發現一個反直覺現象：標準索引相減 DPCM 反而讓熵從 5.64 惡化到 6.90 位元。因為色相分組索引相減會把跳距打散成 255 種值，所以改採 8 鄰居精確命中。我們也誠實列出邊界：合成運鏡一致率沿第 0 到第 4 列遞減，整段轉置離線 xz 可達 3.55 KB/s。",
  "qa": [
   {
    "en": "Offline time-major (cell-major) baseline: buffering the whole video and transposing bytes into cell-major order lets xz -9e reach 3.55, 4.64, 3.25, and 9.23 KB/s (6.8%–29.0% smaller than streaming EMJ2; i.e., EMJ2 is 7.3%–40.9% larger). That requires buffering the entire video first, whereas EMJ2 compresses strictly one causal frame at a time.",
    "zh": "離線時間優先轉置基準：整段拍完再轉置給 xz -9e 可達 3.55、4.64、3.25、9.23 KB/s（比即時 EMJ2 小 6.8%～29.0%，亦即 EMJ2 較其大 7.3%～40.9%），但 EMJ2 是逐格即時串流。"
   },
   {
    "en": "DPCM empirical proof (dpcm_audit across 65,605 changed cells): raw indices use 145 symbols (top-10 cover 46.7%, H = 5.643 bits), while cur−prev mod 256 scatters across 255 symbols (median jump 42, top-10 drops to 26.7%, H = 6.904 bits, 46.28 → 56.62 KB). 8-neighbour exact matches hit 50.0% without MC (48.2% with MC); on misses, ref >> 6 selects 4 coarse grey/hue index bands.",
    "zh": "DPCM 實測證據（dpcm_audit 65,605 格）：原始索引佔 145 符號（前 10 佔 46.7%、熵 5.643 位元），相減分散成 255 差值（中位跳距 42、前 10 掉至 26.7%、熵 6.904 位元、46.28 → 56.62 KB）；8 鄰居命中率 50.0%（開 MC 48.2%），未命中以 ref >> 6 分 4 區段索引模型。"
   },
   {
    "en": "Synthetic pan top-5 rows (panning_top5): row 0 is completely unobstructed (0% fg, 95.3% match), while rows 1–4 contain 2.6%–19.3% foreground cells combined with 2D Floyd–Steinberg error propagation, dropping match to 53.6% on row 4 (72.2% avg). MC evaluates global search on all 239 frames, adopting 195 global pans and 4,622/17,106 blocks.",
    "zh": "合成運鏡頂部五列（panning_top5）：僅第 0 列完全無遮擋（0% 前景、95.3% 一致），第 1～4 列含 2.6%～19.3% 前景且疊加 2D 誤差擴散，一致率遞減至第 4 列 53.6%（五列均 72.2%）。全 239 格執行全域搜尋、採納 195 次全域平移與 4,622/17,106 區塊。"
   }
  ]
 },
 "15": {
  "en": "Now watch a 17-second browser recording testing flicker and packet loss. With caching on, red boxes hug only the dancer — zero on sand. Switching to Re-dither makes the whole sky explode in flickering red boxes. Next, live side-by-side EMJ2 encodes and decodes at ~4 KB/s with zero error. Click Drop 1 frame: arithmetic state desyncs and corrupts the receiver immediately. Click Send I-Frame: one key frame restores zero-error sync on the very next frame!",
  "zh": "接下來看 17 秒的實作錄影，直接測試閃爍與網路掉包。開啟快取時，差異紅框只安靜鎖在舞者身上，海灘零紅框。一換成全畫面重算，整片天空跟海灘立刻炸出狂閃紅框。接著開啟 EMJ2 雙畫面即時編解碼，穩定約 4 KB/s、零誤差。按下 Drop 1 frame 丟掉一格封包，算術編碼立刻錯位、右側畫面大面積崩壞。按下 Send I-Frame 補送關鍵畫格，下一格瞬間歸零復原——這就是 GOP 的功用！",
  "qa": [
   {
    "en": "Deterministic drop simulation (drop_sim on emj2_gop_96.emj2): dropping P-frame 50 corrupts 18.6% of cells on frame 51 and 49.5% after 1 s (frame 74), then resets to 0.0% at key frame 96.",
    "zh": "可重現單格掉包模擬（drop_sim）：丟棄第 50 格 P-Frame 後，第 51 格錯 18.6%、1 秒後第 74 格擴散至 49.5%，第 96 格關鍵畫格瞬間歸零 0.0%。"
   }
  ]
 },
 "16": {
  "en": "Unlike static photo mosaics, this runs live at 24 fps in under 7 ms. Picking 256 maximally spread emoji from 2,184 candidates cuts colour error from 36.4 to 11.5. Look at those 261 red boxes flashing across the sky at 6 seconds without caching. Caching the static background once drops flickering background cells straight to zero.",
  "zh": "一般照片馬賽克多半是靜態圖，這裡即時跑每秒 24 格，每格不到 7 毫秒。從 2,184 個候選挑出色彩最分散的 256 個，平均色差從 36.4 降到 11.5。看左邊那張：第 6 秒時如果每格全畫面重算抖動，靜止天空會閃爍 261 個紅框。把不動的背景只算一次並快取，右邊背景閃爍格數直接歸零。",
  "qa": [
   {
    "en": "Floyd–Steinberg error diffusion cuts far-away perceptual error from 6.70 to 3.06; the 8-frame flicker average drops from 238 to 0 (261 on the single 6.0 s frame shown).",
    "zh": "誤差擴散讓遠看視覺色差從 6.70 降到 3.06；八格平均背景閃爍由 238 歸零（圖示第 6 秒單格為 261）。"
   },
   {
    "en": "Why not Chapter 6 ordered dot dithering (slide 21)? I tested it: zero flicker, but it only adjusts luminance, leaving the sand pinkish (error 5.63 vs 3.06, Table 5.2).",
    "zh": "為什麼不用第六章第 21 張的點圖樣抖動：實測不會閃，但它只調亮度，沙灘還是偏粉紫，誤差 5.63 遠遜於誤差擴散的 3.06（表 5.2）。"
   },
   {
    "en": "verify_dither.py independently matches every cell index in Python.",
    "zh": "verify_dither.py 在 Python 重算誤差擴散，每格編號完全吻合。"
   }
  ]
 },
 "17": {
  "en": "Last effect: temporal aliasing, known as the wagon-wheel illusion. A 24-fps camera captures discrete snapshots rather than continuous motion. With eight identical spokes, the pattern repeats eight times every revolution. By Nyquist, 24 fps tracks at most 12 repeats — capping true motion at 1.5 rev/s. Any faster, and the wheel slows, reverses at 2 rev/s, or freezes at 3.",
  "zh": "最後一個特效是時間取樣混疊，也就是車輪倒轉現象。每秒 24 張的相機拍的是離散畫面，不是連續動作。八根一樣的輻條，每轉一圈圖案就會重複八次。照取樣定理，每秒 24 張最多跟得上每秒 12 次重複，所以轉速得低於每秒 1.5 圈才看得對。再快就會看起來變慢、每秒 2 圈倒轉，每秒 3 圈甚至直接停住。",
  "qa": [
   {
    "en": "At 2 rev/s, the wheel turns 30° per frame; with 45° spoke spacing, the eye connects to the previous spoke 15° behind, seeing 1 rev/s backwards.",
    "zh": "每秒 2 圈時兩張間實際順時針轉 30 度，因輻條間距 45 度，眼睛會連到前一根，看起來像倒退 15 度。"
   },
   {
    "en": "Lecture link: Chapter 2 sampling theorem, Nyquist rate, and aliasing.",
    "zh": "對應第二章取樣定理、Nyquist 頻率與混疊。"
   }
  ]
 },
 "18": {
  "en": "Real cameras don't snap instantaneously, so I added two physical shutter models. First is finite exposure: the shutter stays open for 1/24 of a second. Averaging motion across that window acts as a temporal low-pass filter. At 3 rev/s, each spoke sweeps a full gap, blending the wheel into smooth grey.",
  "zh": "真實相機不是瞬間拍完的，所以我加了兩種物理快門模型。第一種是快門持續打開 1/24 秒的有限曝光。把這段時間的畫面平均起來，就像時間域的低通濾波，高速輻條會糊掉。每秒 3 圈時每根輻條剛好掃完一整個間隔，輪子就糊成一片灰。",
  "qa": [
   {
    "en": "Each frame averages 64 sub-frames over 1/24 s. Spoke contrast follows sinc(πx) = sin(πx)/(πx), where x = N × speed × shutter_time.",
    "zh": "每張平均 1/24 秒內的 64 張子畫格；理論對比遵守 sinc(πx)，其中 x = 輻條數 × 轉速 × 快門時間。"
   },
   {
    "en": "At 1/48 s shutter, contrast returns to 0.64 at 3 rev/s. Mirrors Chapter 5 low-pass blur and Homework Part 3 supersampling.",
    "zh": "快門縮短到 1/48 秒時，每秒 3 圈對比回到 0.64；對應第五章低通濾波與作業 Part 3 超取樣。"
   }
  ]
 },
 "19": {
  "en": "Second is rolling shutter, just like a smartphone CMOS sensor. The sensor scans rows from top to bottom over 1/24 of a second. Because the wheel keeps turning during readout, straight spokes curve visibly. If you've ever filmed a spinning fan on your phone, this is the same physics.",
  "zh": "第二種是捲動快門，跟手機 CMOS 感光元件一樣。它是在 1/24 秒內由上往下一列一列讀取畫面。讀取期間輪子還在轉，直的輻條就會整個彎掉，也就是果凍效應。用手機拍電風扇看到葉片變彎，就是同樣的原理。",
  "qa": [
   {
    "en": "At 5 rev/s, each row rotates 0.139° more; measured across 140 rows within 0.26° of theory (0.1383° vs 0.1389°/row).",
    "zh": "每秒 5 圈時每往下一列多轉 0.139 度，實測 140 列與理論誤差在 0.26 度內。"
   },
   {
    "en": "Pre-rendering the wheel once and sampling rotated rows cut frame time 16× from 58 ms to 3.6 ms. Closest lecture concept: Chapter 10 interlace.",
    "zh": "改成預畫小圖再逐列反向取樣後，每格時間從 58 毫秒壓到 3.6 毫秒，快了 16 倍；最接近第十章交錯掃描。"
   }
  ]
 },
 "20": {
  "en": "Watch this 14-second browser recording testing the formula live. At 3 rev/s with 8 spokes, the right wheel appears completely frozen. Dragging spokes to 7 creeps backwards, 9 spins forwards, and 8 freezes again. Finally, enabling rolling shutter at 5 rev/s bends the spokes into visible curves.",
  "zh": "看這段 14 秒的實作錄影，直接驗證公式預測。每秒 3 圈、8 根輻條時，右邊對稱輪看起來完全停住。把輻條拖到 7 根變倒轉、9 根變正轉、8 根再停住，上方預測每次都對。最後切捲動快門配每秒 5 圈，筆直輻條立刻彎成曲線。",
  "qa": [
   {
    "en": "Changing camera fps flips direction too — forward at 22 fps, backwards at 26 fps for 8 spokes at 3 rev/s.",
    "zh": "調整相機每秒張數也會翻轉方向：8 根輻條每秒 3 圈時，22 fps 順轉、26 fps 倒轉。"
   }
  ]
 },
 "21": {
  "en": "Textbooks usually illustrate aliasing with a single clock hand. Real wheels have N identical spokes, multiplying the repetition rate by N. My simulator predicts apparent speed and direction live for any spoke count and fps. Look at the curve: all 98 measured circles match the sinc formula with ~0.0046 max error. That confirms real camera physics, not just a visual animation.",
  "zh": "課本解釋混疊通常只畫一根時鐘指針。真實車輪有 N 根相同輻條，重複頻率放大 N 倍。我的模擬器支援任意輻條數跟每秒格數，能即時預測人眼會看到怎麼轉。看下方曲線：Python 實測 98 個圓圈跟理論 sinc 公式最大誤差約 0.0046。這證實它符合真實相機物理，而不只是視覺動畫。",
  "qa": [
   {
    "en": "Textbook Figure 2.9 has one hand; generalizing to N-fold symmetry and verifying both shutter models across 98 contrast points and 140 rolling rows in Python grounds the simulation quantitatively.",
    "zh": "課本 Figure 2.9 只有單指針；推廣到 N 重對稱並以 Python 驗證 98 組對比點與 140 列捲動快門，讓這段模擬有完整定量佐證。"
   }
  ]
 },
 "22": {
  "en": "To wrap up, here are the four core contributions. Zero-tuning chroma keying with automatic split-depth 3D. Automatic live clones, a shared-buffer trail, and a 1-second time warp. A flicker-free emoji mirror with 3.81 KB/s EMJ2 — beating frame-order xz on static clips. And generalized N-spoke aliasing with two verified real-camera models. Everything runs live in the browser and is independently verified in Python.",
  "zh": "最後快速回顧四個模組的核心亮點。免調參自動去背，加上遮罩驅動的立體錯覺。自動縮放即時分身、共用緩衝的漸淡殘影，以及 1 秒時間扭曲。零背景閃爍的即時 Emoji 鏡子，附帶 3.81 KB/s EMJ2 編碼器——靜止影片全勝畫格順序 xz。任意輻條倒轉預測，加上兩種經公式驗證的真實快門模擬。全部在瀏覽器即時執行，並由獨立 Python 腳本完成數值核對。",
  "qa": [
   {
    "en": "Beyond lectures: lectures cover single-frame basics and high-level video concepts; this project implements per-pixel live video pipelines plus auto-calibration, ring-buffered warps, cached dithering, EMJ2 coding, and verified camera physics.",
    "zh": "跟課堂內容的差異：講義以單張原理與視訊觀念為主，本專題手寫即時逐像素引擎，並補齊自動校準、環狀緩衝扭曲、快取除閃、EMJ2 編碼與快門物理驗證。"
   }
  ]
 },
 "23": {
  "en": "Footage and photos use free Mixkit and Wikimedia licenses, and split depth comes from the course list.",
  "zh": "影片與照片皆取自 Mixkit 與 Wikimedia 免費授權，立體錯覺來自課程清單，程式與驗證全數自寫。",
  "qa": []
 },
 "24": {
  "en": "That wraps up my presentation. Thank you — happy to take any questions!",
  "zh": "以上就是我的報告，謝謝大家聆聽，歡迎提問與指教！",
  "qa": []
 }
};
