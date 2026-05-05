# Travaux pratiques de session

## Réalisation de tests manuels sur l'application Pedalio

Pour ce travail de session, votre mission est de réaliser une campagne complète de tests manuels sur le logiciel **Pedalio**, en vous plaçant dans un contexte professionnel réaliste de contrôle qualité logiciel.

Pedalio est une application web de partage de vélos entre membres. Elle permet notamment de créer un compte, publier un vélo, consulter un catalogue, demander un emprunt, gérer une restitution, souscrire à un abonnement simulé et traiter des incidents depuis une interface d'administration.

Ce projet se déroule en **trois étapes (TP1, TP2 et TP3)**, réalisées en **équipe**, et s'appuie sur le travail effectué dans le cours préalable **Élaboration des tests**.

------

## Contexte général

Lors du cours **Élaboration des tests**, vous avez appris à concevoir une suite de cas de tests fonctionnels à partir d'exigences, de user stories et de critères d'acceptation.

Dans le cadre du présent cours :

- une application de test locale, **Pedalio**, vous est fournie;
- un site Jira est fourni à chaque équipe;
- les EPICS, user stories et cas de tests sont déjà importés et configurés dans Jira;
- le plugin QAlity est déjà installé et prêt à être utilisé;
- les données de test doivent être comprises, complétées et adaptées par votre équipe;
- l'application peut contenir des anomalies fonctionnelles ou d'affichage que vous devrez détecter et documenter.

Vous devrez donc :

- préparer votre **environnement local de test**;
- comprendre le périmètre fonctionnel de Pedalio;
- préparer les **données de test (datapool)**;
- définir un **plan de campagne de tests**;
- organiser et exécuter les cas de tests déjà disponibles dans Jira/QAlity;
- exécuter les tests manuellement;
- documenter les résultats et les anomalies;
- produire et présenter une synthèse de campagne de tests.

------

## Mise en place de l'environnement local

Cette section est volontairement détaillée. Vous avez déjà Node.js 24 installé sur votre machine, mais vous n'avez pas nécessairement l'habitude de démarrer un projet Node.

### 1. Récupérer le projet

Récupérez le projet Pedalio sur Teams (fichier `pedalio.zip`), puis ouvrez un terminal (`cmd` ou `PowerShell`) dans le dossier du projet.

Pour ouvrir le dossier du projet dans le terminal:

```bash
cd chemin/vers/pedalio
```

Pour vérifier que vous êtes au bon endroit, la commande suivante doit afficher des fichiers comme `package.json`, `README.md` et `src` :

```bash
dir
```

### 2. Démarrer l'application

Dans le dossier du projet, lancez :

```bash
npm run dev
```

Le terminal doit afficher un message du type :

```txt
Pedalio est disponible sur http://localhost:3000
```

Ouvrez ensuite votre navigateur à l'adresse :

```txt
http://localhost:3000
```

Important : tant que vous testez l'application, gardez le terminal ouvert. Si vous fermez le terminal ou interrompez le serveur, l'application ne répondra plus dans le navigateur.

Pour arrêter le serveur, retournez dans le terminal et faites :

```bash
Ctrl + C
```

### 3. Réinitialiser la base de données

Pedalio utilise une base SQLite locale créée automatiquement dans :

```txt
data/pedalio.sqlite
```

Pour repartir d'une base propre, arrêtez le serveur puis exécutez :

```bash
npm run reset-db
```

Après une réinitialisation, seul le compte administrateur initial est recréé automatiquement :

```txt
admin@pedalio.local / Admin123!
```

### 4. Charger des données de démonstration

Pour disposer rapidement de membres, vélos, emprunts, abonnements et incidents de départ, vous pouvez charger le jeu de données fourni en exécutant (après avoir arrêté le serveur):

```bash
npm run seed
```

Cette commande réinitialise la base et ajoute plusieurs comptes de test.

Comptes disponibles après le chargement des données :

| Rôle / situation | Email | Mot de passe |
| --- | --- | --- |
| Administrateur | `admin@pedalio.local` | `Admin123!` |
| Propriétaire de vélos | `alice.proprio@pedalio.local` | `Password123!` |
| Propriétaire de vélos | `malik.proprio@pedalio.local` | `Password123!` |
| Membre avec abonnement actif | `camille.membre@pedalio.local` | `Password123!` |
| Membre avec abonnement expiré | `nadia.membre@pedalio.local` | `Password123!` |
| Membre suspendu | `thomas.suspendu@pedalio.local` | `Password123!` |
| Membre suspendu | `lea.inactive@pedalio.local` | `Password123!` |

Vous pouvez créer vos propres comptes et données pendant les tests. Pensez toutefois à documenter les données que vous créez et à indiquer à quels cas de tests elles servent. 

De plus, n'oubliez pas de sauvegarder votre datapool avant d'exécuter les tests. Pour sauvegarder le datapool, il vous suffit de: 

1. Arrêter le serveur
2. Créer une copie du fichier `data/pedalio.sqlite` et la sauvegarder ailleurs. 

Il vous seffira alors de remettre la sauvegarde en place (i.e. remplacer le fichier `pedalio.sqlite` par votre sauvegarde) si vous souhaitez remettre le datapool initial.

### 5. Problèmes fréquents

#### Le navigateur affiche une erreur de connexion

Vérifiez que le serveur est bien démarré avec :

```bash
npm run dev
```

L'adresse à utiliser est :

```txt
http://localhost:3000
```

#### Le terminal indique que le port 3000 est déjà utilisé

Un autre serveur Pedalio est probablement déjà ouvert. Fermez l'ancien terminal ou arrêtez le serveur avec `Ctrl + C`, puis relancez :

```bash
npm run dev
```

#### L'application démarre mais les données ne correspondent plus à vos tests

Réinitialisez ou rechargez les données :

```bash
npm run reset-db
```

ou :

```bash
npm run seed
```

Attention : ces commandes effacent les données locales existantes.

------

# TP1 — Préparation et exécution initiale des tests

**Remise : date communiquée en classe**  
**Pondération : 20 %**

## Objectifs du TP1

Ce premier travail vise à vous faire maîtriser la **phase de préparation** et la **première exécution contrôlée** d'une campagne de tests manuels.

À la fin du TP1, vous devez être capables de :

- préparer un environnement de tests exploitable;
- comprendre le périmètre fonctionnel d'une application web fournie;
- concevoir un **datapool pertinent et cohérent**;
- définir un **plan de campagne de tests**;
- exécuter rigoureusement des cas de tests manuels;
- documenter objectivement les résultats d'exécution.

------

## Travail demandé — TP1

### 1. Vérification de l'environnement de test

Vous devez installer et vérifier votre environnement local.

À réaliser :

- vérifier que Node.js 24 ou plus récent est disponible;
- démarrer Pedalio avec `npm run dev`;
- ouvrir l'application dans le navigateur;
- vérifier que vous pouvez vous connecter avec le compte administrateur;
- réinitialiser ou charger les données de démonstration au besoin;
- documenter toute limitation rencontrée avant l'exécution.

Preuves attendues possibles :

- capture de l'application démarrée;
- version de Node utilisée;
- liste des comptes ou données de départ utilisés;
- problème d'environnement rencontré et solution appliquée.

### 2. Compréhension du périmètre Pedalio

Votre source officielle pour comprendre le périmètre de test est le site Jira de votre équipe. Les EPICS, user stories et cas de tests y sont déjà créés.

Vous devez consulter dans Jira :

- les EPICS Pedalio;
- les user stories associées;
- les cas de tests QAlity;
- les priorités;
- les composants ou libellés disponibles;
- les liens de traçabilité entre EPICS, user stories et cas de tests.

Vous ne devez pas dépendre de documents internes au projet local pour comprendre le produit. Le dossier Pedalio fourni sert principalement à exécuter l'application; Jira sert de référentiel fonctionnel et de référentiel de test.

Votre équipe doit être capable d'expliquer brièvement, à partir de Jira et de l'application :

- les principaux rôles applicatifs;
- les grands modules fonctionnels;
- les règles d'éligibilité gratuite ou payante;
- le cycle de vie d'un vélo;
- le cycle de vie d'un emprunt;
- le rôle de l'administration.

### 3. Élaboration du plan de campagne de tests

Vous devez produire un **plan de campagne de tests**, incluant minimalement :

- objectifs de la campagne;
- périmètre couvert;
- périmètre exclu ou reporté;
- types de tests exécutés;
- suites de tests ou cycles de tests à créer dans QAlity;
- ressources et rôles dans l'équipe;
- stratégie d'exécution;
- ordre d'exécution recommandé;
- priorités;
- critères d'entrée;
- critères de sortie;
- risques de test identifiés.

Le choix précis des objectifs est laissé à votre équipe. Toutefois, votre campagne doit prévoir et exécuter **au moins 60 cas de tests manuels**.

Ces cas doivent être répartis sur plusieurs EPICS. Il n'est pas acceptable de tester uniquement l'inscription ou uniquement l'administration.

Les cas retenus doivent être sélectionnés en adéquation avec votre plan de campagne. Autrement dit, votre sélection doit être justifiée par les objectifs, le périmètre, les priorités et les risques que vous avez définis.

### 4. Création du datapool

Vous devez concevoir un **jeu de données de test** permettant l'exécution réaliste des cas de tests.

Le datapool doit :

- couvrir des cas nominaux;
- couvrir certains cas limites ou cas de refus;
- inclure les entités nécessaires : utilisateurs, vélos, abonnements, emprunts, incidents;
- distinguer les rôles : membre standard, propriétaire de vélo, membre suspendu, administrateur;
- être documenté;
- être relié aux cas de tests qui l'utilisent.

Votre datapool peut combiner :

- les données générées par `npm run seed`;
- des données créées manuellement dans l'application;
- des comptes supplémentaires créés par votre équipe;
- des vélos ou emprunts préparés pour certains scénarios.

Livrable attendu pour le datapool :

- un tableau décrivant les données;
- la justification de leur utilité;
- la traçabilité vers les cas de tests;
- Un export de la base locale `data/pedalio.sqlite`.

Exemple de tableau minimal :

| Donnée | Type | État / rôle | Utilité | Cas de tests liés |
| --- | --- | --- | --- | --- |
| `alice.proprio@pedalio.local` | Utilisateur | Propriétaire actif | Tester publication et prêt de vélos | PED-US-013, PED-US-039 |
| `camille.membre@pedalio.local` | Utilisateur | Abonnement actif | Tester demande d'emprunt sans vélo publié | PED-US-027, PED-US-031 |

### 5. Organisation des cas de tests dans QAlity

Les cas de tests sont déjà importés dans le site Jira de votre équipe. Vous n'avez pas à importer de fichier CSV ni à recréer les cas de tests à partir de fichiers locaux.

Vous devez toutefois vérifier et organiser les cas de tests dans QAlity avant l'exécution.

Vous devez vérifier que chaque cas de test contient :

- un nom clair;
- une description;
- des préconditions;
- des étapes détaillées;
- des résultats attendus précis;
- une référence à la user story;
- une référence à l'EPIC ou au composant lorsque disponible.

Vous devez ensuite :

- sélectionner au moins 60 cas de tests manuels alignés avec votre plan de campagne;
- créer dans QAlity la ou les suites de tests nécessaires à votre campagne;
- créer un ou plusieurs cycles d'exécution dans QAlity si votre organisation de campagne le nécessite;
- répartir les cas entre les membres de l'équipe;
- conserver la traçabilité entre cas de test, user story et EPIC;
- noter les cas qui nécessitent des données de test particulières.

Si un cas de test est ambigu ou difficile à exécuter, vous devez le préciser dans l'outil ou dans vos notes de campagne, tout en conservant la traçabilité vers la user story. Toute modification importante doit être justifiée.

### 6. Exécution manuelle des cas de tests

Vous devez exécuter au minimum les 60 cas de tests sélectionnés pour votre campagne.

Pour chaque exécution, documentez :

- le statut : réussi, échoué, bloqué ou non exécuté;
- les données utilisées;
- les preuves utiles : capture d'écran, commentaire factuel, référence à l'utilisateur utilisé;
- les écarts observés;
- les liens vers les anomalies créées, s'il y a lieu.

Un test échoué n'est pas un échec de votre équipe. Au contraire, un échec bien documenté est un résultat de test utile.

------

## Livrables — TP1

- Plan de campagne de tests;
- Datapool documenté;
- Suites de tests nécessaires créées dans QAlity;
- Cycles de tests organisés dans QAlity;
- Journal d'exécution des tests (accessible depuis Jira);
- Preuves d'environnement local fonctionnel.

------

# TP2 — Rédaction et gestion des anomalies, synthèse intermédiaire

**Remise : date communiquée en classe**  
**Pondération : 20 %**

## Objectifs du TP2

Ce second travail vise à vous faire maîtriser la **rédaction, la qualification et la gestion complète des anomalies**.

À la fin du TP2, vous devez être capables de :

- distinguer un résultat attendu d'un résultat observé;
- rédiger une anomalie claire et reproductible;
- justifier une sévérité et une priorité;
- assurer la traçabilité entre test, user story et anomalie;
- produire une première analyse de la qualité observée.

------

## Travail demandé — TP2

### 1. Identification des anomalies

Pendant l'exécution des tests, vous devez créer une fiche d'anomalie pour chaque comportement non conforme détecté.

Une anomalie peut concerner :

- une règle métier non respectée;
- un résultat affiché incohérent;
- un mauvais message d'erreur;
- une donnée enregistrée incorrectement;
- une action autorisée alors qu'elle devrait être bloquée;
- une action bloquée alors qu'elle devrait être permise;
- une incohérence entre deux écrans;
- une erreur de statut ou de cycle de vie;
- un problème d'ergonomie ou de compréhension.

### 2. Rédaction des anomalies

Pour chaque anomalie détectée, la fiche doit contenir minimalement :

- titre clair et spécifique;
- contexte;
- environnement;
- compte utilisé;
- données utilisées;
- étapes de reproduction;
- résultat attendu;
- résultat observé;
- sévérité;
- priorité;
- justification de la sévérité et de la priorité;
- captures d'écran ou preuves;
- lien vers le cas de test;
- lien vers la user story ou l'EPIC si possible.

Un bon titre d'anomalie décrit le problème sans être vague.

Exemple de titre faible :

```txt
Bug dans le catalogue
```

Exemple de titre acceptable :

```txt
Le filtre par état retourne des vélos qui ne correspondent pas à l'état sélectionné
```

### 3. Quantité minimale attendue

Il est attendu que chaque équipe observe **au moins deux anomalies par membre de l'équipe**.

Si votre équipe ne trouve pas suffisamment d'anomalies réelles, vous devez :

- continuer l'exécution sur d'autres EPICS;
- varier les données de test;
- tester des cas limites;
- vérifier les règles métier dans les documents;
- comparer attentivement l'affichage avec les résultats attendus.

Les anomalies doivent rester factuelles. Vous ne devez pas inventer un défaut qui n'a pas été observé.

### 4. Qualification des anomalies

Pour chaque anomalie, vous devez définir :

- la sévérité;
- la priorité;
- le module concerné;
- l'EPIC ou la user story liée;
- l'état de l'anomalie;
- la personne responsable du suivi dans l'équipe.

Proposition de sévérité :

| Sévérité | Description |
| --- | --- |
| Critique | Bloque un parcours important, crée un risque métier majeur ou permet une action interdite importante |
| Majeure | Fonction incorrecte mais contournement possible |
| Moyenne | Écart fonctionnel limité ou incohérence visible |
| Mineure | Problème cosmétique, libellé ambigu, affichage secondaire |

Proposition de priorité :

| Priorité | Description |
| --- | --- |
| Haute | À corriger rapidement avant une mise en production |
| Moyenne | À corriger dans une itération prochaine |
| Basse | Peut être corrigé plus tard sans risque important |

### 5. Gestion du cycle de vie des anomalies

Vous devez suivre les anomalies dans l'outil demandé en classe.

Pour chaque anomalie :

- vérifier qu'elle est reproductible;
- éviter les doublons;
- vérifier qu'il ne s'agit pas d'une mauvaise compréhension du cas de test;
- rattacher l'anomalie au test échoué;
- mettre à jour son état selon l'avancement;
- ajouter des commentaires si de nouvelles informations apparaissent.

### 6. Synthèse intermédiaire de la campagne

Vous devez produire une courte synthèse intermédiaire comprenant :

- nombre de cas exécutés;
- nombre de cas réussis;
- nombre de cas échoués;
- nombre de cas bloqués;
- anomalies détectées par sévérité;
- anomalies détectées par EPIC;
- premiers constats;
- risques principaux observés.

------

## Livrables — TP2

- Fiches d'anomalies complètes et tracées;
- Cas de tests et exécutions à jour;
- Liens entre anomalies et cas de tests;
- Synthèse intermédiaire de la campagne;
- Tableau de répartition des anomalies par sévérité, priorité et EPIC.

------

# TP3 — Synthèse finale de la campagne de tests et présentation orale

**Remise : date communiquée en classe**  
**Présentation orale : date communiquée en classe**  
**Pondération : 10 %**

------

## Objectifs du TP3

Ce travail vise à vous placer dans la situation d'un **testeur QA qui doit rendre compte des résultats d'une campagne de tests à des parties prenantes non techniques** : gestion de projet, direction, client ou responsable produit.

À la fin du TP3, vous devez être capables de :

- synthétiser les résultats d'une campagne;
- transformer des résultats détaillés en constats exploitables;
- présenter des risques qualité;
- formuler une recommandation de décision;
- communiquer clairement à un public non technique.

------

## Travail demandé — TP3

### 1. Rapport écrit de synthèse finale

Vous devez produire une **synthèse finale de la campagne de tests**, basée sur l'ensemble des travaux réalisés dans les TP1 et TP2.

La synthèse doit inclure minimalement les sections suivantes.

#### a) Contexte et périmètre

- rappel du contexte de Pedalio;
- objectifs de la campagne;
- périmètre fonctionnel couvert;
- fonctionnalités exclues ou partiellement testées;
- hypothèses;
- limites de l'exécution.

#### b) Méthodologie

- stratégie de test;
- sources utilisées;
- organisation de l'équipe;
- outils utilisés;
- environnement de test;
- données de test utilisées;
- critères d'entrée et de sortie.

#### c) Résultats globaux

- nombre total de cas de tests prévus;
- nombre total de cas exécutés;
- taux de réussite;
- taux d'échec;
- taux de blocage;
- nombre d'anomalies détectées;
- répartition des anomalies par sévérité;
- répartition des anomalies par priorité;
- répartition des anomalies par EPIC ou module.

#### d) Analyse et tendances

- types d'anomalies dominantes;
- modules ou fonctionnalités les plus à risque;
- anomalies critiques ou majeures à surveiller;
- qualité globale perçue;
- limites de la couverture de test.

#### e) Recommandations

- corrections prioritaires;
- tests complémentaires recommandés;
- zones à retester après correction;
- recommandation finale : go, go avec réserves ou no-go;
- justification de la recommandation.

Le rapport doit être **clair, structuré, factuel et orienté décision**.

### 2. Présentation orale

Vous devrez présenter à l'enseignant votre synthèse de campagne.

#### Modalités

- Présentation en équipe;
- Durée cible : 15 minutes par groupe;
- Support visuel obligatoire;
- Tous les membres de l'équipe doivent être capables de répondre aux questions.

#### Contenu attendu

- contexte et objectifs de la campagne;
- périmètre réellement couvert;
- faits saillants des résultats;
- indicateurs principaux;
- anomalies les plus importantes;
- risques qualité;
- recommandation finale;
- conclusion orientée décision.

La présentation doit être :

- claire et synthétique;
- adaptée à un public non technique;
- appuyée par des graphiques ou indicateurs pertinents;
- cohérente avec le rapport écrit;
- centrée sur les constats, pas sur une lecture exhaustive de tous les tests.

------

## Livrables — TP3

- Rapport écrit de synthèse finale de la campagne de tests;
- Support de présentation orale;
- Tableau final des indicateurs;
- Liste finale des anomalies;
- Recommandation finale argumentée.

------

## Règles générales de qualité attendues

Pour les trois TP :

- vos observations doivent être factuelles;
- vos captures doivent appuyer un constat précis;
- vos anomalies doivent être reproductibles;
- vos données de test doivent être traçables;
- vos résultats doivent être cohérents avec les cas exécutés;
- vos documents doivent être lisibles par une personne qui n'a pas participé à l'exécution.

Un bon travail de test ne consiste pas seulement à trouver des anomalies. Il consiste à fournir une information fiable permettant de prendre une décision sur la qualité du logiciel.
