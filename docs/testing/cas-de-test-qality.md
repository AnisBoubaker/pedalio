# Cas de test QAlity - Pedalio

Ce document de revue correspond au CSV `exports/qality/pedalio-qality-test-cases.csv`. Les cas sont structures pour QAlity Plus: un nom de cas de test unique, une description, puis des etapes avec resultat attendu.

## Synthese

- User stories couvertes: 59.
- Cas de test generes: 118.
- Etapes par cas: 3.

## Cas de test

### PED-US-001-CT01 Creer un compte avec donnees valides - Scenario 1

User Story: Creer un compte avec donnees valides
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Creer un compte avec donnees valides".
Preconditions :
L utilisateur est sur Pedalio sans session ouverte.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d acces de Pedalio avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le visiteur renseigne un email unique, un mot de passe valide et un nom affiche puis valide le formulaire | Un compte actif est cree et un message de confirmation est affiche |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-001-CT02 Creer un compte avec donnees valides - Scenario 2

User Story: Creer un compte avec donnees valides
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Creer un compte avec donnees valides".
Preconditions :
L utilisateur est sur Pedalio sans session ouverte.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d acces de Pedalio avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le visiteur laisse un champ obligatoire vide ou saisit un email invalide | La creation est bloquee et les erreurs sont affichees |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-002-CT01 Refuser un email deja utilise - Scenario 1

User Story: Refuser un email deja utilise
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Refuser un email deja utilise".
Preconditions :
L utilisateur est sur Pedalio sans session ouverte.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d acces de Pedalio avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le visiteur saisit un email deja associe a un compte existant | Le formulaire refuse la creation et indique que l email est indisponible |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-002-CT02 Refuser un email deja utilise - Scenario 2

User Story: Refuser un email deja utilise
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Refuser un email deja utilise".
Preconditions :
L utilisateur est sur Pedalio sans session ouverte.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d acces de Pedalio avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le visiteur corrige l email avec une adresse unique | La creation peut etre relancee sans perdre les autres champs valides |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-003-CT01 Se connecter - Scenario 1

User Story: Se connecter
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Se connecter".
Preconditions :
Un compte membre actif existe avec un email et un mot de passe connus.
Aucune session utilisateur n est ouverte au debut du test.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d acces de Pedalio avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre saisit un email connu et un mot de passe correct | La session est ouverte et la navigation membre est affichee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-003-CT02 Se connecter - Scenario 2

User Story: Se connecter
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Se connecter".
Preconditions :
Un compte membre actif existe avec un email et un mot de passe connus.
Aucune session utilisateur n est ouverte au debut du test.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d acces de Pedalio avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre saisit un mot de passe incorrect ou un email inconnu | La connexion est refusee sans ouvrir de session |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-004-CT01 Se deconnecter - Scenario 1

User Story: Se deconnecter
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Se deconnecter".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte membre actif.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d acces de Pedalio avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre clique sur la commande de deconnexion | La session est fermee et les pages reservees ne sont plus accessibles |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-004-CT02 Se deconnecter - Scenario 2

User Story: Se deconnecter
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Se deconnecter".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte membre actif.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d acces de Pedalio avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre utilise le bouton retour du navigateur apres deconnexion | Les pages reservees restent protegees |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-005-CT01 Consulter son profil - Scenario 1

User Story: Consulter son profil
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter son profil".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l espace profil ou administration des acces avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre ouvre la page profil | Son nom affiche, email, telephone optionnel et secteur principal sont visibles |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-005-CT02 Consulter son profil - Scenario 2

User Story: Consulter son profil
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter son profil".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l espace profil ou administration des acces avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un visiteur tente d ouvrir la page profil directement | L acces est refuse ou redirige vers la connexion |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-006-CT01 Modifier son profil - Scenario 1

User Story: Modifier son profil
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Modifier son profil".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l espace profil ou administration des acces avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre modifie des champs valides puis sauvegarde | Les modifications sont conservees et confirmees |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-006-CT02 Modifier son profil - Scenario 2

User Story: Modifier son profil
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Modifier son profil".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l espace profil ou administration des acces avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre vide un champ obligatoire ou saisit une valeur non reconnue | La sauvegarde est refusee avec les erreurs correspondantes |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-007-CT01 Refuser un email de profil duplique - Scenario 1

User Story: Refuser un email de profil duplique
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Refuser un email de profil duplique".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l espace profil ou administration des acces avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre remplace son email par une adresse deja prise | La mise a jour est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-007-CT02 Refuser un email de profil duplique - Scenario 2

User Story: Refuser un email de profil duplique
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Refuser un email de profil duplique".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l espace profil ou administration des acces avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre saisit une adresse unique | La mise a jour est acceptee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-008-CT01 Proteger l acces administrateur - Scenario 1

User Story: Proteger l acces administrateur
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Proteger l acces administrateur".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l espace profil ou administration des acces avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un administrateur authentifie ouvre une page admin | La page est affichee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-008-CT02 Proteger l acces administrateur - Scenario 2

User Story: Proteger l acces administrateur
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Proteger l acces administrateur".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l espace profil ou administration des acces avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un membre standard ou un visiteur saisit l URL admin | L acces est refuse avec un message explicite |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-009-CT01 Bloquer les actions d un compte suspendu - Scenario 1

User Story: Bloquer les actions d un compte suspendu
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Bloquer les actions d un compte suspendu".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l espace profil ou administration des acces avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un compte suspendu tente de declarer un velo ou de demarrer un emprunt | L action est bloquee et la restriction est expliquee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-009-CT02 Bloquer les actions d un compte suspendu - Scenario 2

User Story: Bloquer les actions d un compte suspendu
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Bloquer les actions d un compte suspendu".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l espace profil ou administration des acces avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le compte suspendu consulte des informations historiques autorisees | La consultation reste possible selon les droits prevus |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-010-CT01 Ouvrir le formulaire de declaration de velo - Scenario 1

User Story: Ouvrir le formulaire de declaration de velo
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Ouvrir le formulaire de declaration de velo".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran de gestion du velo avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre actif accede a la declaration | Les champs attendus sont affiches |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-010-CT02 Ouvrir le formulaire de declaration de velo - Scenario 2

User Story: Ouvrir le formulaire de declaration de velo
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Ouvrir le formulaire de declaration de velo".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran de gestion du velo avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un compte suspendu tente d acceder au formulaire | L acces a la creation est refuse |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-011-CT01 Enregistrer un velo valide - Scenario 1

User Story: Enregistrer un velo valide
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Enregistrer un velo valide".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran de gestion du velo avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre renseigne nom, type, taille, etat et secteur puis sauvegarde | Le velo est cree avec ce membre comme proprietaire |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-011-CT02 Enregistrer un velo valide - Scenario 2

User Story: Enregistrer un velo valide
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Enregistrer un velo valide".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran de gestion du velo avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre omet un champ obligatoire | Le velo n est pas publie et les erreurs sont affichees |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-012-CT01 Modifier un velo proprietaire - Scenario 1

User Story: Modifier un velo proprietaire
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Modifier un velo proprietaire".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran de gestion du velo avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire modifie une description, une taille ou un secteur valide | La fiche du velo est mise a jour |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-012-CT02 Modifier un velo proprietaire - Scenario 2

User Story: Modifier un velo proprietaire
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Modifier un velo proprietaire".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran de gestion du velo avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un autre membre tente de modifier ce velo | L action est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-013-CT01 Publier un velo complet - Scenario 1

User Story: Publier un velo complet
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Publier un velo complet".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la fiche du velo et ses actions de disponibilite avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire publie un velo dont les champs requis sont valides | Le statut devient disponible et le velo apparait au catalogue |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-013-CT02 Publier un velo complet - Scenario 2

User Story: Publier un velo complet
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Publier un velo complet".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la fiche du velo et ses actions de disponibilite avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le velo est incomplet | La publication est refusee avec la liste des informations manquantes |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-014-CT01 Retirer un velo du partage - Scenario 1

User Story: Retirer un velo du partage
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Retirer un velo du partage".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la fiche du velo et ses actions de disponibilite avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire retire un velo disponible | Le velo disparait des options empruntables et l historique reste conserve |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-014-CT02 Retirer un velo du partage - Scenario 2

User Story: Retirer un velo du partage
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Retirer un velo du partage".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la fiche du velo et ses actions de disponibilite avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le velo a un emprunt actif | Le retrait est refuse ou redirige vers une resolution |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-015-CT01 Mettre un velo en maintenance - Scenario 1

User Story: Mettre un velo en maintenance
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Mettre un velo en maintenance".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la fiche du velo et ses actions de disponibilite avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire passe un velo disponible en maintenance | Le velo n est plus empruntable et ne compte plus pour l eligibilite gratuite |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-015-CT02 Mettre un velo en maintenance - Scenario 2

User Story: Mettre un velo en maintenance
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Mettre un velo en maintenance".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la fiche du velo et ses actions de disponibilite avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire tente cette action pendant un emprunt actif | L action est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-016-CT01 Remettre un velo disponible apres maintenance - Scenario 1

User Story: Remettre un velo disponible apres maintenance
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Remettre un velo disponible apres maintenance".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la fiche du velo et ses actions de disponibilite avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire remet un velo en maintenance au statut disponible | Le velo revient au catalogue si la fiche est complete |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-016-CT02 Remettre un velo disponible apres maintenance - Scenario 2

User Story: Remettre un velo disponible apres maintenance
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Remettre un velo disponible apres maintenance".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la fiche du velo et ses actions de disponibilite avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | La fiche est devenue incomplete | Le retour en disponibilite est refuse |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-017-CT01 Afficher le catalogue des velos disponibles - Scenario 1

User Story: Afficher le catalogue des velos disponibles
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Afficher le catalogue des velos disponibles".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue des velos avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre ouvre le catalogue avec des velos disponibles | La liste affiche les informations utiles des velos empruntables |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-017-CT02 Afficher le catalogue des velos disponibles - Scenario 2

User Story: Afficher le catalogue des velos disponibles
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Afficher le catalogue des velos disponibles".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue des velos avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Des velos sont retires, suspendus, en maintenance ou empruntes | Ils ne sont pas proposes comme empruntables |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-018-CT01 Afficher un catalogue vide - Scenario 1

User Story: Afficher un catalogue vide
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Afficher un catalogue vide".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue des velos avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre ouvre le catalogue sans velo disponible | Un message clair indique l absence de resultats |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-018-CT02 Afficher un catalogue vide - Scenario 2

User Story: Afficher un catalogue vide
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Afficher un catalogue vide".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue des velos avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Des filtres provoquent une liste vide | Le message distingue l absence de resultats filtres |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-019-CT01 Filtrer les velos - Scenario 1

User Story: Filtrer les velos
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Filtrer les velos".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue ou la fiche detaillee du velo avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre applique un filtre | La liste ne contient que les velos correspondants |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-019-CT02 Filtrer les velos - Scenario 2

User Story: Filtrer les velos
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Filtrer les velos".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue ou la fiche detaillee du velo avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre combine plusieurs filtres | Les resultats respectent tous les criteres |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-020-CT01 Reinitialiser les filtres du catalogue - Scenario 1

User Story: Reinitialiser les filtres du catalogue
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Reinitialiser les filtres du catalogue".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue ou la fiche detaillee du velo avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre clique sur la reinitialisation des filtres | Le catalogue revient a son etat coherent initial |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-020-CT02 Reinitialiser les filtres du catalogue - Scenario 2

User Story: Reinitialiser les filtres du catalogue
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Reinitialiser les filtres du catalogue".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue ou la fiche detaillee du velo avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | La liste filtree etait vide | La reinitialisation affiche de nouveau les velos disponibles |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-021-CT01 Consulter une fiche velo - Scenario 1

User Story: Consulter une fiche velo
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter une fiche velo".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue ou la fiche detaillee du velo avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre ouvre une fiche depuis le catalogue | Nom, type, taille, etat, secteur, description et statut sont visibles |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-021-CT02 Consulter une fiche velo - Scenario 2

User Story: Consulter une fiche velo
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter une fiche velo".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue ou la fiche detaillee du velo avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le velo devient indisponible avant consultation | La fiche affiche le statut actuel et explique l indisponibilite |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-022-CT01 Afficher l action d emprunt selon eligibilite - Scenario 1

User Story: Afficher l action d emprunt selon eligibilite
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Afficher l action d emprunt selon eligibilite".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue ou la fiche detaillee du velo avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre eligible consulte un velo empruntable qui ne lui appartient pas | L action d emprunt est disponible |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-022-CT02 Afficher l action d emprunt selon eligibilite - Scenario 2

User Story: Afficher l action d emprunt selon eligibilite
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Afficher l action d emprunt selon eligibilite".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue ou la fiche detaillee du velo avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre n est pas eligible ou consulte son propre velo | L action est masquee ou desactivee avec une raison |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-023-CT01 Reverifier la disponibilite avant emprunt - Scenario 1

User Story: Reverifier la disponibilite avant emprunt
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Reverifier la disponibilite avant emprunt".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue des velos avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Deux membres tentent d emprunter le meme velo | Seul le premier emprunt valide est cree |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-023-CT02 Reverifier la disponibilite avant emprunt - Scenario 2

User Story: Reverifier la disponibilite avant emprunt
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Reverifier la disponibilite avant emprunt".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue des velos avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le velo change de statut avant validation | L action est bloquee et aucun emprunt n est cree |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-024-CT01 Calculer l eligibilite gratuite - Scenario 1

User Story: Calculer l eligibilite gratuite
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Calculer l eligibilite gratuite".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d eligibilite avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre possede au moins un velo disponible eligible | Son statut d eligibilite gratuite devient actif |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-024-CT02 Calculer l eligibilite gratuite - Scenario 2

User Story: Calculer l eligibilite gratuite
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Calculer l eligibilite gratuite".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d eligibilite avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Son dernier velo eligible est retire, suspendu ou en maintenance | L eligibilite gratuite est retiree |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-025-CT01 Afficher l explication d eligibilite - Scenario 1

User Story: Afficher l explication d eligibilite
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Afficher l explication d eligibilite".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d eligibilite avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre eligible consulte son statut | L application indique que son velo disponible donne l acces gratuit |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-025-CT02 Afficher l explication d eligibilite - Scenario 2

User Story: Afficher l explication d eligibilite
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Afficher l explication d eligibilite".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d eligibilite avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre non eligible consulte son statut | L application explique qu il doit partager un velo eligible ou s abonner |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-026-CT01 Bloquer un non preteur sans abonnement - Scenario 1

User Story: Bloquer un non preteur sans abonnement
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Bloquer un non preteur sans abonnement".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d eligibilite avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre sans velo eligible et sans abonnement tente d emprunter | L emprunt est refuse et un lien vers l abonnement est propose |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-026-CT02 Bloquer un non preteur sans abonnement - Scenario 2

User Story: Bloquer un non preteur sans abonnement
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Bloquer un non preteur sans abonnement".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran d eligibilite avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre devient eligible ensuite | Une nouvelle tentative peut aboutir |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-027-CT01 Souscrire un abonnement simule - Scenario 1

User Story: Souscrire un abonnement simule
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Souscrire un abonnement simule".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours d abonnement simule avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre confirme une souscription simulee acceptee | Un abonnement actif est cree avec dates de debut et de fin |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-027-CT02 Souscrire un abonnement simule - Scenario 2

User Story: Souscrire un abonnement simule
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Souscrire un abonnement simule".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours d abonnement simule avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre possede deja un abonnement actif | La double souscription est bloquee ou expliquee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-028-CT01 Gerer un paiement refuse - Scenario 1

User Story: Gerer un paiement refuse
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Gerer un paiement refuse".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours d abonnement simule avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | La simulation renvoie un paiement refuse | Aucun abonnement actif n est cree et le refus est affiche |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-028-CT02 Gerer un paiement refuse - Scenario 2

User Story: Gerer un paiement refuse
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Gerer un paiement refuse".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours d abonnement simule avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre relance une simulation acceptee | L abonnement est active |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-029-CT01 Expirer un abonnement - Scenario 1

User Story: Expirer un abonnement
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Expirer un abonnement".
Preconditions :
Les donnees necessaires existent pour simuler le traitement automatique par le service.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours d abonnement simule avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | La date de fin d abonnement est depassee | L abonnement passe expire et ne donne plus l acces payant |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-029-CT02 Expirer un abonnement - Scenario 2

User Story: Expirer un abonnement
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Expirer un abonnement".
Preconditions :
Les donnees necessaires existent pour simuler le traitement automatique par le service.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours d abonnement simule avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre est aussi preteur eligible | L acces gratuit reste possible malgre l abonnement expire |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-030-CT01 Renouveler un abonnement expire - Scenario 1

User Story: Renouveler un abonnement expire
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Renouveler un abonnement expire".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours d abonnement simule avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre renouvelle apres expiration avec paiement accepte | Une nouvelle periode active est enregistree |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-030-CT02 Renouveler un abonnement expire - Scenario 2

User Story: Renouveler un abonnement expire
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Renouveler un abonnement expire".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Le membre possede les donnees d eligibilite ou d abonnement necessaires au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours d abonnement simule avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le paiement de renouvellement est refuse | L ancien abonnement reste expire |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-031-CT01 Creer une demande d emprunt - Scenario 1

User Story: Creer une demande d emprunt
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Creer une demande d emprunt".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de demande d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre eligible clique sur emprunter | Une demande d emprunt est creee et le velo est reserve selon le workflow |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-031-CT02 Creer une demande d emprunt - Scenario 2

User Story: Creer une demande d emprunt
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Creer une demande d emprunt".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de demande d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre n est pas eligible | La demande n est pas creee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-032-CT01 Annuler une demande non active - Scenario 1

User Story: Annuler une demande non active
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Annuler une demande non active".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le demandeur annule une demande en attente | La demande passe annulee et le velo est libere |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-032-CT02 Annuler une demande non active - Scenario 2

User Story: Annuler une demande non active
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Annuler une demande non active".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | La demande est deja active | L annulation simple est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-033-CT01 Activer un emprunt - Scenario 1

User Story: Activer un emprunt
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Activer un emprunt".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de demande d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | La demande valide est confirmee selon le workflow | Un emprunt actif est cree avec date de debut et retour prevu |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-033-CT02 Activer un emprunt - Scenario 2

User Story: Activer un emprunt
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Activer un emprunt".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de demande d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le velo n est plus disponible au moment de l activation | L activation est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-034-CT01 Bloquer l emprunt de son propre velo - Scenario 1

User Story: Bloquer l emprunt de son propre velo
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Bloquer l emprunt de son propre velo".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de demande d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire tente d emprunter son propre velo | L action est refusee avec un motif explicite |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-034-CT02 Bloquer l emprunt de son propre velo - Scenario 2

User Story: Bloquer l emprunt de son propre velo
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Bloquer l emprunt de son propre velo".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de demande d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un autre membre eligible tente le meme velo disponible | L emprunt peut etre lance |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-035-CT01 Bloquer un nouvel emprunt incompatible - Scenario 1

User Story: Bloquer un nouvel emprunt incompatible
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Bloquer un nouvel emprunt incompatible".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de demande d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre a deja un emprunt actif bloquant | La creation d un nouvel emprunt est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-035-CT02 Bloquer un nouvel emprunt incompatible - Scenario 2

User Story: Bloquer un nouvel emprunt incompatible
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Bloquer un nouvel emprunt incompatible".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de demande d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L emprunt precedent est restitue | Une nouvelle demande peut etre creee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-036-CT01 Restituer un velo - Scenario 1

User Story: Restituer un velo
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Restituer un velo".
Preconditions :
L utilisateur est connecte avec un compte membre emprunteur concerne par l emprunt.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L emprunteur restitue un emprunt actif sans incident | La date de restitution est enregistree et le velo redevient disponible |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-036-CT02 Restituer un velo - Scenario 2

User Story: Restituer un velo
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Restituer un velo".
Preconditions :
L utilisateur est connecte avec un compte membre emprunteur concerne par l emprunt.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un autre membre tente de restituer cet emprunt | L action est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-037-CT01 Restituer avec incident ouvert - Scenario 1

User Story: Restituer avec incident ouvert
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Restituer avec incident ouvert".
Preconditions :
L utilisateur est connecte avec un compte membre emprunteur concerne par l emprunt.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L emprunteur restitue en signalant un incident | L emprunt est cloture ou bloque selon la regle et le velo ne redevient pas disponible |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-037-CT02 Restituer avec incident ouvert - Scenario 2

User Story: Restituer avec incident ouvert
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Restituer avec incident ouvert".
Preconditions :
L utilisateur est connecte avec un compte membre emprunteur concerne par l emprunt.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L incident est resolu par un administrateur | Le statut final du velo est applique |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-038-CT01 Consulter son historique d emprunts - Scenario 1

User Story: Consulter son historique d emprunts
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter son historique d emprunts".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre ouvre son historique | Ses emprunts et leurs statuts sont listes |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-038-CT02 Consulter son historique d emprunts - Scenario 2

User Story: Consulter son historique d emprunts
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter son historique d emprunts".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre tente d ouvrir l historique prive d un autre membre | L acces est refuse |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-039-CT01 Consulter l historique de pret de ses velos - Scenario 1

User Story: Consulter l historique de pret de ses velos
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter l historique de pret de ses velos".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire consulte l historique d un de ses velos | Les emprunts lies au velo sont visibles |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-039-CT02 Consulter l historique de pret de ses velos - Scenario 2

User Story: Consulter l historique de pret de ses velos
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter l historique de pret de ses velos".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un autre membre tente de consulter cet historique proprietaire | Les donnees privees ne sont pas exposees |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-040-CT01 Signaler un probleme sur un velo - Scenario 1

User Story: Signaler un probleme sur un velo
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Signaler un probleme sur un velo".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo ou un emprunt permettant le signalement existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le formulaire de signalement avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre renseigne une categorie et une description | Un signalement est cree et visible pour traitement |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-040-CT02 Signaler un probleme sur un velo - Scenario 2

User Story: Signaler un probleme sur un velo
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Signaler un probleme sur un velo".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Un velo ou un emprunt permettant le signalement existe.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le formulaire de signalement avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | La categorie est absente | La creation est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-041-CT01 Signaler un incident d emprunt - Scenario 1

User Story: Signaler un incident d emprunt
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Signaler un incident d emprunt".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Un velo ou un emprunt permettant le signalement existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le formulaire de signalement avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un acteur concerne signale un incident sur l emprunt | L incident est rattache a l emprunt et le statut devient a traiter |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-041-CT02 Signaler un incident d emprunt - Scenario 2

User Story: Signaler un incident d emprunt
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Signaler un incident d emprunt".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Un velo ou un emprunt permettant le signalement existe.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le formulaire de signalement avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un membre non concerne tente de signaler sur cet emprunt | L action est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-042-CT01 Consulter les incidents a traiter - Scenario 1

User Story: Consulter les incidents a traiter
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter les incidents a traiter".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Un velo ou un emprunt permettant le signalement existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la console de traitement des incidents avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L administrateur ouvre la liste des incidents | Les incidents ouverts avec velo, emprunt et auteur sont affiches |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-042-CT02 Consulter les incidents a traiter - Scenario 2

User Story: Consulter les incidents a traiter
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter les incidents a traiter".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Un velo ou un emprunt permettant le signalement existe.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la console de traitement des incidents avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un membre standard tente d ouvrir cette liste | L acces est refuse |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-043-CT01 Resoudre un incident - Scenario 1

User Story: Resoudre un incident
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Resoudre un incident".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Un velo ou un emprunt permettant le signalement existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la console de traitement des incidents avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L administrateur choisit une resolution et saisit une note | L incident est cloture et les statuts lies sont mis a jour |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-043-CT02 Resoudre un incident - Scenario 2

User Story: Resoudre un incident
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Resoudre un incident".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Un velo ou un emprunt permettant le signalement existe.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la console de traitement des incidents avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | La note ou la decision est absente si obligatoire | La resolution est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-044-CT01 Suspendre un velo suite a probleme - Scenario 1

User Story: Suspendre un velo suite a probleme
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Suspendre un velo suite a probleme".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Un velo ou un emprunt permettant le signalement existe.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la console de traitement des incidents avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L administrateur suspend un velo avec une raison | Le velo sort du catalogue et ne compte plus pour l eligibilite |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-044-CT02 Suspendre un velo suite a probleme - Scenario 2

User Story: Suspendre un velo suite a probleme
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Suspendre un velo suite a probleme".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Un velo ou un emprunt permettant le signalement existe.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la console de traitement des incidents avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L administrateur reactualise le statut apres resolution | Le velo peut revenir disponible si les conditions sont valides |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-045-CT01 Consulter le tableau de bord admin - Scenario 1

User Story: Consulter le tableau de bord admin
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter le tableau de bord admin".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le back-office administrateur avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L administrateur ouvre le tableau de bord | Des compteurs utilisateurs, velos, emprunts et incidents sont affiches |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-045-CT02 Consulter le tableau de bord admin - Scenario 2

User Story: Consulter le tableau de bord admin
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter le tableau de bord admin".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le back-office administrateur avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Il n y a aucune donnee | Les compteurs vides restent lisibles |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-046-CT01 Lister les utilisateurs - Scenario 1

User Story: Lister les utilisateurs
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Lister les utilisateurs".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le back-office administrateur avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L administrateur ouvre la liste | Les comptes sont affiches sans information sensible comme le mot de passe |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-046-CT02 Lister les utilisateurs - Scenario 2

User Story: Lister les utilisateurs
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Lister les utilisateurs".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le back-office administrateur avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un membre standard tente d ouvrir la liste | L acces est refuse |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-047-CT01 Filtrer les utilisateurs - Scenario 1

User Story: Filtrer les utilisateurs
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Filtrer les utilisateurs".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le back-office administrateur avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L administrateur applique un filtre de statut | Seuls les comptes correspondants sont affiches |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-047-CT02 Filtrer les utilisateurs - Scenario 2

User Story: Filtrer les utilisateurs
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Filtrer les utilisateurs".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le back-office administrateur avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le filtre ne retourne aucun compte | Un message de resultat vide est affiche |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-048-CT01 Suspendre un compte - Scenario 1

User Story: Suspendre un compte
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Suspendre un compte".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l action de moderation administrateur avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L administrateur suspend un membre actif en saisissant une raison | Le compte perd les droits sensibles |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-048-CT02 Suspendre un compte - Scenario 2

User Story: Suspendre un compte
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Suspendre un compte".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l action de moderation administrateur avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | La raison est absente | La suspension est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-049-CT01 Reactiver un compte - Scenario 1

User Story: Reactiver un compte
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Reactiver un compte".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l action de moderation administrateur avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L administrateur reactive un compte suspendu | Les droits du membre actif sont restaures selon son profil |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-049-CT02 Reactiver un compte - Scenario 2

User Story: Reactiver un compte
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Reactiver un compte".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l action de moderation administrateur avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le compte n est pas suspendu | L action est ignoree ou expliquee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-050-CT01 Administrer les velos et emprunts - Scenario 1

User Story: Administrer les velos et emprunts
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Administrer les velos et emprunts".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le back-office administrateur avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L administrateur filtre les velos par statut | La liste affiche les velos et emprunts lies |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-050-CT02 Administrer les velos et emprunts - Scenario 2

User Story: Administrer les velos et emprunts
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Administrer les velos et emprunts".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le back-office administrateur avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un statut change pendant la consultation | Les actions tiennent compte de l etat actuel |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-051-CT01 Forcer la cloture d un emprunt bloque - Scenario 1

User Story: Forcer la cloture d un emprunt bloque
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Forcer la cloture d un emprunt bloque".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l action de moderation administrateur avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L administrateur choisit un statut final du velo et saisit une raison | L emprunt est cloture et le velo prend le statut choisi |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-051-CT02 Forcer la cloture d un emprunt bloque - Scenario 2

User Story: Forcer la cloture d un emprunt bloque
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Forcer la cloture d un emprunt bloque".
Preconditions :
L utilisateur est connecte a Pedalio avec un compte administrateur actif.
Des utilisateurs, velos ou emprunts existent pour verifier l action admin.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l action de moderation administrateur avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | La raison est absente | La cloture forcee est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-052-CT01 Ajouter une photo a un velo - Scenario 1

User Story: Ajouter une photo a un velo
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Ajouter une photo a un velo".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran de gestion du velo avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire ajoute une image valide depuis la fiche de son velo | La photo est associee au velo et visible sur la fiche |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-052-CT02 Ajouter une photo a un velo - Scenario 2

User Story: Ajouter une photo a un velo
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Ajouter une photo a un velo".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran de gestion du velo avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le fichier est absent, trop lourd ou dans un format refuse | L ajout est bloque avec un message explicite |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-053-CT01 Supprimer une photo de velo - Scenario 1

User Story: Supprimer une photo de velo
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Supprimer une photo de velo".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran de gestion du velo avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire supprime une photo associee a son velo | La photo n apparait plus sur la fiche |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-053-CT02 Supprimer une photo de velo - Scenario 2

User Story: Supprimer une photo de velo
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Supprimer une photo de velo".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir l ecran de gestion du velo avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Un autre membre tente de supprimer cette photo | L action est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-054-CT01 Definir un point de retrait - Scenario 1

User Story: Definir un point de retrait
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Definir un point de retrait".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la fiche du velo et ses actions de disponibilite avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire renseigne un secteur et une consigne de retrait valides | Le point de retrait est visible selon les regles de confidentialite |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-054-CT02 Definir un point de retrait - Scenario 2

User Story: Definir un point de retrait
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Definir un point de retrait".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir la fiche du velo et ses actions de disponibilite avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire laisse la consigne obligatoire vide | La sauvegarde est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-055-CT01 Consulter les conditions de pret - Scenario 1

User Story: Consulter les conditions de pret
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter les conditions de pret".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue ou la fiche detaillee du velo avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le membre ouvre une fiche velo avec des conditions renseignees | Les conditions de retrait, retour et usage sont affichees |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-055-CT02 Consulter les conditions de pret - Scenario 2

User Story: Consulter les conditions de pret
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Consulter les conditions de pret".
Preconditions :
L utilisateur est connecte a Pedalio avec le profil requis pour la story.
Au moins un velo de test existe avec le statut necessaire au scenario.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le catalogue ou la fiche detaillee du velo avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Aucune condition particuliere n est renseignee | La fiche indique les informations minimales disponibles |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-056-CT01 Confirmer la remise du velo - Scenario 1

User Story: Confirmer la remise du velo
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Confirmer la remise du velo".
Preconditions :
L utilisateur est connecte avec un compte membre emprunteur concerne par l emprunt.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de demande d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L emprunteur confirme la remise d une demande acceptee | L emprunt devient actif et la date de debut est enregistree |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-056-CT02 Confirmer la remise du velo - Scenario 2

User Story: Confirmer la remise du velo
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Confirmer la remise du velo".
Preconditions :
L utilisateur est connecte avec un compte membre emprunteur concerne par l emprunt.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de demande d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | La demande n est pas acceptee ou ne concerne pas ce membre | La confirmation est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-057-CT01 Demander une prolongation d emprunt - Scenario 1

User Story: Demander une prolongation d emprunt
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Demander une prolongation d emprunt".
Preconditions :
L utilisateur est connecte avec un compte membre emprunteur concerne par l emprunt.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L emprunteur demande une prolongation avant la date de retour prevue | La demande est enregistree et visible pour le proprietaire ou le service |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-057-CT02 Demander une prolongation d emprunt - Scenario 2

User Story: Demander une prolongation d emprunt
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Demander une prolongation d emprunt".
Preconditions :
L utilisateur est connecte avec un compte membre emprunteur concerne par l emprunt.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L emprunt est deja termine ou en incident | La prolongation est refusee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-058-CT01 Accepter ou refuser une prolongation - Scenario 1

User Story: Accepter ou refuser une prolongation
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Accepter ou refuser une prolongation".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire accepte une prolongation valide | La date de retour prevue est mise a jour |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-058-CT02 Accepter ou refuser une prolongation - Scenario 2

User Story: Accepter ou refuser une prolongation
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Accepter ou refuser une prolongation".
Preconditions :
L utilisateur est connecte avec un compte membre proprietaire du velo concerne.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | Le proprietaire refuse la prolongation | La date de retour initiale reste appliquee |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-059-CT01 Evaluer l etat du velo au retour - Scenario 1

User Story: Evaluer l etat du velo au retour
Scenario 1 : Cas nominal
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Evaluer l etat du velo au retour".
Preconditions :
L utilisateur est connecte avec un compte membre emprunteur concerne par l emprunt.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 1. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L emprunteur restitue le velo et selectionne un etat conforme | La restitution est terminee et le velo peut redevenir disponible |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |

### PED-US-059-CT02 Evaluer l etat du velo au retour - Scenario 2

User Story: Evaluer l etat du velo au retour
Scenario 2 : Variante ou refus
Description :
Verifier que Pedalio respecte le comportement attendu pour la story "Evaluer l etat du velo au retour".
Preconditions :
L utilisateur est connecte avec un compte membre emprunteur concerne par l emprunt.
Un velo et un emprunt ou une demande d emprunt existent dans l etat requis.
Les donnees de test incluent le cas invalide, concurrent ou non autorise decrit par le scenario.

| # | Test Step | Expected Result |
| ---: | --- | --- |
| 1 | Ouvrir le parcours de suivi d emprunt avec les preconditions du scenario 2. | L ecran attendu est affiche et les donnees necessaires au test sont visibles. |
| 2 | L emprunteur indique un probleme important | Un incident est cree ou le velo reste bloque pour verification |
| 3 | Rafraichir la page ou revenir a la liste concernee pour verifier l etat final. | Le resultat attendu reste coherent et aucune donnee non autorisee ou contradictoire n est visible. |
