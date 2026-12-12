/* 攝影棚左牆的綠幕區：一整卷綠色背景紙從架子上垂下來、彎到地上；兩盞柔光箱照著它；旁邊一台腳架上的攝影機對著綠幕。
   綠幕前面一台推車上的大螢幕（tv），換背景和分身那四頁的影片在這裡播：後面是真的綠幕，螢幕上是換好背景的畫面，就是去背在做的事。
   右牆前段（窗戶後面那一段牆）是車輪倒轉的角落：牆上一台大電視（wall）、矮櫃、琴葉榕、落地燈、靠著牆的腳踏車（11/30 第四次加的）。
   全部用程式建，沒有外部模型。 */
(function () {
  'use strict';
  const D = window.Deck, T = THREE, E = D.boxE;                                              // 共用物件、three.js、用邊界建方塊
  const G = D.SET = { x: -6.92, z0: -4.75, z1: -0.85, top: 3.0, r: 0.5, floor: -4.6, tv: [-4.7, 1.5, -1.9], tvYaw: Math.PI / 2 - 42 * Math.PI / 180, tvW: 1.6, tvH: 0.9, cam: [-3.35, -4.3], proj: { c: [-6.95, 1.72, 3.0], w: 2.4, h: 1.35, table: [-2.75, 3.0] } };   // 投影角落：幕的中心和大小、投影機小圓桌的位置   // 綠幕的位置和大小、螢幕的中心和朝向、攝影機腳架的位置
  G.wall = { c: [6.93, 1.6, 4.0], w: 2.0, h: 1.125 };                                       // 右牆電視的中心和畫面的寬高（16:9）
  const sh = o => { o.castShadow = true; o.receiveShadow = true; return o; };                // 投影子也收影子
  D.param('set.proj', 0, 0.5);                                                               // 投影機開著嗎（分身那兩頁是 1）
  const mk = (hex, o) => D.own(hex, o);                                                      // 自己的材質

  /* 很多根細桿子合成一個模型（腳踏車的輻條）：一根一公尺長的細圓柱複製很多份，每一份放在兩點中間、轉向、拉長，畫起來比一根一根省 */
  function rods(parent, segs, r, mat) {
    const m = new T.InstancedMesh(new T.CylinderGeometry(r, r, 1, 5), mat, segs.length), M4 = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), a = new T.Vector3(), b = new T.Vector3(), d = new T.Vector3(), s = new T.Vector3();   // 細圓柱、計算用的暫存
    segs.forEach(([p0, p1], i) => { a.fromArray(p0); b.fromArray(p1); d.subVectors(b, a); const L = d.length(); q.setFromUnitVectors(up, d.normalize()); M4.compose(a.add(b).multiplyScalar(0.5), q, s.set(1, L, 1)); m.setMatrixAt(i, M4); });   // 每一根的位置、方向、長度
    m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;                    // 投影子、收影子
  }
  /* 腳踏車：深綠色的車架、黑色輪胎、銀色的輪框和 32 根輻條、棕色皮革坐墊和握把、擋泥板、齒盤和鏈條。
     自己的座標：x 朝車頭、y 朝上、z 朝右邊（有齒盤的那一邊）。放好之後車頭朝前牆，右邊朝房間，上面稍微往牆靠 */
  function bike(root, x, z) {
    const R = 0.34, g = D.group(root, x, 0, z); g.rotation.order = 'YXZ'; g.rotation.set(-0.07, -Math.PI / 2, 0);   // 輪子的半徑；車頭朝前牆（+z），往牆那邊斜 0.07 弧度
    const mFrame = D.shiny(mk(0x2E5E4E, { rough: 0.35, metal: 0.2 }), 0.5), mTire = mk(0x1C1D1F, { rough: 0.85 }), mSil = D.shiny(mk(0xC9CDD2, { rough: 0.3, metal: 0.85 }), 0.8), mTan = mk(0x8B5A3C, { rough: 0.6 });   // 深綠車架、黑輪胎、銀色金屬、棕色皮革
    const tube = (a, b, r) => D.between(a, b, r, r, mFrame, g, 10);                           // 一根車架的管子
    const ar = [-0.5, R, 0], af = [0.5, R, 0], bb = [-0.08, 0.28, 0], sc = [-0.2, 0.84, 0], ht = [0.34, 0.86, 0], hb = [0.38, 0.7, 0];   // 後輪軸、前輪軸、五通、座管上端、頭管上端和下端
    tube(bb, sc, 0.016); tube(sc, ht, 0.014); tube(bb, hb, 0.018); tube(hb, ht, 0.021);       // 座管、上管、下管、頭管
    for (const s of [-1, 1]) { tube(sc, [ar[0], ar[1], 0.055 * s], 0.008); tube(bb, [ar[0], ar[1], 0.06 * s], 0.009); tube(hb, [af[0], af[1], 0.05 * s], 0.011); }   // 後上叉、後下叉、前叉（左右各一根）
    D.between(sc, [-0.235, 0.97, 0], 0.012, 0.012, mSil, g, 10);                              // 座桿
    const sad = D.mesh(new T.SphereGeometry(1, 20, 12), mTan, g); sad.scale.set(0.13, 0.028, 0.07); sad.position.set(-0.25, 0.995, 0);   // 皮革坐墊（壓扁的橢圓）
    D.between(ht, [0.33, 0.96, 0], 0.012, 0.012, mSil, g, 10); D.between([0.33, 0.96, 0], [0.42, 0.97, 0], 0.011, 0.011, mSil, g, 10);   // 豎管、龍頭
    const bar = D.mesh(new T.CylinderGeometry(0.011, 0.011, 0.5, 10), mSil, g); bar.rotation.x = Math.PI / 2; bar.position.set(0.42, 0.97, 0);   // 把手的橫桿
    for (const s of [-1, 1]) { const gr = D.mesh(new T.CylinderGeometry(0.016, 0.016, 0.11, 10), mTan, g); gr.rotation.x = Math.PI / 2; gr.position.set(0.42, 0.97, 0.2 * s); }   // 兩邊的皮革握把
    const spokes = [];                                                                         // 兩個輪子的輻條
    for (const [cx, start, arc] of [[ar[0], 1.0, 2.5], [af[0], -0.5, 3.1]]) {                  // 後輪、前輪：輪軸的位置、擋泥板從哪個角度開始、蓋多長的弧
      const w = D.group(g, cx, R, 0);                                                          // 輪子的中心
      sh(D.mesh(new T.TorusGeometry(R - 0.017, 0.017, 10, 72), mTire, w));                     // 輪胎
      sh(D.mesh(new T.TorusGeometry(R - 0.042, 0.008, 6, 72), mSil, w));                       // 輪框
      const hub = sh(D.cyl(0.02, 0.02, 0.1, mSil, 0, 0, 0, w, 14)); hub.rotation.x = Math.PI / 2;   // 輪轂
      for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16, zz = i % 2 ? 0.03 : -0.03, b = a + (i % 2 ? 0.35 : -0.35); spokes.push([[cx + Math.cos(a) * 0.022, R + Math.sin(a) * 0.022, zz], [cx + Math.cos(b) * (R - 0.048), R + Math.sin(b) * (R - 0.048), 0]]); }   // 32 根輻條：從輪轂兩邊交錯斜拉到輪框
      const fd = D.mesh(new T.TorusGeometry(R + 0.024, 0.012, 6, 40, arc), mFrame, w); fd.rotation.z = start; fd.scale.z = 2.6;   // 擋泥板：輪子上面一段弧（壓扁成一條寬帶）
    }
    rods(g, spokes, 0.0024, mSil);                                                             // 64 根輻條合成一個模型
    const ring = sh(D.cyl(0.1, 0.1, 0.006, mSil, bb[0], bb[1], 0.07, g, 36)); ring.rotation.x = Math.PI / 2;   // 大齒盤（朝房間的那一邊）
    const cog = sh(D.cyl(0.04, 0.04, 0.006, mSil, ar[0], ar[1], 0.07, g, 24)); cog.rotation.x = Math.PI / 2;   // 後輪的小齒輪
    for (const [y0, y1] of [[0.1, 0.04], [-0.1, -0.04]]) D.between([bb[0], bb[1] + y0, 0.07], [ar[0], ar[1] + y1, 0.07], 0.004, 0.004, mk(0x3A3C3F, { rough: 0.5, metal: 0.6 }), g, 6);   // 鏈條：上下兩段
    for (const s of [1, -1]) {                                                                 // 左右兩根曲柄和踏板
      const a = s > 0 ? -1.1 : 2.04, p = [bb[0] + Math.cos(a) * 0.17, bb[1] + Math.sin(a) * 0.17, 0.085 * s];   // 曲柄的方向、踏板的位置
      D.between([bb[0], bb[1], 0.085 * s], p, 0.01, 0.01, mSil, g, 8);                         // 曲柄
      sh(E(p[0] - 0.05, p[0] + 0.05, p[1] - 0.012, p[1] + 0.012, s > 0 ? p[2] : p[2] - 0.07, s > 0 ? p[2] + 0.07 : p[2], mk(0x2A2C2E, { rough: 0.6 }), g));   // 踏板（往外伸）
    }
    return g;                                                                                  // 回傳整台
  }

  D.props.push({
    init(scene) {
      const root = D.group(scene), mBlack = mk(0x1D1F22, { rough: 0.5, metal: 0.3 }), mGrey = mk(0x6B6F73, { rough: 0.4, metal: 0.6 });   // 這一區、黑色和灰色的金屬
      /* 綠色背景紙：沿著牆往下，轉一個圓角，再平鋪在地上（看起來沒有牆角，去背才好做） */
      const prof = [];                                                                       // 斷面上的點：[x, y, 法線 x, 法線 y]
      for (let i = 0; i <= 10; i++) { const y = G.top - (G.top - G.r) * i / 10; prof.push([G.x, y, 1, 0]); }   // 垂直的那一段
      for (let i = 1; i <= 12; i++) { const a = Math.PI + (Math.PI / 2) * i / 12, cx = G.x + G.r, cy = G.r; prof.push([cx + Math.cos(a) * G.r, cy + Math.sin(a) * G.r + 0.004, -Math.cos(a), -Math.sin(a)]); }   // 圓角（法線朝向房間）
      for (let i = 1; i <= 8; i++) { const x = G.x + G.r + (G.floor - G.x - G.r) * i / 8; prof.push([x, 0.004, 0, 1]); }   // 平鋪在地上的那一段
      const pos = [], nor = [], uv = [], idx = [];                                           // 幾何的資料
      prof.forEach(([x, y, nx, ny], i) => { for (const [k, z] of [[0, G.z0], [1, G.z1]]) { pos.push(x, y, z); nor.push(nx, ny, 0); uv.push(k, i / (prof.length - 1)); } });   // 每個斷面點在前後兩邊各一個頂點
      for (let i = 0; i < prof.length - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }   // 兩兩連成四邊形
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);   // 組起來
      const mGreen = D.detail(mk(0x3AA845, { rough: 0.92 }), 14); mGreen.side = T.DoubleSide;  // 綠幕：霧面的紙，有一點紙纖維
      const paper = sh(new T.Mesh(geo, mGreen)); root.add(paper);                            // 放進場景
      const roll = sh(D.cyl(0.075, 0.075, G.z1 - G.z0 + 0.1, mGreen, G.x + 0.04, G.top + 0.07, (G.z0 + G.z1) / 2, root, 24)); roll.rotation.x = Math.PI / 2;   // 上面那一卷紙
      sh(E(G.x + 0.02, G.x + 0.05, G.top + 0.16, G.top + 0.19, G.z0 - 0.2, G.z1 + 0.2, mBlack, root));   // 橫桿
      for (const z of [G.z0 - 0.17, G.z1 + 0.17]) {                                          // 兩支背景架
        D.between([G.x + 0.04, 0.5, z], [G.x + 0.04, G.top + 0.2, z], 0.016, 0.016, mBlack, root, 8).castShadow = true;   // 直的桿子
        for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5; D.between([G.x + 0.04, 0.55, z], [G.x + 0.04 + Math.cos(a) * 0.42, 0.0, z + Math.sin(a) * 0.42], 0.012, 0.012, mBlack, root, 6).castShadow = true; }   // 三隻腳
      }
      for (const [x, z, r] of [[-5.75, -2.6, 0.5], [-5.35, -3.3, -0.4]]) { for (const s of [-1, 1]) { const t = sh(E(-0.12, 0.12, 0, 0.003, -0.016, 0.016, mk(0xE6E2D8, { rough: 0.8 }), root)); t.position.set(x, 0.006, z); t.rotation.y = r + s * Math.PI / 4; } }   // 地上用膠帶貼的兩個叉叉（演員站的位置）
      /* 兩盞柔光箱：腳架、黑色的箱子、白色會發光的正面，朝向綠幕 */
      const aim = new T.Vector3(G.x, 1.4, (G.z0 + G.z1) / 2);                                // 對準綠幕中間
      for (const [x, z] of [[-4.7, -4.95], [-6.25, 0.05]]) {   // 第二盞靠著左牆（鏡頭從大螢幕轉到投影幕時才不會擋在前面）
        D.between([x, 0.55, z], [x, 2.05, z], 0.017, 0.014, mBlack, root, 8).castShadow = true;   // 燈架
        for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.3; D.between([x, 0.6, z], [x + Math.cos(a) * 0.45, 0, z + Math.sin(a) * 0.45], 0.012, 0.012, mBlack, root, 6).castShadow = true; }   // 三隻腳
        const head = D.group(root, x, 2.1, z); head.lookAt(aim);                              // 燈頭朝向綠幕
        const box = sh(new T.Mesh(new T.CylinderGeometry(0.42, 0.13, 0.46, 4, 1, true), mk(0x232528, { rough: 0.7 }))); box.geometry.rotateX(Math.PI / 2); box.rotation.z = Math.PI / 4; box.material.side = T.DoubleSide; head.add(box);   // 四角的箱子（前大後小）
        const face = D.mesh(new T.PlaneGeometry(0.58, 0.58), mk(0xFFFFFF, { emissive: 0xFFF4E4, ei: 1.0 }), head, true); face.position.z = 0.232;   // 正面的白色柔光布
      }
      for (const z of [G.z0 + 0.9, G.z1 - 0.9]) { const L = new T.PointLight(0xFFF4E6, 9, 4.8, 1.3); L.position.set(-5.5, 2.0, z); root.add(L); }   // 柔光箱打在綠幕上的光（兩盞，綠幕左右兩邊都亮；不投影子）
      /* 綠幕前的大螢幕：推車上的 72 吋螢幕，轉向房間（往前 42 度），從房間看過去後面剛好是綠幕 */
      { const [tx, ty, tz] = G.tv, g = D.group(root, tx, 0, tz); g.rotation.y = G.tvYaw;     // 推車的位置和朝向
        sh(E(-G.tvW / 2 - 0.03, G.tvW / 2 + 0.03, ty - G.tvH / 2 - 0.03, ty + G.tvH / 2 + 0.03, -0.04, 0.03, mk(0x111315, { rough: 0.35, metal: 0.3 }), g));   // 螢幕的外殼和細邊框
        const scr = D.mesh(new T.PlaneGeometry(G.tvW, G.tvH), D.media.screen('tv', 1.42), g, true); scr.position.set(0, ty, 0.0315);   // 螢幕的畫面
        for (const x of [-0.28, 0.28]) sh(E(x - 0.025, x + 0.025, 0.12, ty, -0.1, -0.06, mGrey, g));   // 兩根立柱
        sh(E(-0.5, 0.5, 0.1, 0.14, -0.12, -0.04, mGrey, g)); for (const x of [-0.45, 0.45]) { sh(E(x - 0.04, x + 0.04, 0.08, 0.12, -0.45, 0.3, mGrey, g)); for (const z of [-0.42, 0.27]) { const w = sh(D.cyl(0.04, 0.04, 0.035, mBlack, x, 0.04, z, g, 14)); w.rotation.z = Math.PI / 2; } }   // 底座、兩隻腳、四個輪子
        G.tvCenter = new T.Vector3(tx, ty, tz);                                               // 給鏡頭和標籤用
      }
      /* 腳架上的攝影機：對著綠幕 */
      { const [cx, cz] = G.cam, g = D.group(root, cx, 0, cz); g.rotation.y = Math.atan2(G.x - cx, (G.z0 + G.z1) / 2 - cz);   // 鏡頭朝向綠幕中間
        for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.4; D.between([0, 1.22, 0], [Math.cos(a) * 0.5, 0, Math.sin(a) * 0.5], 0.014, 0.011, mBlack, g, 6).castShadow = true; }   // 三隻腳
        sh(E(-0.06, 0.06, 1.2, 1.28, -0.06, 0.06, mBlack, g));                                // 雲台
        sh(E(-0.075, 0.075, 1.28, 1.47, -0.16, 0.16, mk(0x26282B, { rough: 0.45 }), g));      // 機身
        const lens = sh(D.cyl(0.058, 0.062, 0.18, mk(0x1A1C1E, { rough: 0.3 }), 0, 1.37, 0.24, g, 24)); lens.rotation.x = Math.PI / 2;   // 鏡頭
        D.mesh(new T.CircleGeometry(0.046, 24), D.shiny(mk(0x0A1420, { rough: 0.05, metal: 0.6 }), 1.4), g, true).position.set(0, 1.37, 0.331);   // 鏡頭的玻璃
        sh(E(-0.02, 0.02, 1.47, 1.53, -0.1, 0.06, mBlack, g)); sh(E(-0.02, 0.02, 1.51, 1.535, -0.1, 0.14, mBlack, g));   // 上面的提把
        const lcd = D.mesh(new T.PlaneGeometry(0.1, 0.065), D.media.screen('cam', 1.3), g, true); lcd.position.set(-0.08, 1.4, 0.05); lcd.rotation.y = -Math.PI / 2 - 0.5;   // 翻出來的小螢幕（拍到的綠幕畫面）
        G.camAt = [cx, 1.4, cz];                                                              // 給標籤用
      }
      /* 投影角落（左牆前段，第 6、7 頁）：牆上一面投影幕（白色的幕、黑色細框、上面一支捲軸盒），後面小圓桌上一台投影機，
         投影機開著的時候有一道很淡的光束打到幕上；腳下一塊圓地毯，幕的兩邊一盞落地燈、一盆琴葉榕 */
      { const P = G.proj, [px, py, pz] = P.c, PW = P.w, PH = P.h, g = D.group(root, px, py, pz); g.rotation.y = Math.PI / 2;   // 幕的中心，轉成面向房間（+x）
        sh(E(-PW / 2 - 0.05, PW / 2 + 0.05, -PH / 2 - 0.05, PH / 2 + 0.05, -0.02, 0.0, mk(0x1B1D20, { rough: 0.6 }), g));   // 黑色的細框
        const fab = D.mesh(new T.PlaneGeometry(PW, PH), D.detail(mk(0xEDEBE5, { rough: 0.92 }), 20), g, true); fab.position.z = 0.002; fab.receiveShadow = true;   // 白色的幕布（細細的布紋）
        G.projMat = D.media.screen('proj', 1.38); G.projMat.transparent = true; G.projMat.opacity = 0;   // 投上去的畫面（投影機關著時看不到）
        const img = D.mesh(new T.PlaneGeometry(PW, PH), G.projMat, g, true); img.position.z = 0.004; img.renderOrder = 3;   // 貼在幕布前面
        const box = sh(D.cyl(0.07, 0.07, PW + 0.3, mk(0xE4E1DA, { rough: 0.5 }), 0, PH / 2 + 0.14, 0.06, g, 20)); box.rotation.z = Math.PI / 2;   // 上面的捲軸盒
        const [tx, tz] = P.table, mOak = D.detail(mk(0xB08A62, { rough: 0.55 }), 19), mBlack = mk(0x1D1F22, { rough: 0.5, metal: 0.3 });   // 小圓桌的位置、木頭、黑色
        sh(D.cyl(0.3, 0.3, 0.035, mOak, tx, 0.62, tz, root, 36)); for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.3; D.between([tx, 0.6, tz], [tx + Math.cos(a) * 0.26, 0, tz + Math.sin(a) * 0.26], 0.014, 0.01, mBlack, root, 8).castShadow = true; }   // 圓桌面和三隻腳
        const pj = D.group(root, tx, 0.64, tz); pj.rotation.y = Math.PI;                      // 投影機：鏡頭朝向幕（-x）
        sh(E(-0.15, 0.15, 0, 0.105, -0.12, 0.12, D.shiny(mk(0xEDEDEA, { rough: 0.35 }), 0.4), pj));   // 白色的機身
        const lens = sh(D.cyl(0.042, 0.046, 0.05, mBlack, 0.165, 0.055, 0.04, pj, 24)); lens.rotation.z = Math.PI / 2;   // 鏡頭
        G.lensMat = mk(0xF6F1E4, { emissive: 0xFFF3DC, ei: 0 }); const lg = D.mesh(new T.CircleGeometry(0.034, 24), G.lensMat, pj, true); lg.position.set(0.191, 0.055, 0.04); lg.rotation.y = Math.PI / 2;   // 鏡頭的玻璃（開著時發光）
        for (const z of [-0.08, -0.04, 0, 0.04]) E(-0.1, -0.098, 0.03, 0.08, z - 0.01, z + 0.01, mk(0x8A8D91), pj);   // 側邊的散熱孔
        /* 光束：從鏡頭到幕的四個角，很淡的光，靠近鏡頭亮一點 */
        const Lp = [tx - 0.19, 0.695, tz - 0.04], corners = [[-PH / 2, -PW / 2], [-PH / 2, PW / 2], [PH / 2, PW / 2], [PH / 2, -PW / 2]].map(([dy, dz]) => [px + 0.01, py + dy, pz + dz]);   // 鏡頭的位置、幕的四個角
        const Pp = [], A = []; for (const c of corners) { Pp.push(...Lp); A.push(0); Pp.push(...c); A.push(1); }   // 每個角一條邊
        const bg = new T.BufferGeometry(); bg.setAttribute('position', new T.Float32BufferAttribute(Pp, 3)); bg.setAttribute('aT', new T.Float32BufferAttribute(A, 1)); bg.setIndex([0, 1, 3, 0, 3, 2, 2, 3, 5, 2, 5, 4, 4, 5, 7, 4, 7, 6, 6, 7, 1, 6, 1, 0]);   // 四個面
        G.beamMat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { uA: { value: 0 } },
          vertexShader: 'attribute float aT; varying float vT; void main(){ vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'uniform float uA; varying float vT; void main(){ gl_FragColor = vec4(vec3(1.0, 0.95, 0.86) * uA * (1.0 - vT * 0.8), 1.0); }' });   // 越遠越淡
        const beam = D.mesh(bg, G.beamMat, root, true); beam.renderOrder = 8; beam.frustumCulled = false;   // 光束
        const rugT = D.tex(D.canvas(768, 768, (c, w, h) => { c.fillStyle = '#CDBFA8'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 4, 0, 6.283); c.fill(); c.strokeStyle = '#9E8A6C'; c.lineWidth = 16; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 40, 0, 6.283); c.stroke(); c.lineWidth = 4; for (let r = 80; r < w / 2 - 60; r += 46) { c.beginPath(); c.arc(w / 2, h / 2, r, 0, 6.283); c.stroke(); } }));   // 圓地毯：米色，一圈一圈的紋
        const rugM = new T.MeshStandardMaterial({ map: rugT, roughness: 1, transparent: true, alphaTest: 0.1 }); rugT.format = T.RGBAFormat;   // 地毯的材質
        const rug = D.mesh(new T.CircleGeometry(1.3, 48), rugM, root, true); rug.rotation.x = -Math.PI / 2; rug.position.set(tx - 0.6, 0.006, tz); rug.receiveShadow = true;   // 鋪在圓桌下面
        { const lx = -6.45, lz = pz - PW / 2 - 0.55, mBr = D.shiny(mk(0xC9A24E, { rough: 0.3, metal: 0.85 }), 1.0);   // 落地燈（幕的一邊）：黃銅細桿、亞麻燈罩，亮著
          sh(D.cyl(0.14, 0.15, 0.025, mBr, lx, 0.012, lz, root, 28)); D.between([lx, 0.02, lz], [lx, 1.55, lz], 0.012, 0.012, mBr, root, 10).castShadow = true;   // 底座、燈桿
          const sd = D.mesh(new T.CylinderGeometry(0.17, 0.22, 0.3, 32, 1, true), D.detail(mk(0xF3EBDD, { rough: 0.9, emissive: 0xFFD9A8, ei: 0.35 }), 20), root); sd.material.side = T.DoubleSide; sd.position.set(lx, 1.62, lz); sd.castShadow = true;   // 燈罩（透出一點暖光）
          const L = new T.PointLight(0xFFCF96, 2.2, 3.5, 1.5); L.position.set(lx, 1.55, lz); root.add(L); }   // 落地燈的光（不投影子）
        D.fig(root, -6.35, pz + PW / 2 + 0.6, 17);                                              // 琴葉榕（幕的另一邊）
      }
      /* 置物架：後牆上、綠幕和化妝台中間（x -3.55～-2.45），淺色橡木的框，四層，放書、收納盒、鏡頭、一台舊相機、小盆栽和相框。
         在封面畫面的左邊外面（封面的字後面還是乾淨的牆） */
      { const x0 = -3.55, x1 = -2.45, z0 = -5.46, z1 = -5.12, H = 2.0, mOak = D.detail(mk(0xC4A27A, { rough: 0.6 }), 19), r = D.rng(41);   // 架子的範圍、木頭、亂數
        for (const x of [x0, x1 - 0.04]) for (const z of [z0, z1 - 0.04]) sh(E(x, x + 0.04, 0, H, z, z + 0.04, mOak, root));   // 四根柱子
        const lv = [0.06, 0.56, 1.06, 1.56, 1.98]; for (const y of lv) sh(E(x0, x1, y, y + 0.025, z0, z1, mOak, root));   // 五片層板
        const cols = [0x5B6E82, 0xC79A55, 0xE8E1D3, 0x8E9B7A, 0xB4502F, 0x3B4A3F, 0xD9CBB5, 0x6F5B4B];   // 書背的顏色
        const books = (y, xa, xb) => { let x = xa; while (x < xb) { const w = 0.025 + r() * 0.035, h = 0.2 + r() * 0.12; if (x + w > xb) break; sh(E(x, x + w, y, y + h, z0 + 0.04, z0 + 0.04 + 0.18 + r() * 0.05, mk(cols[Math.floor(r() * cols.length)], { rough: 0.8 }), root)); x += w + 0.003; } };   // 一排書
        books(lv[1] + 0.025, x0 + 0.06, x0 + 0.62); books(lv[3] + 0.025, x0 + 0.5, x1 - 0.06);   // 第二層左邊、第四層右邊放書
        for (const [xa, c] of [[x0 + 0.06, 0xC9B79A], [x0 + 0.56, 0x8C939A]]) sh(E(xa, xa + 0.44, lv[0] + 0.025, lv[0] + 0.33, z0 + 0.03, z1 - 0.03, D.detail(mk(c, { rough: 0.9 }), 14), root));   // 最下層：兩個收納盒（牛皮紙色、灰色）
        const mLens = mk(0x1D1F22, { rough: 0.35, metal: 0.3 }), mRing = mk(0xB9BDC2, { rough: 0.3, metal: 0.8 });   // 鏡頭的黑色和銀色
        for (const [x, rr, h] of [[x0 + 0.78, 0.045, 0.16], [x0 + 0.9, 0.04, 0.11], [x0 + 1.0, 0.035, 0.08]]) { sh(D.cyl(rr, rr, h, mLens, x, lv[1] + 0.025 + h / 2, z0 + 0.2, root, 20)); sh(D.cyl(rr + 0.003, rr + 0.003, 0.012, mRing, x, lv[1] + 0.025 + h - 0.02, z0 + 0.2, root, 20)); }   // 第二層右邊：三顆立著的鏡頭
        { const g = D.group(root, x0 + 0.3, lv[2] + 0.025, z0 + 0.2); g.rotation.y = 0.3; const mB = mk(0x1F2124, { rough: 0.45 });   // 第三層：一台舊相機
          sh(E(-0.08, 0.08, 0, 0.1, -0.035, 0.035, mB, g)); sh(E(-0.08, 0.08, 0.078, 0.1, -0.036, 0.036, mRing, g)); const ln = sh(D.cyl(0.035, 0.038, 0.06, mB, 0, 0.05, 0.065, g, 20)); ln.rotation.x = Math.PI / 2; }   // 機身、銀色上蓋、鏡頭
        { const fx = x0 + 0.72; sh(E(fx, fx + 0.26, lv[2] + 0.025, lv[2] + 0.36, z0 + 0.02, z0 + 0.045, mk(0x2B2E31, { rough: 0.5 }), root));   // 第三層：一個相框（靠著牆）
          const ph = D.mesh(new T.PlaneGeometry(0.21, 0.27), new T.MeshStandardMaterial({ map: (() => { const t = new T.TextureLoader().load(D.url('../簡報/素材/thumb_split.jpg')); t.colorSpace = T.SRGBColorSpace; return t; })(), roughness: 0.6 }), root, true); ph.position.set(fx + 0.13, lv[2] + 0.19, z0 + 0.047); ph.material.map.repeat.set(0.45, 1); ph.material.map.offset.set(0.3, 0); }   // 相片：立體錯覺那一格（裁成直的）
        { const px = x1 - 0.22, g = D.group(root, px, lv[4] + 0.025, z0 + 0.18), mPot = mk(0xBF6A44, { rough: 0.9 }); sh(D.cyl(0.08, 0.065, 0.13, mPot, 0, 0.065, 0, g, 20));   // 最上面：一盆垂下來的小植物
          const mL = D.shiny(new T.MeshStandardMaterial({ color: 0x3F6F45, roughness: 0.45, side: T.DoubleSide }), 0.3), lg = new T.CircleGeometry(0.028, 7);   // 小圓葉
          for (let s = 0; s < 6; s++) { const a = s * 1.05 + r() * 0.3, len = 0.25 + r() * 0.35; for (let k = 0; k < 9; k++) { const t = k / 8, lf = new T.Mesh(lg, mL); lf.position.set(Math.cos(a) * (0.07 + t * 0.05), 0.12 - t * len, Math.sin(a) * (0.07 + t * 0.05) + 0.03); lf.rotation.set(r() * 3, r() * 3, r() * 3); lf.castShadow = true; g.add(lf); } } }   // 六條藤蔓往下垂
      }
      /* 背景紙卷：一個木箱裡站著五卷不同顏色的背景紙（藍幕、灰、白、黑、另一卷綠），靠著牆，在置物架左邊 */
      { const cx = -3.88, cz = -5.25, mCrate = D.detail(mk(0xB08A62, { rough: 0.7 }), 19);   // 木箱的位置
        for (const [a0, a1, b0, b1] of [[-0.18, 0.18, -0.18, -0.16], [-0.18, 0.18, 0.16, 0.18], [-0.18, -0.16, -0.18, 0.18], [0.16, 0.18, -0.18, 0.18]]) sh(E(cx + a0, cx + a1, 0, 0.42, cz + b0, cz + b1, mCrate, root));   // 木箱的四面
        const rolls = [[-0.07, -0.07, 0.065, 2.7, 0x2E6BD6], [0.07, -0.06, 0.06, 2.45, 0x8B9096], [-0.06, 0.07, 0.06, 2.55, 0xF2F0EA], [0.07, 0.07, 0.055, 2.2, 0x222426], [0.0, 0.0, 0.058, 2.35, 0x3AA845]];   // 每一卷：位置、粗細、長度、顏色
        for (const [dx, dz, rr, len, c] of rolls) { const g = D.group(root, cx + dx, 0.02, cz + dz); g.rotation.set(-0.05 - (dz + 0.1) * 0.15, 0, dx * 0.5); const m = D.detail(mk(c, { rough: 0.85 }), 14);   // 每一卷稍微往後靠著牆
          sh(D.cyl(rr, rr, len, m, 0, len / 2, 0, g, 24)); D.mesh(new T.CircleGeometry(rr * 0.55, 20), mk(0x8A6A4A, { rough: 0.9 }), g, true).position.set(0, len + 0.001, 0); g.children[g.children.length - 1].rotation.x = -Math.PI / 2; }   // 紙卷和上面的紙筒芯
      }
      /* 右牆前段的角落（第 13～16 頁，車輪倒轉）：窗戶後面那一段牆掛一台大電視（wall），下面一個淺色橡木的矮櫃；
         靠窗那一側一盆琴葉榕，另一側一盞落地燈和一台靠著牆的腳踏車（一根一根的輻條，跟車輪倒轉講的是同一件事）。
         這一段牆照不到太陽（陽光從窗戶往左後方走），所以不會改到其他頁的光影 */
      { const Wd = G.wall, [wx, wy, wz] = Wd.c, WW = Wd.w, WH = Wd.h;                         // 電視的中心、畫面的寬高
        const g = D.group(root, wx, wy, wz); g.rotation.y = -Math.PI / 2;                      // 轉成面向房間：自己的 +z 朝房間（-x），+x 朝前牆
        sh(E(-WW / 2 - 0.025, WW / 2 + 0.025, -WH / 2 - 0.025, WH / 2 + 0.025, -0.05, 0.0, mk(0x111315, { rough: 0.35, metal: 0.3 }), g));   // 黑色的外殼和細邊框（貼著牆）
        D.mesh(new T.PlaneGeometry(WW, WH), D.media.screen('wall', 1.42), g, true).position.z = 0.0015;   // 螢幕的畫面
        const mOak = D.detail(mk(0xC4A27A, { rough: 0.6 }), 19), mBr = D.shiny(mk(0xC9A24E, { rough: 0.3, metal: 0.85 }), 1.0), mIron = mk(0x2A2C2E, { rough: 0.45, metal: 0.5 });   // 淺色橡木、黃銅、黑色的鐵
        const c0 = wz - 1.15, c1 = wz + 1.15, cx0 = 6.52, cx1 = 6.98;                         // 矮櫃的前後範圍（z）和深度（x）
        sh(E(cx0, cx1, 0.1, 0.5, c0, c1, mOak, root)); sh(E(cx0 - 0.012, cx1, 0.5, 0.53, c0 - 0.012, c1 + 0.012, mOak, root));   // 櫃身、頂板
        for (const z of [c0 + 0.08, c1 - 0.08]) for (const x of [cx0 + 0.06, cx1 - 0.06]) sh(D.cyl(0.018, 0.014, 0.1, mIron, x, 0.05, z, root, 10));   // 四隻黑色的短腳
        for (const z of [wz - 0.383, wz + 0.383]) E(cx0 - 0.004, cx0, 0.13, 0.47, z - 0.004, z + 0.004, mk(0x8A6E50, { rough: 0.7 }), root);   // 三扇門之間的縫
        for (const z of [wz - 0.766, wz, wz + 0.766]) sh(E(cx0 - 0.02, cx0, 0.29, 0.31, z - 0.06, z + 0.06, mBr, root));   // 每扇門一個黃銅把手
        { let yy = 0.53; [[0x5B6E82, 0.035, 0.26], [0xC79A55, 0.03, 0.24], [0xE8E1D3, 0.03, 0.22]].forEach(([c, h, w], i) => { const b = sh(E(-0.09, 0.09, 0, h, -w / 2, w / 2, mk(c, { rough: 0.8 }), root)); b.position.set(6.74, yy + h / 2, wz - 0.72); b.rotation.y = 0.12 * (i - 1); yy += h; }); }   // 矮櫃上一疊三本書（靠窗那一側）
        { const f = D.group(root, 6.9, 0.53, wz + 0.42); f.rotation.set(0, -Math.PI / 2, 0.0); f.rotation.order = 'YXZ'; f.rotation.x = -0.12;   // 靠在牆上的小相框（面向房間，稍微往後靠）
          sh(E(-0.17, 0.17, 0, 0.25, -0.01, 0.01, mk(0x23262A, { rough: 0.45 }), f));          // 黑色的框
          const tx = new T.TextureLoader().load(D.url('../簡報/素材/thumb_wheel.jpg')); tx.colorSpace = T.SRGBColorSpace;   // 相片：車輪那一格
          const ph = D.mesh(new T.PlaneGeometry(0.3, 0.169), new T.MeshStandardMaterial({ map: tx, roughness: 0.55 }), f, true); ph.position.set(0, 0.125, 0.0105); }   // 貼在框裡
        { const g2 = D.group(root, 6.74, 0.53, wz + 0.86), mPot = mk(0xE9E2D6, { rough: 0.6 }); sh(D.cyl(0.07, 0.055, 0.12, mPot, 0, 0.06, 0, g2, 20));   // 矮櫃另一端一個白色小盆
          const an = [], r = D.rng(53); for (let i = 0; i < 8; i++) { const a = i * 0.8; an.push({ p: [6.74 + Math.cos(a) * 0.05, 0.53 + 0.16 + r() * 0.1, wz + 0.86 + Math.sin(a) * 0.05], s: 0.07 }); }   // 葉子的位置
          D.leaves(root, an, 10, 67, [0x3E6B3A, 0x5C8A44, 0x86A85A], 0.55); }                 // 一叢小葉子
        D.fig(root, 6.3, c0 - 0.55, 23);                                                       // 靠窗那一側一盆琴葉榕
        { const lx = 6.6, lz = c1 + 0.32;                                                      // 落地燈（矮櫃的另一邊）：黃銅細桿、亞麻燈罩，亮著
          sh(D.cyl(0.14, 0.15, 0.025, mBr, lx, 0.012, lz, root, 28)); D.between([lx, 0.02, lz], [lx, 1.55, lz], 0.012, 0.012, mBr, root, 10).castShadow = true;   // 底座、燈桿
          const sd = D.mesh(new T.CylinderGeometry(0.17, 0.22, 0.3, 32, 1, true), D.detail(mk(0xF3EBDD, { rough: 0.9, emissive: 0xFFD9A8, ei: 0.35 }), 20), root); sd.material.side = T.DoubleSide; sd.position.set(lx, 1.62, lz); sd.castShadow = true;   // 燈罩（透出一點暖光）
          const L = new T.PointLight(0xFFCF96, 3.0, 4.5, 1.5); L.position.set(lx, 1.55, lz); root.add(L); }   // 燈的暖光（不投影子）
        { const L = new T.PointLight(0xFFE1BC, 1.5, 6.0, 1.4); L.position.set(5.2, 2.6, wz + 0.6); root.add(L); }   // 屋裡反射到這個角落的暖光（這一段牆照不到太陽，不補會太暗）
        const rugT = D.tex(D.canvas(1024, 768, (c, w, h) => { c.fillStyle = '#A9B3A6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#6F7C6C'; c.lineWidth = 30; c.strokeRect(46, 46, w - 92, h - 92); c.lineWidth = 6; c.strokeRect(100, 100, w - 200, h - 200); c.strokeStyle = 'rgba(80,92,78,0.25)'; c.lineWidth = 3; for (let x = 130; x < w - 120; x += 36) { c.beginPath(); c.moveTo(x, 130); c.lineTo(x, h - 130); c.stroke(); } }));   // 地毯：灰綠色，一圈深色的邊和細細的直紋
        const rug = D.mesh(new T.PlaneGeometry(3.0, 2.2), new T.MeshStandardMaterial({ map: rugT, roughness: 1 }), root, true); rug.rotation.x = -Math.PI / 2; rug.rotation.z = Math.PI / 2; rug.position.set(5.45, 0.006, wz + 0.5); rug.receiveShadow = true;   // 鋪在電視前面（長邊順著牆）
        bike(root, 6.68, c1 + 1.42);                                                           // 靠著牆的腳踏車（落地燈和前牆中間）
        { const f = D.group(root, 6.985, 1.95, c1 + 1.42); f.rotation.y = -Math.PI / 2;        // 腳踏車上面的牆：一幅相框（面向房間）
          sh(E(-0.4, 0.4, -0.27, 0.27, -0.015, 0.015, mk(0x6E5238, { rough: 0.5 }), f));       // 胡桃木的框
          E(-0.36, 0.36, -0.23, 0.23, 0.015, 0.017, mk(0xF4F1EA, { rough: 0.9 }), f);          // 白色的卡紙
          const tx = new T.TextureLoader().load(D.url('../簡報/素材/thumb_exposure.jpg')); tx.colorSpace = T.SRGBColorSpace;   // 相片：快門打開前後的兩個輪子
          const ph = D.mesh(new T.PlaneGeometry(0.6, 0.3375), new T.MeshStandardMaterial({ map: tx, roughness: 0.55 }), f, true); ph.position.z = 0.018; }   // 貼在卡紙上
      }
    },
    update() {                                                                               // 投影機開關：分身那兩頁打開（畫面淡入、光束、鏡頭發光）
      const on = D.v('set.proj'); G.projMat.opacity = on; G.projMat.visible = on > 0.01; G.beamMat.uniforms.uA.value = 0.07 * on; G.lensMat.emissiveIntensity = 2.2 * on;   // 跟著參數淡入淡出
    }
  });
})();
