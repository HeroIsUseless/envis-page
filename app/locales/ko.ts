import type { Translations } from './zh'

export const ko: Translations = {
  seo: {
    title: "Envis - 더 스마트한 환경 관리 도구",
    description: "개발 환경 전환을 호흡하듯 자연스럽게 만드는 크로스 플랫폼 환경 관리 도구입니다. 원클릭 설치, 환경 격리, 설정 내보내기를 지원합니다.",
    ogTitle: "Envis - 더 스마트한 환경 관리 도구",
    ogDescription: "크로스 플랫폼 환경 관리 도구: 10개 이상 서비스의 원클릭 설치, 환경 격리, 설정 내보내기.",
    keywords: ["환경 관리", "개발 도구", "macOS", "Windows", "Linux", "크로스 플랫폼", "버전 관리", "Node.js", "Python", "Go", "Docker", "개발 환경", "환경 격리", "설정 관리"]
  },
  nav: {
    github: "GitHub",
    blog: "블로그",
    docs: "문서",
    download: "다운로드"
  },
  hero: {
    badge: "마음에 든다면 GitHub에서 Envis에 Star를 눌러 주세요",
    title: "더 스마트한 환경 관리",
    subtitle: "개발 환경 전환을 호흡하듯 자연스럽게 만드는 크로스 플랫폼 환경 관리 도구",
    downloadBtn: "지금 다운로드",
    sourceBtn: "소스 보기"
  },
  stats: {
    services: "서비스",
    crossPlatform: "크로스 플랫폼",
    platformSupport: "모든 플랫폼",
    openSource: "오픈 소스",
    license: "GPL-3.0 라이선스"
  },
  why: {
    title: "왜 Envis인가",
    description: "Envis는 설치, 격리, 전환, 공유를 하나의 작업 흐름으로 연결합니다. 여러 기술 스택을 동시에 다루더라도 모든 환경이 명확하고, 통제 가능하며, 언제든 재현 가능하게 유지됩니다.",
    items: [
      { title: "더 빠른 설치", desc: "서비스, 버전, 종속성을 필요할 때 바로 가져오세요. 명령어를 이리저리 짜 맞출 필요가 없습니다.", metric: "클릭 한 번", label: "설치" },
      { title: "안전한 전환", desc: "프로젝트마다 버전 조합을 저장해 레거시 작업과 최신 스택이 충돌하지 않게 하세요.", metric: "0", label: "전역 충돌" },
      { title: "한눈에 확인", desc: "실행 상태, 시스템 리소스, 서비스 설정을 한 화면에 모읍니다.", metric: "10+", label: "관리 중인 서비스" },
      { title: "어디서든 사용", desc: "전체 설정을 내보내 다른 기기에서 빠르게 재현하세요.", metric: "파일 1개", label: "기기 간 이동" }
    ]
  },
  features: {
    title: "핵심 기능",
    oneClickInstall: {
      title: "원클릭 설치",
      desc: "서비스를 자동으로 다운로드하고 설정하고 시작합니다"
    },
    isolation: {
      title: "환경 격리",
      desc: "프로젝트 간 완전한 격리, 서로 간섭하지 않습니다"
    },
    export: {
      title: "설정 내보내기",
      desc: "환경 설정을 원클릭으로 내보내고 가져옵니다"
    },
    secure: {
      title: "안전하고 신뢰할 수 있음",
      desc: "로컬에서 실행되며 데이터를 완전히 제어합니다"
    }
  },
  quickStart: {
    title: "빠른 시작",
    step1: {
      title: "생성",
      desc: "새 환경"
    },
    step2: {
      title: "설정",
      desc: "서비스 설정"
    },
    step3: {
      title: "실행",
      desc: "원클릭 시작"
    }
  },
  scenarios: {
    title: "사용 사례",
    rapid: {
      title: "빠른 환경 구축",
      desc: "새 프로젝트의 환경을 구축하는 일은 다운로드 문제, 복잡한 설정, 종속성 오류 때문에 늘 어렵습니다. Envis는 원클릭 설치로 수동 설정과 종속성 문제 해결의 번거로움을 없애고 프로젝트를 바로 실행할 수 있게 합니다."
    },
    switch: {
      title: "프로젝트 간 매끄러운 전환",
      desc: "여러 프로젝트를 진행하다 보면 한쪽은 Node 14, Java 8, MySQL이 필요하고 다른 쪽은 Node 20, Java 11, MariaDB가 필요할 수 있습니다. 프로젝트를 옮길 때마다 여러 환경 설정을 번갈아 다뤄야 합니다. Envis는 원클릭 환경 전환으로 복잡한 프로젝트 종속성도 손쉽게 관리합니다."
    },
    team: {
      title: "팀 환경 표준화",
      desc: "모든 컴퓨터에 환경을 설정하는 일은 번거롭습니다. Envis는 환경 설정 내보내기와 가져오기를 지원해 모든 기기에 동일한 환경을 원클릭으로 구축합니다. ‘내 컴퓨터에서는 되는데’라는 문제를 없애고 모든 팀원이 일관된 개발 환경을 유지하도록 하여, 서로 다른 기기에서도 프로젝트가 안정적으로 실행되게 합니다."
    }
  },
  showcase: {
    eyebrow: "인터페이스",
    title: "모든 프로젝트의 환경을 한 작업 공간에서",
    description: "설치 프로그램, 터미널, 설정 파일, 시스템 설정 사이를 오갈 필요가 없습니다. Envis는 환경의 전체 수명 주기를 명확한 하나의 작업 공간에 담았습니다.",
    items: [
      {
        number: "01",
        title: "프로젝트 전용 격리 환경 만들기",
        desc: "이름을 붙여 전용 작업 공간을 만들고 그 공간만의 서비스와 버전을 둡니다. 시스템을 깨끗하게 유지하고 다른 프로젝트에는 영향을 주지 않습니다.",
        image: "/docs/en/showcase-en-1.png",
        alt: "Envis에서 새로운 격리 개발 환경 만들기"
      },
      {
        number: "02",
        title: "필요한 서비스와 버전 선택",
        desc: "프로젝트에 맞게 언어, 데이터베이스, 서버를 조합하세요. 설치된 버전을 재사용하거나 필요할 때 다른 버전을 다운로드할 수 있습니다.",
        image: "/docs/en/showcase-en-2.png",
        alt: "Envis에서 Node.js 서비스 버전 선택하기"
      },
      {
        number: "03",
        title: "세부 설정까지 완전히 제어",
        desc: "registry, 설치 prefix, 실행 설정을 서비스별로 구성하세요. Envis는 반복 작업을 줄이면서 개발자에게 필요한 제어권을 숨기지 않습니다.",
        image: "/docs/en/showcase-en-3.png",
        alt: "Envis에서 Node.js 환경 설정 구성하기"
      }
    ]
  },
  workflow: {
    eyebrow: "워크플로우",
    title: "환경 관리는 이렇게 간단해야 합니다",
    description: "자주 반복되고 오류가 나기 쉬운 설정 작업을 보이고, 재사용하고, 옮길 수 있는 4단계 흐름으로 바꿉니다.",
    items: [
      { title: "생성", desc: "전역 도구를 건드리지 않고 프로젝트마다 격리된 작업 공간을 만듭니다." },
      { title: "구성", desc: "필요에 따라 언어, 데이터베이스, 서버, 사용자 정의 서비스를 추가합니다." },
      { title: "전환", desc: "여러 버전 조합을 유지하고 한 단계로 프로젝트를 오갑니다." },
      { title: "이전", desc: "전체 설정을 내보내 다른 기기에서 빠르게 재현할 수 있게 합니다." }
    ]
  },
  capabilities: {
    eyebrow: "세부 기능",
    title: "실제 개발 작업을 위해 만든 디테일",
    description: "일상적인 전환부터 팀 온보딩까지, 꼭 필요한 기능이 하나의 로컬 도구에 담겨 있습니다.",
    items: [
      { title: "여러 버전 공존", desc: "하나의 서비스에 여러 버전을 유지하고 환경별로 활성화합니다." },
      { title: "서비스 개요", desc: "실행 중, 중지, 설치 상태를 한눈에 확인합니다." },
      { title: "시스템 모니터링", desc: "CPU, 메모리, 디스크, 네트워크 상태를 한 곳에서 확인합니다." },
      { title: "빠른 명령", desc: "프로젝트 폴더, 편집기, 자주 쓰는 명령을 환경에 연결합니다." },
      { title: "사용자 정의 서비스", desc: "기본 카탈로그 외에 자체 도구도 추가할 수 있습니다." },
      { title: "Hosts 관리", desc: "로컬 프로젝트 도메인을 환경과 함께 관리하고 전환합니다." },
      { title: "가져오기 및 내보내기", desc: "흩어진 온보딩 안내 없이 환경을 재현합니다." },
      { title: "로컬 우선", desc: "설정과 프로젝트 데이터를 기기에 두고 직접 제어합니다." }
    ]
  },
  audience: {
    eyebrow: "대상",
    title: "혼자서는 더 가볍게, 함께할 때는 더 일관되게",
    items: [
      { title: "다중 프로젝트 개발자", desc: "신규와 레거시 프로젝트를 함께 유지하면서도 종속성 체인을 일일이 바꾸지 않아도 됩니다." },
      { title: "풀스택 및 인디 개발자", desc: "프론트엔드, 백엔드, 데이터베이스, 로컬 서비스를 하나의 인터페이스에서 조합합니다." },
      { title: "엔지니어링 팀", desc: "재현 가능한 환경을 공유해 온보딩과 협업 비용을 줄입니다." }
    ]
  },
  faq: {
    eyebrow: "자주 묻는 질문",
    title: "시작하기 전에 알면 좋은 몇 가지",
    items: [
      { question: "Envis는 무료인가요?", answer: "네. Envis는 GPL-3.0 라이선스로 공개된 오픈 소스 프로젝트이며 무료로 다운로드해 사용할 수 있습니다." },
      { question: "어떤 운영체제를 지원하나요?", answer: "Envis는 macOS, Windows, Linux를 위해 만들어졌습니다. 이 페이지에서는 현재 macOS Apple Silicon 빌드를 제공하며, 다른 플랫폼은 GitHub Releases에서 확인할 수 있습니다." },
      { question: "전역 환경을 수정하나요?", answer: "Envis는 프로젝트 간 서비스와 버전을 격리하도록 설계되어 시스템 전역 환경에 대한 변경을 최소화합니다." },
      { question: "어떤 서비스를 관리할 수 있나요?", answer: "일반적인 언어, 데이터베이스, 서버, Hosts, 사용자 정의 서비스를 다루며 더 많은 연동을 준비하고 있습니다." },
      { question: "팀에서는 어떻게 사용하나요?", answer: "프로젝트 환경을 내보내 팀원이 가져오게 하면 일관된 환경을 더 빠르게 구축할 수 있습니다." }
    ]
  },
  finalCta: {
    eyebrow: "오픈 소스 · 로컬 우선 · 크로스 플랫폼",
    title: "환경 설정 대신 코드에 시간을 쓰세요",
    description: "Envis를 다운로드하고 첫 번째 재사용 가능한 개발 환경을 만들어 보세요.",
    download: "macOS용 다운로드",
    release: "GitHub Releases 보기"
  },
  footer: {
    copyright: "© 2025 Envis",
    openSource: "오픈 소스",
    github: "GitHub"
  },
  ui: {
    mainNav: "주요 내비게이션",
    footer: "푸터",
    home: "홈",
    blog: "블로그",
    docs: "문서",
    backToHome: "홈으로 돌아가기",
    backToEnvisHome: "Envis 홈으로 돌아가기",
    allArticles: "모든 글",
    tutorial: "튜토리얼",
    article: "아티클",
    tutorials: "튜토리얼",
    articles: "아티클",
    blogEyebrow: "Envis Dev Notes",
    blogHeroTitle: "도구와 그 뒤의 시스템을 이해하기",
    blogHeroDescription: "개발 환경, 런타임, 패키지 관리자, 그리고 Envis 활용에 관한 튜토리얼과 기술 노트.",
    blogTitle: "Envis 개발자 블로그",
    blogDescription: "개발 환경, 런타임, 패키지 관리자, 그리고 엔지니어링 실무.",
    articleCount: "{n}개 글",
    readTime: "{n}분 읽기",
    themeLight: "라이트",
    themeDark: "다크",
    switchToLight: "라이트 모드로 전환",
    switchToDark: "다크 모드로 전환",
    switchLanguage: "언어 변경",
    language: "언어",
    docsEyebrow: "문서",
    docsTitle: "Envis 문서",
    docsDescription: "설치부터 내부 구조까지: Envis 사용법, 명령 줄, 모듈 설계를 알아보세요."
  }
}
