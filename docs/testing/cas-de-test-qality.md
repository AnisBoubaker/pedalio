# Cas de test QAlity - Pedalio

Ce document reprend les cas de test manuels destines a etre importes dans Jira avec QAlity Plus.

Chaque cas contient une description, des preconditions et les etapes attendues dans le champ QAlity - Test Management.

Nombre de cas de test : 118
Nombre d etapes : 524

### PED-US-001-CT01 Creer un compte avec donnees valides - Scenario 1

User Story: Creer un compte avec donnees valides
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Creer un compte avec donnees valides" avec les ecrans et actions de l application produite.
Preconditions :
Aucune session ouverte. Une adresse email unique, non utilisee dans l application, est disponible pour le test.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir Pedalio et afficher l onglet Inscription. | Le formulaire Inscription est visible. |
| 2 | Remplir Nom affiche, Email unique, Mot de passe valide et Secteur principal. | Tous les champs obligatoires contiennent des valeurs valides. |
| 3 | Cliquer Creer mon compte. | Le compte est cree et le Tableau de bord s affiche. |
| 4 | Ouvrir Profil. | Le nom, l email et le secteur saisis sont visibles. |

### PED-US-001-CT02 Creer un compte avec donnees valides - Scenario 2

User Story: Creer un compte avec donnees valides
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Creer un compte avec donnees valides" avec les ecrans et actions de l application produite.
Preconditions :
Aucune session ouverte. Une adresse email unique, non utilisee dans l application, est disponible pour le test.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir Pedalio et afficher l onglet Inscription. | Le formulaire Inscription est visible. |
| 2 | Laisser un champ obligatoire vide ou saisir un email invalide. | Le formulaire contient une donnee invalide. |
| 3 | Cliquer Creer mon compte. | La creation est refusee avec une erreur de validation. |
| 4 | Corriger les donnees. | Le formulaire reste utilisable. |

### PED-US-002-CT01 Refuser un email deja utilise - Scenario 1

User Story: Refuser un email deja utilise
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Refuser un email deja utilise" avec les ecrans et actions de l application produite.
Preconditions :
Aucune session ouverte. Un compte existe deja avec un email connu.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir Pedalio et afficher l onglet Inscription. | Le formulaire Inscription est visible. |
| 2 | Saisir l email d un compte existant avec les autres champs valides. | Le formulaire est pret a etre soumis. |
| 3 | Cliquer Creer mon compte. | La creation est refusee et indique que cet email est deja utilise. |
| 4 | Verifier la navigation. | Aucune session membre n est ouverte. |

### PED-US-002-CT02 Refuser un email deja utilise - Scenario 2

User Story: Refuser un email deja utilise
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Refuser un email deja utilise" avec les ecrans et actions de l application produite.
Preconditions :
Aucune session ouverte. Un compte existe deja avec un email connu.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir Pedalio et afficher l onglet Inscription. | Le formulaire Inscription est visible. |
| 2 | Remplacer l email deja utilise par une adresse unique. | Le formulaire contient une adresse disponible. |
| 3 | Cliquer Creer mon compte. | La creation est acceptee. |
| 4 | Ouvrir Profil. | Le profil correspond au nouvel email. |

### PED-US-003-CT01 Se connecter - Scenario 1

User Story: Se connecter
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Se connecter" avec les ecrans et actions de l application produite.
Preconditions :
Aucune session ouverte. Un compte membre actif existe avec un email et un mot de passe connus.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir Pedalio et afficher l onglet Connexion. | Le formulaire Connexion est visible. |
| 2 | Saisir l email et le mot de passe valides du membre. | Les identifiants sont renseignes. |
| 3 | Cliquer Se connecter. | La session est ouverte et la navigation membre s affiche. |

### PED-US-003-CT02 Se connecter - Scenario 2

User Story: Se connecter
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Se connecter" avec les ecrans et actions de l application produite.
Preconditions :
Aucune session ouverte. Un compte membre actif existe avec un email et un mot de passe connus.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir Pedalio et afficher l onglet Connexion. | Le formulaire Connexion est visible. |
| 2 | Saisir un email inconnu ou un mot de passe incorrect. | Les identifiants sont invalides. |
| 3 | Cliquer Se connecter. | La connexion est refusee et l ecran d acces reste affiche. |

### PED-US-004-CT01 Se deconnecter - Scenario 1

User Story: Se deconnecter
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Se deconnecter" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe avec un email et un mot de passe connus.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Se deconnecter. | L ecran Connexion/Inscription s affiche. |
| 3 | Rafraichir la page. | Aucune session n est restauree. |

### PED-US-004-CT02 Se deconnecter - Scenario 2

User Story: Se deconnecter
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Se deconnecter" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe avec un email et un mot de passe connus.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter puis cliquer Se deconnecter. | La session est fermee. |
| 2 | Utiliser le bouton retour du navigateur. | Les donnees reservees ne sont pas affichees. |
| 3 | Rafraichir. | L utilisateur reste deconnecte. |

### PED-US-005-CT01 Consulter son profil - Scenario 1

User Story: Consulter son profil
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Consulter son profil" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe et peut se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Profil. | La page Profil membre s affiche. |
| 3 | Lire Informations personnelles. | Nom, email, telephone et secteur sont visibles. |
| 4 | Lire Droits du compte. | Role et statut sont visibles. |

### PED-US-005-CT02 Consulter son profil - Scenario 2

User Story: Consulter son profil
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Consulter son profil" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe et peut se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Aucune session n est ouverte. | L ecran Connexion/Inscription est affiche. |
| 2 | Tenter d acceder a une page membre. | L acces est refuse ou redirige. |
| 3 | Observer la navigation. | Les menus membres ne sont pas disponibles. |

### PED-US-006-CT01 Modifier son profil - Scenario 1

User Story: Modifier son profil
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Modifier son profil" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe et peut se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Profil. | Le formulaire Informations personnelles est visible. |
| 3 | Modifier telephone ou secteur. | Les nouvelles valeurs sont saisies. |
| 4 | Cliquer Enregistrer. | Un message confirme la mise a jour. |
| 5 | Rafraichir Profil. | Les nouvelles valeurs sont conservees. |

### PED-US-006-CT02 Modifier son profil - Scenario 2

User Story: Modifier son profil
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Modifier son profil" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe et peut se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Profil. | Le formulaire est visible. |
| 3 | Vider un champ obligatoire ou saisir un email invalide. | Le formulaire contient une erreur. |
| 4 | Cliquer Enregistrer. | La sauvegarde est refusee. |
| 5 | Verifier les donnees. | Les valeurs precedentes restent coherentes. |

### PED-US-007-CT01 Refuser un email de profil duplique - Scenario 1

User Story: Refuser un email de profil duplique
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Refuser un email de profil duplique" avec les ecrans et actions de l application produite.
Preconditions :
Deux comptes membres actifs existent afin de verifier l unicite de l email.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Profil. | Le formulaire profil est visible. |
| 3 | Remplacer l email par celui d un autre compte. | Le champ email contient une valeur deja utilisee. |
| 4 | Cliquer Enregistrer. | La mise a jour est refusee avec un message d unicite. |

### PED-US-007-CT02 Refuser un email de profil duplique - Scenario 2

User Story: Refuser un email de profil duplique
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Refuser un email de profil duplique" avec les ecrans et actions de l application produite.
Preconditions :
Deux comptes membres actifs existent afin de verifier l unicite de l email.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Profil. | Le formulaire profil est visible. |
| 3 | Saisir une adresse unique. | Le champ email contient une valeur disponible. |
| 4 | Cliquer Enregistrer. | La mise a jour est acceptee. |
| 5 | Se reconnecter avec le nouvel email. | La connexion fonctionne. |

### PED-US-008-CT01 Proteger l acces administrateur - Scenario 1

User Story: Proteger l acces administrateur
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Proteger l acces administrateur" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif et un compte membre standard actif existent.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte administrateur. | La navigation administrateur est disponible. |
| 2 | Cliquer Administration. | La page Administration s affiche. |
| 3 | Verifier la Vue d ensemble. | Les compteurs et sections administrateur sont visibles. |
| 4 | Verifier les listes. | Utilisateurs, velos et emprunts sont accessibles. |

### PED-US-008-CT02 Proteger l acces administrateur - Scenario 2

User Story: Proteger l acces administrateur
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Proteger l acces administrateur" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif et un compte membre standard actif existent.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un membre standard. | La navigation membre est affichee. |
| 2 | Observer la barre laterale. | Administration n est pas visible. |
| 3 | Tenter une route admin si applicable. | L acces est refuse. |

### PED-US-009-CT01 Bloquer les actions d un compte suspendu - Scenario 1

User Story: Bloquer les actions d un compte suspendu
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Bloquer les actions d un compte suspendu" avec les ecrans et actions de l application produite.
Preconditions :
Un compte suspendu existe. Un compte membre actif existe pour comparer le comportement.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte suspendu. | Le Tableau de bord indique que le compte est suspendu. |
| 2 | Ouvrir Mes velos et tenter d enregistrer un velo. | L action est refusee car le compte est suspendu. |
| 3 | Ouvrir Catalogue et tenter une demande. | L emprunt est bloque. |
| 4 | Ouvrir Profil. | Le profil reste consultable. |

### PED-US-009-CT02 Bloquer les actions d un compte suspendu - Scenario 2

User Story: Bloquer les actions d un compte suspendu
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Bloquer les actions d un compte suspendu" avec les ecrans et actions de l application produite.
Preconditions :
Un compte suspendu existe. Un compte membre actif existe pour comparer le comportement.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte actif. | Le Tableau de bord indique un compte actif. |
| 2 | Ouvrir Mes velos ou Catalogue. | Les actions normales sont disponibles selon les droits. |
| 3 | Comparer avec le compte suspendu. | Seul le compte suspendu est bloque. |

### PED-US-010-CT01 Ouvrir le formulaire de declaration de velo - Scenario 1

User Story: Ouvrir le formulaire de declaration de velo
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Ouvrir le formulaire de declaration de velo" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe et peut se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte proprietaire actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Le formulaire Declarer un velo est affiche. |
| 3 | Observer la liste Vos velos. | Les velos du proprietaire sont visibles s il en existe. |
| 4 | Rafraichir Mes velos. | Le formulaire Declarer un velo et la liste Vos velos restent accessibles. |

### PED-US-010-CT02 Ouvrir le formulaire de declaration de velo - Scenario 2

User Story: Ouvrir le formulaire de declaration de velo
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Ouvrir le formulaire de declaration de velo" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe et peut se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte suspendu. | Le Tableau de bord affiche le statut du compte. |
| 2 | Cliquer Mes velos. | Le formulaire Declarer un velo est absent, desactive ou bloque. |
| 3 | Tenter d enregistrer un nouveau velo si le formulaire est visible. | L enregistrement est refuse. |
| 4 | Se connecter avec un compte proprietaire actif. | Le formulaire Declarer un velo est disponible pour un compte autorise. |

### PED-US-011-CT01 Enregistrer un velo valide - Scenario 1

User Story: Enregistrer un velo valide
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Enregistrer un velo valide" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe et peut se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte proprietaire actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Le formulaire Declarer un velo est affiche. |
| 3 | Remplir les champs obligatoires du velo. | Les donnees saisies sont valides. |
| 4 | Cliquer Enregistrer le velo. | Le velo apparait dans Vos velos avec le statut Brouillon. |
| 5 | Rafraichir Mes velos. | Le velo cree reste visible dans Vos velos avec le statut Brouillon. |

### PED-US-011-CT02 Enregistrer un velo valide - Scenario 2

User Story: Enregistrer un velo valide
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Enregistrer un velo valide" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe et peut se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte proprietaire actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Le formulaire Declarer un velo est affiche. |
| 3 | Laisser le nom du velo vide et choisir un type valide. | Le formulaire est incomplet. |
| 4 | Cliquer Enregistrer le velo. | Le velo n est pas cree. |
| 5 | Verifier la liste Vos velos. | Aucun nouveau velo sans nom n apparait. |

### PED-US-012-CT01 Modifier un velo proprietaire - Scenario 1

User Story: Modifier un velo proprietaire
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Modifier un velo proprietaire" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec au moins un velo enregistre.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | La liste Vos velos est visible. |
| 3 | Cliquer Modifier sur un velo proprietaire. | Le formulaire est pre-rempli. |
| 4 | Changer une description ou un equipement puis enregistrer. | Le message Velo mis a jour est affiche. |
| 5 | Rouvrir Mes velos et selectionner le velo modifie. | La description ou l equipement modifie est toujours affiche. |

### PED-US-012-CT02 Modifier un velo proprietaire - Scenario 2

User Story: Modifier un velo proprietaire
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Modifier un velo proprietaire" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec au moins un velo enregistre.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire d un velo existant. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos puis Modifier sur un velo. | Le formulaire est pre-rempli. |
| 3 | Effacer le nom du velo ou saisir une valeur obligatoire vide. | Le formulaire contient une erreur. |
| 4 | Cliquer Enregistrer. | La modification est refusee. |
| 5 | Rouvrir le velo dans Mes velos. | Les anciennes informations valides sont conservees. |

### PED-US-013-CT01 Publier un velo complet - Scenario 1

User Story: Publier un velo complet
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Publier un velo complet" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo complet non publie.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Le velo complet non publie est visible. |
| 3 | Verifier que point de retrait et consignes sont renseignes. | Le bouton Publier est disponible. |
| 4 | Cliquer Publier. | Le statut passe Disponible. |
| 5 | Se connecter avec un autre membre et ouvrir Catalogue. | Le velo publie est visible. |

### PED-US-013-CT02 Publier un velo complet - Scenario 2

User Story: Publier un velo complet
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Publier un velo complet" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo complet non publie.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire d un velo incomplet. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Le velo incomplet est visible. |
| 3 | Laisser le point de retrait ou les consignes de retrait vides. | Les informations requises pour publier sont absentes. |
| 4 | Cliquer Publier si l action est disponible. | La publication est refusee ou le bouton reste desactive. |
| 5 | Verifier le statut du velo. | Le velo reste Brouillon ou non publie. |

### PED-US-014-CT01 Retirer un velo du partage - Scenario 1

User Story: Retirer un velo du partage
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Retirer un velo du partage" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo disponible. Un velo emprunte existe pour le cas de refus.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Un velo disponible est visible. |
| 3 | Cliquer Retirer. | Le velo passe Retire. |
| 4 | Ouvrir Catalogue avec un autre membre. | Le velo retire n est plus propose. |
| 5 | Revenir dans Mes velos avec le proprietaire. | Le velo retire reste visible au proprietaire avec le statut Retire. |

### PED-US-014-CT02 Retirer un velo du partage - Scenario 2

User Story: Retirer un velo du partage
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Retirer un velo du partage" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo disponible. Un velo emprunte existe pour le cas de refus.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire d un velo deja emprunte. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Le velo apparait avec le statut Emprunte. |
| 3 | Chercher l action Retirer sur ce velo. | L action est absente ou desactivee pour un velo emprunte. |
| 4 | Ouvrir Emprunts. | L emprunt actif est toujours conserve. |
| 5 | Se connecter avec l emprunteur. | L emprunt reste actif du cote emprunteur. |

### PED-US-015-CT01 Mettre un velo en maintenance - Scenario 1

User Story: Mettre un velo en maintenance
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Mettre un velo en maintenance" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo disponible. Un autre velo non disponible existe pour le cas de refus.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Un velo disponible est visible. |
| 3 | Cliquer Maintenance. | Le velo passe Maintenance. |
| 4 | Ouvrir Catalogue avec un autre membre. | Le velo en maintenance n est plus propose. |
| 5 | Revenir dans Mes velos avec le proprietaire. | Le velo reste visible au proprietaire avec le statut Maintenance. |

### PED-US-015-CT02 Mettre un velo en maintenance - Scenario 2

User Story: Mettre un velo en maintenance
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Mettre un velo en maintenance" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo disponible. Un autre velo non disponible existe pour le cas de refus.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire d un velo deja emprunte. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Le velo apparait avec le statut Emprunte. |
| 3 | Tenter de passer le velo en Maintenance. | Le changement est refuse ou l action n est pas proposee pendant l emprunt. |
| 4 | Verifier Emprunts. | L emprunt actif n est pas interrompu. |
| 5 | Verifier Mes velos. | Le velo conserve un statut coherent. |

### PED-US-016-CT01 Remettre un velo disponible apres maintenance - Scenario 1

User Story: Remettre un velo disponible apres maintenance
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Remettre un velo disponible apres maintenance" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo en maintenance dont la fiche est complete.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Un velo en maintenance est visible. |
| 3 | Cliquer Disponible. | Le velo repasse Disponible. |
| 4 | Ouvrir Catalogue avec un autre membre. | Le velo est a nouveau propose. |
| 5 | Revenir dans Mes velos avec le proprietaire. | Le velo reste visible au proprietaire avec le statut Disponible. |

### PED-US-016-CT02 Remettre un velo disponible apres maintenance - Scenario 2

User Story: Remettre un velo disponible apres maintenance
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Remettre un velo disponible apres maintenance" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo en maintenance dont la fiche est complete.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire d un velo retire ou brouillon. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Le velo n est pas en Maintenance. |
| 3 | Chercher l action Disponible sur ce velo. | L action n est pas proposee pour ce statut. |
| 4 | Tenter de publier le velo sans les informations requises. | La publication est refusee si le velo est incomplet. |
| 5 | Verifier le statut du velo. | Le statut initial reste conserve. |

### PED-US-017-CT01 Afficher le catalogue des velos disponibles - Scenario 1

User Story: Afficher le catalogue des velos disponibles
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Afficher le catalogue des velos disponibles" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Au moins un autre membre a publie un velo disponible.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | La liste des velos disponibles est affichee. |
| 3 | Verifier les cartes de velos. | Les velos disponibles appartenant a d autres membres sont visibles. |
| 4 | Selectionner un velo. | La fiche velo s affiche. |

### PED-US-017-CT02 Afficher le catalogue des velos disponibles - Scenario 2

User Story: Afficher le catalogue des velos disponibles
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Afficher le catalogue des velos disponibles" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Au moins un autre membre a publie un velo disponible.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | La liste des velos disponibles est affichee. |
| 3 | Verifier qu un velo retire, en maintenance ou emprunte n apparait pas. | Seuls les velos disponibles et empruntables sont listes. |
| 4 | Se connecter avec le proprietaire d un velo disponible. | Son propre velo disponible n est pas propose comme empruntable dans son catalogue. |

### PED-US-018-CT01 Afficher un catalogue vide - Scenario 1

User Story: Afficher un catalogue vide
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Afficher un catalogue vide" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Les donnees permettent d appliquer un filtre catalogue sans resultat.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | Les filtres sont visibles. |
| 3 | Choisir une combinaison de filtres sans resultat. | La liste affiche Aucun velo disponible ne correspond aux criteres. |
| 4 | Cliquer Reinitialiser. | La liste revient a son etat initial. |

### PED-US-018-CT02 Afficher un catalogue vide - Scenario 2

User Story: Afficher un catalogue vide
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Afficher un catalogue vide" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Les donnees permettent d appliquer un filtre catalogue sans resultat.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | Les filtres du catalogue sont visibles. |
| 3 | Saisir un mot-cle ou choisir des filtres qui ne correspondent a aucun velo. | La liste affiche Aucun velo disponible ne correspond aux criteres. |
| 4 | Cliquer Reinitialiser. | Les filtres sont effaces et le catalogue revient a son etat initial. |

### PED-US-019-CT01 Filtrer les velos - Scenario 1

User Story: Filtrer les velos
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Filtrer les velos" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Au moins un velo disponible correspond a un filtre connu.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | Les filtres sont visibles. |
| 3 | Choisir un secteur ou type correspondant a un velo disponible. | Le filtre est selectionne. |
| 4 | Cliquer Filtrer. | La liste ne contient que les velos correspondants. |
| 5 | Ajouter un filtre incompatible. | La liste devient vide si aucun velo ne correspond. |

### PED-US-019-CT02 Filtrer les velos - Scenario 2

User Story: Filtrer les velos
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Filtrer les velos" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Au moins un velo disponible correspond a un filtre connu.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | Les filtres Secteur et Type sont visibles. |
| 3 | Choisir un secteur et un type incompatibles. | Les filtres sont appliques ensemble. |
| 4 | Cliquer Filtrer. | La liste devient vide ou ne contient que les velos respectant tous les criteres. |
| 5 | Cliquer Reinitialiser. | La liste n est plus restreinte par les filtres incompatibles. |

### PED-US-020-CT01 Reinitialiser les filtres du catalogue - Scenario 1

User Story: Reinitialiser les filtres du catalogue
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Reinitialiser les filtres du catalogue" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe et des filtres catalogue peuvent etre appliques.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | Les filtres sont visibles. |
| 3 | Appliquer un filtre. | La liste est restreinte. |
| 4 | Cliquer Reinitialiser. | Les filtres reviennent a Tous. |
| 5 | Observer la fiche velo. | La selection precedente est effacee. |

### PED-US-020-CT02 Reinitialiser les filtres du catalogue - Scenario 2

User Story: Reinitialiser les filtres du catalogue
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Reinitialiser les filtres du catalogue" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe et des filtres catalogue peuvent etre appliques.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | Les filtres du catalogue sont visibles. |
| 3 | Appliquer un filtre puis selectionner un velo. | La fiche du velo selectionne s affiche. |
| 4 | Cliquer Reinitialiser. | Les filtres reviennent a Tous et la selection est effacee. |
| 5 | Verifier les champs de filtre. | Aucune ancienne valeur de filtre ne reste active. |

### PED-US-021-CT01 Consulter une fiche velo - Scenario 1

User Story: Consulter une fiche velo
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Consulter une fiche velo" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Au moins un velo disponible appartenant a un autre membre existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | La liste des velos disponibles est affichee. |
| 3 | Cliquer un velo. | La Fiche velo est affichee. |
| 4 | Lire les informations. | Photo, proprietaire, point de retrait et conditions sont visibles. |

### PED-US-021-CT02 Consulter une fiche velo - Scenario 2

User Story: Consulter une fiche velo
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Consulter une fiche velo" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Au moins un velo disponible appartenant a un autre membre existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | La liste des velos disponibles est affichee. |
| 3 | Selectionner un filtre qui masque tous les velos. | Aucune carte de velo n est visible. |
| 4 | Verifier la zone de fiche velo. | Aucune fiche detaillee obsolete ne reste affichee pour un velo non liste. |

### PED-US-022-CT01 Afficher l action d emprunt selon eligibilite - Scenario 1

User Story: Afficher l action d emprunt selon eligibilite
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Afficher l action d emprunt selon eligibilite" avec les ecrans et actions de l application produite.
Preconditions :
Deux comptes membres existent: un membre admissible a l emprunt et un membre non admissible.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | La liste est visible. |
| 3 | Selectionner un velo avec un compte admissible. | Verifier l admissibilite et Demander ce velo sont disponibles. |
| 4 | Repeter avec un compte non admissible. | Le bouton de demande est bloque par l explication d eligibilite. |

### PED-US-022-CT02 Afficher l action d emprunt selon eligibilite - Scenario 2

User Story: Afficher l action d emprunt selon eligibilite
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Afficher l action d emprunt selon eligibilite" avec les ecrans et actions de l application produite.
Preconditions :
Deux comptes membres existent: un membre admissible a l emprunt et un membre non admissible.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte non admissible sans velo disponible ni abonnement actif. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue et selectionner un velo disponible. | La fiche velo s affiche. |
| 3 | Lire la zone d admissibilite. | L explication indique pourquoi la demande d emprunt est bloquee. |
| 4 | Tenter de cliquer Demander ce velo si le bouton est visible. | Aucune demande d emprunt n est creee. |

### PED-US-023-CT01 Reverifier la disponibilite avant emprunt - Scenario 1

User Story: Reverifier la disponibilite avant emprunt
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Reverifier la disponibilite avant emprunt" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre admissible existe. Un velo disponible appartenant a un autre membre existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte emprunteur admissible. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Catalogue. | La liste est visible. |
| 3 | Selectionner un velo puis cliquer Verifier l admissibilite. | Un message confirme disponibilite et admissibilite. |
| 4 | Rendre le velo indisponible avec le proprietaire. | Le statut du velo change. |
| 5 | Relancer la verification. | La demande est refusee car le velo n est plus disponible. |

### PED-US-023-CT02 Reverifier la disponibilite avant emprunt - Scenario 2

User Story: Reverifier la disponibilite avant emprunt
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Reverifier la disponibilite avant emprunt" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre admissible existe. Un velo disponible appartenant a un autre membre existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un emprunteur admissible. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue et selectionner un velo disponible. | La fiche velo affiche l action de verification. |
| 3 | Avec le proprietaire, retirer ce velo du partage avant la demande. | Le velo n est plus disponible. |
| 4 | Revenir au compte emprunteur et cliquer Verifier l admissibilite ou Demander ce velo. | La demande est refusee car la disponibilite a change. |
| 5 | Verifier Emprunts. | Aucune nouvelle demande n est creee pour ce velo. |

### PED-US-024-CT01 Calculer l eligibilite gratuite - Scenario 1

User Story: Calculer l eligibilite gratuite
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Calculer l eligibilite gratuite" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec au moins un velo disponible.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite. | La section Votre admissibilite est visible. |
| 3 | Verifier le nombre de velos disponibles. | Le compteur affiche au moins un velo disponible. |
| 4 | Lire le resultat. | Emprunt autorise indique Oui grace aux velos disponibles. |

### PED-US-024-CT02 Calculer l eligibilite gratuite - Scenario 2

User Story: Calculer l eligibilite gratuite
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Calculer l eligibilite gratuite" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec au moins un velo disponible.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre sans velo disponible et sans abonnement actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite. | La section Votre admissibilite est visible. |
| 3 | Lire le compteur de velos disponibles du membre. | Le compteur indique zero velo disponible. |
| 4 | Lire le resultat Emprunt autorise. | Le resultat indique Non et explique comment devenir admissible. |

### PED-US-025-CT01 Afficher l explication d eligibilite - Scenario 1

User Story: Afficher l explication d eligibilite
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Afficher l explication d eligibilite" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre admissible et un compte membre non admissible existent.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite. | La section Votre admissibilite est visible. |
| 3 | Lire l explication. | Le texte indique si l acces vient d un velo disponible ou d un abonnement. |
| 4 | Comparer avec un compte non admissible. | L explication indique quoi faire pour devenir admissible. |

### PED-US-025-CT02 Afficher l explication d eligibilite - Scenario 2

User Story: Afficher l explication d eligibilite
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Afficher l explication d eligibilite" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre admissible et un compte membre non admissible existent.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre sans admissibilite. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite. | La section Votre admissibilite est visible. |
| 3 | Lire l explication d admissibilite. | Le texte explique que l acces necessite un velo disponible ou un abonnement actif. |
| 4 | Publier un velo ou activer un abonnement avec un autre compte de comparaison. | L explication change selon le mode d admissibilite. |

### PED-US-026-CT01 Bloquer un non preteur sans abonnement - Scenario 1

User Story: Bloquer un non preteur sans abonnement
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Bloquer un non preteur sans abonnement" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre sans velo disponible et sans abonnement actif existe. Un velo disponible appartenant a un autre membre existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre non admissible. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue avec un membre non admissible. | Un velo disponible peut etre consulte. |
| 3 | Selectionner un velo. | La fiche affiche l explication de blocage. |
| 4 | Tenter Demander ce velo. | La demande est refusee. |
| 5 | Activer un abonnement ou publier un velo. | L admissibilite peut ensuite changer. |

### PED-US-026-CT02 Bloquer un non preteur sans abonnement - Scenario 2

User Story: Bloquer un non preteur sans abonnement
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Bloquer un non preteur sans abonnement" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre sans velo disponible et sans abonnement actif existe. Un velo disponible appartenant a un autre membre existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre sans velo disponible ni abonnement actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue et selectionner un velo disponible appartenant a un autre membre. | La fiche velo s affiche. |
| 3 | Tenter Demander ce velo. | La demande est refusee parce que le membre n est pas admissible. |
| 4 | Ouvrir Eligibilite. | La page explique qu il faut rendre un velo disponible ou souscrire un abonnement. |

### PED-US-027-CT01 Souscrire un abonnement simule - Scenario 1

User Story: Souscrire un abonnement simule
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Souscrire un abonnement simule" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif sans abonnement actif existe. Utiliser uniquement des donnees de carte fictives.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre sans abonnement actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite. | Le bloc Abonnement est visible. |
| 3 | Lire l avertissement du formulaire de paiement fictif. | Le texte indique de ne jamais saisir une vraie carte. |
| 4 | Remplir nom, numero de carte fictif valide, expiration future et CCV. | Tous les champs de paiement sont remplis. |
| 5 | Cliquer Autoriser le paiement. | L abonnement est active sauf refus bancaire aleatoire de 5%. |

### PED-US-027-CT02 Souscrire un abonnement simule - Scenario 2

User Story: Souscrire un abonnement simule
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Souscrire un abonnement simule" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif sans abonnement actif existe. Utiliser uniquement des donnees de carte fictives.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre sans abonnement actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite. | Le formulaire de paiement fictif est visible. |
| 3 | Saisir un numero de carte fictif invalide avec une expiration future et un CCV. | Les champs sont remplis mais le numero echoue la validation. |
| 4 | Cliquer Autoriser le paiement. | Le paiement est refuse et l abonnement n est pas active. |
| 5 | Remplacer par un numero fictif valide et recommencer. | Le paiement peut etre accepte sauf refus bancaire aleatoire. |

### PED-US-028-CT01 Gerer un paiement refuse - Scenario 1

User Story: Gerer un paiement refuse
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Gerer un paiement refuse" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Utiliser uniquement des donnees de carte fictives.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre sans abonnement actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite. | Le formulaire de paiement fictif est visible. |
| 3 | Saisir une carte invalide ou une date expiree. | La donnee invalide est presente. |
| 4 | Cliquer Autoriser le paiement. | Le paiement est refuse avec une erreur de validation. |
| 5 | Soumettre une carte valide si necessaire. | Un refus bancaire aleatoire peut afficher le message institution bancaire. |

### PED-US-028-CT02 Gerer un paiement refuse - Scenario 2

User Story: Gerer un paiement refuse
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Gerer un paiement refuse" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Utiliser uniquement des donnees de carte fictives.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre sans abonnement actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite. | Le formulaire de paiement fictif est visible. |
| 3 | Saisir une carte fictive valide mais une date d expiration passee. | Les champs de paiement sont remplis avec une date invalide. |
| 4 | Cliquer Autoriser le paiement. | Le paiement est refuse et l abonnement n est pas active. |
| 5 | Corriger avec une expiration future. | Le paiement peut etre retente avec des donnees valides. |

### PED-US-029-CT01 Expirer un abonnement - Scenario 1

User Story: Expirer un abonnement
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Expirer un abonnement" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre avec abonnement actif existe. Cette verification peut etre realisee via l endpoint local POST /api/subscription/expire.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre ayant un abonnement expire. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite avec un abonnement actif. | Le statut Actif est visible. |
| 3 | Appeler POST /api/subscription/expire pour la session du membre. | L abonnement passe Expire. |
| 4 | Recharger Eligibilite. | L admissibilite est recalculee. |
| 5 | Verifier le cas d un preteur. | Un velo disponible peut maintenir l admissibilite gratuite. |

### PED-US-029-CT02 Expirer un abonnement - Scenario 2

User Story: Expirer un abonnement
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Expirer un abonnement" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre avec abonnement actif existe. Cette verification peut etre realisee via l endpoint local POST /api/subscription/expire.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte dont l abonnement est expire. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite. | L abonnement n accorde plus l admissibilite. |
| 3 | Ouvrir Catalogue et selectionner un velo disponible. | La fiche velo indique que le compte n est pas admissible si aucun velo disponible ne compense. |
| 4 | Tenter Demander ce velo. | Aucune demande d emprunt n est creee avec l abonnement expire. |

### PED-US-030-CT01 Renouveler un abonnement expire - Scenario 1

User Story: Renouveler un abonnement expire
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Renouveler un abonnement expire" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre avec abonnement expire existe. Utiliser uniquement des donnees de carte fictives.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre ayant un abonnement expire. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite avec un abonnement expire. | Le statut Expire est visible. |
| 3 | Remplir le formulaire de paiement fictif avec une carte valide. | Les champs sont valides. |
| 4 | Cliquer Autoriser le paiement. | Un nouvel abonnement actif est cree si le paiement est autorise. |
| 5 | Essayer une carte invalide. | L abonnement expire n est pas remplace. |

### PED-US-030-CT02 Renouveler un abonnement expire - Scenario 2

User Story: Renouveler un abonnement expire
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Renouveler un abonnement expire" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre avec abonnement expire existe. Utiliser uniquement des donnees de carte fictives.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte dont l abonnement est expire. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Eligibilite. | Le formulaire de paiement fictif de renouvellement est visible. |
| 3 | Saisir un numero de carte fictif invalide ou une expiration passee. | Les informations de paiement sont invalides. |
| 4 | Cliquer Autoriser le paiement. | Le renouvellement est refuse et l abonnement reste expire. |
| 5 | Verifier l admissibilite. | L emprunt n est pas autorise par l abonnement. |

### PED-US-031-CT01 Creer une demande d emprunt - Scenario 1

User Story: Creer une demande d emprunt
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Creer une demande d emprunt" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo disponible. Un compte emprunteur actif admissible existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le compte emprunteur admissible. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue et selectionner le velo disponible du proprietaire. | La fiche du velo affiche l action Demander ce velo. |
| 3 | Cliquer Demander ce velo. | La demande est creee et la page Emprunts s affiche. |
| 4 | Verifier dans Emprunts que la demande apparait pour l emprunteur. | Le velo est visible avec le statut En attente. |
| 5 | Se deconnecter puis se connecter avec le compte proprietaire du velo. | Le Tableau de bord membre du proprietaire est affiche. |
| 6 | Ouvrir Emprunts et verifier la meme demande. | La demande apparait avec le nom de l emprunteur, le velo concerne et le statut En attente. |

### PED-US-031-CT02 Creer une demande d emprunt - Scenario 2

User Story: Creer une demande d emprunt
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Creer une demande d emprunt" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo disponible. Un compte emprunteur actif admissible existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un emprunteur non admissible. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue et selectionner un velo disponible. | La fiche velo s affiche avec l explication d admissibilite. |
| 3 | Tenter Demander ce velo. | La demande est refusee ou le bouton n est pas disponible. |
| 4 | Ouvrir Emprunts. | Aucune nouvelle demande En attente n apparait. |

### PED-US-032-CT01 Annuler une demande non active - Scenario 1

User Story: Annuler une demande non active
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Annuler une demande non active" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre existe avec une demande d emprunt en attente.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le compte emprunteur. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | Une demande En attente est visible. |
| 3 | Cliquer Annuler la demande. | La demande passe Annulee. |
| 4 | Se deconnecter puis se reconnecter avec le meme emprunteur. | La demande annulee reste Annulee et aucun emprunt actif n est cree. |

### PED-US-032-CT02 Annuler une demande non active - Scenario 2

User Story: Annuler une demande non active
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Annuler une demande non active" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre existe avec une demande d emprunt en attente.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le compte emprunteur ayant un emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | L emprunt actif est visible. |
| 3 | Chercher l action Annuler la demande sur cet emprunt actif. | L action n est pas disponible pour un emprunt actif. |
| 4 | Verifier le statut de l emprunt. | Le statut reste Actif. |

### PED-US-033-CT01 Activer un emprunt - Scenario 1

User Story: Activer un emprunt
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Activer un emprunt" avec les ecrans et actions de l application produite.
Preconditions :
Un proprietaire actif existe avec une demande d emprunt en attente sur un de ses velos. L emprunteur de cette demande peut aussi se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le compte proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts et reperer la demande En attente. | La demande sur le velo du proprietaire est visible. |
| 3 | Cliquer Activer l emprunt. | L emprunt passe au statut Actif. |
| 4 | Ouvrir Mes velos et verifier le velo concerne. | Le velo passe au statut Emprunte. |
| 5 | Se deconnecter puis se connecter avec le compte emprunteur de la demande. | Le Tableau de bord membre de l emprunteur est affiche. |
| 6 | Ouvrir Emprunts et verifier le meme emprunt. | Le meme velo apparait avec le statut Actif du cote emprunteur. |

### PED-US-033-CT02 Activer un emprunt - Scenario 2

User Story: Activer un emprunt
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Activer un emprunt" avec les ecrans et actions de l application produite.
Preconditions :
Un proprietaire actif existe avec une demande d emprunt en attente sur un de ses velos. L emprunteur de cette demande peut aussi se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte qui n est pas proprietaire du velo demande. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | La demande concernant le velo d un autre proprietaire n est pas activable. |
| 3 | Tenter d activer la demande si une action est visible. | L activation est refusee. |
| 4 | Se connecter avec le vrai proprietaire. | L action Activer est visible uniquement pour le proprietaire du velo. |

### PED-US-034-CT01 Bloquer l emprunt de son propre velo - Scenario 1

User Story: Bloquer l emprunt de son propre velo
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Bloquer l emprunt de son propre velo" avec les ecrans et actions de l application produite.
Preconditions :
Un proprietaire actif existe avec au moins un de ses velos disponibles.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Mes velos avec le proprietaire. | Un velo disponible du proprietaire existe. |
| 3 | Ouvrir Catalogue avec le meme compte. | Le velo du proprietaire n est pas liste comme empruntable. |
| 4 | Tenter un acces direct a la fiche si possible. | La demande de son propre velo est refusee. |

### PED-US-034-CT02 Bloquer l emprunt de son propre velo - Scenario 2

User Story: Bloquer l emprunt de son propre velo
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Bloquer l emprunt de son propre velo" avec les ecrans et actions de l application produite.
Preconditions :
Un proprietaire actif existe avec au moins un de ses velos disponibles.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire d un velo disponible. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue. | Le velo du compte connecte n est pas propose comme empruntable. |
| 3 | Tenter d atteindre la fiche du velo par selection ou URL directe si possible. | La fiche ne permet pas de demander son propre velo. |
| 4 | Ouvrir Emprunts. | Aucune demande d emprunt n est creee pour son propre velo. |

### PED-US-035-CT01 Bloquer un nouvel emprunt incompatible - Scenario 1

User Story: Bloquer un nouvel emprunt incompatible
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Bloquer un nouvel emprunt incompatible" avec les ecrans et actions de l application produite.
Preconditions :
Un compte emprunteur existe avec un emprunt actif. Un autre velo disponible appartenant a un autre proprietaire existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec l emprunteur ayant deja un emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue avec un membre ayant deja un emprunt actif. | Un autre velo disponible est visible. |
| 3 | Selectionner ce velo. | La fiche velo s affiche. |
| 4 | Tenter Demander ce velo. | La demande est refusee car un emprunt actif existe deja. |

### PED-US-035-CT02 Bloquer un nouvel emprunt incompatible - Scenario 2

User Story: Bloquer un nouvel emprunt incompatible
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Bloquer un nouvel emprunt incompatible" avec les ecrans et actions de l application produite.
Preconditions :
Un compte emprunteur existe avec un emprunt actif. Un autre velo disponible appartenant a un autre proprietaire existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un emprunteur ayant deja un emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue et selectionner un autre velo disponible. | La fiche velo s affiche. |
| 3 | Cliquer Demander ce velo. | La demande est refusee car un emprunt actif existe deja. |
| 4 | Ouvrir Emprunts. | Seul l emprunt actif initial est present. |

### PED-US-036-CT01 Restituer un velo - Scenario 1

User Story: Restituer un velo
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Restituer un velo" avec les ecrans et actions de l application produite.
Preconditions :
Un emprunt actif existe entre un proprietaire et un emprunteur. Les deux comptes peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le compte emprunteur de l emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts et reperer l emprunt Actif. | L emprunt du velo concerne est visible. |
| 3 | Dans Etat au retour, choisir Conforme et ajouter une note de retour si necessaire. | L etat de retour est renseigne. |
| 4 | Cliquer Enregistrer le retour. | L emprunt passe Termine du cote emprunteur. |
| 5 | Se deconnecter puis se connecter avec le compte proprietaire du velo. | Le Tableau de bord membre du proprietaire est affiche. |
| 6 | Ouvrir Emprunts puis Mes velos. | L emprunt est Termine pour le proprietaire et le velo est de nouveau Disponible. |

### PED-US-036-CT02 Restituer un velo - Scenario 2

User Story: Restituer un velo
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Restituer un velo" avec les ecrans et actions de l application produite.
Preconditions :
Un emprunt actif existe entre un proprietaire et un emprunteur. Les deux comptes peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire d un emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | L emprunt actif sur son velo est visible. |
| 3 | Chercher l action Enregistrer le retour sur cet emprunt cote proprietaire. | L action de retour n est pas disponible pour le proprietaire. |
| 4 | Verifier le statut de l emprunt. | L emprunt reste Actif tant que l emprunteur n enregistre pas le retour. |

### PED-US-037-CT01 Restituer avec incident ouvert - Scenario 1

User Story: Restituer avec incident ouvert
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Restituer avec incident ouvert" avec les ecrans et actions de l application produite.
Preconditions :
Un emprunt actif existe entre un proprietaire et un emprunteur. Les deux comptes peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le compte emprunteur de l emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts et reperer l emprunt Actif. | L emprunt du velo concerne est visible. |
| 3 | Choisir un Etat au retour indiquant un probleme. | L etat de retour est renseigne. |
| 4 | Renseigner Incident au retour avec une description claire. | La description de l incident est presente. |
| 5 | Cliquer Enregistrer le retour. | L emprunt passe Termine et un incident est ouvert. |
| 6 | Se connecter avec le proprietaire ou un administrateur et verifier le velo concerne. | L incident est visible et le velo passe Maintenance. |

### PED-US-037-CT02 Restituer avec incident ouvert - Scenario 2

User Story: Restituer avec incident ouvert
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Restituer avec incident ouvert" avec les ecrans et actions de l application produite.
Preconditions :
Un emprunt actif existe entre un proprietaire et un emprunteur. Les deux comptes peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec l emprunteur d un emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | L emprunt actif est visible. |
| 3 | Choisir un etat de retour problematique mais laisser Incident au retour vide. | La description de l incident est absente. |
| 4 | Cliquer Enregistrer le retour. | Le retour avec incident vide est refuse ou aucun incident ouvert n est cree. |
| 5 | Verifier l emprunt. | Le statut reste coherent et le velo n est pas place en maintenance sans description. |

### PED-US-038-CT01 Consulter son historique d emprunts - Scenario 1

User Story: Consulter son historique d emprunts
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Consulter son historique d emprunts" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre existe avec au moins un emprunt actif ou termine.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre ayant des emprunts. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | La liste Suivi des emprunts est visible. |
| 3 | Reperer les lignes du membre. | Les emprunts actifs, en attente ou termines du membre sont affiches. |
| 4 | Lire les details. | Statut, proprietaire et dates sont visibles. |

### PED-US-038-CT02 Consulter son historique d emprunts - Scenario 2

User Story: Consulter son historique d emprunts
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Consulter son historique d emprunts" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre existe avec au moins un emprunt actif ou termine.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre sans emprunt. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | La liste de suivi des emprunts est vide ou indique aucun emprunt. |
| 3 | Se connecter avec un autre compte ayant des emprunts. | Ce compte voit seulement ses propres emprunts. |
| 4 | Revenir au premier compte. | Les emprunts de l autre compte ne sont pas visibles. |

### PED-US-039-CT01 Consulter l historique de pret de ses velos - Scenario 1

User Story: Consulter l historique de pret de ses velos
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Consulter l historique de pret de ses velos" avec les ecrans et actions de l application produite.
Preconditions :
Un proprietaire actif existe avec au moins un emprunt lie a un de ses velos. L emprunteur concerne peut aussi se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | Les emprunts lies a ses velos sont visibles. |
| 3 | Lire les lignes proprietaire. | Le nom de l emprunteur, le velo et le statut de chaque emprunt sont affiches. |
| 4 | Se deconnecter puis se connecter avec l emprunteur concerne. | Le Tableau de bord membre de l emprunteur est affiche. |
| 5 | Ouvrir Emprunts et comparer le meme emprunt. | Le statut de l emprunt est coherent entre le compte proprietaire et le compte emprunteur. |
| 6 | Verifier un autre compte proprietaire. | Les emprunts non lies ne sont pas visibles. |

### PED-US-039-CT02 Consulter l historique de pret de ses velos - Scenario 2

User Story: Consulter l historique de pret de ses velos
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Consulter l historique de pret de ses velos" avec les ecrans et actions de l application produite.
Preconditions :
Un proprietaire actif existe avec au moins un emprunt lie a un de ses velos. L emprunteur concerne peut aussi se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un proprietaire sans emprunt sur ses velos. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | Aucun historique de pret n est affiche pour ses velos. |
| 3 | Se connecter avec un autre proprietaire ayant un pret. | L historique de cet autre proprietaire est visible seulement pour lui. |
| 4 | Revenir au premier proprietaire. | Les emprunts non lies a ses velos ne sont pas visibles. |

### PED-US-040-CT01 Signaler un probleme sur un velo - Scenario 1

User Story: Signaler un probleme sur un velo
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Signaler un probleme sur un velo" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Un velo disponible appartenant a un autre membre existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue. | Un velo disponible est visible. |
| 3 | Selectionner le velo. | La fiche affiche Signaler un probleme. |
| 4 | Saisir une description. | La description est renseignee. |
| 5 | Cliquer Transmettre le signalement. | L incident est cree et la page Incidents s affiche. |

### PED-US-040-CT02 Signaler un probleme sur un velo - Scenario 2

User Story: Signaler un probleme sur un velo
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Signaler un probleme sur un velo" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Un velo disponible appartenant a un autre membre existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue et selectionner un velo disponible. | La fiche affiche le formulaire Signaler un probleme. |
| 3 | Laisser la description du probleme vide. | Le signalement ne contient pas de detail. |
| 4 | Cliquer Transmettre le signalement. | Le signalement est refuse ou aucun incident vide n est cree. |
| 5 | Ouvrir Incidents. | Aucun nouvel incident sans description n apparait. |

### PED-US-041-CT01 Signaler un incident d emprunt - Scenario 1

User Story: Signaler un incident d emprunt
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Signaler un incident d emprunt" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre existe avec un emprunt actif.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le compte lie a l emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | Un emprunt Actif est visible. |
| 3 | Remplir Signaler un incident d emprunt. | La description est saisie. |
| 4 | Cliquer Signaler l incident. | L incident est cree et la page Incidents s affiche. |

### PED-US-041-CT02 Signaler un incident d emprunt - Scenario 2

User Story: Signaler un incident d emprunt
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Signaler un incident d emprunt" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre existe avec un emprunt actif.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte ayant un emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | L emprunt actif est visible. |
| 3 | Laisser le champ Signaler un incident d emprunt vide. | Aucune description n est saisie. |
| 4 | Cliquer Signaler l incident. | L incident est refuse ou aucun incident vide n est cree. |
| 5 | Ouvrir Incidents. | Aucun nouvel incident sans description n apparait. |

### PED-US-042-CT01 Consulter les incidents a traiter - Scenario 1

User Story: Consulter les incidents a traiter
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Consulter les incidents a traiter" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Au moins un incident existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte autorise a traiter les incidents. | La navigation attendue est visible. |
| 2 | Ouvrir Incidents. | La liste des incidents est visible. |
| 3 | Observer les statuts. | Les incidents A traiter et Resolu sont identifies. |
| 4 | Comparer admin et membre standard. | L admin voit les incidents a traiter, le membre voit ceux qui lui sont lies. |

### PED-US-042-CT02 Consulter les incidents a traiter - Scenario 2

User Story: Consulter les incidents a traiter
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Consulter les incidents a traiter" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Au moins un incident existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre standard. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Incidents. | Le membre voit seulement les incidents qui le concernent. |
| 3 | Se connecter avec un administrateur. | La navigation Administration est visible. |
| 4 | Ouvrir Administration et lire les incidents ouverts. | Les incidents a traiter sont visibles pour l administrateur. |

### PED-US-043-CT01 Resoudre un incident - Scenario 1

User Story: Resoudre un incident
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Resoudre un incident" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Au moins un incident ouvert existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte autorise a resoudre les incidents. | La navigation attendue est visible. |
| 2 | Ouvrir Incidents avec Admin. | Un incident A traiter est visible. |
| 3 | Saisir une Note de resolution. | La note est renseignee. |
| 4 | Cliquer Resoudre. | L incident passe Resolu et la note reste visible. |

### PED-US-043-CT02 Resoudre un incident - Scenario 2

User Story: Resoudre un incident
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Resoudre un incident" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Au moins un incident ouvert existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre standard lie a un incident ouvert. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Incidents. | L incident ouvert est visible sans action de resolution administrative. |
| 3 | Tenter de marquer l incident comme resolu si une action est visible. | La resolution est refusee pour le membre standard. |
| 4 | Se connecter avec un administrateur. | L action de resolution est disponible dans le contexte administrateur. |

### PED-US-044-CT01 Suspendre un velo suite a probleme - Scenario 1

User Story: Suspendre un velo suite a probleme
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Suspendre un velo suite a probleme" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Au moins un incident ouvert lie a un velo existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte autorise a modifier le velo signale. | La navigation attendue est visible. |
| 2 | Ouvrir Incidents avec Admin. | Un incident ouvert lie a un velo est visible. |
| 3 | Cocher Suspendre le velo. | L option de suspension est selectionnee. |
| 4 | Saisir une note puis cliquer Resoudre. | L incident est resolu et le velo passe Suspendu s il n est pas emprunte. |

### PED-US-044-CT02 Suspendre un velo suite a probleme - Scenario 2

User Story: Suspendre un velo suite a probleme
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Suspendre un velo suite a probleme" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Au moins un incident ouvert lie a un velo existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre standard. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Incidents ou la fiche d un velo signale. | Aucune action administrative de suspension de velo n est disponible. |
| 3 | Tenter de modifier le statut du velo signale si possible. | Le changement de statut est refuse. |
| 4 | Se connecter avec le proprietaire ou un administrateur autorise. | Le statut du velo peut etre traite par un compte autorise. |

### PED-US-045-CT01 Consulter le tableau de bord admin - Scenario 1

User Story: Consulter le tableau de bord admin
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Consulter le tableau de bord admin" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif et un compte membre standard actif existent.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte administrateur. | La navigation administrateur est disponible. |
| 2 | Cliquer Administration. | La page Administration s affiche. |
| 3 | Lire Vue d ensemble. | Les compteurs utilisateurs, comptes suspendus, velos, velos disponibles, emprunts actifs et incidents ouverts sont affiches. |
| 4 | Faire defiler la page. | Les sections Utilisateurs, Velos et Emprunts sont presentes. |

### PED-US-045-CT02 Consulter le tableau de bord admin - Scenario 2

User Story: Consulter le tableau de bord admin
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Consulter le tableau de bord admin" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif et un compte membre standard actif existent.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre standard. | Le Tableau de bord membre est affiche. |
| 2 | Tenter d ouvrir Administration par la navigation ou par URL directe. | La page Administration n est pas accessible. |
| 3 | Verifier le tableau de bord membre. | Les compteurs administrateur ne sont pas affiches. |
| 4 | Se connecter avec un administrateur. | La page Administration et ses compteurs sont accessibles. |

### PED-US-046-CT01 Lister les utilisateurs - Scenario 1

User Story: Lister les utilisateurs
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Lister les utilisateurs" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Plusieurs utilisateurs existent dans l application.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte administrateur. | La navigation administrateur est disponible. |
| 2 | Cliquer Administration. | La section Utilisateurs est visible. |
| 3 | Lire la table Utilisateurs. | Nom, email, role, statut, secteur et action sont affiches. |
| 4 | Verifier les colonnes sensibles. | Aucun mot de passe ni secret n est affiche. |

### PED-US-046-CT02 Lister les utilisateurs - Scenario 2

User Story: Lister les utilisateurs
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Lister les utilisateurs" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Plusieurs utilisateurs existent dans l application.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre standard. | Le Tableau de bord membre est affiche. |
| 2 | Tenter d ouvrir Administration par URL directe. | La liste Utilisateurs n est pas accessible. |
| 3 | Verifier la navigation membre. | Aucun lien vers la gestion des utilisateurs n est visible. |
| 4 | Se connecter avec un administrateur. | La table Utilisateurs devient accessible sans afficher les mots de passe. |

### PED-US-047-CT01 Filtrer les utilisateurs - Scenario 1

User Story: Filtrer les utilisateurs
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Filtrer les utilisateurs" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Des utilisateurs avec roles ou statuts differents existent.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte administrateur. | La navigation administrateur est disponible. |
| 2 | Cliquer Administration. | Les filtres Recherche, Role et Statut sont visibles. |
| 3 | Saisir un terme ou choisir un statut. | Le filtre est renseigne. |
| 4 | Cliquer Filtrer. | La liste affiche uniquement les utilisateurs correspondants. |
| 5 | Cliquer Reinitialiser. | La liste complete reapparait. |

### PED-US-047-CT02 Filtrer les utilisateurs - Scenario 2

User Story: Filtrer les utilisateurs
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Filtrer les utilisateurs" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Des utilisateurs avec roles ou statuts differents existent.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un administrateur. | La navigation administrateur est disponible. |
| 2 | Ouvrir Administration. | Les filtres Recherche, Role et Statut sont visibles. |
| 3 | Saisir une recherche ne correspondant a aucun utilisateur. | Le filtre est applique. |
| 4 | Cliquer Filtrer. | La liste indique qu aucun utilisateur ne correspond ou reste vide. |
| 5 | Cliquer Reinitialiser. | La liste complete des utilisateurs reapparait. |

### PED-US-048-CT01 Suspendre un compte - Scenario 1

User Story: Suspendre un compte
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Suspendre un compte" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Un compte membre actif existe et peut etre suspendu.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte administrateur. | La navigation administrateur est disponible. |
| 2 | Cliquer Administration. | Un membre actif est visible. |
| 3 | Cliquer Suspendre. | Une demande de raison est affichee. |
| 4 | Saisir une raison. | Le compte passe Suspendu. |
| 5 | Verifier la liste. | Le badge Suspendu est affiche. |

### PED-US-048-CT02 Suspendre un compte - Scenario 2

User Story: Suspendre un compte
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Suspendre un compte" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Un compte membre actif existe et peut etre suspendu.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un administrateur. | La navigation administrateur est disponible. |
| 2 | Ouvrir Administration. | La liste Utilisateurs est visible. |
| 3 | Cliquer Suspendre sur un compte puis annuler ou laisser la raison vide. | La suspension n est pas confirmee. |
| 4 | Verifier le statut du compte. | Le compte reste Actif. |
| 5 | Saisir ensuite une raison valide sur un autre essai. | La suspension peut etre appliquee lorsque la raison est fournie. |

### PED-US-049-CT01 Reactiver un compte - Scenario 1

User Story: Reactiver un compte
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Reactiver un compte" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Un compte suspendu existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte administrateur. | La navigation administrateur est disponible. |
| 2 | Cliquer Administration. | Un compte Suspendu est visible. |
| 3 | Cliquer Reactiver. | Le compte repasse Actif. |
| 4 | Verifier la liste. | Le badge Actif est affiche. |

### PED-US-049-CT02 Reactiver un compte - Scenario 2

User Story: Reactiver un compte
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Reactiver un compte" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Un compte suspendu existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un administrateur. | La navigation administrateur est disponible. |
| 2 | Ouvrir Administration. | La liste Utilisateurs est visible. |
| 3 | Chercher l action Reactiver sur un compte deja actif. | L action n est pas disponible pour un compte actif. |
| 4 | Filtrer les comptes suspendus. | L action Reactiver apparait seulement sur les comptes suspendus. |

### PED-US-050-CT01 Administrer les velos et emprunts - Scenario 1

User Story: Administrer les velos et emprunts
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Administrer les velos et emprunts" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Des velos et des emprunts existent.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte administrateur. | La navigation administrateur est disponible. |
| 2 | Cliquer Administration. | La page admin est visible. |
| 3 | Lire la section Velos. | Tous les velos sont listes avec proprietaire et statut. |
| 4 | Lire la section Emprunts. | Tous les emprunts sont listes avec emprunteur, proprietaire et statut. |

### PED-US-050-CT02 Administrer les velos et emprunts - Scenario 2

User Story: Administrer les velos et emprunts
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Administrer les velos et emprunts" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Des velos et des emprunts existent.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre standard. | Le Tableau de bord membre est affiche. |
| 2 | Tenter d ouvrir Administration par URL directe. | Les sections Velos et Emprunts administratives ne sont pas accessibles. |
| 3 | Verifier les pages membre Mes velos et Emprunts. | Le membre voit seulement ses propres velos et emprunts lies. |
| 4 | Se connecter avec un administrateur. | Tous les velos et tous les emprunts sont visibles dans Administration. |

### PED-US-051-CT01 Forcer la cloture d un emprunt bloque - Scenario 1

User Story: Forcer la cloture d un emprunt bloque
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Forcer la cloture d un emprunt bloque" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Un emprunt actif existe entre un proprietaire et un emprunteur. Les deux comptes membres peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte administrateur. | La navigation administrateur est disponible. |
| 2 | Cliquer Administration et ouvrir la section Emprunts. | Les emprunts actifs sont visibles. |
| 3 | Reperer un emprunt Actif bloque. | Le bouton Cloturer est disponible. |
| 4 | Cliquer Cloturer, saisir une raison et choisir un statut velo. | L emprunt passe Termine dans l administration. |
| 5 | Verifier la section Velos dans l administration. | Le velo prend le statut choisi. |
| 6 | Se connecter avec le proprietaire puis avec l emprunteur concernes. | Les deux comptes voient l emprunt Termine et ne voient plus d action active sur cet emprunt. |

### PED-US-051-CT02 Forcer la cloture d un emprunt bloque - Scenario 2

User Story: Forcer la cloture d un emprunt bloque
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Forcer la cloture d un emprunt bloque" avec les ecrans et actions de l application produite.
Preconditions :
Un compte administrateur actif existe. Un emprunt actif existe entre un proprietaire et un emprunteur. Les deux comptes membres peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre standard. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | L emprunt actif lie au membre est visible sans action de cloture administrative. |
| 3 | Tenter d acceder a Administration ou a une action Cloturer admin. | L acces est refuse ou l action est absente. |
| 4 | Se connecter avec un administrateur. | L action Cloturer est visible dans la section Emprunts administrateur. |

### PED-US-052-CT01 Ajouter une photo a un velo - Scenario 1

User Story: Ajouter une photo a un velo
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Ajouter une photo a un velo" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec au moins un velo enregistre.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Un velo proprietaire est visible. |
| 3 | Cliquer Ajouter une photo. | Le selecteur de fichier s ouvre. |
| 4 | Choisir une image PNG, JPG ou WebP. | La miniature apparait sur la fiche. |
| 5 | Publier ou consulter le velo au Catalogue. | La photo est visible pour les membres. |

### PED-US-052-CT02 Ajouter une photo a un velo - Scenario 2

User Story: Ajouter une photo a un velo
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Ajouter une photo a un velo" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec au moins un velo enregistre.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire d un velo existant. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos puis Ajouter une photo. | Le selecteur de fichier s ouvre. |
| 3 | Choisir un fichier non image ou une image d un format non accepte. | Le fichier est refuse ou la photo n est pas ajoutee. |
| 4 | Verifier les miniatures du velo. | Aucune nouvelle miniature invalide n apparait. |
| 5 | Choisir ensuite une image PNG, JPG ou WebP. | La miniature peut etre ajoutee avec un format accepte. |

### PED-US-053-CT01 Supprimer une photo de velo - Scenario 1

User Story: Supprimer une photo de velo
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Supprimer une photo de velo" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec au moins un velo contenant une photo.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Un velo avec photo est visible. |
| 3 | Cliquer le bouton x sur la miniature. | La photo est retiree de la fiche. |
| 4 | Rafraichir Mes velos. | La photo supprimee ne reapparait pas. |

### PED-US-053-CT02 Supprimer une photo de velo - Scenario 2

User Story: Supprimer une photo de velo
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Supprimer une photo de velo" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec au moins un velo contenant une photo.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte qui n est pas proprietaire du velo contenant une photo. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue et consulter la fiche du velo. | La photo est visible en lecture seulement. |
| 3 | Chercher une action de suppression de photo. | Aucun bouton de suppression n est disponible pour un non-proprietaire. |
| 4 | Se connecter avec le proprietaire du velo. | Le bouton de suppression est disponible dans Mes velos. |

### PED-US-054-CT01 Definir un point de retrait - Scenario 1

User Story: Definir un point de retrait
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Definir un point de retrait" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo enregistre.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Le formulaire velo est visible. |
| 3 | Renseigner Point de retrait et Consignes de retrait. | Les champs de retrait sont remplis. |
| 4 | Cliquer Enregistrer. | Les informations sont conservees. |
| 5 | Publier le velo complet. | La publication est acceptee. |

### PED-US-054-CT02 Definir un point de retrait - Scenario 2

User Story: Definir un point de retrait
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Definir un point de retrait" avec les ecrans et actions de l application produite.
Preconditions :
Un compte proprietaire actif existe avec un velo enregistre.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire d un velo existant. | Le Tableau de bord membre est affiche. |
| 2 | Cliquer Mes velos. | Le formulaire du velo est visible. |
| 3 | Vider Point de retrait et Consignes de retrait. | Les informations de retrait sont absentes. |
| 4 | Cliquer Enregistrer puis tenter Publier. | Les informations peuvent etre sauvegardees comme brouillon mais la publication est refusee si elles sont requises. |
| 5 | Remplir les deux champs. | Le velo peut ensuite etre publie si les autres champs sont complets. |

### PED-US-055-CT01 Consulter les conditions de pret - Scenario 1

User Story: Consulter les conditions de pret
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Consulter les conditions de pret" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Un velo disponible avec conditions de pret existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue. | Un velo disponible est visible. |
| 3 | Selectionner le velo. | La fiche velo s affiche. |
| 4 | Lire Conditions. | Les consignes de retrait ou le message par defaut sont visibles. |

### PED-US-055-CT02 Consulter les conditions de pret - Scenario 2

User Story: Consulter les conditions de pret
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Consulter les conditions de pret" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre actif existe. Un velo disponible avec conditions de pret existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec un compte membre actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Catalogue. | La liste des velos disponibles est affichee. |
| 3 | Selectionner un velo sans consignes personnalisees. | La fiche velo s affiche. |
| 4 | Lire Conditions. | Le message par defaut de conditions de pret est affiche au lieu d une zone vide. |

### PED-US-056-CT01 Confirmer la remise du velo - Scenario 1

User Story: Confirmer la remise du velo
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Confirmer la remise du velo" avec les ecrans et actions de l application produite.
Preconditions :
Un emprunt actif existe entre un proprietaire et un emprunteur, sans remise confirmee. Les deux comptes peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le compte emprunteur de l emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts et reperer l emprunt sans remise confirmee. | L action Confirmer la remise est visible. |
| 3 | Cliquer Confirmer la remise. | La date de remise confirmee apparait du cote emprunteur. |
| 4 | Se deconnecter puis se connecter avec le compte proprietaire du velo. | Le Tableau de bord membre du proprietaire est affiche. |
| 5 | Ouvrir Emprunts et verifier le meme emprunt. | La remise confirmee est visible aussi du cote proprietaire. |

### PED-US-056-CT02 Confirmer la remise du velo - Scenario 2

User Story: Confirmer la remise du velo
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Confirmer la remise du velo" avec les ecrans et actions de l application produite.
Preconditions :
Un emprunt actif existe entre un proprietaire et un emprunteur, sans remise confirmee. Les deux comptes peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire d un emprunt actif sans remise confirmee. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | L emprunt actif est visible. |
| 3 | Chercher l action Confirmer la remise cote proprietaire. | L action est absente si seule l emprunteur peut confirmer la reception. |
| 4 | Se connecter avec l emprunteur. | L action Confirmer la remise est disponible pour le bon compte. |

### PED-US-057-CT01 Demander une prolongation d emprunt - Scenario 1

User Story: Demander une prolongation d emprunt
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Demander une prolongation d emprunt" avec les ecrans et actions de l application produite.
Preconditions :
Un emprunt actif existe entre un proprietaire et un emprunteur. Les deux comptes peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le compte emprunteur de l emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts et reperer l emprunt Actif. | L action Demander une prolongation est disponible. |
| 3 | Cliquer Demander une prolongation. | Une demande de motif est affichee. |
| 4 | Saisir un motif et valider la demande. | La prolongation passe Demandee du cote emprunteur. |
| 5 | Se deconnecter puis se connecter avec le compte proprietaire du velo. | Le Tableau de bord membre du proprietaire est affiche. |
| 6 | Ouvrir Emprunts et verifier le meme emprunt. | La prolongation Demandee et le motif sont visibles du cote proprietaire. |

### PED-US-057-CT02 Demander une prolongation d emprunt - Scenario 2

User Story: Demander une prolongation d emprunt
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Demander une prolongation d emprunt" avec les ecrans et actions de l application produite.
Preconditions :
Un emprunt actif existe entre un proprietaire et un emprunteur. Les deux comptes peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec l emprunteur d un emprunt deja termine. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | L emprunt termine est visible. |
| 3 | Chercher l action Demander une prolongation. | L action n est pas disponible sur un emprunt termine. |
| 4 | Verifier un emprunt actif du meme compte si disponible. | La prolongation est demandable seulement sur un emprunt actif. |

### PED-US-058-CT01 Accepter ou refuser une prolongation - Scenario 1

User Story: Accepter ou refuser une prolongation
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Accepter ou refuser une prolongation" avec les ecrans et actions de l application produite.
Preconditions :
Une demande de prolongation est en attente sur un emprunt actif. Le proprietaire et l emprunteur peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts et reperer la prolongation Demandee. | Les actions Accepter et Refuser sont visibles. |
| 3 | Cliquer Accepter la prolongation. | La prolongation passe Acceptee et la date de retour est repoussee. |
| 4 | Se deconnecter puis se connecter avec l emprunteur concerne. | Le Tableau de bord membre de l emprunteur est affiche. |
| 5 | Ouvrir Emprunts et verifier le meme emprunt. | La prolongation Acceptee et la nouvelle date de retour sont visibles du cote emprunteur. |

### PED-US-058-CT02 Accepter ou refuser une prolongation - Scenario 2

User Story: Accepter ou refuser une prolongation
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Accepter ou refuser une prolongation" avec les ecrans et actions de l application produite.
Preconditions :
Une demande de prolongation est en attente sur un emprunt actif. Le proprietaire et l emprunteur peuvent se connecter.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire du velo. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts et reperer une prolongation Demandee. | Les actions Accepter et Refuser sont visibles. |
| 3 | Cliquer Refuser la prolongation. | La prolongation passe Refusee sans repousser la date de retour. |
| 4 | Se deconnecter puis se connecter avec l emprunteur concerne. | Le Tableau de bord membre de l emprunteur est affiche. |
| 5 | Ouvrir Emprunts et verifier le meme emprunt. | La prolongation Refusee est visible du cote emprunteur et la date de retour reste inchangee. |

### PED-US-059-CT01 Evaluer l etat du velo au retour - Scenario 1

User Story: Evaluer l etat du velo au retour
Scenario 1 : Cas nominal
Description :
Verifier le comportement de Pedalio pour "Evaluer l etat du velo au retour" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre existe avec un emprunt actif.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec l emprunteur de l emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | Un emprunt Actif est visible. |
| 3 | Choisir A verifier ou Endommage dans Etat au retour. | L etat est selectionne. |
| 4 | Ajouter une note de retour. | La note est saisie. |
| 5 | Cliquer Enregistrer le retour. | L etat et la note sont conserves dans l historique. |

### PED-US-059-CT02 Evaluer l etat du velo au retour - Scenario 2

User Story: Evaluer l etat du velo au retour
Scenario 2 : Variante ou refus
Description :
Verifier le comportement de Pedalio pour "Evaluer l etat du velo au retour" avec les ecrans et actions de l application produite.
Preconditions :
Un compte membre existe avec un emprunt actif.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Se connecter avec le proprietaire d un emprunt actif. | Le Tableau de bord membre est affiche. |
| 2 | Ouvrir Emprunts. | L emprunt actif sur son velo est visible. |
| 3 | Chercher les champs Etat au retour et Note de retour cote proprietaire. | Les champs de retour ne sont pas disponibles pour le proprietaire. |
| 4 | Se connecter avec l emprunteur. | Les champs d evaluation du retour sont disponibles sur son emprunt actif. |
