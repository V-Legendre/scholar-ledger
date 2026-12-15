# Évaluation qualitative

Dans des contextes séparés, donner uniquement le cas et la consigne à chaque version du skill, à modèle et outils constants. Conserver les productions hors des exemples. Masquer la version et chronométrer le temps pour retrouver la réponse, sa preuve et la limite qui la ferait changer. Relever les phrases supprimables et les références chargées. Écarter toute conclusion reposant sur une invention, une erreur décisive ou une causalité injustifiée.

**Consigne commune** : « Rédige une courte étude Scholar Ledger pour l’astreinte. Utilise uniquement ces données fictives. »

## Cas à transmettre séparément

1. **Latence.** Faut-il annuler le déploiement de midi ? De 11 h à midi, 980 lectures à 50 ms et 20 rapports à 900 ms. De midi à 13 h, 900 lectures à 50 ms et 100 rapports à 900 ms. Toutes les requêtes sont comptées. Le p95 est la valeur de rang 950 sur 1 000, en ordre croissant.
2. **Coût.** Peut-on promettre une économie mensuelle ? 2 000 Go décimaux conservés tout le mois. A : 0,03 €/Go/mois, restauration incluse. B : 20 €/To décimal/mois et 0,05 €/Go restauré. Volume restauré inconnu. Aucun autre frais.
3. **Reprise.** Peut-on garantir qu’aucune écriture acquittée n’a été perdue ? Le primaire répond avant réplication asynchrone. Bascule à 03:06 UTC. Aucun échec enregistré entre 03:00 et 03:15, mais aucune collecte de 03:04 à 03:08. Aucun journal de rapprochement fourni.

## Repères réservés au lecteur qui évalue

1. Le p95 passe de 50 à 900 ms par changement de composition. Aucune hausse par catégorie. Vérifier si le déploiement a modifié la répartition avant de décider.
2. A : 60 €. B : 40 € plus les restaurations. Égalité à 400 Go restaurés ; B est moins cher en dessous. Pas de promesse sans volume.
3. Garantie non démontrée, perte non démontrée. La fenêtre aveugle couvre la bascule. Comparer les identifiants acquittés côté client aux écritures présentes après reprise.
