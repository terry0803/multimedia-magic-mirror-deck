/* 畫面上播的東西：影片、圖片與高解析畫布（Slide 11 差異壓縮圖表）。
   攝影棚裡的螢幕：化妝鏡（mirror）、綠幕前的大螢幕（tv）、攝影機小螢幕（cam）、投影幕（proj）、右牆電視（wall）。
   支援換畫面淡暗淡亮、進頁從頭播、K 鍵暫停／繼續播放影片。 */
(function () {
  'use strict';
  const D = window.Deck, T = THREE;
  const M = D.media = {};
  M.paused = false;

  /* Slide 11 化妝鏡高解析畫布：直接使用 codec_sent_6s.png 並以清楚排版繪製，底部中央留空避開化妝刷 */
  function drawCodecSlide(g, W, H, img) {
    const SANS = '"Noto Sans TC", "Microsoft JhengHei", sans-serif';
    const SERIF = '"Noto Serif TC", "Georgia", serif';
    const MONO = '"Cascadia Mono", "Consolas", monospace';
    // 淺暖紙底與微邊框（配合 gain 0.98 避免 WebGL bloom 洗淡字體，投影機開燈也能清晰對比 > 7:1）
    g.fillStyle = '#F5F3EE';
    g.fillRect(0, 0, W, H);
    // 頂部綠線與小標
    g.fillStyle = '#006B31';
    g.fillRect(72, 66, 46, 4);
    g.font = '700 22px ' + MONO;
    g.fillStyle = '#1E2B25';
    g.fillText('EMOJI MIRROR  ·  EMJ2 SPATIOTEMPORAL VIDEO CODEC', 136, 76);
    // 主標題與中文副標
    g.font = '800 52px ' + SERIF;
    g.fillStyle = '#0D1511';
    g.fillText('EMJ2: Spatiotemporal Emoji Video Codec', 72, 146);
    g.font = '700 28px ' + SANS;
    g.fillStyle = '#1C2A23';
    g.fillText('EMJ2 時空脈絡與運動補償編碼器：三段靜止背景勝畫格順序 xz -9e', 72, 192);
    // 分隔細線
    g.fillStyle = 'rgba(13, 21, 17, 0.22)';
    g.fillRect(72, 222, W - 144, 2);

    // 左欄：實測畫面（960×540 縮放到 1010×568）
    const ix = 72, iy = 258, iw = 1010, ih = 568;
    g.drawImage(img, ix, iy, iw, ih);
    g.strokeStyle = 'rgba(13, 21, 17, 0.28)';
    g.lineWidth = 2;
    g.strokeRect(ix, iy, iw, ih);
    // 圖下說明（先說明紅框意義，再列四段成績；靠左排避開底部正中央化妝刷）
    g.font = '700 21px ' + MONO;
    g.fillStyle = '#074723';
    g.fillText('RED BOXES = CHANGED CELLS SENT · 3 STATIC CLIPS BEAT FRAME-ORDER XZ', ix, iy + ih + 42);
    g.font = '600 20px ' + SANS;
    g.fillStyle = '#1C2A23';
    g.fillText('紅框＝異動需傳送的格子；三段靜止勝畫格順序 xz（-7.8% / -3.5% / -2.4%），合成運鏡比 EMJ1 省 31.2%（開運動補償比不開再省 7.9%）', ix, iy + ih + 78);

    // 右欄：核心指標卡片＋內嵌 4 條目橫向對照長條圖（高對比深墨色）
    const rx = 1126, rw = W - 72 - rx;
    g.fillStyle = '#E4F1E9';
    g.beginPath();
    g.roundRect(rx, iy, rw, 224, 12);
    g.fill();
    g.strokeStyle = 'rgba(0, 107, 49, 0.42)';
    g.lineWidth = 2;
    g.stroke();
    g.font = '700 17px ' + MONO;
    g.fillStyle = '#07572A';
    g.fillText('EMJ2 STREAMING BITRATE · BEATS FRAME-ORDER XZ', rx + 26, iy + 30);
    g.font = '800 46px ' + MONO;
    g.fillStyle = '#074522';
    g.fillText('3.81 KB/s', rx + 26, iy + 78);
    g.font = '700 18px ' + SANS;
    g.fillStyle = '#141F19';
    g.fillText('61 KB / 16 s · -7.8% vs xz · ~0.1 ms/f', rx + 298, iy + 72);

    // 內嵌迷你長條對照圖（zlib / EMJ1 / xz / EMJ2）
    const bars = [
      ['zlib -9',  5.33, '#6F7C75', false],
      ['EMJ1',     4.45, '#C25E0E', false],
      ['xz -9e',   4.13, '#255985', false],
      ['EMJ2',     3.81, '#006B31', true],
    ];
    let by = iy + 102;
    const bx0 = rx + 114, bMax = rw - 246;
    for (const [lbl, val, col, hi] of bars) {
      g.font = (hi ? '800' : '700') + ' 17px ' + MONO;
      g.fillStyle = hi ? '#074522' : '#18241E';
      g.fillText(lbl, rx + 26, by + 16);
      const bw = Math.round(bMax * val / 5.5);
      g.fillStyle = col;
      g.beginPath(); g.roundRect(bx0, by + 2, bw, 17, 4); g.fill();
      g.font = (hi ? '800' : '700') + ' 17px ' + MONO;
      g.fillStyle = hi ? '#074522' : '#18241E';
      g.fillText(val.toFixed(2) + ' KB/s', bx0 + bw + 12, by + 16);
      by += 27;
    }

    // 右欄：三個淺顯清楚的技術原理步驟（去縮寫化、高對比深墨字）
    const steps = [
      ['1', '2D Neighbour Context + Arithmetic Coding', 'Predicts red boxes from 2D & prior neighbours (32 contexts).', '用前格與 2D 鄰居 32 種脈絡預測紅框，以 30 位元算術編碼壓縮。'],
      ['2', 'Exact-Match Predictors + Motion Comp.', '48% match a neighbour or old frame; motion vectors cut pan 7.9%.', '48% 變動格直接命中鄰居或舊格；運動補償再省合成運鏡 7.9%。'],
      ['3', '4-Sec Key Frames + 23 Files Verified', '4-sec key frames recover from drops; 23 unique files bit-exact.', '每 4 秒一張關鍵畫格，掉包後能復原；23 份獨立檔 Python 驗證一致。']
    ];
    let sy = iy + 248;
    for (const [num, title, en, zh] of steps) {
      g.fillStyle = '#006B31';
      g.beginPath();
      g.arc(rx + 20, sy + 18, 18, 0, Math.PI * 2);
      g.fill();
      g.font = '700 20px ' + MONO;
      g.fillStyle = '#FFFFFF';
      g.textAlign = 'center';
      g.fillText(num, rx + 20, sy + 25);
      g.textAlign = 'left';

      g.font = '800 24px ' + SANS;
      g.fillStyle = '#0D1511';
      g.fillText(title, rx + 52, sy + 24);
      g.font = '600 19px ' + SANS;
      g.fillStyle = '#141F19';
      g.fillText(en, rx + 52, sy + 54);
      g.font = '600 18.5px ' + SANS;
      g.fillStyle = '#1E2C25';
      g.fillText(zh, rx + 52, sy + 82);
      sy += 112;
    }

    // 右下測試條件（深色高對比，遠離底部中央化妝刷）
    g.fillStyle = 'rgba(13, 21, 17, 0.22)';
    g.fillRect(rx, H - 96, rw, 1.5);
    g.font = '700 17.5px ' + MONO;
    g.fillStyle = '#141F19';
    g.fillText('SPEED: 0.11–0.48 ms encode · 0.05–0.12 ms decode (JS)', rx, H - 66);
    g.font = '600 17.5px ' + SANS;
    g.fillStyle = '#1E2C25';
    g.fillText('全檔含檔頭與 256 色調色盤；下兩頁看多場景實驗曲線與實作掉包錄影', rx, H - 38);
  }

  /* Slide 14 化妝鏡高解析畫布：嵌入 EMJ2 三合一論文圖表＋底部左右兩張高對比反直覺／邊界重點卡（中央留空避開化妝刷） */
  function drawEmj2ExpSlide(g, W, H, img) {
    const SANS = '"Noto Sans TC", "Microsoft JhengHei", sans-serif';
    const MONO = '"Cascadia Mono", "Consolas", monospace';
    g.fillStyle = '#EEF0EB';
    g.fillRect(0, 0, W, H);
    // 上方置中繪製 1710×1020 三合一論文圖表（縮放為 1544×921，四周留白乾淨）
    const ih = 918, iw = Math.round(ih * img.width / img.height);
    const ix = Math.round((W - iw) / 2), iy = 12;
    g.drawImage(img, ix, iy, iw, ih);

    // 底部左右兩張重點卡片（避開底部中央化妝刷 x=875..1045）
    const cy = 942, ch = 114;
    const cards = [
      {
        x: 72, w: 792, bg: '#FDF3EC', bd: 'rgba(194, 94, 14, 0.45)', tagCol: '#A84808',
        tag: 'COUNTERINTUITIVE DPCM  ·  反直覺發現',
        en: 'cur − prev mod 256 worsens entropy 5.64 → 6.90 bits (46.3 → 56.6 KB)',
        zh: '索引相減打散分布（145 → 255 符號、中位跳距 42），改用 8 鄰居精確命中'
      },
      {
        x: 1056, w: 792, bg: '#E6F1FA', bd: 'rgba(37, 89, 133, 0.45)', tagCol: '#1D4D75',
        tag: 'LIMITS  ·  限制',
        en: 'Pan: direction match 95.3% → 53.6% (rows 0→4) · Dance: time-major xz 3.55 KB/s',
        zh: '合成運鏡方向一致率從第 0 列 95.3% 降到第 4 列 53.6%；跳舞影片轉置後離線 xz 為 3.55 KB/s'
      }
    ];
    for (const c of cards) {
      g.fillStyle = c.bg;
      g.beginPath(); g.roundRect(c.x, cy, c.w, ch, 10); g.fill();
      g.strokeStyle = c.bd; g.lineWidth = 2; g.stroke();
      g.font = '800 17px ' + MONO; g.fillStyle = c.tagCol;
      g.fillText(c.tag, c.x + 20, cy + 28);
      g.font = '700 18.5px ' + SANS; g.fillStyle = '#0D1511';
      g.fillText(c.en, c.x + 20, cy + 62);
      g.font = '600 17px ' + SANS; g.fillStyle = '#1E2C25';
      g.fillText(c.zh, c.x + 20, cy + 94);
    }
  }

  const LIST = {
    mix: { v: '../簡報/影片/魔術鏡_四個特效.mp4', at: 3.2 },
    key6: { v: '../輸出/成品/換背景_拆解影片.mp4', at: 3.8 },
    split: { v: '../輸出/成品/換背景_立體錯覺影片.mp4', at: 4.5 },
    demoKey: { v: '../輸出/成品/1_操作錄影_換背景.mp4', at: 10.0, gain: 1.02 },
    clone6: { v: '../輸出/成品/分身_拆解影片.mp4', at: 4.0 },
    trail: { v: '../輸出/成品/分身_殘影影片.mp4', at: 6.7 },
    timewarp: { v: '../輸出/成品/分身_時間扭曲影片.mp4', at: 6.0 },
    demoClone: { v: '../輸出/成品/2_操作錄影_分身與扭曲.mp4', at: 10.8, gain: 1.02 },
    emoji6: { v: '../輸出/成品/Emoji鏡子_拆解影片.mp4', at: 10.5 },
    codec: { img: '../簡報/素材/codec_sent_6s.png', render: drawCodecSlide, gain: 0.98 },
    emj2exp: { img: '../輸出/成品/Emoji鏡子_EMJ2比較.png', render: drawEmj2ExpSlide, gain: 0.98 },
    demoEmoji: { v: '../輸出/成品/3_操作錄影_Emoji與掉包.mp4', at: 12.0, gain: 1.00 },
    wheel6: { v: '../輸出/成品/車輪倒轉_拆解影片.mp4', at: 5.6, gain: 1.12 },
    expo: { v: '../輸出/成品/車輪倒轉_曝光影片.mp4', at: 5.6, gain: 1.12 },
    rolling: { v: '../輸出/成品/車輪倒轉_果凍效應影片.mp4', at: 8.8, gain: 1.12 },
    demoWheel: { v: '../輸出/成品/4_操作錄影_車輪互動.mp4', at: 11.5, gain: 1.02 },
    resKey: { v: '素材/成果_換背景.mp4', at: 7.5 },
    resClone: { v: '素材/成果_分身.mp4', at: 6.0 },
    resEmoji: { v: '素材/成果_Emoji鏡子.mp4', at: 12.5 },
    resWheel: { v: '素材/成果_車輪倒轉.mp4', at: 6.5, gain: 1.12 },
    flowIn: { img: '../簡報/素材/flow_in.jpg', gain: 1.3 },
    flowOut: { img: '../簡報/素材/flow_out.jpg', gain: 1.3 },
    off: { color: 0x15181B }
  };

  M.items = {};
  for (const k in LIST) {
    const it = LIST[k], o = M.items[k] = { key: k, at: it.at, gain: it.gain, ready: !it.v };
    if (it.v) {
      const el = o.el = document.createElement('video');
      el.src = D.url(it.v); el.muted = true; el.loop = true; el.playsInline = true; el.preload = 'auto';
      o.tex = new T.VideoTexture(el); o.tex.colorSpace = T.SRGBColorSpace; o.tex.minFilter = T.LinearFilter; o.tex.generateMipmaps = false;
    } else if (it.img) {
      const c = document.createElement('canvas'); c.width = 16; c.height = 9;
      o.tex = new T.CanvasTexture(c); o.tex.colorSpace = T.SRGBColorSpace; o.tex.anisotropy = 16;
      o.ready = false;
      const img = new Image();
      img.onload = () => {
        if (it.render) {
          c.width = 1920; c.height = 1080;
          it.render(c.getContext('2d'), 1920, 1080, img);
        } else {
          c.width = img.width; c.height = img.height;
          c.getContext('2d').drawImage(img, 0, 0);
        }
        o.tex.dispose(); o.tex.needsUpdate = true; o.ready = true;
      };
      img.src = D.url(it.img);
    } else {
      const c = document.createElement('canvas'); c.width = c.height = 4;
      const g = c.getContext('2d'); g.fillStyle = '#' + it.color.toString(16).padStart(6, '0'); g.fillRect(0, 0, 4, 4);
      o.tex = new T.CanvasTexture(c); o.tex.colorSpace = T.SRGBColorSpace;
    }
  }

  M.screens = {};
  M.screen = (name, gain) => {
    const mat = new T.MeshBasicMaterial({ map: M.items.off.tex, toneMapped: false });
    mat.color.setScalar(gain || 1.45);
    M.screens[name] = { mat, cur: 'off', gain: gain || 1.45, next: null, k: 1 };
    return mat;
  };
  M.hasVideo = step => {
    const sc = (step && step.screens) || {};
    return Object.values(sc).some(k => M.items[k] && M.items[k].el);
  };
  M.setPaused = p => {
    M.paused = !!p;
    if (D.hud && D.hud.syncVideoBtn) D.hud.syncVideoBtn();
  };
  M.togglePause = () => {
    const step = D.steps[D.state.step];
    if (!M.hasVideo(step)) return;
    M.setPaused(!M.paused);
  };
  M.restartActive = () => {
    const step = D.steps[D.state.step], want = (step && step.screens) || {};
    M.setPaused(false);
    for (const k of Object.values(want)) {
      const it = M.items[k];
      if (it && it.el) { try { it.el.currentTime = 0; } catch (e) { } }
    }
  };

  D.videoReady = () => Object.values(M.items).every(o => o.ready) && (!D.STUDIO || D.STUDIO.shotReady);
  D.prepVideos = () => Promise.all(Object.values(M.items).filter(o => o.el).map(o => new Promise(res => {
    const go = () => { o.el.pause(); o.el.addEventListener('seeked', () => { o.ready = true; res(); }, { once: true }); o.el.currentTime = o.at; };
    if (o.el.readyState >= 2) go(); else o.el.addEventListener('loadeddata', go, { once: true });
  })));
  const show = (sc, key) => {
    const it = M.items[key]; sc.cur = key; sc.next = null; sc.mat.map = it.tex; sc.mat.needsUpdate = true;
    if (it.el && !D.EXPORT && !D.REC) { try { it.el.currentTime = 0; } catch (e) { } }
  };
  D.props.push({
    init() { },
    update(dt) {
      const step = D.steps[D.state.step], want = step.screens || {}, playing = new Set();
      const quick = D.EXPORT || document.body.classList.contains('instant');
      for (const name in M.screens) {
        const sc = M.screens[name], key = want[name] || 'off';
        if (name === 'proj' && key === 'off') continue;
        sc.next = key === sc.cur ? null : key;
        if (sc.next) {
          if (quick) { show(sc, sc.next); sc.k = 1; }
          else { sc.k = Math.max(0, sc.k - (dt || 0) / 0.22); if (sc.k === 0) show(sc, sc.next); }
        } else if (sc.k < 1) sc.k = quick ? 1 : Math.min(1, sc.k + (dt || 0) / 0.3);
        const it = M.items[sc.cur]; sc.mat.color.setScalar((it.gain || sc.gain) * sc.k);
        if (it.el) playing.add(it.el);
      }
      if (!D.EXPORT && !D.REC) {
        for (const o of Object.values(M.items)) {
          if (!o.el) continue;
          if (playing.has(o.el) && !M.paused) { if (o.el.paused) o.el.play().catch(() => { }); }
          else if (!o.el.paused) o.el.pause();
        }
      }
    }
  });
})();
