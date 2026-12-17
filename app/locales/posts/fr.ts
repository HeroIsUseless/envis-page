import type { PostLocalized, PostSlug } from '../../lib/post-types'

export const posts: Record<PostSlug, PostLocalized> = {
  'nodejs-versions': {
    title: "Versions de Node.js, npm et Corepack : un guide",
    description: "Du choix entre LTS et Current aux versions majeures, aux registres npm, au préfixe global et à Corepack : une carte pratique de la gestion des environnements Node.js.",
    lede: "Comprenez le rythme des versions, les capacités clés du runtime et où vont réellement les paquets npm.",
    keywords: ["versions de Node.js", "Node.js LTS", "registre npm", "préfixe npm", "Corepack", "Envis"],
  },
  'quick-start': {
    title: "Démarrage rapide d'Envis",
    description: "Un guide de démarrage pour installer Envis, créer votre premier environnement et ajouter des services.",
    lede: "Lancez-vous avec Envis en trois étapes : installer, créer un environnement et ajouter des services.",
    keywords: ["démarrage rapide Envis", "tutoriel Envis", "gestion d'environnements", "nouvel environnement"],
  },
  'envis-intro': {
    title: "Utiliser Envis",
    description: "Ce qu'est Envis, les problèmes qu'il résout et le fonctionnement des environnements, des services et de l'activation.",
    lede: "Installez, composez et basculez vos outils de développement grâce à un environnement reproductible : les concepts clés et le flux de travail typique d'Envis.",
    keywords: ["guide Envis", "tutoriel Envis", "gestion d'environnements de développement", "isolation des environnements", "Node.js", "Java", "MySQL"],
  },
  'cli-commands': {
    title: "Commandes CLI d'Envis",
    description: "Utilisation complète du terminal pour envis use, list, refresh et les commandes associées, avec alias et exemples.",
    lede: "Au-delà de l'interface graphique, basculez et inspectez les environnements Envis avec quelques commandes de terminal.",
    keywords: ["CLI Envis", "envis use", "envis list", "envis refresh", "commandes de terminal"],
  },
  modules: {
    title: "Comment fonctionne Envis",
    description: "De l'isolation des environnements et du cycle de vie des services à la CLI et à l'IPC : une visite de l'architecture d'Envis.",
    lede: "Découvrez comment Envis modélise les environnements, les services et les données de service ; comment fonctionne l'activation dans le shell ; et comment le core Rust, l'interface graphique et la CLI s'articulent.",
    keywords: ["architecture Envis", "isolation des environnements", "Tauri", "Rust", "CLI", "modules"],
  },
}
