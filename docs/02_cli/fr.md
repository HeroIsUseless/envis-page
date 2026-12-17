# Commandes CLI d'Envis

Outre l'interface graphique, Envis propose un petit ensemble de commandes de terminal pour activer, inspecter et actualiser les environnements depuis votre shell.

Lancer `envis` ou `ev` sans argument ouvre toujours l'interface graphique. La branche CLI ne s'exécute que lorsqu'une sous-commande est fournie.

## Vue d'ensemble des commandes

| Commande | Description |
| --- | --- |
| `envis use <name-or-id>` | Active l'environnement indiqué. Recherche d'abord par ID d'environnement, puis par nom exact d'environnement ; l'activation désactive les autres environnements actifs. |
| `envis list` / `envis ls` | Liste tous les environnements et marque l'actif avec `*`. Affiche le nom et les 8 premiers caractères de l'ID. |
| `envis refresh` / `envis rs` | Actualise la configuration de l'environnement Envis dans le shell courant. La commande elle-même ne fait rien ; le wrapper du shell effectue le rechargement. |
| `envis --help` / `envis -h` | Affiche l'aide. |
| `envis --version` / `envis -v` | Affiche la version actuelle. |
| `envis --complete-use` | Commande interne qui affiche tous les noms d'environnement, un par ligne, pour la complétion shell. |

## Alias et raccourcis

Envis raccourcit quelques commandes fréquemment utilisées :

* `ev` est un point d'entrée plus court pour `envis`
* `ls` est un alias de `list`
* `rs` est un alias de `refresh`
* `-h` est l'abréviation de `--help`
* `-v` est l'abréviation de `--version`

Ces formes sont toutes équivalentes :

```bash
envis list
ev list
envis ls
ev ls
```

## Intégration au shell

Au démarrage, Envis écrit ses commandes, ses alias et sa complétion dans un bloc géré de votre profil de shell. Après avoir ouvert un nouveau terminal, vous pouvez utiliser `envis` et `ev` directement et compléter les noms d'environnement avec Tab.

Si un environnement a été modifié alors qu'un terminal était déjà ouvert, actualisez ce shell avec :

```bash
envis refresh
```

La commande elle-même ne fait rien. Le wrapper du shell détecte la sortie réussie et recharge la configuration du terminal pour que la session courante récupère les dernières variables d'environnement et le PATH.

## `envis --help`

```bash
envis --help
envis -h
ev --help
ev -h
```

Affiche l'utilisation de la CLI, les commandes disponibles et des exemples.

## `envis --version`

```bash
envis --version
envis -v
ev --version
ev -v
```

Affiche la version, par exemple :

```text
Envis version <version>
```

## `envis use`

```bash
envis use my-project
envis use 2f4c7e91
ev use my-project
ev use 2f4c7e91
```

`use` exige un nom ou un ID d'environnement. S'il manque l'argument, une erreur est produite :

```text
错误: 必须指定环境名称或 ID
用法: envis use <name_or_id>
```

En cas de succès, la commande affiche des messages d'activation. Si l'environnement cible n'existe pas ou si le changement échoue, la commande se termine avec une erreur.

Après un changement réussi, Envis enregistre l'environnement comme le plus récemment utilisé afin que l'interface puisse le restaurer au démarrage suivant.

## `envis list` / `envis ls`

```bash
envis list
envis ls
ev list
ev ls
```

Exemple de sortie :

```text
* my-project      2f4c7e91
  legacy-backend  a1b2c3d4
```

Le `*` marque l'environnement actif.

## `envis refresh` / `envis rs`

```bash
envis refresh
envis rs
ev refresh
ev rs
```

Cette commande existe pour l'intégration au shell. Lorsque le wrapper la voit se terminer avec succès, il recharge la configuration du shell afin que la session courante prenne en compte les dernières variables d'environnement et le PATH.

## `envis --complete-use`

Commande interne utilisée pour la complétion d'onglets du shell :

```bash
envis --complete-use
ev --complete-use
```

Elle affiche silencieusement tous les noms d'environnement, un par ligne, et n'affiche pas d'erreur si l'initialisation échoue.
