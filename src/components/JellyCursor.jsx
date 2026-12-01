import { useEffect, useRef } from 'react';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function JellyCursor() {
  const jellyRef = useRef(null);
  const tentRef = useRef(null);
  const rootRef = useRef(document.documentElement);

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const jelly = jellyRef.current;
    const tent = tentRef.current;
    const root = rootRef.current;
    const dots = [];

    if (!reduce) {
      for (let i = 0; i < 5; i++) {
        const el = document.createElement('span');
        el.className = 'trail';
        el.style.setProperty('--s', 7 - i * 1.1 + 'px');
        el.style.setProperty('--o', (0.75 - i * 0.13).toFixed(2));
        document.body.appendChild(el);
        dots.push({ el, x: -100, y: -100 });
      }
    }

    let tx = -100,
      ty = -100,
      x = -100,
      y = -100,
      started = false,
      raf = 0;

    function onPointerMove(e) {
      if (e.pointerType === 'touch') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!started) {
        started = true;
        x = tx - 22;
        y = ty - 23;
        dots.forEach((d) => {
          d.x = x;
          d.y = y + 30;
        });
      }
      jelly.classList.add('on');
      dots.forEach((d) => d.el.classList.add('on'));
    }
    function onMouseLeave() {
      jelly.classList.remove('on');
      dots.forEach((d) => d.el.classList.remove('on'));
    }
    function onPointerOver(e) {
      const t = e.target.closest ? e.target.closest('[data-cursor], a, button') : null;
      const kind = t ? (t.getAttribute('data-cursor') === 'card' ? 'card' : 'link') : '';
      jelly.classList.toggle('is-card', kind === 'card');
      jelly.classList.toggle('is-link', kind === 'link');
    }
    function onPointerDown(e) {
      if (e.pointerType === 'touch' || reduce) return;
      const r = document.createElement('span');
      r.className = 'ripple';
      r.style.left = e.clientX + 'px';
      r.style.top = e.clientY + 'px';
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 900);
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('pointerover', onPointerOver);
    window.addEventListener('pointerdown', onPointerDown);

    function frame() {
      const k = reduce ? 1 : 0.14;
      const px = x;
      x += (tx - 22 - x) * k;
      y += (ty - 23 - y) * k;
      const vx = x - px;
      const tilt = reduce ? 0 : clamp(vx * 2.2, -28, 28);
      jelly.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + tilt.toFixed(1) + 'deg)';
      if (!reduce) {
        const speed = Math.hypot(vx, 0) + Math.abs(ty - 23 - y) * 0.02;
        tent.style.transform = 'scaleY(' + (1 + Math.min(speed / 18, 0.55)).toFixed(3) + ')';
        let px2 = x,
          py2 = y + 30;
        dots.forEach((d) => {
          d.x += (px2 - d.x) * 0.28;
          d.y += (py2 - d.y) * 0.28;
          d.el.style.transform = 'translate3d(' + d.x.toFixed(1) + 'px,' + d.y.toFixed(1) + 'px,0)';
          px2 = d.x;
          py2 = d.y + 8;
        });
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('pointerdown', onPointerDown);
      cancelAnimationFrame(raf);
      dots.forEach((d) => d.el.remove());
    };
  }, []);

  return (
    <div id="jelly" className="jelly" aria-hidden="true" ref={jellyRef}>
      <div className="jelly-inner">
        <svg viewBox="0 0 40 60" width="40" height="60">
          <defs>
            <radialGradient id="jbell" cx="38%" cy="28%" r="80%">
              <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
              <stop offset=".5" stopColor="#d4e9ff" stopOpacity=".6" />
              <stop offset="1" stopColor="#78b0ec" stopOpacity=".42" />
            </radialGradient>
          </defs>
          <g className="tent" ref={tentRef}>
            <path className="t t1" d="M12 24 C9 32 15 38 11 50" />
            <path className="t t2" d="M18 25 C16 34 22 40 18 56" />
            <path className="t t3" d="M24 25 C27 34 21 41 25 54" />
            <path className="t t4" d="M30 24 C32 31 27 37 31 47" />
          </g>
          <path
            d="M5 24 C5 10 12 3 20 3 C28 3 35 10 35 24 C32 27 28 25 25 27 C22 28 18 28 15 27 C12 25 8 27 5 24Z"
            fill="url(#jbell)"
            stroke="rgba(76,134,205,.6)"
            strokeWidth="1"
          />
          <ellipse cx="15" cy="11" rx="6.5" ry="3" fill="#fff" fillOpacity=".75" transform="rotate(-22 15 11)" />
        </svg>
      </div>
    </div>
  );
}
