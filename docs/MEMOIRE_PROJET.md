# Memoire projet Pedalio

Ce fichier sert de memoire persistante pour eviter de redemander le contexte a chaque etape.

## Intention

Construire dans ce depot une application web de velos communautaires et toute sa documentation projet, comme si elle avait ete realisee sur six mois en agile. Le projet sert de support a un cours sur l'execution manuelle de tests, puis sera code integralement sprint par sprint avec des erreurs volontaires pour alimenter les tests.

## Regle metier centrale

- Un utilisateur qui met au moins un velo disponible a disposition de la communaute peut emprunter d'autres velos sans frais mensuels.
- Un utilisateur qui ne met pas de velo a disposition doit payer un abonnement mensuel pour pouvoir emprunter un velo.

## Contraintes pedagogiques

- Le projet doit etre suffisamment riche pour 11 etudiants, repartis en deux groupes de 5 et 6.
- Les livrables doivent soutenir la conception et l'execution de tests manuels.
- Les exigences doivent produire des cas nominaux, alternatifs, d'erreur, limites et transverses.
- La structure doit etre compatible avec une reconstitution ou un export Jira.

## Ordre de travail valide

1. Cadrage produit / projet.
2. Perimetre fonctionnel global.
3. EPICS.
4. Features et user stories.
5. Backlog structure.
6. Simulation de sprints sur six mois.
7. Implementation incrementale de chaque sprint, avec anomalies volontaires.
8. Elements d'export ou de reconstitution Jira.
9. Base de conception et d'execution des tests manuels.

## Decision courante

- Derniere etape terminee: etape 4, features et user stories associees.
- Prochaine etape attendue apres validation: etape 5, backlog structure.
- Ne pas produire le backlog ni les sprints avant validation.
- Arborescence initiale retenue: `docs/cadrage`, `docs/product`, `docs/agile`, `docs/testing`, `exports/jira`, `src`.
- Les roles "enseignant", "evaluateur" et "etudiant testeur" sont des parties prenantes pedagogiques externes, pas des roles applicatifs Pedalio.
- Identifiants EPICS retenus: `PED-EPIC-01` a `PED-EPIC-08`.
- Identifiants user stories retenus: `PED-US-001` a `PED-US-040`.
