# Lire et vérifier des chiffres

Une phrase suffit pour un résultat isolé. Le graphique révèle une relation, le tableau permet de vérifier les valeurs et le texte en explique la portée. Garder les trois si chacun remplit son rôle. Supprimer la répétition d’une fonction, pas la réutilisation des mêmes données. Dans `examples/quantitative.html`, le calcul donne le seuil de rentabilité. Les deux profils montrent ce que le total trimestriel masque : en février, B peut coûter plus cher que A.

## Contrôle à la source

- **Identifier la mesure.** Confronter la question, la requête réellement exécutée si disponible et le champ effectivement lu dans la réponse ou l’export daté. Vérifier définition, unité, période et filtres. En cas d’écart, retrouver la bonne extraction ou renommer la mesure et revoir la conclusion si elle répond encore à la question.
- **Établir la couverture.** Distinguer zéro explicite, résidu non nul et donnée absente. Pour convertir une absence en zéro, établir à la fois que le poste est couvert (filtres, pages, période) et que la source garantit cette convention. Sinon, indiquer « non disponible » et borner les totaux et variations qui en dépendent.
- **Recalculer.** Pour chaque résultat décisif, repartir des valeurs brutes avec un outil de calcul si disponible. Contrôler les séries en bloc. Vérifier la formule par une autre voie quand c’est possible (total de contrôle, opération inverse, autre agrégation). Garder dans le brief le repère source, les entrées et l’opération nécessaires pour reproduire le résultat. Si un écart reste inexpliqué, suspendre la conclusion qui en dépend.

## Déclencheurs graphiques avant rédaction

Parcourir les conclusions du brief. Pour chaque phénomène central, essayer en priorité la représentation correspondante. La retenir si elle épargne au lecteur un calcul ou révèle une relation difficile à repérer. Un tableau déjà prévu ne dispense pas de cet examen.

| Phénomène | Représentation à essayer | Vérification |
| --- | --- | --- |
| Plusieurs contributions expliquent un écart | Waterfall | Les étapes relient les deux totaux sans double compte. |
| Effets volume et prix | Décomposition graphique, en isolant le solde | Préciser le prix de référence et le volume auquel s’applique l’écart de prix. |
| Hausses et baisses se compensent | Barres divergentes | Zéro commun et contributions signées dans la même unité. |
| La composition change entre périodes | Barres empilées | Catégories stables, sans chevauchement. Distinguer parts et montants. |
| Deux grandeurs évoluent différemment | Courbes en indice base 100 | Même période de référence, valeurs initiales positives indiquées, lacunes visibles. |
| Rupture ou dérive à dater | Série temporelle dédiée | Dates et unités lisibles ; annoter l’événement sans présumer de causalité. |

## Vérifier ce que le lecteur doit calculer de tête

Avant de supprimer une figure, masquer le tracé et refaire la comparaison à partir du texte et du tableau. Faut-il soustraire plusieurs colonnes, estimer des proportions, repérer un changement de rang ou rapprocher des variations opposées ? Si cette comparaison porte le message, la rendre visible dès la première lecture. Un tableau donne les montants exacts ; des barres divergentes autour de zéro peuvent révéler que deux postes se compensent. Ce sont deux usages distincts des mêmes données.

Composer le parcours de lecture dès le plan. Placer la vue d’ensemble près du verdict, puis les figures explicatives près des questions qu’elles résolvent. Essayer de remplacer un paragraphe de chiffres par un tracé directement légendé ou d’intégrer des barres au tableau avant d’ajouter un bloc. La sobriété porte sur l’effort du lecteur, pas sur le nombre de figures.

## Sélectionner les contributions

**Distinguer le total, ses composantes et le rythme.** Une composante stable peut coexister avec une hausse globale. Ouvrir sur le périmètre demandé et nommer ce qui explique l’écart. Si les périodes ou les volumes diffèrent, vérifier le résultat à durée ou charge comparable. Garder les deux mesures lorsqu’elles répondent à deux questions : « combien a-t-on payé ? » et « le coût par jour ou par opération a-t-il changé ? ». Préciser le dénominateur ; ramener au jour ne corrige pas une différence de charge.

Examiner tous les postes avant de choisir ceux à montrer. Pour une grandeur additive, comparer leur poids dans chaque total et leur contribution signée à la variation (arrivée moins départ). Un gros poste stable explique le niveau ; un petit poste qui apparaît peut expliquer la hausse. Examiner séparément les hausses et les baisses : dans un exemple fictif, +12 k€ et −11 k€ expliquent un solde de +1 k€ que leur regroupement masquerait. Quand les mouvements se compensent, montrer les montants plutôt que des parts du solde net.

Nommer les postes dont l’omission changerait l’explication ou la décision. Éviter les classements de taille fixe et les seuils sans justification métier. Réserver le détail exhaustif aux demandes explicites.

Regrouper les autres postes connus sous « Autres ». Fixer la sélection sur toute la comparaison, puis sommer les mêmes catégories à chaque date. Avant arrondi, vérifier que les lignes nommées et « Autres » retrouvent chaque total et que leurs variations retrouvent l’écart global. Isoler tout écart inexpliqué au lieu de l’absorber dans « Autres ». Pour un taux, agréger séparément numérateurs et dénominateurs avant de recalculer le rapport.

## Choisir la précision utile

Calculer sur les valeurs brutes et arrondir à l’affichage, sauf règle de facturation documentée. Garder la même unité et la même précision pour les valeurs comparées. Pour un budget de plusieurs milliers d’euros, préférer 12,4 k€ à 12 398,27 € si les centimes ne changent rien. Pour un coût par appel très faible, changer de dénominateur : 0,000004 € par appel se lit 4 € par million d’appels.

Vérifier sur les valeurs non arrondies le signe, le classement et le franchissement des seuils. Si l’affichage efface une différence décisive ou transforme un résidu en zéro, affiner toute la comparaison, changer d’unité ou indiquer une borne telle que « < 0,01 € » pour un montant positif. Ne pas suggérer une précision supérieure à celle de la mesure.

Appliquer la même précision à une mesure dans le texte, les tableaux, les libellés SVG, les légendes et les descriptions accessibles. Pour une cascade budgétaire, calculer les positions et les écarts avant arrondi. Si les montants affichés ne s’additionnent plus exactement, le préciser en légende plutôt que réintroduire les centimes ou ajuster arbitrairement un poste. Conserver les décimales utiles des prix unitaires.

## Choisir selon la question

| Question | Forme et règle de lecture |
| --- | --- |
| Quand la tendance change-t-elle ? | **Courbes** : espacer les dates selon le temps écoulé, interrompre le trait aux lacunes. Nommer chaque série au bout du trait. Signaler un axe tronqué. Éviter les doubles axes. |
| Qui contribue le plus ? | **Barres simples** : partir de zéro, trier par valeur sauf ordre naturel, écrire catégorie et valeur aux extrémités. Orienter à l’horizontale pour les noms longs. |
| De quoi se compose chaque total ? | **Barres empilées** : segments disjoints, ordre stable, total visible. À 100 %, donner aussi l’effectif. Pour comparer des segments sans base commune, les séparer. |
| Où se concentrent les observations ? | **Histogramme** : classes numériques contiguës, bornes explicites, par exemple [100 ms, 150 ms[. Préférer des largeurs égales ; sinon encoder l’effectif par l’aire et marquer la densité en ordonnée. |
| Quelle part représente un poste ? | **Donut** : une part dominante et son complément, total positif connu au centre, parts nommées directement. Pour départager des parts proches ou plusieurs périodes, préférer des barres. |
| Comment passe-t-on du départ à l’arrivée ? | **Waterfall** : ancrer les deux totaux à zéro, faire flotter chaque variation signée depuis le cumul précédent, relier les paliers. Expliquer tout résidu. |
| Quel profil précède la dernière valeur ? | **Sparklines** : seulement si le profil apporte une information que les chiffres voisins ne donnent pas, par exemple un pic suivi d’un retour au niveau initial. Écrire période et dernière valeur à côté. Même fenêtre et même échelle entre lignes comparées. Pour dater ou mesurer une rupture, préférer une série dédiée avec axes et repère daté. |
| Quels écarts lire dans une colonne ? | **Data bars** : placer une barre proportionnelle à côté du nombre, sur une échelle commune annoncée. Pour des signes opposés, partager une origine intérieure. Conserver les chiffres alignés. |
| Les groupes suivent-ils le même profil ? | **Small multiples** : un panneau titré par groupe, mêmes axes et même durée. Empiler sur mobile sans changer l’ordre. |
| Où en est-on par rapport à la cible ? | **Bullet chart** : barre du réalisé depuis zéro, trait transversal pour la cible, deux valeurs nommées. Préciser le sens favorable et la source du seuil ; omettre les plages arbitraires. |
| Quelles cases se distinguent ? | **Heatmap** : matrice aux axes ordonnés, intensité croissante pour une quantité, deux directions autour d’une référence explicite pour un écart. Fournir l’échelle et les valeurs en clair. Distinguer « absent » de zéro. |

## Composer avant de dessiner

Partir des deux valeurs que le lecteur doit rapprocher. Les placer sur une même grille, puis réserver les gouttières pour la graduation la plus longue, les noms en bout de trait et les unités. Le domaine des données occupe la place restante. Mesurer la colonne de texte ou le panneau, pas la fenêtre : à 800 px, le retour de la légende en marge peut rétrécir le graphique.

| Place nécessaire | Composition |
| --- | --- |
| Dans une phrase | `<svg class="chart spark" viewBox="0 0 70 16" aria-hidden="true">` pour le profil seul. Laisser les chiffres et les dates en HTML. |
| Dans une cellule | Une barre ou une sparkline sans texte SVG. Aligner les origines et les colonnes de chiffres. |
| Une comparaison | Dans `figure`, placer `<div class="plot"><svg class="chart" height="202">…</svg></div>` puis `figcaption`. Adapter la hauteur aux lignes de texte. |
| Plusieurs profils | Regrouper les `.plot` dans un seul `<div class="multiples">`. Aligner titres, origines, graduations et seuils. Garder les mêmes bornes, même après empilement. |
| Figure complexe | Isoler le détail qui explique l’écart si la vue d’ensemble le masque. Indiquer tout changement d’échelle entre vue et détail. |

Dans `.plot`, omettre le `viewBox` : les abscisses en pourcentage suivent la largeur disponible, les ordonnées et les décalages de texte restent fixes. Par exemple, placer la dernière valeur à `x="100%"` et son nom à `x="100%" dx="8"` avec `.start`. Utiliser `line` pour les segments en pourcentage ; `path d` attend des nombres. Garder l’EB Garamond héritée à taille stable. Si les noms se touchent, décaler les libellés, alléger les graduations ou séparer les séries.

## Conventions du Cahier de recherche

- **Unités.** En français, virgule décimale, espace fine insécable entre milliers (U+202F), insécable avant l’unité (U+00A0). Préciser quel dollar dès la première occurrence. Répéter la devise sur **chaque montant**, même zéro, borne, cellule, graduation, variation et annotation. Dans les cellules, écrire aussi les mesures, les effectifs et les dénominateurs : `125 ms`, `6 682 vCPU-h`, `863 runs`, `27 866 jobs`, `19,1 %`, `7,84 $/1 000 jobs`. Éviter les intitulés redondants : « Spot » suffit si les cellules indiquent les vCPU-h. Ne pas suffixer les dates, identifiants, indices sans dimension et marqueurs d’absence.
- **Exception de mise en page.** Construire d’abord avec les unités. En cas de chevauchement, de texte rogné ou de débordement constaté, raccourcir les libellés ou scinder le tableau, puis vérifier à nouveau. Si le défaut persiste, mutualiser seulement l’unité commune ou le dénominateur concerné dans un en-tête toujours visible. Garder la devise dans chaque cellule. Consigner dans le contrôle interne la largeur, le défaut et la solution retenue. La densité supposée ne suffit pas.
- **Tableau.** Utiliser `<table class="quant">`, un `caption`, des `th scope="col"` et `th scope="row"`. Garder les noms à gauche et une précision constante par colonne. Utiliser `class="num"` pour aligner une première colonne numérique à droite ou garder une valeur compacte dans le texte. Scinder une table trop large avant de recourir à `<div class="scroll" role="region" aria-label="Factures mensuelles" tabindex="0">` autour de la table.
- **Palette Scholar Ledger.** Dans l’ordre des catégories : `.series` (bleu), `.series-2` (vert), `.series-3` (ocre), `.series-4` (violet). Conserver la correspondance après tri et entre figures. Au-delà, grouper ou séparer les panneaux. Aucune couleur hexadécimale dans les notes. Réserver `.reference` aux axes et au comparateur, `.annotation` au point décisif.
- **Tracé.** Appliquer `.trace` aux courbes, `.guide` aux repères et `fill="currentColor"` aux surfaces. Sur `text`, combiner `.direct` et `.start` ou `.end` pour ancrer un nom près du trait. Relier une annotation courte à la valeur concernée, sans masquer le tracé. Doubler la couleur par un nom, un signe, une forme ou des tirets. Identifier explicitement une projection, même si son trait est discontinu.
- **Alternative.** Donner au SVG `role="img"`, `aria-labelledby` vers son `title` et `aria-describedby` vers son `desc`, avec des identifiants uniques. Décrire le résultat et l’exception en mots, fournir les données utiles en HTML. Une miniature entièrement redondante peut être masquée avec `aria-hidden="true"`. Rien d’essentiel au seul survol.

Exemple de cellule : 60 € sur une échelle de 0 € à 100 € annoncée dans la légende. Mettre la valeur dans la cellule voisine pour conserver l’alignement.

```html
<td><svg width="80" viewBox="0 0 100 10" aria-hidden="true">
  <rect class="series" width="60" height="10" fill="currentColor"/>
</svg></td><td>60 €</td>
```

## Relire avant livraison

1. **Source et périmètre.** Retrouver la requête, la version du tarif ou l’export daté. Contrôler période, fuseau, couverture, exclusions, doublons, dénominateur, taxes et remises. Isoler les périodes partielles. Si le numérateur couvre davantage de ressources que le dénominateur, nommer les deux populations au point de lecture. Vérifier aussi les titres et les légendes.
2. **Calcul.** Rapprocher les valeurs publiées des résultats du contrôle à la source. Vérifier sens, date et source du taux de change, Go contre Gio, durée et unités composées. Distinguer variation relative et points de pourcentage. Arrondir à la fin, sauf règle de facturation documentée ; expliquer les écarts de somme.
3. **Statut.** Séparer mesures, calculs dérivés et simulations dès le résumé et dans les figures. Nommer les paramètres inconnus et tester le seuil de bascule. Ne pas extrapoler une économie réalisée depuis un scénario.
4. **Concordance.** Suivre une valeur extrême et un cas limite du tableau jusqu’au texte et aux coordonnées SVG. Vérifier signes, longueurs, graduations, dates, totaux et légende. Une donnée absente ne vaut pas zéro.
5. **Lecture.** Après `scholar build`, examiner à taille réelle les sept largeurs du [skill](SKILL.md) en Ivoire et Graphite. Suivre chaque trait jusqu’à son nom : aucun trait ne traverse du texte, aucune annotation ne cache une valeur. Vérifier repli des légendes, unités solidaires, libellés non rognés, navigation clavier et alternative sans couleur. Viser au moins 4,5:1 pour le petit texte et 3:1 pour les marques nécessaires contre leur fond adjacent.

6. **Conformité éditoriale.** Sur le rendu final, examiner toutes les cellules numériques, totaux compris. Pour chaque nombre nu, vérifier l’exception ou rétablir l’unité. Reprendre les déclencheurs du brief : quelle comparaison décisive exige encore de parcourir plusieurs lignes ou de calculer de tête ? La rendre visible. Retirer les lignes qui ne servent ni l’explication ni la vérification, sauf inventaire demandé. Relire le chapeau, les titres et les figures seuls : ils doivent livrer le même verdict et la même limite que la note entière.

Activer explicitement les boutons Ivoire et Graphite. Changer seulement la préférence système ne suffit pas lorsque le bouton Ivoire est sélectionné.

## Fondements et conventions

[Tufte](https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/) décrit la sparkline intégrée au texte. Le [Visual Vocabulary du Financial Times](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary) et [Datawrapper, Chartable](https://www.datawrapper.de/blog) donnent des exemples de choix graphiques. L’ONS détaille [le texte des graphiques](https://service-manual.ons.gov.uk/data-visualisation/guidance/chart-text) et [les annotations](https://service-manual.ons.gov.uk/data-visualisation/guidance/annotations). Ces guides orientent la composition ; ils ne prouvent ni les chiffres de l’étude ni la supériorité universelle d’une forme.

Pour les alternatives et le contraste, consulter le [W3C WAI, images complexes](https://www.w3.org/WAI/tutorials/images/complex/) et les [WCAG 2.2](https://www.w3.org/TR/WCAG22/) (1.4.1, 1.4.3, 1.4.11). Pour l’écriture des sommes et les espaces insécables, voir la [Vitrine linguistique de l’OQLF](https://vitrinelinguistique.oqlf.gouv.qc/). Répéter la devise à chaque graduation, choisir ces encres et limiter les donuts sont des conventions du Cahier.
