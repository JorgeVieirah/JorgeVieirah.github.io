/* ============================================================
   Sobre mim — a janela perfil.json pode ser arrastada pela barra
   de título. O texto ao lado se reorganiza em volta dela: a janela
   "encaixa" à esquerda ou à direita, na altura em que for solta.
   Só dentro da área da seção Sobre; desligado no celular.
   ============================================================ */
(() => {
  const grid = document.querySelector('.about-grid');
  const card = grid && grid.querySelector('.profile-card');
  const text = grid && grid.querySelector('.about-text');
  if (!card || !text) return;
  const bar = card.querySelector('.pc-bar');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = () => window.matchMedia('(min-width: 861px)').matches;

  // reservas de espaço (floats) que empurram o texto
  const spacer = document.createElement('div'); spacer.className = 'dw-spacer';
  const slot = document.createElement('div'); slot.className = 'dw-slot';
  const hint = document.createElement('span'); hint.className = 'dw-hint';
  hint.setAttribute('aria-hidden', 'true');
  bar.insertBefore(hint, bar.querySelector('.f'));
  const setHint = () => { hint.textContent = document.documentElement.lang === 'en' ? '⠿ drag me' : '⠿ arraste'; };
  setHint(); document.addEventListener('langchange', setHint);

  let side = 'left', y = 0, on = false, drag = null;
  const GAP = 40;

  function enable() {
    if (on) return; on = true;
    grid.classList.add('dw-on');
    grid.insertBefore(slot, text); grid.insertBefore(spacer, slot);
    layout(); snap(false);
  }
  function disable() {
    if (!on) return; on = false;
    grid.classList.remove('dw-on');
    spacer.remove(); slot.remove();
    card.style.left = card.style.top = card.style.width = '';
  }

  function layout() {
    const w = Math.min(460, Math.round(grid.clientWidth * 0.44));
    card.style.width = w + 'px';
    spacer.style.float = slot.style.float = side;
    slot.style.clear = side;
    spacer.style.height = Math.max(0, y) + 'px';
    slot.style.width = w + 'px';
    slot.style.height = card.offsetHeight + 'px';
    slot.style.margin = side === 'left' ? `0 ${GAP}px 18px 0` : `0 0 18px ${GAP}px`;
  }
  function snap(anim) {
    card.classList.toggle('dw-anim', !!anim && !reduce);
    card.style.left = slot.offsetLeft + 'px';
    card.style.top = slot.offsetTop + 'px';
  }

  function maxY() {
    // a janela pode descer até o fim do texto
    return Math.max(0, text.offsetTop + text.offsetHeight - card.offsetHeight - (spacer.offsetHeight ? 0 : 0));
  }

  bar.addEventListener('pointerdown', e => {
    if (!on || e.button !== 0) return;
    e.preventDefault();
    const r = card.getBoundingClientRect();
    drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    card.classList.add('dw-drag'); card.classList.remove('dw-anim'); grid.classList.add('dw-dragging');
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener('pointermove', e => {
    if (!drag) return;
    const g = grid.getBoundingClientRect();
    const W = grid.clientWidth, cw = card.offsetWidth;
    let x = e.clientX - g.left - drag.dx;
    let t = e.clientY - g.top - drag.dy;
    x = Math.max(-20, Math.min(W - cw + 20, x));
    t = Math.max(0, Math.min(maxY() + 40, t));
    card.style.left = x + 'px'; card.style.top = t + 'px';
    // o texto se adapta enquanto a janela se move
    const ns = (x + cw / 2) < W / 2 ? 'left' : 'right';
    const ny = Math.round(Math.max(0, Math.min(maxY(), t)) / 8) * 8;
    if (ns !== side || ny !== y) { side = ns; y = ny; layout(); }
  });
  const end = () => {
    if (!drag) return;
    drag = null; card.classList.remove('dw-drag'); grid.classList.remove('dw-dragging');
    layout(); snap(true);
  };
  bar.addEventListener('pointerup', end);
  bar.addEventListener('pointercancel', end);
  // duplo clique na barra: volta ao lugar original
  bar.addEventListener('dblclick', () => { if (!on) return; side = 'left'; y = 0; layout(); snap(true); });

  // teclado: setas movem a janela quando a barra tem foco
  bar.tabIndex = 0;
  bar.setAttribute('role', 'button');
  bar.setAttribute('aria-label', 'Mover janela perfil.json');
  bar.addEventListener('keydown', e => {
    if (!on) return;
    if (e.key === 'ArrowLeft') side = 'left';
    else if (e.key === 'ArrowRight') side = 'right';
    else if (e.key === 'ArrowUp') y = Math.max(0, y - 40);
    else if (e.key === 'ArrowDown') y = Math.min(maxY(), y + 40);
    else return;
    e.preventDefault(); layout(); snap(true);
  });

  const check = () => { if (wide()) { enable(); layout(); snap(false); } else disable(); };
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(check, 120); });
  // o texto do Sobre é digitado aos poucos: mantém a janela alinhada ao seu espaço
  new ResizeObserver(() => { if (on && !drag) snap(false); }).observe(text);
  check();
})();
