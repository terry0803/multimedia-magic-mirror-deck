/* 午後的攝影棚：整份 3D 簡報唯一的地方。
   右牆一整面鋼框大窗，午後的太陽從右前方斜斜照進來，窗格和窗外樹葉的影子落在木地板和後牆上；左半邊在陰影裡，字放在那裡。
   後牆從左到右：一大片乾淨的灰泥牆（封面的字放在這裡）、四周一圈燈泡的大化妝鏡（魔術鏡，影片直接在鏡子上播）和化妝台、
   靠在牆邊的舊木車輪（一根輻條漆成紅色，跟簡報裡車輪那頁一樣）、牆角一大盆琴葉榕。化妝台上一台打開的筆電，畫面是現場 demo 的網頁。
   全部用程式建，沒有外部模型。 */
(function () {
  'use strict';
  const D = window.Deck, T = THREE, E = D.boxE;                                              // 共用物件、three.js、用邊界建方塊
  const S = D.STUDIO = { x0: -7, x1: 7, zb: -5.5, zf: 8, h: 3.8, win: [-4.9, 1.7, 0.5, 3.35],   // 房間：左右牆、後牆、前牆、天花板高度；右牆窗戶的前後和上下
    mirror: [2.9, 1.7, -5.5], mw: 2.24, mh: 1.26,                                            // 化妝鏡的中心、鏡面的寬高（16:9，影片剛好放滿）
    laptop: [0.82, 0.805, -5.02], wheel: [5.25, -5.2], sun: [26, 48] };                      // 筆電的位置、車輪靠牆的位置、太陽的仰角和方位角
  const st = {};                                                                             // 這個檔案自己的東西
  const mk = (hex, o) => D.own(hex, o);                                                      // 每樣東西自己的材質
  const sh = o => { o.castShadow = true; o.receiveShadow = true; return o; };                // 投影子也收影子

  /* 木頭：一塊一塊的木板，每塊深淺差一點，上面有細細的木紋（物聯網那份 porch.js 的做法） */
  const woodTex = (base, planks, vertical, seed) => {
    const c = D.canvas(1024, 1024, (g, w, h) => {                                            // 畫一張 1024 的木紋
      const r = D.rng(seed || 3); g.fillStyle = base; g.fillRect(0, 0, w, h);                // 底色
      for (let i = 0; i < planks; i++) {                                                     // 每一塊木板
        const a = i * w / planks, b = w / planks;                                            // 這塊板的位置和寬度
        g.fillStyle = `rgba(${r() > 0.5 ? '255,236,200' : '70,40,16'},${0.04 + r() * 0.12})`; g.fillRect(a, 0, b, h);   // 每塊板深淺不一樣
        for (let k = 0; k < 46; k++) {                                                       // 木紋：順著木板的細線
          g.strokeStyle = `rgba(74,42,16,${0.05 + r() * 0.11})`; g.lineWidth = 0.6 + r() * 1.6;   // 線的深淺和粗細
          const x = a + r() * b, sway = (r() - 0.5) * 12; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + sway, h * 0.3, x - sway, h * 0.7, x + (r() - 0.5) * 6, h); g.stroke();   // 稍微彎的一條紋
        }
        const cut = r() * h; g.fillStyle = 'rgba(40,22,8,0.45)'; g.fillRect(a, cut, b, 2);     // 木板的接頭（每塊位置不同）
        g.fillStyle = 'rgba(40,22,8,0.5)'; g.fillRect(a, 0, 2.5, h); g.fillStyle = 'rgba(255,240,214,0.14)'; g.fillRect(a + 2.5, 0, 2, h);   // 板子之間的縫
      }
    });
    const t = D.tex(c); t.anisotropy = 16; if (!vertical) t.rotation = Math.PI / 2; t.wrapS = t.wrapT = T.RepeatWrapping; return t;   // 可以重複鋪的貼圖
  };
  /* 圓角的方塊（桌面、坐墊、鏡框） */
  const rbox = (w, h, d, rr) => {
    const bs = Math.min(rr, w / 2 - 0.002, h / 2 - 0.002, d / 2 - 0.002), s = new T.Shape(), a = w / 2 - bs, b = h / 2 - bs, c = bs * 0.6;   // 倒角的大小
    s.moveTo(-a + c, -b); s.lineTo(a - c, -b); s.quadraticCurveTo(a, -b, a, -b + c); s.lineTo(a, b - c); s.quadraticCurveTo(a, b, a - c, b); s.lineTo(-a + c, b); s.quadraticCurveTo(-a, b, -a, b - c); s.lineTo(-a, -b + c); s.quadraticCurveTo(-a, -b, -a + c, -b);   // 圓角的長方形
    const g = new T.ExtrudeGeometry(s, { depth: Math.max(0.002, d - 2 * bs), bevelEnabled: true, bevelThickness: bs, bevelSize: bs, bevelSegments: 3, curveSegments: 4 });   // 擠出成立體
    g.translate(0, 0, -(d - 2 * bs) / 2); g.computeVertexNormals(); return g;                // 中心對齊
  };
  const put = (parent, g, mat, x, y, z, rx, ry, rz) => { const o = sh(new T.Mesh(g, mat)); o.position.set(x, y, z); o.rotation.set(rx || 0, ry || 0, rz || 0); parent.add(o); return o; };   // 放一個模型

  /* 窗外的葉子：一片一片的小卡（畫上葉子的形狀），擋在陽光的路上，葉影跟著窗格的影子一起照進來 */
  let leafTex = null;
  const getLeafTex = () => leafTex || (leafTex = D.tex(D.canvas(128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(w * 0.5, h * 0.04); g.bezierCurveTo(w * 0.95, h * 0.3, w * 0.86, h * 0.78, w * 0.5, h * 0.98); g.bezierCurveTo(w * 0.14, h * 0.78, w * 0.05, h * 0.3, w * 0.5, h * 0.04); g.fill();   // 葉子的形狀
    g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(w * 0.5, h * 0.1); g.lineTo(w * 0.5, h * 0.92); g.stroke();   // 中間的葉脈
  })));
  function leafCloud(root, anchors, per, seed, cols, scale) {                                // 一叢葉子：在每個錨點附近撒葉片
    const r = D.rng(seed), N = anchors.length * per, geo = new T.PlaneGeometry(0.2 * (scale || 1), 0.26 * (scale || 1));   // 葉片的大小
    const mat = new T.MeshStandardMaterial({ map: getLeafTex(), alphaTest: 0.5, side: T.DoubleSide, roughness: 0.62, emissive: 0x24360F, emissiveIntensity: 0.3 });   // 葉子的材質
    const leaves = new T.InstancedMesh(geo, mat, N), m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), col = new T.Color(), sc = new T.Vector3();   // 很多片一起畫
    const C = (cols || [0x2F5A2A, 0x4C7A35, 0x7FA04A]).map(c => new T.Color(c)); let k = 0;  // 深到淺三種綠
    for (const t of anchors) for (let i = 0; i < per; i++) {                                 // 每個錨點撒 per 片
      const u = r(), v = r() * 6.283, rad = t.s * (0.55 + 0.5 * Math.cbrt(u)), sq = Math.sqrt(1 - (r() * 2 - 1) ** 2);   // 撒在一個球裡
      const p = new T.Vector3(t.p[0] + Math.cos(v) * rad * sq, t.p[1] + (r() - 0.35) * rad * 0.8, t.p[2] + Math.sin(v) * rad * sq);   // 這一片的位置
      const s0 = 0.8 + r() * 0.7; m4.compose(p, q.setFromEuler(e.set(r() * 6.28, r() * 6.28, r() * 6.28)), sc.set(s0, s0, s0));   // 隨便轉一個方向
      leaves.setMatrixAt(k, m4); col.copy(C[0]).lerp(C[1], r()).lerp(C[2], r() * 0.5); leaves.setColorAt(k, col); k++;   // 位置和顏色
    }
    leaves.castShadow = true; leaves.receiveShadow = false; root.add(leaves); return leaves;  // 窗外的葉子也投影子進來
  }
  /* 琴葉榕：三根細細的主幹，每根上半段長滿大葉子（葉子寬頭窄腰、有中間的葉脈、往外彎），葉子深淺不一 */
  D.fig = (root, x, z, seed) => fig(root, x, z, seed);                                       // 投影角落（set.js）也要一盆
  D.leaves = (root, anchors, per, seed, cols, scale) => leafCloud(root, anchors, per, seed, cols, scale);   // 一叢小葉子（右牆的矮櫃上也要一盆）
  function fig(root, x, z, seed) {
    const g = D.group(root, x, 0, z), r = D.rng(seed);                                       // 整盆
    const mPot = D.detail(mk(0xD9D1C4, { rough: 0.85 }), 9); sh(D.cyl(0.25, 0.2, 0.46, mPot, 0, 0.23, 0, g, 36)); sh(D.cyl(0.262, 0.262, 0.04, mPot, 0, 0.45, 0, g, 36)); D.cyl(0.235, 0.235, 0.02, mk(0x3A2E22, { rough: 1 }), 0, 0.455, 0, g, 24);   // 米白的陶盆和土
    const shape = new T.Shape(); shape.moveTo(0, 0); shape.bezierCurveTo(0.07, 0.03, 0.1, 0.09, 0.085, 0.15); shape.bezierCurveTo(0.08, 0.2, 0.17, 0.25, 0.16, 0.33); shape.bezierCurveTo(0.15, 0.41, 0.07, 0.45, 0, 0.44); shape.bezierCurveTo(-0.07, 0.45, -0.15, 0.41, -0.16, 0.33); shape.bezierCurveTo(-0.17, 0.25, -0.08, 0.2, -0.085, 0.15); shape.bezierCurveTo(-0.1, 0.09, -0.07, 0.03, 0, 0);   // 琴葉的形狀：下面窄、上面寬圓
    const lg = new T.ShapeGeometry(shape, 10), pa = lg.attributes.position;                  // 葉片的幾何
    for (let i = 0; i < pa.count; i++) { const px = pa.getX(i), py = pa.getY(i); pa.setZ(i, -Math.abs(px) * 0.35 + py * py * 0.55); }   // 沿著葉脈往下摺一點、尾端往外彎
    lg.computeVertexNormals();                                                               // 重算法線
    const greens = [0x2E5B33, 0x3A6B3C, 0x2A4F2E, 0x46773F].map(c => D.shiny(new T.MeshStandardMaterial({ color: c, roughness: 0.38, side: T.DoubleSide }), 0.45));   // 幾種綠，亮亮的葉面
    const mTrunk = mk(0x6E5E4C, { rough: 0.8 });                                             // 樹幹
    for (let s = 0; s < 3; s++) {                                                            // 三根主幹
      const a = s * 2.1 + r() * 0.5, H = 1.55 + r() * 0.45, lean = 0.12 + r() * 0.1;         // 方向、高度、往外斜多少
      const pts = [[0, 0.46, 0], [Math.cos(a) * lean * 0.4, 0.46 + H * 0.45, Math.sin(a) * lean * 0.4], [Math.cos(a) * lean, 0.46 + H, Math.sin(a) * lean]];   // 主幹的三個點
      D.between(pts[0], pts[1], 0.026, 0.02, mTrunk, g, 8); D.between(pts[1], pts[2], 0.02, 0.012, mTrunk, g, 8);   // 兩段主幹
      const n = 11 + Math.floor(r() * 4);                                                    // 這根有幾片葉子
      for (let i = 0; i < n; i++) {                                                          // 每一片葉子
        const t = 0.35 + 0.65 * i / (n - 1), y = 0.46 + H * t, cx = Math.cos(a) * lean * t, cz = Math.sin(a) * lean * t;   // 長在主幹的哪個高度
        const yaw = i * 2.4 + r() * 0.6, lf = new T.Mesh(lg, greens[Math.floor(r() * greens.length)]);   // 葉子朝哪邊、哪一種綠
        lf.position.set(cx, y, cz); lf.rotation.order = 'YXZ'; lf.rotation.set(-0.55 - r() * 0.75 + t * 0.35, yaw, (r() - 0.5) * 0.5);   // 越上面的越往上翹
        lf.scale.setScalar(0.8 + r() * 0.45 - t * 0.15); sh(lf); g.add(lf);                   // 上面的葉子小一點
      }
    }
    return g;                                                                                // 回傳整盆
  }

  D.props.push({
    init(scene) {
      const root = st.g = D.group(scene);                                                    // 整個攝影棚
      const mWall = D.detail(mk(0xF3ECE0, { rough: 0.95 }), 9), mTrim = mk(0xFBF8F1, { rough: 0.6 }), mSteel = mk(0x2A2C2E, { rough: 0.45, metal: 0.5 });   // 灰泥牆、白色收邊、黑色鋼
      const [wz0, wz1, wy0, wy1] = S.win;                                                    // 窗戶的範圍
      /* 地板：寬的橡木地板，從後牆一路鋪到鏡頭後面 */
      const mFloor = new T.MeshStandardMaterial({ map: woodTex('#B48653', 8, true, 9), roughness: 0.5 }); D.shiny(mFloor, 0.28); mFloor.map.repeat.set(14 / 2.0, 14 / 2.4);   // 地板的材質，有一點點反光
      const floor = D.mesh(new T.BoxGeometry(14.7, 0.05, 14.0), mFloor, root); floor.position.set(0, -0.025, (S.zb + S.zf) / 2 - 0.25); floor.castShadow = false;   // 地板
      /* 牆：後牆、左牆、前牆（在鏡頭後面，只擋陽光）、右牆留一整面窗；天花板 */
      sh(E(-7.35, 7.35, -0.05, S.h + 0.15, S.zb - 0.3, S.zb, mWall, root));                  // 後牆
      sh(E(-7.35, S.x0, -0.05, S.h + 0.15, S.zb - 0.3, S.zf + 0.3, mWall, root));            // 左牆
      sh(E(-7.35, 7.35, -0.05, S.h + 0.15, S.zf, S.zf + 0.3, mWall, root));                  // 前牆
      for (const [z0, z1, y0, y1] of [[S.zb - 0.3, wz0, -0.05, S.h + 0.15], [wz1, S.zf + 0.3, -0.05, S.h + 0.15], [wz0, wz1, -0.05, wy0], [wz0, wz1, wy1, S.h + 0.15]]) sh(E(S.x1, S.x1 + 0.35, y0, y1, z0, z1, mWall, root));   // 右牆：窗戶四周
      sh(E(-7.35, 7.35, S.h, S.h + 0.2, S.zb - 0.3, S.zf + 0.3, D.detail(mk(0xF1E9DC, { rough: 0.95 }), 9), root));   // 天花板
      const mBeam = D.detail(mk(0xC9A77E, { rough: 0.75 }), 19);                             // 天花板的木樑：淺色的木頭
      for (const z of [-3.6, -0.4, 2.8, 6.0]) sh(E(-7.0, 7.0, S.h - 0.24, S.h, z - 0.1, z + 0.1, mBeam, root));   // 四根木樑，跟後牆平行
      sh(E(-7.0, 7.0, 0, 0.12, S.zb, S.zb + 0.025, mk(0xE7DCCB), root));                     // 後牆的踢腳板
      /* 右牆的鋼框大窗：外框、直的和橫的窗櫺，玻璃很淡 */
      const wx = S.x1 + 0.02;                                                                 // 窗框貼著右牆的內側
      for (const [z0, z1, y0, y1] of [[wz0 - 0.06, wz0, wy0, wy1], [wz1, wz1 + 0.06, wy0, wy1], [wz0 - 0.06, wz1 + 0.06, wy0 - 0.06, wy0], [wz0 - 0.06, wz1 + 0.06, wy1, wy1 + 0.06]]) sh(E(wx - 0.04, wx + 0.04, y0, y1, z0, z1, mSteel, root));   // 外框
      for (let i = 1; i < 6; i++) { const z = wz0 + (wz1 - wz0) * i / 6; sh(E(wx - 0.03, wx + 0.03, wy0, wy1, z - 0.022, z + 0.022, mSteel, root)); }   // 直的窗櫺（分成六格）
      for (const y of [wy0 + (wy1 - wy0) * 0.36, wy0 + (wy1 - wy0) * 0.7]) sh(E(wx - 0.03, wx + 0.03, y - 0.022, y + 0.022, wz0, wz1, mSteel, root));   // 橫的窗櫺（分成三排）
      sh(E(S.x1 - 0.18, S.x1 + 0.02, wy0 - 0.06, wy0, wz0 - 0.1, wz1 + 0.1, mTrim, root));   // 窗台
      const glass = D.shiny(new T.MeshStandardMaterial({ color: 0xDDE8EC, transparent: true, opacity: 0.1, roughness: 0.04, metalness: 0.1, depthWrite: false }), 1.2);   // 很淡的玻璃
      const gl = D.mesh(new T.PlaneGeometry(wz1 - wz0, wy1 - wy0), glass, root, true); gl.position.set(wx + 0.03, (wy0 + wy1) / 2, (wz0 + wz1) / 2); gl.rotation.y = -Math.PI / 2; gl.renderOrder = 6;   // 玻璃一整片
      /* 窗外：一排綠籬、幾棵樹，樹葉的影子跟窗櫺的影子一起照進來 */
      const hedge = new T.MeshStandardMaterial({ roughness: 0.95 });                         // 綠籬：用雜訊畫出一叢一叢的葉子
      hedge.onBeforeCompile = s2 => {
        s2.vertexShader = 'varying vec3 vWp2;\n' + s2.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vWp2 = (modelMatrix * vec4(transformed, 1.0)).xyz;');   // 把世界座標傳下去
        s2.fragmentShader = 'varying vec3 vWp2;\nfloat hh2(vec3 p){ p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }\nfloat hn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hh2(i), hh2(i + vec3(1,0,0)), f.x), mix(hh2(i + vec3(0,1,0)), hh2(i + vec3(1,1,0)), f.x), f.y), mix(mix(hh2(i + vec3(0,0,1)), hh2(i + vec3(1,0,1)), f.x), mix(hh2(i + vec3(0,1,1)), hh2(i + vec3(1,1,1)), f.x), f.y), f.z); }\n' + s2.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n { float n = hn(vWp2 * 7.0) * 0.55 + hn(vWp2 * 19.0) * 0.45; diffuseColor.rgb = mix(vec3(0.05, 0.09, 0.03), vec3(0.16, 0.22, 0.08), n); }');   // 深淺不一的綠
      };
      sh(E(9.0, 10.4, -0.3, 1.9, -9, 7, hedge, root));                                        // 窗外的一排綠籬
      const lawn = D.mesh(new T.PlaneGeometry(60, 60), mk(0x7E9A56, { rough: 1 }), root); lawn.rotation.x = -Math.PI / 2; lawn.position.set(38, -0.3, 0); lawn.castShadow = false;   // 綠籬後面的草地
      const [se0, sa0] = S.sun, sunAt = (x, y, z, k) => { const se = se0 * Math.PI / 180, sa = sa0 * Math.PI / 180; return [x + Math.cos(se) * Math.sin(sa) * k, y + Math.sin(se) * k, z + Math.cos(se) * Math.cos(sa) * k]; };   // 從房裡的一點沿著陽光往外走 k 公尺
      const anchors = [], ra = D.rng(77);                                                     // 樹葉的錨點
      for (let i = 0; i < 18; i++) {                                                         // 樹冠擋在窗外的陽光路徑上，葉影才會落進房裡（少少幾叢，窗格的光影還是完整的）
        const p = sunAt(-2 + ra() * 8, 0.3 + ra() * 2.6, -7 + ra() * 6, 11 + ra() * 6);       // 從房裡（地板和後牆附近）往太陽的方向推出去
        if (p[0] > 9.5 && ra() < 0.45) anchors.push({ p, s: 0.5 + ra() * 0.4 });             // 只留窗外的，而且不到一半（葉影一叢一叢，不是整片）
      }
      leafCloud(root, anchors, 60, 21, [0x2F5A2A, 0x4C7A35, 0x7FA04A], 1.5);                  // 窗外的樹葉
      for (const [tx, tz, h] of [[12.5, -3.0, 6.5], [14.2, 1.6, 7.0], [12.8, 5.0, 6.0]]) D.between([tx, -0.3, tz], [tx + 0.3, h, tz - 0.2], 0.18, 0.1, mk(0x6E5A48), root, 8);   // 三根樹幹
      leafCloud(root, [[12.8, 6.2, -3.2], [14.4, 6.6, 1.4], [13.0, 5.6, 4.8], [13.6, 4.4, -0.8]].map(p => ({ p, s: 1.8 })), 260, 33, [0x2B5228, 0x46703A, 0x7FA04A], 1.6);   // 樹冠（從窗戶看得到）

      /* 化妝鏡（魔術鏡）：暖白色的鏡框，四周一圈圓燈泡，鏡面上直接播影片 */
      { const [cx, cy, cz] = S.mirror, g = st.mirrorG = D.group(root, cx, cy, cz + 0.02), MW = S.mw, MH = S.mh, B = 0.17;   // 鏡子的中心、鏡面寬高、鏡框寬
        put(g, rbox(MW + 2 * B, MH + 2 * B, 0.07, 0.03), D.shiny(mk(0xF2EDE4, { rough: 0.35 }), 0.4), 0, 0, 0.035);   // 鏡框
        sh(E(-MW / 2 - 0.012, MW / 2 + 0.012, -MH / 2 - 0.012, MH / 2 + 0.012, 0.06, 0.072, mk(0xB9B2A6, { rough: 0.4, metal: 0.4 }), g));   // 鏡面外圈一條細細的金屬邊
        st.vidMat = D.media.screen('mirror', 1.45);                                           // 鏡面：放影片或圖片（media.js 照每一頁換）
        const scr = D.mesh(new T.PlaneGeometry(MW, MH), st.vidMat, g, true); scr.position.z = 0.074;   // 鏡面
                const glare = D.tex(D.canvas(512, 288, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.42, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.56, 'rgba(255,255,255,0)'); gr.addColorStop(0.64, 'rgba(255,255,255,0.25)'); gr.addColorStop(0.68, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }));   // 斜斜兩道亮光
        const gm = D.mesh(new T.PlaneGeometry(MW, MH), new T.MeshBasicMaterial({ map: glare, transparent: true, opacity: 0.08, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }), g, true); gm.position.z = 0.078; gm.renderOrder = 8;   // 疊上去
        st.bulbMat = mk(0xFFF3DC, { emissive: 0xFFCF8E, ei: 3.4, rough: 0.3 }); const mSock = mk(0xC9C2B6, { rough: 0.35, metal: 0.6 });   // 燈泡和燈座
        const bulb = (x, y) => { sh(D.cyl(0.026, 0.026, 0.03, mSock, x, y, 0.085, g, 14)).rotation.x = Math.PI / 2; D.mesh(new T.SphereGeometry(0.046, 20, 14), st.bulbMat, g, true).position.set(x, y, 0.125); };   // 一顆燈泡
        const bx = MW / 2 + B / 2, by = MH / 2 + B / 2;                                       // 燈泡排在鏡框的中線上
        for (let i = 0; i < 6; i++) bulb(-bx + (2 * bx) * i / 5, by);                          // 上面六顆
        for (let i = 1; i < 4; i++) { bulb(-bx, by - (2 * by) * i / 4); bulb(bx, by - (2 * by) * i / 4); }   // 左右各三顆
        const L = st.mirrorLight = new T.PointLight(0xFFCF96, 2.6, 3.4, 1.6); L.position.set(0, -0.4, 0.7); g.add(L);   // 燈泡照在桌面和牆上的暖光
      }
      { /* 化妝台：胡桃木的長檯面（往左多伸出一段當工作桌，筆電放在那裡）、三個抽屜櫃；上面是筆電（現場 demo）、刷具杯、香水瓶、一小瓶花、場記板、兩本書；前面一張圓凳和地毯 */
        const [cx] = S.mirror, z0 = S.zb, y = 0.78, mWal = mk(0x6E4E36, { rough: 0.45 }); D.shiny(mWal, 0.25);   // 化妝台在鏡子正下方
        put(root, rbox(4.1, 0.05, 0.62, 0.015), mWal, cx - 0.5, y, z0 + 0.33);                // 檯面（x 0.35～4.45）
        for (const x of [0.68, cx - 0.55, cx + 1.22]) { put(root, rbox(0.62, y - 0.06, 0.56, 0.01), mk(0xEDE6DA, { rough: 0.5 }), x, (y - 0.06) / 2 + 0.03, z0 + 0.3); for (const yy of [0.25, 0.55]) sh(E(x - 0.08, x + 0.08, yy - 0.008, yy + 0.008, z0 + 0.58, z0 + 0.6, mk(0xB9A68A, { rough: 0.3, metal: 0.6 }), root)); }   // 兩個抽屜櫃和把手
        sh(D.cyl(0.05, 0.045, 0.12, mk(0xE8E1D3, { rough: 0.5 }), cx + 0.05, y + 0.085, z0 + 0.2, root, 20));   // 刷具杯
        const rb = D.rng(8); for (let i = 0; i < 6; i++) { const a = i * 1.05, tip = [cx + 0.05 + Math.cos(a) * 0.045, y + 0.27 + rb() * 0.05, z0 + 0.2 + Math.sin(a) * 0.045]; const bot = [cx + 0.05 + Math.cos(a) * 0.012, y + 0.08, z0 + 0.2 + Math.sin(a) * 0.012]; D.between(bot, tip, 0.006, 0.0045, mk(0x3A2A20, { rough: 0.35 }), root, 6); const d = [tip[0] - bot[0], tip[1] - bot[1], tip[2] - bot[2]], L = Math.hypot(...d), end = [tip[0] + d[0] / L * 0.05, tip[1] + d[1] / L * 0.05, tip[2] + d[2] / L * 0.05]; D.between(tip, end, 0.011, 0.004, mk([0xD9B48C, 0x2E2620, 0xC98F7A][i % 3], { rough: 0.95 }), root, 10); }   // 刷子：木頭柄、尖尖的刷毛
        for (const [dx, h, c] of [[-0.62, 0.13, 0xE7C9A0], [-0.47, 0.09, 0xB9D4D2], [-0.35, 0.11, 0xD8A7A0]]) { const m = D.shiny(new T.MeshStandardMaterial({ color: c, roughness: 0.08, transparent: true, opacity: 0.78 }), 1.1); sh(D.cyl(0.03, 0.033, h, m, cx + 1.0 + dx, y + 0.025 + h / 2, z0 + 0.3, root, 20)); sh(D.cyl(0.012, 0.012, 0.03, mk(0xC9B26A, { metal: 0.8, rough: 0.3 }), cx + 1.0 + dx, y + 0.04 + h, z0 + 0.3, root, 12)); }   // 三瓶香水
        { const vx = cx + 1.45, vz = z0 + 0.22; sh(D.cyl(0.05, 0.065, 0.2, D.shiny(mk(0xDCE6E4, { rough: 0.15 }), 0.8), vx, y + 0.125, vz, root, 20)); const r = D.rng(3), mSt = mk(0x4E6B3A);   // 花瓶
          const an = []; for (let i = 0; i < 6; i++) { const a = i * 1.05 + r() * 0.4, tip = [vx + Math.cos(a) * 0.13, y + 0.42 + r() * 0.12, vz + Math.sin(a) * 0.1]; D.between([vx, y + 0.2, vz], tip, 0.003, 0.002, mSt, root, 5); for (let k = 1; k <= 4; k++) an.push({ p: [vx + (tip[0] - vx) * k / 4, y + 0.2 + (tip[1] - y - 0.2) * k / 4, vz + (tip[2] - vz) * k / 4], s: 0.03 }); }   // 幾枝尤加利：細細的枝
          leafCloud(root, an, 4, 15, [0x6F8A72, 0x8FA48C, 0x5E7A62], 0.32); }   // 枝上一片一片灰綠色的小葉子
        { const g = D.group(root, cx + 1.06, y + 0.026, z0 + 0.42); g.rotation.y = -0.45;    // 場記板：平放在檯面右端（第 13 頁素材來源拍這裡）
          sh(E(-0.14, 0.14, 0, 0.012, -0.1, 0.1, mk(0x202326, { rough: 0.5 }), g));          // 黑色的板子
          const stripe = D.tex(D.canvas(256, 32, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#F2F0EA' : '#202326'; c.beginPath(); c.moveTo(i * 32, h); c.lineTo(i * 32 + 16, 0); c.lineTo(i * 32 + 48, 0); c.lineTo(i * 32 + 32, h); c.fill(); } }));   // 黑白斜紋
          const top = D.mesh(new T.BoxGeometry(0.28, 0.014, 0.04), new T.MeshStandardMaterial({ map: stripe, roughness: 0.5 }), g); top.position.set(0, 0.02, -0.12); top.rotation.x = -0.25; }   // 打板的上蓋，稍微翹起來
        [[0x5B6E82, 0.03], [0xE8E1D3, 0.026]].reduce((yy, [c, t]) => { sh(E(cx + 0.45, cx + 0.75, yy, yy + t, z0 + 0.1, z0 + 0.32, mk(c, { rough: 0.8 }), root)); return yy + t; }, y + 0.025);   // 兩本書
        { const g = D.group(root, cx + 0.35, 0, z0 + 1.35);                                   // 圓凳
          put(g, rbox(0.42, 0.06, 0.42, 0.03), mk(0xC98F6A, { rough: 0.9 }), 0, 0.5, 0); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.6; D.between([Math.cos(a) * 0.12, 0.47, Math.sin(a) * 0.12], [Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2], 0.014, 0.014, mk(0xB9A68A, { rough: 0.3, metal: 0.6 }), g, 8); } }   // 坐墊和四隻銅腳
        const rugTex = D.tex(D.canvas(1024, 768, (c, w, h) => { c.fillStyle = '#D9CDB9'; c.fillRect(0, 0, w, h); c.strokeStyle = '#A8916F'; c.lineWidth = 24; c.strokeRect(40, 40, w - 80, h - 80); c.lineWidth = 5; c.strokeRect(82, 82, w - 164, h - 164); c.strokeStyle = 'rgba(150,122,90,0.33)'; c.lineWidth = 3; for (let i = -10; i < 20; i++) { c.beginPath(); c.moveTo(110 + i * 70, 110); c.lineTo(110 + i * 70 + 548, h - 110); c.stroke(); c.beginPath(); c.moveTo(110 + i * 70, h - 110); c.lineTo(110 + i * 70 + 548, 110); c.stroke(); } c.fillStyle = '#D9CDB9'; c.fillRect(0, 0, w, 79); c.fillRect(0, h - 79, w, 79); c.fillRect(0, 0, 79, h); c.fillRect(w - 79, 0, 79, h); c.strokeStyle = '#A8916F'; c.lineWidth = 24; c.strokeRect(40, 40, w - 80, h - 80); }));   // 地毯：米色，邊上一圈框和淡淡的菱格
        const rug = D.mesh(new T.PlaneGeometry(3.6, 2.6), new T.MeshStandardMaterial({ map: rugTex, roughness: 1 }), root, true); rug.rotation.x = -Math.PI / 2; rug.position.set(cx, 0.006, z0 + 1.75); rug.receiveShadow = true;   // 鋪在化妝台前面
      }
      { /* 筆電：化妝台左邊，打開的，畫面是現場 demo 的網頁（真的截圖）；螢幕上緣的攝影機亮著綠燈（現場鏡子用它） */
        const [lx, ly, lz] = S.laptop, g = D.group(root, lx, ly, lz), mAl = D.shiny(mk(0xC9CDD2, { rough: 0.3, metal: 0.85 }), 0.8); g.rotation.y = 0.22;   // 鋁的外殼，稍微轉向右前方（第 14 頁的鏡頭從右前方拍）
        sh(E(-0.19, 0.19, 0, 0.016, -0.13, 0.13, mAl, g));                                     // 底座
        const keys = D.tex(D.canvas(512, 256, (c, w, h) => { c.fillStyle = '#26292D'; c.fillRect(0, 0, w, h); c.fillStyle = '#3A3E43'; for (let r = 0; r < 6; r++) for (let k = 0; k < 14; k++) { const kw = (w - 30) / 14; c.fillRect(15 + k * kw + 2, 12 + r * 40 + 2, kw - 5, 34); } c.fillRect(15 + 4 * (w - 30) / 14, 12 + 5 * 40 + 2, 6 * (w - 30) / 14 - 5, 34); }));   // 鍵盤：一顆一顆的鍵
        const kb = D.mesh(new T.PlaneGeometry(0.33, 0.12), new T.MeshStandardMaterial({ map: keys, roughness: 0.6 }), g, true); kb.rotation.x = -Math.PI / 2; kb.position.set(0, 0.0165, -0.045);   // 鍵盤貼在底座上
        const tp = D.mesh(new T.PlaneGeometry(0.12, 0.07), mk(0xB9BEC4, { rough: 0.35, metal: 0.6 }), g, true); tp.rotation.x = -Math.PI / 2; tp.position.set(0, 0.0166, 0.078);   // 觸控板
        const lid = D.group(g, 0, 0.016, -0.128); lid.rotation.x = -0.22; sh(E(-0.19, 0.19, 0, 0.25, -0.008, 0, mAl, lid));   // 螢幕蓋
        const img = new Image(), sTex = new T.Texture(img); img.onload = () => { sTex.needsUpdate = true; S.shotReady = true; }; img.src = D.url('素材/demo_page.png');   // 現場 demo 網頁的截圖
        sTex.colorSpace = T.SRGBColorSpace; sTex.anisotropy = 16;                            // 斜著看也清楚
        st.screenMat = new T.MeshBasicMaterial({ map: sTex, toneMapped: false }); st.screenMat.color.setScalar(1.25);   // 螢幕自己會亮
        sh(E(-0.182, 0.182, 0.012, 0.236, 0.0004, 0.0012, mk(0x0E1012, { rough: 0.2 }), lid)).castShadow = false;   // 螢幕的黑框
        const scr = D.mesh(new T.PlaneGeometry(0.352, 0.198), st.screenMat, lid, true); scr.position.set(0, 0.124, 0.0016);   // 螢幕的畫面（16:9）
        st.camLed = mk(0x0C1A14, { emissive: 0x2CFF8A, ei: 3 }); D.mesh(new T.CircleGeometry(0.0028, 12), st.camLed, lid, true).position.set(0.012, 0.2295, 0.0016);   // 攝影機旁邊亮著的綠燈
        D.mesh(new T.CircleGeometry(0.0045, 16), mk(0x05070A, { rough: 0.05 }), lid, true).position.set(0, 0.2295, 0.0016);   // 攝影機的鏡頭
      }
      { /* 筆電旁邊和後面（化妝台左端，第 14 頁看得到）：黃銅檯燈、靠牆的相框、一疊書加小盆栽、咖啡杯、筆記本和筆 */
        const y = 0.805, zb = S.zb, r = D.rng(29), mBrass = D.shiny(mk(0xC9A24E, { rough: 0.28, metal: 0.85 }), 1.0);   // 檯面的高度、後牆、亂數、黃銅
        { const g = D.group(root, 0.47, y, zb + 0.2);                                         // 黃銅檯燈：圓底座、細長的燈桿、往前彎的燈臂、圓錐燈罩，燈泡亮著
          sh(D.cyl(0.075, 0.085, 0.022, mBrass, 0, 0.011, 0, g, 28)); D.between([0, 0.02, 0], [0, 0.42, 0], 0.008, 0.008, mBrass, g, 10).castShadow = true;   // 底座和燈桿
          D.between([0, 0.42, 0], [0.16, 0.5, 0.1], 0.007, 0.007, mBrass, g, 8).castShadow = true;   // 燈臂
          const shade = D.mesh(new T.ConeGeometry(0.075, 0.11, 28, 1, true), mBrass, g); shade.material = shade.material.clone(); shade.material.side = T.DoubleSide; shade.position.set(0.2, 0.47, 0.125); shade.rotation.set(0.35, 0, -0.5); shade.castShadow = true;   // 燈罩（朝下）
          D.mesh(new T.SphereGeometry(0.03, 16, 12), mk(0xFFF2D8, { emissive: 0xFFC27A, ei: 2.6 }), g, true).position.set(0.215, 0.44, 0.135);   // 燈泡
          const L = new T.PointLight(0xFFC88A, 1.6, 1.8, 1.6); L.position.set(0.22, 0.38, 0.15); g.add(L); }   // 檯燈照在檯面上的一圈暖光（不投影子）
        { const g = D.group(root, 1.12, y, zb + 0.07); g.rotation.x = -0.12;                  // 靠在牆上的相框：黑色細框，裡面是換背景那一格
          sh(E(-0.2, 0.2, 0, 0.3, -0.012, 0.012, mk(0x23262A, { rough: 0.45 }), g));          // 框
          const t = new T.TextureLoader().load(D.url('../簡報/素材/thumb_key.jpg')); t.colorSpace = T.SRGBColorSpace;   // 相片
          const ph = D.mesh(new T.PlaneGeometry(0.36, 0.2025), new T.MeshStandardMaterial({ map: t, roughness: 0.55 }), g, true); ph.position.set(0, 0.15, 0.0125); }   // 貼在框裡
        { let yy = y; [[0x5B6E82, 0.035, 0.24], [0xC79A55, 0.03, 0.22], [0xE8E1D3, 0.028, 0.2]].forEach(([c, t, w], i) => { const b = sh(E(-w / 2, w / 2, 0, t, -0.08, 0.08, mk(c, { rough: 0.8 }), root)); b.position.set(1.46, yy, zb + 0.24); b.rotation.y = 0.15 * (i - 1); yy += t; });   // 一疊三本書
          const g = D.group(root, 1.46, yy, zb + 0.24), mPot = mk(0xE9E2D6, { rough: 0.6 }); sh(D.cyl(0.045, 0.036, 0.07, mPot, 0, 0.035, 0, g, 20));   // 書上面一個白色小盆
          const an = []; for (let i = 0; i < 7; i++) { const a = i * 0.9; an.push({ p: [1.46 + Math.cos(a) * 0.03, yy + 0.1 + r() * 0.05, zb + 0.24 + Math.sin(a) * 0.03], s: 0.05 }); }   // 小盆栽的葉子位置
          leafCloud(root, an, 9, 61, [0x3E6B3A, 0x5C8A44, 0x86A85A], 0.5); }                  // 一叢小葉子
        { const mCup = mk(0xD9CFC0, { rough: 0.35 }); sh(D.cyl(0.042, 0.036, 0.095, mCup, 1.13, y + 0.0475, zb + 0.52, root, 24));   // 咖啡杯
          const hd = D.mesh(new T.TorusGeometry(0.026, 0.007, 8, 18), mCup, root); hd.position.set(1.175, y + 0.05, zb + 0.52); hd.rotation.y = Math.PI / 2; hd.castShadow = true;   // 杯子的把手
          D.mesh(new T.CircleGeometry(0.036, 20), mk(0x3B2618, { rough: 0.2 }), root, true).position.set(1.13, y + 0.088, zb + 0.52); root.children[root.children.length - 1].rotation.x = -Math.PI / 2; }   // 杯子裡的咖啡
        { const g = D.group(root, 0.5, y, zb + 0.52); g.rotation.y = -0.25;                   // 筆記本和一支筆（筆電左前方）
          sh(E(-0.1, 0.1, 0, 0.012, -0.075, 0.075, mk(0x2F4A3A, { rough: 0.8 }), g)); E(-0.098, 0.098, 0.012, 0.0125, -0.072, 0.072, mk(0xF1ECE2, { rough: 0.9 }), g);   // 深綠色封面、白色的紙
          const pen = D.mesh(new T.CylinderGeometry(0.004, 0.004, 0.14, 10), mk(0x1D1F22, { rough: 0.3, metal: 0.4 }), g); pen.rotation.set(0, 0, Math.PI / 2); pen.position.set(0.02, 0.018, 0.03); pen.rotation.y = 0.3; pen.castShadow = true; }   // 筆
      }
      { /* 舊木車輪：靠在後牆上，十二根輻條，其中一根漆成紅色（跟簡報裡車輪那一頁一樣，看得出轉了多少） */
        const [wx2, wz2] = S.wheel, R = 0.62, g = D.group(root, wx2, R + 0.01, wz2 + 0.12); g.rotation.set(-0.17, -0.12, 0);   // 稍微往後靠著牆
        const mW = new T.MeshStandardMaterial({ map: woodTex('#8C6A48', 4, true, 12), roughness: 0.75 }), mIron = mk(0x2E2B28, { rough: 0.55, metal: 0.5 });   // 木頭和鐵
        sh(D.mesh(new T.TorusGeometry(R - 0.045, 0.045, 10, 72), mW, g)); sh(D.mesh(new T.TorusGeometry(R, 0.022, 8, 80), mIron, g));   // 木頭輪圈和外面一圈鐵
        const hub = sh(D.cyl(0.1, 0.1, 0.2, mW, 0, 0, 0, g, 24)); hub.rotation.x = Math.PI / 2; const cap = sh(D.cyl(0.06, 0.06, 0.24, mIron, 0, 0, 0, g, 20)); cap.rotation.x = Math.PI / 2;   // 輪轂
        const mRed = mk(0xC0392B, { rough: 0.6 });                                            // 紅色的那一根
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.2; D.between([Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0], [Math.cos(a) * (R - 0.07), Math.sin(a) * (R - 0.07), 0], 0.024, 0.017, i === 2 ? mRed : mW, g, 8).castShadow = true; }   // 十二根輻條
      }
      fig(root, 6.35, S.zb + 0.6, 11);                                                       // 牆角的琴葉榕
      /* 屋裡的反光：地上那塊陽光把暖光反射到整個攝影棚（不投影子，只用一盞） */
      { const L = new T.PointLight(0xFFDDB4, 3.0, 11, 1.2); L.position.set(3.0, 2.4, -2.2); root.add(L); }
    },
    update() { }                                                                           // 鏡子上的畫面由 media.js 換
  });
})();
