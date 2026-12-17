# Comment fonctionne Envis

Cet article ouvre les internes d'Envis : comment les environnements sont isolés, comment les services sont installés et activés, et ce que possèdent respectivement la CLI et le frontend. L'objectif est de savoir facilement où chercher lorsqu'on lit le code source ou qu'on débogue un problème.

## Couches

Envis est un core Rust avec un frontend léger. Le frontend ne touche jamais au système de fichiers et ne lance pas de processus directement ; les opérations privilégiées passent par des wrappers IPC typés vers des commandes Tauri, et le core fait le travail.

```text
┌─────────────────────────────────────────────────────────┐
│ React UI        src/pc/**   ·   src/mobile/**           │
│   Jotai state · i18next · Tailwind tokens · Radix UI    │
├─────────────────────────────────────────────────────────┤
│ IPC layer       src/pc/ipc/** (typed invoke wrappers)   │
├─────────────────────────────────────────────────────────┤
│ Tauri commands  src-tauri/crates/envis-gui/**           │
│   windows · tray · updater · dialogs · processes        │
├─────────────────────────────────────────────────────────┤
│ envis-core      src-tauri/crates/envis-core/**          │
│   manager/** · services/** · builders/** · types/**     │
└─────────────────────────────────────────────────────────┘
```

La CLI est un quatrième point d'entrée : `envis-cli` inspecte les arguments de ligne de commande avant le démarrage de l'interface, n'initialise que les gestionnaires dont il a besoin, puis se termine. `envis use` et l'activation dans l'interface partagent la même logique du core.

## Modèle de données du core

Trois couches modélisent les données :

* **Environment** : un environnement, avec son nom, son ID, son ordre, ses horodatages, etc.
* **ServiceData** : une instance concrète de service dans un environnement, contenant le type de service, la version, le statut et des métadonnées configurables (registre, port, chemins, etc.).
* **Service** : l'implémentation d'un type de service, chargée du téléchargement, de l'installation, de la configuration, du démarrage et de l'arrêt, ainsi que des opérations de données nécessaires à son panneau.

La relation est approximativement `Environment → ServiceData → Service`. Un service ne sait comment exploiter que les programmes de son type ; un environnement ne stocke que ses propres données de service. Les gestionnaires relient les deux pour qu'ils ne se référencent pas mutuellement de façon circulaire.

## Isolation des environnements

L'isolation se fait à deux endroits :

1. **Les fichiers programme sont stockés une seule fois par type de service et par version** : `<envisFolder>/services/<serviceType>/<version>/`. Plusieurs environnements peuvent réutiliser la même version sans la télécharger à nouveau.
2. **Chaque environnement possède ses données de service** : `<envisFolder>/envs/<environmentId>/<serviceType>/<version>/` contient `service.json` ainsi que le répertoire de données, les journaux et la configuration de cet environnement. Supprimer un environnement n'affecte pas les autres et ne laisse pas d'état partagé derrière lui.

Le `<envisFolder>` par défaut est `.envis` dans le répertoire personnel de l'utilisateur, et il peut être déplacé vers un autre disque dans les paramètres.

## Activation et bloc de shell géré

Changer d'environnement revient finalement à modifier les variables d'environnement et le PATH que voit le terminal. Le `ShellManager` d'Envis maintient un bloc balisé dans `~/.zshrc`, `~/.bash_profile`, ou le profil PowerShell / `envis_autorun.cmd` sous Windows :

```text
# BEGIN Envis Environment Block
...
# END Envis Environment Block
```

Lorsqu'un environnement est activé, le core régénère le bloc avec les entrées PATH, les variables d'environnement, les alias et les répertoires de travail de chaque service de l'environnement. Il écrit aussi les commandes `envis` / `ev`, les fonctions shell et les scripts de complétion. La désactivation ne retire que le contenu de l'environnement et conserve la configuration propre aux commandes d'Envis.

Comme le bloc possède des marqueurs de début et de fin fixes, Envis peut le réécrire en toute sécurité à plusieurs reprises sans deviner le reste de votre profil de shell. C'est aussi pourquoi les marqueurs hérités écrits par les anciennes versions sont toujours reconnus et migrés.

## Modules de service

Les types de service sont définis dans le module `types` de `envis-core`, et chaque service a son propre module — `nodejs`, `python`, `mysql`, `redis`, etc. Ils implémentent un trait partagé `ServiceLifecycle` et exposent des opérations de données spécifiques au service pour leurs panneaux.

Chaque module de service est chargé de :

* construire les URL de téléchargement et les miroirs candidats ;
* télécharger, extraire, vérifier et installer ;
* déduire les versions installées, l'état d'exécution et la disponibilité ;
* générer les commandes de démarrage/arrêt et les fichiers de configuration ;
* fournir les opérations de données spécifiques au service appelées par le frontend.

**L'état d'installation est déduit.** Le core décide quelles versions sont installées et quels services sont en cours d'exécution à partir des répertoires de programme sur le disque, des données de service et de sondages. Il n'est pas stocké dans le frontend. Ainsi, même si un dossier est modifié en dehors de l'interface, rouvrir l'application affiche toujours l'état réel.

## Téléchargements et source logicielle

La source logicielle est maintenue dans des dépôts GitHub distincts (par exemple `nodejs-archive` et `python-archive`). GitHub Actions construit des archives pour chaque version et les téléverse sur GitHub Releases.

Le gestionnaire de téléchargements gère ces tâches :

* préparer plusieurs URL candidates par paquet et basculer vers la suivante dans l'ordre ;
* prendre en charge les paramètres de proxy et les téléchargements simultanés ;
* signaler la progression, la vitesse, l'annulation et les erreurs ;
* extraire dans `services/` lorsque le téléchargement est terminé.

Certains services préfèrent des miroirs régionaux. Node.js, par exemple, essaie les adresses Aliyun et TUNA avant de revenir à la source officielle.

## Configuration et import/export

Les paramètres de l'application sont enregistrés dans `.envis.json` par `AppConfigManager` : envisFolder, mode de proxy, activation ou non du dernier environnement utilisé au démarrage, désactivation ou non des autres environnements lors de l'activation de l'un d'eux, arrêt ou non de tous les services à la fermeture, programme de terminal, et plus encore. Les préférences de niveau interface comme le thème, la langue et le fournisseur d'IA restent dans le stockage local du frontend.

L'export d'environnement ne conserve que les informations pertinentes d'une machine à l'autre : type de service, version, URL de registre/miroir et champs similaires. Les chemins locaux, les répertoires de données, les mots de passe de base de données et les champs qui n'ont de sens qu'après l'initialisation sont exclus. L'import crée uniquement l'environnement et ses ServiceData ; il ne déclenche ni téléchargement ni initialisation. Vos collègues initialisent donc toujours les services sur leur propre machine.

## Frontend

Les clients desktop et mobile partagent les jetons de design et les composants de base mais ont des points d'entrée distincts :

* **Desktop** : React + Vite, shell Tauri 2, état Jotai, primitives Radix UI, i18next.
* **Mobile** : un client terminal Android qui se connecte à votre propre hôte, en réutilisant le système de design et le processus de publication.

Les pages appellent le core via des commandes encapsulées dans `src/pc/ipc`. L'état d'une page provient généralement d'une combinaison de commandes ; le core renvoie des résultats structurés et le frontend se contente de les afficher.

## Frontière CLI/GUI

`envis-cli` est un crate distinct, afin que la ligne de commande n'embarque pas Tauri. Il fait trois choses :

1. analyser les arguments ;
2. initialiser AppConfigManager / EnvironmentManager / ShellManager uniquement si nécessaire ;
3. appeler un gestionnaire pour afficher ou modifier l'état des environnements.

`envis list` ne démarre donc pas l'application desktop, et `envis use` peut changer d'environnement sans ouvrir l'interface graphique. Les deux partagent les fichiers d'état du core et le format du bloc de shell, de sorte qu'après un changement effectué d'un côté, l'autre voit le même environnement.

## Pourquoi ce design

* **Garder les opérations complexes dans le core** : l'interface, la CLI et les futurs clients partagent un même ensemble de règles, pour que rien ne diverge en « fonctionne dans l'interface, pas en ligne de commande ».
* **Les états sont déduits** : le contenu du disque et les données de service font foi ; le frontend ne fait qu'afficher le résultat.
* **L'isolation d'abord** : chaque environnement garde ses propres services et données, et changer ou supprimer laisse le moins de résidus possible.
* **Partageable sans fuite de données locales** : l'import/export se concentre sur des combinaisons logicielles reproductibles.
