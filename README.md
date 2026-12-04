# Demo Web Shop - Tests automatisés

## 1. Présentation du projet

Ce projet a pour objectif de développer et d'exécuter des tests automatisés sur l'application web [Demo Web Shop](https://demowebshop.tricentis.com/).

Les tests permettent de vérifier le bon fonctionnement des principales fonctionnalités de l'application, notamment les parcours d'inscription et la gestion des données saisies par l'utilisateur.

Le projet utilise **Playwright avec TypeScript** et le framework **Playwright Test**.

Les scénarios de tests sont associés aux cas de test définis dans Squash afin d'assurer leur traçabilité.

### 1.1. Objectifs

- Automatiser les scénarios de tests fonctionnels.

- Vérifier les comportements attendus de l'application.

- Détecter les régressions.

- Faciliter la maintenance et la réutilisation des tests.

- Assurer la traçabilité entre les tests automatisés et les cas de test Squash.

- Permettre l'exécution des tests sur plusieurs navigateurs.

## 2. Technologies utilisées

| Technologie | Utilisation |

|---|---|

| TypeScript | Langage de programmation utilisé pour les tests |

| Playwright | Automatisation des interactions avec le navigateur |

| Playwright Test | Framework d'exécution et de gestion des tests |

| Node.js | Environnement d'exécution JavaScript |

| npm | Gestionnaire de dépendances |

| Git | Gestion de versions |

| GitHub | Hébergement du dépôt et gestion des Pull Requests |

| VS Code | Environnement de développement |

## 3. Structure du projet

Le projet est organisé autour du dossier `tests/`, qui regroupe les scénarios de tests automatisés.

```text

demo-web-shop-playwright/

│

├── tests/

│   ├── ct-ins-001.spec.ts

│   ├── ct-ins-002.spec.ts

│   └── ct-ins-004.spec.ts

│

├── playwright.config.ts

├── package.json

├── package-lock.json

├── .gitignore

└── README.md

```

### 3.1. Description des principaux éléments

| Élément | Description |

|---|---|

| `tests/` | Contient les scénarios de tests automatisés TypeScript |

| `*.spec.ts` | Fichiers contenant les scénarios de tests Playwright |

| `playwright.config.ts` | Configuration générale de Playwright |

| `package.json` | Déclare les dépendances et les informations du projet |

| `package-lock.json` | Garantit l'installation des versions exactes des dépendances |

| `.gitignore` | Définit les fichiers et dossiers exclus du dépôt Git |

| `README.md` | Documentation du projet |

## 4. Prérequis

Avant de pouvoir exécuter les tests, les outils suivants doivent être installés sur la machine :

- Node.js version 20 minimum.

- npm (installé avec Node.js).

- Git.

- Visual Studio Code (recommandé).

### 4.1. Vérifier les installations

Vérifier la version de Node.js :

```bash

node --version

```

Vérifier la version de npm :

```bash

npm --version

```

Vérifier la version de Git :

```bash

git --version

```

## 5. Installation du projet

### 5.1. Récupérer le dépôt Git

Depuis un terminal, se placer dans le répertoire où le projet doit être installé.

Cloner le dépôt :

```bash

git clone https://github.com/Joaospj-Hub/demo-web-shop-playwright.git

```

Se positionner dans le répertoire du projet :

```bash

cd demo-web-shop-playwright

```

### 5.2. Installer les dépendances

Depuis la racine du projet, exécuter :

```bash

npm ci

```

Cette commande installe les dépendances définies dans `package-lock.json`, en respectant les versions verrouillées du projet.

### 5.3. Installer les navigateurs Playwright

Installer les navigateurs nécessaires à l'exécution des tests :

```bash

npx playwright install

```

Les navigateurs configurés dans le projet sont :

- Chromium

- Firefox

- WebKit

## 6. Exécution des tests

Les commandes suivantes doivent être exécutées depuis la racine du projet.

### 6.1. Exécuter tous les tests

Cette commande lance l'ensemble des scénarios présents dans le dossier `tests/` :

```bash

npx playwright test

```

### 6.2. Exécuter les tests sur un navigateur spécifique

Exécuter les tests sur Chromium :

```bash

npx playwright test --project=chromium

```

Exécuter les tests sur Firefox :

```bash

npx playwright test --project=firefox

```

Exécuter les tests sur WebKit :

```bash

npx playwright test --project=webkit

```

### 6.3. Exécuter un scénario spécifique

Il est possible de lancer un seul fichier de test.

Exemple :

```bash

npx playwright test tests/ct-ins-001.spec.ts

```

Pour lancer ce scénario uniquement sur Chromium :

```bash

npx playwright test tests/ct-ins-001.spec.ts --project=chromium

```

### 6.4. Exécuter les tests avec le navigateur visible

Pour visualiser les interactions réalisées par Playwright :

```bash

npx playwright test --headed

```

## 7. Configuration Playwright

La configuration générale du projet est définie dans le fichier `playwright.config.ts`.

Elle centralise les paramètres d'exécution des tests.

Les principaux paramètres configurés sont :

| Paramètre | Description |

|---|---|

| `testDir` | Répertoire contenant les tests : `./tests` |

| `fullyParallel` | Autorise l'exécution parallèle des tests |

| `reporter` | Génère un rapport HTML |

| `projects` | Définit les navigateurs utilisés pour les tests |

| `trace` | Active la capture de traces lors du premier nouvel essai après un échec |

Les navigateurs configurés sont Chromium, Firefox et WebKit.

## 8. Rapports d'exécution

Playwright permet de consulter les résultats des tests dans un rapport HTML.

### 8.1. Générer le rapport

Le rapport est généré à la suite de l'exécution des tests.

```bash

npx playwright test

```

### 8.2. Consulter le rapport HTML

Pour ouvrir le rapport dans le navigateur :

```bash

npx playwright show-report

```

Le rapport permet notamment de consulter :

- Le nombre de tests exécutés.

- Le nombre de tests réussis.

- Le nombre de tests échoués.

- Les scénarios ignorés.

- Les détails des erreurs rencontrées.

- Les informations relatives à l'exécution des tests.

## 9. Traçabilité avec Squash

Les scénarios automatisés sont associés aux cas de test fonctionnels définis dans Squash.

Cette association permet de faire le lien entre les exigences fonctionnelles, les cas de test et leur automatisation.

| Référence Squash | Fichier de test |

|---|---|

| CT-INS-001 | `tests/ct-ins-001.spec.ts` |

| CT-INS-002 | `tests/ct-ins-002.spec.ts` |

| CT-INS-004 | `tests/ct-ins-004.spec.ts` |

Les références Squash sont également utilisées dans les noms des fichiers de tests afin de faciliter leur identification.

## 10. Interprétation des résultats

Les résultats d'exécution peuvent présenter différents statuts :

| Statut | Signification |

|---|---|

| PASSED | Le test s'est exécuté avec succès. Les vérifications attendues sont conformes. |

| FAILED | Le test a échoué. Une ou plusieurs vérifications n'ont pas été satisfaites, ou une erreur est survenue pendant l'exécution. |

| SKIPPED | Le test n'a pas été exécuté, car il a été ignoré ou désactivé. |

En cas d'échec, le rapport HTML permet d'identifier le scénario concerné et de consulter les informations nécessaires à l'analyse.

## 11. Bonnes pratiques de développement

Afin de garantir la lisibilité et la maintenabilité du projet, les règles suivantes sont à respecter :

- Utiliser des noms explicites pour les fichiers et les tests.

- Conserver une correspondance entre les références Squash et les scénarios automatisés.

- Organiser les tests par fonctionnalité.

- Privilégier la réutilisation du code lorsque cela est pertinent.

- Éviter les répétitions inutiles dans les scénarios.

- Vérifier le résultat des tests avant de créer une Pull Request.

- Effectuer les développements sur des branches dédiées.

- Faire relire les modifications avant leur fusion dans `main`.

## 12. État du projet

Le projet utilise désormais TypeScript et Playwright Test pour l'automatisation des scénarios.

La migration depuis l'ancienne architecture Python / Pytest est terminée.

Les anciens fichiers Python ont été supprimés du dépôt.

L'ensemble des scénarios automatisés est désormais regroupé dans le dossier `tests/`.

Les évolutions du framework et l'ajout de nouveaux scénarios se poursuivent dans cette architecture.
Demo Web Shop
 