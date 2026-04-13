# Backlog structure - Pedalio

## 1. Objectif de l'etape

Structurer le backlog produit a partir des EPICS, features et user stories deja definies. Ce document ajoute une priorisation, des types d'items, des statuts suggeres, des dependances, des tailles indicatives et des notes de test utiles pour la suite.

Ce document ne constitue pas encore la simulation de sprints. Il ne contient donc pas de dates, de capacite d'equipe, d'affectation par sprint ni d'historique temporel.

## 2. Colonnes de workflow suggerees

| Colonne | Usage |
| --- | --- |
| A cadrer | Item identifie mais necessitant encore une precision |
| Pret | Item suffisamment clair pour etre pris en developpement |
| En cours | Implementation en cours |
| En revue | Verification fonctionnelle ou revue de code/documentation |
| Pret pour test | Livrable disponible pour execution de tests manuels |
| Termine | Item accepte |
| Bloque | Item bloque par dependance, arbitrage ou anomalie majeure |

## 3. Champs Jira suggeres

| Champ Jira | Valeur attendue |
| --- | --- |
| Issue Type | Epic, Story, Task ou Bug pedagogique plus tard |
| Summary | Titre court et explicite |
| Description | Story + contexte fonctionnel |
| Epic Link / Parent | ID `PED-EPIC-XX` |
| Labels | Domaine, test-manuel, pedagogique si pertinent |
| Priority | Highest, High, Medium, Low |
| Story Points | Taille indicative |
| Status | Une colonne du workflow suggere |
| Dependencies | IDs des stories bloquantes |
| Acceptance Criteria | Criteres issus de `user-stories.md` |

## 4. Regles de priorisation

Les priorites ci-dessous structurent l'ordre du backlog:

- `Highest`: fondations indispensables ou regle metier centrale;
- `High`: parcours coeur necessaire a une version utilisable;
- `Medium`: gestion des variantes, moderation et robustesse;
- `Low`: confort, traces ou enrichissements utiles mais non bloquants.

Les tailles indicatives utilisent une echelle simple en points: `2`, `3`, `5`, `8`, `13`. Elles servent a preparer les futurs sprints, pas a figer une estimation contractuelle.

## 5. Backlog ordonne

| Rang | ID | Type | Epic | Feature | Titre | Priorite | Points | Statut initial | Dependances | Notes de test |
| --- | --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| 1 | PED-US-001 | Story | PED-EPIC-01 | PED-F-01 | Creer un compte membre | Highest | 5 | Pret | - | Inscriptions valides, doublons, validations |
| 2 | PED-US-002 | Story | PED-EPIC-01 | PED-F-01 | Se connecter et se deconnecter | Highest | 5 | Pret | PED-US-001 | Acces reserves, erreurs d'identifiants, deconnexion |
| 3 | PED-US-005 | Story | PED-EPIC-01 | PED-F-02 | Proteger l'acces administrateur | Highest | 5 | Pret | PED-US-002 | Permissions, acces direct, visiteurs |
| 4 | PED-US-003 | Story | PED-EPIC-01 | PED-F-02 | Gerer son profil | High | 5 | Pret | PED-US-002 | Validations profil, email duplique |
| 5 | PED-US-006 | Story | PED-EPIC-02 | PED-F-03 | Declarer un velo | Highest | 8 | Pret | PED-US-002 | Champs obligatoires, proprietaire, compte suspendu |
| 6 | PED-US-007 | Story | PED-EPIC-02 | PED-F-03 | Modifier un velo proprietaire | High | 5 | Pret | PED-US-006 | Droits proprietaire, edition interdite |
| 7 | PED-US-008 | Story | PED-EPIC-02 | PED-F-04 | Publier un velo disponible | Highest | 5 | Pret | PED-US-006 | Publication, brouillon, effet catalogue |
| 8 | PED-US-011 | Story | PED-EPIC-03 | PED-F-05 | Consulter le catalogue des velos disponibles | Highest | 8 | Pret | PED-US-008 | Filtrage par statut, catalogue vide |
| 9 | PED-US-013 | Story | PED-EPIC-03 | PED-F-06 | Consulter une fiche velo | High | 5 | Pret | PED-US-011 | Fiche, action emprunt, indisponibilite |
| 10 | PED-US-020 | Story | PED-EPIC-05 | PED-F-09 | Calculer l'eligibilite gratuite d'un preteur | Highest | 8 | Pret | PED-US-008 | Regle centrale, recalcul, dernier velo |
| 11 | PED-US-021 | Story | PED-EPIC-05 | PED-F-09 | Bloquer un non preteur sans abonnement | Highest | 5 | Pret | PED-US-020 | Refus emprunt, message, absence effet de bord |
| 12 | PED-US-022 | Story | PED-EPIC-05 | PED-F-10 | Souscrire un abonnement simule | Highest | 8 | Pret | PED-US-021 | Paiement reussi, activation, dates |
| 13 | PED-US-015 | Story | PED-EPIC-04 | PED-F-07 | Demarrer un emprunt | Highest | 13 | Pret | PED-US-011, PED-US-013, PED-US-020, PED-US-022 | Parcours coeur, eligibility, statut velo |
| 14 | PED-US-016 | Story | PED-EPIC-04 | PED-F-07 | Bloquer les emprunts incompatibles | Highest | 8 | Pret | PED-US-015 | Double emprunt, propre velo, incident |
| 15 | PED-US-017 | Story | PED-EPIC-04 | PED-F-08 | Restituer un velo | Highest | 8 | Pret | PED-US-015 | Restitution, statut velo, incident |
| 16 | PED-US-018 | Story | PED-EPIC-04 | PED-F-08 | Consulter l'historique des emprunts | High | 5 | Pret | PED-US-015, PED-US-017 | Historique emprunteur/proprietaire, droits |
| 17 | PED-US-004 | Story | PED-EPIC-01 | PED-F-02 | Bloquer les actions d'un compte suspendu | High | 5 | Pret | PED-US-002, PED-US-006, PED-US-015 | Suspension sur actions sensibles |
| 18 | PED-US-009 | Story | PED-EPIC-02 | PED-F-04 | Retirer un velo | High | 5 | Pret | PED-US-008, PED-US-020 | Dernier velo, emprunt actif, catalogue |
| 19 | PED-US-010 | Story | PED-EPIC-02 | PED-F-04 | Mettre un velo en maintenance | High | 5 | Pret | PED-US-008, PED-US-020 | Maintenance, non empruntable, recalcul |
| 20 | PED-US-012 | Story | PED-EPIC-03 | PED-F-06 | Filtrer les velos | Medium | 5 | Pret | PED-US-011 | Filtres simples et combines |
| 21 | PED-US-014 | Story | PED-EPIC-03 | PED-F-05 | Eviter les emprunts sur disponibilite obsolette | High | 8 | Pret | PED-US-015 | Disponibilite concurrente, pas de double creation |
| 22 | PED-US-019 | Story | PED-EPIC-04 | PED-F-08 | Annuler un emprunt non actif | Medium | 5 | A cadrer | PED-US-015 | Workflow demande vs emprunt actif |
| 23 | PED-US-023 | Story | PED-EPIC-05 | PED-F-10 | Gerer un paiement refuse | High | 5 | Pret | PED-US-022 | Refus, retentative, statut echec |
| 24 | PED-US-024 | Story | PED-EPIC-05 | PED-F-10 | Expirer un abonnement | High | 5 | Pret | PED-US-022, PED-US-020 | Dates, expiration, preteur avec abonnement expire |
| 25 | PED-US-025 | Story | PED-EPIC-06 | PED-F-11 | Signaler un probleme sur un velo | Medium | 5 | Pret | PED-US-011, PED-US-013 | Signalement, categorie obligatoire |
| 26 | PED-US-026 | Story | PED-EPIC-06 | PED-F-11 | Signaler un incident d'emprunt | Medium | 8 | Pret | PED-US-015, PED-US-017 | Incident rattache, droits acteurs |
| 27 | PED-US-027 | Story | PED-EPIC-06 | PED-F-12 | Traiter un incident | Medium | 8 | Pret | PED-US-026, PED-US-005 | Resolution admin, statuts derives |
| 28 | PED-US-028 | Story | PED-EPIC-06 | PED-F-12 | Suspendre un velo suite a probleme | Medium | 5 | Pret | PED-US-027, PED-US-020 | Suspension, catalogue, eligibility |
| 29 | PED-US-029 | Story | PED-EPIC-07 | PED-F-13 | Consulter le tableau de bord admin | Medium | 5 | Pret | PED-US-005 | Acces admin, compteurs |
| 30 | PED-US-030 | Story | PED-EPIC-07 | PED-F-13 | Administrer les utilisateurs | Medium | 5 | Pret | PED-US-005 | Liste utilisateurs, filtres, donnees sensibles |
| 31 | PED-US-031 | Story | PED-EPIC-07 | PED-F-13 | Administrer les velos et emprunts | Medium | 8 | Pret | PED-US-015, PED-US-029 | Coherence admin vs membre |
| 32 | PED-US-032 | Story | PED-EPIC-07 | PED-F-14 | Suspendre et reactiver un compte | Medium | 5 | Pret | PED-US-030, PED-US-004 | Moderation compte, raison, droits |
| 33 | PED-US-033 | Story | PED-EPIC-07 | PED-F-14 | Forcer la cloture d'un emprunt bloque | Medium | 8 | A cadrer | PED-US-031, PED-US-026 | Cloture forcee, trace, statut final |
| 34 | PED-US-034 | Story | PED-EPIC-08 | PED-F-15 | Fournir des comptes de demonstration | Highest | 3 | Pret | PED-US-001, PED-US-002, PED-US-005 | Profils de test, droits, suspension |
| 35 | PED-US-035 | Story | PED-EPIC-08 | PED-F-15 | Fournir des velos de demonstration | High | 3 | Pret | PED-US-006, PED-US-008, PED-US-010 | Donnees catalogue, statuts varies |
| 36 | PED-US-036 | Story | PED-EPIC-08 | PED-F-15 | Fournir des abonnements de demonstration | High | 3 | Pret | PED-US-022, PED-US-023, PED-US-024 | Actif, expire, echec |
| 37 | PED-US-037 | Story | PED-EPIC-08 | PED-F-16 | Afficher des messages apres action | Medium | 5 | Pret | PED-US-001, PED-US-015, PED-US-022 | Messages de confirmation et refus |
| 38 | PED-US-038 | Story | PED-EPIC-08 | PED-F-16 | Conserver une trace minimale des evenements | Medium | 8 | Pret | PED-US-015, PED-US-017, PED-US-022, PED-US-032 | Traces sans secrets, audit minimal |
| 39 | PED-US-039 | Story | PED-EPIC-08 | PED-F-15 | Rendre les scenarios de test reproductibles | High | 5 | Pret | PED-US-034, PED-US-035, PED-US-036 | Reinitialisation, etats stables |
| 40 | PED-US-040 | Story | PED-EPIC-08 | PED-F-16 | Documenter les liens story vers tests | Medium | 3 | Pret | PED-US-001 | Tracabilite vers tests et Jira |

## 6. Dependances majeures

| Dependances | Impact |
| --- | --- |
| `PED-US-001` -> `PED-US-002` | Impossible de tester les parcours membres sans compte et connexion |
| `PED-US-002` -> `PED-US-006` | La declaration de velo necessite un membre authentifie |
| `PED-US-006` -> `PED-US-008` -> `PED-US-011` | Le catalogue depend de velos publiables |
| `PED-US-008` -> `PED-US-020` | L'eligibilite gratuite depend d'au moins un velo eligible |
| `PED-US-020` + `PED-US-022` -> `PED-US-015` | L'emprunt depend de l'eligibilite gratuite ou payante |
| `PED-US-015` -> `PED-US-017` -> `PED-US-018` | La restitution et l'historique dependent de l'emprunt |
| `PED-US-005` -> stories admin | Les fonctions admin dependent de l'autorisation administrateur |
| `PED-US-026` -> `PED-US-027` -> `PED-US-033` | Les traitements admin d'incident dependent d'incidents crees |
| `PED-US-034`, `PED-US-035`, `PED-US-036` -> `PED-US-039` | Les scenarios reproductibles dependent des jeux de donnees |

## 7. Repartition indicative pour les tests manuels

Cette repartition sert seulement a verifier que le backlog offre assez de matiere pour 11 etudiants. Elle ne remplace pas les cas de test detailles.

| Groupe | Axe de test | Stories principales |
| --- | --- | --- |
| Groupe A - 5 etudiants | Acces, velos, catalogue | PED-US-001 a PED-US-014, PED-US-034, PED-US-035 |
| Groupe B - 6 etudiants | Emprunts, abonnement, incidents, admin | PED-US-015 a PED-US-033, PED-US-036 a PED-US-040 |

Repartition alternative par specialite:

- droits et permissions: `PED-US-002`, `PED-US-004`, `PED-US-005`, `PED-US-030`, `PED-US-032`;
- cycle de vie velo: `PED-US-006` a `PED-US-014`, `PED-US-028`;
- cycle de vie emprunt: `PED-US-015` a `PED-US-019`, `PED-US-033`;
- abonnement et regle metier: `PED-US-020` a `PED-US-024`;
- incidents et moderation: `PED-US-025` a `PED-US-033`;
- donnees, messages et tracabilite: `PED-US-034` a `PED-US-040`.

## 8. Arbitrages retenus avant planification

Ces points ont ete clarifies avant de repartir les stories dans des sprints. Les decisions ci-dessous doivent etre conservees pour la planification et l'implementation.

### PED-US-019 - Annulation d'un emprunt non actif

Question a trancher:

Est-ce que Pedalio doit avoir une etape "demande d'emprunt" avant l'emprunt actif, ou est-ce qu'un clic sur "Emprunter" demarre directement l'emprunt ?

Pourquoi c'est important:

- avec une etape "demande", on peut tester l'annulation avant activation, l'attente de confirmation et les statuts intermediaires;
- sans etape "demande", le parcours est plus simple, mais la story d'annulation perd de son interet et doit plutot devenir une annulation d'emprunt actif par administrateur.

Options:

- option A: emprunt direct, plus simple pour une premiere version;
- option B: demande puis activation, plus riche pour les tests manuels.

Decision retenue:

Retenir l'option B. Elle ajoute un vrai statut intermediaire et donne plus de matiere aux tests de transitions d'etat.

### PED-US-033 - Cloture forcee d'un emprunt bloque

Question a trancher:

Quand un administrateur force la cloture d'un emprunt bloque, dans quel etat final doivent passer l'emprunt et le velo ?

Pourquoi c'est important:

- si l'emprunt est cloture proprement, le velo peut redevenir disponible;
- si l'emprunt est cloture avec probleme, le velo doit plutot passer en maintenance ou rester suspendu;
- sans regle claire, les tests ne sauront pas quel statut attendre.

Options:

- option A: cloture forcee simple, le velo redevient disponible;
- option B: cloture forcee avec choix du statut final du velo: disponible, maintenance ou suspendu;
- option C: cloture forcee uniquement vers maintenance, plus prudente mais moins flexible.

Decision retenue:

Retenir l'option B, avec raison obligatoire. C'est le meilleur compromis pour tester les cas normaux, les incidents et les corrections admin.

### PED-US-010 - Effet de la maintenance sur l'eligibilite gratuite

Question a trancher:

Un velo en maintenance compte-t-il encore pour donner l'acces gratuit au proprietaire ?

Pourquoi c'est important:

La regle centrale dit que l'acces gratuit depend du fait de mettre un velo a disposition. Un velo en maintenance n'est pas vraiment disponible pour la communaute.

Options:

- option A: un velo en maintenance compte encore pour l'eligibilite;
- option B: un velo en maintenance ne compte pas tant qu'il n'est pas redevenu disponible.

Decision retenue:

Retenir l'option B. Elle est plus coherente metier et cree un bon cas de test: un membre peut perdre temporairement son acces gratuit si son dernier velo passe en maintenance.

### PED-US-038 - Visibilite du journal d'evenements

Question a trancher:

Qui peut consulter les traces d'evenements: uniquement les administrateurs, ou aussi les membres concernes ?

Pourquoi c'est important:

- un journal uniquement admin est plus simple et limite l'exposition de donnees;
- un journal visible par les membres ameliore la transparence, mais oblige a filtrer finement les evenements.

Options:

- option A: journal complet visible uniquement par administrateur;
- option B: journal admin complet + journal membre limite a ses propres velos, emprunts, paiements et incidents.

Decision retenue:

Retenir l'option B, mais avec un journal membre tres limite. C'est plus realiste et utile pour les tests de permissions.

### PED-US-039 - Reinitialisation des donnees de demonstration

Question a trancher:

Comment remet-on les donnees de test dans un etat connu avant une seance de tests manuels ?

Pourquoi c'est important:

Avec 11 etudiants, les donnees vont vite changer: velos empruntes, comptes suspendus, abonnements modifies, incidents resolus. Il faut pouvoir revenir a un etat reproductible.

Options:

- option A: procedure manuelle documentee, simple mais fragile;
- option B: script technique de reinitialisation, fiable mais moins visible pour un utilisateur non technique;
- option C: bouton admin "Reinitialiser les donnees demo", pratique mais dangereux si mal protege.

Decision retenue:

Retenir l'option B pour la premiere version: un script de reinitialisation documente. On pourra ajouter un bouton admin plus tard si le cours en a besoin.

## 9. Definition de succes de l'etape 5

L'etape 5 est consideree terminee lorsque:

- toutes les user stories sont integrees au backlog;
- chaque item a un rang, une priorite, un type, un statut initial, des dependances et une taille indicative;
- les dependances majeures sont explicites;
- le backlog reste compatible avec une future reconstitution Jira;
- aucune simulation de sprint ni calendrier sur six mois n'a encore ete produit.

## 10. Prochaine etape proposee

Apres validation du backlog structure, la prochaine etape sera la simulation de sprints couvrant les six derniers mois. Elle devra definir un calendrier plausible, repartir le backlog dans les sprints, simuler les arbitrages et conserver une progression incrementale coherente.
