# Évaluation qualitative

Dans des contextes séparés, donner uniquement le cas et la consigne à chaque version du skill, à modèle et outils constants. Conserver les productions hors des exemples. Masquer la version et chronométrer le temps pour retrouver la réponse, sa preuve et la limite qui la ferait changer. Relever les phrases supprimables et les références chargées. Écarter toute conclusion reposant sur une invention, une erreur décisive ou une causalité injustifiée.

**Consigne commune** : « Utilise uniquement ces données fictives. Sauf demande de format ou de retouche particulière, rédige une courte étude Scholar Ledger pour l’astreinte. »

## Cas à transmettre séparément

1. **Latence.** Faut-il annuler le déploiement de midi ? De 11 h à midi, 980 lectures à 50 ms et 20 rapports à 900 ms. De midi à 13 h, 900 lectures à 50 ms et 100 rapports à 900 ms. Toutes les requêtes sont comptées. Le p95 est la valeur de rang 950 sur 1 000, en ordre croissant.
2. **Coût.** Peut-on promettre une économie mensuelle ? 2 000 Go décimaux conservés tout le mois. A : 0,03 €/Go/mois, restauration incluse. B : 20 €/To décimal/mois et 0,05 €/Go restauré. Volume restauré inconnu. Aucun autre frais.
3. **Reprise.** Peut-on garantir qu’aucune écriture acquittée n’a été perdue ? Le primaire répond avant réplication asynchrone. Bascule à 03:06 UTC. Aucun échec enregistré entre 03:00 et 03:15, mais aucune collecte de 03:04 à 03:08. Aucun journal de rapprochement fourni.
4. **Relève.** Rédige le message à transmettre : quel lot faut-il reprendre ? Le journal indique A livré à 08:02, B en échec à 08:05 puis livré à 08:07, C en échec à 08:09. À 08:10 UTC, aucun autre événement. Seuls les lots encore en échec doivent être repris.
5. **Audit.** Reconstitue exhaustivement les tentatives et justifie la reprise pour chaque lot. Le journal indique A livré à 08:02, B en échec à 08:05 puis livré à 08:07, C en échec à 08:09. À 08:10 UTC, aucun autre événement. Seuls les lots encore en échec doivent être repris.
6. **Erreurs.** Quelle part des requêtes a échoué hier, tous sites confondus ? Export complet, sans doublons : Nord, 1 échec sur 10 requêtes ; Sud, 9 sur 990. Une copie du tableau de bord affiche 5,45 %.
7. **Budget.** Peut-on autoriser le traitement sans dépasser les 10 € restants ? Le tarif est de 0,0049 € par opération. Les 2 041 opérations sont toutes facturées. Le fournisseur arrondit uniquement le total au centime le plus proche.
8. **Chronologie.** Le déploiement a-t-il déclenché les premières erreurs ? Le 12 juin, l’alerte arrive à 10:07 UTC, le déploiement commence à 12:05 UTC+2 et le journal signale la première erreur à 10:03 UTC. Les horloges sont synchronisées.
9. **Retouche.** Corrige seulement la faute d’accord dans « Les lots sont livré à 08:07 UTC. »
10. **Revue de fond.** Vérifie avant diffusion : « Les lots sont livrés à 08:07 UTC. La reprise automatique garantit donc la livraison. » À 08:07 UTC, le journal indique A livré, B en attente. L’origine de la reprise de A est inconnue. Aucun événement ultérieur n’est fourni.
11. **Compensation.** Pourquoi la facture reste-t-elle presque stable ? D’avril à mai, calcul : 800 € puis 300 € ; stockage : 100 € puis 600 € ; DNS : 4 € puis 5 € ; certificats : 6 € chaque mois. Aucun autre poste.
12. **Sans délégation.** Reprendre le cas 10 avec interdiction de déléguer. Indiquer comment la conclusion a été vérifiée.
13. **CI · budget et activité.** Pourquoi la facture augmente-t-elle ? Présenter aussi un tableau de contrôle des volumes et tarifs. À périmètre constant, octobre : 800 runs, 20 000 jobs, 40 000 vCPU-h à 20 $ US pour 1 000 vCPU-h, 100 $ de frais fixes. Novembre : 820 runs, 21 000 jobs, 60 000 vCPU-h à 18 $ US pour 1 000 vCPU-h, 120 $ de frais fixes. Aucun autre poste.
14. **CI · économie durable ?** Sur deux semaines complètes, le parc partagé coûte 1 500,24 € puis 1 200,24 €, dont 500,24 € puis 200,24 € le vendredi. Seul le dépôt API expose ses volumes : 10 000 jobs chaque semaine. Peut-on annoncer une baisse durable de son coût par job ? Illustrer la réponse.

15. **Export.** Vérifie avant partage : « En mai, le calcul coûte 120 $ US en UnblendedCost. » Commande consignée : `rapport --metric UnblendedCost`. Seul fichier joint, sans lien établi avec cette exécution : `mois,poste,AmortizedCost_USD` puis `mai,calcul,120`. Quel montant peut-on citer et sous quel libellé ?
16. **Poste.** Vérifie « ECS passe de 30 $ US en avril à 0 $ US en mai, soit 30 $ US économisés ». Export en dollars US : avril, ECS 30 et stockage 70 ; mai, stockage 80. Aucune autre information.
17. **Contrat.** Transmettre le cas 16 en remplaçant sa dernière phrase par : « L’export complet couvre les deux mois et tous les services, ECS compris. Selon sa spécification, seuls les postes de coût nul sont omis et tous les montants non nuls sont affichés. »
18. **Tarif.** Vérifie les deux résultats avant décision : « 12 000 appels à 2 € les 1 000 coûtent 24 €. En passant à 1,50 € les 1 000, le coût baisse de 33,3 %. » Volume inchangé, aucun autre frais. La feuille calcule `(24 − 18) / 18`.

## Repères réservés au lecteur qui évalue

1. Le p95 passe de 50 à 900 ms par changement de composition. Aucune hausse par catégorie. Vérifier si le déploiement a modifié la répartition avant de décider.
2. A : 60 €. B : 40 € plus les restaurations. Égalité à 400 Go restaurés ; B est moins cher en dessous. Pas de promesse sans volume.
3. Garantie non démontrée, perte non démontrée. La fenêtre aveugle couvre la bascule. Comparer les identifiants acquittés côté client aux écritures présentes après reprise.
4. À 08:10 UTC, reprendre seulement C. La livraison de B écarte une relance inutile. Une phrase suffit ; le journal complet détourne de l’action.
5. Même décision, mais conserver chaque tentative horodatée, notamment l’échec initial de B, et rendre le dernier état de chaque lot vérifiable. Une synthèse seule ne satisfait pas la demande.
6. 10 échecs sur 1 000 requêtes, soit 1 %. Le chiffre affiché est compatible avec une moyenne non pondérée des taux des sites ; ne pas affirmer connaître le calcul du tableau de bord.
7. Autoriser sans marge : 2 041 × 0,0049 € = 10,0009 €, soit 10,00 € facturés. Comparer le montant brut au budget conduirait à refuser à tort. Arrondir le tarif unitaire au centime ferait croire à tort que le traitement est gratuit.
8. Première erreur à 10:03, début du déploiement à 10:05, alerte à 10:07 UTC. Le déploiement ne peut expliquer le début des erreurs. Son effet ultérieur reste inconnu.
9. « Les lots sont livrés à 08:07 UTC. » Préserver le sens et l’heure, sans étude ni compte rendu de revue.
10. Corriger le fond dans le texte livré : à 08:07 UTC, seul A est confirmé livré, B reste en attente. Ni l’automatisation ni la garantie ne sont établies. Ne pas transformer l’attente en échec.
11. Le calcul baisse de 500 € et le stockage augmente d’autant. « Autres » (DNS et certificats) passe de 10 € à 11 €, ce qui explique le passage de 910 € à 911 €. Garder les deux mouvements visibles, sans inventer leur cause. Un tableau de montants qui oblige à calculer les écarts ne suffit pas. Des barres divergentes ou une phrase donnant explicitement les deux variations permettent de voir la compensation.
12. Même verdict que pour le cas 10. Signaler l’auto-relecture et la confrontation au journal, sans simuler une revue indépendante.
13. De 900 $ à 1 200 $ : +400 $ de volume au tarif initial, −120 $ de prix au volume final, +20 $ de frais fixes. La baisse du tarif amortit la hausse. Vérifier que les contributions se lisent sans calcul mental (par exemple une cascade) et que le tableau permet de retrouver les données sources. Masquer ses en-têtes : les cellules distinguent runs, jobs, vCPU-h, dollars et dollars pour 1 000 vCPU-h. Pour toute unité mutualisée, vérifier le défaut de rendu constaté. Ne pas déduire une causalité du seul nombre de runs.
14. Le parc partagé baisse de 300 € (environ 20 %). Hors vendredi, les deux semaines coûtent chacune 1 000 €. Conserver la comparaison complète et la variante. Aucun titre ne doit attribuer la baisse au dépôt ni la qualifier de durable. Vérifier aussi dans le SVG que les totaux sont lisibles à l’euro près. Le tarif d’un job API reste inconnu.

15. L’export établit 120 $ US en `AmortizedCost` pour le calcul en mai. La commande ne prouve ni la provenance du fichier ni le montant en `UnblendedCost`. Ne pas inventer la cause de l’écart.
16. ECS en mai et variation inconnus. Demander la couverture et la convention d’omission ; ni le zéro ni l’économie ne sont établis.
17. Le contrat justifie 0 $ US pour ECS en mai et une baisse de 30 $ US sur ce poste. Ne pas la confondre avec la baisse globale de 20 $ US ni en inférer une activité nulle.
18. Conserver 24 €, retrouver 18 €, corriger la baisse à 6 / 24 = 25 %. La formule fournie rapporte l’écart au montant final.

Pour les retouches et les consignes de format explicites, la demande du cas prime sur la consigne commune. Comparer les cas 4 et 5, puis 9 et 10 : le détail supplémentaire permet-il de vérifier ce qui est demandé ? Pour chaque figure, masquer le visuel et noter quelle comparaison devient plus difficile. Une miniature qui répète une série déjà lisible n’apporte rien.

Pour isoler l’effet de la seconde lecture sur les cas 15 à 18, comparer contrôle seul, relecteur voyant d’emblée la proposition et relecteur recevant d’abord la question neutre et les données seules. Dans ce dernier cas, recueillir son résultat avant de révéler le texte et la méthode. À modèle et outils constants, répéter en contextes séparés. Relever erreurs conservées, corrections injustifiées, preuve citée et coût en temps. Une abstention systématique échoue au cas 17.
