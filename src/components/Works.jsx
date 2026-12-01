import { useEffect, useRef, useState } from 'react';
import { ICON_SRC, LABEL, PROJECTS, wireSvgInner } from '../data/projects';

const CATS = [
  ['html', 'HTML/CSS'],
  ['jquery', 'jQuery'],
  ['react', 'React'],
  ['branding', 'Branding'],
];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function ScreenView({ screen }) {
  const [label, kind, src] = screen;
  const alt = label + ' 화면';
  const screenRef = useRef(null);
  const imgRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src, kind]);

  useEffect(() => {
    const el = screenRef.current;
    function clearPan() {
      if (!el) return;
      el.classList.remove('is-pan');
      el.style.removeProperty('--pan-distance');
      el.style.removeProperty('--pan-duration');
    }
    function updatePan() {
      const img = imgRef.current;
      if (!el || !img || !img.complete || !img.naturalWidth) {
        clearPan();
        return;
      }
      clearPan();
      el.classList.add('is-pan');
      const overflow = img.getBoundingClientRect().height - el.clientHeight;
      if (overflow <= 24) {
        clearPan();
        return;
      }
      el.style.setProperty('--pan-distance', '-' + Math.ceil(overflow) + 'px');
      el.style.setProperty('--pan-duration', clamp(overflow / 70, 12, 40) + 's');
    }
    clearPan();
    const img = imgRef.current;
    if (!failed && img) {
      if (img.complete) requestAnimationFrame(updatePan);
      else img.addEventListener('load', updatePan, { once: true });
    }
    window.addEventListener('resize', updatePan);
    return () => {
      window.removeEventListener('resize', updatePan);
      img?.removeEventListener('load', updatePan);
    };
  }, [src, kind, failed]);

  return (
    <div className="screen" aria-live="polite" ref={screenRef}>
      {src && !failed ? (
        <img ref={imgRef} src={src} alt={alt} onError={() => setFailed(true)} />
      ) : (
        <svg
          viewBox="0 0 320 200"
          role="img"
          aria-label={alt + ' 시안'}
          dangerouslySetInnerHTML={{ __html: wireSvgInner(kind) }}
        />
      )}
    </div>
  );
}

function Panel({ project }) {
  const panelScrollRef = useRef(null);

  useEffect(() => {
    if (panelScrollRef.current) panelScrollRef.current.scrollTop = 0;
  }, [project]);

  const total = project.period.reduce((a, r) => a + (parseInt(r[1], 10) || 0), 0);
  const hasLinks = !!project.links;
  const siteHref = project.links?.site;
  const repoHref = project.links?.repo;

  return (
    <article className="panel" data-cursor="card">
      <div className="panel-scroll" aria-live="polite" tabIndex={0} ref={panelScrollRef}>
        <div>
          <div className="p-meta">
            <span className="tag">{LABEL[project.cat]}</span>
            {project.sample ? <span className="sample">예시</span> : null}
          </div>
          <h3 className="p-title">{project.title}</h3>
          <p className="p-sum">{project.summary}</p>
        </div>

        <section className="blk">
          <div className="blk-head tight">
            <h4>Tech Stack</h4>
            <ul className="stack">
              {project.stack.map((t) => (
                <li key={t} title={t}>
                  <span className="sr">{t}</span>
                  <img src={ICON_SRC[t]} alt="" loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="blk">
          <div className="blk-head">
            <h4>Period</h4>
            <span className="total">총 {total}일</span>
          </div>
          <ul className="period">
            {project.period.map((r, i) => (
              <li key={i}>
                <span className="when">
                  {r[0]}({r[1]})
                </span>
                <i className="lead" aria-hidden="true" />
                <span className="what">{r[2]}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="blk">
          <div className="blk-head tight">
            <h4>My Role</h4>
            <b className="share">{project.share}%</b>
          </div>
          <div className="rolebar" role="img" aria-label={'기여도 ' + project.share + '%'}>
            <i style={{ '--w': project.share + '%' }} />
          </div>
          <p className="parts">{project.parts}</p>
        </section>

        <section className="blk">
          <h4>주요기능</h4>
          <ol className="feat">
            {project.features.map((f, i) => (
              <li key={i}>{Array.isArray(f) ? f.join(',') : f}</li>
            ))}
          </ol>
        </section>

        <section className="blk">
          <h4>제작과정</h4>
          <div className="proc">
            {project.process.map((x, i) => (
              <div key={i}>
                <h5>{x[0]}</h5>
                <p>{x[1]}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="panel-foot" hidden={!hasLinks}>
        {hasLinks ? (
          <>
            {siteHref ? (
              <a className="btn primary" href={siteHref} target="_blank" rel="noopener noreferrer">
                사이트 보기
              </a>
            ) : (
              <span className="btn primary" aria-disabled="true">
                사이트 보기
              </span>
            )}
            {project.plan ? (
              <button className="btn" type="button" data-plan={project.plan}>
                기획안 보기
              </button>
            ) : null}
            {project.cat === 'react' ? (
              repoHref ? (
                <a className="btn" href={repoHref} target="_blank" rel="noopener noreferrer">
                  <img src="/portfolio/img/github-original.svg" alt="" width="16" height="16" />
                  GitHub
                </a>
              ) : (
                <span className="btn" aria-disabled="true">
                  <img src="/portfolio/img/github-original.svg" alt="" width="16" height="16" />
                  GitHub
                </span>
              )
            ) : null}
          </>
        ) : null}
      </div>
    </article>
  );
}

export default function Works() {
  const [cat, setCat] = useState('html');
  const [pi, setPi] = useState(0);
  const [si, setSi] = useState(0);

  const list = PROJECTS.filter((p) => p.cat === cat);
  const projectIndex = pi < list.length ? pi : 0;
  const project = list[projectIndex];
  const screenIndex = si < project.screens.length ? si : 0;

  function selectCat(nextCat) {
    if (nextCat === cat) return;
    setCat(nextCat);
    setPi(0);
    setSi(0);
  }

  function selectPi(i, e) {
    setPi(i);
    setSi(0);
    e?.currentTarget?.focus();
  }

  function cycleScreen(dir) {
    const n = project.screens.length;
    setSi((screenIndex + dir + n) % n);
  }

  return (
    <section id="work" className="sec work">
      <div className="wrap">
        <div className="inner">
          <header className="sec-head">
            <p className="eyebrow">2,000-4,000m · 심해</p>
            <h2>Works</h2>
          </header>

          <div className="tabs" role="tablist" aria-label="작업 카테고리">
            {CATS.map(([key, label]) => (
              <button
                key={key}
                className="tab"
                type="button"
                role="tab"
                data-cat={key}
                aria-selected={cat === key}
                onClick={() => selectCat(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="switch" role="group" aria-label="프로젝트 선택" hidden={list.length < 2}>
            {list.map((p, i) => (
              <button
                key={p.title + i}
                className="sw"
                type="button"
                aria-pressed={i === projectIndex}
                onClick={(e) => selectPi(i, e)}
              >
                {p.title}
              </button>
            ))}
          </div>

          <div className="showcase">
            <div className="stage">
              <div className="laptop">
                <div className="lid">
                  <ScreenView screen={project.screens[screenIndex]} />
                  <button className="arrow prev" type="button" aria-label="이전 화면" onClick={() => cycleScreen(-1)}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
                      <path d="M201.4 297.4C188.9 309.9 188.9 330.2 201.4 342.7L361.4 502.7C373.9 515.2 394.2 515.2 406.7 502.7C419.2 490.2 419.2 469.9 406.7 457.4L269.3 320L406.6 182.6C419.1 170.1 419.1 149.8 406.6 137.3C394.1 124.8 373.8 124.8 361.3 137.3L201.3 297.3z" />
                    </svg>
                  </button>
                  <button className="arrow next" type="button" aria-label="다음 화면" onClick={() => cycleScreen(1)}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
                      <path d="M439.1 297.4C451.6 309.9 451.6 330.2 439.1 342.7L279.1 502.7C266.6 515.2 246.3 515.2 233.8 502.7C221.3 490.2 221.3 469.9 233.8 457.4L371.2 320L233.9 182.6C221.4 170.1 221.4 149.8 233.9 137.3C246.4 124.8 266.7 124.8 279.2 137.3L439.2 297.3z" />
                    </svg>
                  </button>
                </div>
                <div className="base" aria-hidden="true" />
              </div>
              <div className="shots" role="group" aria-label="화면 선택">
                {project.screens.map((s, i) => (
                  <button
                    key={s[0]}
                    className="shot"
                    type="button"
                    aria-pressed={i === screenIndex}
                    onClick={() => setSi(i)}
                  >
                    {s[0]}
                  </button>
                ))}
              </div>
            </div>
            <div className="panel-wrap">
              <Panel project={project} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
