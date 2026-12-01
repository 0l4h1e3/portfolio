const coverflowResizeObservers = new WeakMap();
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* "기획안 보기" 모달 속 Pages / 완성 화면 슬라이드(커버플로우) 동작 */
export function initCoverflow(root, reduce) {
  if (root.__cfInit) return;
  root.__cfInit = true;

  const stage = root.querySelector('.cf-stage');
  const cards = Array.prototype.slice.call(root.querySelectorAll('.cf-card'));
  const dots = Array.prototype.slice.call(root.querySelectorAll('.cf-dot'));
  const cap = root.querySelector('.cf-cap');
  const n = cards.length;
  if (!n) return;

  const fitCard = (card) => {
    const img = card.querySelector('img');
    if (!img || !img.naturalWidth || !img.naturalHeight) return;

    const maxHeight = parseFloat(window.getComputedStyle(card).maxHeight);
    const width = card.clientWidth;
    if (!width || !maxHeight) return;

    card.classList.toggle('is-tall', (img.naturalHeight / img.naturalWidth) * width > maxHeight);
  };
  const fitCards = () => cards.forEach(fitCard);

  cards.forEach((card) => {
    const img = card.querySelector('img');
    if (!img) return;
    if (img.complete) fitCard(card);
    else img.addEventListener('load', () => fitCard(card), { once: true });
  });

  if (typeof ResizeObserver !== 'undefined' && !coverflowResizeObservers.has(stage)) {
    const observer = new ResizeObserver(fitCards);
    observer.observe(stage);
    coverflowResizeObservers.set(stage, observer);
  }

  const SIDE = 62; // 양옆 첫 카드가 중앙에서 벌어지는 거리 (카드 너비의 %)
  const STEP = 16; // 그 뒤 카드들 사이 간격 (%)
  const ANGLE = 0; // 양옆 카드가 안쪽으로 기울어지는 각도(deg)
  const DEPTH = 120; // 양옆 카드가 뒤로 물러나는 깊이(px)
  const EASE = reduce ? 1 : 0.14; // 작을수록 부드럽고 느리게 따라옴
  const WHEEL_VERTICAL = true; // false면 가로 스크롤(트랙패드·Shift+휠)로만 넘김

  let pos = 0,
    target = 0,
    raf = 0,
    dragging = false,
    shown = -1;

  function render() {
    cards.forEach((c, i) => {
      const d = i - pos,
        a = Math.abs(d),
        s = d < 0 ? -1 : 1;
      const near = Math.min(a, 1),
        far = Math.max(a - 1, 0);
      const x = s * (near * SIDE + far * STEP);
      const z = -near * DEPTH - far * 40;
      const r = -s * near * ANGLE;
      const sc = 1 - Math.min(a, 3) * 0.06;
      c.style.transform =
        'translate(-50%,-50%) translateX(' +
        x.toFixed(2) +
        '%) translateZ(' +
        z.toFixed(1) +
        'px) rotateY(' +
        r.toFixed(2) +
        'deg) scale(' +
        sc.toFixed(3) +
        ')';
      c.style.zIndex = String(100 - Math.round(a * 10));
      c.style.opacity = String(clamp(3 - a, 0, 1));
      c.style.filter = 'brightness(' + (1 - near * 0.12).toFixed(3) + ')';
      c.style.visibility = a > 3 ? 'hidden' : 'visible';
    });
    const cur = Math.round(clamp(pos, 0, n - 1));
    if (cur !== shown) {
      shown = cur;
      dots.forEach((d, i) => {
        d.classList.toggle('is-on', i === cur);
        if (i === cur) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
      cap.textContent = cards[cur].getAttribute('data-label') + (n > 1 ? '  ' + (cur + 1) + ' / ' + n : '');
    }
  }

  function loop() {
    raf = 0;
    if (!dragging) pos += (target - pos) * EASE;
    if (!dragging && Math.abs(target - pos) < 0.001) pos = target;
    render();
    if (dragging || Math.abs(target - pos) > 0.001) raf = requestAnimationFrame(loop);
  }
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(loop);
  };
  const to = (i) => {
    target = clamp(Math.round(i), 0, n - 1);
    kick();
  };

  /* 버튼 · 점 */
  root.addEventListener('click', (e) => {
    const b = e.target.closest('.cf-btn');
    if (b) return to(target + (b.classList.contains('next') ? 1 : -1));
    const d = e.target.closest('.cf-dot');
    if (d) to(parseInt(d.getAttribute('data-idx'), 10));
  });

  /* 키보드 */
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      to(target - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      to(target + 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      to(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      to(n - 1);
    }
  });

  /* 클릭 드래그 · 터치 스와이프 */
  let sx = 0,
    startPos = 0,
    startIdx = 0,
    moved = 0,
    downCard = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.target.closest('.cf-btn')) return;
    dragging = true;
    moved = 0;
    sx = e.clientX;
    startPos = pos;
    startIdx = Math.round(clamp(pos, 0, n - 1));
    downCard = e.target.closest('.cf-card');
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('dragging');
    kick();
  });
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - sx;
    moved = Math.max(moved, Math.abs(dx));
    pos = clamp(startPos - dx / (stage.clientWidth * 0.3), -0.35, n - 0.65);
  });
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('dragging');
    const dx = e.clientX - sx;
    if (moved < 6) {
      to(downCard ? cards.indexOf(downCard) : Math.round(pos));
    } else {
      let t = Math.round(pos);
      if (t === startIdx && Math.abs(dx) > 40) t = startIdx + (dx < 0 ? 1 : -1);
      to(t);
    }
    kick();
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  /* 마우스 휠 */
  let acc = 0,
    lock = 0,
    last = 0;
  stage.addEventListener(
    'wheel',
    (e) => {
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!horiz && !WHEEL_VERTICAL) return;
      const delta = horiz ? e.deltaX : e.deltaY;
      const next = target + (delta > 0 ? 1 : -1);
      if (next < 0 || next > n - 1) return;
      e.preventDefault();
      const now = Date.now();
      if (now - last > 200) acc = 0;
      last = now;
      if (now < lock) return;
      acc += delta;
      if (Math.abs(acc) > 40) {
        to(next);
        acc = 0;
        lock = now + 380;
      }
    },
    { passive: false },
  );

  render();
}
