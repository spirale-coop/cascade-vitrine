---
title: "Repérer et régulariser les écarts de contributions"
module: "Contributions"
moduleSlug: contributions
order: 5
actors: ["Gérant"]
enBref: "Retrouve les contributions créées automatiquement dont le montant ne correspond plus à ce que la souscription prévoit, souvent après un avenant rétroactif, et comble chaque écart par un complément ou un avoir en quelques clics."
where: "Contributions › Écarts de contributions"
status: review
needs: ["faire-un-avenant", "generer-automatiquement-les-contributions-recurrentes"]
glossary: ["avenant", "avoir", "contributeur", "contribution", "date-de-prise-d-effet", "ecart", "facture", "montant-ht", "montant-theorique", "regularisation-d-ecart", "souscription", "version"]
video: ""
videoStatus: none
---

## Avant de commencer

- Un écart ne concerne que les contributions **créées automatiquement** (voir [Générer automatiquement les contributions récurrentes](/aide/contributions/generer-automatiquement-les-contributions-recurrentes)). Les contributions saisies à la main et les avoirs n'y figurent jamais.
- Il naît surtout d'un avenant dont la date d'effet remonte avant sa signature : une contribution déjà facturée ou payée n'est jamais recalculée, et l'avenant ne régénère pas les périodes écoulées. Voir [Faire un avenant](/aide/souscriptions/faire-un-avenant) et [Faire des avenants en masse](/aide/souscriptions/faire-des-avenants-en-masse).
- La page s'ouvre pour la cascade courante : change de cascade si besoin (voir [Changer de cascade courante](/aide/acces-et-compte/changer-de-cascade-courante)).

## Étapes

### 1. Ouvre la page Écarts de contributions

Dans le menu, groupe **Contributions**, clique sur **Écarts de contributions**. Une pastille indique le nombre d'écarts à traiter. Quand il n'y en a aucun, l'entrée est grisée mais reste cliquable, et la page affiche « Aucun écart ».

![Le menu, avec l'entrée Écarts de contributions et sa pastille](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-01-menu.png)

### 2. Lis le tableau

Chaque ligne est une contribution automatique dont le montant diffère de ce qu'elle devrait être. Toutes les sommes sont **hors taxes** :

- **Période** : la période de prestation de la contribution.
- **N° facture** : le numéro de la facture, avec sa date. Un clic ouvre le document dans un nouvel onglet.
- **Contributeur** : le nom du contributeur et le modèle de souscription. Un clic ouvre sa souscription dans un nouvel onglet.
- **Montant HT** : ce qui a été facturé.
- **Théorique HT** : ce que Cascade facturerait aujourd'hui pour cette période, avec la version de la souscription en vigueur à ce moment-là, prorata compris.
- **Déjà régularisé HT** : la somme des régularisations déjà créées pour cette contribution.
- **Écart HT** : théorique − montant − déjà régularisé. Un écart **positif** (en orange, par exemple +40,00 €) est une somme que le contributeur doit encore. Un écart **négatif** (en bleu, par exemple −60,00 €) est une somme qui lui est due.

Les lignes sont triées de la période la plus récente à la plus ancienne ; un clic sur l'en-tête **Période** inverse l'ordre. Le tableau affiche 100 lignes par page (50 ou 200 au choix).

![Le tableau des écarts, avec ses colonnes de montants](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-02-tableau.png)

### 3. Comprends l'origine d'un écart

Survole (ou sélectionne au clavier) le montant de la colonne **Écart HT** : une infobulle explique d'où vient l'écart.

- **Avenant** : « Avenant signé le 16 octobre 2026, avec effet au 01 octobre 2026 : 180,00 € → 220,00 € ». Pour une souscription sans contrat signé, le texte dit « Avenant enregistré le … » à la place.
- **Contrat terminé** : plus aucune version de la souscription ne couvre la période (par exemple parce qu'un avenant a avancé la fin du contrat). Le montant théorique est alors de 0 €, et l'écart est l'avoir de la totalité.
- **Prorata de début ou de fin de période non appliqué** : la contribution d'une période entamée n'a pas été proratisée comme le prévoit la souscription.
- **Montant différent de la souscription** : le montant facturé n'est pas celui de la souscription, sans avenant derrière.

![L'infobulle d'un écart dû à un avenant signé après sa date d'effet](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-03a-origine-avenant-signe.png)

![L'infobulle d'un écart dû à un avenant enregistré](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-03b-origine-avenant-enregistre.png)

### 4. Retrouve un écart (si besoin)

- **Rechercher…** : tape un numéro de facture, le nom de l'organisation du contributeur ou le nom du modèle de souscription.
- **Filtrer** puis **Fréquence** : Semaine, Mois, Trimestre ou Année, selon la récurrence du modèle.
- **Période** : une plage de dates, avec des raccourcis comme « Mois dernier » ou « Cette année ». Le filtre porte sur la période de prestation.

![Le filtre Fréquence](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-04a-filtre-frequence.png)

![Le filtre Période](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-04b-filtre-periode.png)

### 5. Clique sur Créer une contribution

Tout à droite de la ligne (fais défiler le tableau si besoin), clique sur **Créer une contribution**. Si la version de la souscription qui devrait s'appliquer ne commence pas encore, le bouton est remplacé par « — » : le formulaire ne propose que des versions déjà démarrées.

![Le bouton Créer une contribution au bout de la ligne](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-05-bouton-creer.png)

### 6. Vérifie le formulaire prérempli

Le formulaire de création s'ouvre déjà rempli (voir [Créer une contribution ou un avoir à la main](/aide/contributions/creer-une-contribution-ou-un-avoir) pour le détail des champs) :

- **Souscription** : la version en vigueur pour la période de l'écart.
- **Date** : la date du jour.
- **Période** : la période de la contribution à régulariser.
- **Montant HT** : l'écart restant. Un écart négatif donne un montant négatif, donc un avoir.
- **Moyen de paiement**, **Libellé facture** et le reste : repris de la souscription et de son modèle, comme pour toute contribution créée à la main. Tu peux les modifier.

Un encadré **Cette contribution régularise un écart** porte le champ obligatoire **Contribution régularisée**, déjà réglé sur la contribution de la ligne. Tu peux la changer pour une autre contribution de la même souscription.

Tu peux aussi changer le montant, par exemple pour ne régulariser qu'une partie de l'écart. La date, elle, ne peut pas être antérieure à la prise d'effet de la souscription.

![Le formulaire de création, ouvert depuis un écart](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-06a-formulaire.png)

![L'encadré « Cette contribution régularise un écart » et le choix de la contribution régularisée](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-06b-contribution-regularisee.png)

![Un écart positif : un complément de 40,00 € HT, soit 48,00 € TTC](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-07a-montant-positif.png)

![Un écart négatif : le montant prérempli est négatif (−60,00 €)](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-07b-montant-negatif.png)

### 7. Crée la contribution

Clique sur **Créer**. Tu arrives sur la fiche de la contribution créée, titrée « Régularisation du … », avec un message de confirmation. Une section **Corrige** renvoie vers la contribution régularisée.

![Le bouton Créer en bas du formulaire](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-08-creer.png)

![La fiche de la régularisation créée, avec la section Corrige](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-09-contribution-creee.png)

## Et ensuite ?

- **L'écart se met à jour aussitôt** : il disparaît quand il est entièrement comblé, et reste affiché avec le reste dû après une régularisation partielle (la colonne **Déjà régularisé HT** montre ce qui est fait). La pastille du menu est recalculée en même temps.
- **La contribution créée suit les règles d'une contribution créée à la main** : statut **À facturer** si le modèle envoie des factures, sinon **Nouvelle** ; pour un complément, un paiement du montant TTC est attendu. Voir [Créer une contribution ou un avoir à la main](/aide/contributions/creer-une-contribution-ou-un-avoir) pour la facturation et l'envoi, [Facturer des contributions (une ou plusieurs à la fois)](/aide/facturation/facturer-des-contributions) et [Facturer automatiquement](/aide/facturation/facturer-automatiquement).
- **Le paiement** d'un complément s'enregistre comme les autres : [Marquer une contribution comme payée](/aide/paiements/marquer-une-contribution-comme-payee).
- **Rien n'est envoyé au contributeur** à la création, hormis la facture ou l'avoir quand il part.

![La liste des écarts après la régularisation : la ligne a disparu et la pastille est passée de 7 à 6](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-10-liste-apres.png)

## Bon à savoir

- **Les écarts ne sont jamais enregistrés** : la page les calcule à chaque affichage, d'après l'état actuel des souscriptions et des régularisations. Il n'y a rien à valider ni à fermer.
- **Le montant théorique suit la version en vigueur pour la période**, pas la dernière : avec deux avenants (février puis mai), une contribution de février se compare à la version de février. Une version d'avenant pas encore signée n'est pas prise en compte.
- **Une régularisation n'a pas de plafond** et n'exige pas que la contribution régularisée soit déjà émise, contrairement à un avoir ordinaire (voir [Créer une contribution ou un avoir à la main](/aide/contributions/creer-une-contribution-ou-un-avoir)). Plusieurs régularisations successives peuvent combler un même écart.
- **Un avenant rétroactif ne touche pas une contribution déjà corrigée** : si un avoir ou une régularisation est déjà rattaché à une contribution non facturée, elle garde son ancien montant et sa période n'est pas régénérée. Son écart apparaît dans cette page.
- **Une révision annuelle du montant ne crée pas d'écart** : elle ne vaut qu'à partir de sa date d'effet, jamais sur les périodes écoulées (voir [Réviser chaque année le montant d'une souscription](/aide/contributions/reviser-chaque-annee-le-montant)).
- **La pastille du menu est mémorisée 10 minutes** : le calcul est lourd et la pastille figure sur chaque page. Elle est recalculée à l'ouverture de la page des écarts et après chaque régularisation. Après un avenant, une facturation ou l'action d'un autre gérant, elle peut garder l'ancien nombre jusqu'à 10 minutes.

## Questions fréquentes

::accordion
:::accordion-item{label="Je viens de faire un avenant et la pastille n'a pas bougé."}
Elle est mise à jour au plus tard 10 minutes après. Ouvre la page **Écarts de contributions** pour forcer le calcul.
:::
:::accordion-item{label="Mon écart est négatif : que dois-je faire ?"}
La contribution a été facturée trop cher. Clique sur **Créer une contribution** : le montant est prérempli en négatif, ce qui crée un avoir lié à la contribution régularisée.
:::
:::accordion-item{label="Je ne veux régulariser qu'une partie de l'écart."}
Change le **Montant HT** avant de cliquer sur **Créer**. L'écart restant reste dans la liste, avec la partie déjà faite dans **Déjà régularisé HT**.
:::
:::accordion-item{label="Une contribution manquante n'apparaît pas dans la liste."}
Cette page ne montre que les contributions créées automatiquement qui existent déjà. Une période qui n'a jamais été facturée n'a pas d'écart : elle est générée normalement.
:::
::
