# Scholar Ledger pour T3 Code / Merlin

Un seul [fichier JSON](scholar-ledger.json) contient **Ivoire** (clair) et **Graphite** (sombre). Papier, encre, rouge, texte secondaire et filets reprennent les valeurs de [ledger.css](../../ledger.css).

## Importer dans le client web ou bureau

1. Ouvrir **Settings → Appearance → Add theme**.
2. Sous **or import a file**, choisir **Theme file**, ouvrir `scholar-ledger.json` et confirmer avec **Add theme**. On peut aussi coller le JSON.
3. Sélectionner **Scholar Ledger** pour les deux apparences, puis choisir le mode clair, sombre ou système. Ivoire et Graphite partagent le même nom dans la liste.

Pour revenir en arrière, sélectionner le thème précédent pour chaque apparence. Pour réimporter une révision, choisir **Update existing** si l’on souhaite remplacer la copie locale.

## Portée et vérifications

Format T3 v1 : `apps/web/src/themePalette.ts` (lecture et export), `packages/shared/src/themePalettes.ts` (rôles), `apps/web/src/components/settings/ThemeImportDialog.tsx` (import). Merlin doit proposer ce même import. Aucun CSS ajouté : les polices et la mise en page restent celles du client.

Les 61 rôles et 14 styles de syntaxe par mode ont été vérifiés après lecture, export et relecture avec le parseur T3 isolé. Contrastes sRGB calculés sur les couleurs opaques :

| Mode | Texte sur fond principal | Minimum sur 27 paires d’interface | Minimum syntaxe sur fond de code |
|---|---:|---:|---:|
| Ivoire | 14,73:1 | 5,96:1 | 6,02:1 |
| Graphite | 12,77:1 | 5,86:1 | 7,76:1 |

Le thème règle le fond, le texte, le curseur, la sélection et la barre de défilement du terminal. Les couleurs ANSI, les ajouts/suppressions des diffs et les indicateurs de succès n’ont pas de rôle dédié dans ce format. Les contrastes calculés ne couvrent pas les superpositions ni ces couleurs. Aucun contrôle visuel en client : à l’import, vérifier dans chaque mode un diff avec ajouts et suppressions, une sélection dans le terminal et les alertes.
