/* 畫面的最後幾道，讓它像一台真的攝影機拍出來的：
   1 先把場景畫在一張高動態範圍的圖上（亮的地方可以比白還亮）
   2 景深：對焦在主角身上，太近和太遠的地方變模糊（拍模型的感覺）
   3 光暈：很亮的地方往外暈開（窗戶的燈、門裡的紅光、火花、太陽）
   4 光束：太陽在畫面裡的時候，被房子和樹切開的一道一道光
   5 調色：曝光、色溫、飽和度、對比、暗角、底片顆粒；撞擊時的色散和閃光；凍結時只留紅色
   封面那張白紙不經過這些，最後直接蓋上去。 */
(function () {
  'use strict';
  const D = window.Deck, T = THREE, W = D.world, P = D.post = {}, def = D.ENVDAY;
  const pp = (n, v, t) => D.param('post.' + n, v, t == null ? 1.0 : t);
  pp('exposure', def['post.exposure']); pp('bloom', def['post.bloom']); pp('rays', def['post.rays']); pp('sat', def['post.sat']); pp('contrast', def['post.contrast']);
  pp('warm', def['post.warm']); pp('vig', def['post.vig']);
  pp('grain', 0.03); pp('thresh', 1.2);
  pp('dof', 0.4);           // 景深的強度，0 是整張都清楚
  pp('focus', 0);            // 對焦距離；0 代表對焦在鏡頭看的那一點
  pp('range', 0.42);         // 清楚的範圍：對焦距離前後各幾成
  pp('ca', 0, 0.3);          // 色散（撞擊時打一下）
  pp('flash', 0, 0.28); pp('flashTone', 0, 0.02);     // 閃光：0 白、1 紅
  pp('desat', 0, 0.5);       // 只留紅色，其他變灰（窮舉凍結的那一刻）
  pp('mb', 1);               // 動態模糊：鏡頭動得快的時候，畫面順著移動的方向拖一點（0 是關掉）
  pp('ao', 0.85);            // 轉角、屋簷下、東西和地面接觸的地方暗下去的柔影

  const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  const mk = (fs, uniforms, add) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, blending: add ? T.AdditiveBlending : T.NoBlending, transparent: !!add });
  const tex = () => ({ value: null }), v2 = () => ({ value: new T.Vector2() }), f = x => ({ value: x == null ? 0 : x });
  const TAP4 = t => `(texture2D(${t}, vUv + uPx * vec2(-0.5, -0.5)).rgb + texture2D(${t}, vUv + uPx * vec2(0.5, -0.5)).rgb + texture2D(${t}, vUv + uPx * vec2(-0.5, 0.5)).rgb + texture2D(${t}, vUv + uPx * vec2(0.5, 0.5)).rgb) * 0.25`;

  /* 柔影：每個點往四周看一圈，被旁邊的東西擋住越多就越暗 */
  const mAO = mk(`uniform sampler2D tDepth; uniform mat4 uInvProj; uniform vec2 uPx, uRes; uniform float uRadius, uP11, uAspect; varying vec2 vUv;
    vec3 P(vec2 uv){ float d = textureLod(tDepth, uv, 0.0).x; vec4 c = uInvProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return c.xyz / c.w; }
    float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    void main(){
      if (texture2D(tDepth, vUv).x > 0.99999) { gl_FragColor = vec4(1.0); return; }
      vec3 p = P(vUv), pr = P(vUv + vec2(uPx.x, 0.0)), pl = P(vUv - vec2(uPx.x, 0.0)), pu = P(vUv + vec2(0.0, uPx.y)), pd = P(vUv - vec2(0.0, uPx.y));
      vec3 dx = abs(pr.z - p.z) < abs(p.z - pl.z) ? pr - p : p - pl, dy = abs(pu.z - p.z) < abs(p.z - pd.z) ? pu - p : p - pd;
      vec3 n = normalize(cross(dx, dy));
      float dist = -p.z, rad = uRadius * (0.6 + dist * 0.02), ruv = rad * uP11 * 0.5 / dist, rot = hash(vUv * uRes) * 6.2832, ao = 0.0;
      for (int i = 0; i < 14; i++) {
        float fi = float(i) + 0.5, a = rot + fi * 2.39996323, rr = sqrt(fi / 14.0);
        vec2 o = vec2(cos(a) / uAspect, sin(a)) * rr * ruv; vec3 v = P(vUv + o) - p; float vv = dot(v, v);
        ao += max(0.0, dot(v, n) - 0.012 * dist) / (vv + 0.02) * smoothstep(rad * rad * 2.2, rad * rad * 0.6, vv);
      }
      ao = clamp(1.0 - ao * 1.15 / 14.0, 0.0, 1.0);
      gl_FragColor = vec4(vec3(mix(ao, 1.0, smoothstep(70.0, 240.0, dist))), 1.0);
    }`, { tDepth: tex(), uInvProj: { value: new T.Matrix4() }, uPx: v2(), uRes: v2(), uRadius: f(0.9), uP11: f(1), uAspect: f(1.78) });
  const mAOBlur = mk(`uniform sampler2D tAO, tDepth; uniform vec2 uPx; varying vec2 vUv;
    void main(){
      float d0 = texture2D(tDepth, vUv).x, acc = 0.0, ws = 0.0;
      for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
        vec2 uv = vUv + vec2(float(x), float(y)) * uPx; float w = 1.0 / (1.0 + abs(textureLod(tDepth, uv, 0.0).x - d0) * 4000.0);
        acc += textureLod(tAO, uv, 0.0).r * w; ws += w;
      }
      gl_FragColor = vec4(vec3(acc / ws), 1.0);
    }`, { tAO: tex(), tDepth: tex(), uPx: v2() });

  const mPre = mk(`uniform sampler2D tScene, tDepth, tAO; uniform vec2 uPx; uniform float uNear, uFar, uFocus, uRange, uDof, uAO; varying vec2 vUv;
    float vz(float d){ float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
    void main(){
      vec3 c = min(${TAP4('tScene')}, vec3(48.0)) * mix(1.0, texture2D(tAO, vUv).r, uAO);
      float z = vz(texture2D(tDepth, vUv).x);
      float dz = z - uFocus;
      float coc = (dz > 0.0 ? clamp((dz - uRange) / (uFocus * 0.9 + 2.0), 0.0, 1.0) : clamp((-dz - uFocus * 0.72) / (uFocus * 0.3 + 1.0), 0.0, 1.0) * 0.8) * uDof;
      gl_FragColor = vec4(c, coc);
    }`, { tScene: tex(), tDepth: tex(), tAO: tex(), uPx: v2(), uNear: f(), uFar: f(), uFocus: f(), uRange: f(), uDof: f(), uAO: f() });

  const mDof = mk(`uniform sampler2D tHalf; uniform vec2 uPx; uniform float uMax; varying vec2 vUv;
    void main(){
      vec4 c0 = texture2D(tHalf, vUv); float r = c0.a * uMax; vec3 acc = c0.rgb; float ws = 1.0;
      for (int i = 0; i < 22; i++) {
        float fi = float(i), a = fi * 2.39996323, rr = sqrt((fi + 0.5) / 22.0);
        vec2 o = vec2(cos(a), sin(a)) * rr * r; vec4 s = texture2D(tHalf, vUv + o * uPx);
        float w = clamp(s.a * uMax - length(o) + 1.5, 0.0, 1.0); acc += s.rgb * w; ws += w;
      }
      gl_FragColor = vec4(acc / ws, c0.a);
    }`, { tHalf: tex(), uPx: v2(), uMax: f(10) });

  const mBright = mk(`uniform sampler2D tSrc; uniform vec2 uPx; uniform float uThresh; varying vec2 vUv;
    void main(){
      vec3 c = ${TAP4('tSrc')};
      float l = max(c.r, max(c.g, c.b)), knee = uThresh * 0.5, soft = clamp(l - uThresh + knee, 0.0, 2.0 * knee);
      soft = soft * soft / (4.0 * knee + 1e-4);
      gl_FragColor = vec4(c * max(soft, l - uThresh) / max(l, 1e-4), 1.0);
    }`, { tSrc: tex(), uPx: v2(), uThresh: f(1.2) });

  const mDown = mk(`uniform sampler2D tSrc; uniform vec2 uPx; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tSrc, vUv).rgb * 0.5 + (texture2D(tSrc, vUv + uPx * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uPx * vec2(1.0, -1.0)).rgb + texture2D(tSrc, vUv + uPx * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uPx * vec2(1.0, 1.0)).rgb) * 0.125;
      gl_FragColor = vec4(c, 1.0);
    }`, { tSrc: tex(), uPx: v2() });

  const mUp = mk(`uniform sampler2D tSrc; uniform vec2 uPx; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
      c += (texture2D(tSrc, vUv + uPx * vec2(-1.0, 0.0)).rgb + texture2D(tSrc, vUv + uPx * vec2(1.0, 0.0)).rgb + texture2D(tSrc, vUv + uPx * vec2(0.0, -1.0)).rgb + texture2D(tSrc, vUv + uPx * vec2(0.0, 1.0)).rgb) * 2.0;
      c += texture2D(tSrc, vUv + uPx * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uPx * vec2(1.0, -1.0)).rgb + texture2D(tSrc, vUv + uPx * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uPx * vec2(1.0, 1.0)).rgb;
      gl_FragColor = vec4(c / 16.0, 1.0);
    }`, { tSrc: tex(), uPx: v2() }, true);

  const mRays = mk(`uniform sampler2D tHalf, tDepth; uniform vec2 uSun; uniform float uOn; varying vec2 vUv;
    void main(){
      vec2 uv = vUv, d = (uSun - uv) * (0.92 / 36.0); vec3 acc = vec3(0.0); float w = 1.0;
      for (int i = 0; i < 36; i++) {
        uv += d; vec2 q = clamp(uv, 0.0, 1.0);
        float inb = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
        acc += min(texture2D(tHalf, q).rgb, vec3(10.0)) * step(0.999995, texture2D(tDepth, q).x) * inb * w; w *= 0.95;
      }
      gl_FragColor = vec4(acc / 36.0 * uOn, 1.0);
    }`, { tHalf: tex(), tDepth: tex(), uSun: v2(), uOn: f() });

  const mFinal = mk(`uniform sampler2D tScene, tDof, tBloom, tRays, tAO, tDepth; uniform vec2 uRes; uniform float uAO, uMB; uniform mat4 uInvVP, uPrevVP;
    uniform float uExposure, uBloom, uRays, uSat, uContrast, uWarm, uVig, uGrain, uCA, uFlash, uFlashTone, uDesat, uTime; varying vec2 vUv;
    vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
    float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    vec3 img(vec2 uv){ vec4 d = texture2D(tDof, uv); return mix(texture2D(tScene, uv).rgb * mix(1.0, texture2D(tAO, uv).r, uAO), d.rgb, smoothstep(0.03, 0.4, d.a)); }
    void main(){
      vec2 cc = vUv - 0.5; vec3 col; vec2 vel = vec2(0.0);
      if (uMB > 0.001) {                                         // 這個點上一格在畫面的哪裡：用深度算回它在空間裡的位置，再用上一格的鏡頭投影一次
        vec4 wp = uInvVP * vec4(vUv * 2.0 - 1.0, texture2D(tDepth, vUv).x * 2.0 - 1.0, 1.0); wp /= wp.w;
        vec4 pc = uPrevVP * wp;
        if (pc.w > 0.0) { vel = (vUv - (pc.xy / pc.w * 0.5 + 0.5)) * uMB; float vl = length(vel); if (vl > 0.045) vel *= 0.045 / vl; }
      }
      vec2 vpx = vel * uRes;
      if (uCA > 0.001) { vec2 o = cc * uCA * 0.012; col = vec3(img(vUv + o).r, img(vUv).g, img(vUv - o).b); }
      else if (dot(vpx, vpx) > 1.0) {
        float j = hash(vUv * uRes + 17.0) - 0.5; col = vec3(0.0);
        for (int i = 0; i < 9; i++) col += img(vUv - vel * ((float(i) + j) / 8.0 - 0.5));
        col /= 9.0;
      } else col = img(vUv);
      col += texture2D(tBloom, vUv).rgb * uBloom * 0.22 + texture2D(tRays, vUv).rgb * uRays;
      col *= uExposure * vec3(1.0 + uWarm * 0.10, 1.0 + uWarm * 0.01, 1.0 - uWarm * 0.14);
      col = aces(col);
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSat);
      float red = clamp((col.r - max(col.g, col.b)) * 4.0, 0.0, 1.0);
      col = mix(col, mix(vec3(l) * vec3(0.86, 0.93, 1.06), col, red), uDesat);
      col = clamp((col - 0.5) * uContrast + 0.5, 0.0, 1.0);
      col *= mix(1.0, smoothstep(1.05, 0.3, length(cc * vec2(1.0, 0.85)) * 1.25), uVig);
      col += (hash(vUv * uRes + fract(uTime) * 371.0) - 0.5) * uGrain;
      col = mix(col, mix(vec3(1.0), vec3(1.0, 0.16, 0.1), uFlashTone), clamp(uFlash, 0.0, 1.0));
      gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
    }`, { tScene: tex(), tDof: tex(), tBloom: tex(), tRays: tex(), tAO: tex(), tDepth: tex(), uInvVP: { value: new T.Matrix4() }, uPrevVP: { value: new T.Matrix4() }, uMB: f(), uAO: f(), uRes: v2(), uExposure: f(1), uBloom: f(), uRays: f(), uSat: f(1), uContrast: f(1), uWarm: f(), uVig: f(), uGrain: f(), uCA: f(), uFlash: f(), uFlashTone: f(), uDesat: f(), uTime: f() });

  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  geo.setAttribute('uv', new T.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
  const quad = new T.Mesh(geo, mFinal); quad.frustumCulled = false;
  const qs = new T.Scene(); qs.add(quad); const qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  let rtScene, rtHalf, rtDof, rtRays, rtAO, rtAO2, B = [];
  const rt = (w, h) => new T.WebGLRenderTarget(Math.max(2, Math.round(w)), Math.max(2, Math.round(h)), { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter });
  P.resize = (cw, ch) => {
    for (const t of [rtScene, rtHalf, rtDof, rtRays, rtAO, rtAO2].concat(B)) if (t) t.dispose();
    const sc = Math.min(1, 1920 / cw), w = Math.round(cw * sc), h = Math.round(ch * sc);     // 裡面最多畫到 1920 寬，更高解析度的螢幕用放大的（字卡是網頁的字，不受影響）
    P.w = w; P.h = h;
    rtScene = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, samples: D.LOWFX ? 0 : 4, minFilter: T.LinearFilter, magFilter: T.LinearFilter });
    rtScene.depthTexture = new T.DepthTexture(w, h); rtScene.depthTexture.type = T.UnsignedIntType;
    rtHalf = rt(w / 2, h / 2); rtDof = rt(w / 2, h / 2); rtRays = rt(w / 4, h / 4); rtAO = rt(w / 2, h / 2); rtAO2 = rt(w / 2, h / 2);
    B = [4, 8, 16, 32, 64].map(k => rt(w / k, h / k));
    P.scene = rtScene;
  };
  const run = (m, target) => { quad.material = m; W.renderer.setRenderTarget(target); W.renderer.render(qs, qc); };
  const px = (u, t) => u.value.set(1 / t.width, 1 / t.height);
  const _s = new T.Vector3(), _d = new T.Vector3(), _vp = new T.Matrix4(), prevVP = new T.Matrix4();

  P.render = () => {
    const r = W.renderer, cam = W.camera, v = D.v;
    if (!rtScene) return;
    r.setRenderTarget(rtScene); r.render(W.scene, cam);

    /* 柔影 */
    let u = mAO.uniforms; u.tDepth.value = rtScene.depthTexture; u.uInvProj.value.copy(cam.projectionMatrixInverse); px(u.uPx, rtAO); u.uRes.value.set(rtAO.width, rtAO.height);
    u.uP11.value = cam.projectionMatrix.elements[5]; u.uAspect.value = rtAO.width / rtAO.height;
    run(mAO, rtAO);
    u = mAOBlur.uniforms; u.tAO.value = rtAO.texture; u.tDepth.value = rtScene.depthTexture; px(u.uPx, rtAO);
    run(mAOBlur, rtAO2);

    /* 景深 */
    const focus = v('post.focus') > 0.01 ? v('post.focus') : Math.hypot(v('cam.px') - v('cam.tx'), v('cam.py') - v('cam.ty'), v('cam.pz') - v('cam.tz'));
    u = mPre.uniforms; u.tScene.value = rtScene.texture; u.tDepth.value = rtScene.depthTexture; u.tAO.value = rtAO2.texture; u.uAO.value = v('post.ao'); px(u.uPx, rtScene);
    u.uNear.value = cam.near; u.uFar.value = cam.far; u.uFocus.value = focus; u.uRange.value = v('post.range') * focus; u.uDof.value = v('post.dof');
    run(mPre, rtHalf);
    u = mDof.uniforms; u.tHalf.value = rtHalf.texture; px(u.uPx, rtHalf); u.uMax.value = 10 * rtHalf.height / 540;
    run(mDof, rtDof);

    /* 光暈：一路縮小再一路放大疊回來 */
    u = mBright.uniforms; u.tSrc.value = rtHalf.texture; px(u.uPx, rtHalf); u.uThresh.value = v('post.thresh');
    run(mBright, B[0]);
    for (let i = 1; i < B.length; i++) { u = mDown.uniforms; u.tSrc.value = B[i - 1].texture; px(u.uPx, B[i - 1]); run(mDown, B[i]); }
    r.autoClear = false;
    for (let i = B.length - 1; i > 0; i--) { u = mUp.uniforms; u.tSrc.value = B[i].texture; px(u.uPx, B[i]); run(mUp, B[i - 1]); }
    r.autoClear = true;

    /* 太陽的光束：太陽在鏡頭前面才算 */
    cam.getWorldDirection(_d);
    const facing = D.sat((_d.dot(W.sunDir) - 0.25) / 0.45), rays = v('post.rays') * facing * D.sat((v('env.se') + 3) / 5);
    if (rays > 0.004) {
      _s.copy(cam.position).addScaledVector(W.sunDir, 300).project(cam);
      u = mRays.uniforms; u.tHalf.value = rtHalf.texture; u.tDepth.value = rtScene.depthTexture; u.uSun.value.set(_s.x * 0.5 + 0.5, _s.y * 0.5 + 0.5); u.uOn.value = 1;
      run(mRays, rtRays); P.raysOn = true;
    } else if (P.raysOn !== false) { r.setRenderTarget(rtRays); r.clear(); P.raysOn = false; }

    /* 合成、調色，畫到螢幕上 */
    u = mFinal.uniforms; u.tAO.value = rtAO2.texture; u.uAO.value = v('post.ao'); u.tScene.value = rtScene.texture; u.tDof.value = rtDof.texture; u.tBloom.value = B[0].texture; u.tRays.value = rtRays.texture;
    u.uRes.value.set(P.w, P.h); u.uExposure.value = v('post.exposure'); u.uBloom.value = v('post.bloom'); u.uRays.value = rays > 0.004 ? rays : 0;
    u.uSat.value = v('post.sat'); u.uContrast.value = v('post.contrast'); u.uWarm.value = v('post.warm'); u.uVig.value = v('post.vig');
    u.uGrain.value = v('post.grain'); u.uCA.value = v('post.ca'); u.uFlash.value = v('post.flash'); u.uFlashTone.value = v('post.flashTone'); u.uDesat.value = v('post.desat');
    u.uTime.value = D.EXPORT ? 0.37 : D.time;
    /* 動態模糊：拖的長度照「每秒移動多少 × 快門 1/50 秒」算，和畫面一秒幾格無關。直接跳幕、換世界的那幾格不算 */
    _vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    u.tDepth.value = rtScene.depthTexture; u.uInvVP.value.copy(_vp).invert(); u.uPrevVP.value.copy(prevVP);
    u.uMB.value = (P.cut > 0 || D.REDUCED || (D.EXPORT && !D.MANUAL)) ? 0 : v('post.mb') * Math.min(1.5, 0.02 / Math.max(D.dt || 0.016, 0.004));
    prevVP.copy(_vp); if (P.cut > 0) P.cut--;
    run(mFinal, null);

    /* 封面那張紙直接蓋在最上面 */
    r.autoClear = false; r.clearDepth(); r.render(W.over, W.overCam); r.autoClear = true;
  };
})();
