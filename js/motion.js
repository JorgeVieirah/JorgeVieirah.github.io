/* ============================================================
   Entrada e saída dos elementos ao rolar a página.
   Cada elemento recebe um tipo de movimento (data-m) e entra quando
   aparece na tela; ao sair, volta ao estado inicial pelo lado por
   onde saiu (para cima ou para baixo).
   ============================================================ */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const MAP = [
    ['.sec-head > *, .sec-head-terminal', 'up'],
    ['.profile-card', 'left'],
    ['.about-text > p', 'up'],
    ['.skill-group', 'up'],
    ['.research-text > *', 'left'],
    ['.pipeline-card', 'right'],
    ['.timeline-item', 'up'],
    ['.projects-toolbar', 'up'],
    ['.proj-card', 'zoom'],
    ['.proj-view', 'zoom'],
    ['.more-repos', 'up'],
    ['.st-statline, .st-prompt, .st-tabs, .st-legend', 'up'],
    ['.live-term', 'zoom'],
    ['.term-hint', 'up'],
    ['.photo-term', 'left'],
    ['.contact-item', 'right'],
    ['footer .wrap > *', 'up']
  ];

  const els = [];
  MAP.forEach(([sel, kind]) => {
    document.querySelectorAll(sel).forEach(el => {
      if (el.dataset.m) return;
      el.dataset.m = kind;
      els.push(el);
    });
  });
  // atraso em cascata entre irmãos que entram juntos
  const groups = new Map();
  els.forEach(el => {
    const k = el.parentElement;
    const i = groups.get(k) || 0;
    el.style.setProperty('--md', Math.min(i, 6) * 80 + 'ms');
    groups.set(k, i + 1);
  });

  if (reduce || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('m-in')); return; }

  document.documentElement.classList.add('motion');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const el = e.target;
      if (e.isIntersecting) {
        el.classList.remove('m-above');
        el.classList.add('m-in');
      } else {
        el.classList.remove('m-in');
        el.classList.toggle('m-above', e.boundingClientRect.top < 0);
      }
    });
  }, { threshold: 0.12, rootMargin: '-4% 0px -6% 0px' });
  els.forEach(el => io.observe(el));
})();
