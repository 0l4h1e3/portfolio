import { useEffect, useRef, useState } from 'react';
import { PLANS } from '../data/plans';
import { initCoverflow } from '../utils/coverflow';

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function PlanModal() {
  const [planKey, setPlanKey] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(true);

  const modalRef = useRef(null);
  const dialogRef = useRef(null);
  const scrollerRef = useRef(null);
  const docRef = useRef(null);
  const navListRef = useRef(null);
  const progRef = useRef(null);
  const triggerRef = useRef(null);
  const closeTimerRef = useRef(0);
  const isOpenRef = useRef(false);

  const plan = planKey ? PLANS[planKey] : null;

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  /* 어디서든 [data-plan] 버튼을 누르면 열림 (main.js의 Works 패널 "기획안 보기" 버튼 포함) */
  useEffect(() => {
    function onDocClick(e) {
      const b = e.target.closest ? e.target.closest('[data-plan]') : null;
      if (!b || !PLANS[b.getAttribute('data-plan')]) return;
      if (isOpenRef.current) return;
      triggerRef.current = b;
      setPlanKey(b.getAttribute('data-plan'));
      setHidden(false);
    }
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  function close() {
    if (!isOpenRef.current) return;
    isOpenRef.current = false;
    setIsOpen(false);
    const root = document.documentElement;
    const done = () => {
      setHidden(true);
      root.style.overflow = '';
      root.style.paddingRight = '';
      const trigger = triggerRef.current;
      if (trigger && document.contains(trigger)) trigger.focus();
      triggerRef.current = null;
    };
    if (reduceMotion()) done();
    else closeTimerRef.current = setTimeout(done, 280);
  }

  function goTo(id) {
    const scroller = scrollerRef.current;
    const el = docRef.current?.querySelector('[data-sec="' + id + '"]');
    if (!scroller || !el) return;
    const top = scroller.scrollTop + el.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
    scroller.scrollTo({ top, behavior: reduceMotion() ? 'auto' : 'smooth' });
  }

  function spy() {
    const scroller = scrollerRef.current;
    const doc = docRef.current;
    const navList = navListRef.current;
    const prog = progRef.current;
    if (!scroller || !doc || !navList || !prog) return;
    const secs = Array.prototype.slice.call(doc.querySelectorAll('.pl-sec'));
    const links = Array.prototype.slice.call(navList.querySelectorAll('a'));
    const base = scroller.getBoundingClientRect().top;
    let cur = secs.length ? secs[0].getAttribute('data-sec') : '';
    secs.forEach((s) => {
      if (s.getBoundingClientRect().top - base <= 140) cur = s.getAttribute('data-sec');
    });
    const atEnd = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
    if (atEnd && secs.length) cur = secs[secs.length - 1].getAttribute('data-sec');
    links.forEach((a) => {
      const on = a.getAttribute('data-go') === cur;
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
      if (on && matchMedia('(max-width: 900px)').matches) {
        const nav = a.closest('.plan-nav');
        nav.scrollLeft = a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2;
      }
    });
    const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
    prog.style.width = Math.min(100, (scroller.scrollTop / max) * 100) + '%';
  }

  /* 열렸을 때: 스크롤 잠금, 커버플로우 초기화, 포커스, 스크롤 스파이/키보드 바인딩 */
  useEffect(() => {
    if (hidden || !plan) return;
    clearTimeout(closeTimerRef.current);
    const root = document.documentElement;
    const sbw = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    if (sbw > 0) root.style.paddingRight = sbw + 'px';

    const scroller = scrollerRef.current;
    const doc = docRef.current;
    scroller.scrollTop = 0;

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        spy();
      });
    }
    scroller.addEventListener('scroll', onScroll, { passive: true });

    function onKey(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab') return;
      const dialog = dialogRef.current;
      const f = Array.prototype.filter.call(
        dialog.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])'),
        (node) => node.offsetParent !== null,
      );
      if (!f.length) return;
      const first = f[0],
        last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    const modal = modalRef.current;
    modal.addEventListener('keydown', onKey);

    /* 이미지가 없으면 안내 상자로 대체 (error는 버블링하지 않으므로 캡처로 받음) */
    function onImgError(e) {
      const im = e.target;
      if (!im || im.tagName !== 'IMG') return;
      const f = im.closest('.pl-fig, .cf-card');
      if (!f) return;
      const src = im.getAttribute('src');
      f.innerHTML = '<div class="pl-ph">이미지를 넣어 주세요<br>' + src + '</div>';
    }
    modal.addEventListener('error', onImgError, true);

    const raf = requestAnimationFrame(() => {
      setIsOpen(true);
      dialogRef.current?.focus();
      doc.querySelectorAll('.pl-cf').forEach((el) => initCoverflow(el, reduceMotion()));
      spy();
    });

    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      modal.removeEventListener('keydown', onKey);
      modal.removeEventListener('error', onImgError, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hidden, plan]);

  if (!plan) {
    /* 아직 한 번도 열리지 않았으면 DOM을 만들지 않음 (버튼 클릭 리스너만 대기) */
    return null;
  }

  return (
    <div className={'plan' + (isOpen ? ' is-open' : '')} id="plan" hidden={hidden} ref={modalRef}>
      <div className="plan-backdrop" onClick={close} />
      <div
        className="plan-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="planTitle"
        tabIndex={-1}
        ref={dialogRef}
      >
        <header className="plan-top">
          <div>
            <p className="plan-kicker">기획안 · UI/UX</p>
            <h2 id="planTitle">{plan.title}</h2>
          </div>
          <button className="plan-x" type="button" aria-label="기획안 닫기" onClick={close}>
            ×
          </button>
          <span className="plan-prog" aria-hidden="true" ref={progRef} />
        </header>
        <div className="plan-body">
          <nav className="plan-nav" aria-label="기획안 목차">
            <ol ref={navListRef}>
              {plan.sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={'#pl-' + s.id}
                    data-go={s.id}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(s.id);
                    }}
                  >
                    <i>{String(i + 1).padStart(2, '0')}</i>
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="plan-scroll" ref={scrollerRef}>
            <article className="plan-doc" ref={docRef}>
              {plan.sections.map((s) => (
                <section
                  key={s.id}
                  className="pl-sec"
                  id={'pl-' + s.id}
                  data-sec={s.id}
                  dangerouslySetInnerHTML={{ __html: s.html }}
                />
              ))}
              <p className="pl-end">— {plan.title} 기획안 끝 —</p>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
