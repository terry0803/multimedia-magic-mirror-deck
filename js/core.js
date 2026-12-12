/* 共用的小工具：數學、有阻尼的參數。所有檔案都掛在 window.Deck 底下（照物聯網那份 3D 簡報的做法，用一般的 script 載入）。 */
(function () {
  'use strict';
  const D = window.Deck = { P: {}, props: [], steps: [], NOTES: window.DECK_NOTES || {} };   // 整份簡報共用的物件
  const Q = new URLSearchParams(location.search);                                            // 網址後面的設定
  D.EXPORT = Q.has('export');                                                                // 截圖用：畫面固定、不呼吸
  D.REDUCED = Q.has('reduced') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);   // 減少動態效果
  D.REC = Q.has('rec');                                                                     // 錄影用：螢幕上的影片停在固定的那一格
  D.LOWFX = Q.has('lowfx');                                                                  // 顯示卡比較弱時：影子小一點、不做反鋸齒

  D.clamp = (x, a, b) => Math.min(b, Math.max(a, x));                                        // 夾在 a 和 b 之間
  D.sat = x => Math.min(1, Math.max(0, x));                                                  // 夾在 0 和 1 之間
  D.lerp = (a, b, t) => a + (b - a) * t;                                                     // 線性內插
  D.smooth = t => { t = D.sat(t); return t * t * (3 - 2 * t); };                            // 慢慢起步、慢慢停
  D.out3 = t => 1 - Math.pow(1 - D.sat(t), 3);                                               // 快速起步、慢慢停
  D.rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };   // 固定種子的亂數（每次開都一樣）

  /* 有阻尼的參數：每一頁只寫目標值，畫面每一格往目標靠過去，前進、後退、直接跳頁都得到同樣的定格 */
  D.param = (name, v0, T) => { D.P[name] = { v: v0, t: v0, d: v0, vel: 0, T: T || 0.5 }; };   // 建一個參數：現在值、目標、預設、速度、平滑時間
  D.v = name => D.P[name].v;                                                                 // 讀現在值
  D.stepParams = dt => {                                                                     // 每一格把每個參數往目標推一點
    let moving = 0;                                                                          // 還在動的參數有幾個
    for (const k in D.P) {                                                                   // 每一個參數
      const p = D.P[k];                                                                      // 這個參數
      if (p.v === p.t && p.vel === 0) continue;                                              // 已經到了就跳過
      const om = 2 / p.T, x = om * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);   // 臨界阻尼彈簧的係數
      const ch = p.v - p.t, tmp = (p.vel + om * ch) * dt;                                    // 離目標多遠
      p.vel = (p.vel - om * tmp) * e;                                                        // 新的速度
      p.v = p.t + (ch + tmp) * e;                                                            // 新的值
      if (Math.abs(p.v - p.t) < 2e-3 && Math.abs(p.vel) < 2e-2) { p.v = p.t; p.vel = 0; } else moving++;   // 差到看不出來就算到位
    }
    return moving;                                                                           // 回傳還在動的數量
  };
  D.snapParams = () => { for (const k in D.P) { D.P[k].v = D.P[k].t; D.P[k].vel = 0; } };   // 全部直接到位

  D.url = u => (window.DECK_ASSETS && window.DECK_ASSETS[u]) || u;                            // 圖片和影片的網址：做成單一 html 時換成檔案裡嵌好的資料（tools/build_single.py）
  D.$ = id => document.getElementById(id);                                                   // 用 id 找元素
  D.el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };   // 建一個元素
  D.esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));   // 文字裡的特殊符號轉成網頁能顯示的樣子
})();
