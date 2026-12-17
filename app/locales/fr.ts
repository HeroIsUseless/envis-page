import type { Translations } from './zh'

export const fr: Translations = {
  seo: {
    title: "Envis - Un outil de gestion d'environnements plus intelligent",
    description: "Un gestionnaire d'environnements multiplateforme qui rend le changement d'environnement de développement aussi naturel que la respiration. Installation en un clic, isolation et export de configuration.",
    ogTitle: "Envis - Un outil de gestion d'environnements plus intelligent",
    ogDescription: "Un gestionnaire d'environnements multiplateforme : installation en un clic, isolation des environnements et export de configuration pour plus de 10 services.",
    keywords: ["gestion d'environnements", "outils de développement", "macOS", "Windows", "Linux", "multiplateforme", "gestion de versions", "Node.js", "Python", "Go", "Docker", "environnement de développement", "isolation des environnements", "gestion de configuration"]
  },
  nav: {
    github: "GitHub",
    blog: "Blog",
    docs: "Docs",
    download: "Télécharger"
  },
  hero: {
    badge: "Mettez une étoile à Envis sur GitHub si vous l'aimez",
    title: "Gestion d'environnements plus intelligente",
    subtitle: "Un outil de gestion d'environnements multiplateforme qui rend le changement d'environnement de développement aussi naturel que la respiration",
    downloadBtn: "Télécharger maintenant",
    sourceBtn: "Voir le code source"
  },
  stats: {
    services: "Services",
    crossPlatform: "Multiplateforme",
    platformSupport: "Toutes plateformes",
    openSource: "Open source",
    license: "Licence GPL-3.0"
  },
  why: {
    title: "Pourquoi Envis",
    description: "Envis réunit l'installation, l'isolation, le changement et le partage dans un seul flux de travail. Même avec plusieurs piles technologiques, chaque environnement reste clair, maîtrisé et reproductible.",
    items: [
      { title: "Installer plus vite", desc: "Obtenez les services, versions et dépendances à la demande, sans assembler des commandes.", metric: "1 clic", label: "pour installer" },
      { title: "Basculer en toute sécurité", desc: "Enregistrez un ensemble de versions par projet pour que les projets existants et les piles modernes ne s'entrechoquent jamais.", metric: "0", label: "conflit global" },
      { title: "Tout voir", desc: "Réunissez l'état d'exécution, les ressources système et les paramètres des services dans une seule vue.", metric: "10+", label: "services gérés" },
      { title: "Partout avec vous", desc: "Exportez une configuration complète et reproduisez-la rapidement sur une autre machine.", metric: "1 fichier", label: "entre appareils" }
    ]
  },
  features: {
    title: "Fonctionnalités principales",
    oneClickInstall: {
      title: "Installation en un clic",
      desc: "Télécharge, configure et démarre les services automatiquement"
    },
    isolation: {
      title: "Isolation des environnements",
      desc: "Isolation complète entre les projets, sans interférences"
    },
    export: {
      title: "Export de configuration",
      desc: "Export et import des configurations d'environnement en un clic"
    },
    secure: {
      title: "Sûr et fiable",
      desc: "Fonctionne localement, contrôle total de vos données"
    }
  },
  quickStart: {
    title: "Démarrage rapide",
    step1: {
      title: "Créer",
      desc: "Nouvel environnement"
    },
    step2: {
      title: "Configurer",
      desc: "Configuration des services"
    },
    step3: {
      title: "Lancer",
      desc: "Démarrage en un clic"
    }
  },
  scenarios: {
    title: "Cas d'usage",
    rapid: {
      title: "Mise en place rapide d'un environnement",
      desc: "Configurer un environnement pour un nouveau projet s'avère souvent difficile : téléchargements compliqués, configurations complexes et erreurs de dépendances. Envis simplifie tout cela grâce à l'installation en un clic, en supprimant la configuration manuelle et le dépannage des dépendances pour que votre projet tourne immédiatement."
    },
    switch: {
      title: "Changement fluide entre plusieurs projets",
      desc: "Quand on travaille sur plusieurs projets, l'un peut nécessiter Node 14, Java 8 et MySQL, tandis qu'un autre demande Node 20, Java 11 et MariaDB. Passer d'un projet à l'autre revient à jongler avec plusieurs configurations d'environnement. Envis permet de changer d'environnement en un clic pour gérer sans effort des dépendances de projet complexes."
    },
    team: {
      title: "Environnements d'équipe standardisés",
      desc: "Configurer l'environnement sur chaque ordinateur est fastidieux. Envis prend en charge l'export et l'import des configurations d'environnement, permettant de mettre en place des environnements identiques sur toutes les machines en un clic. Fini le « ça marche sur ma machine » : tous les membres de l'équipe disposent d'environnements de développement cohérents, ce qui garantit l'exécution stable du projet sur différents appareils."
    }
  },
  showcase: {
    eyebrow: "Interface",
    title: "Un seul espace de travail pour l'environnement de chaque projet",
    description: "Fini les allers-retours entre installateurs, terminaux, fichiers de configuration et paramètres système. Envis réunit tout le cycle de vie de l'environnement dans un espace de travail clair.",
    items: [
      {
        number: "01",
        title: "Créer un environnement de projet isolé",
        desc: "Nommez un espace de travail dédié avec ses propres services et versions. Le système reste propre et les autres projets intacts.",
        image: "/docs/en/showcase-en-1.png",
        alt: "Création d'un nouvel environnement de développement isolé dans Envis"
      },
      {
        number: "02",
        title: "Choisir les services et versions dont vous avez besoin",
        desc: "Combinez langages, bases de données et serveurs selon le projet. Réutilisez les versions installées ou téléchargez-en une autre au besoin.",
        image: "/docs/en/showcase-en-2.png",
        alt: "Sélection d'une version du service Node.js dans Envis"
      },
      {
        number: "03",
        title: "Garder le contrôle total des détails",
        desc: "Configurez les registres, les prefix d'installation et les paramètres d'exécution pour chaque service. Envis supprime la répétition sans masquer les réglages dont les développeurs ont besoin.",
        image: "/docs/en/showcase-en-3.png",
        alt: "Configuration des paramètres d'environnement Node.js dans Envis"
      }
    ]
  },
  workflow: {
    eyebrow: "Flux de travail",
    title: "La gestion d'environnements devrait être aussi directe",
    description: "Transformez une configuration fréquente et source d'erreurs en un flux en quatre étapes, visible, réutilisable et portable.",
    items: [
      { title: "Créer", desc: "Créez un espace de travail isolé pour chaque projet sans perturber les outils globaux." },
      { title: "Composer", desc: "Ajoutez langages, bases de données, serveurs et services personnalisés selon vos besoins." },
      { title: "Basculer", desc: "Conservez plusieurs ensembles de versions et passez d'un projet à l'autre en une étape." },
      { title: "Transférer", desc: "Exportez la configuration complète pour qu'une autre machine la reproduise rapidement." }
    ]
  },
  capabilities: {
    eyebrow: "Capacités",
    title: "Des détails conçus pour le vrai travail de développement",
    description: "Du changement quotidien à l'intégration dans l'équipe, l'essentiel tient dans un seul outil local.",
    items: [
      { title: "Plusieurs versions", desc: "Conservez plusieurs versions d'un service et activez-les par environnement." },
      { title: "Vue d'ensemble des services", desc: "Voyez d'un coup d'œil les états en cours d'exécution, arrêtés et installés." },
      { title: "Surveillance système", desc: "Suivez le CPU, la mémoire, le disque et le réseau au même endroit." },
      { title: "Commandes rapides", desc: "Associez des dossiers de projet, des éditeurs et des commandes fréquentes à un environnement." },
      { title: "Services personnalisés", desc: "Ajoutez vos propres outils au-delà du catalogue intégré." },
      { title: "Gestion des Hosts", desc: "Gérez et basculez les domaines de projet locaux avec l'environnement." },
      { title: "Import et export", desc: "Reproduisez des configurations sans instructions d'intégration éparpillées." },
      { title: "Local d'abord", desc: "Gardez la configuration et les données de projet sur votre appareil, sous votre contrôle." }
    ]
  },
  audience: {
    eyebrow: "Pour qui",
    title: "Moins de friction en solo. Plus de cohérence en équipe.",
    items: [
      { title: "Développeurs multi-projets", desc: "Maintenez des projets récents et hérités sans changer manuellement une chaîne de dépendances." },
      { title: "Développeurs full-stack et indépendants", desc: "Composez frontend, backend, bases de données et services locaux dans une seule interface." },
      { title: "Équipes d'ingénierie", desc: "Partagez des configurations reproductibles et réduisez les coûts d'intégration et de collaboration." }
    ]
  },
  faq: {
    eyebrow: "FAQ",
    title: "Quelques points à connaître avant de commencer",
    items: [
      { question: "Envis est-il gratuit ?", answer: "Oui. Envis est un projet open source publié sous licence GPL-3.0, téléchargeable et utilisable gratuitement." },
      { question: "Quels systèmes d'exploitation sont pris en charge ?", answer: "Envis est conçu pour macOS, Windows et Linux. Cette page propose actuellement le build macOS Apple Silicon ; suivez GitHub Releases pour les autres plateformes." },
      { question: "Va-t-il modifier mon environnement global ?", answer: "Envis est conçu pour isoler les services et les versions entre les projets, en limitant les modifications de l'environnement global de votre système." },
      { question: "Quels services peut-il gérer ?", answer: "Il couvre les langages courants, les bases de données, les serveurs, les Hosts et les services personnalisés, avec d'autres intégrations prévues." },
      { question: "Comment une équipe peut-elle utiliser Envis ?", answer: "Exportez l'environnement d'un projet et invitez vos collègues à l'importer pour mettre en place une configuration cohérente plus rapidement." }
    ]
  },
  finalCta: {
    eyebrow: "Open source · Local d'abord · Multiplateforme",
    title: "Gardez votre temps pour le code plutôt que pour la configuration",
    description: "Téléchargez Envis et créez votre premier environnement de développement réutilisable.",
    download: "Télécharger pour macOS",
    release: "Voir les versions GitHub"
  },
  footer: {
    copyright: "© 2025 Envis",
    openSource: "Open source",
    github: "GitHub"
  },
  ui: {
    mainNav: "Navigation principale",
    footer: "Pied de page",
    home: "Accueil",
    blog: "Blog",
    docs: "Docs",
    backToHome: "Retour à l'accueil",
    backToEnvisHome: "Retour à l'accueil Envis",
    allArticles: "Tous les articles",
    tutorial: "Tutoriel",
    article: "Article",
    tutorials: "Tutoriels",
    articles: "Articles",
    blogEyebrow: "Envis Dev Notes",
    blogHeroTitle: "Comprendre les outils et les systèmes derrière eux",
    blogHeroDescription: "Tutoriels et notes techniques sur les environnements de développement, les runtimes, les gestionnaires de paquets et l'utilisation d'Envis.",
    blogTitle: "Le blog des développeurs Envis",
    blogDescription: "Le blog développeurs d'Envis : environnements de développement, runtimes, gestionnaires de paquets et pratique de l'ingénierie.",
    articleCount: "{n} articles",
    readTime: "{n} min de lecture",
    themeLight: "Clair",
    themeDark: "Sombre",
    switchToLight: "Passer en mode clair",
    switchToDark: "Passer en mode sombre",
    switchLanguage: "Changer de langue",
    language: "Langue",
    docsEyebrow: "Docs",
    docsTitle: "Docs Envis",
    docsDescription: "De l'installation aux internes : apprenez à utiliser Envis, sa ligne de commande et la conception de ses modules."
  }
}
