# Features et user stories - Pedalio

## 1. Objectif de l'etape

Transformer les EPICS en features et user stories exploitables pour la suite du projet. Ce document fournit des elements assez precis pour preparer un backlog Jira et des cas de test manuels, tout en evitant de faire deja la priorisation fine, l'estimation ou la planification en sprints.

Ce document ne constitue pas encore le backlog structure. Les statuts, priorites definitives, estimations, affectations et sprints seront traites dans les etapes suivantes.

## 2. Conventions

- Epic: `PED-EPIC-XX`.
- Feature: `PED-F-XX`.
- User story: `PED-US-XXX`.
- Format de story: "En tant que..., je veux..., afin de...".
- Les criteres d'acceptation restent fonctionnels et testables.
- Les angles de test donnent des pistes pour les futurs cas de test manuels, mais ne remplacent pas les cas de test detailles.

## 3. Carte des features

| Feature | Epic | Titre | Intention |
| --- | --- | --- | --- |
| PED-F-01 | PED-EPIC-01 | Inscription et connexion | Permettre l'acces initial au service |
| PED-F-02 | PED-EPIC-01 | Profil et statut compte | Gerer les informations et l'etat du membre |
| PED-F-03 | PED-EPIC-02 | Declaration de velo | Creer un velo partageable |
| PED-F-04 | PED-EPIC-02 | Cycle de vie du velo | Modifier, publier, retirer ou bloquer un velo |
| PED-F-05 | PED-EPIC-03 | Catalogue des velos | Lister les velos empruntables |
| PED-F-06 | PED-EPIC-03 | Recherche et fiche velo | Filtrer et consulter un velo |
| PED-F-07 | PED-EPIC-04 | Demarrage d'emprunt | Emprunter un velo eligible |
| PED-F-08 | PED-EPIC-04 | Restitution et historique | Restituer et consulter les emprunts |
| PED-F-09 | PED-EPIC-05 | Calcul d'eligibilite | Determiner si un membre peut emprunter |
| PED-F-10 | PED-EPIC-05 | Abonnement mensuel simule | Activer, expirer ou refuser un abonnement |
| PED-F-11 | PED-EPIC-06 | Signalements | Declarer un probleme |
| PED-F-12 | PED-EPIC-06 | Traitement des incidents | Resoudre les cas litigieux |
| PED-F-13 | PED-EPIC-07 | Back-office admin | Superviser les objets metier |
| PED-F-14 | PED-EPIC-07 | Actions de moderation | Agir sur les comptes, velos et incidents |
| PED-F-15 | PED-EPIC-08 | Donnees de demonstration | Fournir des etats reproductibles |
| PED-F-16 | PED-EPIC-08 | Messages et traces | Rendre les actions comprehensibles et tracables |

## 4. User stories par EPIC

### PED-EPIC-01 - Comptes et acces

#### PED-US-001 - Creer un compte membre

Feature: `PED-F-01`

Story: En tant que visiteur, je veux creer un compte avec mes informations de base afin de pouvoir utiliser Pedalio comme membre.

Criteres d'acceptation:

- un visiteur peut acceder au formulaire d'inscription;
- l'email, le mot de passe et le nom affiche sont obligatoires;
- un email deja utilise est refuse;
- un compte cree avec des donnees valides est actif par defaut;
- un message confirme la creation du compte.

Angles de test:

- champs vides;
- email invalide;
- doublon d'email;
- mot de passe trop court;
- creation nominale.

#### PED-US-002 - Se connecter et se deconnecter

Feature: `PED-F-01`

Story: En tant que membre, je veux me connecter et me deconnecter afin d'acceder a mes fonctionnalites de maniere controlee.

Criteres d'acceptation:

- un membre actif peut se connecter avec des identifiants valides;
- des identifiants invalides sont refuses;
- un membre connecte voit une navigation adaptee;
- un membre peut se deconnecter;
- les pages reservees ne sont plus accessibles apres deconnexion.

Angles de test:

- mauvais mot de passe;
- email inconnu;
- retour navigateur apres deconnexion;
- tentative d'acces direct a une page membre.

#### PED-US-003 - Gerer son profil

Feature: `PED-F-02`

Story: En tant que membre, je veux consulter et modifier mon profil afin de maintenir mes informations de contact et mon secteur principal.

Criteres d'acceptation:

- un membre connecte peut voir son profil;
- le nom affiche et le secteur principal peuvent etre modifies;
- l'email ne peut pas etre remplace par un email deja utilise;
- les erreurs de validation sont affichees;
- les modifications valides sont conservees.

Angles de test:

- edition nominale;
- champ obligatoire vide;
- email duplique;
- telephone optionnel vide;
- secteur non reconnu.

#### PED-US-004 - Bloquer les actions d'un compte suspendu

Feature: `PED-F-02`

Story: En tant qu'administrateur, je veux que les comptes suspendus perdent leurs droits sensibles afin de proteger le service.

Criteres d'acceptation:

- un compte suspendu ne peut pas demarrer un emprunt;
- un compte suspendu ne peut pas publier un nouveau velo;
- un compte suspendu peut voir un message expliquant la restriction;
- les donnees historiques du compte restent consultables si autorise;
- la suspension n'accorde aucun droit administrateur.

Angles de test:

- compte suspendu deja connecte;
- tentative d'emprunt;
- tentative de creation de velo;
- consultation historique;
- message d'erreur.

#### PED-US-005 - Proteger l'acces administrateur

Feature: `PED-F-02`

Story: En tant qu'administrateur, je veux que les pages d'administration soient reservees aux administrateurs afin d'eviter les actions non autorisees.

Criteres d'acceptation:

- un administrateur connecte peut acceder a l'administration;
- un membre standard ne peut pas acceder aux pages admin;
- un visiteur est redirige ou bloque;
- une tentative d'acces direct est refusee;
- le refus d'acces est explicite.

Angles de test:

- acces direct par URL;
- membre standard;
- visiteur;
- administrateur nominal;
- navigation apres expiration de session.

### PED-EPIC-02 - Velos partages

#### PED-US-006 - Declarer un velo

Feature: `PED-F-03`

Story: En tant que membre, je veux declarer un velo afin de le mettre a disposition de la communaute.

Criteres d'acceptation:

- un membre actif peut ouvrir le formulaire de declaration;
- le nom, le type, la taille, l'etat et le secteur sont obligatoires;
- une description peut etre ajoutee;
- un velo valide est cree avec le membre comme proprietaire;
- un velo incomplet reste en brouillon ou est refuse selon la regle retenue.

Angles de test:

- creation nominale;
- champs obligatoires manquants;
- valeurs invalides de taille;
- description longue;
- compte suspendu.

#### PED-US-007 - Modifier un velo proprietaire

Feature: `PED-F-03`

Story: En tant que proprietaire, je veux modifier les informations de mon velo afin de maintenir une fiche fiable.

Criteres d'acceptation:

- le proprietaire peut modifier son velo hors contraintes de statut;
- un autre membre ne peut pas modifier ce velo;
- les champs obligatoires restent valides apres edition;
- les modifications sont visibles sur la fiche velo;
- les changements invalides sont refuses.

Angles de test:

- edition par proprietaire;
- edition par autre membre;
- edition d'un velo emprunte;
- suppression d'un champ obligatoire;
- modification du secteur.

#### PED-US-008 - Publier un velo disponible

Feature: `PED-F-04`

Story: En tant que proprietaire, je veux publier mon velo lorsqu'il est complet afin qu'il apparaisse dans le catalogue.

Criteres d'acceptation:

- un velo complet peut passer au statut disponible;
- un velo incomplet ne peut pas etre publie;
- un velo disponible apparait dans le catalogue;
- un velo disponible contribue a l'eligibilite gratuite du proprietaire;
- une publication reussie affiche une confirmation.

Angles de test:

- velo complet;
- velo sans secteur;
- velo sans etat;
- apparition catalogue;
- recalcul de l'eligibilite.

#### PED-US-009 - Retirer un velo

Feature: `PED-F-04`

Story: En tant que proprietaire, je veux retirer mon velo du partage afin qu'il ne soit plus empruntable.

Criteres d'acceptation:

- le proprietaire peut retirer un velo disponible;
- un velo retire n'apparait plus comme empruntable;
- un velo avec emprunt actif ne peut pas etre retire sans resolution;
- le retrait du dernier velo eligible retire l'acces gratuit;
- l'historique du velo reste conserve.

Angles de test:

- retrait nominal;
- retrait pendant emprunt actif;
- retrait du dernier velo;
- affichage catalogue;
- historique apres retrait.

#### PED-US-010 - Mettre un velo en maintenance

Feature: `PED-F-04`

Story: En tant que proprietaire, je veux mettre mon velo en maintenance afin de bloquer temporairement son emprunt.

Criteres d'acceptation:

- un velo disponible peut passer en maintenance;
- un velo en maintenance n'est pas empruntable;
- un velo en maintenance ne contribue pas a l'eligibilite gratuite si la regle d'eligibilite exige la disponibilite;
- le proprietaire peut le rendre de nouveau disponible si les conditions sont valides;
- une action non autorisee affiche une erreur.

Angles de test:

- disponible vers maintenance;
- maintenance vers disponible;
- maintenance pendant emprunt;
- recalcul eligibilite;
- affichage catalogue.

### PED-EPIC-03 - Catalogue et disponibilite

#### PED-US-011 - Consulter le catalogue des velos disponibles

Feature: `PED-F-05`

Story: En tant que membre, je veux consulter les velos disponibles afin de choisir un velo a emprunter.

Criteres d'acceptation:

- un membre connecte voit la liste des velos disponibles;
- les velos suspendus, retires, en maintenance ou empruntes ne sont pas proposes comme empruntables;
- chaque resultat affiche les informations utiles;
- un catalogue vide affiche un message clair;
- la liste ne propose pas le velo du membre comme empruntable pour lui.

Angles de test:

- liste nominale;
- aucun velo disponible;
- velo du proprietaire;
- velo suspendu;
- statut emprunte.

#### PED-US-012 - Filtrer les velos

Feature: `PED-F-06`

Story: En tant que membre, je veux filtrer les velos par secteur, type, taille et etat afin de trouver une option adaptee.

Criteres d'acceptation:

- chaque filtre peut etre applique seul;
- plusieurs filtres peuvent etre combines;
- les resultats correspondent aux criteres;
- un resultat vide est signale;
- la suppression des filtres restaure une liste coherente.

Angles de test:

- filtre secteur;
- filtres combines;
- valeur inexistante;
- reset des filtres;
- coherence entre liste et fiche.

#### PED-US-013 - Consulter une fiche velo

Feature: `PED-F-06`

Story: En tant que membre, je veux consulter la fiche d'un velo afin de verifier ses informations avant emprunt.

Criteres d'acceptation:

- la fiche affiche le nom, type, taille, etat, secteur, description et statut utile;
- l'action d'emprunt est visible seulement si le velo est empruntable par ce membre;
- un velo non empruntable explique la raison d'indisponibilite;
- un visiteur ne peut pas demarrer un emprunt depuis la fiche;
- la fiche reste consultable selon les regles de visibilite retenues.

Angles de test:

- fiche velo disponible;
- fiche velo indisponible;
- proprietaire consultant son velo;
- visiteur;
- statut change entre liste et fiche.

#### PED-US-014 - Eviter les emprunts sur disponibilite obsolette

Feature: `PED-F-05`

Story: En tant que membre, je veux etre informe si un velo devient indisponible afin d'eviter de demarrer un emprunt impossible.

Criteres d'acceptation:

- l'application reverifie la disponibilite au moment de l'emprunt;
- un velo devenu indisponible bloque l'action;
- un message indique que le velo n'est plus disponible;
- le statut affiche est mis a jour ou la page invite a rafraichir;
- aucun emprunt n'est cree dans ce cas.

Angles de test:

- deux membres sur le meme velo;
- statut change avant validation;
- message d'erreur;
- absence de creation d'emprunt;
- retour au catalogue.

### PED-EPIC-04 - Emprunts et restitutions

#### PED-US-015 - Demarrer un emprunt

Feature: `PED-F-07`

Story: En tant que membre eligible, je veux demarrer un emprunt sur un velo disponible afin de l'utiliser temporairement.

Criteres d'acceptation:

- le membre doit etre authentifie et actif;
- le velo doit etre disponible et appartenir a un autre membre;
- l'eligibilite est verifiee avant creation;
- un emprunt actif est cree avec date de debut et retour prevu;
- le velo passe dans un statut non disponible.

Angles de test:

- emprunt nominal;
- non eligible;
- propre velo;
- velo deja emprunte;
- compte suspendu.

#### PED-US-016 - Bloquer les emprunts incompatibles

Feature: `PED-F-07`

Story: En tant que service, je veux bloquer les emprunts incoherents afin de proteger la coherence des donnees.

Criteres d'acceptation:

- un membre avec emprunt actif bloquant ne peut pas demarrer un nouvel emprunt si la regle le prevoit;
- un velo en incident bloquant ne peut pas etre emprunte;
- un velo suspendu ne peut pas etre emprunte;
- un emprunt refuse ne modifie pas le statut du velo;
- le motif de refus est visible.

Angles de test:

- emprunt actif existant;
- velo en incident;
- velo suspendu;
- refus sans effet de bord;
- message de refus.

#### PED-US-017 - Restituer un velo

Feature: `PED-F-08`

Story: En tant qu'emprunteur, je veux restituer un velo afin de terminer mon emprunt.

Criteres d'acceptation:

- seul l'emprunteur ou un administrateur peut initier la restitution selon la regle retenue;
- une restitution concerne un emprunt actif;
- la date de restitution est enregistree;
- l'emprunt passe a restitue ou cloture selon le workflow retenu;
- le velo redevient disponible si aucun incident ne bloque.

Angles de test:

- restitution nominale;
- restitution par autre membre;
- restitution sans emprunt actif;
- restitution avec incident;
- retard.

#### PED-US-018 - Consulter l'historique des emprunts

Feature: `PED-F-08`

Story: En tant que membre, je veux consulter mon historique d'emprunts et de prets afin de suivre mon activite.

Criteres d'acceptation:

- un membre voit ses emprunts passes et actifs;
- un proprietaire voit les prets de ses velos;
- les statuts et dates principales sont affiches;
- un membre ne voit pas l'historique prive des autres membres;
- un historique vide affiche un message clair.

Angles de test:

- emprunteur avec historique;
- proprietaire avec prets;
- membre sans historique;
- acces a l'historique d'autrui;
- statut incident.

#### PED-US-019 - Annuler un emprunt non actif

Feature: `PED-F-08`

Story: En tant que membre, je veux annuler une demande non encore active afin de liberer le velo sans incident.

Criteres d'acceptation:

- une demande peut etre annulee avant activation;
- un emprunt actif ne peut pas etre annule comme une simple demande;
- l'annulation libere le velo si aucun autre blocage n'existe;
- l'historique conserve l'annulation;
- le proprietaire peut voir l'annulation si pertinent.

Angles de test:

- annulation nominale;
- annulation d'un emprunt actif;
- historique;
- statut velo;
- droits de l'auteur.

### PED-EPIC-05 - Eligibilite et abonnement

#### PED-US-020 - Calculer l'eligibilite gratuite d'un preteur

Feature: `PED-F-09`

Story: En tant que membre preteur, je veux beneficier automatiquement de l'acces gratuit lorsque je mets un velo eligible a disposition.

Criteres d'acceptation:

- un membre avec au moins un velo eligible est considere preteur eligible;
- un velo retire, suspendu ou en maintenance ne compte pas si la regle l'exclut;
- le statut d'eligibilite est recalcule apres changement de statut d'un velo;
- l'explication d'eligibilite est visible;
- l'eligibilite gratuite autorise l'emprunt sans abonnement actif.

Angles de test:

- premier velo disponible;
- dernier velo retire;
- velo suspendu;
- maintenance;
- emprunt sans abonnement.

#### PED-US-021 - Bloquer un non preteur sans abonnement

Feature: `PED-F-09`

Story: En tant que membre non preteur, je veux savoir pourquoi je ne peux pas emprunter sans abonnement afin de comprendre l'action attendue.

Criteres d'acceptation:

- un membre sans velo eligible et sans abonnement actif est non eligible;
- une tentative d'emprunt est bloquee;
- un message explique qu'un abonnement est requis;
- l'application propose l'acces au parcours d'abonnement;
- aucun emprunt n'est cree.

Angles de test:

- non preteur sans abonnement;
- tentative depuis fiche velo;
- message;
- redirection abonnement;
- absence d'effet sur le velo.

#### PED-US-022 - Souscrire un abonnement simule

Feature: `PED-F-10`

Story: En tant que membre non preteur, je veux souscrire un abonnement mensuel simule afin de pouvoir emprunter des velos.

Criteres d'acceptation:

- un membre non preteur peut lancer une souscription;
- un paiement simule reussi active l'abonnement;
- la date de debut et la date d'expiration sont conservees;
- un abonnement actif autorise l'emprunt si les autres conditions sont valides;
- un message confirme l'activation.

Angles de test:

- paiement reussi;
- dates d'abonnement;
- emprunt apres souscription;
- membre deja preteur;
- souscription double.

#### PED-US-023 - Gerer un paiement refuse

Feature: `PED-F-10`

Story: En tant que membre non preteur, je veux etre informe si mon paiement est refuse afin de comprendre pourquoi l'abonnement n'est pas actif.

Criteres d'acceptation:

- un paiement simule refuse n'active pas l'abonnement;
- le statut "paiement en echec" est visible;
- l'emprunt reste bloque;
- le membre peut retenter le paiement;
- l'echec est trace dans l'historique ou le journal pertinent.

Angles de test:

- paiement refuse;
- retentative reussie;
- emprunt apres refus;
- statut affiche;
- trace d'echec.

#### PED-US-024 - Expirer un abonnement

Feature: `PED-F-10`

Story: En tant que service, je veux qu'un abonnement expire a la fin de sa periode afin de bloquer les emprunts non couverts.

Criteres d'acceptation:

- un abonnement a une date d'expiration;
- un abonnement expire n'autorise plus l'emprunt;
- le statut expire est visible;
- un membre peut renouveler ou relancer une souscription;
- un membre devenu preteur eligible peut emprunter meme si son abonnement expire.

Angles de test:

- date expiree;
- date encore active;
- renouvellement;
- membre preteur avec abonnement expire;
- message d'expiration.

### PED-EPIC-06 - Incidents et moderation

#### PED-US-025 - Signaler un probleme sur un velo

Feature: `PED-F-11`

Story: En tant que membre, je veux signaler un probleme sur un velo afin qu'il soit examine.

Criteres d'acceptation:

- un membre peut ouvrir un signalement sur un velo visible ou emprunte selon la regle retenue;
- une categorie de probleme est obligatoire;
- une description peut etre fournie;
- le signalement est cree au statut ouvert;
- le velo peut etre marque comme a verifier si la categorie le requiert.

Angles de test:

- signalement nominal;
- categorie manquante;
- velo inexistant;
- signalement par proprietaire;
- impact sur disponibilite.

#### PED-US-026 - Signaler un incident d'emprunt

Feature: `PED-F-11`

Story: En tant qu'emprunteur ou proprietaire concerne, je veux signaler un incident d'emprunt afin de bloquer la cloture normale si necessaire.

Criteres d'acceptation:

- l'incident est rattache a un emprunt existant;
- seuls les acteurs concernes ou un administrateur peuvent le creer;
- l'emprunt passe en incident si le probleme est bloquant;
- le velo devient indisponible si necessaire;
- une trace est visible dans l'historique.

Angles de test:

- incident par emprunteur;
- incident par proprietaire;
- autre membre refuse;
- emprunt inexistant;
- effet sur statut velo.

#### PED-US-027 - Traiter un incident

Feature: `PED-F-12`

Story: En tant qu'administrateur, je veux traiter un incident afin de restaurer ou maintenir les bons statuts.

Criteres d'acceptation:

- un administrateur peut passer un incident ouvert en cours;
- un administrateur peut le resoudre ou le rejeter;
- la resolution peut rendre le velo disponible ou le maintenir en maintenance;
- la decision est visible dans l'historique;
- un membre standard ne peut pas traiter l'incident.

Angles de test:

- resolution nominale;
- rejet;
- maintien maintenance;
- membre standard;
- historique.

#### PED-US-028 - Suspendre un velo suite a probleme

Feature: `PED-F-12`

Story: En tant qu'administrateur, je veux suspendre un velo problematique afin de le retirer temporairement du partage.

Criteres d'acceptation:

- un administrateur peut suspendre un velo;
- un velo suspendu n'est plus empruntable;
- un velo suspendu disparait des resultats empruntables;
- la suspension peut affecter l'eligibilite du proprietaire;
- la raison de suspension est conservee.

Angles de test:

- suspension nominale;
- affichage catalogue;
- tentative d'emprunt;
- recalcul eligibilite;
- raison absente ou longue.

### PED-EPIC-07 - Administration operationnelle

#### PED-US-029 - Consulter le tableau de bord admin

Feature: `PED-F-13`

Story: En tant qu'administrateur, je veux consulter un tableau de bord afin de surveiller les principaux objets du service.

Criteres d'acceptation:

- le tableau de bord est reserve aux administrateurs;
- il affiche des compteurs utiles: comptes, velos, emprunts, incidents, abonnements;
- les compteurs refletent les donnees courantes;
- une erreur de chargement est geree;
- un membre standard est bloque.

Angles de test:

- admin nominal;
- membre standard;
- donnees vides;
- donnees incoherentes;
- compteur incident.

#### PED-US-030 - Administrer les utilisateurs

Feature: `PED-F-13`

Story: En tant qu'administrateur, je veux consulter et filtrer les utilisateurs afin de gerer les comptes du service.

Criteres d'acceptation:

- l'administrateur voit une liste d'utilisateurs;
- les statuts actif, suspendu et ferme sont visibles;
- un filtre par statut est disponible;
- une fiche utilisateur expose les informations utiles sans afficher de secret;
- les actions sensibles sont reservees aux administrateurs.

Angles de test:

- liste nominale;
- filtre statut;
- fiche utilisateur;
- absence de mot de passe;
- acces membre refuse.

#### PED-US-031 - Administrer les velos et emprunts

Feature: `PED-F-13`

Story: En tant qu'administrateur, je veux consulter les velos et emprunts afin d'identifier les situations bloquees.

Criteres d'acceptation:

- l'administrateur voit les velos avec proprietaire et statut;
- l'administrateur voit les emprunts avec emprunteur, velo et statut;
- les filtres par statut sont disponibles;
- les situations en incident sont identifiables;
- les donnees detaillees restent coherentes avec les ecrans membres.

Angles de test:

- velo disponible;
- velo suspendu;
- emprunt actif;
- emprunt incident;
- comparaison avec fiche membre.

#### PED-US-032 - Suspendre et reactiver un compte

Feature: `PED-F-14`

Story: En tant qu'administrateur, je veux suspendre ou reactiver un compte afin de gerer les abus ou erreurs de moderation.

Criteres d'acceptation:

- un administrateur peut suspendre un compte actif;
- un compte suspendu perd ses droits sensibles;
- un administrateur peut reactiver un compte suspendu;
- la raison et la date de moderation sont conservees;
- un administrateur ne peut pas se bloquer lui-meme si cette protection est retenue.

Angles de test:

- suspension nominale;
- reactiver;
- droits apres suspension;
- raison obligatoire;
- auto-suspension admin.

#### PED-US-033 - Forcer la cloture d'un emprunt bloque

Feature: `PED-F-14`

Story: En tant qu'administrateur, je veux cloturer un emprunt bloque afin de restaurer la coherence entre velo et emprunt.

Criteres d'acceptation:

- l'action est reservee aux administrateurs;
- l'administrateur doit indiquer une raison;
- l'emprunt passe a un statut final coherent;
- le velo passe au statut approprie: disponible, maintenance ou suspendu;
- la cloture forcee est tracee.

Angles de test:

- cloture forcee disponible;
- cloture vers maintenance;
- raison absente;
- membre standard;
- historique.

### PED-EPIC-08 - Donnees, notifications et testabilite

#### PED-US-034 - Fournir des comptes de demonstration

Feature: `PED-F-15`

Story: En tant qu'equipe projet, je veux fournir des comptes de demonstration afin de permettre l'execution de tests manuels reproductibles.

Criteres d'acceptation:

- un compte membre preteur existe;
- un compte membre non preteur existe;
- un compte membre suspendu existe;
- un compte administrateur existe;
- les identifiants de demonstration sont documentes dans un emplacement adapte lors de l'etape de test.

Angles de test:

- connexion par profil;
- droits par profil;
- etat suspendu;
- admin;
- isolation des donnees.

#### PED-US-035 - Fournir des velos de demonstration

Feature: `PED-F-15`

Story: En tant qu'equipe projet, je veux fournir des velos dans plusieurs statuts afin de tester les parcours de catalogue et d'emprunt.

Criteres d'acceptation:

- au moins un velo disponible existe;
- au moins un velo en maintenance existe;
- au moins un velo suspendu existe;
- au moins un velo emprunte existe;
- les velos couvrent plusieurs secteurs, types et tailles.

Angles de test:

- catalogue;
- filtres;
- emprunt impossible;
- statut suspendu;
- diversite des donnees.

#### PED-US-036 - Fournir des abonnements de demonstration

Feature: `PED-F-15`

Story: En tant qu'equipe projet, je veux fournir des abonnements dans plusieurs etats afin de tester l'eligibilite payante.

Criteres d'acceptation:

- un membre avec abonnement actif existe;
- un membre avec abonnement expire existe;
- un membre avec paiement en echec existe;
- les dates d'abonnement permettent des tests clairs;
- les donnees ne contredisent pas les regles de preteur eligible.

Angles de test:

- abonnement actif;
- expire;
- paiement en echec;
- non preteur;
- preteur avec abonnement expire.

#### PED-US-037 - Afficher des messages apres action

Feature: `PED-F-16`

Story: En tant que membre, je veux recevoir un message clair apres une action afin de comprendre le resultat.

Criteres d'acceptation:

- une action reussie affiche un message de confirmation;
- une action refusee affiche le motif;
- les messages ne revelent pas de donnees sensibles;
- les messages disparaissent ou restent selon une regle coherente;
- les messages sont coherents avec l'etat final.

Angles de test:

- confirmation inscription;
- refus emprunt;
- paiement refuse;
- action admin;
- absence de contradiction.

#### PED-US-038 - Conserver une trace minimale des evenements

Feature: `PED-F-16`

Story: En tant qu'administrateur, je veux consulter une trace minimale des evenements afin de comprendre les changements d'etat importants.

Criteres d'acceptation:

- les actions importantes creent une trace: emprunt, restitution, paiement, suspension, incident;
- la trace contient une date, un type d'action et une reference metier;
- la trace ne contient pas de secret;
- l'administrateur peut consulter les traces utiles;
- les traces restent coherentes apres action forcee.

Angles de test:

- creation emprunt;
- paiement refuse;
- suspension;
- incident resolu;
- absence de mot de passe ou secret.

#### PED-US-039 - Rendre les scenarios de test reproductibles

Feature: `PED-F-15`

Story: En tant qu'equipe projet, je veux que les donnees de demonstration soient reproductibles afin que plusieurs groupes puissent rejouer les memes scenarios.

Criteres d'acceptation:

- les donnees initiales peuvent etre rechargees ou documentees;
- les comptes de test ont des objectifs clairs;
- les donnees couvrent les cas nominaux, alternatifs et en erreur;
- les groupes peuvent se repartir des scenarios sans confusion majeure;
- les anomalies volontaires futures pourront etre reliees a des parcours connus.

Angles de test:

- reinitialisation;
- coherence apres relance;
- repartition groupe 5 / groupe 6;
- scenarios nominaux;
- scenarios d'erreur.

#### PED-US-040 - Documenter les liens story vers tests

Feature: `PED-F-16`

Story: En tant qu'equipe projet, je veux preparer la tracabilite entre user stories et tests afin de faciliter l'execution manuelle.

Criteres d'acceptation:

- chaque story possede un identifiant stable;
- chaque story est rattachee a une feature et un EPIC;
- chaque story contient des criteres d'acceptation testables;
- chaque story contient des angles de test;
- la structure peut etre reprise dans Jira ou dans un referentiel de tests.

Angles de test:

- presence des IDs;
- rattachement EPIC;
- criteres testables;
- couverture par domaine;
- export futur.

## 5. Matrice story vers EPIC

| Epic | Stories |
| --- | --- |
| PED-EPIC-01 | PED-US-001, PED-US-002, PED-US-003, PED-US-004, PED-US-005 |
| PED-EPIC-02 | PED-US-006, PED-US-007, PED-US-008, PED-US-009, PED-US-010 |
| PED-EPIC-03 | PED-US-011, PED-US-012, PED-US-013, PED-US-014 |
| PED-EPIC-04 | PED-US-015, PED-US-016, PED-US-017, PED-US-018, PED-US-019 |
| PED-EPIC-05 | PED-US-020, PED-US-021, PED-US-022, PED-US-023, PED-US-024 |
| PED-EPIC-06 | PED-US-025, PED-US-026, PED-US-027, PED-US-028 |
| PED-EPIC-07 | PED-US-029, PED-US-030, PED-US-031, PED-US-032, PED-US-033 |
| PED-EPIC-08 | PED-US-034, PED-US-035, PED-US-036, PED-US-037, PED-US-038, PED-US-039, PED-US-040 |

## 6. Decisions de l'etape

- Les stories restent non priorisees dans ce document.
- Les stories ne sont pas encore affectees a des sprints.
- Les tests sont exprimes sous forme d'angles de test, pas encore comme cas de test detailles avec pas d'execution.
- Les roles applicatifs restent limites au service Pedalio: visiteur, membre, membre preteur derive, membre non preteur derive, administrateur.
- Les donnees pedagogiques sont gerees comme support de test, pas comme role produit.

## 7. Definition de succes de l'etape 4

L'etape 4 est consideree terminee lorsque:

- les features sont identifiees et rattachees aux EPICS;
- les user stories ont des identifiants stables;
- chaque story contient une formulation, des criteres d'acceptation et des angles de test;
- la couverture reste coherente avec le perimetre fonctionnel;
- aucune priorisation de backlog, estimation ou planification de sprint n'a encore ete produite.

## 8. Prochaine etape proposee

Apres validation des features et user stories, la prochaine etape sera la construction du backlog structure. Elle devra ajouter la priorisation, les statuts ou colonnes suggeres, les dependances, les types d'items Jira et les premiers champs utiles pour l'export.
