/* 簡報狀態機：切頁、鏡頭平滑飛行（Catmull-Rom）、快捷鍵（方向鍵、R、P、K、G、F、Esc）、點擊防誤觸。 */
(function () {
  'use strict';
  const D = window.Deck, BIG = 1e6, FLY = ['px', 'py', 'pz', 'tx', 'ty', 'tz', 'fov'];
  const S = D.state = { step: 0, build: 0, settled: false };
  D.time = 0;
  let clocks = [], last = 0, pr = 1, started = false, fly = null;

  const camOf = b => b.cam ? [b.cam.p[0], b.cam.p[1], b.cam.p[2], b.cam.t[0], b.cam.t[1], b.cam.t[2], b.cam.fov || 30] : null;
  function targets(instant) {
    const step = D.steps[S.step];
    for (const k in D.P) D.P[k].t = D.P[k].d;
    let cam = null;
    for (let i = 0; i <= S.build; i++) { const b = step.builds[i]; if (b.set) for (const k in b.set) D.P[k].t = b.set[k]; if (b.cam) cam = b.cam; }
    if (cam) { const m = { px: cam.p[0], py: cam.p[1], pz: cam.p[2], tx: cam.t[0], ty: cam.t[1], tz: cam.t[2], fov: cam.fov || 30, ox: cam.ox || 0, oy: cam.oy || 0 }; for (const k in m) { D.P['cam.' + k].t = m[k]; D.P['cam.' + k].T = 1.2; } }
    if (instant || D.REDUCED) D.snapParams();
  }

  D.go = (si, bi, o) => {
    o = o || {};
    const prev = S.step, step = D.steps[si], changed = si !== prev || !started;
    bi = bi === 'last' ? step.builds.length - 1 : Math.max(0, Math.min(step.builds.length - 1, bi | 0));
    const from = FLY.map(k => D.P['cam.' + k].v);
    S.step = si; S.build = bi; S.settled = false;
    if (changed && D.media) D.media.setPaused(false);
    const c = clocks[si]; for (let i = 0; i < c.length; i++) c[i] = i > bi ? -1 : (o.forward && !o.instant && i === bi ? 0 : BIG);
    targets(o.instant);
    fly = null; S.flyDur = 0;
    const b = step.builds[bi], to = camOf(b);
    if (to && o.forward && !o.instant && !D.REDUCED && started) {
      const dur = b.dur || step.dur || 2.6;
      fly = { pts: [from].concat(b.via || step.via || [], [to]), dur, t: 0 }; S.flyDur = dur;
      if (D.post) D.post.cut = 0;
    }
    if (o.instant && D.post) D.post.cut = 3;
    document.body.classList.toggle('instant', !!o.instant || D.REDUCED);
    if (changed) D.hud.setStep(step, o.instant);
    D.hud.setBuild(step, bi, o.instant || D.REDUCED, o.forward, S.flyDur);
    D.hud.notes(step);
    const h = '#' + step.id + (bi ? '/' + bi : ''); if (location.hash !== h) history.replaceState(null, '', h);
    started = true;
  };
  D.next = () => { const step = D.steps[S.step]; if (S.build < step.builds.length - 1) D.go(S.step, S.build + 1, { forward: true }); else if (S.step < D.steps.length - 1) D.go(S.step + 1, 0, { forward: true }); };
  D.prev = () => { if (S.build > 0) D.go(S.step, S.build - 1, {}); else if (S.step > 0) D.go(S.step - 1, 'last', {}); };
  D.settle = () => { const c = clocks[S.step]; for (let i = 0; i <= S.build; i++) c[i] = BIG; fly = null; D.snapParams(); document.body.classList.add('instant'); if (D.post) D.post.cut = 3; };
  D.exportStep = (si, bi) => new Promise(res => { D.go(si, bi == null ? 'last' : bi, { instant: true }); D.settle(); let n = 0; (function wait() { if (++n > 6) res(D.steps[si].id); else requestAnimationFrame(wait); })(); });

  const ease = x => x * x * x * (x * (x * 6 - 15) + 10);
  function flyStep(dt) {
    fly.t += dt; const x = Math.min(1, fly.t / fly.dur), pts = fly.pts, u = ease(x) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(u)), f = u - i;
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    FLY.forEach((k, j) => { const P = D.P['cam.' + k]; P.v = 0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * f + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * f * f + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * f * f * f); P.vel = 0; });
    if (x >= 1) { FLY.forEach((k, j) => { D.P['cam.' + k].v = pts[pts.length - 1][j]; }); fly = null; }
  }

  function hash() {
    const m = location.hash.match(/^#(step-\d\d-[a-z0-9-]+)(?:\/(\d+|last))?/); if (!m) return null;
    const i = D.steps.findIndex(s => s.id === m[1]); return i < 0 ? null : [i, m[2] === 'last' ? 'last' : +(m[2] || 0)];
  }
  function resize() {
    const W = document.documentElement.clientWidth || innerWidth, H = document.documentElement.clientHeight || innerHeight, w = Math.min(W, H * 16 / 9), h = w * 9 / 16, k = w / 1920;
    document.documentElement.style.setProperty('--u', k + 'px'); D.hud.setScale(k);
    pr = D.EXPORT ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    D.world.resize(Math.round(w), Math.round(h), pr);
  }
  function tick(dt) {
    D.time += dt; D.dt = dt;
    const c = clocks[S.step]; for (let i = 0; i <= S.build; i++) if (c[i] >= 0 && c[i] < BIG) c[i] += dt;
    let moving = D.stepParams(dt);
    if (fly) { flyStep(dt); moving++; }
    for (const p of D.props) p.update(dt);
    D.world.frame(); D.hud.frame();
    S.settled = moving === 0;
    D.frames = (D.frames || 0) + 1;
  }
  function frame(now) {
    requestAnimationFrame(frame);
    const raw = (now - last) / 1000; last = now;
    if (D.MANUAL) return;
    tick(Math.min(0.05, Math.max(0, raw)));
  }
  D.manual = on => { D.MANUAL = !!on; };
  D.advance = dt => { tick(dt); for (const a of document.getAnimations()) { if (a.playState === 'running') a.pause(); if (a.playState === 'paused') a.currentTime = (a.currentTime || 0) + dt * 1000; } };

  function warm() {
    const r = D.world.renderer, sc = D.world.scene, saved = [];
    sc.traverse(o => { saved.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; });
    r.setScissorTest(true); r.setScissor(0, 0, 1, 1); D.world.frame();
    for (const [o, v, f] of saved) { o.visible = v; o.frustumCulled = f; }
    for (let si = 0; si < D.steps.length; si++) for (let bi = 0; bi < D.steps[si].builds.length; bi++) { D.go(si, bi, { instant: true }); D.settle(); for (const q of D.props) q.update(0); D.world.frame(); }
    r.setScissorTest(false);
  }
  function start() {
    D.world.init(D.$('gl'));
    for (const p of D.props) p.init(D.world.scene);
    D.steps.forEach((s, n) => { clocks[n] = s.builds.map(() => -1); });
    D.hud.init(); resize(); addEventListener('resize', resize);
    const h = hash(); warm();
    started = false; D.go(h ? h[0] : 0, h ? h[1] : 0, { instant: true }); D.settle();
    addEventListener('hashchange', () => { const g = hash(); if (g && (g[0] !== S.step)) { D.go(g[0], g[1], { instant: true }); D.settle(); } });
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if (k === 'Escape') {
        if (D.$('overview').classList.contains('open')) D.hud.overview(false);
        else if (D.$('presenter').classList.contains('open')) D.hud.presenter(false);
        return;
      }
      if (k === 'g' || k === 'G') { e.preventDefault(); D.hud.overview(); return; }
      if (D.$('overview').classList.contains('open')) return;
      if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter' || k === 'ArrowDown') { e.preventDefault(); D.next(); }
      else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace' || k === 'ArrowUp') { e.preventDefault(); D.prev(); }
      else if (k === 'Home') D.go(0, 0, { instant: true });
      else if (k === 'End') D.go(D.steps.length - 1, 'last', { instant: true });
      else if (k === 'f' || k === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => { }); }
      else if (k === 'p' || k === 'P') D.hud.presenter();
      else if (k === 'k' || k === 'K') D.media && D.media.togglePause();
      else if (k === 'r' || k === 'R') {
        if (D.media) D.media.restartActive();
        if (S.step > 0) { D.go(S.step - 1, 'last', { instant: true }); D.settle(); D.go(S.step + 1, 0, { forward: true }); }
      }
    });
    D.$('stage').addEventListener('click', e => {
      if (e.target.closest('#presenter, #overview, #topr, #tabs, #chapters')) return;
      const r = D.$('stage').getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
      if (x < 0.14) D.prev(); else if (x > 0.28) D.next();
    });
    last = performance.now(); requestAnimationFrame(frame);
    D.$('stage').classList.add('ready'); D.ready = true;
  }
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
})();
