import { useEffect } from 'react';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* 스크롤 위치에 따라 좌측 수심 눈금자·해저 수치·네비 활성 상태·맨 위로 버튼을 갱신
   - id="home|about|work|contact" 섹션, id="track|mark|fill|depth|zone|depth2|zone2|topButton",
     ".nav a[data-t]" 가 문서에 존재해야 합니다. */
export function useOceanScroll() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ids = ['home', 'about', 'work', 'contact'];
    const S = {};
    ids.forEach((id) => {
      S[id] = document.getElementById(id);
    });
    if (!S.home || !S.about || !S.work || !S.contact) return;

    const track = document.getElementById('track');
    const mark = document.getElementById('mark');
    const fill = document.getElementById('fill');
    const d1 = document.getElementById('depth');
    const z1 = document.getElementById('zone');
    const d2 = document.getElementById('depth2');
    const z2 = document.getElementById('zone2');
    const navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
    const topButton = document.getElementById('topButton');
    if (!track || !mark || !fill || !topButton) return;

    let T = {},
      A = [],
      last = 0,
      dir = 1,
      active = '',
      ticking = false;
    window.__deep = 0;

    function measure() {
      ids.forEach((id) => {
        T[id] = S[id].getBoundingClientRect().top + window.scrollY;
      });
      const workBottom = T.work + S.work.offsetHeight;
      const contactBottom = T.contact + S.contact.offsetHeight;
      A = [
        [T.home, 0],
        [T.about, 200],
        [T.work, 2000],
        [workBottom, 4000],
        [T.contact, 1000],
        [contactBottom, 0],
      ];
    }
    function depthAt(y) {
      for (let i = 0; i < A.length - 1; i++) {
        if (y <= A[i + 1][0]) {
          const a = A[i],
            b = A[i + 1];
          const t = b[0] > a[0] ? clamp((y - a[0]) / (b[0] - a[0]), 0, 1) : 0;
          return a[1] + (b[1] - a[1]) * t;
        }
      }
      return 0;
    }
    function activeId() {
      const sy = window.scrollY,
        H = window.innerHeight;
      if (sy + H >= document.documentElement.scrollHeight - 4) return 'contact';
      const cy = sy + H * 0.4;
      let cur = 'home';
      ids.forEach((id) => {
        if (cy >= T[id]) cur = id;
      });
      return cur;
    }
    function update() {
      const sy = window.scrollY,
        H = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - H);
      const p = clamp(sy / max, 0, 1);
      const d = depthAt(sy + p * H);
      if (d > last + 0.5) dir = 1;
      else if (d < last - 0.5) dir = -1;
      last = d;
      const pct = clamp(d / 4000, 0, 1) * 100;
      mark.style.top = pct + '%';
      fill.style.height = pct + '%';
      const txt = (Math.round(d / 10) * 10).toLocaleString('en-US') + 'm';
      const arrow = d < 5 ? '' : dir < 0 ? '↑ ' : '↓ ';
      const zone = arrow + (d < 200 ? '표층' : d < 1000 ? '중층' : '심해');
      if (d1) d1.textContent = txt;
      if (d2) d2.textContent = txt;
      if (z1) z1.textContent = zone;
      if (z2) z2.textContent = zone;
      topButton.classList.toggle('is-visible', sy >= 300);
      window.__deep = clamp((d - 900) / 1800, 0, 1);
      const a = activeId();
      if (a !== active) {
        active = a;
        navLinks.forEach((l) => {
          if (l.getAttribute('data-t') === a) l.setAttribute('aria-current', 'location');
          else l.removeAttribute('aria-current');
        });
      }
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    }
    function remeasure() {
      measure();
      update();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', remeasure);
    window.addEventListener('load', remeasure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
    remeasure();

    /* Works 탭 전환 등으로 섹션 높이가 바뀌면 다시 측정 */
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(remeasure) : null;
    ro?.observe(document.body);

    function onTopClick() {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
    topButton.addEventListener('click', onTopClick);

    function onNavClick(e) {
      e.preventDefault();
      const el = document.getElementById(this.getAttribute('data-t'));
      if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: this.id === 'contact' ? 'end' : 'start' });
    }
    navLinks.forEach((l) => l.addEventListener('click', onNavClick));

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', remeasure);
      window.removeEventListener('load', remeasure);
      ro?.disconnect();
      topButton.removeEventListener('click', onTopClick);
      navLinks.forEach((l) => l.removeEventListener('click', onNavClick));
    };
  }, []);
}
