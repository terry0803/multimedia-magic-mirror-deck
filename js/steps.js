/* 每一頁的鏡頭、螢幕內容與畫面文字（24 頁：四個特效各穿插 12～17 秒精簡實作介面錄影＋EMJ2 深度實驗頁，免現場 Alt+Tab）。
   四個特效各有專屬區域：綠幕大螢幕（去背）、左牆投影幕（分身）、化妝鏡（Emoji）、右牆電視角落（車輪）。
   同區內容頁鏡頭不動，換特效時平滑巡航；每段末頁退至全景搭配結構化毛玻璃重點卡片。 */
(function () {
  'use strict';
  const D = window.Deck;
  D.PAGES = 24;
  D.ACTS = {
    1: ['Overview', '開場總覽'],
    2: ['Chroma Keying', '綠幕去背'],
    3: ['Temporal Clones', '時間分身'],
    4: ['Emoji Mirror', 'Emoji 鏡子'],
    5: ['Wagon-Wheel', '車輪倒轉'],
    6: ['Summary & Q&A', '總結與提問']
  };
  const EB = (a, suffixEn, suffixZh) => `${D.ACTS[a][0].toUpperCase()}${suffixEn ? ' · ' + suffixEn : ''}<em>${D.ACTS[a][1]}${suffixZh ? ' · ' + suffixZh : ''}</em>`;
  const TV = (deg, d, y, ty) => { const a = deg * Math.PI / 180, c = [-4.7, 1.5, -1.9]; return { p: [c[0] + Math.cos(a) * d, y, c[2] + Math.sin(a) * d], t: [c[0], ty, c[2]], fov: 30 }; };
  const MR = (dx, d, y) => ({ p: [2.9 + dx, y, -5.46 + d], t: [2.9, 1.7, -5.46], fov: 30 });
  const PJ = (x, y, z) => ({ p: [x, y, z], t: [-6.95, 1.72, 3.0], fov: 30 });
  const WL = d => ({ p: [6.93 - d, 1.6, 4.0], t: [6.93, 1.6, 4.0], fov: 30 });
  const SC = (m, tv, pj, wl) => ({ mirror: m, tv: tv || 'flowOut', cam: 'flowIn', proj: pj || 'off', wall: wl || 'off' });
  const T = (en, zh) => [en, zh];
  const BL = { 'post.bloom': 0.22 };
  const ON = { 'set.proj': 1 };
  const KEY = TV(42, 2.05, 1.5, 1.5), CLN = PJ(-4.02, 1.74, 3.0), EMO = MR(0, 2.87, 1.7), WHL = WL(2.55);
  const STAY = 0.9;
  const SUM = (a, text, zh, lines, x, w, cmp) => ({
    t: 'sum', x: x == null ? 84 : x, y: cmp ? 96 : 126, w: w || 770,
    eyebrow: EB(a, 'KEY INSIGHTS', '技術亮點'), text, zh, lines, cmp
  });
  const VCAP = (badge, en, zh) => ({ t: 'vcap', x: 96, y: 954, w: 1260, badge, en, zh });

  D.steps = [
    /* ---------- Act 1: 開場總覽 (1–2) ---------- */
    { id: 'step-01-cover', page: 1, act: 1, inAct: 1 / 2, screens: SC('mix'),
      builds: [{ tab: T('Title', '封面'), cam: { p: [-0.35, 1.62, 3.3], t: [2.3, 1.5, -5.5], fov: 30, ox: 0.075 } }],
      hud: [
        { t: 'title', x: 96, y: 128, w: 940, hs: 56, zs: 32,
          eyebrow: 'MULTIMEDIA SYSTEMS · FINAL PROJECT<em>多媒體系統 期末專題</em>',
          text: 'Design and Implementation of<br>Browser-Based Real-Time<br>Video Effects',
          h2: 'From Chroma Keying to Temporal Aliasing',
          zh: '網頁端即時影片特效之設計與實作：<br>從去背合成到取樣混疊' },
        { t: 'name', x: 96, y: 676, en: 'Multimedia Magic Mirror', zh: '多媒體魔術鏡' },
        { t: 'who', x: 96, y: 872, html: '<b>林廷叡</b><small>Information Management (Master\'s)　資訊管理系碩士班</small><small>Course MI5300701　December 2026</small>' }
      ] },

    { id: 'step-02-built', page: 2, act: 1, inAct: 1, screens: SC('emoji6', 'key6', 'trail'),
      builds: [{ tab: T('Overview', '系統總覽'), cam: { p: [5.4, 3.6, 7.4], t: [-0.8, 0.4, -1.0], fov: 54 }, via: [[2.4, 2.3, 5.2, 0.6, 1.1, -3.0, 44]], dur: 4.0, set: ON }],
      hud: [
        { t: 'title', x: 96, y: 120, w: 1000, hs: 58, zs: 30, eyebrow: EB(1), text: 'Four Real-Time Video Effects', zh: '四大即時影片特效' },
        { t: 'text', x: 96, y: 948, w: 1380, html: '<div class="foot"><b>Per-Pixel JavaScript</b> on HTML5 Canvas — live in the browser, zero external vision libraries, verified in Python.<small>逐像素 JavaScript 運算（HTML5 Canvas），不用外部影像套件即時執行，並以 Python 獨立核對數值。</small></div>' }
      ],
      tags: [
        { at: [-6.95, 1.72, 3.0], sx: 76, sy: 560, lx: 256, ly: 560, w: 380, cls: 'rich',
          html: 'Temporal Clones<small>時間分身</small><span class="g">Multi-moment compositing, fading trail &amp; time warp</span><small>多時間點分身、漸淡殘影與時間扭曲</small>' },
        { at: [-4.7, 1.5, -1.9], sx: 510, sy: 560, lx: 690, ly: 560, w: 380, cls: 'rich',
          html: 'Chroma Keying<small>綠幕去背換背景</small><span class="g">Zero-tuning auto green screen &amp; split-depth 3D</span><small>免調參自動去背與立體錯覺合成</small>' },
        { at: [2.9, 1.5, -5.46], sx: 950, sy: 560, lx: 1180, ly: 560, w: 400, cls: 'rich',
          html: 'Emoji Mirror<small>Emoji 即時鏡子</small><span class="g">Flicker-free 256-emoji mosaic &amp; 3.81&nbsp;KB/s EMJ2 codec</span><small>不閃爍馬賽克與 3.81&nbsp;KB/s EMJ2 串流編碼</small>' },
        { at: [5.25, 0.9, -5.08], sx: 1415, sy: 650, lx: 1620, ly: 650, w: 425, cls: 'rich',
          html: 'Wagon-Wheel Aliasing<small>車輪倒轉與相機模型</small><span class="g">N-spoke aliasing predictor, shutter blur &amp; rolling shutter</span><small>任意輻條倒轉預測、快門模糊與果凍效應</small>' }
      ] },

    /* ---------- Act 2: 綠幕去背（綠幕前大螢幕） (3–6) ---------- */
    { id: 'step-03-key', bare: true, page: 3, act: 2, inAct: 1 / 4, screens: SC('mix', 'key6'),
      builds: [{ tab: T('Pipeline', '運作原理'), cam: KEY, via: [[1.0, 2.4, 2.6, -4.0, 1.4, -1.8, 44]], dur: 5.0 }],
      hud: [] },

    { id: 'step-04-split', bare: true, page: 4, act: 2, inAct: 2 / 4, screens: SC('mix', 'split'),
      builds: [{ tab: T('Split Depth', '立體錯覺'), cam: KEY, dur: STAY }],
      hud: [VCAP('SPLIT-DEPTH 3D', 'Foreground matte automatically occludes the twin white bars — <b>zero manual masking</b>.', '前景去背遮罩每格自動判斷遮擋兩條白線，無需手動修圖即可呈現破框立體感。')] },

    { id: 'step-05-demokey', bare: true, page: 5, act: 2, inAct: 3 / 4, screens: SC('mix', 'demoKey'),
      builds: [{ tab: T('Live UI', '實作錄影'), cam: KEY, dur: STAY }],
      hud: [] },

    { id: 'step-06-keydiff', bare: true, page: 6, act: 2, inAct: 1, screens: SC('mix', 'resKey'),
      builds: [{ tab: T('Insights', '技術亮點'), cam: { p: [-0.6, 1.7, 2.4], t: [-5.6, 1.2, -2.9], fov: 44, ox: 0.15 }, via: [[-2.3, 1.75, 0.9, -5.1, 1.35, -2.4, 36]], dur: 3.6 }],
      hud: [SUM(2, 'Zero-Tuning Auto Keying', '免調參自動去背，大幅減少誤挖破洞', [
        ['Samples the <b>four corners</b> to calibrate each clip\'s true green hue (94°, not 120°) — no sliders needed.', '自動取樣畫面四角校準真實綠幕色相，換影片不用重新拉參數。', '01 · AUTO HUE CALIBRATION'],
        ['Dark hair has noisy HSV hue; combining <b>four HSV + RGB gates</b> avoids ~2,400 false cutouts per frame.', '深色頭髮在低飽和下色相雜訊高，四重條件同時把關避免人物破洞。', '02 · 4-GATE HSV + RGB MASK'],
        ['1-px erosion, 3×3 softening, and green spill suppression run live at <b>~17 ms / frame</b>.', '1 px 內縮、3×3 柔邊與綠邊抑制，瀏覽器即時運算僅約 17 毫秒／格。', '03 · CLEAN EDGES IN REAL TIME']
      ], null, null, [
        { img: '../簡報/素材/p_key_1a.jpg', badge: 'FIXED 120°', bad: true, en: 'Hard-coded pure green leaves a 45% green veil', zh: '未校準寫死 120°：背景整片罩綠霧' },
        { img: '../簡報/素材/p_key_1b.jpg', badge: 'OURS · AUTO 94°', en: '4-corner calibration + spill cap: no green veil', zh: '本專題四角自動校準＋抑綠光：乾淨無霧' }
      ])] },

    /* ---------- Act 3: 時間分身（左牆前段投影幕） (7–11) ---------- */
    { id: 'step-07-clones', bare: true, page: 7, act: 3, inAct: 1 / 5, screens: SC('mix', 'flowOut', 'clone6'),
      builds: [{ tab: T('Pipeline', '原理'), cam: CLN, via: [[-2.3, 1.78, 2.4, -6.5, 1.6, 1.9, 36]], dur: 4.4, set: ON }],
      hud: [] },

    { id: 'step-08-trail', bare: true, page: 8, act: 3, inAct: 2 / 5, screens: SC('mix', 'flowOut', 'trail'),
      builds: [{ tab: T('Trail', '殘影'), cam: CLN, dur: STAY, set: ON }],
      hud: [VCAP('FADING TRAIL', '5 buffered poses at stepped opacity (<b>0.2 → 1.0</b>) — sharp silhouettes, clear motion path.', '疊合環狀緩衝區內 5 個時間點（不透明度 0.2 → 1.0），動作銳利、軌跡一目了然。')] },

    { id: 'step-09-timewarp', bare: true, page: 9, act: 3, inAct: 3 / 5, screens: SC('mix', 'flowOut', 'timewarp'),
      builds: [{ tab: T('Time Warp', '扭曲'), cam: CLN, dur: STAY, set: ON }],
      hud: [VCAP('SLIT-SCAN TIME WARP', 'Top row = present, bottom row = <b>−1 s</b> · next slide shows <b>Radial &amp; Ripple</b> 2D time maps.', '頂部對應現在、底部對應 1 秒前，逐列平滑混合；下頁實作錄影展示同心圓與時空水波。')] },

    { id: 'step-10-democlone', bare: true, page: 10, act: 3, inAct: 4 / 5, screens: SC('mix', 'flowOut', 'demoClone'),
      builds: [{ tab: T('Live UI', '實作錄影'), cam: CLN, dur: STAY, set: ON }],
      hud: [] },

    { id: 'step-11-clonediff', bare: true, page: 11, act: 3, inAct: 1, screens: SC('mix', 'flowOut', 'resClone'),
      builds: [{ tab: T('Insights', '亮點'), cam: { p: [1.0, 1.7, 2.4], t: [-6.95, 1.45, 3.3], fov: 40, ox: -0.14 }, via: [[-1.6, 1.8, 2.5, -6.9, 1.6, 3.1, 34]], dur: 3.4, set: ON }],
      hud: [SUM(3, 'Ring-Buffered Temporal Effects', '環狀畫格緩衝與三種時間特效', [
        ['Pre-scans clip bounds to scale and place <b>three live clones</b> automatically — zero manual track alignment.', '先掃描全片移動邊界再自動縮放排版，免剪輯軟體手動疊軌對位。', '01 · AUTOMATIC FRAMING'],
        ['Trimmed rolling buffer retains only <b>29 pre-keyed frames (~75 MB)</b> — down from 207 MB.', '環狀緩衝區精簡為最近 29 格去背結果（約 75 MB），大幅壓低記憶體。', '02 · BOUNDED MEMORY'],
        ['Fading trail reuses the <b>same 29-frame buffer</b> (zero extra RAM); time warp uses a separate 1-s ring buffer (<b>2.3 ms/f</b> blend).', '漸淡殘影直接共用這 29 格（零額外記憶體）；時間扭曲另用同架構 1 秒緩衝（混合僅 2.3 ms）。', '03 · RING-BUFFER ARCHITECTURE']
      ], 1066, 770, [
        { img: '../簡報/素材/p_clone_1a.jpg', badge: 'NAIVE · FULL SCALE', bad: true, en: 'Fixed offset clips both clones (53 & 64 px)', zh: '直接疊原尺寸：左右分身肩膀被裁切' },
        { img: '../簡報/素材/p_clone_1b.jpg', badge: 'OURS · AUTO-SCAN 75%', en: 'Pre-scanned bounds fit all three cleanly', zh: '本專題預掃自動縮放：三人完整入鏡' }
      ])] },

    /* ---------- Act 4: Emoji 鏡子（化妝鏡） (12–16) ---------- */
    { id: 'step-12-emoji', bare: true, page: 12, act: 4, inAct: 1 / 5, screens: SC('emoji6'),
      builds: [{ tab: T('Pipeline', '原理'), cam: EMO, via: [[0.2, 2.0, 1.8, 1.4, 1.3, -5.0, 42], [1.8, 1.8, 0.4, 2.8, 1.6, -5.2, 33]], dur: 6.0, set: BL }],
      hud: [] },

    { id: 'step-13-codec', bare: true, page: 13, act: 4, inAct: 2 / 5, screens: SC('codec'),
      builds: [{ tab: T('EMJ2', '編碼架構'), cam: EMO, dur: STAY, set: BL }],
      hud: [] },

    { id: 'step-14-emj2exp', bare: true, page: 14, act: 4, inAct: 3 / 5, screens: SC('emj2exp'),
      builds: [{ tab: T('Findings', '實驗發現'), cam: EMO, dur: STAY, set: BL }],
      hud: [] },

    { id: 'step-15-demoemoji', bare: true, page: 15, act: 4, inAct: 4 / 5, screens: SC('demoEmoji'),
      builds: [{ tab: T('Live UI', '掉包錄影'), cam: EMO, dur: STAY, set: BL }],
      hud: [] },

    { id: 'step-16-emojidiff', bare: true, page: 16, act: 4, inAct: 1, screens: SC('resEmoji'),
      builds: [{ tab: T('Insights', '亮點'), cam: { p: [0.0, 1.6, -2.2], t: [3.2, 1.3, -5.4], fov: 44, ox: 0.21 }, via: [[1.6, 1.68, -2.1, 3.0, 1.5, -5.4, 36]], dur: 3.4, set: BL }],
      hud: [SUM(4, 'Flicker-Free Live Emoji Mosaic', '不閃爍的即時 Emoji 動態馬賽克', [
        ['Unlike static photo mosaics, quantization and dithering run live at <b>24 fps (1.5–6.8 ms / frame)</b>.', '跳脫靜態拼貼，瀏覽器即時量化與抖動，每個畫格僅 1.5～6.8 毫秒。', '01 · LIVE 24 FPS VIDEO'],
        ['Picks <b>256 spread-out emoji tiles</b> from 2,184 candidates (each emoji on black and on white), cutting mean colour error <b style="white-space:nowrap">36.4 → 11.5</b>.', '從黑底、白底共 2,184 個候選逐一挑最遠的 256 色，平均色差由 36.4 降至 11.5。', '02 · SPREAD-OUT PALETTE'],
        ['Static background is Floyd–Steinberg dithered <b>once and cached</b> — 6.0&nbsp;s flicker drops <b>261 → 0</b> (238 avg).', '靜態背景只算一次誤差擴散並快取，第 6 秒閃爍由 261 歸零（8 個畫格均值 238）。', '03 · ZERO BACKGROUND FLICKER']
      ], 76, 740, [
        { img: '../簡報/素材/p_emoji_5a.jpg', badge: 'NO CACHE · 261 AT 6.0 S', bad: true, en: 'Full-frame dithering: 261 bg cells flash at 6.0 s', zh: '每個畫格全重算：第 6 秒靜止背景閃爍 261 格' },
        { img: '../簡報/素材/p_emoji_5b.jpg', badge: 'OURS · 0 BG FLICKER', en: 'Background-cached dithering: 0 bg flicker', zh: '本專題背景快取：靜止背景 0 閃爍' }
      ])] },

    /* ---------- Act 5: 車輪倒轉（右牆電視與腳踏車角落） (17–21) ---------- */
    { id: 'step-17-wheel', bare: true, page: 17, act: 5, inAct: 1 / 5, screens: SC('resEmoji', 'flowOut', 'off', 'wheel6'),
      builds: [{ tab: T('Aliasing', '混疊'), cam: WHL, via: [[3.2, 1.75, 0.6, 6.5, 1.5, 0.5, 40], [3.7, 1.65, 3.0, 6.93, 1.6, 3.9, 32]], dur: 5.6 }],
      hud: [] },

    { id: 'step-18-expo', bare: true, page: 18, act: 5, inAct: 2 / 5, screens: SC('resEmoji', 'flowOut', 'off', 'expo'),
      builds: [{ tab: T('Exposure', '曝光'), cam: WHL, dur: STAY }],
      hud: [] },

    { id: 'step-19-rolling', bare: true, page: 19, act: 5, inAct: 3 / 5, screens: SC('resEmoji', 'flowOut', 'off', 'rolling'),
      builds: [{ tab: T('Rolling', '捲動'), cam: WHL, dur: STAY }],
      hud: [] },

    { id: 'step-20-demowheel', bare: true, page: 20, act: 5, inAct: 4 / 5, screens: SC('resEmoji', 'flowOut', 'off', 'demoWheel'),
      builds: [{ tab: T('Live UI', '實作錄影'), cam: WHL, dur: STAY }],
      hud: [] },

    { id: 'step-21-wheeldiff', bare: true, page: 21, act: 5, inAct: 1, screens: SC('resEmoji', 'flowOut', 'off', 'resWheel'),
      builds: [{ tab: T('Insights', '亮點'), cam: { p: [-0.2, 1.9, 3.6], t: [6.95, 1.25, 4.6], fov: 40, ox: 0.16 }, via: [[2.6, 1.72, 3.7, 6.93, 1.5, 4.2, 34]], dur: 3.8 }],
      hud: [SUM(5, 'Generalized Aliasing & Real Cameras', '通用取樣預測與真實相機物理模型', [
        ['Extends the single-hand textbook case to <b>any spoke count N &amp; fps</b> — predicting apparent motion live.', '將課本單指針模型推廣至任意輻條數與每秒張數，即時預測視覺轉速與方向。', '01 · N-SPOKE SYMMETRY MODEL'],
        ['Simulates <b>finite shutter exposure</b> (temporal low-pass blur) and <b>rolling shutter</b> (row readout curve).', '補齊有限曝光（時間模糊）與捲動快門（逐列彎曲）兩種真實效應。', '02 · TWO REAL-CAMERA MODELS'],
        ['Measured blur matches analytical <b>sinc(πx)</b> across <b>49 speeds</b> (max error 0.0046); rolling shutter max error <b>0.26°</b>.', '49 組轉速最大誤差 0.0046（sinc 模型）；捲動快門最多差 0.26°。', '03 · QUANTITATIVELY VERIFIED']
      ], null, null, [
        { img: '../輸出/成品/車輪倒轉_曝光曲線.png', badge: '98 POINTS · MAX ERR 0.0046', en: 'Measured shutter contrast (circles) matches analytical |sinc(πx)| across 49 speeds × 2 shutters', zh: '網頁實測 98 點（圓圈）都貼著兩條理論 |sinc| 曲線，Python 另外重量其中 10 點，結果一致' }
      ])] },

    /* ---------- Act 6: 總結與提問 (22–24) ---------- */
    { id: 'step-22-new', page: 22, act: 6, inAct: 1 / 3, screens: SC('mix', 'key6', 'trail', 'resWheel'),
      builds: [{ tab: T('Highlights', '專題亮點'), cam: { p: [0.4, 3.45, 5.4], t: [0.35, 0.25, -3.2], fov: 48 }, via: [[0.2, 2.7, 4.7, 2.5, 1.3, -1.0, 46]], dur: 4.6, set: ON }],
      hud: [
        { t: 'title', x: 96, y: 120, w: 1500, hs: 60, zs: 30, eyebrow: EB(6), text: 'Engineering Highlights', zh: '本專題四大核心技術亮點' },
        { t: 'cards', x: 76, y: 492, w: 1768, cells: [
          { thumb: 'thumb_key.jpg', en: 'Chroma Keying', zh: '綠幕去背', pts: [
            ['Auto 4-corner hue calibration', '四角自動校準，免手動調參'],
            ['4-gate mask & spill cleanup', '四重條件去背與綠邊抑制'],
            ['Automatic split-depth 3D', '遮罩自動驅動立體錯覺']
          ] },
          { thumb: 'thumb_clone.jpg', en: 'Temporal Clones', zh: '時間分身', pts: [
            ['Auto-framed live multi-clones', '自動掃描縮放，即時多分身'],
            ['29-frame ring buffer (~75 MB)', '29 格環狀緩衝壓低記憶體'],
            ['Trail (shared) &amp; 1-s time warp', '共用緩衝的殘影與 1 秒時間扭曲']
          ] },
          { thumb: 'thumb_emoji.jpg', en: 'Emoji Mirror', zh: 'Emoji 鏡子', pts: [
            ['256-tile spread-out palette', '256 色分散取色調色盤'],
            ['Flicker-free cached dithering', '背景快取誤差擴散零閃爍'],
            ['3.81&nbsp;KB/s EMJ2; beats <span style="white-space:nowrap">frame-order</span> xz on static clips', '3.81&nbsp;KB/s EMJ2（靜止背景勝畫格順序 xz）']
          ] },
          { thumb: 'thumb_wheel.jpg', en: 'Wagon-Wheel Aliasing', zh: '車輪倒轉', pts: [
            ['Any spoke count & frame rate', '任意輻條數與每秒張數即時預測'],
            ['Finite shutter & rolling shutter', '曝光模糊與捲動快門模擬'],
            ['Matches theory at 49 speeds', '49 種轉速都貼合理論公式']
          ] }
        ] }
      ] },

    { id: 'step-23-sources', page: 23, act: 6, inAct: 2 / 3, screens: SC('flowOut'),
      builds: [{ tab: T('Sources', '素材來源'), cam: { p: [4.85, 1.72, -4.15], t: [4.0, 0.8, -5.1], fov: 36, ox: 0.12 }, via: [[4.6, 2.0, 0.4, 3.9, 1.0, -4.8, 38]], dur: 4.4 }],
      hud: [
        { t: 'title', x: 96, y: 120, w: 900, hs: 66, zs: 32, eyebrow: EB(6), text: 'Sources & Credits', zh: '素材與技術來源' },
        { t: 'srcs', x: 96, y: 316, w: 1120, rows: [
          ['Green-Screen Footage (3 clips)', '綠幕影片素材（3 段）', 'Mixkit Stock Video Free License', 'Tourist locating himself on a map (28295) · Sportsman with a basketball (28305) · Boy dancing funnily (28289)'],
          ['Background Photos (3 images)', '背景照片素材（3 張）', 'Wikimedia Commons (CC0 1.0 Public Domain)', 'Ishigaki Crystal Beach (Syced) · New York City Street (Alanthebox) · Lysefjorden from Preikestolen (Pixel.la)'],
          ['Emoji Glyphs', 'Emoji 圖示字型', 'Windows Segoe UI Emoji Font', 'Windows 系統內建 Segoe UI Emoji 字型，取樣建立 256 色調色盤'],
          ['Split-Depth Reference', '立體錯覺參考來源', 'Course Resource List (Nov 9): "Stereoscopic effect with 2 lines"', '課程補充參考清單（11/9）：兩條白線立體錯覺原理'],
          ['Code & Verification', '程式實作與數值驗證', 'Custom Vanilla JavaScript (HTML5 Canvas) & Python Test Suite', '瀏覽器逐像素特效程式（不用外部影像套件）與獨立的 Python 核對腳本']
        ] }
      ] },

    { id: 'step-24-thanks', page: 24, act: 6, inAct: 1, screens: SC('mix'),
      builds: [{ tab: T('Q&A', '提問交流'), cam: { p: [-0.7, 1.7, 4.4], t: [2.2, 1.48, -5.5], fov: 30, ox: 0.075 }, via: [[0.9, 1.55, 0.2, 1.9, 1.35, -5.2, 32]], dur: 4.6, set: D.env('golden') }],
      hud: [
        { t: 'title', x: 96, y: 150, w: 920, hs: 112, zs: 46,
          eyebrow: 'MULTIMEDIA MAGIC MIRROR<em>多媒體魔術鏡</em>',
          text: 'Thank You', zh: '謝謝聆聽',
          sub: 'Questions &amp; Discussion<small>歡迎提問與指教</small>' }
      ] }
  ];
})();
