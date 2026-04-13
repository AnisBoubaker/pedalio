# Export Jira - Pedalio

## Objectif

Ce dossier contient des fichiers CSV pour recreer le backlog Pedalio dans Jira, avant l'implementation du code. Ils sont prevus pour deux instances Jira distinctes, une par equipe, sans connaitre a l'avance les comptes des etudiants.

Les champs `Assignee` sont volontairement vides. Ce n'est pas bloquant pour importer le backlog: les etudiants pourront s'ajouter dans Jira, puis creer et executer leurs cas de test dans QAlity avec leur propre compte.

## Fichiers

| Fichier | Usage |
| --- | --- |
| `pedalio-jira-epics.csv` | Import des 8 epics |
| `pedalio-jira-stories-all.csv` | Import des 40 user stories |
| `pedalio-jira-stories-equipe-a.csv` | Sous-ensemble de stories pour l'equipe A, 5 etudiants |
| `pedalio-jira-stories-equipe-b.csv` | Sous-ensemble de stories pour l'equipe B, 6 etudiants |
| `jira-field-mapping.md` | Guide de mapping des champs CSV vers Jira |

## Recommendation d'import

Pour chaque instance Jira:

1. Creer un projet Jira Software Scrum ou Kanban, par exemple avec la cle `PED`.
2. Utiliser un compte Jira ayant les droits d'administration necessaires pour l'import CSV.
3. Importer d'abord `pedalio-jira-epics.csv`.
4. Importer ensuite `pedalio-jira-stories-all.csv`.
5. Conserver les fichiers equipe A/B comme support de repartition pedagogique, ou les importer uniquement si chaque instance ne doit contenir que le travail de son equipe.
6. Ne pas mapper `Assignee` tant que les utilisateurs Jira ne sont pas connus.
7. Ne pas mapper `Planned Sprint` vers le champ Jira `Sprint` sauf si les sprints existent deja dans le board Jira. Ce champ peut rester en label, description ou champ texte.

## Notes importantes

- Jira Cloud n'exige que le champ `Summary` pour creer un item, mais il faut mapper les champs utiles pendant l'import.
- Pour rattacher les stories aux epics, importer les epics avant les stories. Les stories utilisent la colonne `Epic Link` avec le nom unique de l'epic.
- Les fichiers CSV n'ajoutent pas automatiquement de configuration Jira: types d'items, statuts, champs custom et options doivent exister dans le projet ou etre mappes vers des champs existants.
- Si l'instance Jira utilise des noms francais pour les priorites ou types, mapper les valeurs pendant l'import ou les remplacer dans le CSV.

## QAlity

Les fichiers ne creent pas de cas de test QAlity. Le backlog sert de source de tracabilite:

- les etudiants creent leurs cas de test QAlity a partir des stories;
- les cas de test peuvent citer les IDs `PED-US-001` a `PED-US-040`;
- les executions QAlity seront naturellement associees aux comptes Jira reels des etudiants apres leur ajout dans chaque instance.

## Sources Atlassian consultees

- Import CSV Jira Cloud: https://support.atlassian.com/jira-software-cloud/docs/import-issues-into-an-existing-space-in-jira-using-csv/
- Import data from CSV: https://support.atlassian.com/jira-cloud-administration/docs/import-data-from-a-csv-file/
- Epic Name / Epic Link: https://support.atlassian.com/jira/kb/epic-name-vs-epic-link/
- Epic Link CSV import notes: https://support.atlassian.com/jira/kb/fix-epic-link-csv-import-format-errors-jira/
