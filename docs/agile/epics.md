# EPICS - Pedalio

## 1. Objectif

Definir les grands conteneurs produit de Pedalio, une application de partage de velos entre membres. Ce document est aligne avec les user stories, le backlog, les sprints et les exports Jira actuels.

## 2. Vue d ensemble des EPICS

| ID | Epic | Objectif | Domaines couverts | Priorite indicative |
| --- | --- | --- | --- | --- |
| PED-EPIC-01 | Comptes et acces | Permettre l entree securisee dans le service | Acces, compte, profil, roles applicatifs | Haute |
| PED-EPIC-02 | Velos partages | Declarer et gerer les velos mis a disposition | Gestion des velos, photos, point de retrait, statuts | Haute |
| PED-EPIC-03 | Catalogue et disponibilite | Trouver un velo empruntable | Catalogue, recherche, fiche velo, conditions de pret | Haute |
| PED-EPIC-04 | Emprunts et restitutions | Gerer le cycle de vie d un emprunt | Demande, activation, remise, restitution, historique, prolongation | Haute |
| PED-EPIC-05 | Eligibilite et abonnement | Appliquer la regle gratuite ou payante | Eligibilite, abonnement, paiement simule | Haute |
| PED-EPIC-06 | Incidents et moderation | Traiter les problemes et cas litigieux | Signalements, incidents, suspension velo | Moyenne |
| PED-EPIC-07 | Administration operationnelle | Superviser et corriger les donnees sensibles | Back-office minimal, utilisateurs, velos, emprunts, moderation | Moyenne |

## 3. Details des EPICS

### PED-EPIC-01 - Comptes et acces

Objectif:

Permettre a un visiteur de devenir membre, a un membre de se connecter et de gerer son profil, et a l application d appliquer les droits de base.

Perimetre inclus:

- inscription, connexion et deconnexion
- profil membre
- statut de compte actif ou suspendu
- distinction membre standard / administrateur

Perimetre exclu:

- authentification sociale
- double authentification
- verification d identite officielle

Stories rattachees:

- PED-US-001, PED-US-002, PED-US-003, PED-US-004, PED-US-005, PED-US-006, PED-US-007, PED-US-008, PED-US-009

### PED-EPIC-02 - Velos partages

Objectif:

Permettre a un membre de declarer, documenter, publier, retirer ou maintenir un velo partage.

Perimetre inclus:

- creation et edition de velo
- photos de velo
- point de retrait
- statuts brouillon, disponible, maintenance, suspendu, retire

Perimetre exclu:

- cadenas connecte
- certification mecanique officielle
- GPS temps reel

Stories rattachees:

- PED-US-010, PED-US-011, PED-US-012, PED-US-013, PED-US-014, PED-US-015, PED-US-016, PED-US-052, PED-US-053, PED-US-054

### PED-EPIC-03 - Catalogue et disponibilite

Objectif:

Permettre aux membres de consulter les velos empruntables et de comprendre leurs conditions avant d emprunter.

Perimetre inclus:

- catalogue des velos disponibles
- filtres simples
- fiche velo
- conditions de pret
- verification de disponibilite

Perimetre exclu:

- carte interactive avancee
- recommandation algorithmique
- calcul d itineraire

Stories rattachees:

- PED-US-017, PED-US-018, PED-US-019, PED-US-020, PED-US-021, PED-US-022, PED-US-023, PED-US-055

### PED-EPIC-04 - Emprunts et restitutions

Objectif:

Gerer le cycle de vie d un emprunt, de la demande jusqu a la restitution et aux prolongations.

Perimetre inclus:

- demande d emprunt
- activation et confirmation de remise
- blocages d emprunts incompatibles
- restitution
- historique emprunteur et proprietaire
- prolongation

Perimetre exclu:

- contrat legal complet
- depot de garantie reel
- planning multi-creneaux complexe

Stories rattachees:

- PED-US-031, PED-US-032, PED-US-033, PED-US-034, PED-US-035, PED-US-036, PED-US-037, PED-US-038, PED-US-039, PED-US-056, PED-US-057, PED-US-058, PED-US-059

### PED-EPIC-05 - Eligibilite et abonnement

Objectif:

Appliquer la regle metier centrale: gratuit pour les preteurs eligibles ou payant via abonnement simule.

Perimetre inclus:

- calcul d eligibilite gratuite
- explication d eligibilite
- abonnement mensuel simule
- paiement refuse
- expiration et renouvellement

Perimetre exclu:

- paiement reel
- facturation comptable
- remboursement automatique

Stories rattachees:

- PED-US-024, PED-US-025, PED-US-026, PED-US-027, PED-US-028, PED-US-029, PED-US-030

### PED-EPIC-06 - Incidents et moderation

Objectif:

Permettre aux membres de signaler les problemes et aux administrateurs de traiter les situations litigieuses.

Perimetre inclus:

- signalement sur velo
- incident d emprunt
- liste des incidents
- resolution admin
- suspension temporaire d un velo

Perimetre exclu:

- workflow juridique
- assurance
- messagerie support complete

Stories rattachees:

- PED-US-040, PED-US-041, PED-US-042, PED-US-043, PED-US-044

### PED-EPIC-07 - Administration operationnelle

Objectif:

Fournir une administration minimale pour superviser les utilisateurs, velos, emprunts et corrections sensibles.

Perimetre inclus:

- tableau de bord admin
- listes utilisateurs
- filtres utilisateurs
- suspension et reactivation de compte
- administration velos et emprunts
- cloture forcee d emprunt

Perimetre exclu:

- audit reglementaire complet
- export comptable
- parametres systeme avances

Stories rattachees:

- PED-US-045, PED-US-046, PED-US-047, PED-US-048, PED-US-049, PED-US-050, PED-US-051

## 4. Matrice de couverture fonctionnelle

| Domaine du perimetre | EPIC principal |
| --- | --- |
| Comptes et acces | PED-EPIC-01 |
| Velos partages | PED-EPIC-02 |
| Catalogue et disponibilite | PED-EPIC-03 |
| Emprunts et restitutions | PED-EPIC-04 |
| Eligibilite et abonnement | PED-EPIC-05 |
| Incidents et moderation | PED-EPIC-06 |
| Administration operationnelle | PED-EPIC-07 |

## 5. Ordre logique de livraison pressenti

1. `PED-EPIC-01` - Comptes et acces.
2. `PED-EPIC-02` - Velos partages.
3. `PED-EPIC-03` - Catalogue et disponibilite.
4. `PED-EPIC-04` - Emprunts et restitutions.
5. `PED-EPIC-05` - Eligibilite et abonnement.
6. `PED-EPIC-06` - Incidents et moderation.
7. `PED-EPIC-07` - Administration operationnelle.

## 6. Definition de succes

- chaque EPIC est referencee par au moins une story;
- aucun EPIC ne decrit des besoins uniquement pedagogiques ou hors produit;
- les exports Jira utilisent les memes IDs d EPIC.
