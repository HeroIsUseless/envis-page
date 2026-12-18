import type { ServiceUi } from '../../lib/service-types'

export const serviceUi: ServiceUi = {
  navServices: '서비스',
  hubMetaTitle: '서비스',
  hubMetaDescription:
    'Envis가 macOS, Windows, Linux에서 설치, 구성, 격리할 수 있는 런타임, 데이터베이스, 서버, 로컬 도구.',
  hubTitle: 'Envis가 관리할 수 있는 서비스',
  hubLede:
    'Envis는 프로젝트에 필요한 런타임, 데이터베이스, 서버, 로컬 도구를 설치하고 구성하고 격리합니다. 서비스를 선택하면 해당 패널이 관리하는 내용과 환경에서의 역할을 확인할 수 있습니다.',
  hubRunnableTitle: '실행 가능한 서비스',
  hubRunnableDescription:
    '실행 가능한 서비스는 Envis에서 시작, 중지, 재시작할 수 있습니다. 환경 내부에 자체 데이터 디렉터리, 포트, 설정을 유지합니다.',
  hubToolchainTitle: '툴체인 서비스',
  hubToolchainDescription:
    '툴체인 서비스는 Envis가 설치하고 구성하지만 데몬으로 실행되지 않습니다. 환경을 활성화하면 해당 바이너리가 터미널 PATH에 추가되고 관련 환경 변수가 내보내집니다.',
  hubCategories: {
    Languages: '언어',
    Databases: '데이터베이스',
    Servers: '서버',
    'Custom & tools': '사용자 정의 및 도구',
  },
  hubResources: '추가 리소스',
  serviceKindLabels: {
    Runnable: '실행 가능',
    Toolchain: '툴체인',
  },
  service: '서비스',
  category: '카테고리',
  type: '유형',
  updated: '업데이트',
  whatEnvisManages: 'Envis가 관리하는 항목',
  configuration: '설정',
  gettingStarted: '시작하기',
  notes: '참고',
  faq: '자주 묻는 질문',
  furtherReading: '추가 자료',
  relatedServices: '관련 서비스',
  allServices: '모든 서비스',
  versionDownloads: '이전 버전 다운로드',
  allVersionDownloads: '모든 버전 다운로드',
  docs: 'Envis 문서',
  guides: 'Envis 가이드',
  corepackGuide: 'Corepack 가이드',
  npmGuide: 'npm registry 가이드',
}
