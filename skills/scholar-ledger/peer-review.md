# Mettre l’étude à l’épreuve avant de rédiger

Chercher ce qui ferait changer la réponse et ce que le lecteur peut se passer de lire. Approfondir l’enquête autant que nécessaire. Ne viser l’exhaustivité dans la restitution que sur demande explicite.

## Préparer un brief interne

Avant de rédiger, préciser pour soi :

- Qui lit, pour décider, expliquer ou faire quoi ? Quel cas concret permettra de vérifier sa compréhension ?
- Quelle réponse les faits permettent-ils aujourd’hui ? Sur quelle hypothèse repose-t-elle ? Quelle autre réponse reste plausible ?
- Quelles sources ou quels calculs départagent ces réponses ? Quelle observation manque ? Que coûterait une erreur ?

Déclencher une revue indépendante si une erreur aurait des conséquences importantes ou si une incertitude peut changer la réponse. Par exemple, contester une garantie de restauration avant de conseiller une purge. Pour une retouche locale sans incidence sur le sens, relire directement le passage.

**Tester la sensibilité quand elle peut changer le verdict.** Sur une fenêtre courte, chercher si une journée, un groupe ou une hypothèse domine l’écart. Choisir une comparaison symétrique et justifiable (par exemple les mêmes jours de semaine dans les deux périodes). Garder le résultat complet comme référence, puis refaire le calcul avec cette variante. Si l’interprétation change, présenter les deux résultats et borner la conclusion. Ne pas écarter un point parce qu’il dérange, ni inventer un test lorsque les données manquent.

## Choisir les regards selon le risque

Retenir quelques profils complémentaires dont les objections pourraient modifier l’étude. Adapter chaque mandat au cas précis. Les profils sont des angles de lecture, sans effectif imposé ni rubrique à leur consacrer.

| Profil | Mandat possible |
| --- | --- |
| Researcher | Refaire le calcul à la source. Quel biais de sélection ou quelle cause concurrente expliquerait le résultat ? |
| Principal Engineer | Suivre un objet de bout en bout. Dans quel enchaînement la garantie annoncée cesse-t-elle de tenir ? |
| FinOps | Comparer les coûts à service rendu égal. Quel poste omis ou changement de volume inverserait le classement ? |
| CTO | Confronter la proposition au statu quo. Quel engagement difficile à défaire ou quel projet sacrifié changerait la décision ? |
| SRE | Dérouler une panne puis la reprise. Quel signal permet de distinguer un service rétabli d’une collecte interrompue ? |
| Security Engineer | Suivre les données et les droits à chaque frontière. Quel accès contredit la confidentialité promise ? |
| Designer | Faire lire la comparaison sans le commentaire. Quelle échelle, proximité ou hiérarchie induit une conclusion erronée ? |
| Editor | Repérer la réserve enfouie qui change le verdict. Quel passage peut disparaître sans perte de sens ni de preuve ? |
| Lecteur cible | Avec le seul contenu prévu pour le lecteur, reformuler la réponse et appliquer la règle au cas concret. Où faut-il deviner ? |

Si la délégation est autorisée et disponible, lancer les lectures en parallèle, en lecture seule. Donner à chacun la question, son mandat et les seuls éléments nécessaires et autorisés. Masquer secrets, identifiants privés et liens de conversation. Ne rien transmettre hors du cadre de confidentialité permis. Ne pas communiquer les avis des autres ni souffler la réponse attendue. Interdire toute nouvelle délégation, modification ou publication.

**Pour vérifier un fait décisif, séparer reconstruction et comparaison.** Un seul relecteur peut suffire.

1. Dans un contexte vierge si possible, donner la question neutre, le périmètre demandé et l’accès aux sources brutes autorisées, sans brouillon, résultat ni méthode proposée. Demander ce qu’elles établissent, avec le passage ou les champs lus, le calcul refait et les limites de couverture.
2. Une fois cette réponse obtenue, la confronter à l’affirmation, aux commandes réellement exécutées, à leurs sorties et à la formule de l’auteur. Localiser le premier écart. Rejouer la même commande teste la reproductibilité, pas le choix des données. Si l’export lui-même est contesté, chercher une autre preuve ou laisser la question ouverte.

Si la délégation est impossible, faire soi-même le contrôle par une autre voie si possible. Pour une seconde lecture requise mais impossible, signaler l’auto-relecture à la livraison et préciser les vérifications manquantes. Ne pas qualifier d’indépendante une lecture qui a hérité du raisonnement initial.

## Demander un verdict exploitable

Pour chaque point contesté, citer l’affirmation, donner le contre-exemple le plus probant et expliquer son effet sur la réponse. Fournir la preuve vérifiable ou indiquer comment tester le scénario s’il reste hypothétique. Conclure : **conserver, nuancer, retirer ou suspendre le jugement**. Proposer la correction minimale. Une objection sans conséquence pour le lecteur peut rester dans le brief. Ne pas inventer de défaut pour remplir le mandat.

Exemple fictif : « La sauvegarde est restaurable » s’appuie sur un journal d’écriture. Une copie illisible reste compatible avec ce journal. Écrire « L’écriture a réussi » et, si la purge dépend de la restauration, suspendre la recommandation jusqu’à vérification par une restauration.

## Arbitrer et alléger

Revenir aux sources pour départager les avis, sans voter. Vérifier si les objections portent sur le même périmètre. Si le désaccord persiste, borner la conclusion à ce qui résiste et nommer l’observation qui trancherait. Arrêter lorsque les objections décisives sont résolues ou que leur effet sur la réponse est explicite.

Rédiger à partir de ce verdict. Pour chaque paragraphe, chiffre, figure ou note, demander : **si je l’enlève, que devient-il plus difficile de comprendre, de vérifier ou de faire ?** Si rien ne change, couper. Garder la preuve près de l’affirmation et toute réserve décisive dans le texte. Livrer la réponse, ses raisons et ses limites, sans reproduire le brief ni le déroulé des échanges.

Contrôler ensuite le rendu construit selon [les consignes de production](SKILL.md). L’avis du Designer sur la représentation ne valide pas l’affichage réel. Sur petit écran, lire chaque panneau sans la légende finale : peut-on identifier ce qui varie et ce qui reste commun ? Si une correction visuelle change la lecture des données, revérifier la conclusion concernée.
