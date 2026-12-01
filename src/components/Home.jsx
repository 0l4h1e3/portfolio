import { useRef } from 'react';
import { useBubbleHover } from '../hooks/useBubbleHover';

const BUBBLES = [
  { s: '64px', left: '-5%', top: '7%' },
  { s: '34px', left: '2%', top: '34%', dl: '-2s' },
  { s: '22px', left: '-2%', top: '58%', dl: '-4s' },
  { s: '72px', left: '6%', bottom: '2%', dl: '-1s' },
  { s: '26px', right: '6%', top: '12%', dl: '-3s' },
  { s: '18px', right: '-1%', top: '36%', dl: '-5s' },
  { s: '78px', right: '-4%', bottom: '0', dl: '-2.5s' },
  { s: '20px', right: '20%', bottom: '-3%', dl: '-6s' },
];

export default function Home() {
  const homeRef = useRef(null);
  useBubbleHover(homeRef);

  return (
    <section id="home" className="sec home" ref={homeRef}>
      <div className="wrap">
        <div className="inner">
          <div className="home-grid">
            <div className="id-col">
              <p className="eyebrow">0–200m · 표층</p>
              <h1 className="name" aria-label="Lee Ha Eun">
                <span>Lee</span>
                <span>Ha</span>
                <span>Eun</span>
              </h1>
              <p className="role">UI / UX 디자이너</p>
            </div>
            <figure className="bubble">
              <div className="photo">
                <img src="/portfolio/img/profile.png" alt="이하은 프로필 사진" />
              </div>
              {BUBBLES.map((b, i) => (
                <i
                  key={i}
                  className="b"
                  style={{
                    '--s': b.s,
                    left: b.left,
                    right: b.right,
                    top: b.top,
                    bottom: b.bottom,
                    '--dl': b.dl,
                  }}
                />
              ))}
            </figure>
            <div className="statement">
              <p className="serif-line">Drifting, Yet Defined.</p>
              <p className="tagline">
                <span>유연하지만</span>
                <span>중심이 있는</span>
                <span>디자인을 설계합니다.</span>
              </p>
              <p className="sub">
                작은 디테일까지 파악하여 세심한 손길을 거쳐, 클라이언트가 만족스러운 경험을 할 수 있도록 돕습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
