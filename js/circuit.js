/* ============================================================
   Fundo "circuito": quadrados que acendem e apagam, trilhas finas
   e pequenos pacotes de dados correndo por elas.
   Usado nas seções com [data-circuit]. Pausa fora da tela.
   ============================================================ */
(() => {
  // manchas extras de "quadradinhos" (como no topo) espalhadas pela página
  const reduceP = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const patchHosts = [...document.querySelectorAll('main section, body > section, footer')].filter(el => el.id !== 'topo');
  const patches = [];
  function placePatch(pt) {
    const sec = pt.parentElement;
    const w = 240 + Math.random() * 200, h = 180 + Math.random() * 160;
    pt.style.width = w + 'px'; pt.style.height = h + 'px';
    pt.style.left = Math.max(0, Math.random() * (sec.clientWidth - w)) + 'px';
    pt.style.top = Math.max(0, Math.random() * (sec.clientHeight - h)) + 'px';
  }
  patchHosts.forEach(sec => {
    const n = 1 + (Math.random() < 0.6 ? 1 : 0);
    for (let i = 0; i < n; i++) {
      const pt = document.createElement('div');
      pt.className = 'circuit-patch'; pt.dataset.circuit = 'full'; pt.setAttribute('aria-hidden', 'true');
      sec.appendChild(pt); placePatch(pt); patches.push(pt);
    }
  });

  const hosts = [...document.querySelectorAll('[data-circuit]')];
  if (!hosts.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CELL = 26;

  const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const hex = c => {
    c = c.replace('#', '');
    if (c.length === 3) c = c.split('').map(x => x + x).join('');
    const n = parseInt(c, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  let PAL = [];
  function readPalette() {
    const g = css('--green') || '#39ff7a', v = css('--violet') || '#b48cff';
    PAL = [hex(g), hex(g), hex(g), hex(v), [56, 214, 255]];
  }
  readPalette();

  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  function makeScene(host) {
    const cv = document.createElement('canvas');
    cv.className = 'circuit-bg';
    cv.setAttribute('aria-hidden', 'true');
    host.prepend(cv);
    const ctx = cv.getContext('2d');
    const side = host.dataset.circuit; // "right", "left", "full"
    const S = { host, cv, ctx, side, nodes: [], traces: [], packets: [], w: 0, h: 0, running: false, last: 0 };

    S.resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      S.w = host.clientWidth; S.h = host.clientHeight;
      cv.width = S.w * dpr; cv.height = S.h * dpr;
      cv.style.width = S.w + 'px'; cv.style.height = S.h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build(S);
    };
    return S;
  }

  // densidade maior no lado escolhido, rarefeita no resto
  function weightX(S, x) {
    const t = x / S.w;
    if (S.side === 'right') return Math.pow(t, 1.6);
    if (S.side === 'left') return Math.pow(1 - t, 1.6);
    return 0.55;
  }

  function newNode(S, born) {
    let x, y, tries = 0;
    do {
      x = Math.round(rnd(0, S.w) / CELL) * CELL;
      y = Math.round(rnd(0, S.h) / CELL) * CELL;
      tries++;
    } while (Math.random() > weightX(S, x) && tries < 12);
    const kind = Math.random();
    return {
      x, y,
      type: kind < 0.42 ? 'fill' : kind < 0.8 ? 'box' : 'dot',
      size: kind < 0.8 ? pick([5, 7, 9, 11, 13, 16, 18]) : 2,
      col: pick(PAL),
      phase: rnd(0, Math.PI * 2), speed: rnd(0.4, 1.3),
      life: 0, max: rnd(5, 14), born: born ? rnd(0, 6) : 0
    };
  }

  function build(S) {
    const area = S.w * S.h;
    const count = Math.max(28, Math.min(160, Math.round(area / 8500)));
    S.nodes = Array.from({ length: count }, () => newNode(S, true));
    S.traces = [];
    // trilhas ortogonais entre quadrados próximos
    S.nodes.forEach((a, i) => {
      if (a.type === 'dot' || Math.random() > 0.8) return;
      let best = null, bd = 1e9;
      S.nodes.forEach((b, j) => {
        if (i === j) return;
        const d = Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
        if (d > CELL * 2 && d < CELL * 9 && d < bd) { bd = d; best = b; }
      });
      if (best) S.traces.push({ a, b: best, horizFirst: Math.random() < 0.5, col: a.col });
    });
    S.packets = [];
  }

  function pointOn(tr, t) {
    const { a, b } = tr;
    const mid = tr.horizFirst ? { x: b.x, y: a.y } : { x: a.x, y: b.y };
    const l1 = Math.abs(mid.x - a.x) + Math.abs(mid.y - a.y);
    const l2 = Math.abs(b.x - mid.x) + Math.abs(b.y - mid.y);
    const d = t * (l1 + l2);
    if (d <= l1) { const k = l1 ? d / l1 : 0; return { x: a.x + (mid.x - a.x) * k, y: a.y + (mid.y - a.y) * k }; }
    const k = l2 ? (d - l1) / l2 : 0;
    return { x: mid.x + (b.x - mid.x) * k, y: mid.y + (b.y - mid.y) * k };
  }

  function draw(S, dt, time) {
    const { ctx } = S;
    ctx.clearRect(0, 0, S.w, S.h);

    // trilhas
    ctx.lineWidth = 1;
    S.traces.forEach(tr => {
      const [r, g, b] = tr.col;
      ctx.strokeStyle = `rgba(${r},${g},${b},0.15)`;
      ctx.beginPath();
      ctx.moveTo(tr.a.x + .5, tr.a.y + .5);
      if (tr.horizFirst) ctx.lineTo(tr.b.x + .5, tr.a.y + .5); else ctx.lineTo(tr.a.x + .5, tr.b.y + .5);
      ctx.lineTo(tr.b.x + .5, tr.b.y + .5);
      ctx.stroke();
    });

    // quadrados: nascem, pulsam e somem; renascem em outro lugar
    S.nodes.forEach((n, i) => {
      if (n.born > 0) { n.born -= dt; return; }
      n.life += dt;
      if (n.life > n.max) { S.nodes[i] = newNode(S, false); return; }
      const fade = Math.min(1, n.life / 1.2, (n.max - n.life) / 1.2);
      const pulse = 0.55 + 0.45 * Math.sin(time * n.speed + n.phase);
      const a = Math.max(0, fade * pulse);
      const [r, g, b] = n.col;
      const s = n.size, x = n.x - s / 2, y = n.y - s / 2;
      if (n.type === 'fill') {
        ctx.shadowColor = `rgba(${r},${g},${b},${0.8 * a})`;
        ctx.shadowBlur = 12;
        ctx.fillStyle = `rgba(${r},${g},${b},${0.55 * a})`;
        ctx.fillRect(x, y, s, s);
        ctx.shadowBlur = 0;
        ctx.fillStyle = `rgba(255,255,255,${0.25 * a})`;
        ctx.fillRect(x + s * .3, y + s * .3, s * .4, s * .4);
      } else if (n.type === 'box') {
        ctx.strokeStyle = `rgba(${r},${g},${b},${0.5 * a})`;
        ctx.strokeRect(x + .5, y + .5, s, s);
      } else {
        ctx.fillStyle = `rgba(${r},${g},${b},${0.6 * a})`;
        ctx.fillRect(n.x - 1, n.y - 1, 2, 2);
      }
    });

    // pacotes correndo pelas trilhas
    if (S.traces.length && Math.random() < dt * 4) {
      S.packets.push({ tr: pick(S.traces), t: 0, v: rnd(0.25, 0.6) });
    }
    S.packets = S.packets.filter(p => {
      p.t += dt * p.v;
      if (p.t >= 1) return false;
      const { x, y } = pointOn(p.tr, p.t);
      const [r, g, b] = p.tr.col;
      const a = Math.sin(p.t * Math.PI);
      ctx.shadowColor = `rgba(${r},${g},${b},${a})`;
      ctx.shadowBlur = 10;
      ctx.fillStyle = `rgba(${r},${g},${b},${0.9 * a})`;
      ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      ctx.shadowBlur = 0;
      return true;
    });
  }

  const scenes = hosts.map(makeScene);
  scenes.forEach(S => S.resize());

  function loop(now) {
    let any = false;
    scenes.forEach(S => {
      if (!S.running) return;
      any = true;
      const dt = Math.min(0.05, (now - (S.last || now)) / 1000);
      if (now - S.last < 33) return; // ~30 fps é suficiente
      S.last = now;
      draw(S, dt || 0.033, now / 1000);
    });
    if (any) requestAnimationFrame(loop); else looping = false;
  }
  let looping = false;
  const kick = () => { if (!looping && !reduce) { looping = true; requestAnimationFrame(loop); } };

  if (reduce) {
    scenes.forEach(S => { S.nodes.forEach(n => { n.born = 0; n.life = 2; }); draw(S, 0, 1); S.cv.classList.add('on'); });
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const S = scenes.find(s => s.host === e.target);
      S.running = e.isIntersecting && !document.hidden;
      S.cv.classList.toggle('on', e.isIntersecting);
      if (S.running) { S.last = 0; kick(); }
    }), { threshold: 0.05 });
    scenes.forEach(S => io.observe(S.host));
    document.addEventListener('visibilitychange', () => {
      scenes.forEach(S => { if (document.hidden) S.running = false; });
      if (!document.hidden) scenes.forEach(S => { const r = S.host.getBoundingClientRect(); S.running = r.bottom > 0 && r.top < innerHeight; });
      kick();
    });
  }

  // de tempos em tempos uma mancha some e reaparece em outro lugar
  if (!reduce) setInterval(() => {
    const vis = scenes.filter(S => S.host.classList.contains('circuit-patch') && S.running);
    const S = vis[Math.floor(Math.random() * vis.length)] || scenes.find(x => x.host.classList.contains('circuit-patch'));
    if (!S) return;
    S.host.classList.add('moving');
    setTimeout(() => { placePatch(S.host); S.resize(); S.host.classList.remove('moving'); }, 1200);
  }, 7000);

  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => scenes.forEach(S => S.resize()), 200); });
  // cores mudam junto com o tema
  new MutationObserver(() => { readPalette(); scenes.forEach(S => { S.nodes.forEach(n => n.col = pick(PAL)); S.traces.forEach(t => t.col = t.a.col); if (reduce) draw(S, 0, 1); }); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
