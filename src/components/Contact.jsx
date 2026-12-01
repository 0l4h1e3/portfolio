import { useRef } from 'react';
import { useContactBubbles } from '../hooks/useContactBubbles';

export default function Contact() {
  const sectionRef = useRef(null);
  useContactBubbles(sectionRef);

  return (
    <section id="contact" className="sec contact" ref={sectionRef}>
      <div className="wrap">
        <div className="inner">
          <header className="sec-head">
            <p className="eyebrow">1,000-0m · 수면으로</p>
            <h2>Contact Me</h2>
          </header>
          <p className="contact-lead">더 넓은 바다를 함께 헤엄쳐나가요.</p>
          <p className="contact-sub">
            숨쉬는 듯 생생하고, 유동적인 흐름을 만들어나가고 있습니다.
            <br />
            새로운 프로젝트와 협업 제안은 언제나 환영입니다.
          </p>
          <div className="contact-name">
            <strong>이하은</strong>
            <span>Lee HaEun</span>
          </div>
          <address className="contact">
            <dl>
              <dt>Phone.</dt>
              <dd>
                <a href="tel:+821099162385">010-9916-2385</a>
              </dd>
              <dt>Email.</dt>
              <dd>
                <a href="mailto:prettlee04@naver.com">prettlee04@naver.com</a>
              </dd>
            </dl>
          </address>
          <div className="foot">
            <span>© 2026 Lee Ha Eun</span>
            <span>Surface · 0m</span>
          </div>
        </div>
      </div>
    </section>
  );
}
