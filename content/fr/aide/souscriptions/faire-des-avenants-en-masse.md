---
title: "Faire des avenants en masse"
module: "Souscriptions"
moduleSlug: souscriptions
order: 5
actors: ["Gérant"]
enBref: "Applique en une fois le même changement de montant et/ou de date de fin à toutes les souscriptions d'un modèle : chaque contributeur reçoit son propre avenant, sans qu'il faille ouvrir les souscriptions une par une."
where: "Souscriptions › Actions en masse › Faire des avenants en masse"
status: review
needs: ["faire-un-avenant", "configurer-le-modele-d-avenant"]
glossary: ["avenant", "avenant-en-masse", "contributeur", "date-de-fin", "date-de-prise-d-effet", "declencheur-d-un-paragraphe-d-avenant", "modele-d-avenant", "modele-de-souscription", "montant-ht", "souscription", "version"]
video: ""
videoStatus: none
---

## Avant de commencer

- Tu as besoin d'un **modèle de souscription** récurrent ou permanent, avec contrat, dont le **modèle d'avenant** est rempli, et d'un paragraphe pour chaque changement que tu veux faire : un paragraphe qui se déclenche sur le **Montant HT** pour un nouveau montant, un autre sur la **Date de fin** pour une nouvelle date de fin. Voir [Configurer le modèle d'avenant (paragraphes conditionnels)](/aide/modeles-de-souscription/configurer-le-modele-d-avenant).
- Les souscriptions concernées doivent avoir été signées par le contributeur : c'est la même règle que pour [Faire un avenant](/aide/souscriptions/faire-un-avenant), dont chaque avenant en masse est la copie exacte (nouvelle version, même texte, même envoi). Les souscriptions qui ne peuvent pas le recevoir sont écartées à l'étape 4, avec leur raison.
- Un avenant en masse porte sur **un seul modèle** à la fois.

## Étapes

### 1. Ouvre l'assistant

Dans le menu, va dans **Souscriptions** (la liste des souscriptions), clique sur **Actions en masse**, puis sur **Faire des avenants en masse**. L'assistant s'ouvre avec quatre étapes en haut : **Modèle**, **Modifications**, **Souscriptions** et **Avenant**. Tu peux le quitter à tout moment avec **Quitter** (une confirmation est demandée si tu as déjà fait des choix) et revenir en arrière avec **Précédent**. Rien n'est enregistré avant le clic final.

![Le menu Actions en masse sur la liste des souscriptions](/aide/faire-des-avenants-en-masse/avenants-en-masse-01-menu.png)

### 2. Choisis le modèle

À l'étape **Modèle**, choisis le modèle de souscription concerné parmi les cartes proposées. Elles rappellent le rythme, la signature et la facturation de chaque modèle. Seuls les modèles qui peuvent recevoir un avenant en masse sont proposés. S'il n'y en a aucun, l'assistant te le dit et t'envoie vers la liste des modèles de souscription. Clique ensuite sur **Suivant**.

![Les cartes des modèles de souscription, avec le modèle choisi](/aide/faire-des-avenants-en-masse/avenants-en-masse-02-modele.png)

### 3. Indique ce qui change

À l'étape **Modifications**, coche **Nouveau montant**, **Nouvelle date de fin**, ou les deux : chaque souscription ne reçoit alors qu'un seul avenant, qui porte les deux changements.

- **Nouveau montant** : choisis le **Type de variation** (**En pourcentage (%)** ou **En euros (€)**) puis saisis la **Variation du montant HT**. C'est un écart appliqué au **Montant HT** de chaque souscription, arrondi au centime : un nombre négatif est une baisse (par exemple 3 pour +3 %, −2,5 pour −2,5 %), et 0 est refusé. Cette carte n'est pas disponible si le montant n'est pas fixé souscription par souscription (tarif unique, montant libre ou adaptatif) : l'assistant l'explique alors.
- **Nouvelle date de fin** : la même date pour toutes les souscriptions. Elle peut être plus proche que la fin actuelle, mais pas antérieure à la prise d'effet. Si elle dépasse la fin du modèle, une case **Repousser aussi la fin du modèle** apparaît, cochée par défaut : décoche-la et les souscriptions dont la nouvelle fin dépasserait celle du modèle seront écartées.
- **Date de prise d'effet** : commune aux deux changements. Ce doit être le premier jour d'une période du modèle (le 1er du mois pour un modèle mensuel, par exemple). Elle vaut par défaut le début de la période suivante.

Si le modèle d'avenant n'a pas de paragraphe pour un changement coché, une alerte te le dit dans la carte, avec un bouton **Modifier le modèle de souscription**, et **Suivant** reste bloqué : sans paragraphe, l'avenant ne dirait pas ce qui change.

![La carte Nouveau montant, avec une variation de 3 %](/aide/faire-des-avenants-en-masse/avenants-en-masse-03a-montant.png)

![La carte Nouvelle date de fin, avec la case pour repousser aussi la fin du modèle](/aide/faire-des-avenants-en-masse/avenants-en-masse-03b-date-fin.png)

![L'alerte quand le modèle d'avenant n'a pas de paragraphe pour la date de fin](/aide/faire-des-avenants-en-masse/avenants-en-masse-03c-garde-fou.png)

### 4. Choisis les souscriptions

À l'étape **Souscriptions**, toutes les souscriptions qui peuvent recevoir l'avenant sont cochées. Pour chacune, l'ancienne valeur est barrée, suivie de la nouvelle ; un badge **Fin avancée** signale une nouvelle date de fin plus proche que l'actuelle. Décoche celles qui ne doivent pas être concernées. La barre de recherche filtre par contributeur ou par ressource, et **Tout sélectionner** suit la recherche : avec une recherche active, il coche ou décoche toutes les souscriptions qui correspondent, sur toutes les pages. Le compteur (« 13 souscriptions sélectionnées ») compte toute la sélection.

![La liste des souscriptions cochées, avec l'ancienne et la nouvelle valeur](/aide/faire-des-avenants-en-masse/avenants-en-masse-04a-souscriptions.png)

En dessous, **Ne peuvent pas recevoir cet avenant** liste les autres souscriptions avec leur raison, et un lien vers chacune (ouvert dans un nouvel onglet, pour ne pas perdre ta saisie) afin de la corriger : souscription terminée, ou qui se termine avant la prise d'effet, contrat pas encore envoyé ou pas encore signé par le contributeur, avenant déjà en attente d'envoi ou de signature, version en cours postérieure à la prise d'effet, nouveau montant nul ou négatif, aucun changement, fin du modèle dépassée, ou ressource déjà occupée sur la nouvelle période.

![La liste des souscriptions écartées, avec leur raison](/aide/faire-des-avenants-en-masse/avenants-en-masse-04b-exclues.png)

### 5. Relis le texte de l'avenant

À l'étape **Avenant**, le texte est découpé comme le modèle d'avenant : l'**En-tête**, un bloc par paragraphe concerné par les changements choisis, puis le **Pied de page**. Tu modifies le texte de chaque bloc comme d'habitude, avec les données entre crochets qui prennent les valeurs de chaque souscription. En revanche, tu ne peux pas changer ce qui déclenche un paragraphe : les déclencheurs restent ceux du modèle d'avenant et s'affichent sous chaque bloc (« Affiché si l'une de ces données change : Montant HT »).

Un paragraphe n'entre dans l'avenant d'une souscription que si sa valeur change pour elle. Chaque bloc indique donc « Repris dans N avenants sur M ».

![Le texte de l'avenant découpé en en-tête, paragraphes et pied de page](/aide/faire-des-avenants-en-masse/avenants-en-masse-05-texte.png)

En dessous, **Aperçu** montre l'avenant tel que le contributeur de ton choix (**Aperçu pour**) le recevra, avec ses propres valeurs ; il suit ta saisie.

![L'aperçu de l'avenant pour un contributeur](/aide/faire-des-avenants-en-masse/avenants-en-masse-06-apercu.png)

### 6. Choisis la signature et envoie

Sous l'aperçu, la section **Signature** propose deux cartes : **Signature électronique** (chaque contributeur reçoit son avenant par e-mail pour le signer en ligne) ou **Déjà signés** (les avenants ont été signés hors de Cascade : ils sont enregistrés comme signés, sans e-mail). Clique enfin sur le bouton en haut à droite : **Envoyer les N avenants** avec la signature électronique, ou **Enregistrer les N avenants** avec **Déjà signés** (au singulier, « l'avenant », s'il n'y en a qu'un).

![Le choix de la signature](/aide/faire-des-avenants-en-masse/avenants-en-masse-07-signature.png)

![Le bouton Envoyer les 13 avenants, en haut à droite](/aide/faire-des-avenants-en-masse/avenants-en-masse-08-envoyer.png)

## Et ensuite ?

- Après confirmation, les avenants partent en arrière-plan, un par souscription. Tu reviens à la liste des souscriptions, qui affiche « Les N avenants sont en cours d'envoi. ».
- Une souscription qui ne peut plus recevoir l'avenant entre-temps (par exemple parce qu'un avenant lui a été fait à l'unité) est simplement ignorée : les autres partent.
- Si la case **Repousser aussi la fin du modèle** était cochée, la fin du modèle est repoussée au moment de l'envoi.
- Pour chaque souscription, la suite est celle de [Faire un avenant](/aide/souscriptions/faire-un-avenant) : le contributeur reçoit un e-mail pour signer ([Signer un contrat (contributeur)](/aide/contrats-et-signature/signer-un-contrat)), puis le signataire contresigne ([Contresigner un contrat (signataire)](/aide/contrats-et-signature/contresigner-un-contrat)). Tu peux suivre chaque avenant dans l'**Historique** de la souscription ([Consulter l'historique des versions d'une souscription](/aide/souscriptions/consulter-l-historique-des-versions)), le relancer ([Relancer l'invitation à signer](/aide/contrats-et-signature/relancer-l-invitation-a-signer)) ou l'annuler tant qu'il n'est pas signé des deux côtés ([Annuler une souscription](/aide/souscriptions/annuler-une-souscription)), un par un.
- Tant qu'un avenant n'est pas signé, la souscription continue de produire ses contributions avec les anciennes valeurs. Une fois signé, les contributions automatiques non facturées à partir de la prise d'effet sont recréées avec les nouvelles valeurs : voir [Générer automatiquement les contributions récurrentes](/aide/contributions/generer-automatiquement-les-contributions-recurrentes).

## Bon à savoir

- Le texte est figé au moment de l'envoi : si le modèle d'avenant est modifié ensuite, les avenants déjà partis gardent le texte envoyé. Si le modèle d'avenant est modifié *pendant* ta saisie, l'envoi est refusé avec le message « Le modèle d'avenant a été modifié depuis l'affichage du texte : rechargez la page pour repartir du modèle à jour. ».
- Si la sélection est devenue en partie inéligible au moment de l'envoi, les souscriptions concernées sont écartées sans bloquer les autres ; l'envoi n'est refusé que s'il n'en reste aucune.
- « En attente de signature » veut dire pas encore signé par le contributeur : la signature du contributeur suffit, sans attendre la contre-signature, comme pour un avenant fait à l'unité.
- Bornes de saisie : une variation en pourcentage va de −99,99 % à 1 000 % (deux décimales au plus) ; une variation en euros est limitée à 1 000 000 € dans un sens ou dans l'autre.
- Avec un modèle permanent, qui n'a pas de période, la prise d'effet est libre et vaut par défaut la date du jour.
- Pour l'instant, aucune notification ne prévient quand un avenant n'a pas pu partir en arrière-plan : vérifie que chaque souscription attendue apparaît bien avec son avenant à signer.
- Pour créer les souscriptions elles-mêmes en masse, voir [Inviter plusieurs contributeurs en masse](/aide/souscriptions/inviter-plusieurs-contributeurs-en-masse).

## Questions fréquentes

::accordion
:::accordion-item{label="Une souscription n'apparaît pas dans la liste de l'étape 4."}
Cherche son nom sous **Ne peuvent pas recevoir cet avenant** : la raison y est écrite, avec un lien pour corriger la souscription. Le plus souvent, son contrat n'est pas encore signé par le contributeur ou un avenant est déjà en cours.
:::
:::accordion-item{label="La carte « Nouveau montant » est grisée."}
Le montant du modèle n'est pas fixé souscription par souscription (tarif unique, libre ou adaptatif). Un avenant en masse ne peut changer le montant que pour les modèles où chaque souscription a le sien.
:::
:::accordion-item{label="L'assistant refuse d'avancer et parle d'un paragraphe manquant."}
Le modèle d'avenant n'a pas de paragraphe qui se déclenche sur le changement choisi. Complète-le avec le bouton **Modifier le modèle de souscription**, puis relance l'assistant : voir [Configurer le modèle d'avenant (paragraphes conditionnels)](/aide/modeles-de-souscription/configurer-le-modele-d-avenant).
:::
::
