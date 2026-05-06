# Synthese fonctionnelle Pedalio

## Introduction

Pedalio est une application web de partage de velos entre membres. Elle sert de support a une campagne de tests manuels: les etudiants utilisent l application localement et pilotent leurs tests dans Jira avec QAlity.

L objectif produit est de permettre a une communaute de declarer des velos disponibles, de consulter un catalogue, de demander un emprunt, de gerer les restitutions et de traiter les incidents. L objectif pedagogique est de fournir un produit assez riche pour exercer la preparation de tests, l execution manuelle, la collecte de preuves et la redaction d anomalies.

## Principales fonctionnalites

- Inscription, connexion, deconnexion et gestion du profil membre.
- Declaration, modification, publication, retrait et maintenance des velos partages.
- Ajout, affichage et suppression de photos de velos.
- Catalogue des velos disponibles avec filtres et fiche detaillee.
- Verification de disponibilite et d eligibilite avant emprunt.
- Gestion des demandes d emprunt, activation, remise, prolongation et restitution.
- Calcul d eligibilite gratuite ou acces par abonnement mensuel simule.
- Signalement d incidents sur les velos, les emprunts et les retours.
- Administration operationnelle: tableau de bord, utilisateurs, velos, emprunts, suspensions et clotures forcees.

## EPICS

| ID | Epic | Objectif | Domaines |
| --- | --- | --- | --- |
| PED-EPIC-01 | Comptes et acces | Permettre l entree securisee dans le service | Acces, compte, profil, roles applicatifs |
| PED-EPIC-02 | Velos partages | Declarer et gerer les velos mis a disposition | Gestion des velos, photos, point de retrait, statuts |
| PED-EPIC-03 | Catalogue et disponibilite | Trouver un velo empruntable | Catalogue, recherche, fiche velo, conditions de pret |
| PED-EPIC-04 | Emprunts et restitutions | Gerer le cycle de vie d un emprunt | Demande, activation, remise, restitution, historique, prolongation |
| PED-EPIC-05 | Eligibilite et abonnement | Appliquer la regle gratuite ou payante | Eligibilite, abonnement, paiement simule |
| PED-EPIC-06 | Incidents et moderation | Traiter les problemes et cas litigieux | Signalements, incidents, suspension velo |
| PED-EPIC-07 | Administration operationnelle | Superviser et corriger les donnees sensibles | Back-office minimal, utilisateurs, velos, emprunts, moderation |

## User stories

| Epic | US | Titre |
| --- | --- | --- |
| PED-EPIC-01 | PED-US-001 | Creer un compte avec donnees valides |
| PED-EPIC-01 | PED-US-002 | Refuser un email deja utilise |
| PED-EPIC-01 | PED-US-003 | Se connecter |
| PED-EPIC-01 | PED-US-004 | Se deconnecter |
| PED-EPIC-01 | PED-US-005 | Consulter son profil |
| PED-EPIC-01 | PED-US-006 | Modifier son profil |
| PED-EPIC-01 | PED-US-007 | Refuser un email de profil duplique |
| PED-EPIC-01 | PED-US-008 | Proteger l acces administrateur |
| PED-EPIC-01 | PED-US-009 | Bloquer les actions d un compte suspendu |
| PED-EPIC-02 | PED-US-010 | Ouvrir le formulaire de declaration de velo |
| PED-EPIC-02 | PED-US-011 | Enregistrer un velo valide |
| PED-EPIC-02 | PED-US-012 | Modifier un velo proprietaire |
| PED-EPIC-02 | PED-US-013 | Publier un velo complet |
| PED-EPIC-02 | PED-US-014 | Retirer un velo du partage |
| PED-EPIC-02 | PED-US-015 | Mettre un velo en maintenance |
| PED-EPIC-02 | PED-US-016 | Remettre un velo disponible apres maintenance |
| PED-EPIC-02 | PED-US-052 | Ajouter une photo a un velo |
| PED-EPIC-02 | PED-US-053 | Supprimer une photo de velo |
| PED-EPIC-02 | PED-US-054 | Definir un point de retrait |
| PED-EPIC-03 | PED-US-017 | Afficher le catalogue des velos disponibles |
| PED-EPIC-03 | PED-US-018 | Afficher un catalogue vide |
| PED-EPIC-03 | PED-US-019 | Filtrer les velos |
| PED-EPIC-03 | PED-US-020 | Reinitialiser les filtres du catalogue |
| PED-EPIC-03 | PED-US-021 | Consulter une fiche velo |
| PED-EPIC-03 | PED-US-022 | Afficher l action d emprunt selon eligibilite |
| PED-EPIC-03 | PED-US-023 | Reverifier la disponibilite avant emprunt |
| PED-EPIC-03 | PED-US-055 | Consulter les conditions de pret |
| PED-EPIC-04 | PED-US-031 | Creer une demande d emprunt |
| PED-EPIC-04 | PED-US-032 | Annuler une demande non active |
| PED-EPIC-04 | PED-US-033 | Activer un emprunt |
| PED-EPIC-04 | PED-US-034 | Bloquer l emprunt de son propre velo |
| PED-EPIC-04 | PED-US-035 | Bloquer un nouvel emprunt incompatible |
| PED-EPIC-04 | PED-US-036 | Restituer un velo |
| PED-EPIC-04 | PED-US-037 | Restituer avec incident ouvert |
| PED-EPIC-04 | PED-US-038 | Consulter son historique d emprunts |
| PED-EPIC-04 | PED-US-039 | Consulter l historique de pret de ses velos |
| PED-EPIC-04 | PED-US-056 | Confirmer la remise du velo |
| PED-EPIC-04 | PED-US-057 | Demander une prolongation d emprunt |
| PED-EPIC-04 | PED-US-058 | Accepter ou refuser une prolongation |
| PED-EPIC-04 | PED-US-059 | Evaluer l etat du velo au retour |
| PED-EPIC-05 | PED-US-024 | Calculer l eligibilite gratuite |
| PED-EPIC-05 | PED-US-025 | Afficher l explication d eligibilite |
| PED-EPIC-05 | PED-US-026 | Bloquer un non preteur sans abonnement |
| PED-EPIC-05 | PED-US-027 | Souscrire un abonnement simule |
| PED-EPIC-05 | PED-US-028 | Gerer un paiement refuse |
| PED-EPIC-05 | PED-US-029 | Expirer un abonnement |
| PED-EPIC-05 | PED-US-030 | Renouveler un abonnement expire |
| PED-EPIC-06 | PED-US-040 | Signaler un probleme sur un velo |
| PED-EPIC-06 | PED-US-041 | Signaler un incident d emprunt |
| PED-EPIC-06 | PED-US-042 | Consulter les incidents a traiter |
| PED-EPIC-06 | PED-US-043 | Resoudre un incident |
| PED-EPIC-06 | PED-US-044 | Suspendre un velo suite a probleme |
| PED-EPIC-07 | PED-US-045 | Consulter le tableau de bord admin |
| PED-EPIC-07 | PED-US-046 | Lister les utilisateurs |
| PED-EPIC-07 | PED-US-047 | Filtrer les utilisateurs |
| PED-EPIC-07 | PED-US-048 | Suspendre un compte |
| PED-EPIC-07 | PED-US-049 | Reactiver un compte |
| PED-EPIC-07 | PED-US-050 | Administrer les velos et emprunts |
| PED-EPIC-07 | PED-US-051 | Forcer la cloture d un emprunt bloque |

## Cas de test

| Epic | US | Cas de test |
| --- | --- | --- |
| PED-EPIC-01 | PED-US-001 | PED-US-001-CT01 Creer un compte avec donnees valides - Scenario 1 |
| PED-EPIC-01 | PED-US-001 | PED-US-001-CT02 Creer un compte avec donnees valides - Scenario 2 |
| PED-EPIC-01 | PED-US-002 | PED-US-002-CT01 Refuser un email deja utilise - Scenario 1 |
| PED-EPIC-01 | PED-US-002 | PED-US-002-CT02 Refuser un email deja utilise - Scenario 2 |
| PED-EPIC-01 | PED-US-003 | PED-US-003-CT01 Se connecter - Scenario 1 |
| PED-EPIC-01 | PED-US-003 | PED-US-003-CT02 Se connecter - Scenario 2 |
| PED-EPIC-01 | PED-US-004 | PED-US-004-CT01 Se deconnecter - Scenario 1 |
| PED-EPIC-01 | PED-US-004 | PED-US-004-CT02 Se deconnecter - Scenario 2 |
| PED-EPIC-01 | PED-US-005 | PED-US-005-CT01 Consulter son profil - Scenario 1 |
| PED-EPIC-01 | PED-US-005 | PED-US-005-CT02 Consulter son profil - Scenario 2 |
| PED-EPIC-01 | PED-US-006 | PED-US-006-CT01 Modifier son profil - Scenario 1 |
| PED-EPIC-01 | PED-US-006 | PED-US-006-CT02 Modifier son profil - Scenario 2 |
| PED-EPIC-01 | PED-US-007 | PED-US-007-CT01 Refuser un email de profil duplique - Scenario 1 |
| PED-EPIC-01 | PED-US-007 | PED-US-007-CT02 Refuser un email de profil duplique - Scenario 2 |
| PED-EPIC-01 | PED-US-008 | PED-US-008-CT01 Proteger l acces administrateur - Scenario 1 |
| PED-EPIC-01 | PED-US-008 | PED-US-008-CT02 Proteger l acces administrateur - Scenario 2 |
| PED-EPIC-01 | PED-US-009 | PED-US-009-CT01 Bloquer les actions d un compte suspendu - Scenario 1 |
| PED-EPIC-01 | PED-US-009 | PED-US-009-CT02 Bloquer les actions d un compte suspendu - Scenario 2 |
| PED-EPIC-02 | PED-US-010 | PED-US-010-CT01 Ouvrir le formulaire de declaration de velo - Scenario 1 |
| PED-EPIC-02 | PED-US-010 | PED-US-010-CT02 Ouvrir le formulaire de declaration de velo - Scenario 2 |
| PED-EPIC-02 | PED-US-011 | PED-US-011-CT01 Enregistrer un velo valide - Scenario 1 |
| PED-EPIC-02 | PED-US-011 | PED-US-011-CT02 Enregistrer un velo valide - Scenario 2 |
| PED-EPIC-02 | PED-US-012 | PED-US-012-CT01 Modifier un velo proprietaire - Scenario 1 |
| PED-EPIC-02 | PED-US-012 | PED-US-012-CT02 Modifier un velo proprietaire - Scenario 2 |
| PED-EPIC-02 | PED-US-013 | PED-US-013-CT01 Publier un velo complet - Scenario 1 |
| PED-EPIC-02 | PED-US-013 | PED-US-013-CT02 Publier un velo complet - Scenario 2 |
| PED-EPIC-02 | PED-US-014 | PED-US-014-CT01 Retirer un velo du partage - Scenario 1 |
| PED-EPIC-02 | PED-US-014 | PED-US-014-CT02 Retirer un velo du partage - Scenario 2 |
| PED-EPIC-02 | PED-US-015 | PED-US-015-CT01 Mettre un velo en maintenance - Scenario 1 |
| PED-EPIC-02 | PED-US-015 | PED-US-015-CT02 Mettre un velo en maintenance - Scenario 2 |
| PED-EPIC-02 | PED-US-016 | PED-US-016-CT01 Remettre un velo disponible apres maintenance - Scenario 1 |
| PED-EPIC-02 | PED-US-016 | PED-US-016-CT02 Remettre un velo disponible apres maintenance - Scenario 2 |
| PED-EPIC-02 | PED-US-052 | PED-US-052-CT01 Ajouter une photo a un velo - Scenario 1 |
| PED-EPIC-02 | PED-US-052 | PED-US-052-CT02 Ajouter une photo a un velo - Scenario 2 |
| PED-EPIC-02 | PED-US-053 | PED-US-053-CT01 Supprimer une photo de velo - Scenario 1 |
| PED-EPIC-02 | PED-US-053 | PED-US-053-CT02 Supprimer une photo de velo - Scenario 2 |
| PED-EPIC-02 | PED-US-054 | PED-US-054-CT01 Definir un point de retrait - Scenario 1 |
| PED-EPIC-02 | PED-US-054 | PED-US-054-CT02 Definir un point de retrait - Scenario 2 |
| PED-EPIC-03 | PED-US-017 | PED-US-017-CT01 Afficher le catalogue des velos disponibles - Scenario 1 |
| PED-EPIC-03 | PED-US-017 | PED-US-017-CT02 Afficher le catalogue des velos disponibles - Scenario 2 |
| PED-EPIC-03 | PED-US-018 | PED-US-018-CT01 Afficher un catalogue vide - Scenario 1 |
| PED-EPIC-03 | PED-US-018 | PED-US-018-CT02 Afficher un catalogue vide - Scenario 2 |
| PED-EPIC-03 | PED-US-019 | PED-US-019-CT01 Filtrer les velos - Scenario 1 |
| PED-EPIC-03 | PED-US-019 | PED-US-019-CT02 Filtrer les velos - Scenario 2 |
| PED-EPIC-03 | PED-US-020 | PED-US-020-CT01 Reinitialiser les filtres du catalogue - Scenario 1 |
| PED-EPIC-03 | PED-US-020 | PED-US-020-CT02 Reinitialiser les filtres du catalogue - Scenario 2 |
| PED-EPIC-03 | PED-US-021 | PED-US-021-CT01 Consulter une fiche velo - Scenario 1 |
| PED-EPIC-03 | PED-US-021 | PED-US-021-CT02 Consulter une fiche velo - Scenario 2 |
| PED-EPIC-03 | PED-US-022 | PED-US-022-CT01 Afficher l action d emprunt selon eligibilite - Scenario 1 |
| PED-EPIC-03 | PED-US-022 | PED-US-022-CT02 Afficher l action d emprunt selon eligibilite - Scenario 2 |
| PED-EPIC-03 | PED-US-023 | PED-US-023-CT01 Reverifier la disponibilite avant emprunt - Scenario 1 |
| PED-EPIC-03 | PED-US-023 | PED-US-023-CT02 Reverifier la disponibilite avant emprunt - Scenario 2 |
| PED-EPIC-03 | PED-US-055 | PED-US-055-CT01 Consulter les conditions de pret - Scenario 1 |
| PED-EPIC-03 | PED-US-055 | PED-US-055-CT02 Consulter les conditions de pret - Scenario 2 |
| PED-EPIC-04 | PED-US-031 | PED-US-031-CT01 Creer une demande d emprunt - Scenario 1 |
| PED-EPIC-04 | PED-US-031 | PED-US-031-CT02 Creer une demande d emprunt - Scenario 2 |
| PED-EPIC-04 | PED-US-032 | PED-US-032-CT01 Annuler une demande non active - Scenario 1 |
| PED-EPIC-04 | PED-US-032 | PED-US-032-CT02 Annuler une demande non active - Scenario 2 |
| PED-EPIC-04 | PED-US-033 | PED-US-033-CT01 Activer un emprunt - Scenario 1 |
| PED-EPIC-04 | PED-US-033 | PED-US-033-CT02 Activer un emprunt - Scenario 2 |
| PED-EPIC-04 | PED-US-034 | PED-US-034-CT01 Bloquer l emprunt de son propre velo - Scenario 1 |
| PED-EPIC-04 | PED-US-034 | PED-US-034-CT02 Bloquer l emprunt de son propre velo - Scenario 2 |
| PED-EPIC-04 | PED-US-035 | PED-US-035-CT01 Bloquer un nouvel emprunt incompatible - Scenario 1 |
| PED-EPIC-04 | PED-US-035 | PED-US-035-CT02 Bloquer un nouvel emprunt incompatible - Scenario 2 |
| PED-EPIC-04 | PED-US-036 | PED-US-036-CT01 Restituer un velo - Scenario 1 |
| PED-EPIC-04 | PED-US-036 | PED-US-036-CT02 Restituer un velo - Scenario 2 |
| PED-EPIC-04 | PED-US-037 | PED-US-037-CT01 Restituer avec incident ouvert - Scenario 1 |
| PED-EPIC-04 | PED-US-037 | PED-US-037-CT02 Restituer avec incident ouvert - Scenario 2 |
| PED-EPIC-04 | PED-US-038 | PED-US-038-CT01 Consulter son historique d emprunts - Scenario 1 |
| PED-EPIC-04 | PED-US-038 | PED-US-038-CT02 Consulter son historique d emprunts - Scenario 2 |
| PED-EPIC-04 | PED-US-039 | PED-US-039-CT01 Consulter l historique de pret de ses velos - Scenario 1 |
| PED-EPIC-04 | PED-US-039 | PED-US-039-CT02 Consulter l historique de pret de ses velos - Scenario 2 |
| PED-EPIC-04 | PED-US-056 | PED-US-056-CT01 Confirmer la remise du velo - Scenario 1 |
| PED-EPIC-04 | PED-US-056 | PED-US-056-CT02 Confirmer la remise du velo - Scenario 2 |
| PED-EPIC-04 | PED-US-057 | PED-US-057-CT01 Demander une prolongation d emprunt - Scenario 1 |
| PED-EPIC-04 | PED-US-057 | PED-US-057-CT02 Demander une prolongation d emprunt - Scenario 2 |
| PED-EPIC-04 | PED-US-058 | PED-US-058-CT01 Accepter ou refuser une prolongation - Scenario 1 |
| PED-EPIC-04 | PED-US-058 | PED-US-058-CT02 Accepter ou refuser une prolongation - Scenario 2 |
| PED-EPIC-04 | PED-US-059 | PED-US-059-CT01 Evaluer l etat du velo au retour - Scenario 1 |
| PED-EPIC-04 | PED-US-059 | PED-US-059-CT02 Evaluer l etat du velo au retour - Scenario 2 |
| PED-EPIC-05 | PED-US-024 | PED-US-024-CT01 Calculer l eligibilite gratuite - Scenario 1 |
| PED-EPIC-05 | PED-US-024 | PED-US-024-CT02 Calculer l eligibilite gratuite - Scenario 2 |
| PED-EPIC-05 | PED-US-025 | PED-US-025-CT01 Afficher l explication d eligibilite - Scenario 1 |
| PED-EPIC-05 | PED-US-025 | PED-US-025-CT02 Afficher l explication d eligibilite - Scenario 2 |
| PED-EPIC-05 | PED-US-026 | PED-US-026-CT01 Bloquer un non preteur sans abonnement - Scenario 1 |
| PED-EPIC-05 | PED-US-026 | PED-US-026-CT02 Bloquer un non preteur sans abonnement - Scenario 2 |
| PED-EPIC-05 | PED-US-027 | PED-US-027-CT01 Souscrire un abonnement simule - Scenario 1 |
| PED-EPIC-05 | PED-US-027 | PED-US-027-CT02 Souscrire un abonnement simule - Scenario 2 |
| PED-EPIC-05 | PED-US-028 | PED-US-028-CT01 Gerer un paiement refuse - Scenario 1 |
| PED-EPIC-05 | PED-US-028 | PED-US-028-CT02 Gerer un paiement refuse - Scenario 2 |
| PED-EPIC-05 | PED-US-029 | PED-US-029-CT01 Expirer un abonnement - Scenario 1 |
| PED-EPIC-05 | PED-US-029 | PED-US-029-CT02 Expirer un abonnement - Scenario 2 |
| PED-EPIC-05 | PED-US-030 | PED-US-030-CT01 Renouveler un abonnement expire - Scenario 1 |
| PED-EPIC-05 | PED-US-030 | PED-US-030-CT02 Renouveler un abonnement expire - Scenario 2 |
| PED-EPIC-06 | PED-US-040 | PED-US-040-CT01 Signaler un probleme sur un velo - Scenario 1 |
| PED-EPIC-06 | PED-US-040 | PED-US-040-CT02 Signaler un probleme sur un velo - Scenario 2 |
| PED-EPIC-06 | PED-US-041 | PED-US-041-CT01 Signaler un incident d emprunt - Scenario 1 |
| PED-EPIC-06 | PED-US-041 | PED-US-041-CT02 Signaler un incident d emprunt - Scenario 2 |
| PED-EPIC-06 | PED-US-042 | PED-US-042-CT01 Consulter les incidents a traiter - Scenario 1 |
| PED-EPIC-06 | PED-US-042 | PED-US-042-CT02 Consulter les incidents a traiter - Scenario 2 |
| PED-EPIC-06 | PED-US-043 | PED-US-043-CT01 Resoudre un incident - Scenario 1 |
| PED-EPIC-06 | PED-US-043 | PED-US-043-CT02 Resoudre un incident - Scenario 2 |
| PED-EPIC-06 | PED-US-044 | PED-US-044-CT01 Suspendre un velo suite a probleme - Scenario 1 |
| PED-EPIC-06 | PED-US-044 | PED-US-044-CT02 Suspendre un velo suite a probleme - Scenario 2 |
| PED-EPIC-07 | PED-US-045 | PED-US-045-CT01 Consulter le tableau de bord admin - Scenario 1 |
| PED-EPIC-07 | PED-US-045 | PED-US-045-CT02 Consulter le tableau de bord admin - Scenario 2 |
| PED-EPIC-07 | PED-US-046 | PED-US-046-CT01 Lister les utilisateurs - Scenario 1 |
| PED-EPIC-07 | PED-US-046 | PED-US-046-CT02 Lister les utilisateurs - Scenario 2 |
| PED-EPIC-07 | PED-US-047 | PED-US-047-CT01 Filtrer les utilisateurs - Scenario 1 |
| PED-EPIC-07 | PED-US-047 | PED-US-047-CT02 Filtrer les utilisateurs - Scenario 2 |
| PED-EPIC-07 | PED-US-048 | PED-US-048-CT01 Suspendre un compte - Scenario 1 |
| PED-EPIC-07 | PED-US-048 | PED-US-048-CT02 Suspendre un compte - Scenario 2 |
| PED-EPIC-07 | PED-US-049 | PED-US-049-CT01 Reactiver un compte - Scenario 1 |
| PED-EPIC-07 | PED-US-049 | PED-US-049-CT02 Reactiver un compte - Scenario 2 |
| PED-EPIC-07 | PED-US-050 | PED-US-050-CT01 Administrer les velos et emprunts - Scenario 1 |
| PED-EPIC-07 | PED-US-050 | PED-US-050-CT02 Administrer les velos et emprunts - Scenario 2 |
| PED-EPIC-07 | PED-US-051 | PED-US-051-CT01 Forcer la cloture d un emprunt bloque - Scenario 1 |
| PED-EPIC-07 | PED-US-051 | PED-US-051-CT02 Forcer la cloture d un emprunt bloque - Scenario 2 |
