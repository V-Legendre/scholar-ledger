# Écrire une étude que le lecteur peut contester

Exemples fictifs. Ne pas reprendre les chiffres comme données réelles.

## Choisir une entrée selon la question

**Décision.** Partir du critère qui départage les options. Montrer ensuite la meilleure alternative et la condition qui ferait changer d’avis.

> Gardons sept jours de logs en accès direct. Sur les 100 enquêtes du mois, 95 auraient pu démarrer sans restauration. Avec trois jours, seules 80 auraient pu démarrer immédiatement. Les quatre jours supplémentaires coûtent 144 € par mois dans le scénario de transfert.

**Investigation.** Délimiter le symptôme. Confronter les explications aux faits, puis proposer l’observation qui les départage.

> À 14 h 05, le p95 des paiements passe de 180 à 620 ms. Le déploiement s’est terminé trois minutes plus tôt, mais le trafic a doublé dans le même intervalle. Comparons les deux versions à charge égale avant d’attribuer la hausse au déploiement.

**Architecture.** Suivre une requête ou un objet de bout en bout. Montrer où la garantie peut céder.

> Le collecteur écrit chaque lot dans l’index et dans l’archive. Si seule la première écriture réussit, les recherches du jour fonctionnent encore. Sept jours plus tard, la purge doit attendre la confirmation de l’archivage pour éviter de supprimer la seule copie.

**Architecture proposée.** Énoncer la règle, chercher un cas qui la met à l’épreuve, en tirer une conséquence puis décrire le test. Ne pas présenter le test envisagé comme un résultat.

> La cible impose l’ordre de fusion pour les déploiements. Si B échoue, C reste bloqué même si C corrige B. Pour vérifier cette règle en préproduction, provoquer l’échec de B alors que l’image de C est prête, puis vérifier dans le journal qu’aucune tentative pour C ne démarre.

**Procédure pour le même cas.** « Si C attend, recherchez le dernier succès enregistré. Si B a démarré sans succès enregistré, vérifiez l’état de la release et des hooks. Tant que l’issue reste inconnue, ne relancez pas Helm. »

## Faire entendre le raisonnement d’un pair

Un développeur doit reconnaître dans la phrase ce qu’il cherchera dans son outil. Garder la syntaxe française et nommer l’acteur. Ne pas substituer un mécanisme précis à un terme général sans preuve.

- « Le fichier indique la tête de migration » → « Le fichier référence le head Alembic. »
- « Sous un verrou commun, une lecture est effectuée » → « Chaque run prend le même lock, puis consulte le journal. » Ne parler de mutex que si l’implémentation le justifie.
- « Une fois les contrôles exécutés sur le groupe, puis la PR fusionnée, un autre SHA apparaît… » → « Suivez le SHA du squash. Le SHA testé par la merge queue est temporaire. »

## Réviser une phrase sans changer le niveau de preuve

**Test du lecteur.** « Votre image est prête » ne dit pas au développeur s’il doit agir. Suivre son cas : « L’image de C est prête, mais B attend encore la sienne. C reste en file. Au prochain lancement, Actions réexamine B avant C. » Si le déclencheur du prochain lancement reste à décider, le préciser au lieu de promettre une reprise immédiate.

| À éviter | À préférer | Pourquoi |
|---|---|---|
| Dans un contexte de forte croissance, la maîtrise des coûts est un enjeu majeur. | Quelle durée d’indexation permet de servir 95 % des enquêtes sans restauration ? | Ouvrir sur le choix réel, si ce seuil est établi. |
| La solution est robuste et évolutive. | Si l’archive est indisponible, le collecteur conserve les lots sur disque. On ignore combien d’heures de trafic le disque peut absorber. | Décrire la garantie et sa limite. |
| Les résultats sont encourageants. | Les 240 lots envoyés pendant les dix minutes du test sont arrivés. La reprise après saturation du disque reste à tester. | Délimiter le résultat. |
| La mise en production a ralenti les paiements. | Les paiements ont ralenti trois minutes après le déploiement. Le trafic a doublé pendant cet intervalle. | Distinguer chronologie et cause. |
| Le taux d’erreur a doublé. | À volume égal, les erreurs passent de 1 à 2 pour 10 000 requêtes. | Donner l’ordre de grandeur. |
| Il est recommandé de renforcer la surveillance. | Mesurer l’âge du plus ancien lot non archivé avant chaque purge. | Nommer une action vérifiable. |
| Analyse des résultats | Sept jours couvrent 95 enquêtes sur 100 | Donner un titre qui renseigne dès le survol. |
| Il convient de noter que… | Supprimer l’amorce. Commencer par le fait. | Ne pas retarder la lecture. |
| En conclusion, les éléments précédents permettent de mieux appréhender les enjeux. | Supprimer la phrase. | Elle n’ajoute ni décision ni question ouverte. |

Si les mesures manquent, nommer la donnée absente. Ne pas fabriquer la précision de la seconde phrase.

## Exemple de contrôle : quand commence l’archivage ?

Hypothèses : 100 Go/jour à volume stable, 0,40 €/Go/mois dans l’index et 0,04 €/Go/mois en archive. Stockage seul, hors ingestion et restauration.

| Politique | Index | Archive | Coût mensuel |
|---|---:|---:|---:|
| Transfert après sept jours | 700 Go | 2 300 Go | 372 € |
| Copie dès la collecte | 700 Go | 3 000 Go | 400 € |

La copie immédiate coûte 28 € de plus par mois : pendant sept jours, 700 Go existent aux deux endroits. Si le schéma montre deux écritures dès la collecte, retenir 400 €. Si le moment de la copie est inconnu, présenter les deux scénarios.

## Sources de la démarche

Edward Tufte : [Analytical design and human factors](https://www.edwardtufte.com/notebook/analytical-design-and-human-factors/), [Advice for effective analytical reasoning](https://www.edwardtufte.com/notebook/advice-for-effective-analytical-reasoning/), [Beautiful Evidence](https://www.edwardtufte.com/book/beautiful-evidence/). Les exemples et conventions de rédaction sont propres à Scholar Ledger.
