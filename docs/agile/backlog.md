# Backlog structure - Pedalio

## 1. Objectif

Structurer le backlog produit a partir des epics, features et user stories conservees. Ce document est aligne sur `docs/agile/user-stories.md` et sur `exports/jira/pedalio-jira-stories-all.csv`.

## 2. Synthese

- Nombre de user stories: 59.
- Epics couvertes: 7.
- Les stories pedagogiques, donnees de demonstration et tracabilite de tests ne sont pas dans ce backlog produit.

## 3. Backlog ordonne

| Rang | ID | Type | Epic | Feature | Titre | Priorite | Points | Statut initial | Dependances | Notes de test |
| --- | --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| 1 | PED-US-001 | Story | PED-EPIC-01 | PED-F-01 | Creer un compte avec donnees valides | Highest | 5 | Pret | - | validations inscription, creation nominale |
| 2 | PED-US-002 | Story | PED-EPIC-01 | PED-F-01 | Refuser un email deja utilise | High | 3 | Pret | PED-US-001 | email duplique, correction |
| 3 | PED-US-003 | Story | PED-EPIC-01 | PED-F-01 | Se connecter | Highest | 5 | Pret | PED-US-001 | identifiants valides et invalides |
| 4 | PED-US-004 | Story | PED-EPIC-01 | PED-F-01 | Se deconnecter | High | 3 | Pret | PED-US-003 | deconnexion, retour navigateur |
| 5 | PED-US-005 | Story | PED-EPIC-01 | PED-F-02 | Consulter son profil | High | 3 | Pret | PED-US-003 | profil visible, acces visiteur refuse |
| 6 | PED-US-006 | Story | PED-EPIC-01 | PED-F-02 | Modifier son profil | High | 5 | Pret | PED-US-005 | edition valide et erreurs |
| 7 | PED-US-007 | Story | PED-EPIC-01 | PED-F-02 | Refuser un email de profil duplique | High | 3 | Pret | PED-US-006 | unicite email profil |
| 8 | PED-US-008 | Story | PED-EPIC-01 | PED-F-02 | Proteger l acces administrateur | Highest | 5 | Pret | PED-US-003 | admin vs membre standard |
| 9 | PED-US-009 | Story | PED-EPIC-01 | PED-F-02 | Bloquer les actions d un compte suspendu | High | 5 | Pret | PED-US-008 | restrictions compte suspendu |
| 10 | PED-US-010 | Story | PED-EPIC-02 | PED-F-03 | Ouvrir le formulaire de declaration de velo | High | 5 | Pret | PED-US-003, PED-US-009 | acces formulaire, compte suspendu |
| 11 | PED-US-011 | Story | PED-EPIC-02 | PED-F-03 | Enregistrer un velo valide | Highest | 8 | Pret | PED-US-010 | champs obligatoires, proprietaire |
| 12 | PED-US-012 | Story | PED-EPIC-02 | PED-F-03 | Modifier un velo proprietaire | High | 5 | Pret | PED-US-011 | droits proprietaire |
| 13 | PED-US-013 | Story | PED-EPIC-02 | PED-F-04 | Publier un velo complet | Highest | 8 | Pret | PED-US-011 | publication, fiche incomplete |
| 14 | PED-US-014 | Story | PED-EPIC-02 | PED-F-04 | Retirer un velo du partage | High | 5 | Pret | PED-US-013 | retrait, emprunt actif |
| 15 | PED-US-015 | Story | PED-EPIC-02 | PED-F-04 | Mettre un velo en maintenance | High | 5 | Pret | PED-US-013 | maintenance, eligibilite |
| 16 | PED-US-016 | Story | PED-EPIC-02 | PED-F-04 | Remettre un velo disponible apres maintenance | High | 5 | Pret | PED-US-015, PED-US-013 | retour disponible, fiche complete |
| 17 | PED-US-017 | Story | PED-EPIC-03 | PED-F-05 | Afficher le catalogue des velos disponibles | Highest | 8 | Pret | PED-US-013 | liste, statuts exclus |
| 18 | PED-US-018 | Story | PED-EPIC-03 | PED-F-05 | Afficher un catalogue vide | High | 3 | Pret | PED-US-017 | catalogue vide |
| 19 | PED-US-019 | Story | PED-EPIC-03 | PED-F-06 | Filtrer les velos | High | 5 | Pret | PED-US-017 | filtres simples et combines |
| 20 | PED-US-020 | Story | PED-EPIC-03 | PED-F-06 | Reinitialiser les filtres du catalogue | High | 3 | Pret | PED-US-019 | reset des filtres |
| 21 | PED-US-021 | Story | PED-EPIC-03 | PED-F-06 | Consulter une fiche velo | High | 8 | Pret | PED-US-017 | fiche, statut actuel |
| 22 | PED-US-022 | Story | PED-EPIC-03 | PED-F-06 | Afficher l action d emprunt selon eligibilite | High | 5 | Pret | PED-US-021, PED-US-024 | CTA emprunt selon droits |
| 23 | PED-US-023 | Story | PED-EPIC-03 | PED-F-05 | Reverifier la disponibilite avant emprunt | High | 5 | Pret | PED-US-017 | concurrence de disponibilite |
| 24 | PED-US-024 | Story | PED-EPIC-05 | PED-F-09 | Calculer l eligibilite gratuite | Highest | 8 | Pret | PED-US-013 | premier et dernier velo eligible |
| 25 | PED-US-025 | Story | PED-EPIC-05 | PED-F-09 | Afficher l explication d eligibilite | High | 3 | Pret | PED-US-024 | explication eligible/non eligible |
| 26 | PED-US-026 | Story | PED-EPIC-05 | PED-F-09 | Bloquer un non preteur sans abonnement | High | 5 | Pret | PED-US-025 | blocage sans abonnement |
| 27 | PED-US-027 | Story | PED-EPIC-05 | PED-F-10 | Souscrire un abonnement simule | Highest | 8 | Pret | PED-US-026 | souscription reussie |
| 28 | PED-US-028 | Story | PED-EPIC-05 | PED-F-10 | Gerer un paiement refuse | High | 3 | Pret | PED-US-027 | paiement refuse, retentative |
| 29 | PED-US-029 | Story | PED-EPIC-05 | PED-F-10 | Expirer un abonnement | High | 3 | Pret | PED-US-027, PED-US-024 | expiration, preteur eligible |
| 30 | PED-US-030 | Story | PED-EPIC-05 | PED-F-10 | Renouveler un abonnement expire | High | 3 | Pret | PED-US-029 | renouvellement, refus |
| 31 | PED-US-031 | Story | PED-EPIC-04 | PED-F-07 | Creer une demande d emprunt | Highest | 8 | Pret | PED-US-017, PED-US-021, PED-US-024, PED-US-027 | demande nominale et refus |
| 32 | PED-US-032 | Story | PED-EPIC-04 | PED-F-08 | Annuler une demande non active | High | 3 | Pret | PED-US-031 | annulation avant activation |
| 33 | PED-US-033 | Story | PED-EPIC-04 | PED-F-07 | Activer un emprunt | Highest | 8 | Pret | PED-US-031 | activation, statut velo |
| 34 | PED-US-034 | Story | PED-EPIC-04 | PED-F-07 | Bloquer l emprunt de son propre velo | High | 3 | Pret | PED-US-033 | propre velo interdit |
| 35 | PED-US-035 | Story | PED-EPIC-04 | PED-F-07 | Bloquer un nouvel emprunt incompatible | High | 5 | Pret | PED-US-033 | cumul d emprunts |
| 36 | PED-US-036 | Story | PED-EPIC-04 | PED-F-08 | Restituer un velo | Highest | 8 | Pret | PED-US-056 | restitution nominale |
| 37 | PED-US-037 | Story | PED-EPIC-04 | PED-F-08 | Restituer avec incident ouvert | High | 8 | Pret | PED-US-036 | incident au retour |
| 38 | PED-US-038 | Story | PED-EPIC-04 | PED-F-08 | Consulter son historique d emprunts | High | 3 | Pret | PED-US-033, PED-US-036 | historique emprunteur |
| 39 | PED-US-039 | Story | PED-EPIC-04 | PED-F-08 | Consulter l historique de pret de ses velos | High | 3 | Pret | PED-US-033, PED-US-036 | historique proprietaire |
| 40 | PED-US-040 | Story | PED-EPIC-06 | PED-F-11 | Signaler un probleme sur un velo | Medium | 5 | Pret | PED-US-021 | signalement fiche velo |
| 41 | PED-US-041 | Story | PED-EPIC-06 | PED-F-11 | Signaler un incident d emprunt | Medium | 5 | Pret | PED-US-033, PED-US-036 | incident rattache emprunt |
| 42 | PED-US-042 | Story | PED-EPIC-06 | PED-F-12 | Consulter les incidents a traiter | Medium | 5 | Pret | PED-US-041 | liste incidents admin |
| 43 | PED-US-043 | Story | PED-EPIC-06 | PED-F-12 | Resoudre un incident | Medium | 8 | Pret | PED-US-042 | resolution, note obligatoire |
| 44 | PED-US-044 | Story | PED-EPIC-06 | PED-F-12 | Suspendre un velo suite a probleme | Medium | 5 | Pret | PED-US-043, PED-US-024 | suspension et retour possible |
| 45 | PED-US-045 | Story | PED-EPIC-07 | PED-F-13 | Consulter le tableau de bord admin | Medium | 5 | Pret | PED-US-008 | dashboard, compteurs |
| 46 | PED-US-046 | Story | PED-EPIC-07 | PED-F-13 | Lister les utilisateurs | Medium | 5 | Pret | PED-US-008 | liste sans secrets |
| 47 | PED-US-047 | Story | PED-EPIC-07 | PED-F-13 | Filtrer les utilisateurs | Medium | 3 | Pret | PED-US-046 | filtres utilisateurs |
| 48 | PED-US-048 | Story | PED-EPIC-07 | PED-F-14 | Suspendre un compte | Medium | 5 | Pret | PED-US-046, PED-US-009 | raison obligatoire |
| 49 | PED-US-049 | Story | PED-EPIC-07 | PED-F-14 | Reactiver un compte | Medium | 3 | Pret | PED-US-048 | reactivation |
| 50 | PED-US-050 | Story | PED-EPIC-07 | PED-F-13 | Administrer les velos et emprunts | Medium | 8 | Pret | PED-US-045, PED-US-033 | listes admin coherentes |
| 51 | PED-US-051 | Story | PED-EPIC-07 | PED-F-14 | Forcer la cloture d un emprunt bloque | Medium | 8 | Pret | PED-US-050, PED-US-041 | cloture forcee avec raison |
| 52 | PED-US-052 | Story | PED-EPIC-02 | PED-F-03 | Ajouter une photo a un velo | High | 5 | Pret | PED-US-011 | format image, droits |
| 53 | PED-US-053 | Story | PED-EPIC-02 | PED-F-03 | Supprimer une photo de velo | Medium | 3 | Pret | PED-US-052 | suppression photo, droits |
| 54 | PED-US-054 | Story | PED-EPIC-02 | PED-F-04 | Definir un point de retrait | High | 5 | Pret | PED-US-011 | secteur et consigne |
| 55 | PED-US-055 | Story | PED-EPIC-03 | PED-F-06 | Consulter les conditions de pret | Medium | 3 | Pret | PED-US-021, PED-US-054 | conditions renseignees ou absentes |
| 56 | PED-US-056 | Story | PED-EPIC-04 | PED-F-07 | Confirmer la remise du velo | High | 5 | Pret | PED-US-033 | remise confirmee |
| 57 | PED-US-057 | Story | PED-EPIC-04 | PED-F-08 | Demander une prolongation d emprunt | Medium | 5 | Pret | PED-US-033 | demande avant retour |
| 58 | PED-US-058 | Story | PED-EPIC-04 | PED-F-08 | Accepter ou refuser une prolongation | Medium | 3 | Pret | PED-US-057 | acceptation/refus proprietaire |
| 59 | PED-US-059 | Story | PED-EPIC-04 | PED-F-08 | Evaluer l etat du velo au retour | High | 5 | Pret | PED-US-036 | etat conforme ou probleme |

## 4. Dependances majeures

- `PED-US-001` -> `PED-US-003` -> parcours connectes: compte et connexion ouvrent les fonctionnalites membres.
- `PED-US-010` -> `PED-US-011` -> `PED-US-013` -> `PED-US-017`: un velo doit etre declare, enregistre, publie puis visible au catalogue.
- `PED-US-024` + `PED-US-027` -> `PED-US-031`: l emprunt depend de l eligibilite gratuite ou payante.
- `PED-US-031` -> `PED-US-033` -> `PED-US-056` -> `PED-US-036`: demande, activation, remise et restitution structurent le cycle d emprunt.
- `PED-US-041` -> `PED-US-042` -> `PED-US-043` -> `PED-US-044`: les incidents crees par les membres alimentent le traitement admin.
- `PED-US-045` -> `PED-US-050` -> `PED-US-051`: l administration permet de superviser puis corriger les situations bloquees.

## 5. Repartition indicative pour les tests manuels

| Axe | Stories principales |
| --- | --- |
| Acces et profils | PED-US-001 a PED-US-009 |
| Velos et catalogue | PED-US-010 a PED-US-023, PED-US-052 a PED-US-055 |
| Eligibilite et abonnement | PED-US-024 a PED-US-030 |
| Emprunts et restitutions | PED-US-031 a PED-US-039, PED-US-056 a PED-US-059 |
| Incidents et administration | PED-US-040 a PED-US-051 |

## 6. Definition de succes

- chaque story du CSV est presente une seule fois;
- chaque story a une epic, une feature, une priorite, une taille indicative et des dependances;
- les sprints utilisent les memes IDs que ce backlog.
