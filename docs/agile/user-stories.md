# User stories adaptees - granularite detaillee

## 1. Analyse de l export Jira de reference

L export `Jira.html` contient 128 stories. La structure dominante est la suivante: une story couvre une action fonctionnelle precise, le titre reprend souvent un code de besoin et un verbe d action, la description contient `Titre`, `En tant que`, `Je veux`, `Afin de`, puis 2 a 4 scenarios BDD en `Etant donne / Lorsque / Alors`. Les priorites sont peu utilisees pour enrichir le detail, et les story points sont souvent vides.

Par rapport a la version Pedalio initiale, l adaptation ci-dessous decoupe les grosses stories en actions plus petites: connexion et deconnexion separent, consultation et modification du profil separent, catalogue vide et filtres separent, emprunt demande / activation / annulation separent, et l administration est decoupee par action.

## 2. Regles appliquees

- Une story = une action ou une transition d etat testable.
- Chaque story conserve le format acteur / intention / benefice.
- Chaque story contient au moins deux scenarios BDD: nominal et refus, variante ou verification.
- Les identifiants `PED-US-001` a `PED-US-059` remplacent la precedente version du backlog.

## 3. Stories adaptees

### PED-EPIC-01

#### PED-US-001 - Creer un compte avec donnees valides

Feature: `PED-F-01`

*Titre :* Creer un compte avec donnees valides

*En tant que* visiteur

*Je veux* creer un compte avec mes informations de base

*Afin de* devenir membre de Pedalio

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le visiteur renseigne un email unique, un mot de passe valide et un nom affiche puis valide le formulaire
- *Alors* un compte actif est cree et un message de confirmation est affiche

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le visiteur laisse un champ obligatoire vide ou saisit un email invalide
- *Alors* la creation est bloquee et les erreurs sont affichees

#### PED-US-002 - Refuser un email deja utilise

Feature: `PED-F-01`

*Titre :* Refuser un email deja utilise

*En tant que* visiteur

*Je veux* etre averti si mon email est deja utilise

*Afin de* eviter la creation de comptes doublons

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le visiteur saisit un email deja associe a un compte existant
- *Alors* le formulaire refuse la creation et indique que l email est indisponible

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le visiteur corrige l email avec une adresse unique
- *Alors* la creation peut etre relancee sans perdre les autres champs valides

#### PED-US-003 - Se connecter

Feature: `PED-F-01`

*Titre :* Se connecter

*En tant que* membre actif

*Je veux* me connecter avec mes identifiants

*Afin de* acceder aux fonctionnalites reservees

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre saisit un email connu et un mot de passe correct
- *Alors* la session est ouverte et la navigation membre est affichee

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre saisit un mot de passe incorrect ou un email inconnu
- *Alors* la connexion est refusee sans ouvrir de session

#### PED-US-004 - Se deconnecter

Feature: `PED-F-01`

*Titre :* Se deconnecter

*En tant que* membre connecte

*Je veux* me deconnecter

*Afin de* quitter proprement mon espace membre

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre clique sur la commande de deconnexion
- *Alors* la session est fermee et les pages reservees ne sont plus accessibles

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre utilise le bouton retour du navigateur apres deconnexion
- *Alors* les pages reservees restent protegees

#### PED-US-005 - Consulter son profil

Feature: `PED-F-02`

*Titre :* Consulter son profil

*En tant que* membre connecte

*Je veux* consulter mon profil

*Afin de* verifier les informations de mon compte

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre ouvre la page profil
- *Alors* son nom affiche, email, telephone optionnel et secteur principal sont visibles

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un visiteur tente d ouvrir la page profil directement
- *Alors* l acces est refuse ou redirige vers la connexion

#### PED-US-006 - Modifier son profil

Feature: `PED-F-02`

*Titre :* Modifier son profil

*En tant que* membre connecte

*Je veux* modifier mon nom affiche, mon telephone et mon secteur

*Afin de* maintenir mes informations a jour

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre modifie des champs valides puis sauvegarde
- *Alors* les modifications sont conservees et confirmees

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre vide un champ obligatoire ou saisit une valeur non reconnue
- *Alors* la sauvegarde est refusee avec les erreurs correspondantes

#### PED-US-007 - Refuser un email de profil duplique

Feature: `PED-F-02`

*Titre :* Refuser un email de profil duplique

*En tant que* membre connecte

*Je veux* etre averti si je choisis un email deja utilise

*Afin de* conserver l unicite des comptes

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre remplace son email par une adresse deja prise
- *Alors* la mise a jour est refusee

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre saisit une adresse unique
- *Alors* la mise a jour est acceptee

#### PED-US-008 - Proteger l acces administrateur

Feature: `PED-F-02`

*Titre :* Proteger l acces administrateur

*En tant que* administrateur

*Je veux* acceder aux pages d administration

*Afin de* superviser Pedalio

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* un administrateur authentifie ouvre une page admin
- *Alors* la page est affichee

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un membre standard ou un visiteur saisit l URL admin
- *Alors* l acces est refuse avec un message explicite

#### PED-US-009 - Bloquer les actions d un compte suspendu

Feature: `PED-F-02`

*Titre :* Bloquer les actions d un compte suspendu

*En tant que* administrateur

*Je veux* que les comptes suspendus perdent leurs droits sensibles

*Afin de* proteger le service

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* un compte suspendu tente de declarer un velo ou de demarrer un emprunt
- *Alors* l action est bloquee et la restriction est expliquee

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le compte suspendu consulte des informations historiques autorisees
- *Alors* la consultation reste possible selon les droits prevus

### PED-EPIC-02

#### PED-US-010 - Ouvrir le formulaire de declaration de velo

Feature: `PED-F-03`

*Titre :* Ouvrir le formulaire de declaration de velo

*En tant que* membre actif

*Je veux* ouvrir le formulaire de declaration

*Afin de* preparer la mise a disposition d un velo

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre actif accede a la declaration
- *Alors* les champs attendus sont affiches

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un compte suspendu tente d acceder au formulaire
- *Alors* l acces a la creation est refuse

#### PED-US-011 - Enregistrer un velo valide

Feature: `PED-F-03`

*Titre :* Enregistrer un velo valide

*En tant que* membre actif

*Je veux* declarer un velo avec ses caracteristiques

*Afin de* le partager avec la communaute

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre renseigne nom, type, taille, etat et secteur puis sauvegarde
- *Alors* le velo est cree avec ce membre comme proprietaire

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre omet un champ obligatoire
- *Alors* le velo n est pas publie et les erreurs sont affichees

#### PED-US-012 - Modifier un velo proprietaire

Feature: `PED-F-03`

*Titre :* Modifier un velo proprietaire

*En tant que* proprietaire

*Je veux* modifier les informations de mon velo

*Afin de* maintenir une fiche fiable

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le proprietaire modifie une description, une taille ou un secteur valide
- *Alors* la fiche du velo est mise a jour

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un autre membre tente de modifier ce velo
- *Alors* l action est refusee

#### PED-US-013 - Publier un velo complet

Feature: `PED-F-04`

*Titre :* Publier un velo complet

*En tant que* proprietaire

*Je veux* publier mon velo complet

*Afin de* le rendre visible dans le catalogue

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le proprietaire publie un velo dont les champs requis sont valides
- *Alors* le statut devient disponible et le velo apparait au catalogue

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le velo est incomplet
- *Alors* la publication est refusee avec la liste des informations manquantes

#### PED-US-014 - Retirer un velo du partage

Feature: `PED-F-04`

*Titre :* Retirer un velo du partage

*En tant que* proprietaire

*Je veux* retirer mon velo du partage

*Afin de* le rendre non empruntable

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le proprietaire retire un velo disponible
- *Alors* le velo disparait des options empruntables et l historique reste conserve

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le velo a un emprunt actif
- *Alors* le retrait est refuse ou redirige vers une resolution

#### PED-US-015 - Mettre un velo en maintenance

Feature: `PED-F-04`

*Titre :* Mettre un velo en maintenance

*En tant que* proprietaire

*Je veux* mettre mon velo en maintenance

*Afin de* bloquer temporairement les emprunts

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le proprietaire passe un velo disponible en maintenance
- *Alors* le velo n est plus empruntable et ne compte plus pour l eligibilite gratuite

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le proprietaire tente cette action pendant un emprunt actif
- *Alors* l action est refusee

#### PED-US-016 - Remettre un velo disponible apres maintenance

Feature: `PED-F-04`

*Titre :* Remettre un velo disponible apres maintenance

*En tant que* proprietaire

*Je veux* remettre mon velo en disponibilite

*Afin de* reprendre le partage

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le proprietaire remet un velo en maintenance au statut disponible
- *Alors* le velo revient au catalogue si la fiche est complete

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* la fiche est devenue incomplete
- *Alors* le retour en disponibilite est refuse

### PED-EPIC-03

#### PED-US-017 - Afficher le catalogue des velos disponibles

Feature: `PED-F-05`

*Titre :* Afficher le catalogue des velos disponibles

*En tant que* membre connecte

*Je veux* voir les velos disponibles

*Afin de* choisir un velo a emprunter

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre ouvre le catalogue avec des velos disponibles
- *Alors* la liste affiche les informations utiles des velos empruntables

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* des velos sont retires, suspendus, en maintenance ou empruntes
- *Alors* ils ne sont pas proposes comme empruntables

#### PED-US-018 - Afficher un catalogue vide

Feature: `PED-F-05`

*Titre :* Afficher un catalogue vide

*En tant que* membre connecte

*Je veux* comprendre qu aucun velo n est disponible

*Afin de* eviter une liste ambigue

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre ouvre le catalogue sans velo disponible
- *Alors* un message clair indique l absence de resultats

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* des filtres provoquent une liste vide
- *Alors* le message distingue l absence de resultats filtres

#### PED-US-019 - Filtrer les velos

Feature: `PED-F-06`

*Titre :* Filtrer les velos

*En tant que* membre connecte

*Je veux* filtrer par secteur, type, taille et etat

*Afin de* trouver une option adaptee

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre applique un filtre
- *Alors* la liste ne contient que les velos correspondants

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre combine plusieurs filtres
- *Alors* les resultats respectent tous les criteres

#### PED-US-020 - Reinitialiser les filtres du catalogue

Feature: `PED-F-06`

*Titre :* Reinitialiser les filtres du catalogue

*En tant que* membre connecte

*Je veux* retirer les filtres appliques

*Afin de* retrouver la liste complete

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre clique sur la reinitialisation des filtres
- *Alors* le catalogue revient a son etat coherent initial

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* la liste filtree etait vide
- *Alors* la reinitialisation affiche de nouveau les velos disponibles

#### PED-US-021 - Consulter une fiche velo

Feature: `PED-F-06`

*Titre :* Consulter une fiche velo

*En tant que* membre connecte

*Je veux* ouvrir la fiche detaillee d un velo

*Afin de* verifier ses informations avant emprunt

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre ouvre une fiche depuis le catalogue
- *Alors* nom, type, taille, etat, secteur, description et statut sont visibles

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le velo devient indisponible avant consultation
- *Alors* la fiche affiche le statut actuel et explique l indisponibilite

#### PED-US-022 - Afficher l action d emprunt selon eligibilite

Feature: `PED-F-06`

*Titre :* Afficher l action d emprunt selon eligibilite

*En tant que* membre connecte

*Je veux* voir si je peux emprunter depuis la fiche

*Afin de* comprendre l action disponible

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre eligible consulte un velo empruntable qui ne lui appartient pas
- *Alors* l action d emprunt est disponible

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre n est pas eligible ou consulte son propre velo
- *Alors* l action est masquee ou desactivee avec une raison

#### PED-US-023 - Reverifier la disponibilite avant emprunt

Feature: `PED-F-05`

*Titre :* Reverifier la disponibilite avant emprunt

*En tant que* membre eligible

*Je veux* etre informe si le velo devient indisponible

*Afin de* eviter un emprunt impossible

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* deux membres tentent d emprunter le meme velo
- *Alors* seul le premier emprunt valide est cree

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le velo change de statut avant validation
- *Alors* l action est bloquee et aucun emprunt n est cree

### PED-EPIC-05

#### PED-US-024 - Calculer l eligibilite gratuite

Feature: `PED-F-09`

*Titre :* Calculer l eligibilite gratuite

*En tant que* membre preteur

*Je veux* beneficier automatiquement de l acces gratuit

*Afin de* emprunter sans abonnement actif

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre possede au moins un velo disponible eligible
- *Alors* son statut d eligibilite gratuite devient actif

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* son dernier velo eligible est retire, suspendu ou en maintenance
- *Alors* l eligibilite gratuite est retiree

#### PED-US-025 - Afficher l explication d eligibilite

Feature: `PED-F-09`

*Titre :* Afficher l explication d eligibilite

*En tant que* membre connecte

*Je veux* comprendre pourquoi je suis eligible ou non

*Afin de* savoir quelle action effectuer

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre eligible consulte son statut
- *Alors* l application indique que son velo disponible donne l acces gratuit

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre non eligible consulte son statut
- *Alors* l application explique qu il doit partager un velo eligible ou s abonner

#### PED-US-026 - Bloquer un non preteur sans abonnement

Feature: `PED-F-09`

*Titre :* Bloquer un non preteur sans abonnement

*En tant que* membre non preteur

*Je veux* etre bloque clairement si je n ai pas d abonnement

*Afin de* comprendre la regle d acces

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre sans velo eligible et sans abonnement tente d emprunter
- *Alors* l emprunt est refuse et un lien vers l abonnement est propose

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre devient eligible ensuite
- *Alors* une nouvelle tentative peut aboutir

#### PED-US-027 - Souscrire un abonnement simule

Feature: `PED-F-10`

*Titre :* Souscrire un abonnement simule

*En tant que* membre non preteur

*Je veux* souscrire un abonnement mensuel simule

*Afin de* pouvoir emprunter des velos

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre confirme une souscription simulee acceptee
- *Alors* un abonnement actif est cree avec dates de debut et de fin

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre possede deja un abonnement actif
- *Alors* la double souscription est bloquee ou expliquee

#### PED-US-028 - Gerer un paiement refuse

Feature: `PED-F-10`

*Titre :* Gerer un paiement refuse

*En tant que* membre non preteur

*Je veux* etre informe si mon paiement est refuse

*Afin de* corriger la situation

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* la simulation renvoie un paiement refuse
- *Alors* aucun abonnement actif n est cree et le refus est affiche

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre relance une simulation acceptee
- *Alors* l abonnement est active

#### PED-US-029 - Expirer un abonnement

Feature: `PED-F-10`

*Titre :* Expirer un abonnement

*En tant que* service

*Je veux* expirer les abonnements en fin de periode

*Afin de* appliquer correctement les droits d emprunt

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* la date de fin d abonnement est depassee
- *Alors* l abonnement passe expire et ne donne plus l acces payant

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre est aussi preteur eligible
- *Alors* l acces gratuit reste possible malgre l abonnement expire

#### PED-US-030 - Renouveler un abonnement expire

Feature: `PED-F-10`

*Titre :* Renouveler un abonnement expire

*En tant que* membre non preteur

*Je veux* renouveler un abonnement expire

*Afin de* retrouver l acces payant

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre renouvelle apres expiration avec paiement accepte
- *Alors* une nouvelle periode active est enregistree

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le paiement de renouvellement est refuse
- *Alors* l ancien abonnement reste expire

### PED-EPIC-04

#### PED-US-031 - Creer une demande d emprunt

Feature: `PED-F-07`

*Titre :* Creer une demande d emprunt

*En tant que* membre eligible

*Je veux* demander l emprunt d un velo disponible

*Afin de* initier le parcours sans ambiguite

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre eligible clique sur emprunter
- *Alors* une demande d emprunt est creee et le velo est reserve selon le workflow

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre n est pas eligible
- *Alors* la demande n est pas creee

#### PED-US-032 - Annuler une demande non active

Feature: `PED-F-08`

*Titre :* Annuler une demande non active

*En tant que* membre demandeur

*Je veux* annuler une demande non encore active

*Afin de* liberer le velo sans incident

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le demandeur annule une demande en attente
- *Alors* la demande passe annulee et le velo est libere

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* la demande est deja active
- *Alors* l annulation simple est refusee

#### PED-US-033 - Activer un emprunt

Feature: `PED-F-07`

*Titre :* Activer un emprunt

*En tant que* membre eligible

*Je veux* activer un emprunt valide

*Afin de* utiliser temporairement le velo

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* la demande valide est confirmee selon le workflow
- *Alors* un emprunt actif est cree avec date de debut et retour prevu

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le velo n est plus disponible au moment de l activation
- *Alors* l activation est refusee

#### PED-US-034 - Bloquer l emprunt de son propre velo

Feature: `PED-F-07`

*Titre :* Bloquer l emprunt de son propre velo

*En tant que* membre proprietaire

*Je veux* etre empeche d emprunter mon propre velo

*Afin de* garder des donnees coherentes

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le proprietaire tente d emprunter son propre velo
- *Alors* l action est refusee avec un motif explicite

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un autre membre eligible tente le meme velo disponible
- *Alors* l emprunt peut etre lance

#### PED-US-035 - Bloquer un nouvel emprunt incompatible

Feature: `PED-F-07`

*Titre :* Bloquer un nouvel emprunt incompatible

*En tant que* membre connecte

*Je veux* etre bloque si un emprunt actif m empeche d en ouvrir un autre

*Afin de* respecter la regle de cumul

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre a deja un emprunt actif bloquant
- *Alors* la creation d un nouvel emprunt est refusee

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* l emprunt precedent est restitue
- *Alors* une nouvelle demande peut etre creee

#### PED-US-036 - Restituer un velo

Feature: `PED-F-08`

*Titre :* Restituer un velo

*En tant que* emprunteur

*Je veux* restituer un velo

*Afin de* terminer mon emprunt

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l emprunteur restitue un emprunt actif sans incident
- *Alors* la date de restitution est enregistree et le velo redevient disponible

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un autre membre tente de restituer cet emprunt
- *Alors* l action est refusee

#### PED-US-037 - Restituer avec incident ouvert

Feature: `PED-F-08`

*Titre :* Restituer avec incident ouvert

*En tant que* emprunteur

*Je veux* declarer un probleme lors de la restitution

*Afin de* eviter une remise en circulation dangereuse

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l emprunteur restitue en signalant un incident
- *Alors* l emprunt est cloture ou bloque selon la regle et le velo ne redevient pas disponible

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* l incident est resolu par un administrateur
- *Alors* le statut final du velo est applique

#### PED-US-038 - Consulter son historique d emprunts

Feature: `PED-F-08`

*Titre :* Consulter son historique d emprunts

*En tant que* membre connecte

*Je veux* voir mes emprunts passes et actifs

*Afin de* suivre mon activite

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre ouvre son historique
- *Alors* ses emprunts et leurs statuts sont listes

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre tente d ouvrir l historique prive d un autre membre
- *Alors* l acces est refuse

#### PED-US-039 - Consulter l historique de pret de ses velos

Feature: `PED-F-08`

*Titre :* Consulter l historique de pret de ses velos

*En tant que* proprietaire

*Je veux* voir les prets de mes velos

*Afin de* suivre l utilisation de mes biens

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le proprietaire consulte l historique d un de ses velos
- *Alors* les emprunts lies au velo sont visibles

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un autre membre tente de consulter cet historique proprietaire
- *Alors* les donnees privees ne sont pas exposees

### PED-EPIC-06

#### PED-US-040 - Signaler un probleme sur un velo

Feature: `PED-F-11`

*Titre :* Signaler un probleme sur un velo

*En tant que* membre connecte

*Je veux* signaler un probleme sur une fiche velo

*Afin de* faire examiner le velo

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre renseigne une categorie et une description
- *Alors* un signalement est cree et visible pour traitement

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* la categorie est absente
- *Alors* la creation est refusee

#### PED-US-041 - Signaler un incident d emprunt

Feature: `PED-F-11`

*Titre :* Signaler un incident d emprunt

*En tant que* emprunteur ou proprietaire concerne

*Je veux* signaler un incident rattache a un emprunt

*Afin de* bloquer une cloture normale si necessaire

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* un acteur concerne signale un incident sur l emprunt
- *Alors* l incident est rattache a l emprunt et le statut devient a traiter

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un membre non concerne tente de signaler sur cet emprunt
- *Alors* l action est refusee

#### PED-US-042 - Consulter les incidents a traiter

Feature: `PED-F-12`

*Titre :* Consulter les incidents a traiter

*En tant que* administrateur

*Je veux* voir les incidents ouverts

*Afin de* prioriser les traitements

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l administrateur ouvre la liste des incidents
- *Alors* les incidents ouverts avec velo, emprunt et auteur sont affiches

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un membre standard tente d ouvrir cette liste
- *Alors* l acces est refuse

#### PED-US-043 - Resoudre un incident

Feature: `PED-F-12`

*Titre :* Resoudre un incident

*En tant que* administrateur

*Je veux* resoudre ou rejeter un incident

*Afin de* restaurer un etat coherent

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l administrateur choisit une resolution et saisit une note
- *Alors* l incident est cloture et les statuts lies sont mis a jour

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* la note ou la decision est absente si obligatoire
- *Alors* la resolution est refusee

#### PED-US-044 - Suspendre un velo suite a probleme

Feature: `PED-F-12`

*Titre :* Suspendre un velo suite a probleme

*En tant que* administrateur

*Je veux* suspendre un velo problematique

*Afin de* le retirer temporairement du partage

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l administrateur suspend un velo avec une raison
- *Alors* le velo sort du catalogue et ne compte plus pour l eligibilite

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* l administrateur reactualise le statut apres resolution
- *Alors* le velo peut revenir disponible si les conditions sont valides

### PED-EPIC-07

#### PED-US-045 - Consulter le tableau de bord admin

Feature: `PED-F-13`

*Titre :* Consulter le tableau de bord admin

*En tant que* administrateur

*Je veux* consulter un tableau de bord

*Afin de* surveiller les principaux objets du service

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l administrateur ouvre le tableau de bord
- *Alors* des compteurs utilisateurs, velos, emprunts et incidents sont affiches

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* il n y a aucune donnee
- *Alors* les compteurs vides restent lisibles

#### PED-US-046 - Lister les utilisateurs

Feature: `PED-F-13`

*Titre :* Lister les utilisateurs

*En tant que* administrateur

*Je veux* consulter la liste des utilisateurs

*Afin de* gerer les comptes

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l administrateur ouvre la liste
- *Alors* les comptes sont affiches sans information sensible comme le mot de passe

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un membre standard tente d ouvrir la liste
- *Alors* l acces est refuse

#### PED-US-047 - Filtrer les utilisateurs

Feature: `PED-F-13`

*Titre :* Filtrer les utilisateurs

*En tant que* administrateur

*Je veux* filtrer les utilisateurs par statut ou role

*Afin de* retrouver rapidement un compte

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l administrateur applique un filtre de statut
- *Alors* seuls les comptes correspondants sont affiches

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le filtre ne retourne aucun compte
- *Alors* un message de resultat vide est affiche

#### PED-US-048 - Suspendre un compte

Feature: `PED-F-14`

*Titre :* Suspendre un compte

*En tant que* administrateur

*Je veux* suspendre un compte avec une raison

*Afin de* limiter les abus

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l administrateur suspend un membre actif en saisissant une raison
- *Alors* le compte perd les droits sensibles

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* la raison est absente
- *Alors* la suspension est refusee

#### PED-US-049 - Reactiver un compte

Feature: `PED-F-14`

*Titre :* Reactiver un compte

*En tant que* administrateur

*Je veux* reactiver un compte suspendu

*Afin de* corriger une moderation ou restaurer l acces

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l administrateur reactive un compte suspendu
- *Alors* les droits du membre actif sont restaures selon son profil

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le compte n est pas suspendu
- *Alors* l action est ignoree ou expliquee

#### PED-US-050 - Administrer les velos et emprunts

Feature: `PED-F-13`

*Titre :* Administrer les velos et emprunts

*En tant que* administrateur

*Je veux* consulter les velos et emprunts

*Afin de* identifier les situations bloquees

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l administrateur filtre les velos par statut
- *Alors* la liste affiche les velos et emprunts lies

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un statut change pendant la consultation
- *Alors* les actions tiennent compte de l etat actuel

#### PED-US-051 - Forcer la cloture d un emprunt bloque

Feature: `PED-F-14`

*Titre :* Forcer la cloture d un emprunt bloque

*En tant que* administrateur

*Je veux* cloturer un emprunt bloque

*Afin de* restaurer la coherence entre velo et emprunt

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l administrateur choisit un statut final du velo et saisit une raison
- *Alors* l emprunt est cloture et le velo prend le statut choisi

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* la raison est absente
- *Alors* la cloture forcee est refusee

### PED-EPIC-08

#### PED-US-052 - Fournir des comptes de demonstration

Feature: `PED-F-15`

*Titre :* Fournir des comptes de demonstration

*En tant que* equipe projet

*Je veux* fournir des comptes de demonstration

*Afin de* executer des tests manuels reproductibles

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* les donnees de demo sont chargees
- *Alors* des comptes membre, admin et suspendu sont disponibles

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* les donnees sont chargees une deuxieme fois
- *Alors* les comptes restent stables sans doublons inutiles

#### PED-US-053 - Fournir des velos de demonstration

Feature: `PED-F-15`

*Titre :* Fournir des velos de demonstration

*En tant que* equipe projet

*Je veux* fournir des velos dans plusieurs statuts

*Afin de* tester catalogue et emprunts

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* les donnees de demo sont chargees
- *Alors* des velos disponibles, en maintenance, retires et suspendus existent

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un scenario de test utilise ces velos
- *Alors* les statuts attendus sont reproductibles

#### PED-US-054 - Fournir des abonnements de demonstration

Feature: `PED-F-15`

*Titre :* Fournir des abonnements de demonstration

*En tant que* equipe projet

*Je veux* fournir des abonnements dans plusieurs etats

*Afin de* tester l eligibilite payante

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* les donnees de demo sont chargees
- *Alors* des abonnements actif, expire et refuse existent

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un test d emprunt utilise chaque etat
- *Alors* le resultat correspond au statut de l abonnement

#### PED-US-055 - Afficher un message apres action

Feature: `PED-F-16`

*Titre :* Afficher un message apres action

*En tant que* membre ou administrateur

*Je veux* recevoir un message clair apres une action

*Afin de* comprendre le resultat

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* une action reussit
- *Alors* un message de confirmation indique ce qui a change

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* une action est refusee
- *Alors* un message explique le motif sans modifier les donnees

#### PED-US-056 - Consulter le journal admin

Feature: `PED-F-16`

*Titre :* Consulter le journal admin

*En tant que* administrateur

*Je veux* consulter les evenements importants

*Afin de* auditer les changements d etat

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* l administrateur ouvre le journal
- *Alors* les emprunts, paiements, suspensions et resolutions sont visibles

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un evenement contient une donnee sensible
- *Alors* la donnee sensible n est pas exposee

#### PED-US-057 - Consulter son journal membre limite

Feature: `PED-F-16`

*Titre :* Consulter son journal membre limite

*En tant que* membre connecte

*Je veux* voir les evenements qui me concernent

*Afin de* comprendre mon activite

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* le membre ouvre son journal
- *Alors* seuls ses velos, emprunts, paiements et incidents sont visibles

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* le membre tente de voir les evenements d autrui
- *Alors* l acces est refuse ou filtre

#### PED-US-058 - Reinitialiser les donnees de demonstration

Feature: `PED-F-15`

*Titre :* Reinitialiser les donnees de demonstration

*En tant que* equipe projet

*Je veux* reinitialiser les donnees de test

*Afin de* rejouer les memes scenarios

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* la reinitialisation est lancee
- *Alors* les comptes, velos, abonnements et incidents reviennent a un etat connu

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* des donnees de test avaient ete modifiees
- *Alors* elles sont remplacees par l etat de reference

#### PED-US-059 - Tracer les liens stories vers tests

Feature: `PED-F-16`

*Titre :* Tracer les liens stories vers tests

*En tant que* equipe projet

*Je veux* documenter les liens entre stories et tests

*Afin de* faciliter la tracabilite QAlity

*Scenario 1 : cas nominal*

- *Etant donne* le contexte fonctionnel requis
- *Lorsque* une story est importee dans Jira
- *Alors* son identifiant est utilisable dans les cas de test

*Scenario 2 : variante ou refus*

- *Etant donne* une situation alternative ou invalide
- *Lorsque* un test manuel est cree
- *Alors* il reference la story Pedalio correspondante
