/* 文字層與互動介面：標題、結構化重點卡片、延伸影片底條、標註引線、章節步驟導覽、講者小抄（含 Q&A）、快速跳頁總覽。 */
(function () {
  'use strict';
  const D = window.Deck, Hd = D.hud = {};
  let els = [], tags = [], leads = [], u = 1, qaOpen = false;
  const CARD = { demo: 1, cards: 1, srcs: 1, sum: 1, vcap: 1 };
  const TH = f => `<img class="th" src="${D.url('../簡報/素材/' + f)}" alt="">`;
  const PTS = pts => `<ul class="pts">${pts.map(p => `<li>${p[0]}<small>${p[1]}</small></li>`).join('')}</ul>`;

  const R = {
    title: s => `${s.eyebrow ? `<div class="eb">${s.eyebrow}</div>` : ''}<h1>${s.text}</h1>${s.h2 ? `<div class="h2">${s.h2}</div>` : ''}${s.zh ? `<div class="zh">${s.zh}</div>` : ''}${s.sub ? `<p>${s.sub}</p>` : ''}`,
    name: s => `<div class="en">${s.en}</div><div class="zh">${s.zh}</div>`,
    who: s => s.html,
    demo: s => s.items.map(it => `<div class="it"><div class="hd"><div class="n">${it.n}</div><div class="name">${it.en}<small>${it.zh}</small></div></div>${it.pts ? PTS(it.pts) : `<div class="d">${it.den}<small>${it.dzh}</small></div>`}</div>`).join(''),
    cards: s => s.cells.map(c => `<div class="cell">${c.thumb ? TH(c.thumb) : ''}<div class="nm">${c.en}<small>${c.zh}</small></div>${c.pts ? PTS(c.pts) : ''}${c.text ? `<div class="tx">${c.text[0]}<small>${c.text[1]}</small></div>` : ''}</div>`).join(''),
    srcs: s => s.rows.map(r => `<div class="sr"><div class="cat">${r[0]}<small>${r[1]}</small></div><div class="src">${r[2]}<small>${r[3]}</small></div></div>`).join(''),
    sum: s => {
      const single = s.cmp && s.cmp.length === 1;
      const cmp = s.cmp ? `<div class="cmp${single ? ' single' : ''}">${s.cmp.map(c => single ? `<div class="cmp-item"><span class="cmp-badge${c.bad ? ' bad' : ''}">${c.badge}</span><div class="cmp-pic"><img src="${D.url(c.img)}" alt=""></div><div class="cmp-cap">${c.en}<small>${c.zh}</small></div></div>` : `<div class="cmp-item"><div class="cmp-pic"><img src="${D.url(c.img)}" alt=""><span class="cmp-badge${c.bad ? ' bad' : ''}">${c.badge}</span></div><div class="cmp-cap">${c.en}<small>${c.zh}</small></div></div>`).join('')}</div>` : '';
      return `<div class="eb">${s.eyebrow}</div><h2>${s.text}</h2><div class="zh">${s.zh}</div>${s.lines.map(l => `<div class="ln">${l[2] ? `<div class="kicker">${l[2]}</div>` : ''}<div class="en">${l[0]}</div><small>${l[1]}</small></div>`).join('')}${cmp}`;
    },
    vcap: s => `<div class="badge">${s.badge}</div><div class="body"><div class="en">${s.en}</div><div class="zh">${s.zh}</div></div>`,
    text: s => s.html
  };

  Hd.init = () => {
    Hd.stage = D.$('stage'); Hd.panels = D.$('panels'); Hd.labels = D.$('labels'); Hd.leaders = D.$('leaders');
    // 右上按鍵：K 暫停影片、R 重播、P 講稿
    for (const e of document.querySelectorAll('#topr .key')) {
      e.addEventListener('click', ev => {
        ev.stopPropagation();
        const k = e.dataset.k;
        if (k === 'r') document.dispatchEvent(new KeyboardEvent('keydown', { key: 'r' }));
        else if (k === 'k') D.media && D.media.togglePause();
        else Hd.presenter();
      });
    }
    // 點擊右上頁碼：開啟快速跳頁總覽
    D.$('page').addEventListener('click', ev => { ev.stopPropagation(); Hd.overview(); });
    // 點擊頂部六段章節條：直接跳到該章第一頁
    [...D.$('chapters').children].forEach((seg, idx) => {
      const act = idx + 1;
      if (D.ACTS[act]) seg.title = `${act}. ${D.ACTS[act][0]} ${D.ACTS[act][1]}`;
      seg.addEventListener('click', ev => {
        ev.stopPropagation();
        const target = D.steps.findIndex(s => s.act === act);
        if (target >= 0) D.go(target, 0, { instant: true });
      });
    });
    // 點擊總覽背景關閉
    D.$('overview').addEventListener('click', ev => { if (ev.target === D.$('overview')) Hd.overview(false); });
    Hd.buildOverview();
  };

  Hd.buildOverview = () => {
    const groups = {};
    D.steps.forEach((s, idx) => { (groups[s.act] = groups[s.act] || []).push({ s, idx }); });
    const actsHtml = Object.keys(D.ACTS).map(a => {
      const act = +a, [en, zh] = D.ACTS[act], list = groups[act] || [];
      return `<div class="ov-act"><div class="ov-act-t">0${act} · ${en.toUpperCase()}<em>${zh}</em></div><div class="ov-list">` +
        list.map(({ s, idx }) => {
          const t = (s.builds[0] && s.builds[0].tab) || ['', ''];
          return `<div class="ov-item" data-si="${idx}"><b>${String(s.page).padStart(2, '0')}</b><span class="ov-en">${t[0]}</span><span class="ov-zh">${t[1]}</span></div>`;
        }).join('') + `</div></div>`;
    }).join('');
    D.$('ovInner').innerHTML = `<div class="ov-hd"><h3>Slide Navigator　投影片快速跳轉</h3><span>Click any slide to jump · Esc or G to close</span></div><div class="ov-acts">${actsHtml}</div>`;
    for (const item of D.$('ovInner').querySelectorAll('.ov-item')) {
      item.addEventListener('click', ev => {
        ev.stopPropagation();
        const si = +item.dataset.si;
        Hd.overview(false);
        D.go(si, 0, { instant: true });
      });
    }
  };

  Hd.overview = force => {
    const el = D.$('overview');
    const open = force != null ? !!force : !el.classList.contains('open');
    el.classList.toggle('open', open);
    if (open) {
      for (const it of el.querySelectorAll('.ov-item')) it.classList.toggle('cur', +it.dataset.si === D.state.step);
    }
  };

  Hd.syncVideoBtn = () => {
    const step = D.steps[D.state.step];
    const has = !!(step && step.bare && D.media && D.media.hasVideo(step));
    Hd.stage.classList.toggle('has-video', has);
    const btn = document.querySelector('#topr .key-vid');
    if (btn) {
      const paused = !!(D.media && D.media.paused);
      btn.classList.toggle('active', paused);
      btn.querySelector('span').textContent = paused ? 'Play 繼續' : 'Pause 暫停';
    }
  };

  Hd.setScale = k => { u = k; };
  const svg = (tag, cls) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); if (cls) e.setAttribute('class', cls); Hd.leaders.appendChild(e); return e; };

  Hd.setStep = (step, instant) => {
    for (const e of els) { e.dom.classList.remove('on'); e.dom.classList.add('out'); const dom = e.dom; setTimeout(() => dom.remove(), instant ? 0 : 420); }
    for (const t of tags) { t.dom.remove(); t.line.remove(); t.dot.remove(); }
    for (const l of leads) { l.line.remove(); l.dot.remove(); }
    els = (step.hud || []).map(s => {
      const card = s.card != null ? s.card : !!CARD[s.t];
      const dom = D.el('div', 'el t-' + s.t + (s.cls ? ' ' + s.cls : '') + (card ? ' cardy' : ''), R[s.t](s));
      dom.style.left = `calc(${s.x} * var(--u))`; dom.style.top = `calc(${s.y} * var(--u))`;
      if (s.w) dom.style.width = `calc(${s.w} * var(--u))`;
      if (s.hs) dom.style.setProperty('--hs', s.hs); if (s.zs) dom.style.setProperty('--zs', s.zs);
      if (s.cells) dom.style.setProperty('--n', s.cells.length); if (s.items) dom.style.setProperty('--n', s.items.length);
      Hd.panels.appendChild(dom); return { s, dom };
    });
    tags = (step.tags || []).map(s => {
      const dom = D.el('div', 'tag' + (s.cls ? ' ' + s.cls : ''), s.html || (s.text + (s.sub ? `<small>${s.sub}</small>` : '')));
      Hd.labels.appendChild(dom);
      if (s.w) dom.style.width = `calc(${s.w} * var(--u))`;
      return { s, dom, line: svg('line'), dot: svg('circle') };
    });
    leads = (step.leaders || []).map(s => ({ s, line: svg('line'), dot: svg('circle') }));
    Hd.stage.classList.toggle('bare', !!step.bare);
    void Hd.panels.offsetHeight;

    const A = D.ACTS[step.act];
    D.$('page').innerHTML = `<b>${String(step.page).padStart(2, '0')} / ${D.PAGES}</b>${A[0]}<i></i>${A[1]}`;

    // 左上導覽列：顯示同一章節底下的全部頁面，標亮目前頁面，點擊即可切換
    const siblings = D.steps.map((st, idx) => ({ st, idx })).filter(x => x.st.act === step.act);
    const tabsEl = D.$('tabs');
    tabsEl.innerHTML = siblings.map(({ st, idx }, k) => {
      const tab = (st.builds[0] && st.builds[0].tab) || ['', ''];
      return `<span data-si="${idx}" class="${st.page === step.page ? 'cur' : ''}"><b>${String(k + 1).padStart(2, '0')}</b>${tab[0]}<em>${tab[1]}</em></span>`;
    }).join('');
    for (const sp of tabsEl.children) {
      sp.addEventListener('click', ev => {
        ev.stopPropagation();
        const target = +sp.dataset.si;
        if (target !== D.state.step) D.go(target, 0, { forward: target > D.state.step });
      });
    }

    [...D.$('chapters').children].forEach((seg, a) => {
      seg.firstChild.style.width = a + 1 < step.act ? '100%' : a + 1 === step.act ? (100 * step.inAct) + '%' : '0%';
    });
    Hd.syncVideoBtn();
  };

  const vis = (s, b) => b >= (s.from || 0) && b <= (s.to == null ? 99 : s.to);
  Hd.setBuild = (step, b, instant, forward, fly) => {
    let k = 0; const wait = forward && !instant ? Math.max(0, (fly || 0) - 0.5) : 0;
    for (const e of els) {
      const on = vis(e.s, b);
      e.dom.style.transitionDelay = on && forward && !instant && (e.s.from || 0) === b ? (wait + (e.s.delay || 0) + 0.12 + 0.09 * k++) + 's' : '0s';
      e.dom.classList.toggle('on', on);
    }
    Hd.tagWait = D.time + wait + 0.3;
    for (const t of tags) t.on = vis(t.s, b);
    for (const l of leads) l.on = vis(l.s, b);
  };

  const ln = (o, x1, y1, x2, y2, show) => {
    o.line.setAttribute('x1', x1); o.line.setAttribute('y1', y1); o.line.setAttribute('x2', x2); o.line.setAttribute('y2', y2);
    o.dot.setAttribute('cx', x1); o.dot.setAttribute('cy', y1); o.dot.setAttribute('r', 5.5);
    o.line.classList.toggle('on', show); o.dot.classList.toggle('on', show);
  };
  Hd.frame = () => {
    const ready = D.EXPORT || document.body.classList.contains('instant') || D.time >= (Hd.tagWait || 0);
    for (const t of tags) {
      const s = t.s, q = D.world.project(s.at[0], s.at[1], s.at[2]), show = t.on && q.ok && ready;
      t.dom.classList.toggle('on', show);
      t.dom.style.transform = `translate(${s.sx * u}px, ${s.sy * u}px)`;
      ln(t, q.x, q.y, s.lx != null ? s.lx : s.sx, s.ly != null ? s.ly : s.sy + 20, show);
    }
    for (const l of leads) {
      const q = D.world.project(l.s.at[0], l.s.at[1], l.s.at[2]);
      ln(l, q.x, q.y, l.s.end[0], l.s.end[1], l.on && q.ok && ready);
    }
  };

  Hd.presenter = force => {
    const el = D.$('presenter');
    const open = force != null ? !!force : !el.classList.contains('open');
    el.classList.toggle('open', open);
    const btn = document.querySelector('#topr .key[data-k="p"]');
    if (btn) btn.classList.toggle('active', open);
  };

  Hd.notes = step => {
    const n = (D.NOTES || {})[step.page];
    if (!n) { D.$('pNotes').innerHTML = ''; return; }
    const hasQa = n.qa && n.qa.length > 0;
    const qaHtml = hasQa ? `<div class="p-qa${qaOpen ? ' open' : ''}" id="pQa">${n.qa.map(q => `<div class="p-qa-it">${D.esc(q.en)}<small>${D.esc(q.zh)}</small></div>`).join('')}</div>` : '';
    D.$('pNotes').innerHTML =
      `<div class="p-hd"><span class="p-lbl">SLIDE ${String(step.page).padStart(2, '0')} · SPEAKER NOTES 講者小抄</span>` +
      `<div class="p-act">${hasQa ? `<button class="p-btn${qaOpen ? ' on' : ''}" id="pQaBtn">If Asked Q&amp;A (${n.qa.length})</button>` : ''}<button class="p-btn" id="pCloseBtn">Esc 關閉</button></div></div>` +
      `<div class="p-en">${D.esc(n.en)}</div><div class="p-zh">${D.esc(n.zh)}</div>${qaHtml}`;
    const qaBtn = D.$('pQaBtn');
    if (qaBtn) qaBtn.addEventListener('click', ev => { ev.stopPropagation(); qaOpen = !qaOpen; qaBtn.classList.toggle('on', qaOpen); const q = D.$('pQa'); if (q) q.classList.toggle('open', qaOpen); });
    const closeBtn = D.$('pCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', ev => { ev.stopPropagation(); Hd.presenter(false); });
  };
})();
