# EPICS - Pedalio

## 1. Objectif de l'etape

Definir les EPICS de Pedalio a partir du cadrage et du perimetre fonctionnel global. Les EPICS servent de grands conteneurs produit pour la future decomposition en features, user stories, backlog, sprints, export Jira et cas de test.

Ce document ne descend pas encore au niveau des user stories detaillees. Il fixe les axes stables, les objectifs, les limites, les dependances et les criteres d'acceptation de haut niveau.

## 2. Conventions d'identification

Les identifiants sont stables et prevus pour une reconstitution Jira:

- format Epic: `PED-EPIC-XX`;
- nom court: titre exploitable comme Epic Name dans Jira;
- les futures stories pourront utiliser un prefixe derive, par exemple `PED-US-XXX`;
- les tests manuels pourront ensuite pointer vers l'EPIC et la story cible.

## 3. Vue d'ensemble des EPICS

| ID | Epic | Objectif | Domaines couverts | Priorite indicative |
| --- | --- | --- | --- | --- |
| PED-EPIC-01 | Comptes et acces | Permettre l'entree securisee dans le service | Acces, compte, profil, roles applicatifs | Haute |
| PED-EPIC-02 | Velos partages | Declarer et gerer les velos mis a disposition | Gestion des velos, statuts, proprietaire | Haute |
| PED-EPIC-03 | Catalogue et disponibilite | Trouver un velo empruntable | Catalogue, recherche, fiche velo | Haute |
| PED-EPIC-04 | Emprunts et restitutions | Gerer le cycle de vie d'un emprunt | Emprunt, restitution, historique | Haute |
| PED-EPIC-05 | Eligibilite et abonnement | Appliquer la regle gratuite ou payante | Eligibilite, abonnement, paiement simule | Haute |
| PED-EPIC-06 | Incidents et moderation | Traiter les problemes et cas litigieux | Signalements, incidents, moderation | Moyenne |
| PED-EPIC-07 | Administration operationnelle | Superviser et corriger les donnees sensibles | Back-office minimal, actions admin | Moyenne |
| PED-EPIC-08 | Donnees, notifications et testabilite | Soutenir l'execution manuelle des tests | Donnees demo, messages systeme, traces | Moyenne |

## 4. Details des EPICS

### PED-EPIC-01 - Comptes et acces

Objectif:

Permettre a un visiteur de devenir membre, a un membre de se connecter et de gerer son profil, et a l'application d'appliquer les droits de base selon l'etat du compte.

Valeur metier:

Sans compte fiable, aucune regle de propriete, d'emprunt, d'abonnement ou de moderation ne peut etre appliquee correctement.

Perimetre inclus:

- inscription;
- connexion et deconnexion;
- profil membre;
- statut de compte: actif, suspendu, ferme;
- distinction utilisateur standard / administrateur;
- messages d'erreur pour les echecs d'acces.

Perimetre exclu:

- authentification sociale;
- double authentification;
- verification d'identite officielle;
- recuperation de mot de passe avancee.

Dependances:

- point d'entree pour tous les autres EPICS;
- necessaire a `PED-EPIC-02`, `PED-EPIC-04`, `PED-EPIC-05`, `PED-EPIC-06` et `PED-EPIC-07`.

Critères d'acceptation de haut niveau:

- un visiteur peut creer un compte avec des donnees valides;
- un membre peut se connecter et se deconnecter;
- un membre ne peut pas acceder aux fonctions reservees a l'administration;
- un compte suspendu ne peut pas initier d'emprunt ni publier de nouveau velo;
- les erreurs d'identification sont visibles et comprehensibles.

Risques de test:

- contournement de role;
- compte suspendu encore actif sur certains parcours;
- validation email ou mot de passe incoherente;
- informations de profil incompletes qui bloquent des parcours plus tardifs.

### PED-EPIC-02 - Velos partages

Objectif:

Permettre a un membre de declarer, modifier, publier, retirer ou maintenir un velo mis a disposition de la communaute.

Valeur metier:

Le velo est l'actif central de Pedalio. Sa disponibilite conditionne a la fois le catalogue, l'emprunt et l'eligibilite gratuite du proprietaire.

Perimetre inclus:

- creation d'un velo;
- edition des informations principales: nom, type, taille, etat, description, secteur, equipements;
- statuts: brouillon, disponible, emprunte, maintenance, suspendu, retire;
- publication si les informations minimales sont presentes;
- retrait volontaire;
- suspension par moderation;
- blocage de l'emprunt par le proprietaire.

Perimetre exclu:

- cadenas connecte;
- certification mecanique officielle;
- inventaire technique detaille;
- GPS temps reel.

Dependances:

- depend de `PED-EPIC-01`;
- alimente `PED-EPIC-03`, `PED-EPIC-04`, `PED-EPIC-05` et `PED-EPIC-06`.

Critères d'acceptation de haut niveau:

- un membre authentifie peut declarer un velo;
- un velo incomplet ne devient pas empruntable;
- un proprietaire peut modifier ou retirer son velo selon son statut;
- un velo emprunte ne peut pas etre rendu disponible manuellement sans cloture de l'emprunt;
- un velo suspendu n'apparait pas comme empruntable.

Risques de test:

- transitions de statuts incoherentes;
- perte d'eligibilite gratuite non recalculee apres retrait du dernier velo;
- edition concurrente pendant un emprunt;
- affichage de velos suspendus ou retires.

### PED-EPIC-03 - Catalogue et disponibilite

Objectif:

Permettre aux membres de consulter les velos empruntables et de filtrer les resultats selon des criteres simples.

Valeur metier:

Le catalogue transforme les velos declares en offre visible et actionnable. Il doit eviter de proposer des velos qui ne peuvent pas etre empruntes.

Perimetre inclus:

- liste des velos disponibles;
- fiche detaillee d'un velo;
- filtres par secteur, type, taille et etat;
- tri simple par secteur ou disponibilite;
- affichage des raisons d'indisponibilite lorsque pertinent.

Perimetre exclu:

- carte interactive avancee;
- calcul d'itineraire;
- recommandation algorithmique.

Dependances:

- depend de `PED-EPIC-01` et `PED-EPIC-02`;
- prepare les parcours de `PED-EPIC-04`.

Critères d'acceptation de haut niveau:

- un membre peut voir les velos disponibles;
- les velos suspendus, retires ou deja empruntes ne sont pas proposes comme empruntables;
- les filtres reduisent correctement les resultats;
- un resultat vide est presente clairement;
- la fiche velo affiche les informations necessaires avant emprunt.

Risques de test:

- decalage entre statut reel et affichage catalogue;
- filtres combines qui masquent ou exposent de mauvais resultats;
- fiche detaillee accessible pour un velo non autorise;
- erreur de rafraichissement quand un velo devient indisponible.

### PED-EPIC-04 - Emprunts et restitutions

Objectif:

Gerer le cycle de vie d'un emprunt, depuis la demande ou le demarrage jusqu'a la restitution, l'historique et les cas d'annulation ou d'incident.

Valeur metier:

C'est le parcours central d'usage du produit: un membre doit pouvoir emprunter un velo disponible selon les regles, puis le restituer proprement.

Perimetre inclus:

- demande ou demarrage d'emprunt;
- validation de l'eligibilite avant emprunt;
- emprunt actif avec dates de debut et de retour prevu;
- restitution par l'emprunteur;
- cloture ou confirmation de restitution;
- historique minimal pour emprunteur et proprietaire;
- statuts: demande, actif, restitue, cloture, annule, en incident;
- blocage d'un nouvel emprunt en cas d'emprunt actif ou incident bloquant.

Perimetre exclu:

- contrat legal complet;
- depot de garantie reel;
- remise de cle geree par l'application;
- planning multi-creneaux complexe.

Dependances:

- depend de `PED-EPIC-01`, `PED-EPIC-02`, `PED-EPIC-03` et `PED-EPIC-05`;
- peut declencher `PED-EPIC-06` en cas d'incident;
- alimente `PED-EPIC-08` pour l'historique et les traces.

Critères d'acceptation de haut niveau:

- un membre eligible peut emprunter un velo disponible qui ne lui appartient pas;
- un membre non eligible ne peut pas demarrer d'emprunt;
- un velo emprunte passe dans un statut non disponible;
- la restitution met a jour l'emprunt et le velo;
- l'historique affiche les emprunts pertinents.

Risques de test:

- emprunt de son propre velo;
- double emprunt du meme velo;
- restitution sans emprunt actif;
- statut velo et statut emprunt qui divergent;
- blocage oublie pour un incident ouvert.

### PED-EPIC-05 - Eligibilite et abonnement

Objectif:

Appliquer la regle metier centrale: l'emprunt est gratuit pour les membres preteurs eligibles, payant via abonnement mensuel pour les membres non preteurs.

Valeur metier:

Cette regle donne son equilibre au service communautaire: contribuer avec un velo ou payer pour acceder au parc partage.

Perimetre inclus:

- calcul de l'eligibilite d'emprunt;
- statut derive de membre preteur eligible;
- abonnement mensuel simule pour membre non preteur;
- paiement simule: reussi, refuse, en attente;
- statuts d'abonnement: aucun, actif, expire, paiement en echec, annule;
- page ou bloc d'explication de l'eligibilite;
- recalcul apres changement de statut de velo ou d'abonnement.

Perimetre exclu:

- integration de paiement reelle;
- facturation comptable;
- remboursement automatique;
- fiscalite.

Dependances:

- depend de `PED-EPIC-01` et `PED-EPIC-02`;
- bloque ou autorise `PED-EPIC-04`;
- visible dans `PED-EPIC-07`.

Critères d'acceptation de haut niveau:

- un membre avec au moins un velo eligible peut emprunter sans abonnement actif;
- un membre sans velo eligible doit avoir un abonnement actif pour emprunter;
- un paiement simule reussi active l'abonnement;
- un paiement refuse ou un abonnement expire bloque l'emprunt;
- le retrait du dernier velo eligible recalcule l'acces gratuit.

Risques de test:

- definition trop floue de "velo eligible";
- abonnement expire encore considere actif;
- paiement refuse qui active quand meme l'abonnement;
- changement de statut velo sans recalcul;
- conflit entre preteur eligible et abonnement existant.

### PED-EPIC-06 - Incidents et moderation

Objectif:

Permettre aux membres de signaler des problemes et aux administrateurs de traiter les cas qui affectent la confiance, la disponibilite ou la coherence des emprunts.

Valeur metier:

Un service communautaire realiste doit gerer les retards, dommages, comportements problematiques et incoherences sans laisser les donnees dans un etat inutilisable.

Perimetre inclus:

- signalement d'un probleme sur un velo;
- signalement pendant ou apres un emprunt;
- categories simples: velo endommage, velo introuvable, retard, comportement inapproprie, autre;
- statuts de signalement: ouvert, en cours, resolu, rejete;
- suspension d'un velo;
- suspension d'un compte;
- resolution par administrateur.

Perimetre exclu:

- workflow juridique;
- assurance;
- messagerie support complete;
- pieces jointes avancees.

Dependances:

- depend de `PED-EPIC-01`, `PED-EPIC-02` et `PED-EPIC-04`;
- s'appuie sur `PED-EPIC-07` pour les actions administrateur;
- peut impacter `PED-EPIC-03` et `PED-EPIC-05`.

Critères d'acceptation de haut niveau:

- un membre peut signaler un probleme rattache a un velo ou un emprunt pertinent;
- un signalement non rattache a une situation valide est refuse;
- un incident peut rendre un velo indisponible;
- un administrateur peut traiter et cloturer un incident;
- les effets de moderation sont visibles dans les parcours membres.

Risques de test:

- signalement cree sur un objet inexistant;
- incident sans effet sur la disponibilite;
- resolution qui ne restaure pas correctement les droits;
- membre standard capable de moderer;
- historique d'incident perdu.

### PED-EPIC-07 - Administration operationnelle

Objectif:

Fournir une administration minimale permettant de superviser les comptes, velos, emprunts, abonnements simules et incidents.

Valeur metier:

Le back-office rend possible le support et la correction des situations bloquees, tout en fournissant de nombreux cas de test sur les permissions et transitions d'etat.

Perimetre inclus:

- tableau de bord simple;
- listes administratives des utilisateurs, velos, emprunts, abonnements et incidents;
- consultation des details;
- actions de moderation: suspendre, reactiver, forcer maintenance, cloturer un incident;
- verification des effets sur les ecrans membres.

Perimetre exclu:

- gestion fine de plusieurs profils administrateurs;
- audit reglementaire complet;
- export comptable;
- parametres systeme avances.

Dependances:

- depend de tous les EPICS metier;
- renforce `PED-EPIC-06`;
- observe `PED-EPIC-05` sans remplacer la logique d'eligibilite.

Critères d'acceptation de haut niveau:

- seul un administrateur accede au back-office;
- les listes administratives affichent les statuts utiles;
- une action de moderation modifie l'etat metier attendu;
- une action incoherente est refusee ou signalee;
- les membres voient les consequences des decisions admin.

Risques de test:

- faille d'autorisation;
- action admin sans effet metier;
- correction qui casse l'historique;
- divergence entre liste admin et ecran membre;
- donnees sensibles trop exposees.

### PED-EPIC-08 - Donnees, notifications et testabilite

Objectif:

Fournir les donnees, messages et traces necessaires pour comprendre les parcours, reproduire les tests manuels et repartir le travail entre groupes.

Valeur metier:

Dans un projet pedagogique, la testabilite est un livrable produit. Les etudiants doivent pouvoir executer des scenarios reproductibles sur des etats varies.

Perimetre inclus:

- jeux de donnees de demonstration;
- comptes types: membre preteur, membre non preteur, membre suspendu, administrateur;
- velos et emprunts dans plusieurs statuts;
- abonnements actifs, expires, en echec;
- incidents ouverts et resolus;
- messages in-app apres actions importantes;
- journal minimal d'evenements ou traces visibles lorsque pertinent.

Perimetre exclu:

- donnees personnelles reelles;
- import massif;
- email ou SMS reel;
- systeme de notification temps reel.

Dependances:

- depend de tous les EPICS metier pour construire des donnees coherentes;
- soutient les futures activites de test manuel;
- prepare la tracabilite vers l'export Jira.

Critères d'acceptation de haut niveau:

- des donnees de demonstration couvrent les principaux cas nominaux et en erreur;
- les messages systeme aident a comprendre le resultat d'une action;
- les etats initiaux sont suffisamment stables pour rejouer les tests;
- les groupes de test peuvent se repartir des scenarios sans se bloquer totalement;
- les donnees pedagogiques ne polluent pas les roles applicatifs.

Risques de test:

- jeu de donnees trop pauvre;
- etats initiaux instables;
- messages ambigus;
- scenarios de test qui se marchent dessus;
- confusion entre besoins pedagogiques et roles produit.

## 5. Matrice de couverture fonctionnelle

| Domaine du perimetre | EPIC principal | EPICS lies |
| --- | --- | --- |
| Acces, compte et profil | PED-EPIC-01 | PED-EPIC-07, PED-EPIC-08 |
| Gestion des velos | PED-EPIC-02 | PED-EPIC-03, PED-EPIC-04, PED-EPIC-05, PED-EPIC-06 |
| Catalogue et recherche | PED-EPIC-03 | PED-EPIC-02, PED-EPIC-04 |
| Emprunt et restitution | PED-EPIC-04 | PED-EPIC-02, PED-EPIC-03, PED-EPIC-05, PED-EPIC-06 |
| Eligibilite, abonnement et paiement simule | PED-EPIC-05 | PED-EPIC-01, PED-EPIC-02, PED-EPIC-04 |
| Incidents, signalements et moderation | PED-EPIC-06 | PED-EPIC-04, PED-EPIC-07 |
| Administration minimale | PED-EPIC-07 | Tous les EPICS metier |
| Notifications et messages systeme | PED-EPIC-08 | Tous les EPICS metier |
| Donnees de demonstration et support de tests | PED-EPIC-08 | Tous les EPICS metier |

## 6. Ordre logique de livraison pressenti

Cet ordre reste indicatif. La planification detaillee sera faite lors de l'etape des sprints.

1. `PED-EPIC-01` pour securiser les comptes et les acces.
2. `PED-EPIC-02` pour creer l'actif central: les velos.
3. `PED-EPIC-03` pour rendre les velos trouvables.
4. `PED-EPIC-05` pour poser la regle d'eligibilite avant les emprunts complets.
5. `PED-EPIC-04` pour livrer le cycle d'emprunt et restitution.
6. `PED-EPIC-06` pour couvrir les incidents.
7. `PED-EPIC-07` pour renforcer l'exploitation et la moderation.
8. `PED-EPIC-08` en continu pour alimenter les donnees, messages et tests.

## 7. Definition de succes de l'etape 3

L'etape 3 est consideree terminee lorsque:

- les EPICS sont identifies avec des IDs stables;
- chaque EPIC a un objectif, une valeur metier, un perimetre inclus et exclu;
- les dependances majeures sont visibles;
- les criteres d'acceptation restent au niveau EPIC;
- la decomposition en features, user stories, backlog et sprints n'a pas encore ete produite.

## 8. Prochaine etape proposee

Apres validation des EPICS, la prochaine etape sera la definition des features et user stories associees. Elle devra transformer chaque EPIC en elements testables avec descriptions, criteres d'acceptation et premiers liens vers les cas de tests manuels.
