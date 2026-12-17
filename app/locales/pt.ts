import type { Translations } from './zh'

export const pt: Translations = {
  seo: {
    title: "Envis - Gerenciamento de ambientes mais inteligente",
    description: "Um gerenciador de ambientes multiplataforma que torna a troca de ambientes de desenvolvimento tão natural quanto respirar. Instalação com um clique, isolamento e exportação de configurações.",
    ogTitle: "Envis - Gerenciamento de ambientes mais inteligente",
    ogDescription: "Um gerenciador de ambientes multiplataforma: instalação com um clique, isolamento de ambientes e exportação de configurações para mais de 10 serviços.",
    keywords: ["gerenciamento de ambientes", "ferramentas de desenvolvimento", "macOS", "Windows", "Linux", "multiplataforma", "gerenciamento de versões", "Node.js", "Python", "Go", "Docker", "ambiente de desenvolvimento", "isolamento de ambientes", "gerenciamento de configurações"]
  },
  nav: {
    github: "GitHub",
    blog: "Blog",
    docs: "Docs",
    download: "Baixar"
  },
  hero: {
    badge: "Gostou do Envis? Deixe uma estrela no GitHub",
    title: "Gerenciamento de ambientes mais inteligente",
    subtitle: "Uma ferramenta multiplataforma de gerenciamento de ambientes que torna a troca de ambientes de desenvolvimento tão natural quanto respirar",
    downloadBtn: "Baixar agora",
    sourceBtn: "Ver código-fonte"
  },
  stats: {
    services: "Serviços",
    crossPlatform: "Multiplataforma",
    platformSupport: "Todas as plataformas",
    openSource: "Código aberto",
    license: "Licença GPL-3.0"
  },
  why: {
    title: "Por que o Envis",
    description: "O Envis integra instalação, isolamento, troca e compartilhamento em um único fluxo. Mesmo com várias stacks, cada ambiente permanece claro, controlado e reproduzível.",
    items: [
      { title: "Instale mais rápido", desc: "Obtenha serviços, versões e dependências sob demanda sem juntar comandos.", metric: "1 clique", label: "para instalar" },
      { title: "Troque com segurança", desc: "Salve um conjunto de versões por projeto para que projetos legados e stacks modernas nunca entrem em conflito.", metric: "0", label: "conflitos globais" },
      { title: "Veja tudo", desc: "Reúna status de execução, recursos do sistema e configurações de serviços em uma única visão.", metric: "10+", label: "serviços gerenciados" },
      { title: "Leve para qualquer lugar", desc: "Exporte uma configuração completa e reproduza-a rapidamente em outra máquina.", metric: "1 arquivo", label: "entre dispositivos" }
    ]
  },
  features: {
    title: "Recursos principais",
    oneClickInstall: {
      title: "Instalação com um clique",
      desc: "Baixe, configure e inicie serviços automaticamente"
    },
    isolation: {
      title: "Isolamento de ambientes",
      desc: "Isolamento total entre projetos, sem interferência"
    },
    export: {
      title: "Exportação de configuração",
      desc: "Exporte e importe configurações de ambiente com um clique"
    },
    secure: {
      title: "Seguro e confiável",
      desc: "Executa localmente, com controle total dos seus dados"
    }
  },
  quickStart: {
    title: "Início rápido",
    step1: {
      title: "Criar",
      desc: "Novo ambiente"
    },
    step2: {
      title: "Configurar",
      desc: "Configuração de serviços"
    },
    step3: {
      title: "Executar",
      desc: "Início com um clique"
    }
  },
  scenarios: {
    title: "Casos de uso",
    rapid: {
      title: "Configuração rápida de ambiente",
      desc: "Configurar ambientes para novos projetos costuma ser difícil, com downloads problemáticos, configurações complexas e erros de dependência. O Envis simplifica isso com instalação em um clique, eliminando a configuração manual e a solução de problemas de dependências para deixar seu projeto rodando imediatamente."
    },
    switch: {
      title: "Troca fluida entre vários projetos",
      desc: "Ao trabalhar em vários projetos, um pode exigir Node 14, Java 8 e MySQL, enquanto outro precisa de Node 20, Java 11 e MariaDB. Alternar entre projetos significa lidar com várias configurações de ambiente. O Envis permite trocar de ambiente com um clique para gerenciar com facilidade dependências complexas de projetos."
    },
    team: {
      title: "Padronização de ambientes em equipe",
      desc: "Configurar ambientes em cada computador é trabalhoso. O Envis permite exportar e importar configurações de ambiente, viabilizando a configuração idêntica com um clique em todas as máquinas. Elimine o problema de 'funciona na minha máquina' e garanta ambientes de desenvolvimento consistentes para todos os membros da equipe, assegurando a execução estável do projeto em dispositivos diferentes."
    }
  },
  showcase: {
    eyebrow: "Interface",
    title: "Um espaço de trabalho para o ambiente de cada projeto",
    description: "Pare de alternar entre instaladores, terminais, arquivos de configuração e configurações do sistema. O Envis reúne todo o ciclo de vida do ambiente em um único espaço de trabalho claro.",
    items: [
      {
        number: "01",
        title: "Crie um ambiente isolado para o projeto",
        desc: "Dê um nome a um espaço de trabalho dedicado, com seus próprios serviços e versões. Mantenha o sistema limpo e os outros projetos intactos.",
        image: "/docs/en/showcase-en-1.png",
        alt: "Criando um novo ambiente de desenvolvimento isolado no Envis"
      },
      {
        number: "02",
        title: "Escolha os serviços e versões de que precisa",
        desc: "Combine linguagens, bancos de dados e servidores conforme o projeto. Reutilize versões instaladas ou baixe outra quando necessário.",
        image: "/docs/en/showcase-en-2.png",
        alt: "Selecionando uma versão de serviço Node.js no Envis"
      },
      {
        number: "03",
        title: "Mantenha o controle total dos detalhes",
        desc: "Configure registries, prefixos de instalação e parâmetros de execução por serviço. O Envis elimina a repetição sem esconder os controles que os desenvolvedores precisam.",
        image: "/docs/en/showcase-en-3.png",
        alt: "Configurando parâmetros de ambiente do Node.js no Envis"
      }
    ]
  },
  workflow: {
    eyebrow: "Fluxo de trabalho",
    title: "O gerenciamento de ambientes deveria ser assim tão direto",
    description: "Transforme o trabalho de configuração frequente e propenso a erros em um fluxo de quatro etapas visível, reutilizável e portátil.",
    items: [
      { title: "Criar", desc: "Crie um espaço de trabalho isolado para cada projeto sem interferir nas ferramentas globais." },
      { title: "Compor", desc: "Adicione linguagens, bancos de dados, servidores e serviços personalizados conforme necessário." },
      { title: "Alternar", desc: "Mantenha vários conjuntos de versões e mude de projeto em um único passo." },
      { title: "Transferir", desc: "Exporte a configuração completa para que outra máquina possa reproduzi-la rapidamente." }
    ]
  },
  capabilities: {
    eyebrow: "Capacidades",
    title: "Detalhes feitos para o trabalho real de desenvolvimento",
    description: "Do uso diário à integração de novos membros da equipe, os essenciais estão em uma única ferramenta local.",
    items: [
      { title: "Várias versões", desc: "Mantenha várias versões de um serviço e ative-as por ambiente." },
      { title: "Visão geral dos serviços", desc: "Veja rapidamente os estados em execução, parado e instalado." },
      { title: "Monitoramento do sistema", desc: "Acompanhe CPU, memória, disco e rede em um só lugar." },
      { title: "Comandos rápidos", desc: "Vincule pastas do projeto, editores e comandos frequentes a um ambiente." },
      { title: "Serviços personalizados", desc: "Use suas próprias ferramentas além do catálogo integrado." },
      { title: "Gerenciamento de Hosts", desc: "Gerencie e troque domínios locais de projetos junto com o ambiente." },
      { title: "Importação e exportação", desc: "Reproduza configurações sem instruções de integração dispersas." },
      { title: "Local em primeiro lugar", desc: "Mantenha configurações e dados dos projetos no seu dispositivo, sob seu controle." }
    ]
  },
  audience: {
    eyebrow: "Público",
    title: "Menos atrito sozinho. Mais consistência em equipe.",
    items: [
      { title: "Desenvolvedores com vários projetos", desc: "Mantenha projetos novos e legados sem alterar manualmente uma cadeia de dependências." },
      { title: "Desenvolvedores full-stack e independentes", desc: "Combine front-end, back-end, bancos de dados e serviços locais em uma única interface." },
      { title: "Equipes de engenharia", desc: "Compartilhe configurações reproduzíveis e reduza o custo de integração e colaboração." }
    ]
  },
  faq: {
    eyebrow: "FAQ",
    title: "Algumas coisas para saber antes de começar",
    items: [
      { question: "O Envis é gratuito?", answer: "Sim. O Envis é um projeto de código aberto lançado sob a Licença GPL-3.0 e pode ser baixado e usado gratuitamente." },
      { question: "Quais sistemas operacionais são suportados?", answer: "O Envis foi criado para macOS, Windows e Linux. Esta página oferece atualmente a versão para macOS Apple Silicon; acompanhe o GitHub Releases para outras plataformas." },
      { question: "Ele vai modificar meu ambiente global?", answer: "O Envis foi projetado para isolar serviços e versões entre projetos, minimizando alterações no ambiente global do seu sistema." },
      { question: "Quais serviços ele pode gerenciar?", answer: "Abrange linguagens comuns, bancos de dados, servidores, Hosts e serviços personalizados, com mais integrações planejadas." },
      { question: "Como uma equipe pode usar o Envis?", answer: "Exporte o ambiente de um projeto e peça aos colegas de equipe que o importem para estabelecer uma configuração consistente mais rapidamente." }
    ]
  },
  finalCta: {
    eyebrow: "Código aberto · Local em primeiro lugar · Multiplataforma",
    title: "Guarde seu tempo para o código, não para configurar ambientes",
    description: "Baixe o Envis e crie seu primeiro ambiente de desenvolvimento reutilizável.",
    download: "Baixar para macOS",
    release: "Ver GitHub Releases"
  },
  footer: {
    copyright: "© 2025 Envis",
    openSource: "Código aberto",
    github: "GitHub"
  },
  ui: {
    mainNav: "Navegação principal",
    footer: "Rodapé",
    home: "Início",
    blog: "Blog",
    docs: "Docs",
    backToHome: "Voltar ao início",
    backToEnvisHome: "Voltar para o início do Envis",
    allArticles: "Todos os artigos",
    tutorial: "Tutorial",
    article: "Artigo",
    tutorials: "Tutoriais",
    articles: "Artigos",
    blogEyebrow: "Envis Dev Notes",
    blogHeroTitle: "Entenda as ferramentas e os sistemas por trás delas",
    blogHeroDescription: "Tutoriais e notas técnicas sobre ambientes de desenvolvimento, runtimes, gerenciadores de pacotes e o uso do Envis.",
    blogTitle: "Blog de desenvolvedores do Envis",
    blogDescription: "O blog de desenvolvedores do Envis: ambientes de desenvolvimento, runtimes, gerenciadores de pacotes e prática de engenharia.",
    articleCount: "{n} artigos",
    readTime: "{n} min de leitura",
    themeLight: "Claro",
    themeDark: "Escuro",
    switchToLight: "Mudar para o modo claro",
    switchToDark: "Mudar para o modo escuro",
    switchLanguage: "Alterar idioma",
    language: "Idioma",
    docsEyebrow: "Docs",
    docsTitle: "Documentação do Envis",
    docsDescription: "Da instalação aos detalhes internos: aprenda a usar o Envis, sua linha de comando e como seus módulos são projetados."
  }
}
