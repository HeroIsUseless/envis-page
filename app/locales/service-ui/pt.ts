import type { ServiceUi } from '../../lib/service-types'

export const serviceUi: ServiceUi = {
  navServices: 'Serviços',
  hubMetaTitle: 'Serviços',
  hubMetaDescription:
    'Runtimes, bancos de dados, servidores e ferramentas locais que o Envis pode instalar, configurar e isolar no macOS, Windows e Linux.',
  hubTitle: 'Serviços que o Envis pode gerenciar',
  hubLede:
    'O Envis instala, configura e isola os runtimes, bancos de dados, servidores e ferramentas locais de que seus projetos precisam. Escolha um serviço para ver o que seu painel gerencia e como ele se encaixa em um ambiente.',
  hubRunnableTitle: 'Serviços executáveis',
  hubRunnableDescription:
    'Serviços executáveis podem ser iniciados, interrompidos e reiniciados pelo Envis. Eles mantêm seu próprio diretório de dados, porta e configuração dentro do ambiente.',
  hubToolchainTitle: 'Serviços de cadeia de ferramentas',
  hubToolchainDescription:
    'Os serviços de cadeia de ferramentas são instalados e configurados pelo Envis, mas não são executados como um daemon. Ativar o ambiente coloca seus binários no PATH do terminal e exporta as variáveis de ambiente relevantes.',
  hubCategories: {
    Languages: 'Linguagens',
    Databases: 'Bancos de dados',
    Servers: 'Servidores',
    'Custom & tools': 'Personalizados e ferramentas',
  },
  hubResources: 'Mais recursos',
  serviceKindLabels: {
    Runnable: 'Executável',
    Toolchain: 'Cadeia de ferramentas',
  },
  service: 'Serviço',
  category: 'Categoria',
  type: 'Tipo',
  updated: 'Atualizado',
  whatEnvisManages: 'O que o Envis gerencia',
  configuration: 'Configuração',
  gettingStarted: 'Primeiros passos',
  notes: 'Observações',
  faq: 'Perguntas frequentes',
  furtherReading: 'Leitura complementar',
  relatedServices: 'Serviços relacionados',
  allServices: 'Todos os serviços',
  versionDownloads: 'Downloads de versões antigas',
  allVersionDownloads: 'Todos os downloads de versões',
  docs: 'Documentação do Envis',
  guides: 'Guias do Envis',
  corepackGuide: 'Guia do Corepack',
  npmGuide: 'Guia do npm registry',
}
