---
name: scholar-ledger
description: Créer ou réviser une étude technique HTML Scholar Ledger avec notes marginales, tableaux et schémas SVG autonomes.
---

Depuis la racine du dépôt Scholar Ledger, lire `examples/architecture.html`. Travailler dans une source hors de `dist/`. Commencer par `<title>…</title>` puis le contenu HTML, sans enveloppe, scripts, CSS ni ressources distantes.

Poser la question, donner la conclusion et sa contrepartie. Séparer observations, hypothèses et points à vérifier. Citer les sources près du passage concerné dans `.annotated > aside`. Signaler les données fictives. Employer les tableaux pour comparer des valeurs, les figures pour expliquer un mécanisme.

Pour les schémas, reprendre la structure de l’exemple avec un titre et une description accessibles, identifiants uniques. Placer les formes par leur coin supérieur gauche avec `<use href="#service" x="10" y="20"/>`. Ajouter les libellés séparément. Noms des technologies en texte, aucun logo.

| Identifiant | Dimensions | Sens |
|---|---|---|
| service | 150 × 40 | Composant |
| replicas | 118 × 40 | Instances multiples |
| storage | 168 × 67 | Stockage persistant |
| queue | 150 × 40 | File |
| decision | 120 × 64 | Condition |
| event | 24 × 24 | Événement |
| actor | 24 × 46 | Acteur |

Tracer les périmètres avec `<rect class="boundary">` aux dimensions utiles. Un chemin `.line` par flux, `marker-end="url(#arrow)"`. Réserver les pointillés aux flux conditionnels, `.accent` et `#rust` au trajet étudié. Légender chaque figure.

Exécuter `node scholar.mjs build chemin/source.html` et vérifier le rendu du fichier produit, en particulier les flèches, les notes et les deux thèmes. Fournir son chemin au lecteur.
