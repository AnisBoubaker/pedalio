# Perimetre fonctionnel global - Pedalio

## 1. Objectif de l'etape

Definir le perimetre fonctionnel global de Pedalio avant la decomposition en EPICS, user stories, backlog et sprints. Ce document precise les grands domaines fonctionnels, les limites du produit, les dependances entre blocs, les regles transverses et les zones importantes pour les tests manuels.

Ce document ne constitue pas encore un backlog. Il ne contient donc pas de priorisation fine, d'estimation, de sprint cible ni de user story detaillee.

## 2. Vision produit fonctionnelle

Pedalio est une application web communautaire permettant a des membres de partager des velos et d'en emprunter selon une regle d'eligibilite simple:

- un membre qui met au moins un velo eligible a disposition peut emprunter sans abonnement mensuel;
- un membre qui ne met aucun velo eligible a disposition doit disposer d'un abonnement mensuel actif pour emprunter.

L'application doit rester realiste: les roles applicatifs sont lies au service de partage de velos, pas au contexte pedagogique. Les enseignants et etudiants utilisent le projet comme support de cours, mais ne sont pas des roles dans le produit.

## 3. Acteurs applicatifs retenus

| Acteur | Description | Capacites principales |
| --- | --- | --- |
| Visiteur | Personne non authentifiee | Consulter les informations publiques, creer un compte, se connecter |
| Membre | Utilisateur authentifie | Gerer son profil, consulter les velos, emprunter selon son eligibilite |
| Membre preteur | Membre ayant au moins un velo eligible mis a disposition | Gerer ses velos, beneficier de l'emprunt sans abonnement mensuel |
| Membre non preteur | Membre sans velo eligible mis a disposition | Souscrire et maintenir un abonnement pour emprunter |
| Administrateur | Utilisateur interne avec droits de moderation | Gerer les comptes, velos, emprunts, incidents et statuts sensibles |

Un meme utilisateur peut passer de "membre non preteur" a "membre preteur" selon l'etat de ses velos. Ces notions sont donc des statuts metier derives, pas necessairement des roles techniques fixes.

## 4. Domaines fonctionnels inclus

### 4.1 Acces, compte et profil

Objectif: permettre a un utilisateur d'entrer dans le service et de maintenir des informations minimales fiables.

Inclus:

- inscription avec email, mot de passe et informations de base;
- connexion et deconnexion;
- profil utilisateur: nom affiche, email, telephone optionnel, secteur principal;
- statut de compte: actif, suspendu, ferme;
- gestion minimale des erreurs d'authentification;
- distinction entre utilisateur standard et administrateur.

Non inclus a ce stade:

- authentification sociale;
- verification d'identite officielle;
- double authentification;
- recuperation de mot de passe avancee, sauf simulation simple si necessaire pour les tests.

Points de testabilite:

- champs obligatoires;
- formats invalides;
- doublon d'email;
- acces interdit pour compte suspendu;
- visibilite differente visiteur / membre / administrateur.

### 4.2 Gestion des velos

Objectif: permettre a un membre de declarer un velo partageable et d'en gerer le cycle de vie.

Inclus:

- creation d'un velo par un membre;
- informations du velo: nom, type, taille, etat, description, secteur, equipements simples;
- photo optionnelle ou image illustrative locale si le front le permet;
- statuts: brouillon, disponible, emprunte, maintenance, suspendu, retire;
- modification des informations par le proprietaire;
- retrait volontaire du velo par le proprietaire;
- suspension ou moderation par un administrateur;
- regle d'interdiction d'emprunter son propre velo.

Non inclus a ce stade:

- gestion de cadenas connecte;
- inventaire materiel detaille;
- certification mecanique officielle;
- geolocalisation GPS temps reel.

Points de testabilite:

- transitions de statut autorisees et interdites;
- velo incomplet non disponible;
- velo en maintenance ou suspendu non empruntable;
- proprietaire qui retire son dernier velo et perd son eligibilite gratuite;
- coherence entre statut du velo et emprunt actif.

### 4.3 Catalogue et recherche

Objectif: permettre aux membres de trouver un velo empruntable.

Inclus:

- liste des velos disponibles;
- consultation d'une fiche velo;
- filtres simples: secteur, type, taille, etat;
- tri simple par proximite de secteur ou date de disponibilite;
- affichage des indisponibilites pertinentes pour eviter les confusions.

Non inclus a ce stade:

- recherche cartographique avancee;
- calcul d'itineraire;
- recommandation algorithmique.

Points de testabilite:

- resultats vides;
- filtres combines;
- velo disponible qui devient indisponible;
- donnees visibles selon statut du compte;
- non affichage des velos suspendus dans le catalogue public.

### 4.4 Emprunt et restitution

Objectif: gerer le cycle principal de partage entre un emprunteur et le velo d'un autre membre.

Inclus:

- demande ou demarrage d'un emprunt sur un velo disponible;
- validation de l'eligibilite avant emprunt;
- emprunt actif avec dates de debut et de retour prevu;
- restitution par l'emprunteur;
- confirmation ou cloture de restitution;
- historique minimal cote emprunteur et proprietaire;
- statuts d'emprunt: demande, actif, restitue, cloture, annule, en incident;
- blocage d'un nouvel emprunt si un emprunt actif ou incident bloquant existe.

Non inclus a ce stade:

- contrat legal complet;
- depot de garantie reel;
- remise de cle physique geree par l'application;
- planning multi-creneaux complexe.

Points de testabilite:

- tentative d'emprunt de son propre velo;
- tentative sur velo deja emprunte;
- emprunt sans abonnement actif pour un non preteur;
- retour en retard;
- annulation;
- incident pendant ou apres restitution;
- coherence entre statut d'emprunt et statut du velo.

### 4.5 Eligibilite, abonnement et paiement simule

Objectif: appliquer la regle metier centrale de maniere visible et testable.

Inclus:

- calcul d'eligibilite d'emprunt;
- statut "preteur eligible" si au moins un velo du membre est disponible ou validable selon les regles retenues;
- abonnement mensuel pour membre non preteur;
- paiement simule avec resultats: reussi, refuse, en attente;
- statuts d'abonnement: aucun, actif, expire, paiement en echec, annule;
- renouvellement ou expiration selon date;
- page de synthese expliquant pourquoi l'utilisateur peut ou ne peut pas emprunter.

Non inclus a ce stade:

- integration Stripe, PayPal ou banque reelle;
- facturation comptable;
- remboursement automatique;
- calcul fiscal.

Points de testabilite:

- membre preteur sans abonnement qui peut emprunter;
- membre non preteur sans abonnement qui ne peut pas emprunter;
- abonnement expire;
- paiement refuse;
- utilisateur qui devient preteur apres avoir paye;
- utilisateur qui retire son dernier velo disponible;
- changements de date et effets sur l'eligibilite.

### 4.6 Incidents, signalements et moderation

Objectif: rendre l'application realiste en couvrant les cas litigieux et les anomalies de terrain.

Inclus:

- signalement d'un probleme sur un velo;
- signalement d'un probleme pendant un emprunt;
- categories simples: velo endommage, velo introuvable, retard, comportement inapproprie, autre;
- statut de signalement: ouvert, en cours, resolu, rejete;
- suspension possible d'un velo par l'administrateur;
- suspension possible d'un compte par l'administrateur.

Non inclus a ce stade:

- messagerie complete de support;
- workflow juridique;
- gestion d'assurance;
- pieces jointes avancees.

Points de testabilite:

- signalement par emprunteur autorise;
- signalement sur un emprunt inexistant interdit;
- effet d'un incident sur la disponibilite du velo;
- resolution par administrateur;
- compte suspendu qui perd ses droits d'emprunt.

### 4.7 Administration minimale

Objectif: permettre le pilotage operationnel du service sans construire un back-office trop lourd.

Inclus:

- tableau de bord simple;
- liste des utilisateurs et statuts;
- liste des velos et statuts;
- liste des emprunts et incidents;
- actions de moderation: suspendre, reactiver, forcer maintenance, cloturer un incident;
- consultation des abonnements simules.

Non inclus a ce stade:

- gestion fine des permissions administrateur;
- audit reglementaire complet;
- export comptable;
- parametres systeme avances.

Points de testabilite:

- acces admin interdit aux membres standards;
- action admin qui modifie l'etat visible par un membre;
- tentative d'action incoherente;
- conservation d'un historique minimal apres moderation.

### 4.8 Notifications et messages systeme

Objectif: rendre les parcours comprehensibles sans integrer de services externes.

Inclus:

- messages in-app pour confirmer les actions importantes;
- notifications simulees pour emprunt, restitution, incident, abonnement;
- journal minimal d'evenements visible dans certains ecrans.

Non inclus a ce stade:

- envoi d'email reel;
- SMS;
- push mobile;
- temps reel.

Points de testabilite:

- message adapte au resultat de l'action;
- absence de notification en cas d'action refusee;
- message d'erreur clair;
- coherence entre notification et statut metier.

### 4.9 Donnees de demonstration et support de tests

Objectif: fournir une base de donnees suffisamment riche pour l'execution manuelle.

Inclus:

- comptes de demonstration: membre preteur, membre non preteur, membre suspendu, administrateur;
- velos dans plusieurs secteurs et statuts;
- abonnements actifs, expires et en echec;
- emprunts historiques et actifs;
- incidents ouverts et resolus;
- donnees limites: aucun velo disponible, velo suspendu, dernier velo d'un preteur.

Non inclus a ce stade:

- donnees personnelles reelles;
- import massif;
- anonymisation avancee.

Points de testabilite:

- repartition des jeux de donnees entre groupes d'etudiants;
- scenarios reproductibles;
- verification d'etats initiaux;
- presence de cas nominaux et cas en erreur.

## 5. Regles transverses

| Sujet | Regle globale |
| --- | --- |
| Acces | Les actions sensibles exigent un utilisateur authentifie |
| Suspension | Un compte suspendu ne peut pas emprunter ni publier un nouveau velo |
| Propriete | Un membre ne peut pas emprunter son propre velo |
| Disponibilite | Seuls les velos disponibles et non suspendus sont empruntables |
| Eligibilite | Un membre doit etre preteur eligible ou avoir un abonnement actif |
| Coherence | Un velo avec emprunt actif ne doit pas rester disponible |
| Administration | Les actions de moderation sont reservees aux administrateurs |
| Paiement | Les paiements sont simules, mais leurs effets metier doivent etre reels dans l'application |
| Historique | Les actions importantes doivent laisser une trace consultable minimale |

## 6. Dependances fonctionnelles principales

| Domaine source | Depend de | Raison |
| --- | --- | --- |
| Gestion des velos | Compte et profil | Un velo doit avoir un proprietaire authentifie |
| Catalogue | Gestion des velos | Le catalogue expose les velos publiables et disponibles |
| Emprunt | Compte, velos, eligibilite | L'emprunt exige un membre autorise et un velo empruntable |
| Eligibilite | Velos, abonnement, statut compte | La gratuite depend des velos; le paiement depend de l'abonnement |
| Restitution | Emprunt | Une restitution concerne un emprunt actif |
| Incidents | Velos, emprunts, comptes | Un incident doit etre rattache a un objet metier |
| Administration | Tous les domaines metier | L'administration arbitre les cas incoherents ou litigieux |
| Donnees de demonstration | Tous les domaines metier | Les tests manuels ont besoin d'etats varies et reproductibles |

## 7. Limites du produit pour la premiere version pedagogique

La premiere version Pedalio doit privilegier les parcours metier testables plutot que les integrations externes. Les elements suivants peuvent etre simules ou reportes:

- paiement reel;
- email reel;
- SMS;
- geolocalisation avancee;
- piece jointe complexe;
- verification d'identite;
- assurances et contrats;
- messagerie entre utilisateurs;
- application mobile native.

## 8. Objectifs de couverture pour les tests manuels

Le perimetre doit permettre de concevoir des tests sur:

- authentification et autorisations;
- formulaires et validations;
- roles et statuts;
- regle gratuite / payante;
- transitions de statut des velos;
- transitions de statut des emprunts;
- abonnement et paiement simule;
- incidents et moderation;
- historique et coherence des donnees;
- scenarios transverses entre plusieurs modules.

Pour occuper 11 etudiants, les futurs cas de test pourront etre repartis par domaines, par roles applicatifs, par parcours transverses ou par types de risques: droits, donnees, transitions, erreurs, limites et administration.

## 9. Decisions a conserver pour les etapes suivantes

- Les acteurs pedagogiques ne deviennent pas des roles applicatifs.
- Le paiement sera simule, mais les consequences metier devront etre visibles.
- La geolocalisation restera simple: secteur ou quartier, pas GPS temps reel.
- Le statut de membre preteur est derive de la situation des velos, pas forcement un role technique permanent.
- Les donnees de demonstration font partie du perimetre, car elles sont essentielles aux tests manuels.
- Les integrations externes seront evitees sauf si elles apportent une valeur pedagogique claire.

## 10. Definition de succes de l'etape 2

L'etape 2 est consideree terminee lorsque:

- les domaines fonctionnels globaux sont identifies;
- les inclusions et exclusions de chaque domaine sont explicites;
- les dependances principales sont documentees;
- les regles transverses sont formulees;
- les objectifs de testabilite sont relies au perimetre;
- aucune decomposition en EPICS, user stories, backlog ou sprints n'a encore ete produite.

## 11. Prochaine etape proposee

Apres validation de ce perimetre, la prochaine etape sera la definition des EPICS. Elle devra regrouper les domaines fonctionnels en grands objectifs produit, avec des identifiants stables reutilisables dans le backlog et dans l'export Jira.
