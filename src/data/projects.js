export const ICON_SRC = {
  Figma: "/portfolio/img/figma-original.svg",
  Photoshop: "/portfolio/img/photoshop-original.svg",
  Illustrator: "/portfolio/img/illustrator.svg",
  HTML5: "/portfolio/img/html5-original.svg",
  CSS3: "/portfolio/img/css3-original.svg",
  React: "/portfolio/img/react-original.svg",
  Bootstrap: "/portfolio/img/bootstrap-original.svg",
  jQuery: "/portfolio/img/jquery-original.svg",
  JavaScript: "/portfolio/img/javascript-original.svg",
  GitHub: "/portfolio/img/github-original.svg",
};

export const LABEL = {
  html: "HTML/CSS",
  jquery: "jQuery",
  react: "React",
  branding: "Branding",
};

const BAR =
  '<rect width="320" height="22" fill="#12386b"/><rect x="14" y="8" width="38" height="6" rx="3" fill="#8fc4ff"/><rect x="170" y="9" width="26" height="4" rx="2" fill="#c9dcef"/><rect x="206" y="9" width="26" height="4" rx="2" fill="#c9dcef"/><rect x="242" y="9" width="26" height="4" rx="2" fill="#c9dcef"/><rect x="278" y="9" width="26" height="4" rx="2" fill="#c9dcef"/>';

export const WIRE = {
  main:
    BAR +
    '<rect x="16" y="34" width="288" height="80" rx="8" fill="#8fc4ff" fill-opacity=".6"/><rect x="32" y="52" width="130" height="11" rx="4" fill="#12386b"/><rect x="32" y="71" width="96" height="6" rx="3" fill="#3f86d6"/><rect x="32" y="84" width="76" height="6" rx="3" fill="#7fa4cc"/><rect x="32" y="98" width="48" height="10" rx="5" fill="#12386b"/>' +
    [0, 1, 2, 3]
      .map(
        (i) =>
          '<rect x="' +
          (16 + i * 73) +
          '" y="126" width="66" height="56" rx="6" fill="#eaf3fc"/><rect x="' +
          (24 + i * 73) +
          '" y="136" width="30" height="5" rx="2.5" fill="#12386b"/><rect x="' +
          (24 + i * 73) +
          '" y="148" width="48" height="4" rx="2" fill="#7fa4cc"/><rect x="' +
          (24 + i * 73) +
          '" y="157" width="38" height="4" rx="2" fill="#c9dcef"/>',
      )
      .join(""),
  login:
    BAR +
    '<rect x="100" y="40" width="120" height="136" rx="10" fill="#eaf3fc"/><rect x="118" y="56" width="52" height="8" rx="4" fill="#12386b"/><rect x="118" y="78" width="84" height="16" rx="4" fill="#fff" stroke="#c9dcef"/><rect x="118" y="102" width="84" height="16" rx="4" fill="#fff" stroke="#c9dcef"/><rect x="118" y="130" width="84" height="18" rx="9" fill="#3f86d6"/><rect x="132" y="158" width="56" height="4" rx="2" fill="#7fa4cc"/>',
  notice:
    BAR +
    '<rect x="16" y="34" width="110" height="9" rx="4" fill="#12386b"/>' +
    [0, 1, 2, 3, 4, 5]
      .map(
        (i) =>
          '<rect x="16" y="' +
          (54 + i * 21) +
          '" width="288" height="16" rx="4" fill="#eaf3fc"/><rect x="24" y="' +
          (60 + i * 21) +
          '" width="' +
          (150 - (i % 3) * 24) +
          '" height="4" rx="2" fill="#12386b"/><rect x="262" y="' +
          (60 + i * 21) +
          '" width="34" height="4" rx="2" fill="#7fa4cc"/>',
      )
      .join(""),
  news:
    BAR +
    '<rect x="16" y="34" width="110" height="9" rx="4" fill="#12386b"/>' +
    [0, 1, 2]
      .map(
        (i) =>
          '<rect x="' +
          (16 + i * 98) +
          '" y="54" width="92" height="124" rx="6" fill="#eaf3fc"/><rect x="' +
          (22 + i * 98) +
          '" y="60" width="80" height="62" rx="4" fill="#8fc4ff" fill-opacity="' +
          (0.45 + i * 0.12) +
          '"/><rect x="' +
          (22 + i * 98) +
          '" y="132" width="64" height="5" rx="2.5" fill="#12386b"/><rect x="' +
          (22 + i * 98) +
          '" y="144" width="50" height="4" rx="2" fill="#7fa4cc"/>',
      )
      .join(""),
  detail:
    BAR +
    '<rect x="16" y="34" width="140" height="148" rx="8" fill="#8fc4ff" fill-opacity=".55"/><rect x="172" y="40" width="110" height="10" rx="4" fill="#12386b"/><rect x="172" y="60" width="132" height="5" rx="2.5" fill="#7fa4cc"/><rect x="172" y="72" width="120" height="5" rx="2.5" fill="#c9dcef"/><rect x="172" y="84" width="128" height="5" rx="2.5" fill="#c9dcef"/><rect x="172" y="150" width="64" height="18" rx="9" fill="#3f86d6"/>',
};

export const wireSvgInner = (kind) =>
  '<rect width="320" height="200" fill="#fff"/>' + WIRE[kind];

const ANYANG_SCREENS = [
  ["Main", "main", "/portfolio/img/anyang-main.png"],
  ["Login", "login", "/portfolio/img/anyang-login.png"],
  ["Notice", "notice", "/portfolio/img/anyang-notice.png"],
  ["Photo News", "news", "/portfolio/img/anyang-photonews.png"],
];
const ANYANG_PERIOD_HTML = [["2026.07~2026.08", "33일", "UI Design, HTML/CSS"]];

const ANYANG_PERIOD_JQUERY = [
  ["2026.07~2026.08", "33일", "UI Design, HTML/CSS"],
  ["2026.08~2026.10", "09일", "jQuery, 반응형, 배포"],
];

const HBAGSHOP_SCREENS = [
  ["Main", "main", "/portfolio/img/hbagshop-main.png"],
  ["Shop", "shop", "/portfolio/img/hbagshop-shop.png"],
  ["SALE", "sale", "/portfolio/img/hbagshop-sale.png"],
  ["CONTACT", "contact", "/portfolio/img/hbagshop-contact.png"],
  ["NOTICE", "notice", "/portfolio/img/hbagshop-notice.png"],
  ["WRITE-NOTICE", "write-notice", "/portfolio/img/hbagshop-write-notice.png"],
  ["DETAIL", "detail", "/portfolio/img/hbagshop-detail.png"],
  ["QnA", "qna", "/portfolio/img/hbagshop-qna.png"],
  ["WRITE-QnA", "write-qna", "/portfolio/img/hbagshop-write-qna.png"],
  ["LOGIN", "login", "/portfolio/img/hbagshop-login.png"],
  ["JOIN", "join", "/portfolio/img/hbagshop-join.png"],
];

const PORTFOLIO_SCREENS = [
  ["All", "all", "/portfolio/img/portfolio-all.png"],
  ["Home", "home", "/portfolio/img/portfolio-home.png"],
  ["AboutMe", "aboutme", "/portfolio/img/portfolio-aboutme.png"],
  ["Works", "works", "/portfolio/img/portfolio-works.png"],
  ["Contact", "contact", "/portfolio/img/portfolio-contact.png"],
];

export const PROJECTS = [
  {
    cat: "html",
    title: "안양과천상공회의소",
    summary:
      "기존 UI의 단점을 보완하여 기관의 정체성이 드러나도록 새롭게 다시 설계한 관공서 사이트",
    stack: ["HTML5", "CSS3", "Photoshop", "Figma"],
    period: ANYANG_PERIOD_HTML,
    parts: "기획 · 디자인 · 개발",
    share: 100,
    features: [
      "기관의 색채가 드러나는 메인·서브페이지 UI 리디자인 (Figma)",
      "이용자가 필요한 정보를 바로 찾을 수 있는 요소 배치",
      "HTML/CSS로 Main·Login·Notice·Photo News 페이지 구현, 페이지 전체 흐름 설계",
    ],
    process: [
      [
        "문제 파악",
        "기존 사이트는 기관의 색채가 드러나지 않았고, 페이지 연결 흐름이 매끄럽지 않았습니다. 제공하는 정보에 비해 가독성이 낮아 원하는 내용을 찾기도 어려웠습니다.",
      ],
      [
        "개선",
        "원하는 정보를 쉽게 찾을 수 있도록 메인을 정리했습니다. 소식모음 탭에서 공지사항·행사/교육·경제정책정보 등을 한곳에서 확인하고, 주요서비스 아이콘 메뉴로 자주 찾는 페이지로 바로 이동할 수 있게 했습니다. 기관의 색을 중심으로 컬러를 통일하고, 메인에서 Login·Notice·Photo News까지 페이지 연결 흐름이 끊기지 않도록 구성했습니다.",
      ],
      [
        "디자인",
        "다른 지역의 시청·관광 사이트를 참고해 Figma로 메인·서브페이지를 정리했습니다. 깔끔하면서도 기관의 이미지가 기억에 남도록 리디자인하고, 이용자에게 필요한 사항을 손쉽게 찾을 수 있도록 요소를 배치했습니다.",
      ],
      [
        "구현",
        "HTML과 CSS를 중점적으로 활용해 전체 페이지의 흐름을 설계하고 시안을 코드로 구현했습니다.",
      ],
    ],
    screens: ANYANG_SCREENS,
    plan: "anyang",
    links: { site: "https://prettlee04.dothome.co.kr/", repo: "" },
  },
  {
    cat: "jquery",
    title: "안양과천상공회의소",
    summary:
      "기존 UI의 단점을 보완하여 기관의 정체성이 드러나도록 새롭게 다시 설계한 관공서 사이트",
    stack: ["HTML5", "CSS3", "JavaScript", "jQuery", "Photoshop", "Figma"],
    period: ANYANG_PERIOD_JQUERY,
    parts: "기획 · 디자인 · 개발",
    share: 100,
    features: [
      "jQuery 포토 슬라이더와 소식모음 탭 전환",
      "배너 전체보기 모달, 교육 일정 팝업('오늘 하루 보지 않기')",
      "사이드 메뉴 열기·닫기 인터랙션",
      "날씨·미세먼지 API 불러오기",
      "분기점(브레이크포인트)에 따른 반응형 페이지",
    ],
    process: [
      [
        "구현",
        "JavaScript와 jQuery를 활용해 메인과 서브페이지 간 이동이 부드럽게 동작하도록 구현했습니다. 날씨·미세먼지 API를 불러와 메인 화면에서 바로 확인할 수 있게 했습니다.",
      ],
      [
        "개선",
        "원하는 정보를 한 화면에서 바로 확인할 수 있도록 jQuery로 인터랙션을 더했습니다. 소식모음은 탭으로 공지사항·행사/교육·경제정책정보를 바꿔 볼 수 있고, 포토 슬라이더와 배너 전체보기 모달로 행사 소식을 빠르게 훑어볼 수 있게 했습니다. 교육 일정 팝업에는 '오늘 하루 보지 않기'를 넣어 방문할 때마다 방해받지 않도록 했습니다.",
      ],
      [
        "반응형",
        "분기점에 따라 레이아웃을 나누어, 화면 크기가 바뀌어도 페이지 요소의 배치가 자연스럽도록 제작했습니다.",
      ],
    ],
    screens: ANYANG_SCREENS,
    plan: "anyang",
    links: { site: "https://prettlee04.dothome.co.kr/", repo: "" },
  },
  {
    cat: "react",
    title: "쇼핑몰 + 반응형",
    summary:
      "상품 탐색부터 장바구니·주문까지 이어지는 쇼핑 흐름을 React로 구현하고, 소셜 로그인과 FAQ 챗봇, 카카오 지도까지 더한 쇼핑몰입니다. 모바일부터 PC까지 대응하는 반응형으로 제작했습니다.",
    stack: ["HTML5", "CSS3", "JavaScript", "React", "Figma"],
    period: [["2026.10~2026.11", "28일", "디자인, 컴포넌트, 반응형"]],
    parts: "기획 · 디자인 · 개발",
    share: 100,
    features: [
      [
        "상품 목록·상세·장바구니",
        "탐색부터 담기·주문까지 끊김 없이 이어지는 쇼핑 흐름",
      ],
      ["회원가입·소셜 로그인", "입력 검증과 카카오·네이버·구글 로그인 연동"],
      ["공지사항·문의사항", "글 작성·수정·삭제·검색이 되는 게시판"],
      ["FAQ 챗봇", "JSON 데이터 기반으로 자주 묻는 질문에 응답"],
      ["반응형 대응", "모바일·태블릿·PC에서 배치가 자연스럽게 바뀜"],
      ["카카오 지도", "매장 위치를 지도로 확인"],
    ],
    process: [
      [
        "문제 파악",
        "참고한 쇼핑몰은 디자인에 특색이 있었지만 아쉬운 점이 있었습니다. 첫째, 메인페이지에 브랜드 소개와 매장 위치 안내가 없어 브랜드를 알아보기 어려웠습니다. 둘째, 공지사항이 부족해 배송 안내나 구매에 필요한 정보를 확인하기 어려웠습니다.",
      ],
      [
        "개선",
        "페이지 하단 CS 영역에 매장안내 버튼을 만들어 브랜드 소개와 카카오 지도 기반 매장 위치를 담은 Contact 페이지로 연결했습니다. 또한 주문·배송·교환/반품 안내를 분류별로 확인하고 검색할 수 있는 공지사항 게시판을 만들었습니다.",
      ],
      [
        "구현",
        "React와 Vite로 상품 목록·상세·장바구니·주문으로 이어지는 쇼핑 흐름을 구현했습니다. Context API와 useReducer로 장바구니와 로그인 상태를 관리하고, 카카오·네이버·구글 소셜 로그인과 카카오 지도를 연동했습니다. JSON 데이터 기반 FAQ 챗봇과 공지·문의 게시판을 만들었습니다. 메인 배너는 Bootstrap Carousel로, 상품 슬라이드는 Swiper로 자동 전환되도록 구현했고, 메인의 영상은 화면이 좁아지면 좌우 버튼으로 넘겨 볼 수 있게 했습니다. Bootstrap과 SCSS로 모바일부터 PC까지 대응하는 반응형으로 제작했습니다.",
      ],
    ],
    screens: HBAGSHOP_SCREENS,
    plan: "shop",
    links: {
      site: "https://0l4h1e3.github.io/H-Bag-Shop/",
      repo: "https://github.com/0l4h1e3/H-Bag-Shop/",
    },
  },
  {
    cat: "react",
    title: "포트폴리오 이력서",
    summary:
      "수심 컨셉으로 경력과 작업물을 한 흐름에 담은 개인 포트폴리오입니다.",
    stack: ["HTML5", "CSS3", "JavaScript", "React", "Figma"],
    period: [["2026.11", "14일", "디자인, 개발"]],
    parts: "기획 · 디자인 · 개발",
    share: 100,
    features: [
      "스크롤에 따라 변하는 수심 눈금자 인디케이터",
      "해파리 커서 인터랙션",
      "작업물 카테고리 전환",
    ],
    process: [
      [
        "기획",
        "스스로의 대한 소개와 작업물의 발전 과정을 한 흐름으로 빠져들듯 보여주고 싶었습니다. 화면을 스크롤하여 내려가는 것이 심해 탐사를 위해 잠수하는 것과 비슷한 느낌이라 생각하여 수심 컨셉으로 기획하였습니다.",
      ],
      [
        "디자인",
        "주제를 HOME, ABOUT ME, WORKS, CONTACT로 나누어 각 섹션에 맞는 디자인을 Figma로 제작했습니다. 수심 컨셉에 맞게 색상과 요소를 배치하고, 해파리 커서와 수심 눈금자 인디케이터를 디자인했습니다.",
      ],
      [
        "구현",
        "React와 Vite로 각 섹션을 컴포넌트화하고, 스크롤 이벤트에 따라 수심 눈금자 인디케이터가 변하도록 구현했습니다. 해파리 커서 인터랙션과 작업물 카테고리 전환 기능도 추가했습니다.",
      ],
    ],
    screens: PORTFOLIO_SCREENS,
    plan: "portfolio",
    links: {
      site: "https://0l4h1e3.github.io/portfolio/",
      repo: "https://github.com/0l4h1e3/portfolio",
    },
  },
  {
    cat: "branding",
    title: "해변 카페 브랜드 BI",
    summary: "잔잔한 파도의 곡선에서 출발해 로고와 패키지를 디자인했습니다.",
    stack: ["Illustrator", "Photoshop"],
    period: [["2026.05", "10일", "로고, 패키지"]],
    parts: "기획 · 디자인",
    share: 100,
    features: ["파도 곡선을 활용한 로고 디자인", "패키지 디자인"],
    process: [
      ["콘셉트", "예시 문구입니다. 브랜드 콘셉트를 적어주세요."],
      ["제작", "예시 문구입니다. 제작 과정을 적어주세요."],
    ],
    screens: [
      ["Logo", "detail"],
      ["Package", "main"],
    ],
  },
  {
    cat: "branding",
    title: "행사 판촉물 디자인",
    summary: "복지관 대형 행사의 판촉물을 TF팀에서 제작하고 디자인했습니다.",
    stack: ["Photoshop", "Illustrator"],
    period: [["2024.10", "14일", "판촉물 제작·디자인"]],
    parts: "디자인",
    share: 100,
    features: ["행사 콘셉트에 맞춘 판촉물 디자인", "인쇄 규격에 맞춘 제작"],
    process: [
      ["제작", "예시 문구입니다. 실제 제작한 판촉물과 역할을 적어주세요."],
    ],
    screens: [
      ["Main", "main"],
      ["Detail", "detail"],
    ],
  },
  {
    cat: "branding",
    title: "손만두집 브랜딩 디자인",
    summary:
      "손만두집의 브랜드 아이덴티티를 담은 로고와 포장지, 배너, 오더 어플 UI를 디자인했습니다.",
    stack: ["Photoshop", "Illustrator", "Figma"],
    period: [["2026.11", "3일", "브랜드 BI 디자인"]],
    parts: "디자인",
    share: 100,
    features: [
      "브랜드 콘셉트에 맞춘 로고 디자인",
      "모바일 규격에 맞춘 APP 화면 디자인",
    ],
    process: [
      ["제작", "예시 문구입니다. 실제 제작한 판촉물과 역할을 적어주세요."],
    ],
    screens: [
      ["Main", "main"],
      ["Detail", "detail"],
    ],
  },
];
