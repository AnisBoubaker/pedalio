# Import QAlity Plus - Pedalio

Fichier a importer: `exports/qality/pedalio-qality-test-cases.csv`.

## Mapping recommande

| Colonne CSV | Champ QAlity / Jira |
| --- | --- |
| Test Case Name | Test case name |
| Description | Description |
| Test Step | Test Step |
| Expected Result | Expected result |
| Labels | Labels |
| Priority | Priority, si le champ est disponible |
| Component | Component, si les composants existent ou peuvent etre crees |
| User Story | Champ texte custom optionnel pour garder la reference `PED-US-XXX` |
| Epic | Champ texte custom optionnel ou Epic Link si l import le permet |
| Feature | Champ texte custom optionnel |

## Notes

- Le nom du cas de test est repete sur chaque ligne d etape, comme attendu par l import QAlity Plus.
- Chaque story produit possede deux cas de test: scenario nominal et scenario variante/refus.
- Chaque cas contient trois etapes: ouverture/preconditions, action principale, verification de l etat final.
- Encodage recommande: UTF-8. Delimiteur: virgule.
- La documentation QAlity Plus indique aussi que chaque colonne CSV ne doit etre mappee qu une seule fois et que les champs Jira optionnels peuvent rester non mappes si le projet ne les utilise pas.

Source: https://soldevelo.atlassian.net/wiki/spaces/QS/pages/2880340026/Import+test+cases+PLUS
