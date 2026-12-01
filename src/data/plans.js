const fig = (src, label, cls) =>
  '<figure class="pl-fig ' +
  (cls || '') +
  '"><img src="' +
  src +
  '" alt="' +
  label +
  '" loading="lazy">' +
  '<figcaption>' +
  label +
  '</figcaption></figure>';

const chip = (on) => (on ? '<span class="pl-sample">예시</span>' : '');

/* 커버플로우 슬라이드: shots = [["Main","/portfolio/img/a.png"], ["Detail","/portfolio/img/b.png"], ...] */
export const coverflow = (shots) =>
  '<div class="pl-cf" tabindex="0" role="group" aria-roledescription="carousel" aria-label="완성 화면 슬라이드">' +
  '<div class="cf-stage">' +
  shots
    .map(
      (s) =>
        '<figure class="cf-card" data-label="' +
        s[0] +
        '">' +
        '<img src="' +
        s[1] +
        '" alt="' +
        s[0] +
        ' 화면" draggable="false"></figure>',
    )
    .join('') +
  (shots.length > 1
    ? '<button class="cf-btn prev" type="button" aria-label="이전 화면"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M169.4 297.4C156.9 309.9 156.9 330.2 169.4 342.7L361.4 534.7C373.9 547.2 394.2 547.2 406.7 534.7C419.2 522.2 419.2 501.9 406.7 489.4L237.3 320L406.6 150.6C419.1 138.1 419.1 117.8 406.6 105.3C394.1 92.8 373.8 92.8 361.3 105.3L169.3 297.3z"/></svg></button>' +
      '<button class="cf-btn next" type="button" aria-label="다음 화면"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M471.1 297.4C483.6 309.9 483.6 330.2 471.1 342.7L279.1 534.7C266.6 547.2 246.3 547.2 233.8 534.7C221.3 522.2 221.3 501.9 233.8 489.4L403.2 320L233.9 150.6C221.4 138.1 221.4 117.8 233.9 105.3C246.4 92.8 266.7 92.8 279.2 105.3L471.2 297.3z"/></svg></button>'
    : '') +
  '</div>' +
  '<p class="cf-cap" aria-live="polite"></p>' +
  (shots.length > 1
    ? '<div class="cf-dots">' +
      shots
        .map(
          (s, i) =>
            '<button class="cf-dot" type="button" data-idx="' +
            i +
            '" aria-label="' +
            s[0] +
            '"></button>',
        )
        .join('') +
      '</div>'
    : '') +
  '</div>';

/* 안양상공회의소 기획안 내용 */
export const PLANS = {
  anyang: {
    title: '안양과천상공회의소',
    sections: [
      {
        id: 'overview',
        label: 'Overview',
        html:
          '<p class="pl-eyebrow">01 · OVERVIEW</p>' +
          '<h3 class="pl-h">기관의 색채가 드러나는<br>관공서 사이트 리디자인</h3>' +
          '<p class="pl-lead">기존 UI의 단점을 보완하여 기관의 정체성이 드러나도록 새롭게 다시 설계했습니다. 이용자가 필요한 정보를 바로 찾을 수 있는 구조를 목표로 Figma 디자인부터 HTML/CSS·jQuery 구현, 배포까지 혼자 진행했습니다.</p>' +
          '<dl class="pl-meta">' +
          '<div><dt>PERIOD</dt><dd>2026.07 ~ 2026.10</dd></div>' +
          '<div><dt>ROLE</dt><dd>기획 · 디자인 · 개발 (100%)</dd></div>' +
          '<div><dt>TOOLS</dt><dd>Figma · Photoshop · HTML/CSS · jQuery</dd></div>' +
          '</dl>' +
          fig('/portfolio/img/anyang-cover.png', '메인 화면 미리보기'),
      },
      {
        id: 'situation',
        label: 'Situation',
        html:
          '<p class="pl-eyebrow">02 · SITUATION ANALYSIS</p>' +
          '<h3 class="pl-h">무엇이 불편했고,<br>어떻게 바꿨는가</h3>' +
          '<p class="pl-lead">기존 사이트를 살펴보며 이용자 입장에서 막히는 지점을 찾고, 각각에 대응하는 개선 방향을 정리했습니다.</p>' +
          '<div class="pl-vs">' +
          '<p class="col">AS-IS</p><span></span><p class="col to">TO-BE</p>' +
          [
            [
              '기관의 색채가 드러나지 않는 평범한 디자인',
              '기관의 이미지가 기억에 남는 컬러·톤 정립',
            ],
            [
              '페이지 간 연결 흐름이 매끄럽지 않음',
              '메인에서 서브페이지까지 이어지는 일관된 흐름 설계',
            ],
            ['정보에 비해 낮은 가독성', '위계가 분명한 타이포그래피와 간격 정리'],
            ['원하는 내용을 찾기 어려운 구조', '필요한 정보를 바로 찾는 요소 배치'],
          ]
            .map(
              (r) =>
                '<div class="as">' +
                r[0] +
                '</div><span class="ar">▶</span><div class="to-b">' +
                r[1] +
                '</div>',
            )
            .join('') +
          '</div>',
      },
      {
        id: 'concept',
        label: 'Goal & Concept',
        html:
          '<p class="pl-eyebrow">03 · GOAL &amp; CONCEPT</p>' +
          '<h3 class="pl-h">사이트의 목적과<br>디자인 컨셉</h3>' +
          '<p class="pl-lead">이용자가 원하는 정보를 빠르게 찾고, 기관에 대한 신뢰감을 자연스럽게 느끼도록 하는 것이 이 사이트의 목적입니다. 다른 지역의 시청·관광 사이트를 참고하되 기관만의 색이 남도록 정리했습니다.</p>' +
          '<h4 class="pl-sub">Design Keywords ' +
          chip(false) +
          '</h4>' +
          '<div class="pl-kw">' +
          [
            ['Trust', '신뢰감'],
            ['Clarity', '가독성'],
            ['Identity', '기관의 색'],
          ]
            .map((k) => '<div class="c"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>')
            .join('<span class="p">+</span>') +
          '</div>' +
          '<h4 class="pl-sub">Color ' +
          chip(false) +
          '</h4>' +
          '<div class="pl-palette">' +
          [
            ['Primary', '#22246b'],
            ['Secondary', '#1db9df'],
            ['Accent', '#4a6bdb'],
            ['Background', '#F4F8FC'],
            ['Text', '#1B2A3A'],
          ]
            .map(
              (c) =>
                '<div><i style="background:' +
                c[1] +
                '"></i><p>' +
                c[0] +
                '<small>' +
                c[1] +
                '</small></p></div>',
            )
            .join('') +
          '</div>',
      },
      {
        id: 'structure',
        label: 'Structure',
        html:
          '<p class="pl-eyebrow">04 · INFORMATION ARCHITECTURE</p>' +
          '<h3 class="pl-h">페이지 구조와 흐름</h3>' +
          '<p class="pl-lead">메인에서 시작해 어느 페이지로 가든 같은 구조로 돌아올 수 있도록 헤더와 푸터를 공통으로 두고, 페이지 전체 흐름을 설계했습니다.</p>' +
          '<div class="pl-tree">' +
          '<div class="pl-node root"><b>Main</b><span>핵심 정보 · 바로가기</span></div>' +
          '<div class="stem"></div>' +
          '<div class="pl-kids">' +
          [
            ['Login', '회원 로그인'],
            ['Notice', '공지사항 목록'],
            ['Photo News', '포토뉴스 목록'],
          ]
            .map((n) => '<div class="pl-node"><b>' + n[0] + '</b><span>' + n[1] + '</span></div>')
            .join('') +
          '</div></div>' +
          '<p class="pl-common">공통 영역: 헤더(전체 메뉴) · 푸터</p>',
      },
      {
        id: 'features',
        label: 'Features',
        html:
          '<p class="pl-eyebrow">05 · KEY FEATURES</p>' +
          '<h3 class="pl-h">주요 기능</h3>' +
          '<ol class="pl-feat">' +
          [
            [
              '기관 색채 UI 리디자인',
              'Figma로 메인·서브페이지를 정리해 기관의 이미지가 남도록 새롭게 설계했습니다.',
            ],
            [
              '정보 중심 요소 배치',
              '이용자가 필요한 정보를 바로 찾을 수 있도록 요소의 위치와 위계를 정리했습니다.',
            ],
            [
              '페이지 흐름 설계',
              'Main · Login · Notice · Photo News 페이지를 HTML/CSS로 구현하고 연결 흐름을 설계했습니다.',
            ],
            [
              'jQuery UX 구현',
              '메인과 서브페이지 간 이동이 부드럽게 동작하도록 인터랙션을 구현했습니다.',
            ],
            ['날씨·미세먼지 API', 'API를 불러와 메인 화면에서 바로 확인할 수 있게 했습니다.'],
            [
              '반응형 페이지',
              '분기점에 따라 레이아웃을 나눠 화면 크기가 바뀌어도 배치가 자연스럽습니다.',
            ],
          ]
            .map(
              (f, i) =>
                '<li><span class="n">' +
                String(i + 1).padStart(2, '0') +
                '</span><b>' +
                f[0] +
                '</b><p>' +
                f[1] +
                '</p></li>',
            )
            .join('') +
          '</ol>',
      },
      {
        id: 'design',
        label: 'Design',
        html:
          '<p class="pl-eyebrow">06 · DESIGN OUTPUT</p>' +
          '<h3 class="pl-h">와이어프레임에서<br>완성 시안까지</h3>' +
          '<div class="pl-pair">' +
          fig('/portfolio/img/anyang-wireframe.png', 'Wire Frame', 'pl-wireframe') +
          '</div>' +
          '<h4 class="pl-sub">Responsive ' +
          chip(false) +
          '</h4>' +
          '<div class="pl-table-wrap"><table class="pl-table"><tbody>' +
          [
            ['Desktop', '1200px 이상'],
            ['Tablet', '768px ~ 1199px'],
            ['Mobile', '767px 이하'],
          ]
            .map((r) => '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>')
            .join('') +
          '</tbody></table></div>' +
          '<h4 class="pl-sub">Pages</h4>' +
          coverflow([
            ['Main', '/portfolio/img/anyang-main.png'],
            ['Modal', '/portfolio/img/anyang-modal.png'],
            ['Login', '/portfolio/img/anyang-login.png'],
            ['Singup', '/portfolio/img/anyang-singup.png'],
            ['Notice', '/portfolio/img/anyang-notice.png'],
            ['Notice Write', '/portfolio/img/anyang-notice-write.png'],
            ['Photo News Menu', '/portfolio/img/anyang-photonews-menu.png'],
            ['Photo News', '/portfolio/img/anyang-photonews.png'],
            ['Photo News Write', '/portfolio/img/anyang-photonews-write.png'],
            ['Work QnA', '/portfolio/img/anyang-work-qna.png'],
            ['Work QnA Write', '/portfolio/img/anyang-work-qna-write.png'],
            ['Location', '/portfolio/img/anyang-location.png'],
          ]),
      },
    ],
  },
};

/* ---------- React 프로젝트 기획안 내용 ---------- */

function simplePlan(c) {
  const sec = (id, label, html) => ({ id, label, html });
  const s = [];
  s.push(
    sec(
      'overview',
      'Overview',
      '<p class="pl-eyebrow">01 · OVERVIEW</p><h3 class="pl-h">' +
        c.headline +
        '</h3>' +
        '<p class="pl-lead">' +
        c.lead +
        '</p>' +
        '<dl class="pl-meta">' +
        c.meta.map((m) => '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>').join('') +
        '</dl>' +
        fig(c.cover, '메인 화면 미리보기'),
    ),
  );
  s.push(
    sec(
      'concept',
      'Goal & Concept',
      '<p class="pl-eyebrow">02 · GOAL &amp; CONCEPT</p><h3 class="pl-h">목적과 디자인 컨셉</h3>' +
        '<p class="pl-lead">' +
        c.goal +
        '</p>' +
        '<h4 class="pl-sub">Design Keywords ' +
        chip(c.sample) +
        '</h4>' +
        '<div class="pl-kw">' +
        c.keywords
          .map((k) => '<div class="c"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>')
          .join('<span class="p">+</span>') +
        '</div>' +
        (c.colors
          ? '<h4 class="pl-sub">Color ' +
            chip(false) +
            '</h4>' +
            '<div class="pl-palette">' +
            c.colors
              .map(
                (color) =>
                  '<div><i style="background:' +
                  color[1] +
                  '"></i><p>' +
                  color[0] +
                  '<small>' +
                  color[1] +
                  '</small></p></div>',
              )
              .join('')
          : ''),
    ),
  );
  s.push(
    sec(
      'features',
      'Features',
      '<p class="pl-eyebrow">03 · KEY FEATURES</p><h3 class="pl-h">주요 기능</h3><ol class="pl-feat' +
        (c.features.length === 4 ? ' two' : '') +
        '">' +
        c.features
          .map(
            (f, i) =>
              '<li><span class="n">' +
              String(i + 1).padStart(2, '0') +
              '</span><b>' +
              f[0] +
              '</b><p>' +
              f[1] +
              '</p></li>',
          )
          .join('') +
        '</ol>',
    ),
  );
  s.push(
    sec(
      'design',
      'Design',
      '<p class="pl-eyebrow">04 · DESIGN OUTPUT</p><h3 class="pl-h">완성 화면</h3>' +
        coverflow(c.shots),
    ),
  );
  return { title: c.title, sections: s };
}

/* 쇼핑몰 + 반응형 */
PLANS.shop = simplePlan({
  title: '쇼핑몰 + 반응형',
  headline: '상품 탐색부터 장바구니까지<br>이어지는 쇼핑 흐름',
  lead: '상품 탐색에서 장바구니까지 이어지는 흐름을 React로 구현하고, 모바일까지 대응한 쇼핑몰입니다. 자주 묻는 질문은 JSON 데이터 기반 FAQ 챗봇으로 바로 확인할 수 있게 했습니다.',
  meta: [
    ['PERIOD', '2026.10 ~ 2026.11'],
    ['ROLE', '기획 · 디자인 · 개발 (100%)'],
    ['TOOLS', 'React · Vite · SCSS · Figma'],
  ],
  cover: '/portfolio/img/plan-shop-cover.png',
  colors: [
    ['Primary', '#755B12'],
    ['Secondary', '#64ADEC'],
    ['Accent', '#E05A7A'],
    ['Background', '#DFECF8'],
    ['Text', '#333'],
  ],
  goal: '원하는 상품을 빠르게 찾고 간단히 장바구니까지 이어지도록 흐름을 단순하게 설계하는 것이 목적입니다. 어떤 기기에서도 같은 경험을 하도록 반응형을 함께 고려했습니다.',
  keywords: [
    ['Simple', '단순한 흐름'],
    ['Clear', '분명한 위계'],
    ['Responsive', '모든 기기'],
  ],
  features: [
    ['상품 목록·상세·장바구니', '탐색부터 담기까지 끊김 없이 이어지는 쇼핑 흐름'],
    ['문의사항 · 공지사항', '로그인 이용자 기반 자유로운 게시판 글 등록 및 수정, 삭제'],
    ['FAQ 챗봇', 'JSON 데이터 기반으로 자주 묻는 질문에 응답'],
    ['반응형 대응', '모바일·태블릿·PC에서 배치가 자연스럽게 변경'],
  ],
  shots: [
    ['Main', '/portfolio/img/hbagshop-main.png'],
    ['Shop', '/portfolio/img/hbagshop-shop.png'],
    ['SALE', '/portfolio/img/hbagshop-sale.png'],
    ['CONTACT', '/portfolio/img/hbagshop-contact.png'],
    ['NOTICE', '/portfolio/img/hbagshop-notice.png'],
    ['WRITE-NOTICE', '/portfolio/img/hbagshop-write-notice.png'],
    ['DETAIL', '/portfolio/img/hbagshop-detail.png'],
    ['QnA', '/portfolio/img/hbagshop-qna.png'],
    ['WRITE-QnA', '/portfolio/img/hbagshop-write-qna.png'],
    ['LOGIN', '/portfolio/img/hbagshop-login.png'],
    ['JOIN', '/portfolio/img/hbagshop-join.png'],
  ],
});

/* 포트폴리오 이력서 */
PLANS.portfolio = simplePlan({
  title: '포트폴리오 이력서',
  sample: true,
  headline: '수심으로 이어지는<br>경력과 작업물',
  lead: '수면에서 깊은 바다로 내려갔다가 다시 수면으로 올라오는 한 번의 다이빙에 경력과 작업물을 담은 개인 포트폴리오입니다.',
  meta: [
    ['PERIOD', '2026.11'],
    ['ROLE', '기획 · 디자인 · 개발 (100%)'],
    ['TOOLS', 'HTML · CSS · JavaScript · Figma'],
  ],
  cover: '/portfolio/img/plan-portfolio-cover.png',
  goal: '스크롤하는 흐름 자체가 하나의 이야기가 되도록, 수심이라는 컨셉으로 섹션을 이어 붙였습니다. 읽는 사람이 지금 어디쯤인지 눈금자로 바로 알 수 있게 했습니다.',
  keywords: [
    ['Drifting', '유연함'],
    ['Depth', '깊이'],
    ['Defined', '중심'],
  ],
  features: [
    ['수심 눈금자 인디케이터', '스크롤 위치에 따라 수심이 바뀌는 눈금자'],
    ['해파리 커서', '마우스를 따라다니며 상태에 따라 반응하는 커서'],
    ['작업물 카테고리 전환', '탭으로 프로젝트를 나눠 보여 주는 Works'],
    ['물방울 인터랙션', '마우스에 반응해 움직이는 물방울과 배경'],
  ],
  shots: [
    ['Home', '/portfolio/img/plan-portfolio-home.png'],
    ['Works', '/portfolio/img/plan-portfolio-works.png'],
  ],
});
