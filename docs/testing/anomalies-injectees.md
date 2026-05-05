# Anomalies injectees dans Pedalio

## Objectif

Ce document liste les anomalies volontairement injectees dans l application Pedalio afin que les etudiants puissent les observer, les qualifier et les reporter pendant l execution des cas de test Qality.

Les anomalies sont reparties sur l ensemble des EPICS. Elles ne doivent pas empecher l application de se lancer ni bloquer tous les parcours: certaines sont cosmetiques ou d affichage, d autres touchent des regles metier plus critiques.

## Synthese par EPIC

| Epic | Domaine | Nombre d anomalies | Nature dominante |
| --- | --- | ---: | --- |
| PED-EPIC-01 | Comptes et acces | 1 | Donnee de profil non restituee |
| PED-EPIC-02 | Velos partages | 3 | Publication, photos, indicateurs |
| PED-EPIC-03 | Catalogue et disponibilite | 2 | Filtrage et fiche velo |
| PED-EPIC-04 | Emprunts et restitutions | 3 | Prolongation, retour, historique admin |
| PED-EPIC-05 | Eligibilite et abonnement | 3 | Eligibilite, libelle, date abonnement |
| PED-EPIC-06 | Incidents et moderation | 2 | Type d incident, suspension apres retour |
| PED-EPIC-07 | Administration operationnelle | 3 | KPI, filtres, cloture forcee |

Note: certaines anomalies couvrent volontairement plusieurs EPICS, par exemple un retour avec incident impacte a la fois les emprunts et la moderation.

## Liste detaillee

### ANO-001 - Telephone du profil membre non restitue

- Epic principal: PED-EPIC-01 - Comptes et acces
- Fichier: `src/db.mjs`
- Zone: `publicUser`
- Gravite suggeree: Mineure
- Type: Fonctionnelle / donnee affichee
- Comportement attendu: apres modification du profil, le telephone saisi par un membre standard doit rester visible dans son profil.
- Comportement injecte: le champ `phone` est renvoye uniquement pour les comptes administrateurs. Pour un membre standard, il est vide meme si la base contient une valeur.
- Effet probable en test: les scenarios de consultation ou modification du profil peuvent constater que le telephone enregistre ne reapparait pas.

### ANO-002 - Seules les deux premieres photos d un velo sont exposees

- Epic principal: PED-EPIC-02 - Velos partages
- Fichier: `src/db.mjs`
- Zone: `publicBike`
- Gravite suggeree: Moyenne
- Type: Fonctionnelle / affichage de contenu
- Comportement attendu: toutes les photos ajoutees a un velo doivent etre visibles dans la fiche du velo.
- Comportement injecte: l API ne renvoie que les deux premieres photos avec `photos.slice(0, 2)`.
- Effet probable en test: l ajout d une troisieme photo reussit cote serveur, mais la photo n apparait pas dans l interface.

### ANO-003 - Date de fin d abonnement actif affichee un jour trop tot

- Epic principal: PED-EPIC-05 - Eligibilite et abonnement
- Fichier: `src/db.mjs`
- Zone: `publicSubscription`
- Gravite suggeree: Mineure
- Type: Affichage / coherence de date
- Comportement attendu: la date de fin affichee doit correspondre a la date `ends_at` stockee.
- Comportement injecte: pour un abonnement actif, la date renvoyee au front est reduite de 24 heures.
- Effet probable en test: un abonnement nouvellement active semble expirer un jour plus tot que la periode attendue.

### ANO-004 - Les velos en maintenance comptent pour l eligibilite gratuite

- Epic principal: PED-EPIC-05 - Eligibilite et abonnement
- Fichier: `src/server.mjs`
- Zone: `eligibilityForUser`
- Gravite suggeree: Critique
- Type: Regle metier
- Comportement attendu: seuls les velos disponibles doivent ouvrir l acces gratuit aux emprunts.
- Comportement injecte: les velos avec le statut `maintenance` sont aussi comptes comme velos disponibles pour l eligibilite.
- Effet probable en test: un membre sans abonnement, avec uniquement un velo en maintenance, peut etre declare admissible gratuitement.

### ANO-005 - Libelle d eligibilite ambigu et incoherent

- Epic principal: PED-EPIC-05 - Eligibilite et abonnement
- Fichier: `src/public/app.js`
- Zone: `eligibilitySummaryTemplate`
- Gravite suggeree: Mineure
- Type: UX / libelle
- Comportement attendu: le resume doit parler de velos disponibles, conformement a la regle d acces.
- Comportement injecte: le libelle indique `velos publies ou en atelier`, ce qui legitime visuellement le comptage incorrect des velos en maintenance.
- Effet probable en test: l ecran d eligibilite affiche une explication confuse ou contraire a la regle produit.

### ANO-006 - Publication possible sans consignes de retrait

- Epic principal: PED-EPIC-02 - Velos partages
- Fichier: `src/server.mjs`
- Zone: `bikeIsComplete`
- Gravite suggeree: Moyenne
- Type: Validation / regle metier
- Comportement attendu: un velo doit avoir un point de retrait et des consignes de retrait avant publication.
- Comportement injecte: `pickup_instructions` n est plus requis pour considerer la fiche complete.
- Effet probable en test: un velo peut etre publie avec un point de retrait, mais sans consignes detaillees.

### ANO-007 - Compteur de photos incorrect dans Mes velos

- Epic principal: PED-EPIC-02 - Velos partages
- Fichier: `src/public/app.js`
- Zone: `renderBikeList`
- Gravite suggeree: Mineure
- Type: Cosmetique / indicateur
- Comportement attendu: le KPI `photos` doit afficher le nombre total de photos associees aux velos du membre.
- Comportement injecte: le KPI affiche le nombre de velos declares au lieu du nombre de photos.
- Effet probable en test: apres ajout ou suppression de photos, le compteur ne correspond pas aux photos visibles.

### ANO-008 - Filtre catalogue sur l etat applique au mauvais champ

- Epic principal: PED-EPIC-03 - Catalogue et disponibilite
- Fichier: `src/server.mjs`
- Zone: route `GET /api/catalog`
- Gravite suggeree: Moyenne
- Type: Recherche / filtrage
- Comportement attendu: le filtre `Etat` doit filtrer sur la condition du velo.
- Comportement injecte: quand le filtre `condition` est utilise, la requete filtre sur la colonne `type`.
- Effet probable en test: un filtre par etat retourne une liste vide ou des resultats incoherents.

### ANO-009 - Conditions de pret remplacees par les equipements

- Epic principal: PED-EPIC-03 - Catalogue et disponibilite
- Fichier: `src/public/app.js`
- Zone: `catalogDetailTemplate`
- Gravite suggeree: Mineure
- Type: Affichage / contenu incorrect
- Comportement attendu: la fiche catalogue doit afficher les consignes de retrait dans la section `Conditions`.
- Comportement injecte: la section `Conditions` affiche les equipements du velo.
- Effet probable en test: les conditions de pret attendues ne sont pas visibles, alors que des equipements comme cadenas ou panier apparaissent a leur place.

### ANO-010 - Signalement d un probleme velo cree avec le mauvais type

- Epic principal: PED-EPIC-06 - Incidents et moderation
- Fichier: `src/server.mjs`
- Zone: route `POST /api/catalog/:id/report-problem`
- Gravite suggeree: Moyenne
- Type: Donnee metier / categorisation
- Comportement attendu: un signalement effectue depuis une fiche velo doit creer un incident de type `bike`.
- Comportement injecte: l incident est cree avec le type `borrowing`.
- Effet probable en test: dans le suivi des incidents, le type affiche est `Emprunt` au lieu de `Velo`.

### ANO-011 - Prolongation acceptee de deux jours au lieu de trois

- Epic principal: PED-EPIC-04 - Emprunts et restitutions
- Fichier: `src/server.mjs`
- Zone: route `POST /api/borrowings/:id/extension-decision`
- Gravite suggeree: Moyenne
- Type: Regle metier / calcul de date
- Comportement attendu: une prolongation acceptee doit repousser la date de retour de trois jours.
- Comportement injecte: la date de retour est repoussee de deux jours seulement.
- Effet probable en test: apres acceptation, le retour prevu ne correspond pas a la duree de prolongation attendue.

### ANO-012 - Retour avec incident remet quand meme le velo disponible

- Epic principal: PED-EPIC-04 - Emprunts et restitutions
- Epic secondaire: PED-EPIC-06 - Incidents et moderation
- Fichier: `src/server.mjs`
- Zone: route `POST /api/borrowings/:id/return`
- Gravite suggeree: Critique
- Type: Cycle de vie / moderation
- Comportement attendu: un retour avec incident doit enregistrer l incident et placer le velo en maintenance.
- Comportement injecte: le velo est toujours remis au statut `available`, meme lorsqu une description d incident est fournie.
- Effet probable en test: un velo signale au retour reste empruntable dans le catalogue ou dans les vues admin.

### ANO-013 - Tableau admin surestime les velos disponibles

- Epic principal: PED-EPIC-07 - Administration operationnelle
- Fichier: `src/server.mjs`
- Zone: route `GET /api/admin/dashboard`
- Gravite suggeree: Moyenne
- Type: Reporting / KPI
- Comportement attendu: le KPI `velos disponibles` doit compter uniquement les velos avec le statut `available`.
- Comportement injecte: le KPI compte tous les velos sauf ceux qui sont retires.
- Effet probable en test: le tableau de bord admin affiche trop de velos disponibles, notamment en incluant maintenance, suspendu ou emprunte.

### ANO-014 - Filtre admin par statut ignore si le role n est pas renseigne

- Epic principal: PED-EPIC-07 - Administration operationnelle
- Fichier: `src/server.mjs`
- Zone: route `GET /api/admin/users`
- Gravite suggeree: Moyenne
- Type: Recherche / filtrage back-office
- Comportement attendu: le filtre `Statut` doit fonctionner seul.
- Comportement injecte: le filtre `status` est applique seulement si un filtre `role` est aussi present.
- Effet probable en test: filtrer uniquement les comptes suspendus ou actifs retourne une liste non filtree.

### ANO-015 - Cloture forcee ne respecte pas le statut velo choisi

- Epic principal: PED-EPIC-07 - Administration operationnelle
- Epic secondaire: PED-EPIC-04 - Emprunts et restitutions
- Fichier: `src/server.mjs`
- Zone: route `POST /api/admin/borrowings/:id/force-close`
- Gravite suggeree: Critique
- Type: Action administrative / transition d etat
- Comportement attendu: lors d une cloture forcee, le statut choisi par l administrateur doit etre applique au velo.
- Comportement injecte: si l administrateur choisit `available`, le velo passe en fait en `maintenance`. Seul `suspended` est respecte.
- Effet probable en test: apres cloture forcee avec retour a disponible, le velo reste indisponible.

### ANO-016 - Colonne Retour prevu affiche la date de demande dans l administration

- Epic principal: PED-EPIC-07 - Administration operationnelle
- Epic secondaire: PED-EPIC-04 - Emprunts et restitutions
- Fichier: `src/public/app.js`
- Zone: `renderAdminBorrowings`
- Gravite suggeree: Mineure
- Type: Affichage back-office
- Comportement attendu: la colonne `Retour prevu` doit afficher `dueAt`.
- Comportement injecte: la colonne affiche `requestedAt`.
- Effet probable en test: l administrateur voit une date de retour prevu incoherente, souvent identique a la date de creation de la demande.

## Verification technique effectuee

Les fichiers modifies ont ete verifies syntaxiquement avec:

```bash
node --check src/server.mjs
node --check src/db.mjs
node --check src/public/app.js
```

Le demarrage complet de l application n a pas ete valide dans l environnement courant, car le terminal utilise Node `v21.6.1` alors que le projet demande Node `>=24` pour le module `node:sqlite`.
