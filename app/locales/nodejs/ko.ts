import type { NodejsArticleContent } from '../../lib/nodejs-types'

export const nodejs: NodejsArticleContent = {
  intro: {
    heading: 'Node.js와 릴리스 라인',
    body: 'Node.js는 Chrome의 V8 엔진을 기반으로 한 JavaScript 런타임입니다. 웹 도구, 서버 애플리케이션, 자동화에 널리 사용됩니다. 공식 사이트는 보통 LTS와 Current 두 가지 릴리스 라인을 함께 제공합니다.',
    ltsBody: 'Long Term Support(LTS) 릴리스는 안정성과 보안 업데이트를 우선하며 프로덕션 환경에 권장되는 선택입니다. Envis는 LTS 릴리스만 제공합니다.',
    currentBody: 'Current는 새로운 기능을 더 빠르게 제공하고 업데이트가 잦으며 수명이 짧고 호환성 작업이 더 필요할 수 있습니다. 평가와 테스트에 적합합니다.',
    note: 'Node.js 릴리스 일정은 변경될 수 있습니다. 버전 번호의 홀짝만 보고 판단하지 말고, 공식 Releases 페이지의 LTS 상태와 유지보수 기간을 기준으로 릴리스를 선택하세요.',
    schedule: '발표된 계획에 따르면 Node.js 27부터 Current와 LTS를 구분하는 홀수/짝수 구분이 사라집니다. 매년 4월에 메이저 릴리스 하나가 예정되어 있으며 메이저 번호는 연도에 맞춰집니다. Node.js 27은 2027년, Node.js 28은 2028년이 되는 식입니다. 최종 상태는 항상 공식 일정에서 확인하세요.',
  },
  releases: {
    heading: 'Node.js 14부터 26까지',
    intro: 'Envis는 Node.js 14부터 지원되는 최신 LTS 릴리스까지 제공합니다. 사용량이 적은 이전 릴리스는 제외되었습니다. 다음은 각 메이저 라인의 주목할 만한 기능입니다.',
    items: [
      { date: '2020년 4월', detail: '선택적 체이닝(?.)과 널 병합(??) 연산자가 추가되었고, ES 모듈 지원이 크게 개선되어 --experimental-modules 플래그가 필요 없어졌습니다.' },
      { date: '2021년 4월', detail: '공식 Apple Silicon 빌드가 추가되었고 Yarn, pnpm 같은 패키지 관리자를 관리하기 위한 Corepack이 도입되었습니다.' },
      { date: '2022년 4월', detail: 'Undici 기반 Fetch API와 Web Streams API가 포함되었고, 내장 모듈에 node: 프로토콜 사용이 권장되었으며 OpenSSL 3.0으로 전환되었습니다.' },
      { date: '2023년 4월', detail: '테스트 러너가 안정화되었고 Single Executable Applications(SEA)가 추가되었으며 Fetch와 WASI가 기본으로 활성화되었습니다.' },
      { date: '2024년 4월', detail: '동기 ESM의 require() 지원이 추가되었고 Watch Mode(--watch)가 안정화되었으며 WebSocket 클라이언트가 도입되고 V8 12.4로 업그레이드되었습니다.' },
      { date: '2025년 5월', detail: 'OpenSSL 3.5가 포함되었고 JSON 모듈의 import attributes를 지원하며 테스트 러너가 확장되고 V8 13.x로 업그레이드되었습니다.' },
      { date: '2026년 5월', detail: '더 새로운 V8 세대와 JavaScript 언어 기능을 이어가면서 사용 중단된 API를 제거했습니다. 정확한 기능과 안정성 수준은 공식 릴리스 노트를 확인하세요.' },
    ],
    appleTitle: 'Apple Silicon에서의 Node.js 14',
    appleBody: 'Node.js 14는 공식 macOS ARM64 빌드가 없으므로 Envis는 x64 빌드를 제공합니다. Apple Silicon Mac에서는 Rosetta 2를 통해 x64 터미널을 실행하세요: Finder → 응용 프로그램 → 유틸리티를 열고 터미널의 정보 가져오기를 연 다음 “Rosetta를 사용하여 열기”를 선택하고 터미널을 다시 실행합니다. Envis는 이 조합을 감지하면 호환성 경고를 표시합니다.',
  },
  registry: {
    heading: 'npm registry: 패키지는 어디에서 오는가',
    body: 'npm은 Node.js와 함께 설치되는 기본 패키지 관리자입니다. npm registry는 JavaScript 패키지를 배포하는 중앙 서비스입니다. `npm install <package>`를 실행하면 클라이언트가 설정된 registry에서 패키지를 다운로드합니다.',
    official: '공식 registry: ',
    npmmirror: 'npmmirror: ',
    tencent: 'Tencent Cloud 미러: ',
    envBody: '환경 변수 `NPM_CONFIG_REGISTRY`는 registry를 임시로 지정합니다. 셸 프로필에 설정하면 이후 명령에도 적용됩니다. Envis는 이 변수를 사용해 원클릭 registry 전환을 제공합니다.',
  },
  packages: {
    heading: '로컬 패키지, 전역 패키지, 모듈 해석',
    body: '프로젝트 종속성은 현재 프로젝트의 `node_modules/`에 설치됩니다. `npm install -g <package>`로 설치한 패키지는 npm의 prefix 설정으로 결정되는 전역 위치에 저장됩니다.',
    macLinux: '일반적인 macOS/Linux 위치: ',
    windows: '일반적인 Windows 위치: ',
    nvm: 'nvm 사용 시: ',
    note: 'npm 설치 위치와 Node.js 모듈 해석을 혼동하지 마세요. 일반적인 import/require는 현재 디렉터리부터 상위 디렉터리까지 node_modules를 검색하지만 기본적으로 전역 node_modules는 검색하지 않습니다. 전역 설치는 주로 명령줄 도구에 유용합니다.',
  },
  prefix: {
    heading: 'NPM_CONFIG_PREFIX와 PATH',
    body1: '환경 변수 `NPM_CONFIG_PREFIX`는 전역 npm 설치에 사용되는 prefix를 임시로 변경합니다. macOS/Linux에서는 패키지가 일반적으로 `<prefix>/lib/node_modules/` 아래에, 실행 파일 링크는 `<prefix>/bin/` 아래에 놓입니다. Windows에서는 패키지가 `<prefix>\\node_modules\\` 아래에, 실행 파일은 `<prefix>\\` 아래에 바로 놓입니다.',
    body2: 'prefix를 변경해도 Node.js 런타임 자체는 이동하지 않습니다. 전역으로 설치된 명령을 직접 실행하려면 macOS/Linux에서는 `<prefix>/bin`을, Windows에서는 `<prefix>`를 PATH에 추가하세요. Envis에서 화면 상으로 prefix를 변경하면 PATH도 자동으로 업데이트됩니다.',
  },
  corepack: {
    heading: 'Corepack',
    body: 'Corepack은 일부 Node.js 릴리스와 함께 배포되는 패키지 관리자 프록시이며 Node.js 16.9.0에서 도입되었습니다. 프로젝트는 package.json의 packageManager 필드로 Yarn이나 pnpm과 그 버전을 선언할 수 있고, Corepack이 수동 전역 설치 없이 해당 버전을 준비합니다. 번들 포함 여부와 기본 활성화는 Node.js 릴리스마다 다르므로 의존하기 전에 `corepack --version`으로 확인하세요.',
  },
}
