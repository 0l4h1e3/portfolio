import { useEffect } from 'react';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* Home: 물방울과 양옆 텍스트가 마우스에 반응해 상하좌우로 살짝 움직임 */
export function useBubbleHover(homeRef) {
  useEffect(() => {
    const home = homeRef.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const figure = home ? home.querySelector('.bubble') : null;
    if (!home || !figure || reduce || !matchMedia('(pointer: fine)').matches) return;

    const RADIUS = 220; // 마우스 영향 반경(px)
    const PUSH = 26; // 가까운 물방울이 밀려나는 최대 거리(px)
    const FRAME = 6; // 큰 물방울 프레임 이미지가 움직이는 최대 거리(px), 0이면 고정
    const TEXT = 12; // 양옆 텍스트가 마우스 쪽으로 따라 움직이는 최대 거리(px), 0이면 고정
    const EASE = 0.12; // 클수록 빨리 따라가고, 작을수록 부드럽게 움직임

    const bubbles = Array.prototype.map.call(figure.querySelectorAll('.b'), (el) => ({
      el,
      cx: 0,
      cy: 0,
      size: 0,
      x: 0,
      y: 0,
    }));
    const texts = [];
    home.querySelectorAll('.id-col, .statement').forEach((col) => {
      const kids = Array.prototype.slice.call(col.children);
      kids.forEach((el, i) => {
        texts.push({ el, d: 1 - (i / Math.max(kids.length, 1)) * 0.5, x: 0, y: 0 });
      });
    });

    let mx = null,
      my = null,
      raf = 0,
      fx = 0,
      fy = 0;

    function measure() {
      bubbles.forEach((b) => {
        b.size = b.el.offsetWidth;
        b.cx = b.el.offsetLeft + b.size / 2;
        b.cy = b.el.offsetTop + b.el.offsetHeight / 2;
      });
    }

    function tick() {
      raf = 0;
      const fr = figure.getBoundingClientRect();
      let busy = false;

      bubbles.forEach((b) => {
        let tx = 0,
          ty = 0;
        if (mx !== null) {
          const dx = fr.left + b.cx - mx;
          const dy = fr.top + b.cy - my;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < RADIUS) {
            const power = Math.pow(1 - dist / RADIUS, 1.5) * PUSH * clamp(1.25 - b.size / 130, 0.5, 1.1);
            tx = (dx / dist) * power;
            ty = (dy / dist) * power;
          }
        }
        b.x += (tx - b.x) * EASE;
        b.y += (ty - b.y) * EASE;
        if (Math.abs(b.x - tx) < 0.05 && Math.abs(b.y - ty) < 0.05) {
          b.x = tx;
          b.y = ty;
        } else busy = true;
        b.el.style.translate = b.x.toFixed(2) + 'px ' + b.y.toFixed(2) + 'px';
      });

      let ftx = 0,
        fty = 0;
      if (mx !== null) {
        ftx = -clamp((mx - (fr.left + fr.width / 2)) / (fr.width / 2), -1, 1) * FRAME;
        fty = -clamp((my - (fr.top + fr.height / 2)) / (fr.height / 2), -1, 1) * FRAME;
      }
      fx += (ftx - fx) * EASE;
      fy += (fty - fy) * EASE;
      if (Math.abs(fx - ftx) < 0.05 && Math.abs(fy - fty) < 0.05) {
        fx = ftx;
        fy = fty;
      } else busy = true;

      const hr = home.getBoundingClientRect();
      const nx = mx === null ? 0 : clamp((mx - (hr.left + hr.width / 2)) / (hr.width / 2), -1, 1);
      const ny = mx === null ? 0 : clamp((my - (hr.top + hr.height / 2)) / (hr.height / 2), -1, 1);
      texts.forEach((t) => {
        const ttx = nx * TEXT * t.d;
        const tty = ny * TEXT * t.d;
        t.x += (ttx - t.x) * EASE;
        t.y += (tty - t.y) * EASE;
        if (Math.abs(t.x - ttx) < 0.05 && Math.abs(t.y - tty) < 0.05) {
          t.x = ttx;
          t.y = tty;
        } else busy = true;
        t.el.style.translate = t.x.toFixed(2) + 'px ' + t.y.toFixed(2) + 'px';
      });

      figure.style.setProperty('--fx', fx.toFixed(2) + 'px');
      figure.style.setProperty('--fy', fy.toFixed(2) + 'px');

      if (busy) raf = requestAnimationFrame(tick);
    }

    function kick() {
      if (!raf) raf = requestAnimationFrame(tick);
    }

    function onPointerMove(e) {
      if (e.pointerType === 'touch') return;
      mx = e.clientX;
      my = e.clientY;
      kick();
    }
    function onPointerLeave() {
      mx = null;
      my = null;
      kick();
    }

    home.addEventListener('pointermove', onPointerMove, { passive: true });
    home.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    measure();

    return () => {
      home.removeEventListener('pointermove', onPointerMove);
      home.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [homeRef]);
}
