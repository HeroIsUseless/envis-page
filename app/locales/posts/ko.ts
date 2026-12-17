import type { PostLocalized, PostSlug } from '../../lib/post-types'

export const posts: Record<PostSlug, PostLocalized> = {
  'nodejs-versions': {
    title: 'Node.js 버전, npm, Corepack: 실전 가이드',
    description: 'LTS와 Current 선택부터 주요 버전별 기능, npm registry, 전역 prefix, Corepack까지: Node.js 환경 관리를 한눈에 정리한 지도.',
    lede: '버전 릴리스 주기, 핵심 런타임 기능, 그리고 npm 패키지가 실제로 저장되는 위치를 이해합니다.',
    keywords: ['Node.js 버전', 'Node.js LTS', 'npm registry', 'npm prefix', 'Corepack', 'Envis'],
  },
  'quick-start': {
    title: 'Envis 빠른 시작',
    description: 'Envis를 설치하고 첫 환경을 만들고 서비스를 추가하는 시작 가이드.',
    lede: '세 단계로 Envis 시작하기: 설치, 환경 생성, 서비스 추가.',
    keywords: ['Envis 빠른 시작', 'Envis 튜토리얼', '환경 관리', '새 환경'],
  },
  'envis-intro': {
    title: 'Envis 사용하기',
    description: 'Envis가 무엇인지, 어떤 문제를 해결하는지, 그리고 환경, 서비스, 활성화가 어떻게 동작하는지 알아봅니다.',
    lede: '재현 가능한 환경으로 개발 도구를 설치, 구성, 전환하세요: Envis의 핵심 개념과 일반적인 워크플로우.',
    keywords: ['Envis 가이드', 'Envis 튜토리얼', '개발 환경 관리', '환경 격리', 'Node.js', 'Java', 'MySQL'],
  },
  'cli-commands': {
    title: 'Envis CLI 명령',
    description: 'envis use, list, refresh 등 주요 명령의 전체 터미널 사용법과 별칭, 예시.',
    lede: 'GUI 외에도 몇 가지 터미널 명령으로 Envis 환경을 전환하고 확인할 수 있습니다.',
    keywords: ['Envis CLI', 'envis use', 'envis list', 'envis refresh', '터미널 명령'],
  },
  modules: {
    title: 'Envis 동작 원리',
    description: '환경 격리와 서비스 수명 주기부터 CLI와 IPC까지: Envis가 어떻게 구성되어 있는지 살펴봅니다.',
    lede: 'Envis가 환경, 서비스, 서비스 데이터를 모델링하는 방식과 셸 활성화가 동작하는 원리, 그리고 Rust 코어, GUI, CLI가 맞물리는 구조를 알아봅니다.',
    keywords: ['Envis 아키텍처', '환경 격리', 'Tauri', 'Rust', 'CLI', '모듈'],
  },
}
