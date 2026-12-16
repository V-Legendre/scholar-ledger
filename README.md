# Scholar Ledger

Carnets techniques HTML autonomes. Node.js 20+ et npm. Depuis ce checkout, sous macOS ou Linux :

```sh
npm ci --ignore-scripts
mkdir -p "$HOME/.local/bin" "$HOME/.agents/skills"
ln -s "$PWD/scholar.mjs" "$HOME/.local/bin/scholar"
ln -s "$PWD/skills/scholar-ledger" "$HOME/.agents/skills/scholar-ledger"
```

Garder le checkout en place et `~/.local/bin` dans le `PATH`. Si un nom existe déjà, vérifier sa cible avant installation. Relancer l’agent si nécessaire pour découvrir le skill global.

## Releases GitHub

Depuis la racine du dépôt, avec mise, Node.js 20+, npm, Git, Bash, tar et shasum :

```sh
mise run build
mise run publish v0.1.0 --dry-run
mise run publish v0.1.0
```

Le build produit `dist/release/scholar-ledger.tar.gz` et `SHA256SUMS`. Il teste le CLI et le rendu d’un exemple après extraction dans un dossier temporaire. L’archive contient les dépendances npm, les ressources, les exemples, le thème et le skill. Node.js reste requis à l’exécution.

La simulation utilise les fichiers suivis du checkout sans contacter GitHub. La publication nécessite `gh` authentifié avec les droits d’écriture sur `V-Legendre/scholar-ledger`, un checkout propre et un commit identique au dernier commit de `main` sur GitHub. Elle reconstruit l’archive depuis ce commit, puis crée le tag et la release avec les deux fichiers. Ne pas créer le tag au préalable.

## Installation depuis une release

Avec Node.js 20+ disponible dans le `PATH` et mise activé dans le shell :

```sh
mise use -g 'github:V-Legendre/scholar-ledger[asset_pattern=scholar-ledger.tar.gz]@0.1.0'
scholar list --json
```

Pour installer la dernière version éligible, remplacer `@0.1.0` par `@latest`. Le réglage `minimum_release_age` de mise peut masquer une release récente pendant 24 h.

Pour rendre le skill accessible aux agents, créer un lien vers la version installée par mise :

```sh
mkdir -p "$HOME/.agents/skills"
skill="$HOME/.agents/skills/scholar-ledger"
if [ ! -e "$skill" ] && [ ! -L "$skill" ]; then
  root=$(mise where github:V-Legendre/scholar-ledger) && ln -s "$root/skills/scholar-ledger" "$skill"
fi
```

Si un lien existe déjà, vérifier sa cible avant de le remplacer. Après une mise à jour, actualiser le lien si le chemin de version a changé. Pour partager des notes, renseigner `SCHOLAR_LEDGER` avec le chemin absolu du clone du site partagé.

## Utilisation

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

`scholar archive <id>` et `scholar trash <id>` changent uniquement l’état de la note personnelle. `scholar restore <id>` la remet dans la liste active. Les fichiers restent récupérables, les publications restent en ligne. `list --json` inclut les trois états (`active` par défaut, `archived`, `trash`).

Depuis Merlin, `scholar new "Titre" "t3-thread://v2/<environnement>/<fil>"` associe la nouvelle note au fil. `scholar link <id> "<lien T3>"` permet d’associer une note existante ou de corriger son origine. Ces métadonnées restent personnelles. `scholar shared --json` lit les publications du clone local sans le synchroniser.

### Emplacement des notes

`scholar config` affiche les deux chemins actifs. Pour les changer dans le terminal et dans Merlin, créer `~/.scholar-ledger/config.json` sur la machine qui héberge le serveur. Chaque champ est facultatif, avec un chemin absolu :

```json
{
  "home": "/Users/moi/Documents/notes-sre",
  "ledger": "/Users/moi/Documents/Projects/sre-ledger"
}
```

Les notes personnelles sont sous `home/studies/`. Ce dossier peut être dans un dépôt Git personnel ; Scholar ne le pousse pas. `ledger` désigne le clone séparé de `ouihelp-tech/sre-ledger`. Les variables `SCHOLAR_HOME` et `SCHOLAR_LEDGER` ont priorité. Aucun fichier n’est déplacé automatiquement. Actualiser la bibliothèque dans Merlin après un changement. `scholar path <id>` affiche le chemin de la source.

### Partager une note depuis Merlin

Les notes restent personnelles, y compris après `build`. Demander à Merlin « Prépare le partage de migration-eks » : il lit la note et le catalogue, propose une rubrique et des labels, puis attend vos corrections ou votre accord. Il utilise son propre modèle. En CLI, choisir soi-même le classement :

```sh
scholar publish migration-eks --json
scholar publish migration-eks --section Architecture --label EKS --label AWS --json
# Après relecture, reprendre le classement validé :
scholar publish migration-eks --section Architecture --label EKS --label AWS --apply
scholar list --json
scholar unpublish migration-eks --apply
```

Sans `--apply`, les deux commandes affichent un aperçu JSON sans écrire. Avec `--apply`, ajouter `--json` pour obtenir le résultat structuré. Prérequis : `gh` authentifié sur github.com et clone `ouihelp-tech/sre-ledger` sur `main` à côté du checkout Scholar (ou `SCHOLAR_LEDGER` absolu). Chaque opération de partage vérifie via GitHub que Pages est privé et sert `main:/`, puis découvre son URL.

Après validation, utiliser `--apply --push` **à la place de** `--apply` pour committer les seuls fichiers du partage et envoyer le changement sur `main`. Le clone doit être propre et synchronisé. `pushed` indique un envoi Git, `unchanged` une absence de changement. La mise en ligne ou le retrait effectif dépend du déploiement Pages. En cas d’échec après commit, examiner le clone avant de reprendre l’envoi. Un retrait ne purge pas l’historique Git.

Avec `--apply` seul, l’export reste local. Dans `list`, `shared-local` indique la présence dans le catalogue local, avec l’URL cible mémorisée au dernier export ; `personal` indique une note personnelle et `unknown` un catalogue indisponible pour une note déjà exportée.

L’index par rubrique, `ledger.json` (UUID, titre, rubrique, labels), `.nojekyll` et les rendus `<uuid>.html` sont générés à la racine. Relire le contenu et les liens : le CLI retire les commentaires HTML et bloque certains chemins locaux courants, mais ne détecte pas tous les renseignements privés. Répéter `publish` pour actualiser la copie à URL stable. `unpublish` conserve la note personnelle.

### Source indépendante

```sh
node scholar.mjs build examples/architecture.html
open dist/architecture.html
```

`scholar build chemin/source.html [dossier]` écrit sous le même nom dans le dossier indiqué (`dist` par défaut). Conserver le `<title>` initial puis rédiger le corps en HTML. Les scripts, styles personnalisés et chargements externes sont refusés. Les liens bibliographiques HTTP(S) restent cliquables et les références SVG doivent être locales (`#service`, `url(#arrow)`). Partager uniquement le HTML généré.

Le gabarit « Cahier de recherche » embarque EB Garamond (romain et italique, licence SIL OFL), les thèmes Ivoire par défaut, Graphite et Auto, et les définitions SVG. Les légendes et notes numérotées passent de la marge au fil du texte sous 800 px. Voir [le skill](skills/scholar-ledger/SKILL.md) pour les conventions.
