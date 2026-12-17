import type { NodejsArticleContent } from '../../lib/nodejs-types'

export const nodejs: NodejsArticleContent = {
  intro: {
    heading: 'Node.js e suas linhas de lançamento',
    body: 'O Node.js é um runtime JavaScript construído sobre o motor V8 do Chrome. É amplamente usado em ferramentas web, aplicações de servidor e automação. O site oficial normalmente oferece as linhas de lançamento LTS e Current.',
    ltsBody: 'As versões Long Term Support priorizam estabilidade e atualizações de segurança e são a escolha recomendada para produção. O Envis oferece apenas versões LTS.',
    currentBody: 'A linha Current entrega novos recursos mais cedo, recebe atualizações com mais frequência, tem vida útil mais curta e pode exigir mais trabalho de compatibilidade. É mais indicada para avaliação e testes.',
    note: 'O cronograma de lançamentos do Node.js pode mudar. Escolha as versões pelo status LTS e pelas datas de manutenção na página oficial de Releases, em vez de depender apenas da paridade entre números pares e ímpares.',
    schedule: 'No plano anunciado, o Node.js 27 encerra a distinção entre pares e ímpares entre Current e LTS. Está prevista uma versão principal a cada abril, com os números principais alinhados aos anos: Node.js 27 em 2027, Node.js 28 em 2028 e assim por diante. Confirme sempre o status final no cronograma oficial.',
  },
  releases: {
    heading: 'Do Node.js 14 ao 26',
    intro: 'O Envis oferece do Node.js 14 ao mais recente LTS suportado. Versões mais antigas são omitidas por terem baixo uso. Estes são os recursos notáveis de cada linha principal.',
    items: [
      { date: 'Abril de 2020', detail: 'Adicionou optional chaining (?.) e nullish coalescing (??), com suporte substancialmente melhorado a módulos ES e sem a necessidade da flag --experimental-modules.' },
      { date: 'Abril de 2021', detail: 'Adicionou builds oficiais para Apple Silicon e introduziu o Corepack para gerenciar gerenciadores de pacotes como Yarn e pnpm.' },
      { date: 'Abril de 2022', detail: 'Incluiu a Fetch API baseada em Undici e a Web Streams API, incentivou o protocolo node: para módulos nativos e migrou para OpenSSL 3.0.' },
      { date: 'Abril de 2023', detail: 'Estabilizou o test runner, adicionou Single Executable Applications (SEA) e habilitou Fetch e WASI por padrão.' },
      { date: 'Abril de 2024', detail: 'Adicionou suporte a require() de ESM síncrono, estabilizou o Watch Mode (--watch), introduziu um cliente WebSocket e atualizou para o V8 12.4.' },
      { date: 'Maio de 2025', detail: 'Incluiu OpenSSL 3.5, suportou import attributes para módulos JSON, ampliou o test runner e atualizou para o V8 13.x.' },
      { date: 'Maio de 2026', detail: 'Continuou com uma nova geração do V8 e recursos da linguagem JavaScript, removendo APIs obsoletas. Consulte as notas de lançamento oficiais para os recursos e níveis de estabilidade exatos.' },
    ],
    appleTitle: 'Node.js 14 no Apple Silicon',
    appleBody: 'O Node.js 14 não tem build oficial para macOS ARM64, então o Envis fornece o build x64. Em um Mac com Apple Silicon, execute um Terminal x64 via Rosetta 2: abra Finder → Applications → Utilities, abra Get Info para o Terminal, habilite “Open using Rosetta” e reinicie o Terminal. O Envis exibe um aviso de compatibilidade ao detectar essa combinação.',
  },
  registry: {
    heading: 'npm registry: de onde vêm os pacotes',
    body: 'O npm é o gerenciador de pacotes padrão instalado com o Node.js. O npm registry é um serviço central para distribuir pacotes JavaScript. Ao executar `npm install <package>`, o cliente baixa os pacotes do registry configurado.',
    official: 'Registry oficial: ',
    npmmirror: 'npmmirror: ',
    tencent: 'Espelho Tencent Cloud: ',
    envBody: 'A variável de ambiente `NPM_CONFIG_REGISTRY` seleciona um registry temporariamente. Defini-la no perfil do shell faz com que ela se aplique aos comandos seguintes. O Envis usa essa variável para oferecer troca de registry com um clique.',
  },
  packages: {
    heading: 'Pacotes locais, pacotes globais e resolução de módulos',
    body: 'As dependências do projeto são instaladas no `node_modules/` do projeto atual. Pacotes instalados com `npm install -g <package>` vão para um local global determinado pela configuração de prefixo do npm.',
    macLinux: 'Local comum no macOS/Linux: ',
    windows: 'Local comum no Windows: ',
    nvm: 'Com nvm: ',
    note: 'Não confunda os locais de instalação do npm com a resolução de módulos do Node.js. Um import/require comum procura em node_modules a partir do diretório atual e sobe pelos diretórios pai, mas não pesquisa no node_modules global por padrão. Instalações globais são úteis principalmente para ferramentas de linha de comando.',
  },
  prefix: {
    heading: 'NPM_CONFIG_PREFIX e PATH',
    body1: 'A variável de ambiente `NPM_CONFIG_PREFIX` altera temporariamente o prefixo usado para instalações globais do npm. No macOS/Linux, os pacotes normalmente ficam em `<prefix>/lib/node_modules/` e os links de executáveis em `<prefix>/bin/`. No Windows, os pacotes ficam em `<prefix>\\node_modules\\` e os executáveis diretamente em `<prefix>\\`.',
    body2: 'Alterar o prefixo não move o runtime do Node.js. Para invocar diretamente os comandos instalados globalmente, adicione `<prefix>/bin` ao PATH no macOS/Linux, ou adicione `<prefix>` no Windows. O Envis atualiza o PATH automaticamente quando você altera o prefixo pela interface.',
  },
  corepack: {
    heading: 'Corepack',
    body: 'O Corepack é um proxy de gerenciadores de pacotes distribuído com algumas versões do Node.js e foi introduzido no Node.js 16.9.0. Um projeto pode declarar Yarn ou pnpm e sua versão por meio do campo packageManager no package.json, e o Corepack prepara essa versão sem instalação global manual. O agrupamento e a ativação padrão variam conforme a versão do Node.js, então verifique com `corepack --version` antes de contar com ele.',
  },
}
