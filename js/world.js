/* 3D 的基礎：繪圖器、鏡頭、天空和光線，還有做模型用的小工具。整份簡報只有這一個 WebGL 畫面。
   做法照物聯網那份 3D 簡報（簡報\js\world.js），只留攝影棚用得到的部分：一組午後的光、一個太陽（唯一投影子的光）、天光和補光。
   畫面最後的柔影、景深、光暈、調色在 post.js（從物聯網那份直接複製）。 */
(function () {
  'use strict';
  const D = window.Deck, T = THREE;                                                          // 共用物件、three.js
  const W = D.world = {};                                                                    // 這個檔案的東西都放在 D.world

  /* ---------- 材質和幾何的小工具 ---------- */
  const mats = {};                                                                           // 同樣的顏色和設定共用一個材質
  D.mat = (hex, o) => {                                                                      // 拿一個材質（顏色、粗糙度、金屬感、發光、透明）
    o = o || {};                                                                             // 沒給設定就用預設
    const key = hex + JSON.stringify(o);                                                     // 用顏色和設定當名字
    if (!mats[key]) {                                                                        // 還沒建過才建
      const m = new T.MeshStandardMaterial({ color: hex, roughness: o.rough == null ? 0.86 : o.rough, metalness: o.metal || 0 });   // 標準的有光影材質
      if (o.emissive != null) { m.emissive = new T.Color(o.emissive); m.emissiveIntensity = o.ei == null ? 1 : o.ei; }   // 會發光的（燈泡）
      if (o.opacity != null) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = o.depthWrite !== false; }   // 半透明的
      if (o.side) m.side = o.side;                                                           // 兩面都畫
      mats[key] = m;                                                                         // 存起來
    }
    return mats[key];                                                                        // 回傳材質
  };
  D.own = (hex, o) => D.mat(hex, o).clone();                                                 // 要單獨改的東西用自己的一份材質
  D.mesh = (geo, mat, parent, noShadow) => {                                                 // 建一個模型，預設會投影子、收影子
    const m = new T.Mesh(geo, mat);                                                          // 模型
    if (!noShadow) { m.castShadow = true; m.receiveShadow = true; }                          // 影子
    if (parent) parent.add(m);                                                               // 放進上一層
    return m;                                                                                // 回傳模型
  };
  D.box = (w, h, d, mat, x, y, z, parent) => { const m = D.mesh(new T.BoxGeometry(w, h, d), mat, parent); m.position.set(x || 0, y || 0, z || 0); return m; };   // 用中心和寬高深建方塊
  D.boxE = (x0, x1, y0, y1, z0, z1, mat, parent) => D.box(x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, parent);   // 用左右、上下、前後的邊界建方塊
  D.cyl = (rt, rb, h, mat, x, y, z, parent, segs) => { const m = D.mesh(new T.CylinderGeometry(rt, rb, h, segs || 20), mat, parent); m.position.set(x || 0, y || 0, z || 0); return m; };   // 圓柱（中心在 y）
  const _up = new T.Vector3(0, 1, 0), _a = new T.Vector3(), _b = new T.Vector3();          // 計算用的暫存向量
  D.between = (p0, p1, r0, r1, mat, parent, segs) => {                                       // 兩點之間的圓柱（桿子、燈架、輻條）
    _a.set(p0[0], p0[1], p0[2]); _b.set(p1[0], p1[1], p1[2]);                                // 兩個端點
    const len = _a.distanceTo(_b);                                                           // 長度
    const m = D.mesh(new T.CylinderGeometry(r1, r0, len, segs || 8), mat, parent);           // 圓柱
    m.position.copy(_a).add(_b).multiplyScalar(0.5);                                         // 放在兩點中間
    m.quaternion.setFromUnitVectors(_up, _b.clone().sub(_a).normalize());                    // 轉到兩點的方向
    return m;                                                                                // 回傳模型
  };
  D.group = (parent, x, y, z) => { const g = new T.Group(); g.position.set(x || 0, y || 0, z || 0); if (parent) parent.add(g); return g; };   // 一組東西
  D.canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };   // 用程式畫一張圖
  D.tex = (canvas, repeat) => {                                                              // 圖變成貼圖
    const t = new T.CanvasTexture(canvas);                                                   // 貼圖
    t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;                                       // 顏色空間、斜著看也清楚
    if (repeat) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }   // 重複鋪
    return t;                                                                                // 回傳貼圖
  };
  D.FONT = '"Noto Sans TC","Microsoft JhengHei",sans-serif';                                 // 貼在 3D 上的字用的字型
  D.SERIF = '"Noto Serif TC","Georgia",serif';                                               // 襯線字

  /* 表面的細節：用程式在牆上畫灰泥的顆粒、地上畫木紋。紋理照世界座標算，鏡頭再靠近也清楚。
     編號：0 沒有、9 灰泥、14 紙纖維、15 拉絲金屬、19 木紋（橫的）、20 布（細的經緯） */
  const DETAIL_PARS = `
    varying vec3 vWp; varying vec3 vWn; varying float vMat;
    float dh21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float dvn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(dh21(i), dh21(i + vec2(1.0, 0.0)), f.x), mix(dh21(i + vec2(0.0, 1.0)), dh21(i + vec2(1.0, 1.0)), f.x), f.y); }
    float detailK(){
      float id = floor(vMat + 0.5), k = 1.0; vec3 n = normalize(vWn), p = vWp;
      vec3 tg = normalize(vec3(n.z, 0.0, -n.x) + vec3(1e-4, 0.0, 0.0));
      float u = dot(p, tg);
      if (id == 9.0) { k *= (0.955 + 0.08 * dvn(vec2(u, p.y) * 22.0)) * (0.975 + 0.05 * dvn(vec2(u, p.y) * 1.7)); }
      else if (id == 14.0) { k *= (0.95 + 0.07 * dvn(p.xz * 7.0 + p.y * 3.0)) * (0.965 + 0.06 * dvn(vec2(u, p.y) * 120.0)); }
      else if (id == 15.0) { k *= 0.86 + 0.14 * dvn(vec2(u * 0.4, p.y * 60.0)) + 0.06 * dvn(vec2(u * 2.0, p.y * 200.0)); }
      else if (id == 19.0) { k *= (0.94 + 0.08 * dvn(vec2(u * 1.2, p.y * 46.0))) * (0.97 + 0.05 * dvn(vec2(u * 30.0, p.y * 0.8))); }
      else if (id == 20.0) { k *= (0.93 + 0.07 * dh21(floor(vec2(u, p.y) * 260.0))) * (0.96 + 0.06 * dvn(vec2(u, p.y) * 9.0)); }
      return k;
    }`;
  D.detail = (mat, id) => {                                                                  // 給材質加上表面細節（編號見上面）
    const uId = { value: id || 0 }, prev = mat.onBeforeCompile; mat.userData.detailId = uId;  // 編號存成著色器參數
    mat.onBeforeCompile = (sh, r) => {                                                       // 編譯著色器前插入細節的程式
      if (prev) prev(sh, r);                                                                 // 原本有的修改先做
      sh.uniforms.uMatId = uId;                                                              // 編號
      sh.vertexShader = 'attribute float aMat; uniform float uMatId; varying vec3 vWp; varying vec3 vWn; varying float vMat;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vec4 dwp = vec4(transformed, 1.0); vec3 dwn = objectNormal;\n#ifdef USE_INSTANCING\n dwp = instanceMatrix * dwp; dwn = mat3(instanceMatrix) * dwn;\n#endif\n vWp = (modelMatrix * dwp).xyz; vWn = mat3(modelMatrix) * dwn; vMat = uMatId;');   // 把世界座標和法線傳給像素著色器
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + DETAIL_PARS).replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= detailK();');   // 顏色乘上細節
    };
    return mat;                                                                              // 回傳同一個材質
  };
  /* 會反射天空的材質（玻璃、金屬、亮漆） */
  W.shinyList = [];                                                                          // 會反射的材質清單
  D.shiny = (mat, k) => { W.shinyList.push([mat, k == null ? 1 : k]); if (W.envTex) mat.envMap = W.envTex; return mat; };   // 登記一個會反射的材質

  /* ---------- 參數：鏡頭 ---------- */
  ['px', 'py', 'pz', 'tx', 'ty', 'tz'].forEach(k => D.param('cam.' + k, 0, 1.05));           // 鏡頭的位置和看的點
  D.param('cam.fov', 30, 1.05); D.param('cam.ox', 0, 1.05); D.param('cam.oy', 0, 1.05);     // 視角、畫面左右上下平移

  /* ---------- 氣氛：午後的攝影棚 ----------
     zen 天頂、hor 地平線、gnd 地平線以下、sun 太陽顏色、si 強度、se 仰角、sa 方位角（270 是從左邊照過來）、
     sky 天光、bnc 地面反光、ai 天光強度、fill 跟著鏡頭的補光、fog 霧、fn／ff 霧的近和遠、glow 太陽的光暈 */
  const ENV = {
    studio: { zen: 0x4E8FDC, hor: 0xF4E6D2, gnd: 0xE9DCC6, sun: 0xFFD3A0, si: 6.6, se: 26, sa: 48, sky: 0xE6E1D8, bnc: 0xF1E2CE, ai: 0.62, fill: 0.12, fog: 0xF4E6D2, fn: 300, ff: 3000, glow: 0.5,
              post: { exposure: 1.08, bloom: 0.42, rays: 0, sat: 1.1, contrast: 1.1, warm: 0.1, vig: 0.26 } },   // 太陽從右牆的大窗戶斜斜照進來（右前方、仰角 26 度，光主要落在化妝鏡、車輪和前面的地板），偏暖、偏低，影子拉長
    golden: { zen: 0x5B86C8, hor: 0xF6DDBE, gnd: 0xE6D2B6, sun: 0xFFA55C, si: 6.8, se: 10, sa: 60, sky: 0xE3D5C4, bnc: 0xF0D8B8, ai: 0.56, fill: 0.1, fog: 0xF4E0C8, fn: 300, ff: 3000, glow: 0.6,
              post: { exposure: 1.04, bloom: 0.55, rays: 0, sat: 1.14, contrast: 1.1, warm: 0.28, vig: 0.32 } }   // 最後一頁：太陽更低、更暖（傍晚），光拉得更長
  };
  const VEC = ['zen', 'hor', 'gnd', 'sun', 'sky', 'bnc', 'fog'], _col = new T.Color();      // 這幾個是顏色
  const flat = name => {                                                                     // 一組氣氛攤開成一個一個的參數
    const e = ENV[name], out = {};                                                           // 這一組
    for (const k in e) {                                                                     // 每一項
      if (k === 'post') { for (const p in e.post) out['post.' + p] = e.post[p]; }            // 調色的參數
      else if (VEC.includes(k)) { _col.set(e[k]); out['env.' + k + '0'] = _col.r; out['env.' + k + '1'] = _col.g; out['env.' + k + '2'] = _col.b; }   // 顏色拆成三個數字
      else out['env.' + k] = e[k];                                                           // 一般的數字
    }
    return out;                                                                              // 回傳
  };
  const DAY = flat('studio');                                                                // 預設的氣氛
  for (const k in DAY) if (k.indexOf('env.') === 0) D.param(k, DAY[k], 1.15);               // 每一項建成參數
  D.ENVDAY = DAY;                                                                            // post.js 用這一組當預設值
  D.env = (name, more) => Object.assign(flat(name), more || {});                             // 頁面裡寫 set: D.env('studio', {...})
  const ev = (k, out) => out.setRGB(D.v('env.' + k + '0'), D.v('env.' + k + '1'), D.v('env.' + k + '2'));   // 讀出一個顏色參數

  const SKY_FS = `
    uniform vec3 uZen, uHor, uGnd, uSun, uSunCol; uniform float uGlow;
    varying vec3 vD;
    void main(){
      vec3 d = normalize(vD); float h = d.y;
      vec3 col = mix(uHor, uZen, pow(clamp(h, 0.0, 1.0), 0.5));
      col = mix(col, uGnd, smoothstep(0.0, -0.2, h));
      float sd = max(dot(d, normalize(uSun)), 0.0);
      col += uSunCol * ((pow(sd, 250.0) * 2.0 + pow(sd, 24.0) * 0.5 + pow(sd, 4.0) * 0.12) * uGlow);
      gl_FragColor = vec4(col, 1.0);
    }`;                                                                                      // 天空：天頂到地平線的漸層，太陽附近亮一圈

  W.init = canvas => {                                                                       // 建繪圖器、場景、鏡頭、光
    const r = W.renderer = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });   // 繪圖器（反鋸齒在 post.js 做）
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;                       // 柔邊的影子（軟影子 VSM 在葉子重疊的地方會漏光，牆上出現一圈一圈的亮邊）
    r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.SRGBColorSpace;                  // 色調對應在 post.js 最後一道做
    const s = W.scene = new T.Scene();                                                       // 場景
    s.fog = new T.Fog(0xF4E6D2, 300, 3000);                                                  // 很淡的霧（窗外遠的地方）
    const cam = W.camera = new T.PerspectiveCamera(30, 16 / 9, 0.1, 900);                    // 鏡頭
    s.add(cam);                                                                              // 放進場景
    W.over = new T.Scene(); W.overCam = new T.PerspectiveCamera(30, 16 / 9, 0.1, 900);       // 蓋在最上面的一層（post.js 會畫，現在沒用到）
    W.sky = new T.Mesh(new T.SphereGeometry(800, 48, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, toneMapped: false,
      uniforms: { uZen: { value: new T.Color() }, uHor: { value: new T.Color() }, uGnd: { value: new T.Color() }, uSun: { value: new T.Vector3(0, 1, 0) }, uSunCol: { value: new T.Color() }, uGlow: { value: 0.5 } },
      vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: SKY_FS }));   // 天空的大球
    W.sky.renderOrder = -10; W.sky.frustumCulled = false; s.add(W.sky);                      // 最先畫、永遠畫
    {                                                                                        // 反射用的環境：把天空拍成一張環景，給玻璃、金屬、亮漆用
      const es = new T.Scene(), sk = new T.Mesh(W.sky.geometry, W.sky.material.clone()), u = sk.material.uniforms;   // 另一個只有天空的場景
      const c = k => new T.Color(DAY['env.' + k + '0'], DAY['env.' + k + '1'], DAY['env.' + k + '2']);   // 讀預設顏色
      u.uZen.value = c('hor').lerp(new T.Color(0xE8DCCB), 0.6); u.uHor.value = c('hor'); u.uGnd.value = new T.Color(0x8A6A4C); u.uSunCol.value = c('sun');   // 室內反射偏暖，地面是木地板的顏色
      u.uSun.value = new T.Vector3(0.8, 0.45, 0.3).normalize(); u.uGlow.value = 0.0;         // 窗戶那一側比較亮，但不要一顆太陽（鏡面會反射出亮點）
      es.add(sk); const pm = new T.PMREMGenerator(r); W.envTex = pm.fromScene(es, 0, 0.1, 1000).texture; pm.dispose();   // 拍成環景
      for (const [m] of W.shinyList) m.envMap = W.envTex;                                    // 先登記的材質補上
    }
    W.hemi = new T.HemisphereLight(0xEAF2FB, 0xCFC3AA, 1.0); s.add(W.hemi);                  // 天光（上面）和地面反光（下面）
    const sun = W.sun = new T.DirectionalLight(0xFFF0D6, 3.2);                               // 太陽
    sun.castShadow = true;                                                                   // 唯一投影子的光
    const SM = D.LOWFX ? 2048 : 4096; sun.shadow.mapSize.set(SM, SM);                        // 影子貼圖的大小
    sun.shadow.bias = -0.0002; sun.shadow.normalBias = 0.02; sun.shadow.radius = 6; sun.shadow.blurSamples = 16;   // 影子的偏移和柔和程度
    s.add(sun); s.add(sun.target);                                                           // 太陽和它照的點
    W.sunDir = new T.Vector3(-0.9, 0.4, 0.2).normalize();                                    // 太陽的方向（每一格重算）
    W.fill = new T.DirectionalLight(0xDCE8F5, 0.4); s.add(W.fill); s.add(W.fill.target);     // 跟著鏡頭的補光
    W.shadowBox = { x: 0, z: 0, span: 24 };                                                  // 影子的範圍固定蓋住整間攝影棚（太陽從左牆的窗戶進來，左牆一定要在範圍裡）
    const rd = D.rng(31), N = 160;                                                           // 空氣裡的灰塵：逆光的時候會亮起來
    W.dust = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false }), N);   // 很多小方片
    W.dustSeed = []; for (let i = 0; i < N; i++) W.dustSeed.push([rd(), rd(), rd(), 0.003 + rd() * 0.005, rd() * 6.28]);   // 每一粒的位置、大小、相位
    W.dust.frustumCulled = false; W.dust.renderOrder = 5; s.add(W.dust);                     // 永遠畫
  };

  W.resize = (w, h, pr) => {                                                                 // 視窗大小變了
    W.w = w; W.h = h;                                                                        // 記下來
    W.renderer.setPixelRatio(pr); W.renderer.setSize(w, h, false);                           // 繪圖器的大小
    W.camera.aspect = w / h;                                                                 // 鏡頭的長寬比
    if (D.post) D.post.resize(Math.round(w * pr), Math.round(h * pr));                        // 後製的畫布也跟著變
  };

  const tgt = new T.Vector3(), _f = new T.Vector3(), _dm = new T.Matrix4(), _ds = new T.Vector3(), _v = new T.Vector3(), _c1 = new T.Color(), _r = new T.Vector3();   // 暫存
  W.frame = () => {                                                                          // 每一格：放鏡頭、算光線、畫出來
    const cam = W.camera, v = D.v, t = D.time || 0;                                          // 鏡頭、讀參數、時間
    cam.position.set(v('cam.px'), v('cam.py'), v('cam.pz'));                                 // 鏡頭位置
    tgt.set(v('cam.tx'), v('cam.ty'), v('cam.tz'));                                          // 看的點
    const live = D.EXPORT || D.REDUCED ? 0 : 1;                                              // 截圖時鏡頭不呼吸
    cam.position.x += live * Math.sin(t * 0.21) * 0.025; cam.position.y += live * Math.sin(t * 0.17 + 1.3) * 0.018;   // 很輕微的手持晃動
    cam.fov = v('cam.fov'); cam.up.set(0, 1, 0); cam.lookAt(tgt);                            // 視角、朝向
    const ox = v('cam.ox'), oy = v('cam.oy');                                                // 畫面平移
    if (Math.abs(ox) > 1e-4 || Math.abs(oy) > 1e-4) cam.setViewOffset(W.w, W.h, -ox * W.w, -oy * W.h, W.w, W.h); else cam.clearViewOffset();   // 主角放到畫面右邊，左邊留給字
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);                               // 更新鏡頭
    W.overCam.projectionMatrix.copy(cam.projectionMatrix); W.overCam.projectionMatrixInverse.copy(cam.projectionMatrixInverse);   // 最上層用同一個投影

    const se = v('env.se') * Math.PI / 180, sa = v('env.sa') * Math.PI / 180, su = W.sky.material.uniforms;   // 太陽的仰角、方位角
    W.sunDir.set(Math.cos(se) * Math.sin(sa), Math.sin(se), Math.cos(se) * Math.cos(sa));    // 太陽的方向
    ev('zen', su.uZen.value); ev('hor', su.uHor.value); ev('gnd', su.uGnd.value); ev('sun', su.uSunCol.value);   // 天空的顏色
    su.uSun.value.copy(W.sunDir); su.uGlow.value = v('env.glow');                            // 太陽在天空的位置
    W.sky.position.copy(cam.position);                                                       // 天空跟著鏡頭
    ev('fog', W.scene.fog.color); W.scene.fog.near = v('env.fn'); W.scene.fog.far = v('env.ff');   // 霧
    ev('sky', W.hemi.color); ev('bnc', W.hemi.groundColor); W.hemi.intensity = v('env.ai');  // 天光
    ev('sun', W.sun.color); W.sun.intensity = v('env.si');                                   // 太陽的顏色和強度
    ev('sky', W.fill.color); W.fill.intensity = v('env.fill');                               // 補光
    W.fill.position.copy(cam.position); W.fill.target.position.copy(tgt);                    // 補光從鏡頭照向看的點

    const B = W.shadowBox, span = B.span;                                                    // 影子的範圍
    if (span !== W.span) { const sc = W.sun.shadow.camera; W.span = span; sc.left = sc.bottom = -span / 2; sc.right = sc.top = span / 2; sc.near = 1; sc.far = span * 3; sc.updateProjectionMatrix(); }   // 範圍變了才重設
    W.sun.target.position.set(B.x, 1.2, B.z);                                                // 太陽照向攝影棚中間
    _r.copy(W.sunDir); W.sun.position.set(B.x, 1.2, B.z).addScaledVector(_r, span * 1.4);   // 太陽放在那個方向夠遠的地方

    const BX = 14, BY = 3.4, tt = D.EXPORT ? 7 : t;                                          // 灰塵飄的範圍（攝影棚裡）
    cam.getWorldDirection(_f);                                                               // 鏡頭朝哪裡
    const back = Math.pow(Math.max(0, _f.dot(W.sunDir)), 2), lum = W.sun.intensity * (0.02 + back * 0.3);   // 逆光看的時候灰塵比較亮
    ev('sun', _c1); W.dust.material.color.copy(_c1).multiplyScalar(lum);                     // 灰塵的顏色
    for (let i = 0; i < W.dustSeed.length; i++) {                                            // 每一粒
      const d = W.dustSeed[i];                                                               // 這一粒的亂數
      const x = d[0] * BX - BX / 2 + Math.sin(tt * 0.11 + d[4]) * 0.3, y = 0.3 + d[1] * BY + Math.sin(tt * 0.17 + d[4] * 2) * 0.15, z = d[2] * 10 - 6 + Math.cos(tt * 0.09 + d[4]) * 0.3;   // 慢慢飄
      _v.set(x, y, z); const dist = _v.distanceTo(cam.position);                             // 位置、離鏡頭多遠
      W.dust.setMatrixAt(i, _dm.compose(_v, cam.quaternion, _ds.setScalar(d[3] * D.sat((dist - 3) / 3))));   // 離鏡頭 3 公尺內的不畫（太近會變成一顆一顆亮亮的光點）
    }
    W.dust.instanceMatrix.needsUpdate = true;                                                // 位置更新了

    if (D.post) D.post.render(); else W.renderer.render(W.scene, cam);                       // 畫出來
  };

  W.project = (x, y, z) => {                                                                 // 3D 位置換成舞台座標（1920×1080），標籤用
    _v.set(x, y, z).project(W.camera);                                                       // 投影
    return { x: (_v.x * 0.5 + 0.5) * 1920, y: (-_v.y * 0.5 + 0.5) * 1080, ok: _v.z < 1 && _v.z > -1 };   // 舞台座標、在不在鏡頭前
  };
})();
