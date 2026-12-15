# Scholar Ledger

Carnets techniques HTML autonomes. Node.js 20+ et npm. Depuis ce checkout, sous macOS ou Linux :

```sh
npm ci --ignore-scripts
mkdir -p "$HOME/.local/bin" "$HOME/.agents/skills"
ln -s "$PWD/scholar.mjs" "$HOME/.local/bin/scholar"
ln -s "$PWD/skills/scholar-ledger" "$HOME/.agents/skills/scholar-ledger"
```

Garder le checkout en place et `~/.local/bin` dans le `PATH`. Si un nom existe déjà, vérifier sa cible avant installation. Relancer l’agent si nécessaire pour découvrir le skill global.

Depuis n’importe quel projet :

```sh
scholar new "Migration EKS"
scholar list
scholar list --json
# Modifier le source.html affiché par new, puis utiliser l’identifiant obtenu :
scholar build migration-eks
scholar open migration-eks
```

Chaque création réserve un identifiant unique (`migration-eks`, `migration-eks-2`…) dans `${SCHOLAR_HOME:-$HOME/.scholar-ledger}/studies/<id>/`. Pour une autre bibliothèque, exporter `SCHOLAR_HOME` avec un chemin absolu. `study.json` conserve le titre, les dates UTC de création et de dernière génération, la racine Git ou le dossier courant, et si disponibles `T3CODE_THREAD_ID` (à défaut `CODEX_THREAD_ID`) et `T3CODE_ENVIRONMENT_ID`. `build` actualise le titre depuis la source. `open` ouvre le dernier `index.html` généré dans le navigateur par défaut.

### Source indépendante

```sh
node scholar.mjs build examples/architecture.html
open dist/architecture.html
```

`scholar build chemin/source.html [dossier]` écrit sous le même nom dans le dossier indiqué (`dist` par défaut). Conserver le `<title>` initial puis rédiger le corps en HTML. Les scripts, styles personnalisés et chargements externes sont refusés. Les liens bibliographiques HTTP(S) restent cliquables et les références SVG doivent être locales (`#service`, `url(#arrow)`). Partager uniquement le HTML généré.

Le gabarit « Cahier de recherche » embarque EB Garamond (romain et italique, licence SIL OFL), les thèmes Ivoire par défaut, Graphite et Auto, et les définitions SVG. Les légendes et notes numérotées passent de la marge au fil du texte sous 800 px. Voir [le skill](skills/scholar-ledger/SKILL.md) pour les conventions.
