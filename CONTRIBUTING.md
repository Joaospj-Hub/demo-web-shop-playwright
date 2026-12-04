# Guide de contribution
Ce document définit les règles de contribution au projet Demo Web Shop Playwright.
Il décrit les conventions à respecter pour travailler sur le dépôt, gérer les branches, les commits et les Pull Requests.

## 1. Convention de nommage des branches
Chaque branche doit être associée à un ticket Jira.
Le nom doit respecter le format suivant :
`DWS-X-description`

Exemple : `DWS-22-contributing-guide`
 
## 2. Convention des messages de commit
Chaque commit doit faire référence au ticket Jira associé.
Le message doit respecter le format suivant :
`DWS-X : description`

Exemple : `DWS-22 : ajout du guide de contribution`
 
## 3. Workflow des Pull Requests

Chaque Pull Request doit respecter les règles suivantes :
- Une approbation est obligatoire avant la fusion.
- L'auteur de la Pull Request est responsable de la fusion.
- La fusion doit être réalisée avec la méthode **Squash and merge**.
 
 ## 4. Traçabilité entre Squash, Jira et les tests
Chaque test automatisé doit pouvoir être relié au ticket Jira correspondant.
La traçabilité doit permettre de suivre le chemin suivant :
**Squash → Jira → Test automatisé**
L'objectif est de conserver un lien entre les cas de test, les tickets Jira et les scénarios automatisés.

## 5. Règles d'assignation dans Jira
L'assignation des tickets Jira dépend de leur nature et de la personne responsable de leur traitement.
Le ticket doit être assigné à la personne chargée de sa prise en charge, de son développement ou de sa validation, selon le contexte.
L'assignation doit rester cohérente avec les responsabilités définies pour chaque ticket.