# Démarrage rapide d'Envis

Quelques étapes suffisent pour créer et exécuter un environnement de développement isolé avec Envis.

## 1. Télécharger et installer

Téléchargez l'installateur pour votre plateforme depuis ce site ou depuis [GitHub Releases](https://github.com/xopenbeta/envis-app/releases), puis ouvrez Envis.

## 2. Créer un environnement

Sur la page d'accueil, créez un environnement et donnez-lui un nom qui décrit son objectif, tel que `demo-app`. Un environnement est un espace de travail isolé doté de ses propres services et versions.

## 3. Ajouter un service

Ouvrez l'environnement, ajoutez un service et choisissez son type et sa version. Par exemple, ajoutez Node.js 20 :

* Si cette version n'est pas encore téléchargée, Envis la télécharge et l'installe automatiquement.
* Une fois l'installation terminée, le service est ajouté à l'environnement et activé par défaut.
* Vous pouvez aussi l'activer ou le désactiver plus tard depuis le panneau du service.

## 4. Activer et l'utiliser dans le terminal

L'activation de l'environnement écrit ses chemins de services et ses variables dans le bloc de shell géré. Ouvrez un nouveau terminal et ses commandes Node.js, mysql et autres sont prêtes à l'emploi :

```bash
node -v
npm -v
```

Pour les services qui doivent continuer à fonctionner en arrière-plan, comme MySQL, Redis et Nginx, utilisez les boutons démarrer, arrêter et redémarrer du panneau du service.

## Étapes suivantes

* [Utiliser Envis](/blog/envis-intro/) : comprendre les environnements et les services, ainsi que le flux de travail complet.
* [Commandes CLI d'Envis](/blog/cli-commands/) : changer d'environnement et l'inspecter depuis le terminal.
* [Comment fonctionne Envis](/blog/modules/) : découvrir l'implémentation d'Envis et ses choix.
