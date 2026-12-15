# Schémas d’architecture

Le dessin reste visuellement secondaire par rapport au texte de 14,5 px. Viser 13–14 px pour les libellés, 12–13 px pour les notes, environ 1 px pour les traits. Vérifier la taille **rendue** : taille SVG × largeur affichée / largeur du `viewBox`. Pour un dessin de 380 unités, écrire `<svg width="380" viewBox="0 0 380 205">` sans hauteur fixe : il reste centré et peut rétrécir sans s’agrandir. Ne pas réduire la police mobile pour compenser un agrandissement sur grand écran.

Avant de dessiner, formuler la question et identifier le passage que la figure rend superflu. Si elle ne facilite aucune déduction, l’omettre. La légende donne l’interprétation et précise si le cas est simulé.

- Parcours : montrer où les opérations se séparent et à quelle condition elles se rejoignent. Distinguer une dépendance d’un déclenchement automatique.
- Ordres concurrents : pour comparer des séquences, écrire les objets dans l’ordre réel sur des lignes alignées. Pour comparer des états à un instant donné, garder les objets à position fixe.
- Conserver un sens unique par signe dans tout l’article. Vérifier que la conclusion reste visible à 390 px sans défilement horizontal. Si nécessaire, recomposer le dessin ou utiliser un tableau HTML plutôt que réduire le texte.
- Séquence : identifier l’événement qui change la décision. Sans durées mesurées, montrer l’ordre sans suggérer une échelle temporelle.
- Incertitude : délimiter l’intervalle entre deux événements observables. Donner un sens explicite aux hachures (`class="hatched"`) et le doubler d’un libellé lisible en monochrome.

Suivre le trajet que le lecteur doit comprendre. Préciser ce que transportent les flèches. Pour comparer deux architectures, conserver les positions des composants communs.

## Grammaire graphique

Choisir ce que suit le lecteur avant de tracer les flèches.

- **Architecture.** Une flèche indique une relation nommée (appel, lecture, publication). Plusieurs sorties montrent des dépendances possibles, sans implication de simultanéité. Encadrer les frontières réelles. Un module chargé dans un processus appartient à son bloc.
- **Trajet déterminé.** Suivre une seule opération sur un axe continu. Écrire le protocole ou le port près du trait. Ne pas dessiner de décision si les autres issues ne sont pas représentées.
- **Choix exclusif.** Placer le losange `decision` chez le composant qui tranche. Poser une question courte, étiqueter chaque branche en pointillés et préciser le cas par défaut ou les issues omises. Pour des règles qui se recouvrent, montrer la priorité effective.
- **Travail parallèle.** Bifurquer sans losange, avec une barre de séparation et un libellé « en parallèle ». Ne réunir les branches que si le traitement attend effectivement leur fin.

Deux exemples de référence pour une même API :

| Vue | Composition | Ce qu’on peut en déduire |
|---|---|---|
| Architecture | Client → proxy → API → stockage ; worker → stockage. Nommer les accès. | API et worker partagent des données ; aucun appel direct entre eux n’est établi. |
| Flux | Dans le proxy, ◇ « Chemin ? » → `/async/…` vers Quart, « sinon » vers Flask, dans un système à deux règles. | Une requête atteint un seul backend. Le losange représente la sélection, pas un processus supplémentaire. |

## Formes

Reprendre `examples/architecture.html` : titre et description accessibles, identifiants uniques. Placer les formes par leur coin supérieur gauche avec `<use href="#service" x="10" y="20"/>`. Ajouter les libellés séparément. Noms des technologies en texte, aucun logo.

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

## Relecture avant livraison

1. Suivre une requête puis une alternative. Une branche peut-elle être prise pour un deuxième appel ? Vérifier les conditions et le sens des échanges dans les sources.
2. Comparer les vues : mêmes noms, mêmes formes pour les mêmes rôles. Distinguer une file logique de son stockage et un processus de son code.
3. Relire le titre, la description accessible et la légende contre le dessin. Signaler les simplifications qui changeraient l’interprétation.
4. Au format mobile et en monochrome, suivre chaque trait jusqu’à sa pointe. Écarter les libellés des contours et préférer deux vues à une réduction de police.
