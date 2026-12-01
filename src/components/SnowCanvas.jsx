import { useEffect, useRef } from 'react';

/* 깊이가 깊어질수록 더 많이 보이는 바다 먼지(marine snow) */
export default function SnowCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cv = canvasRef.current;
    if (reduce || !cv || !cv.getContext) return;

    const ctx = cv.getContext('2d');
    const ps = [];
    let W = 0,
      H = 0;
    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ps.length = 0;
      for (let i = 0; i < 70; i++)
        ps.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.8 + 0.6,
          vy: Math.random() * 0.25 + 0.08,
          ph: Math.random() * 6.28,
          a: Math.random() * 0.5 + 0.3,
        });
    }
    size();
    window.addEventListener('resize', size);
    ctx.fillStyle = '#cfe6ff';

    let raf = 0;
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      const k = window.__deep || 0;
      if (k > 0.02) {
        for (let i = 0; i < ps.length; i++) {
          const p = ps[i];
          p.y += p.vy;
          p.x += Math.sin(t / 2600 + p.ph) * 0.12;
          if (p.y > H + 4) {
            p.y = -4;
            p.x = Math.random() * W;
          }
          ctx.globalAlpha = p.a * k * 0.7;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, 6.283);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', size);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas id="snow" ref={canvasRef} aria-hidden="true" />;
}
