/* ============================================================
   Projetos — modelos de apresentação (prévia para escolha)
   Lê os cards que já existem (e já traduzidos) e monta outras vistas.
   ============================================================ */
(() => {
  const grid = document.getElementById('projGrid');
  const host = document.getElementById('projView');
  const switcher = document.getElementById('projModel');
  if (!grid || !host) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const isEN = () => document.documentElement.lang === 'en';

  let model = 'spot', active = 0, timer = null, lastFilter = 'all';

  function read() {
    const f = (document.querySelector('.filter-btn.active') || {}).dataset?.filter || 'all';
    lastFilter = f;
    return [...grid.querySelectorAll('.proj-card')].map(c => ({
      cat: c.dataset.cat || '', tone: c.dataset.tone || 'green',
      repo: c.querySelector('.path')?.textContent.trim() || '',
      badge: c.querySelector('.badge')?.textContent.trim() || '',
      title: c.querySelector('h3')?.textContent.trim() || '',
      desc: c.querySelector('.proj-body p')?.textContent.trim() || '',
      stack: [...c.querySelectorAll('.proj-stack span')].map(s => s.textContent.trim()),
      href: c.querySelector('.proj-links a')?.href || '#',
      wip: c.querySelector('.wip')?.textContent.trim() || ''
    })).filter(p => f === 'all' || p.cat.split(' ').includes(f));
  }
  const catLabel = c => {
    const en = isEN();
    return ({ ia: en ? 'ai' : 'ia', seguranca: en ? 'security' : 'segurança', automacao: en ? 'automation' : 'automação' })[c] || c;
  };
  const linkTxt = () => isEN() ? 'open repository' : 'abrir repositório';

  /* ---------- A: destaque (spotlight) ---------- */
  function spot(list) {
    if (active >= list.length) active = 0;
    const p = list[active];
    host.innerHTML = `
      <div class="pv-spot">
        <ol class="pv-list">
          ${list.map((x, i) => `
            <li><button class="pv-item ${i === active ? 'on' : ''}" data-i="${i}" style="--tone:var(--${x.tone})">
              <span class="pv-dot"></span>
              <span class="pv-repo">${esc(x.repo)}</span>
              <span class="pv-name">${esc(x.title)}</span>
              <span class="pv-timer"><i></i></span>
            </button></li>`).join('')}
        </ol>
        <article class="pv-stage" style="--tone:var(--${p.tone})">
          <div class="pv-bar"><span class="pdot r"></span><span class="pdot y"></span><span class="pdot g"></span>
            <span class="pv-path">~/projetos/${esc(p.repo)}</span>${p.badge ? `<span class="pv-badge">${esc(p.badge)}</span>` : ''}</div>
          <div class="pv-body">
            <div class="pv-cats">${p.cat.split(' ').map(c => `<span>#${esc(catLabel(c))}</span>`).join('')}</div>
            <h3 class="pv-title">${esc(p.title)}</h3>
            <p class="pv-desc">${esc(p.desc)}</p>
            <div class="pv-stack">${p.stack.map((s, k) => `<span style="--k:${k}">${esc(s)}</span>`).join('')}</div>
            <div class="pv-links"><a href="${p.href}" target="_blank" rel="noopener">↗ ${linkTxt()}</a>${p.wip ? `<span class="pv-wip">● ${esc(p.wip)}</span>` : ''}</div>
          </div>
          <div class="pv-index">${String(active + 1).padStart(2, '0')}<small>/${String(list.length).padStart(2, '0')}</small></div>
        </article>
      </div>`;
    host.querySelector('.pv-stage').classList.add('enter');
    if (!reduce) {
      clearInterval(timer);
      timer = setInterval(() => { if (!host.matches(':hover') && inView()) { active = (active + 1) % list.length; spot(list); } }, 6500);
    }
  }

  /* ---------- B: carrossel 3D ---------- */
  function deck(list) {
    if (active >= list.length) active = 0;
    host.innerHTML = `
      <div class="pv-deck" tabindex="0" aria-roledescription="carrossel">
        <div class="pv-track">
          ${list.map((p, i) => `
            <article class="pv-card" data-i="${i}" style="--tone:var(--${p.tone})">
              <div class="pv-bar"><span class="pdot r"></span><span class="pdot y"></span><span class="pdot g"></span><span class="pv-path">${esc(p.repo)}</span></div>
              <div class="pv-body">
                <div class="pv-cats">${p.cat.split(' ').map(c => `<span>#${esc(catLabel(c))}</span>`).join('')}</div>
                <h3 class="pv-title">${esc(p.title)}</h3>
                <p class="pv-desc">${esc(p.desc)}</p>
                <div class="pv-stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
                <div class="pv-links"><a href="${p.href}" target="_blank" rel="noopener">↗ ${linkTxt()}</a>${p.wip ? `<span class="pv-wip">● ${esc(p.wip)}</span>` : ''}</div>
              </div>
            </article>`).join('')}
        </div>
        <div class="pv-ctrl">
          <button class="ctrl-btn pv-prev" aria-label="anterior">←</button>
          <div class="pv-dots">${list.map((_, i) => `<button data-i="${i}" aria-label="${i + 1}"></button>`).join('')}</div>
          <button class="ctrl-btn pv-next" aria-label="próximo">→</button>
        </div>
      </div>`;
    layoutDeck(list.length);
  }
  function layoutDeck(n) {
    host.querySelectorAll('.pv-card').forEach((c, i) => {
      let d = i - active;
      if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      const a = Math.abs(d);
      c.style.setProperty('--d', d);
      c.style.setProperty('--a', a);
      c.style.zIndex = 10 - a;
      c.classList.toggle('on', d === 0);
      c.setAttribute('aria-hidden', d !== 0);
    });
    host.querySelectorAll('.pv-dots button').forEach((b, i) => b.classList.toggle('on', i === active));
  }

  /* ---------- C: explorador de arquivos ---------- */
  function explorer(list) {
    if (active >= list.length) active = 0;
    const groups = {};
    list.forEach((p, i) => { const c = p.cat.split(' ')[0]; (groups[c] = groups[c] || []).push([p, i]); });
    const p = list[active];
    const lines = [
      `<span class="c-h"># ${esc(p.title)}</span>`,
      '',
      `<span class="c-t">${esc(p.desc)}</span>`,
      '',
      `<span class="c-h2">## stack</span>`,
      ...p.stack.map(s => `<span class="c-li">- ${esc(s)}</span>`),
      '',
      `<span class="c-h2">## ${isEN() ? 'links' : 'links'}</span>`,
      `<a class="c-a" href="${p.href}" target="_blank" rel="noopener">[github] ${esc(p.href.replace('https://', ''))}</a>`,
      p.wip ? `<span class="c-wip">&gt; status: ${esc(p.wip)}</span>` : ''
    ];
    host.innerHTML = `
      <div class="pv-explorer">
        <aside class="pv-tree">
          <div class="pv-tree-h">~/projetos</div>
          ${Object.entries(groups).map(([c, arr]) => `
            <div class="pv-folder"><span class="ic">▾</span> ${esc(catLabel(c))}/</div>
            ${arr.map(([x, i]) => `<button class="pv-file ${i === active ? 'on' : ''}" data-i="${i}" style="--tone:var(--${x.tone})"><span class="ic">◆</span>${esc(x.repo.replace('.git', ''))}</button>`).join('')}`).join('')}
        </aside>
        <div class="pv-editor">
          <div class="pv-tabs"><span class="pv-tab on">README.md</span><span class="pv-tab">${esc(p.repo)}</span></div>
          <pre class="pv-code">${lines.map((l, k) => `<span class="ln" style="--k:${k}"><em>${k + 1}</em>${l}</span>`).join('')}</pre>
          <div class="pv-status"><span>-- NORMAL --</span><span>README.md · ${lines.length}L</span><span>${esc(p.cat.split(' ').map(catLabel).join(' · '))}</span></div>
        </div>
      </div>`;
  }

  function inView() { const r = host.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }

  function render() {
    clearInterval(timer);
    const list = read();
    grid.classList.toggle('pv-hidden', model !== 'grid');
    host.hidden = model === 'grid';
    if (model === 'grid') return;
    if (!list.length) { host.innerHTML = ''; return; }
    ({ spot, deck, explorer })[model](list);
  }

  host.addEventListener('click', e => {
    const b = e.target.closest('[data-i]');
    if (e.target.closest('a')) return;
    if (e.target.closest('.pv-prev')) { const n = read().length; active = (active - 1 + n) % n; return model === 'deck' ? layoutDeck(n) : render(); }
    if (e.target.closest('.pv-next')) { const n = read().length; active = (active + 1) % n; return model === 'deck' ? layoutDeck(n) : render(); }
    if (!b) return;
    active = +b.dataset.i;
    if (model === 'deck') layoutDeck(read().length); else render();
  });
  host.addEventListener('keydown', e => {
    if (model !== 'deck') return;
    if (e.key === 'ArrowRight') host.querySelector('.pv-next').click();
    if (e.key === 'ArrowLeft') host.querySelector('.pv-prev').click();
  });
  // arrastar/deslizar no carrossel
  let sx = null;
  host.addEventListener('pointerdown', e => { if (model === 'deck' && !e.target.closest('a,button')) sx = e.clientX; });
  host.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 40) host.querySelector(dx < 0 ? '.pv-next' : '.pv-prev').click();
  });

  document.querySelectorAll('.filter-btn').forEach(b => b.addEventListener('click', () => { active = 0; setTimeout(render, 0); }));
  document.addEventListener('langchange', () => setTimeout(render, 0));
  if (switcher) switcher.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    model = b.dataset.v; active = 0;
    switcher.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    render();
  });
  render();
})();
