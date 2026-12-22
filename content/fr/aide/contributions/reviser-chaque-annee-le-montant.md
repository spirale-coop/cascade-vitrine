---
title: "Réviser chaque année le montant d'une souscription"
module: "Contributions"
moduleSlug: contributions
order: 6
actors: ["Gérant"]
enBref: "Fais évoluer chaque année le montant d'une souscription récurrente, selon un indice officiel ou un taux fixe, avec un plafond de hausse facultatif. Cascade calcule la révision, prévient le contributeur par une lettre et applique le nouveau montant, sans avenant."
where: "Modèles de souscription › (le modèle) › Configuration générale › Révision du montant ; Souscriptions › (le contributeur) › Révision du montant ; Contributions › Révisions"
status: review
needs: ["creer-un-modele-de-souscription", "creer-une-souscription"]
glossary: ["avenant", "contrat", "contributeur", "contribution", "cycle-de-la-recurrence", "date-de-prise-d-effet", "date-de-revision", "delai-de-prevenance", "historique", "indice-officiel", "lettre-de-revision", "modele-de-souscription", "montant-ht", "plafond-de-hausse", "recurrent", "revision", "signataire", "souscription", "version"]
video: ""
videoStatus: none
---

## Avant de commencer

- La révision n'existe que pour un modèle de souscription **récurrent** dont le montant est **Par souscription** ou **Tarif unique**. Voir [Créer un modèle de souscription](/aide/modeles-de-souscription/creer-un-modele-de-souscription).
- L'entrée **Révisions** du menu (dans le groupe Contributions) n'apparaît que lorsqu'au moins un modèle de ta cascade a une révision activée.
- Pour une révision selon un indice, Cascade tient elle-même à jour les valeurs des indices IRL, ILC et ILAT, à partir des données de l'INSEE : tu n'as rien à saisir (voir [Ce que Cascade fait chaque jour](/aide/general/ce-que-cascade-fait-chaque-jour)).

## Étapes

### 1. Active la révision sur le modèle de souscription

Dans le menu, va dans **Modèles de souscription**, ouvre le modèle (ou crée-en un), et reste à l'étape **Configuration générale**. La carte **Révision du montant** apparaît sous le montant, uniquement si le modèle est récurrent avec un montant **Par souscription** ou **Tarif unique**. Choisis comment le montant évolue chaque année :

- **Aucune** (par défaut) : le montant reste le même d'une année à l'autre.
- **Indice** : le montant suit un indice officiel. Choisis l'**Indice** : indice de référence des loyers (IRL), indice des loyers commerciaux (ILC) ou indice des loyers des activités tertiaires (ILAT).
- **Taux fixe** : le montant augmente chaque année du **Taux annuel** que tu indiques (de 0,01 % à 100 %).

Deux réglages complètent les modes **Indice** et **Taux fixe** :

- **Délai de prévenance** : le nombre de jours entre l'envoi de la lettre au contributeur et la date de révision, de 1 à 365 jours (30 par défaut).
- **Plafond de hausse (facultatif)** : la hausse annuelle maximale, de 0,01 % à 100 %. Il vaut pour l'indice comme pour le taux fixe, et une baisse n'est jamais limitée.

Enregistre le modèle : **Créer le modèle** pour un nouveau modèle, **Enregistrer** pour un modèle existant (voir [Modifier un modèle de souscription](/aide/modeles-de-souscription/modifier-un-modele-de-souscription)). Un changement de ces réglages ne vaut que pour les révisions à venir, jamais pour celles déjà appliquées.

Si le contrat ou les conditions doivent mentionner la clause de révision, les modèles de contrat, de conditions et d'avenant proposent des variables **Révision : indice**, **Révision : période de référence**, **Révision : valeur de référence**, **Révision : date**, **Révision : taux** et **Révision : plafond de hausse**. Cascade n'insère aucune clause type : voir [Rédiger le modèle de contrat (variables entre crochets)](/aide/modeles-de-souscription/rediger-le-modele-de-contrat).

![Carte Révision du montant d'un modèle de souscription, avec le mode Indice, l'indice IRL, le délai de prévenance et le plafond de hausse](/aide/reviser-chaque-annee-le-montant/revision-montant-01-modele.png)

### 2. Règle la révision de chaque souscription

Dans le formulaire d'une souscription (à la création, ou en la rouvrant depuis **Souscriptions**), la section **Révision du montant** n'apparaît que si le modèle a une révision. Elle contient :

- **Révision activée** : l'interrupteur est activé par défaut. Désactive-le pour exclure cette souscription de la révision.
- **Date de révision** : le début de période (par exemple « Avril 2027 » pour une récurrence mensuelle) à partir duquel le nouveau montant s'applique. À la création, Cascade propose la première date à partir de l'anniversaire du début de la souscription.
- **Indice de référence** (mode **Indice** seulement) : la période de l'indice inscrit dans le contrat, par exemple « T3 2026 ». La liste montre d'abord les périodes déjà publiées avec leur valeur (« T3 2026 — 148,06 »), puis celles qui ne le sont pas encore (« T4 2026 (pas encore publié) »). La période doit être terminée au moins un an avant la date de révision, car la révision compare cette période à la même période un an plus tard. À la création, Cascade propose le dernier indice publié à la date de début.

Quand tu rouvres une souscription déjà enregistrée, l'indice de référence est affiché tel quel. L'interrupteur **Repartir d'un nouvel indice de référence** te laisse en choisir un autre.

Un encadré **Révision à configurer** t'avertit quand la date de révision (ou l'indice de référence, en mode **Indice**) manque : sans elle, aucune révision n'est calculée ni envoyée. C'est le cas des souscriptions déjà en cours quand tu actives la révision sur leur modèle : à toi de les renseigner une par une.

Modifier uniquement ces réglages s'applique sur place, sans avenant, même après la signature du contrat. Si tu modifies aussi autre chose, c'est le cas habituel : voir [Modifier une souscription](/aide/souscriptions/modifier-une-souscription) et [Faire un avenant](/aide/souscriptions/faire-un-avenant).

![Section Révision du montant d'une souscription : interrupteur, date de révision, indice de référence](/aide/reviser-chaque-annee-le-montant/revision-montant-02a-souscription.png)

![Liste des périodes d'indice proposées pour l'indice de référence, avec leur valeur](/aide/reviser-chaque-annee-le-montant/revision-montant-02b-indice-reference.png)

![Encadré Révision à configurer sur une souscription dont la date de révision et l'indice de référence manquent](/aide/reviser-chaque-annee-le-montant/revision-montant-02c-a-configurer.png)

### 3. Suis les révisions dans l'écran Révisions

Dans le menu, va dans **Contributions**, puis clique sur **Révisions**. Un badge indique le nombre de révisions qui attendent. L'écran compte trois sections :

- **À venir** : une révision y apparaît 15 jours avant l'envoi de sa lettre. Le tableau donne, pour chaque souscription, le **Montant actuel HT**, le **Nouveau montant HT**, l'**Indice de référence** (ou le taux fixe), la **Date d'effet** et l'**Envoi de la lettre**. Le badge **Plafond appliqué** signale une hausse limitée par le plafond du modèle, et **Reportée au …** une révision déjà reportée.
- **À configurer** : les souscriptions du modèle sans date de révision ou sans indice de référence (« À renseigner : la date de révision »). Clique sur une ligne pour ouvrir la souscription.
- **Historique** : toutes les révisions déjà décidées (voir « Et ensuite ? »).

Ce qui est à faire apparaît aussi dans la section « À faire » du tableau de bord : les révisions à venir et les souscriptions à configurer.

Si l'indice n'est pas encore publié, la révision est **En attente d'indice** : elle n'a pas de montant, et la colonne indique l'indice attendu (« IRL T4 2026 attendu »). Elle s'applique dès la publication de l'indice, sans jamais remonter dans le temps.

![Section À venir de l'écran Révisions : montants actuel et nouveau, indice de référence, badges Plafond appliqué et En attente d'indice](/aide/reviser-chaque-annee-le-montant/revision-montant-03a-a-venir.png)

![Section À configurer : une souscription à renseigner](/aide/reviser-chaque-annee-le-montant/revision-montant-03b-a-configurer.png)

![Section Historique : révisions appliquées, abandonnées et reportées](/aide/reviser-chaque-annee-le-montant/revision-montant-03c-historique.png)

### 4. Reporte ou abandonne une révision (si besoin)

Sans rien faire, chaque révision à venir est appliquée automatiquement. Pour intervenir, clique sur **Reporter** en bout de ligne. Pour plusieurs révisions, coche leurs lignes puis clique sur **Reporter la sélection**, ou clique sur **Reporter toutes les révisions à venir**.

Une fenêtre **Report de la révision** (ou **Report des révisions**) s'ouvre. Dans **Nouvelle date de révision**, choisis un début de période (« Février 2027 ») au plus tard un an après la date de révision. Un encadré annonce la conséquence, par exemple « La révision s'appliquera le … : 3 mois de hausse ne seront pas facturés. » :

- **Report** : la révision s'applique plus tard, avec la même hausse, à partir de la nouvelle date. Les mois écoulés ne sont pas rattrapés.
- **Abandon** : le dernier choix de la liste, exactement un an après la date de révision, est suivi de « — abandon de la révision de cette année ». La hausse de l'année est perdue : le montant ne change pas, et la révision suivante repart un an plus tard. L'abandon reste possible même avant la publication du nouvel indice.

Clique sur **Reporter la révision** (ou **Reporter les révisions**) pour confirmer.

![Bouton Reporter en bout de ligne d'une révision à venir](/aide/reviser-chaque-annee-le-montant/revision-montant-04a-bouton-reporter.png)

![Fenêtre Report de la révision : liste des dates, dont l'abandon en dernier choix](/aide/reviser-chaque-annee-le-montant/revision-montant-04b-liste-dates.png)

![Report à une date plus tardive : l'encadré annonce les mois de hausse non facturés](/aide/reviser-chaque-annee-le-montant/revision-montant-04c-report.png)

![Abandon de la révision de l'année : l'encadré prévient que la hausse ne sera pas rattrapée](/aide/reviser-chaque-annee-le-montant/revision-montant-04d-abandon.png)

## Et ensuite ?

- **E-mail de synthèse** : quand une révision entre dans l'écran, tu reçoit un e-mail. Il indique le nombre de révisions à appliquer, la première date d'effet, la première date d'envoi des lettres et le nombre de révisions en attente d'indice, sans lister les souscriptions, avec un lien **Voir les révisions**. Il part une seule fois par date prévue, et de nouveau quand un report ouvre une nouvelle fenêtre.
- **Application automatique** : sans action de ta part, la révision est appliquée le jour de l'envoi de sa lettre, soit la date de révision moins le délai de prévenance (voir [Ce que Cascade fait chaque jour](/aide/general/ce-que-cascade-fait-chaque-jour)). Cascade crée une nouvelle version de la souscription avec le nouveau montant, **sans avenant** : rien n'est à signer, la version reprend le contrat déjà signé (même numéro) ou les conditions déjà acceptées. Elle remplace les contributions futures non facturées, comme pour un avenant (voir [Générer automatiquement les contributions récurrentes](/aide/contributions/generer-automatiquement-les-contributions-recurrentes)). Si la date d'effet est déjà passée à l'application (révision tardive), elle est repoussée au début de la période qui suit l'envoi.
- **Calcul du nouveau montant HT** : en mode **Indice**, ancien montant × (nouvel indice ÷ indice de référence) ; en mode **Taux fixe**, ancien montant × (1 + taux). Le résultat est arrondi au centime, puis limité par le plafond de hausse s'il y en a un. Le nouveau montant peut donc être inférieur à l'ancien quand l'indice baisse.
- **Lettre et e-mail au contributeur** : Cascade envoie un e-mail intitulé « Révision du montant de votre contribution » au contact du contributeur, avec la **lettre de révision** en pièce jointe. Cette lettre est un PDF non modifiable, figé à l'émission, établi au nom du signataire du modèle (ou de l'organisation seule s'il n'y en a pas). Elle rappelle l'ancien et le nouveau montants (HT et TTC), la date d'effet, l'indice ou le taux appliqué et le plafond éventuel, et précise que rien n'est à signer. Le contributeur n'a aucune action à faire.
- **Historique** : la section **Historique** de l'écran **Révisions** liste les révisions **Appliquée**, **Reportée**, **Abandonnée** et **Annulée**, avec leurs dates et montants. Le lien **Télécharger la lettre** ouvre la lettre. Dans la page de la souscription, la version créée par la révision porte le badge **Révision** et un bouton **Voir la lettre de révision** (voir [Consulter l'historique des versions d'une souscription](/aide/souscriptions/consulter-l-historique-des-versions)).

## Bon à savoir

- **Une révision n'est jamais rétroactive** : elle s'applique à partir de sa date d'effet, jamais sur les périodes déjà écoulées ou facturées.
- **Annuler une révision déjà appliquée** : tant que la nouvelle version n'a pas commencé et que rien n'a été facturé dessus, ouvre la souscription et clique sur **Annuler** sur la ligne de cette version dans l'**Historique**. Cascade demande confirmation (« Vous êtes sur le point d'annuler cette révision. »), supprime la version, et la version précédente continue à son ancien montant. La lettre reste consultable dans l'historique, au statut **Annulée**. Annuler vaut abandon : la hausse de l'année est perdue. Voir [Annuler une souscription](/aide/souscriptions/annuler-une-souscription).
- Une révision déjà reportée peut être reportée une nouvelle fois, plus tard, tant que la nouvelle date ne dépasse pas un an après la date de révision d'origine. La date de révision d'origine ne bouge pas : la révision de l'année suivante non plus.
- Une souscription qui se termine avant la date d'effet n'est pas révisée, et une souscription terminée n'est jamais « à configurer ».
- Une révision n'est calculée que si l'indice de référence et le nouvel indice sont publiés. Les valeurs viennent de l'INSEE ; les administrateurs de Cascade peuvent les compléter ou les corriger en cas de retard.

## Questions fréquentes

::accordion
:::accordion-item{label="Je ne vois pas Révisions dans le menu."}
Aucun modèle de souscription de ta cascade n'a encore de révision activée. Ouvre un modèle récurrent dont le montant est **Par souscription** ou **Tarif unique** et choisis **Indice** ou **Taux fixe** dans **Révision du montant**.
:::
:::accordion-item{label="Ma souscription n'apparaît pas dans « À venir »."}
Une révision n'y entre que 15 jours avant l'envoi de sa lettre. Si elle figure dans « À configurer », renseigne sa date de révision (et son indice de référence en mode **Indice**). Vérifie aussi que **Révision activée** est coché sur la souscription.
:::
:::accordion-item{label="Une révision est « En attente d'indice » : que faire ?"}
Rien. Elle s'applique dès que l'indice attendu est publié. Si tu préfères ne pas attendre, tu peux la reporter ou l'abandonner dès maintenant.
:::
::
