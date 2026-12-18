# Utiliser Envis

Envis est un gestionnaire d'environnements de développement libre, open source et multiplateforme. Il réunit le téléchargement, l'installation, la configuration, le changement de version et le démarrage ou l'arrêt d'outils de développement au même endroit, pour que chaque projet dispose d'un environnement isolé et reproductible.

![Interface d'Envis](./1.jpg)

## Ce que résout Envis

* Configurer un nouveau projet est pénible : les téléchargements échouent, la configuration est délicate, les dépendances entrent en conflit et vous finissez par assembler des commandes à partir de la documentation.
* Passer d'un projet à l'autre est pénible : le projet A a besoin de Node.js 14, Java 8 et MySQL, tandis que le projet B a besoin de Node.js 20, Java 11 et MariaDB. Chaque changement impose de reconfigurer l'environnement.

Envis introduit deux concepts : les **environnements** et les **services**. Un environnement peut contenir plusieurs services, et l'activer rend tous ses services disponibles ensemble.

## Concepts clés

Un **environnement** est un espace de travail dédié à un projet. Il possède son propre ensemble de services, de versions et de données, et son activation n'affecte pas les autres environnements.

Un **service** est un outil ou un runtime au sein d'un environnement, par exemple Node.js, Java, Python, MySQL, Redis ou Nginx. Les services se répartissent en deux groupes :

* **Services exécutables** : ils peuvent être démarrés, arrêtés et redémarrés directement dans Envis, par exemple MySQL, PostgreSQL, Redis et Nginx.
* **Services de chaîne d'outils** : ils sont installés et configurés dans Envis mais s'utilisent principalement depuis le terminal, par exemple Node.js, Java, Python, Rust et Go.

## Flux de travail de base

### 1. Créer un environnement

Ouvrez Envis et créez un environnement depuis la page d'accueil. Donnez-lui un nom qui décrit son objectif. Des projets différents devraient généralement utiliser des environnements différents, tandis que des projets liés peuvent en partager un.

![Créer un environnement](./2.jpg)

### 2. Ajouter un service

Ouvrez l'environnement et ajoutez un service. Choisissez le type de service et la version. Par exemple, ajoutez un service Node.js à ce projet :

![Ajouter un service](./3.jpg)

Si cette version n'a pas encore été téléchargée, Envis la télécharge, l'extrait et l'installe automatiquement, puis l'ajoute à l'environnement courant. Les nouveaux services sont activés par défaut, et vous pouvez basculer leur activation depuis le panneau du service.

![Activer un service](./4.jpg)

### 3. Configurer le service

Depuis le panneau du service, vous pouvez modifier visuellement la version, le registre, le préfixe d'installation, le port, le répertoire de données et les options de démarrage. Pour Node.js, par exemple, vous pouvez changer de registre npm en un clic et définir le préfixe d'installation global ; Envis configure aussi les entrées PATH correspondantes.

Node.js 14 n'a pas de build officiel macOS ARM64, et Envis affiche un avertissement de compatibilité sur les Mac Apple Silicon. Dans ce cas, lancez un terminal x64 via Rosetta 2. Consultez l'article Node.js pour plus de détails.

### 4. Changer d'environnement

Activez un environnement depuis la liste pour y basculer. Envis enregistre cet environnement comme le plus récemment utilisé et, par défaut, désactive les autres environnements actifs pour que deux ensembles d'outils n'entrent pas en concurrence dans le PATH. Ces deux comportements peuvent être modifiés dans les paramètres.

## Ce qui se passe lors de l'activation

Envis ne modifie pas définitivement votre PATH global. Il maintient à la place un bloc géré dans votre profil de shell, comme `~/.zshrc` ou `~/.bash_profile` sous macOS/Linux, ou le profil PowerShell / `envis_autorun.cmd` sous Windows. Le bloc commence par `# BEGIN Envis Environment Block` et se termine par `# END Envis Environment Block`.

Activer un environnement réécrit ce bloc avec les répertoires exécutables de tous les services de l'environnement, ainsi que les variables d'environnement, les alias et le répertoire de travail nécessaires. La désactivation efface le contenu de l'environnement du bloc tout en conservant la configuration propre aux commandes d'Envis. Les terminaux déjà ouverts doivent recharger leur configuration (ouvrir un nouveau terminal ou exécuter `envis refresh`) avant de voir le nouvel environnement.

Voir [Comment fonctionne Envis](/blog/modules/) pour les détails d'implémentation.

## D'où viennent les téléchargements

Envis maintient sa propre source logicielle. Les paquets d'installation de nombreux services sont construits par GitHub Actions et publiés sur des GitHub Releases dédiées (par exemple `mysql-archive` et `python-archive`). Ainsi, des anciennes versions qui ne sont plus proposées par l'éditeur peuvent encore être installées tant que l'archive les conserve.

Les téléchargements essaient plusieurs URL candidates et passent à la suivante en cas d'échec. Certains services disposent aussi de miroirs régionaux, comme les miroirs Aliyun et TUNA pour Node.js. Le téléchargement, la vérification et l'extraction sont pris en charge par le gestionnaire de téléchargements du core ; le frontend n'affiche que la progression.

## Exporter et partager des environnements

Les environnements peuvent être exportés sous forme de configuration portable. Seules les informations pertinentes d'une machine à l'autre sont conservées, comme les URL de dépôts/miroirs, les types de services et les versions ; les chemins locaux, les répertoires de données et les mots de passe de base de données sont exclus. Vos collègues peuvent importer le fichier pour obtenir le même ensemble d'outils, puis l'initialiser et le démarrer sur leur propre machine.

## Services pris en charge

Envis couvre les langages, bases de données, serveurs et outils de développement courants, notamment Node.js, Python, Java, Rust, Go, PHP, C# / .NET, NASM, MySQL, MariaDB, PostgreSQL, MongoDB, Redis, Nginx, Apache, Dnsmasq, les services personnalisés et la gestion des Hosts.

Ensuite, lisez [Commandes CLI d'Envis](/blog/cli-commands/) et [Comment fonctionne Envis](/blog/modules/).
