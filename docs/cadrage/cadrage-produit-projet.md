# Cadrage produit / projet - Pedalio

## 1. Objectif de l'etape

Formaliser le besoin initial de Pedalio avant de definir les EPICS, le backlog, les sprints ou l'implementation. Ce document fixe le contexte, les objectifs, les utilisateurs, les grandes regles metier, le perimetre initial, les hypotheses, les contraintes, les risques et les objectifs de testabilite.

## 2. Contexte

Pedalio est une application web de velos communautaires destinee a un cours sur l'execution manuelle de tests. Le projet doit etre credible comme produit applicatif, tout en restant volontairement pedagogique.

L'application permet a des utilisateurs de mettre leur velo a disposition de la communaute et d'emprunter les velos d'autres utilisateurs. Elle doit aussi permettre d'observer des comportements varies: inscription, eligibility gratuite ou payante, abonnement, disponibilite des velos, cycle de vie d'un emprunt, restitution, historique, administration et gestion d'incidents.

Le projet sera simule comme s'il avait ete realise sur les six derniers mois, par une equipe agile, au fil de plusieurs sprints. La documentation devra donc pouvoir evoluer progressivement et rester exploitable pour reconstituer un backlog et un historique de decisions.

## 3. Finalite pedagogique

Pedalio n'est pas seulement une application a developper. C'est aussi une base de travail pour des etudiants en test manuel.

Les livrables doivent permettre:

- de comprendre un besoin produit realiste;
- de deriver des exigences testables;
- de creer des cas de test manuels a partir de regles metier;
- de repartir le travail entre 11 etudiants, en deux groupes de 5 et 6;
- d'executer des tests sur des parcours nominaux, alternatifs, limites et en erreur;
- d'observer des anomalies volontaires dans l'application;
- de relier les tests a des items de backlog exploitables dans Jira.

## 4. Objectifs produit

Les objectifs principaux sont:

- permettre a un utilisateur de creer un compte et de se connecter;
- permettre a un utilisateur de gerer son profil;
- permettre a un utilisateur de declarer un velo mis a disposition;
- permettre de consulter les velos disponibles;
- permettre l'emprunt et la restitution d'un velo;
- appliquer la regle d'eligibilite gratuite ou payante;
- permettre aux utilisateurs non preteurs de souscrire a un abonnement mensuel;
- conserver un historique minimal des prets et emprunts;
- fournir une administration minimale;
- offrir suffisamment de statuts, roles, validations et exceptions pour alimenter des tests manuels riches.

## 5. Utilisateurs et roles pressentis

Les roles applicatifs seront precises dans les etapes suivantes, mais le cadrage retient deja les profils metier suivants:

| Role | Description | Besoins principaux |
| --- | --- | --- |
| Visiteur | Personne non connectee | Comprendre le service, s'inscrire, se connecter |
| Membre preteur | Utilisateur qui met au moins un velo a disposition | Gagner l'acces gratuit a l'emprunt, gerer son velo, suivre ses prets |
| Membre non preteur | Utilisateur sans velo mis a disposition | Souscrire a un abonnement mensuel, emprunter un velo eligible |
| Emprunteur | Utilisateur qui reserve ou utilise un velo | Trouver un velo, l'emprunter, le restituer, signaler un probleme |
| Administrateur | Role interne de moderation et support | Superviser les utilisateurs, velos, emprunts, abonnements et signalements |

Les enseignants, evaluateurs et etudiants testeurs sont des parties prenantes pedagogiques du projet, mais ne sont pas des roles de l'application a developper. Ils exploiteront la documentation, le backlog et les jeux de tests depuis l'exterieur du produit.

## 6. Regles metier structurantes

La regle centrale est la suivante:

- un utilisateur qui met un velo a disposition peut emprunter n'importe quel autre velo sans frais mensuels;
- un utilisateur qui ne met pas de velo a disposition doit payer un frais mensuel pour pouvoir emprunter un velo.

Des regles complementaires seront a affiner:

- un velo doit avoir un proprietaire, une localisation ou un secteur, un etat et un statut de disponibilite;
- un velo indisponible, suspendu, en maintenance ou deja emprunte ne doit pas pouvoir etre emprunte;
- un utilisateur ne devrait pas pouvoir emprunter son propre velo;
- un emprunt doit avoir un cycle de vie clair: demande ou reservation, emprunt actif, restitution, cloture, annulation ou incident;
- un utilisateur suspendu ne devrait pas pouvoir emprunter;
- un abonnement mensuel doit avoir un statut lisible: actif, expire, en echec de paiement, annule;
- un incident sur un velo ou un emprunt doit pouvoir bloquer certains parcours;
- l'administration doit pouvoir intervenir sur les cas litigieux ou incoherents.

## 7. Perimetre initial pressenti

Le perimetre initial couvre les blocs suivants, sans encore les decomposer en EPICS:

- comptes, inscription, connexion et profil;
- declaration et gestion d'un velo;
- catalogue des velos disponibles;
- emprunt, restitution et historique;
- eligibility gratuite ou payante;
- abonnement mensuel pour les non preteurs;
- signalement d'un probleme;
- moderation et administration minimale;
- notifications simples ou messages systeme;
- donnees de demonstration pour les tests manuels.

Ce perimetre reste volontairement evolutif. Les arbitrages fins seront faits dans les etapes de perimetre fonctionnel, EPICS, backlog et sprints.

## 8. Hors perimetre initial

Les elements suivants ne sont pas retenus comme prioritaires au cadrage initial:

- paiement bancaire reel en production;
- integration externe de geolocalisation avancee;
- application mobile native;
- verification d'identite officielle;
- gestion d'assurance ou responsabilite juridique complete;
- optimisation logistique de flotte professionnelle;
- messagerie temps reel entre membres;
- systeme de notation complexe.

Ces sujets peuvent etre simules ou simplifies si cela renforce la testabilite, mais ne doivent pas alourdir inutilement le projet.

## 9. Hypotheses

- L'application sera une application web utilisable en local dans le depot.
- Les donnees de demonstration seront suffisantes pour tester plusieurs profils, velos, abonnements et etats.
- Les paiements pourront etre simules afin de tester les statuts et erreurs sans integration bancaire.
- Les dates des sprints seront reconstruites sur les six derniers mois, en coherence avec la date courante du projet.
- Le backlog et les tests devront etre exportables ou reconstituables dans Jira avec des identifiants stables.
- Certaines anomalies seront introduites volontairement pendant l'implementation pour soutenir l'exercice de test manuel.

## 10. Contraintes

- Ne pas produire tout le projet en une seule fois: les livrables doivent etre crees par etapes successives.
- Ne pas passer aux EPICS, backlog ou sprints avant validation de ce cadrage.
- Garder un niveau de detail utile mais non bureaucratique.
- Produire des documents lisibles, maintenables et exploitables par des etudiants.
- Structurer les exigences pour permettre une future tracabilite vers des tests manuels.
- Organiser les fichiers dans une arborescence simple: `docs`, `docs/cadrage`, `docs/product`, `docs/agile`, `docs/testing`, `exports/jira`, `src`.

## 11. Risques

| Risque | Impact | Mitigation pressentie |
| --- | --- | --- |
| Perimetre trop large | Documentation lourde, implementation difficile | Prioriser le backlog et simuler une livraison incrementale |
| Regles metier ambigues | Tests incoherents ou contradictoires | Formaliser les regles et criteres d'acceptation |
| Trop peu de variantes | Matiere insuffisante pour 11 etudiants | Introduire roles, statuts, validations, incidents et cas limites |
| Anomalies volontaires mal tracees | Confusion entre bug volontaire et bug non maitrise | Documenter les anomalies attendues dans les etapes d'implementation et de tests |
| Export Jira incomplet | Reconstitution manuelle difficile | Utiliser des identifiants stables et champs compatibles Jira |
| Simulation temporelle artificielle | Projet peu credible | Construire une progression incrementale avec arbitrages et dependances |
| Application trop complexe pour le cours | Perte de lisibilite pedagogique | Garder les integrations externes en simulation |

## 12. Objectifs de testabilite

Le projet doit etre concu pour produire un grand nombre de tests manuels. Les dimensions a couvrir sont:

- droits et permissions selon role et etat du compte;
- regle d'acces gratuit ou payant;
- cycle de vie d'un velo: creation, modification, disponibilite, suspension, maintenance, retrait;
- cycle de vie d'un emprunt: recherche, reservation ou emprunt, restitution, retard, incident, annulation;
- abonnement: activation, expiration, echec de paiement, renouvellement, annulation;
- validations de formulaires: champs obligatoires, formats, longueurs, valeurs invalides;
- cas limites: absence de velo, velo deja emprunte, tentative d'emprunt de son propre velo, abonnement expire, utilisateur suspendu;
- coherence des donnees: historique, proprietaire, emprunteur, statut du velo, statut de l'emprunt;
- administration: moderation, suspension, resolution d'incident, correction de statut;
- scenarios transverses combinant compte, velo, abonnement, emprunt et incident.

## 13. Definition de succes de l'etape 1

L'etape 1 est consideree terminee lorsque:

- le cadrage produit / projet est formalise;
- les hypotheses et contraintes sont explicites;
- la memoire projet est initialisee;
- le README de pilotage liste les livrables a produire;
- aucune decomposition en EPICS, backlog ou sprints n'a encore ete produite.

## 14. Prochaine etape proposee

Apres validation de ce cadrage, la prochaine etape sera la definition du perimetre fonctionnel global. Elle devra preciser les grands modules fonctionnels, leurs limites, les principales dependances et les zones volontairement reservees aux etapes ulterieures.
