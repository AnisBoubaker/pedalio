# Mapping Jira CSV - Pedalio

## Import 1 - Epics

Fichier: `pedalio-jira-epics.csv`

| Colonne CSV | Champ Jira suggere | Note |
| --- | --- | --- |
| Project Key | Project / Space | Peut etre ignore si l'import cible deja le projet |
| Issue Type | Issue Type / Work type | Valeur attendue: `Epic` |
| Summary | Summary | Obligatoire |
| Epic Name | Epic Name | Garder unique |
| Description | Description | Contexte de l'epic |
| Priority | Priority | Mapper si les valeurs existent |
| Labels | Labels | Importer comme labels |
| Assignee | Assignee | Laisser non mappe ou vide |
| External ID | Champ texte custom optionnel | Permet de garder `PED-EPIC-XX` visible |

## Import 2 - Stories

Fichier: `pedalio-jira-stories-all.csv`

| Colonne CSV | Champ Jira suggere | Note |
| --- | --- | --- |
| Project Key | Project / Space | Peut etre ignore si l'import cible deja le projet |
| Issue Type | Issue Type / Work type | Valeur attendue: `Story` |
| Summary | Summary | Obligatoire |
| Description | Description | Contient le contexte et les criteres de test |
| Priority | Priority | Mapper si les valeurs existent |
| Story Points | Story Points | Mapper si le champ existe |
| Labels | Labels | Importer comme labels |
| Epic Link | Epic Link / Parent epic | Importer apres les epics |
| Assignee | Assignee | Laisser non mappe ou vide |
| External ID | Champ texte custom optionnel | Permet de garder `PED-US-XXX` visible |
| Dependencies | Issue Links ou champ texte | Plus simple: champ texte au premier import |
| Planned Sprint | Champ texte ou label | Ne pas mapper au champ Sprint si les sprints Jira n'existent pas |
| Team Split | Champ texte ou label | Aide pour repartir les cas de test entre les deux equipes |

## Utilisateurs et assignation

Ne pas renseigner `Assignee` maintenant. Les comptes Jira des etudiants ne sont pas connus, et l'objectif principal est d'importer une base de backlog et de tracabilite. Apres inscription des etudiants dans chaque instance:

- assigner des stories manuellement si necessaire;
- laisser les issues non assignees si les etudiants travaillent surtout dans QAlity;
- utiliser QAlity pour que les createurs et executeurs de tests soient les comptes reels.
