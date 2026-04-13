# Simulation de sprints - Pedalio

## 1. Objectif de l'etape

Simuler une planification agile plausible sur les six derniers mois, a partir du backlog structure. Cette simulation donne un calendrier, une progression incrementale, des arbitrages et une repartition coherente des user stories dans les sprints.

Ce document ne contient pas encore l'implementation du code. L'etape suivante consistera a implementer les sprints progressivement, avec des anomalies volontaires pour alimenter les tests manuels.

## 2. Hypotheses de planification

- Date courante du projet: 2026-04-13.
- Periode simulee: du 2025-10-27 au 2026-04-10.
- Rythme: 12 sprints de deux semaines.
- Equipe simulee: 1 Product Owner / Business Analyst, 1 Tech Lead, 2 developpeurs, 1 referent test, avec capacite variable selon vacances et complexite.
- Capacite cible moyenne: environ 20 points par sprint.
- Backlog planifie: 40 user stories, 236 points indicatifs.
- Les stories de donnees et testabilite sont placees tot ou en continu pour soutenir les tests manuels.
- Les arbitrages valides avant planification sont appliques: demande d'emprunt avant activation, maintenance exclue de l'eligibilite gratuite, cloture forcee admin avec raison obligatoire, journal admin complet et journal membre limite, reinitialisation des donnees demo par script documente.

## 3. Calendrier global

| Sprint | Dates | Theme | Points planifies | Incrementation principale |
| --- | --- | --- | ---: | --- |
| Sprint 01 | 2025-10-27 au 2025-11-07 | Fondations acces et roles | 21 | Comptes, connexion, admin, premiers comptes demo |
| Sprint 02 | 2025-11-10 au 2025-11-21 | Profil et declaration de velos | 21 | Profil, creation/edition velo, velos demo |
| Sprint 03 | 2025-11-24 au 2025-12-05 | Publication et catalogue | 23 | Velos disponibles, catalogue, fiche velo |
| Sprint 04 | 2025-12-08 au 2025-12-19 | Eligibilite et abonnement | 21 | Regle gratuite/payante et paiement simule |
| Sprint 05 | 2025-12-22 au 2026-01-02 | Emprunt minimum viable | 21 | Demande d'emprunt, protections, messages |
| Sprint 06 | 2026-01-05 au 2026-01-16 | Restitution et historique | 18 | Restitution, historique, annulation |
| Sprint 07 | 2026-01-19 au 2026-01-30 | Cycle de vie velo avance | 21 | Retrait, maintenance, disponibilite obsolete, abonnements demo |
| Sprint 08 | 2026-02-02 au 2026-02-13 | Incidents | 21 | Signalements, incidents d'emprunt, traitement admin |
| Sprint 09 | 2026-02-16 au 2026-02-27 | Administration operationnelle | 25 | Dashboard, utilisateurs, velos, emprunts, suspension |
| Sprint 10 | 2026-03-02 au 2026-03-13 | Corrections admin et audit | 21 | Cloture forcee, traces, scenarios reproductibles |
| Sprint 11 | 2026-03-16 au 2026-03-27 | Stabilisation fonctionnelle | 18 | Tracabilite tests, ajustements transverses |
| Sprint 12 | 2026-03-30 au 2026-04-10 | Stabilisation pedagogique | 15 | Revue bout en bout, preparation implementation et tests |

Les points planifies incluent les 236 points des user stories du backlog et une reserve de 10 points de stabilisation transverse placee au Sprint 12.

## 4. Detail des sprints

### Sprint 01 - Fondations acces et roles

Dates: 2025-10-27 au 2025-11-07

Objectif:

Construire les bases d'acces necessaires a tous les autres parcours.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-001 | Creer un compte membre | 5 | Termine |
| PED-US-002 | Se connecter et se deconnecter | 5 | Termine |
| PED-US-005 | Proteger l'acces administrateur | 5 | Termine |
| PED-US-034 | Fournir des comptes de demonstration | 3 | Termine |
| PED-US-040 | Documenter les liens story vers tests | 3 | Termine |

Resultat d'increment:

- un visiteur peut devenir membre;
- un membre peut se connecter et se deconnecter;
- l'administration est protegee;
- des comptes demo de base existent;
- la tracabilite story vers test est initialisee.

Arbitrages et notes:

- les comptes pedagogiques restent des donnees de demo, pas des roles applicatifs;
- l'admin est un role applicatif distinct.

Focus de test manuel:

- validations d'inscription;
- acces interdit aux pages admin;
- deconnexion et acces direct par URL.

### Sprint 02 - Profil et declaration de velos

Dates: 2025-11-10 au 2025-11-21

Objectif:

Permettre a un membre de gerer son profil et de declarer ses premiers velos.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-003 | Gerer son profil | 5 | Termine |
| PED-US-006 | Declarer un velo | 8 | Termine |
| PED-US-007 | Modifier un velo proprietaire | 5 | Termine |
| PED-US-035 | Fournir des velos de demonstration | 3 | Termine |

Resultat d'increment:

- un membre peut completer ses informations;
- un velo peut etre cree et modifie par son proprietaire;
- les premieres donnees de velos existent pour preparer le catalogue.

Arbitrages et notes:

- la creation d'un velo ne signifie pas encore qu'il est visible dans le catalogue;
- l'edition par un autre membre est explicitement interdite.

Focus de test manuel:

- champs obligatoires du profil et du velo;
- droits proprietaire;
- jeux de donnees avec velos incomplets.

### Sprint 03 - Publication et catalogue

Dates: 2025-11-24 au 2025-12-05

Objectif:

Transformer les velos declares en offre visible et consultable.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-008 | Publier un velo disponible | 5 | Termine |
| PED-US-011 | Consulter le catalogue des velos disponibles | 8 | Termine |
| PED-US-013 | Consulter une fiche velo | 5 | Termine |
| PED-US-037 | Afficher des messages apres action | 5 | Partiellement termine |

Resultat d'increment:

- un velo complet peut devenir disponible;
- le catalogue affiche les velos empruntables;
- une fiche velo permet de comprendre l'etat et l'action possible;
- les messages in-app commencent a etre harmonises.

Arbitrages et notes:

- `PED-US-037` est commencee plus tot que prevu car les messages deviennent utiles des les parcours catalogue;
- certains messages d'erreur fins sont reportes au Sprint 05.

Focus de test manuel:

- catalogue vide;
- velo visible / non visible selon statut;
- fiche d'un velo appartenant au membre connecte.

### Sprint 04 - Eligibilite et abonnement

Dates: 2025-12-08 au 2025-12-19

Objectif:

Implementer la regle metier centrale avant de livrer l'emprunt complet.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-020 | Calculer l'eligibilite gratuite d'un preteur | 8 | Termine |
| PED-US-021 | Bloquer un non preteur sans abonnement | 5 | Termine |
| PED-US-022 | Souscrire un abonnement simule | 8 | Termine |

Resultat d'increment:

- un preteur eligible est reconnu;
- un non preteur sans abonnement est bloque;
- un paiement simule reussi active l'abonnement.

Arbitrages et notes:

- un velo doit etre disponible pour contribuer a l'eligibilite gratuite;
- l'explication d'eligibilite devient un point important pour les tests.

Focus de test manuel:

- preteur sans abonnement;
- non preteur sans abonnement;
- paiement simule reussi;
- perte potentielle d'eligibilite si aucun velo disponible.

### Sprint 05 - Emprunt minimum viable

Dates: 2025-12-22 au 2026-01-02

Objectif:

Livrer le parcours coeur d'emprunt avec les protections minimales.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-015 | Demarrer un emprunt | 13 | Termine |
| PED-US-016 | Bloquer les emprunts incompatibles | 8 | Termine |
| PED-US-037 | Afficher des messages apres action | 0 | Termine, suite du Sprint 03 |

Resultat d'increment:

- un membre eligible peut creer une demande d'emprunt;
- les cas incoherents sont bloques: propre velo, velo indisponible, utilisateur non eligible;
- les messages de refus principaux sont visibles.

Arbitrages et notes:

- la periode contient les fetes de fin d'annee; le sprint reste volontairement centre sur peu de stories;
- l'emprunt suit l'arbitrage valide: demande avant activation effective.

Focus de test manuel:

- emprunt nominal;
- propre velo;
- non preteur sans abonnement;
- velo deja non disponible.

### Sprint 06 - Restitution et historique

Dates: 2026-01-05 au 2026-01-16

Objectif:

Completer le cycle de vie d'emprunt par la restitution, l'annulation et l'historique.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-017 | Restituer un velo | 8 | Termine |
| PED-US-018 | Consulter l'historique des emprunts | 5 | Termine |
| PED-US-019 | Annuler un emprunt non actif | 5 | Termine |

Resultat d'increment:

- un emprunt peut etre restitue;
- l'historique emprunteur et proprietaire est visible;
- une demande d'emprunt peut etre annulee avant activation.

Arbitrages et notes:

- l'annulation confirme le choix d'un statut intermediaire "demande";
- l'historique reste minimal pour ne pas devancer le journal d'evenements du Sprint 10.

Focus de test manuel:

- restitution nominale;
- restitution sans emprunt actif;
- annulation avant activation;
- historique prive d'un autre membre.

### Sprint 07 - Cycle de vie velo avance

Dates: 2026-01-19 au 2026-01-30

Objectif:

Renforcer les statuts de velo, la coherence de disponibilite et les cas d'abonnement.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-009 | Retirer un velo | 5 | Termine |
| PED-US-010 | Mettre un velo en maintenance | 5 | Termine |
| PED-US-014 | Eviter les emprunts sur disponibilite obsolette | 8 | Termine |
| PED-US-036 | Fournir des abonnements de demonstration | 3 | Termine |

Resultat d'increment:

- un velo peut etre retire;
- un velo en maintenance est exclu de l'emprunt et de l'eligibilite gratuite;
- la disponibilite est reverifiee au moment d'emprunter;
- les donnees d'abonnement couvrent actif, expire et paiement en echec.

Arbitrages et notes:

- la maintenance du dernier velo disponible retire temporairement l'acces gratuit;
- la disponibilite obsolete devient un scenario de test transverse important.

Focus de test manuel:

- dernier velo retire;
- maintenance du dernier velo;
- deux membres visant le meme velo;
- jeux de donnees abonnement.

### Sprint 08 - Incidents

Dates: 2026-02-02 au 2026-02-13

Objectif:

Ajouter les signalements et les premiers traitements d'incidents.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-025 | Signaler un probleme sur un velo | 5 | Termine |
| PED-US-026 | Signaler un incident d'emprunt | 8 | Termine |
| PED-US-027 | Traiter un incident | 8 | Termine |

Resultat d'increment:

- un membre peut signaler un probleme;
- un incident peut etre rattache a un emprunt;
- un administrateur peut traiter un incident.

Arbitrages et notes:

- les incidents bloquants rendent le velo indisponible;
- la suspension detaillee d'un velo est reportee au Sprint 09 pour rester coherent avec les vues admin.

Focus de test manuel:

- signalement sans categorie;
- incident par un membre non concerne;
- effet sur statut de l'emprunt;
- traitement admin.

### Sprint 09 - Administration operationnelle

Dates: 2026-02-16 au 2026-02-27

Objectif:

Rendre l'administration exploitable pour superviser les comptes, velos et emprunts.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-028 | Suspendre un velo suite a probleme | 5 | Termine |
| PED-US-029 | Consulter le tableau de bord admin | 5 | Termine |
| PED-US-030 | Administrer les utilisateurs | 5 | Termine |
| PED-US-032 | Suspendre et reactiver un compte | 5 | Termine |
| PED-US-012 | Filtrer les velos | 5 | Termine |

Resultat d'increment:

- un administrateur peut superviser les objets principaux;
- un compte peut etre suspendu ou reactive;
- un velo problematique peut etre suspendu;
- les filtres catalogue sont ajoutes apres stabilisation des statuts.

Arbitrages et notes:

- `PED-US-012` est volontairement placee ici pour profiter des statuts stabilises;
- les actions admin doivent etre visibles cote membre.

Focus de test manuel:

- droits admin;
- compte suspendu;
- velo suspendu retire du catalogue;
- filtres combines.

### Sprint 10 - Corrections admin et audit

Dates: 2026-03-02 au 2026-03-13

Objectif:

Completer les outils admin et rendre les scenarios de test reproductibles.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-031 | Administrer les velos et emprunts | 8 | Termine |
| PED-US-033 | Forcer la cloture d'un emprunt bloque | 8 | Termine |
| PED-US-039 | Rendre les scenarios de test reproductibles | 5 | Termine |

Resultat d'increment:

- l'admin peut voir les velos et emprunts;
- un emprunt bloque peut etre cloture avec raison obligatoire et choix du statut final du velo;
- les donnees de test peuvent etre remises dans un etat connu par script documente.

Arbitrages et notes:

- la cloture forcee peut finir sur disponible, maintenance ou suspendu;
- la reinitialisation est technique et documentee, pas encore exposee comme action admin.

Focus de test manuel:

- cloture forcee avec raison;
- statut final du velo;
- coherence admin / membre;
- reinitialisation des donnees.

### Sprint 11 - Stabilisation fonctionnelle

Dates: 2026-03-16 au 2026-03-27

Objectif:

Renforcer les traces, l'expiration d'abonnement et la documentation de test avant la stabilisation finale.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-023 | Gerer un paiement refuse | 5 | Termine |
| PED-US-024 | Expirer un abonnement | 5 | Termine |
| PED-US-038 | Conserver une trace minimale des evenements | 8 | Partiellement termine |
| PED-US-040 | Documenter les liens story vers tests | 0 | Revu et complete |

Resultat d'increment:

- les abonnements refuses et expires sont testables;
- le journal d'evenements admin est disponible;
- le journal membre limite reste incomplet et est reporte au Sprint 12;
- la tracabilite story vers tests est revue.

Arbitrages et notes:

- `PED-US-038` est plus complexe que prevu a cause du filtrage membre;
- le report est accepte car le journal admin couvre deja les besoins d'audit minimum.

Focus de test manuel:

- paiement refuse;
- abonnement expire;
- preteur avec abonnement expire;
- traces admin.

### Sprint 12 - Stabilisation pedagogique

Dates: 2026-03-30 au 2026-04-10

Objectif:

Finaliser la matiere pedagogique et stabiliser les scenarios transverses avant la date courante du projet.

Stories planifiees:

| ID | Titre | Points | Statut simule |
| --- | --- | ---: | --- |
| PED-US-004 | Bloquer les actions d'un compte suspendu | 5 | Termine |
| PED-US-038 | Conserver une trace minimale des evenements | 0 | Termine, suite du Sprint 11 |
| PED-US-037 | Afficher des messages apres action | 0 | Revu et harmonise |
| Stabilisation | Revue transverse et corrections mineures | 10 | Termine |

Resultat d'increment:

- les effets d'un compte suspendu sont verifies sur les parcours sensibles;
- le journal membre limite est finalise;
- les messages des principaux parcours sont harmonises;
- les scenarios de tests manuels sont prets a etre derives.

Arbitrages et notes:

- les corrections mineures ne creent pas de nouvelles stories fonctionnelles;
- la stabilisation prepare l'etape d'implementation sprint par sprint.

Focus de test manuel:

- compte suspendu deja connecte;
- parcours transverse compte / velo / emprunt / abonnement;
- journal membre limite;
- regression sur messages et permissions.

## 5. Synthese de couverture

| Epic | Stories couvertes | Commentaire |
| --- | --- | --- |
| PED-EPIC-01 | PED-US-001, PED-US-002, PED-US-003, PED-US-004, PED-US-005 | Fondations puis restrictions finalisees en stabilisation |
| PED-EPIC-02 | PED-US-006, PED-US-007, PED-US-008, PED-US-009, PED-US-010 | Cycle de vie velo livre progressivement |
| PED-EPIC-03 | PED-US-011, PED-US-012, PED-US-013, PED-US-014 | Catalogue d'abord, filtres apres stabilisation des statuts |
| PED-EPIC-04 | PED-US-015, PED-US-016, PED-US-017, PED-US-018, PED-US-019 | Cycle emprunt complet avec demande avant activation |
| PED-EPIC-05 | PED-US-020, PED-US-021, PED-US-022, PED-US-023, PED-US-024 | Regle centrale livree tot, cas d'echec stabilises tard |
| PED-EPIC-06 | PED-US-025, PED-US-026, PED-US-027, PED-US-028 | Incidents et suspension velo en deux temps |
| PED-EPIC-07 | PED-US-029, PED-US-030, PED-US-031, PED-US-032, PED-US-033 | Administration livree apres les parcours metier |
| PED-EPIC-08 | PED-US-034, PED-US-035, PED-US-036, PED-US-037, PED-US-038, PED-US-039, PED-US-040 | Donnees et testabilite en continu |

## 6. Historique des arbitrages de sprint

| Date | Decision | Impact |
| --- | --- | --- |
| 2025-11-07 | Les comptes pedagogiques restent des donnees demo | Evite de polluer les roles applicatifs |
| 2025-12-05 | Les messages in-app demarrent plus tot que prevu | Facilite les tests des premiers parcours |
| 2025-12-19 | Un velo doit etre disponible pour donner l'eligibilite gratuite | Cree un cas de test important sur maintenance/retrait |
| 2026-01-02 | L'emprunt passe par une demande avant activation | Rend l'annulation testable avant emprunt actif |
| 2026-01-30 | La disponibilite est reverifiee au moment d'emprunter | Evite le double emprunt du meme velo |
| 2026-02-13 | Un incident bloquant rend le velo indisponible | Stabilise la moderation et les tests d'incident |
| 2026-03-13 | La cloture forcee exige une raison et un statut final du velo | Rend la correction admin testable |
| 2026-03-27 | Le journal membre limite est reporte au Sprint 12 | Evite de fragiliser la stabilisation de l'audit |
| 2026-04-10 | Les corrections mineures sont gardees en stabilisation, sans nouvelle story | Prepare l'implementation et les tests manuels |

## 7. Risques residuels pour l'etape suivante

- les sprints 5, 8 et 10 concentrent des regles metier sensibles et devront recevoir des anomalies volontaires bien documentees lors de l'implementation;
- les donnees de demonstration devront etre alignees avec les dates simulees d'abonnement et d'emprunt;
- le journal membre limite peut etre une source de bugs de permissions;
- la demande d'emprunt avant activation doit etre clairement visible dans l'interface pour eviter une confusion de test;
- les histoires terminees en plusieurs temps doivent etre implementees avec des commits ou etapes clairs.

## 8. Definition de succes de l'etape 6

L'etape 6 est consideree terminee lorsque:

- le calendrier de six mois est explicite et date;
- les sprints couvrent tout le backlog structure;
- les dependances fonctionnelles sont respectees;
- les arbitrages de sprint sont documentes;
- les focus de test manuel sont identifies;
- aucune implementation de code n'a encore ete produite.

## 9. Prochaine etape proposee

Apres validation de cette planification, la prochaine etape sera l'implementation incrementale de chaque sprint dans `src`, avec des erreurs volontaires pour obtenir des tests manuels qui ne passent pas.
