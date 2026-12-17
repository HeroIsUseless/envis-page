import type { PostLocalized, PostSlug } from '../../lib/post-types'

export const posts: Record<PostSlug, PostLocalized> = {
  'nodejs-versions': {
    title: 'Versões do Node.js, npm e Corepack: um guia',
    description: 'Da escolha entre LTS e Current às versões principais, registries do npm, o prefixo global e o Corepack: um mapa prático do gerenciamento de ambientes Node.js.',
    lede: 'Entenda o ritmo de lançamentos, os principais recursos do runtime e para onde os pacotes npm realmente vão.',
    keywords: ['versões do Node.js', 'Node.js LTS', 'npm registry', 'npm prefix', 'Corepack', 'Envis'],
  },
  'quick-start': {
    title: 'Início rápido do Envis',
    description: 'Um guia de primeiros passos para instalar o Envis, criar seu primeiro ambiente e adicionar serviços.',
    lede: 'Comece a usar o Envis em três passos: instalar, criar um ambiente e adicionar serviços.',
    keywords: ['início rápido do Envis', 'tutorial do Envis', 'gerenciamento de ambientes', 'novo ambiente'],
  },
  'envis-intro': {
    title: 'Usando o Envis',
    description: 'O que é o Envis, quais problemas ele resolve e como funcionam ambientes, serviços e ativação.',
    lede: 'Instale, componha e alterne ferramentas de desenvolvimento por meio de um ambiente reproduzível: os conceitos centrais e o fluxo típico do Envis.',
    keywords: ['guia do Envis', 'tutorial do Envis', 'gerenciamento de ambiente de desenvolvimento', 'isolamento de ambientes', 'Node.js', 'Java', 'MySQL'],
  },
  'cli-commands': {
    title: 'Comandos da CLI do Envis',
    description: 'Uso completo no terminal de envis use, list, refresh e comandos relacionados, com aliases e exemplos.',
    lede: 'Além da interface gráfica, alterne e inspecione ambientes do Envis com alguns comandos de terminal.',
    keywords: ['CLI do Envis', 'envis use', 'envis list', 'envis refresh', 'comandos de terminal'],
  },
  modules: {
    title: 'Como o Envis funciona',
    description: 'Do isolamento de ambientes e dos ciclos de vida dos serviços à CLI e ao IPC: um tour por como o Envis é estruturado.',
    lede: 'Saiba como o Envis modela ambientes, serviços e dados de serviço; como funciona a ativação no shell; e como o núcleo Rust, a GUI e a CLI se encaixam.',
    keywords: ['arquitetura do Envis', 'isolamento de ambientes', 'Tauri', 'Rust', 'CLI', 'módulos'],
  },
}
