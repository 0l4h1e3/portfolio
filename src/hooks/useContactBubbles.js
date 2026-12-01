import { useEffect } from 'react';

/* Contact: 바닷속 바닥에서 작은 거품이 보글보글 올라옴 */
export function useContactBubbles(sectionRef) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const MAX = 14; // 화면에 동시에 떠 있는 최대 거품 수
    const SIZE = [6, 22]; // 거품 크기 범위(px)
    const DUR = [6, 11]; // 올라가는 데 걸리는 시간 범위(초)
    const GAP = [500, 1500]; // 다음 거품이 나오기까지의 텀 범위(ms)
    const SWAY = 24; // 좌우로 흔들리는 최대 폭(px)

    const rand = (a, b) => Math.random() * (b - a) + a;

    const layer = document.createElement('div');
    layer.className = 'bubbles';
    layer.setAttribute('aria-hidden', 'true');
    section.appendChild(layer);

    function spawn() {
      if (layer.childElementCount >= MAX) return;
      const b = document.createElement('i');
      b.className = 'rise';
      b.style.setProperty('--s', rand(SIZE[0], SIZE[1]).toFixed(1) + 'px');
      b.style.setProperty('--x', rand(4, 96).toFixed(1) + '%');
      b.style.setProperty('--d', rand(DUR[0], DUR[1]).toFixed(1) + 's');
      b.style.setProperty('--sway', rand(-SWAY, SWAY).toFixed(1) + 'px');
      b.style.setProperty('--h', section.offsetHeight + 'px');
      b.addEventListener('animationend', () => b.remove(), { once: true });
      layer.appendChild(b);
    }

    let timer = 0;
    function loop() {
      const count = Math.random() < 0.3 ? Math.ceil(rand(2, 3.99)) : 1;
      for (let i = 0; i < count; i++) setTimeout(spawn, i * rand(80, 220));
      timer = setTimeout(loop, rand(GAP[0], GAP[1]));
    }
    function start() {
      if (!timer) loop();
    }
    function stop() {
      clearTimeout(timer);
      timer = 0;
    }

    const observer = new IntersectionObserver((entries) => (entries[0].isIntersecting ? start() : stop()), {
      threshold: 0.1,
    });
    observer.observe(section);

    function onVisibility() {
      if (document.hidden) stop();
    }
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      layer.remove();
    };
  }, [sectionRef]);
}
