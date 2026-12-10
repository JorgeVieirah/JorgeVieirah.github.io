/* ============================================================
   Experiência & Formação — modelos de apresentação (prévia)
   Lê os itens da linha do tempo (já traduzidos) e monta outras vistas.
   ============================================================ */
(() => {
  const src = document.getElementById('expTimeline');
  const host = document.getElementById('expView');
  const sw = document.getElementById('expModel');
  if (!src || !host) return;
  const en = () => document.documentElement.lang === 'en';
  const NOW = new Date(2026, 11, 1); // dez/2026
  let model = 'phases', sel = 0;

  const ym = s => { if (s === 'now') return NOW; const [y, m] = s.split('-').map(Number); return new Date(y, m - 1, 1); };
  const months = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() + 1;
  function dur(n) {
    const y = Math.floor(n / 12), m = n % 12;
    const Y = en() ? (y > 1 ? 'years' : 'year') : (y > 1 ? 'anos' : 'ano');
    const M = en() ? (m > 1 ? 'months' : 'month') : (m > 1 ? 'meses' : 'mês');
    const and = en() ? ' and ' : ' e ';
    return [y ? `${y} ${Y}` : '', m ? `${m} ${M}` : ''].filter(Boolean).join(and);
  }
  const KIND = {
    work: { pt: 'trabalho', en: 'work', tone: 'green' },
    research: { pt: 'pesquisa', en: 'research', tone: 'violet' },
    edu: { pt: 'formação', en: 'education', tone: 'amber' }
  };

  function read() {
    return [...src.querySelectorAll('.timeline-item')].map(it => {
      const meta = (it.querySelector('.timeline-meta')?.textContent || '').split('|').map(x => x.trim());
      const start = ym(it.dataset.start), end = ym(it.dataset.end);
      return {
        kind: it.dataset.kind, start, end, now: it.dataset.end === 'now',
        date: it.querySelector('.timeline-date')?.textContent.trim() || '',
        title: it.querySelector('.timeline-title')?.textContent.trim() || '',
        org: meta[0] || '', area: meta[1] || '',
        text: it.querySelector('.timeline-content > p')?.innerHTML.trim() || '',
        bullets: [...it.querySelectorAll('.tl-list li')].map(li => li.innerHTML),
        chips: [...it.querySelectorAll('.tl-list li strong')].map(s => s.textContent.replace(/[:：]\s*$/, '').replace(/\s*\(.*\)$/, ''))
      };
    });
  }
  const fmt = d => d.toLocaleDateString(en() ? 'en-US' : 'pt-BR', { month: 'short', year: 'numeric' }).replace('.', '').replace(' de ', ' ');
  const range = x => `${fmt(x.start)} — ${x.now ? (en() ? 'present' : 'hoje') : fmt(x.end)}`;
  const kindTag = x => `<span class="ex-kind" style="--tone:var(--${KIND[x.kind].tone})">${KIND[x.kind][en() ? 'en' : 'pt']}</span>`;

  /* ---------- A: fases (do mais antigo ao atual) ---------- */
  const PHASE = {
    pt: ['A base', 'Mergulho', 'Expansão', 'Em construção'],
    en: ['The base', 'Deep dive', 'Expanding', 'In progress']
  };
  function phases(list) {
    const L = [...list].sort((a, b) => a.start - b.start);
    host.innerHTML = `<ol class="ex-phases">${L.map((x, i) => `
      <li class="ex-ph ${x.now ? 'now' : ''}" style="--tone:var(--${KIND[x.kind].tone}); --i:${i}">
        <div class="ex-side">
          <span class="ex-n">${String(i + 1).padStart(2, '0')}</span>
          <div class="ex-org">${x.org}</div>
          <div class="ex-when">${range(x)}</div>
          <div class="ex-dur">${dur(months(x.start, x.end))}</div>
        </div>
        <article class="ex-card">
          <div class="ex-eyebrow">${en() ? 'Phase' : 'Fase'} ${String(i + 1).padStart(2, '0')} · ${PHASE[en() ? 'en' : 'pt'][Math.min(i, 3)]} ${kindTag(x)}${x.now ? `<span class="ex-now">${en() ? 'current' : 'atual'}</span>` : ''}</div>
          <h3>${x.title}</h3>
          ${x.area ? `<div class="ex-area">${x.area}</div>` : ''}
          ${x.text ? `<p>${x.text}</p>` : ''}
          ${x.bullets.length ? `<ul>${x.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
          ${x.chips.length ? `<div class="ex-chips">${x.chips.map(c => `<span>${c}</span>`).join('')}</div>` : ''}
        </article>
      </li>`).join('')}</ol>`;
  }

  /* ---------- B: duas trilhas em paralelo (trabalho × estudo) ---------- */
  function lanes(list) {
    const L = [...list].sort((a, b) => b.start - a.start);
    const years = [];
    for (let y = NOW.getFullYear(); y >= 2023; y--) years.push(y);
    const card = x => `
      <article class="ex-lcard" style="--tone:var(--${KIND[x.kind].tone})">
        <span class="ex-node"></span>
        <div class="ex-when">${range(x)} · ${dur(months(x.start, x.end))}</div>
        <h3>${x.title}</h3>
        <div class="ex-org">${x.org}</div>
        ${x.text ? `<p>${x.text}</p>` : ''}
        ${x.chips.length ? `<div class="ex-chips">${x.chips.map(c => `<span>${c}</span>`).join('')}</div>` : ''}
        ${x.bullets.length ? `<details><summary>${en() ? 'what I did' : 'o que fiz'}</summary><ul>${x.bullets.map(b => `<li>${b}</li>`).join('')}</ul></details>` : ''}
      </article>`;
    // cada item na linha do seu ano de início
    host.innerHTML = `
      <div class="ex-lanes">
        <div class="ex-lh l"><span>▸ ${en() ? 'work' : 'trabalho'}</span></div>
        <div class="ex-lh m"></div>
        <div class="ex-lh r"><span>▸ ${en() ? 'study & research' : 'estudo & pesquisa'}</span></div>
        ${years.map(y => {
          const w = L.filter(x => x.kind === 'work' && x.start.getFullYear() === y);
          const e = L.filter(x => x.kind !== 'work' && x.start.getFullYear() === y);
          return `<div class="ex-year"><span>${y}</span></div>
                  <div class="ex-cell l">${w.map(card).join('')}</div>
                  <div class="ex-cell r">${e.map(card).join('')}</div>`;
        }).join('')}
      </div>`;
  }

  /* ---------- C: régua do tempo (barras sobrepostas) ---------- */
  function gantt(list) {
    const L = [...list].sort((a, b) => a.start - b.start);
    const t0 = new Date(2023, 0, 1), t1 = new Date(2027, 0, 1);
    const span = months(t0, t1) - 1;
    const pos = d => (months(t0, d) - 1) / span * 100;
    if (sel >= L.length) sel = 0;
    const x = L[sel];
    host.innerHTML = `
      <div class="ex-gantt">
        <div class="ex-ruler">${[2023, 2024, 2025, 2026, 2027].map(y => `<span style="left:${pos(new Date(y, 0, 1))}%">${y}</span>`).join('')}
          <i class="ex-today" style="left:${pos(NOW)}%"><b>${en() ? 'today' : 'hoje'}</b></i></div>
        <div class="ex-bars">${L.map((y, i) => `
          <button class="ex-bar ${i === sel ? 'on' : ''} ${y.now ? 'live' : ''}" data-i="${i}" style="--tone:var(--${KIND[y.kind].tone}); left:${pos(y.start)}%; width:${pos(y.end) - pos(y.start) + 100 / span}%; --i:${i}">
            <span>${y.title}</span><small>${y.org}</small>
          </button>`).join('')}</div>
        <div class="ex-legend">${Object.values(KIND).map(k => `<span style="--tone:var(--${k.tone})"><i></i>${k[en() ? 'en' : 'pt']}</span>`).join('')}
          <em>${en() ? 'click a bar to see the details' : 'clique numa barra para ver os detalhes'}</em></div>
        <article class="ex-detail" style="--tone:var(--${KIND[x.kind].tone})">
          <div class="ex-eyebrow">${kindTag(x)} ${range(x)} · ${dur(months(x.start, x.end))}</div>
          <h3>${x.title}</h3>
          <div class="ex-area">${x.org}${x.area ? ' · ' + x.area : ''}</div>
          ${x.text ? `<p>${x.text}</p>` : ''}
          ${x.bullets.length ? `<ul>${x.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
        </article>
      </div>`;
  }

  function render() {
    const list = read();
    src.hidden = model !== 'list';
    host.hidden = model === 'list';
    if (model === 'list') return;
    ({ phases, lanes, gantt })[model](list);
    const vis = host.classList.contains('ex-in');
    host.classList.remove('ex-in'); void host.offsetWidth; if (vis || !io) host.classList.add('ex-in');
  }
  // entra quando aparece, sai quando deixa a tela
  const io = ('IntersectionObserver' in window) && !matchMedia('(prefers-reduced-motion: reduce)').matches
    ? new IntersectionObserver(es => es.forEach(e => host.classList.toggle('ex-in', e.isIntersecting)), { threshold: 0.08 }) : null;
  if (io) io.observe(host);
  host.addEventListener('click', e => {
    const b = e.target.closest('.ex-bar'); if (!b) return;
    sel = +b.dataset.i; render();
  });
  document.addEventListener('langchange', () => setTimeout(render, 0));
  if (sw) sw.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    model = b.dataset.v; sel = 0;
    sw.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    render();
  });
  render();
})();
