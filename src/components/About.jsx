const SKILLS = [
  ['figma-original.svg', 'Figma'],
  ['photoshop-original.svg', 'Photoshop'],
  ['illustrator.svg', 'Illustrator'],
  ['html5-original.svg', 'HTML5'],
  ['css3-original.svg', 'CSS3'],
  ['react-original.svg', 'React'],
  ['bootstrap-original.svg', 'Bootstrap'],
  ['jquery-original.svg', 'jQuery'],
  ['javascript-original.svg', 'JavaScript'],
  ['github-original.svg', 'GitHub'],
];

export default function About() {
  return (
    <section id="about" className="sec about">
      <div className="wrap">
        <div className="inner">
          <header className="sec-head">
            <p className="eyebrow">200-1,000m · 중층</p>
            <h2>About Me</h2>
          </header>
          <div className="about-grid">
            <div className="about-intro">
              <p className="about-copy">
                화면을 처음 마주한 사람이 어디를 보고 무엇을 눌러야 하는지 막힘없이 알 수 있도록, 정보의 위계를 먼저
                세웁니다. 그다음 간격과 정렬, 상태 변화 같은 작은 디테일까지 확인하며 완성도를 높입니다.
              </p>
              <dl className="facts">
                <dt>Role</dt>
                <dd>UX/UI Designer</dd>
                <dt>Email</dt>
                <dd>prettlee04@naver.com</dd>
                <dt>Phone</dt>
                <dd>010-9916-2385</dd>
              </dl>
              <div className="skills">
                <h3>Skill</h3>
                <div className="skill-icons">
                  {SKILLS.map(([file, label]) => (
                    <img key={file} src={'/portfolio/img/' + file} alt={label} />
                  ))}
                </div>
              </div>
            </div>
            <div className="about-body">
              <div className="about-introduction">
                <section className="timeline-block">
                  <h3>Training</h3>
                  <p>
                    2026.07-2026.12 <strong>생성형 AI &amp; API를 활용한 웹 프론트엔드 개발 과정 수료</strong>
                  </p>
                  <ul>
                    <li>기획 → 디자인 → 개발 전 단계를 개인 프로젝트로 수행</li>
                    <li>구조 간 연결성을 이해하고 디자인과 개발을 함께 고려하는 관점 습득</li>
                  </ul>
                </section>
                <section className="timeline-block">
                  <h3>Experience</h3>
                  <p>
                    2024.04-2024.11 <strong>금천장애인종합복지관 (현장중심직업훈련 훈련지원인)</strong>
                  </p>
                  <ul>
                    <li>중증장애인 직업재활사업 8개 전 과정을 수행하며 상담 기반으로 대상자의 욕구와 문제 맥락 파악</li>
                    <li>서비스 제공계획 수립 및 관련 서류 작성·정리</li>
                    <li>담당 프로그램 운영, 연대형 행사 TF팀에서 판촉물 제작·디자인 참여</li>
                  </ul>
                </section>
                <section className="timeline-block">
                  <h3>Education</h3>
                  <p>
                    2022.03-2024.02 <strong>대림대학교 사회복지학과</strong>
                  </p>
                  <ul>
                    <li>사용자(클라이언트)의 상황을 이해하고 문제를 파악하는 관점 학습</li>
                  </ul>
                </section>
                <section className="timeline-block">
                  <h3>License</h3>
                  <p>
                    <strong>사회복지사 2급</strong>
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
