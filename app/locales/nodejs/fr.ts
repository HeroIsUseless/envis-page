import type { NodejsArticleContent } from '../../lib/nodejs-types'

export const nodejs: NodejsArticleContent = {
  intro: {
    heading: "Node.js et ses lignes de version",
    body: "Node.js est un runtime JavaScript construit sur le moteur V8 de Chrome. Il est largement utilisé pour les outils web, les applications serveur et l'automatisation. Le site officiel propose généralement à la fois des lignes de version LTS et Current.",
    ltsBody: "Les versions Long Term Support privilégient la stabilité et les mises à jour de sécurité et constituent le choix recommandé pour la production. Envis ne fournit que les versions LTS.",
    currentBody: "Current livre les nouvelles fonctionnalités plus tôt, reçoit des mises à jour plus fréquentes, a une durée de vie plus courte et peut demander plus de travail de compatibilité. Elle convient surtout à l'évaluation et aux tests.",
    note: "Le calendrier des versions de Node.js peut changer. Choisissez les versions selon le statut LTS et les dates de maintenance indiqués sur la page officielle Releases plutôt que de vous fier uniquement à la parité des numéros de version.",
    schedule: "Selon le plan annoncé, Node.js 27 met fin à la distinction impair/paire entre Current et LTS. Une version majeure est prévue chaque mois d'avril, avec des numéros majeurs alignés sur les années : Node.js 27 en 2027, Node.js 28 en 2028, et ainsi de suite. Vérifiez toujours le statut final sur le calendrier officiel.",
  },
  releases: {
    heading: "De Node.js 14 à 26",
    intro: "Envis fournit Node.js 14 jusqu'à la dernière version LTS prise en charge. Les versions plus anciennes sont omises en raison de leur faible utilisation. Voici les capacités notables de chaque ligne majeure.",
    items: [
      { date: "Avril 2020", detail: "Ajout du chaînage optionnel (?.) et de la coalescence des valeurs nulles (??), avec une prise en charge nettement améliorée des modules ES et plus besoin du drapeau --experimental-modules." },
      { date: "Avril 2021", detail: "Ajout des builds officiels Apple Silicon et introduction de Corepack pour gérer des gestionnaires de paquets comme Yarn et pnpm." },
      { date: "Avril 2022", detail: "Intégration de l'API Fetch basée sur Undici et de l'API Web Streams, adoption encouragée du protocole node: pour les modules intégrés et passage à OpenSSL 3.0." },
      { date: "Avril 2023", detail: "Stabilisation du test runner, ajout de Single Executable Applications (SEA) et activation de Fetch et WASI par défaut." },
      { date: "Avril 2024", detail: "Ajout de la prise en charge de require() pour les modules ESM synchrones, stabilisation du Watch Mode (--watch), introduction d'un client WebSocket et mise à niveau vers V8 12.4." },
      { date: "Mai 2025", detail: "Inclusion d'OpenSSL 3.5, prise en charge des import attributes pour les modules JSON, extension du test runner et mise à niveau vers V8 13.x." },
      { date: "Mai 2026", detail: "Poursuite avec une génération de V8 plus récente et de nouvelles fonctionnalités du langage JavaScript, tout en supprimant les API dépréciées. Consultez les notes de version officielles pour les fonctionnalités exactes et leur niveau de stabilité." },
    ],
    appleTitle: "Node.js 14 sur Apple Silicon",
    appleBody: "Node.js 14 n'a pas de build officiel macOS ARM64, et Envis fournit le build x64. Sur un Mac Apple Silicon, exécutez un Terminal x64 via Rosetta 2 : ouvrez Finder → Applications → Utilitaires, sélectionnez Terminal, choisissez « Lire les informations » et cochez « Ouvrir avec Rosetta », puis relancez Terminal. Envis affiche un avertissement de compatibilité lorsqu'il détecte cette combinaison.",
  },
  registry: {
    heading: "Registre npm : d'où viennent les paquets",
    body: "npm est le gestionnaire de paquets par défaut installé avec Node.js. Le registre npm est un service central de distribution des paquets JavaScript. Lorsque vous exécutez `npm install <package>`, le client télécharge les paquets depuis le registre configuré.",
    official: "Registre officiel : ",
    npmmirror: "npmmirror : ",
    tencent: "Miroir Tencent Cloud : ",
    envBody: "La variable d'environnement `NPM_CONFIG_REGISTRY` sélectionne temporairement un registre. La définir dans votre profil de shell la fait s'appliquer aux commandes suivantes. Envis utilise cette variable pour proposer un changement de registre en un clic.",
  },
  packages: {
    heading: "Paquets locaux, paquets globaux et résolution des modules",
    body: "Les dépendances du projet sont installées dans le `node_modules/` du projet courant. Les paquets installés avec `npm install -g <package>` vont dans un emplacement global déterminé par le paramètre prefix de npm.",
    macLinux: "Emplacement courant macOS/Linux : ",
    windows: "Emplacement courant Windows : ",
    nvm: "Avec nvm : ",
    note: "Ne confondez pas les emplacements d'installation npm avec la résolution des modules Node.js. Un import/require normal recherche node_modules depuis le répertoire courant puis remonte les répertoires parents, mais ne recherche pas le node_modules global par défaut. Les installations globales servent surtout à fournir des outils en ligne de commande.",
  },
  prefix: {
    heading: "NPM_CONFIG_PREFIX et PATH",
    body1: "La variable d'environnement `NPM_CONFIG_PREFIX` modifie temporairement le préfixe utilisé pour les installations globales npm. Sous macOS/Linux, les paquets vont normalement dans `<prefix>/lib/node_modules/` et les liens exécutables dans `<prefix>/bin/`. Sous Windows, les paquets vont dans `<prefix>\\node_modules\\` et les exécutables directement dans `<prefix>\\`.",
    body2: "Changer le préfixe ne déplace pas le runtime Node.js. Pour appeler directement les commandes installées globalement, ajoutez `<prefix>/bin` au PATH sous macOS/Linux, ou `<prefix>` sous Windows. Envis met automatiquement à jour le PATH lorsque vous modifiez le préfixe dans l'interface.",
  },
  corepack: {
    heading: "Corepack",
    body: "Corepack est un proxy de gestionnaires de paquets distribué avec certaines versions de Node.js, introduit dans Node.js 16.9.0. Un projet peut déclarer Yarn ou pnpm et sa version via le champ packageManager de package.json, et Corepack prépare cette version sans installation globale manuelle. L'inclusion et l'activation par défaut varient selon la version de Node.js ; vérifiez donc avec `corepack --version` avant de vous y fier.",
  },
}
