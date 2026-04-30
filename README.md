# Pedalio

Plateforme de partage de velos entre membres.

## Lancer l'application localement

Prérequis: Node.js 24 ou plus récent.

```bash
npm run dev
```

Puis ouvrir http://localhost:3000.

La base SQLite est créée automatiquement dans `data/pedalio.sqlite`.

Compte administrateur initial:

- Email: `admin@pedalio.local`
- Mot de passe: `Admin123!`

Pour repartir d'une base propre:

```bash
npm run reset-db
```
