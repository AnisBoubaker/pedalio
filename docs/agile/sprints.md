# Simulation de sprints - Pedalio

## 1. Objectif

Simuler une planification agile plausible sur six mois a partir du backlog produit actuel. Ce document est aligne sur les 59 stories de `docs/agile/user-stories.md`, `docs/agile/backlog.md` et `exports/jira/pedalio-jira-stories-all.csv`.

## 2. Hypotheses de planification

- Periode simulee: du 2025-10-27 au 2026-04-10.
- Rythme: 12 sprints de deux semaines.
- Backlog planifie: 59 user stories produit.
- Les stories de donnees de demonstration et de tracabilite de tests sont exclues du backlog produit.

## 3. Calendrier global

| Sprint | Dates | Theme | Stories | Points planifies |
| --- | --- | --- | ---: | ---: |
| Sprint 01 | 2025-10-27 au 2025-11-07 | Fondations acces | 4 | 16 |
| Sprint 02 | 2025-11-10 au 2025-11-21 | Profil et droits | 5 | 21 |
| Sprint 03 | 2025-11-24 au 2025-12-05 | Declaration de velos | 5 | 26 |
| Sprint 04 | 2025-12-08 au 2025-12-19 | Publication et disponibilite | 5 | 28 |
| Sprint 05 | 2025-12-22 au 2026-01-02 | Catalogue et recherche | 6 | 30 |
| Sprint 06 | 2026-01-05 au 2026-01-16 | Eligibilite et abonnement | 5 | 26 |
| Sprint 07 | 2026-01-19 au 2026-01-30 | Demande d emprunt | 5 | 25 |
| Sprint 08 | 2026-02-02 au 2026-02-13 | Activation et protections | 5 | 24 |
| Sprint 09 | 2026-02-16 au 2026-02-27 | Restitution et prolongation | 7 | 35 |
| Sprint 10 | 2026-03-02 au 2026-03-13 | Incidents | 5 | 28 |
| Sprint 11 | 2026-03-16 au 2026-03-27 | Administration utilisateurs | 5 | 21 |
| Sprint 12 | 2026-03-30 au 2026-04-10 | Administration velos et stabilisation | 2 | 16 |

## 4. Detail des sprints

### Sprint 01 - Fondations acces

Dates: 2025-10-27 au 2025-11-07

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-001 | Creer un compte avec donnees valides | PED-EPIC-01 | 5 | Termine |
| PED-US-002 | Refuser un email deja utilise | PED-EPIC-01 | 3 | Termine |
| PED-US-003 | Se connecter | PED-EPIC-01 | 5 | Termine |
| PED-US-004 | Se deconnecter | PED-EPIC-01 | 3 | Termine |

Resultat d increment:

- un visiteur peut creer son compte, corriger un email deja utilise et se connecter;
- la deconnexion est disponible.

### Sprint 02 - Profil et droits

Dates: 2025-11-10 au 2025-11-21

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-005 | Consulter son profil | PED-EPIC-01 | 3 | Termine |
| PED-US-006 | Modifier son profil | PED-EPIC-01 | 5 | Termine |
| PED-US-007 | Refuser un email de profil duplique | PED-EPIC-01 | 3 | Termine |
| PED-US-008 | Proteger l acces administrateur | PED-EPIC-01 | 5 | Termine |
| PED-US-009 | Bloquer les actions d un compte suspendu | PED-EPIC-01 | 5 | Termine |

Resultat d increment:

- le membre gere son profil;
- les droits administrateur et les restrictions de compte suspendu sont poses.

### Sprint 03 - Declaration de velos

Dates: 2025-11-24 au 2025-12-05

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-010 | Ouvrir le formulaire de declaration de velo | PED-EPIC-02 | 5 | Termine |
| PED-US-011 | Enregistrer un velo valide | PED-EPIC-02 | 8 | Termine |
| PED-US-012 | Modifier un velo proprietaire | PED-EPIC-02 | 5 | Termine |
| PED-US-052 | Ajouter une photo a un velo | PED-EPIC-02 | 5 | Termine |
| PED-US-053 | Supprimer une photo de velo | PED-EPIC-02 | 3 | Termine |

Resultat d increment:

- un membre declare, enregistre et modifie un velo;
- les photos de velo peuvent etre ajoutees ou supprimees.

### Sprint 04 - Publication et disponibilite

Dates: 2025-12-08 au 2025-12-19

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-013 | Publier un velo complet | PED-EPIC-02 | 8 | Termine |
| PED-US-014 | Retirer un velo du partage | PED-EPIC-02 | 5 | Termine |
| PED-US-015 | Mettre un velo en maintenance | PED-EPIC-02 | 5 | Termine |
| PED-US-016 | Remettre un velo disponible apres maintenance | PED-EPIC-02 | 5 | Termine |
| PED-US-054 | Definir un point de retrait | PED-EPIC-02 | 5 | Termine |

Resultat d increment:

- un velo complet peut etre publie, retire ou mis en maintenance;
- le point de retrait est renseigne.

### Sprint 05 - Catalogue et recherche

Dates: 2025-12-22 au 2026-01-02

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-017 | Afficher le catalogue des velos disponibles | PED-EPIC-03 | 8 | Termine |
| PED-US-018 | Afficher un catalogue vide | PED-EPIC-03 | 3 | Termine |
| PED-US-019 | Filtrer les velos | PED-EPIC-03 | 5 | Termine |
| PED-US-020 | Reinitialiser les filtres du catalogue | PED-EPIC-03 | 3 | Termine |
| PED-US-021 | Consulter une fiche velo | PED-EPIC-03 | 8 | Termine |
| PED-US-055 | Consulter les conditions de pret | PED-EPIC-03 | 3 | Termine |

Resultat d increment:

- le catalogue, les filtres et les fiches velo permettent de choisir un velo;
- les conditions de pret sont visibles.

### Sprint 06 - Eligibilite et abonnement

Dates: 2026-01-05 au 2026-01-16

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-022 | Afficher l action d emprunt selon eligibilite | PED-EPIC-03 | 5 | Termine |
| PED-US-023 | Reverifier la disponibilite avant emprunt | PED-EPIC-03 | 5 | Termine |
| PED-US-024 | Calculer l eligibilite gratuite | PED-EPIC-05 | 8 | Termine |
| PED-US-025 | Afficher l explication d eligibilite | PED-EPIC-05 | 3 | Termine |
| PED-US-026 | Bloquer un non preteur sans abonnement | PED-EPIC-05 | 5 | Termine |

Resultat d increment:

- l application explique l eligibilite gratuite ou payante;
- l abonnement simule commence a couvrir les refus.

### Sprint 07 - Demande d emprunt

Dates: 2026-01-19 au 2026-01-30

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-027 | Souscrire un abonnement simule | PED-EPIC-05 | 8 | Termine |
| PED-US-028 | Gerer un paiement refuse | PED-EPIC-05 | 3 | Termine |
| PED-US-029 | Expirer un abonnement | PED-EPIC-05 | 3 | Termine |
| PED-US-030 | Renouveler un abonnement expire | PED-EPIC-05 | 3 | Termine |
| PED-US-031 | Creer une demande d emprunt | PED-EPIC-04 | 8 | Termine |

Resultat d increment:

- l abonnement couvre reussite, refus, expiration et renouvellement;
- une demande d emprunt peut etre creee.

### Sprint 08 - Activation et protections

Dates: 2026-02-02 au 2026-02-13

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-032 | Annuler une demande non active | PED-EPIC-04 | 3 | Termine |
| PED-US-033 | Activer un emprunt | PED-EPIC-04 | 8 | Termine |
| PED-US-034 | Bloquer l emprunt de son propre velo | PED-EPIC-04 | 3 | Termine |
| PED-US-035 | Bloquer un nouvel emprunt incompatible | PED-EPIC-04 | 5 | Termine |
| PED-US-056 | Confirmer la remise du velo | PED-EPIC-04 | 5 | Termine |

Resultat d increment:

- les demandes peuvent etre annulees ou activees;
- les protections contre les emprunts incompatibles sont en place;
- la remise du velo peut etre confirmee.

### Sprint 09 - Restitution et prolongation

Dates: 2026-02-16 au 2026-02-27

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-036 | Restituer un velo | PED-EPIC-04 | 8 | Termine |
| PED-US-037 | Restituer avec incident ouvert | PED-EPIC-04 | 8 | Termine |
| PED-US-038 | Consulter son historique d emprunts | PED-EPIC-04 | 3 | Termine |
| PED-US-039 | Consulter l historique de pret de ses velos | PED-EPIC-04 | 3 | Termine |
| PED-US-057 | Demander une prolongation d emprunt | PED-EPIC-04 | 5 | Termine |
| PED-US-058 | Accepter ou refuser une prolongation | PED-EPIC-04 | 3 | Termine |
| PED-US-059 | Evaluer l etat du velo au retour | PED-EPIC-04 | 5 | Termine |

Resultat d increment:

- la restitution, l historique, les incidents au retour et les prolongations sont couverts.

### Sprint 10 - Incidents

Dates: 2026-03-02 au 2026-03-13

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-040 | Signaler un probleme sur un velo | PED-EPIC-06 | 5 | Termine |
| PED-US-041 | Signaler un incident d emprunt | PED-EPIC-06 | 5 | Termine |
| PED-US-042 | Consulter les incidents a traiter | PED-EPIC-06 | 5 | Termine |
| PED-US-043 | Resoudre un incident | PED-EPIC-06 | 8 | Termine |
| PED-US-044 | Suspendre un velo suite a probleme | PED-EPIC-06 | 5 | Termine |

Resultat d increment:

- les membres signalent les problemes;
- les administrateurs consultent et resolvent les incidents.

### Sprint 11 - Administration utilisateurs

Dates: 2026-03-16 au 2026-03-27

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-045 | Consulter le tableau de bord admin | PED-EPIC-07 | 5 | Termine |
| PED-US-046 | Lister les utilisateurs | PED-EPIC-07 | 5 | Termine |
| PED-US-047 | Filtrer les utilisateurs | PED-EPIC-07 | 3 | Termine |
| PED-US-048 | Suspendre un compte | PED-EPIC-07 | 5 | Termine |
| PED-US-049 | Reactiver un compte | PED-EPIC-07 | 3 | Termine |

Resultat d increment:

- l administration des utilisateurs, suspensions et reactivations est disponible.

### Sprint 12 - Administration velos et stabilisation

Dates: 2026-03-30 au 2026-04-10

| ID | Titre | Epic | Points | Statut simule |
| --- | --- | --- | ---: | --- |
| PED-US-050 | Administrer les velos et emprunts | PED-EPIC-07 | 8 | Termine |
| PED-US-051 | Forcer la cloture d un emprunt bloque | PED-EPIC-07 | 8 | Termine |

Resultat d increment:

- l administration des velos et emprunts permet de corriger les situations bloquees;
- une stabilisation bout en bout consolide le parcours complet.

## 5. Controle de coherence

- toutes les stories `PED-US-001` a `PED-US-059` sont planifiees exactement une fois;
- les epics referencees dans les sprints sont les memes que dans le backlog et le CSV;
- aucun sprint ne reference d ancienne story de demonstration ou de tracabilite.
