---
title: "Renouveler chaque année une pièce justificative"
module: "Modèles de souscription"
moduleSlug: modeles-de-souscription
order: 9
actors: ["Gérant", "Contributeur"]
enBref: "Marque une pièce justificative comme annuelle : tu fixes sa date de fin à l'acceptation, le contributeur est relancé par e-mail pour déposer la nouvelle version, et tu la valides comme un premier dépôt."
where: "Modèles de souscription › (le modèle) › Contrat › Pièces à fournir › Annuelle ; Souscriptions › (le contributeur) › Documents justificatifs"
status: review
needs: ["definir-les-documents-justificatifs-demandes", "deposer-des-documents-justificatifs", "valider-ou-rejeter-des-documents-justificatifs"]
glossary: ["contrat", "contributeur", "documents-justificatifs", "echeance-d-une-piece", "gerant", "modele-de-souscription", "piece-annuelle", "renouvellement-d-une-piece", "souscription"]
video: ""
videoStatus: none
---

## Avant de commencer

- Il te faut un modèle de souscription en mode d'adhésion **Contrat** qui demande déjà des pièces à fournir : la case **Annuelle** n'existe qu'avec un contrat. Voir [Définir les documents justificatifs demandés](/aide/modeles-de-souscription/definir-les-documents-justificatifs-demandes).
- Les pièces sont déposées et validées comme d'habitude à la signature : voir [Déposer des documents justificatifs](/aide/documents-justificatifs/deposer-des-documents-justificatifs) et [Valider ou rejeter des documents justificatifs](/aide/documents-justificatifs/valider-ou-rejeter-des-documents-justificatifs).
- Seules les pièces cochées **Annuelle** ont une échéance et sont relancées. Les autres restent ponctuelles : déposées une fois, sans date de fin ni relance.

## Étapes

### 1. Marque la pièce comme annuelle

Dans le menu, va dans **Modèles de souscription**, ouvre le modèle et passe à l'étape **Contrat**. Dans la section **Pièces à fournir**, coche **Annuelle** à droite de la pièce concernée (une attestation d'assurance, par exemple). La case est grisée tant que la pièce n'a pas de nom. Clique sur **Suivant** jusqu'à l'étape **Avenants**, puis sur **Enregistrer les modifications**.

Si la pièce avait déjà été acceptée pour des souscriptions en cours, Cascade leur donne une échéance : un an après leur acceptation, mais jamais avant le lendemain de la première relance (soit au plus tôt dans 8 jours). Un message te le confirme : « Modifié(e). Une pièce déjà acceptée a reçu une échéance. » Les contributeurs concernés sont relancés dès le lendemain si l'échéance est proche ou dépassée. Décocher **Annuelle** ne supprime pas les échéances : la pièce n'est simplement plus relancée.

![La case Annuelle à droite d'une pièce à fournir, dans l'étape Contrat du modèle](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-01-case-annuelle.png)

### 2. Fixe l'échéance en acceptant la pièce

Quand le contributeur dépose sa pièce, elle arrive dans **Documents à valider**, repérée par le badge **Annuelle**. Ouvre la souscription, regarde le fichier et choisis **Accepté** : un champ **Valable jusqu'au** apparaît, obligatoire pour une pièce annuelle. Il est proposé à la date du jour dans un an ; remplace-le par la vraie date de fin du document (celle de l'attestation, par exemple). La date doit être postérieure à aujourd'hui, et le contributeur ne la saisit jamais. Termine avec **Confirmer**.

![La liste Documents à valider et la souscription à traiter](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-02-documents-a-valider.png)

![Le champ Valable jusqu'au affiché quand une pièce annuelle est acceptée](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-03-valable-jusquau.png)

### 3. Suis l'échéance sur la souscription

Dans **Souscriptions**, ouvre la souscription du contributeur : la section **Documents justificatifs** montre, pour chaque pièce annuelle, le badge **Annuelle**, l'état de la pièce en vigueur et sa date **Valable jusqu'au**.

- **Bientôt échue** : pendant la dernière semaine, jusqu'au jour de l'échéance compris.
- **Échue** : à partir du lendemain de la date indiquée. La date est inclusive : la pièce est valable tout le jour indiqué.
- **Échéance à renseigner** : la pièce annuelle acceptée n'a pas de date de fin. Renseigne-la avec le bouton décrit à l'étape suivante.

![Une pièce annuelle signalée Bientôt échue sur la fiche de la souscription](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-04-bientot-echue.png)

### 4. Corrige l'échéance si besoin

Sur la pièce annuelle, clique sur **Modifier l'échéance** (ou **Renseigner l'échéance** quand elle n'a pas de date). Une fenêtre s'ouvre avec le champ **Valable jusqu'au** : saisis la bonne date, qui doit être postérieure à aujourd'hui, puis clique sur **Enregistrer**. Le message « Échéance mise à jour. » s'affiche. Changer la date redémarre le cycle de relances : les trois e-mails seront de nouveau envoyés autour de la nouvelle date. Seule la pièce en vigueur peut être corrigée.

![Le bouton Modifier l'échéance sur une pièce échue](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-05-modifier-echeance.png)

![La fenêtre de correction de l'échéance, avec le champ Valable jusqu'au](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-06-modale-echeance.png)

### 5. Valide le renouvellement

Quand le contributeur dépose la nouvelle version, tu reçois le même e-mail que pour un premier dépôt, et la souscription revient dans **Documents à valider**, avec les badges **Annuelle** et **Renouvellement**. Sur la fiche de la souscription, ce dépôt apparaît sous **Dernier dépôt** avec le statut **En attente**, pendant que la pièce précédente reste en vigueur. Procède comme d'habitude : choisis **Accepté** (avec sa nouvelle date **Valable jusqu'au**) ou **Rejeté** (avec une **Raison du rejet**), puis clique sur **Confirmer**.

![Un renouvellement En attente sous la pièce en vigueur](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-07-renouvellement-attente.png)

### 6. Retrouve l'historique

Sous chaque pièce, le lien **Historique** (avec le nombre de dépôts) déplie tous les dépôts, du plus récent au plus ancien : statut, date de fin, raison d'un éventuel rejet, date du dépôt, date de la décision et nom de la personne qui a décidé. Chaque ancienne version reste téléchargeable avec **Télécharger**.

![L'historique déplié d'une pièce annuelle, avec ses trois dépôts](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-08-historique.png)

## Et ensuite ?

- **Les relances du contributeur** : par e-mail, au contact de la souscription, une seule fois chacune, 7 jours avant l'échéance (« arrive bientôt à échéance »), le jour de l'échéance, puis 7 jours après (« est échue »). Un seul e-mail par étape regroupe toutes les pièces concernées de la souscription. Si un passage a été manqué, seule l'étape la plus tardive atteinte est envoyée, jamais trois e-mails d'un coup. Les horaires sont dans [Ce que Cascade fait chaque jour](/aide/general/ce-que-cascade-fait-chaque-jour).
- **Côté contributeur** : le bouton de l'e-mail ouvre une page sans compte, dans la langue de l'organisation, intitulée « Vos pièces justificatives ». Chaque pièce y porte son état (« À renouveler au plus tard le… », « Expirée, valable jusqu'au… », « À corriger », « En cours de validation » ou « À jour jusqu'au… »). Il dépose la nouvelle version (PDF, JPEG ou PNG) de chaque pièce à renouveler, à corriger ou échue, puis clique sur **Envoyer les pièces**. Le lien est permanent, propre à la souscription ; il n'accepte de dépôt pour une pièce qu'à partir de la première relance. Voir [Déposer des documents justificatifs](/aide/documents-justificatifs/deposer-des-documents-justificatifs).
- **Si tu rejettes un renouvellement** : la pièce précédente reste en vigueur et le contributeur reçoit l'e-mail de correction avec ta raison et le lien de renouvellement. Les relances s'arrêtent tant qu'un dépôt plus récent existe.
- **Le contrat ne bouge pas** : il reste **Signé**, son numéro ne change pas et aucun e-mail de contrat n'est renvoyé.
- **Récapitulatif mensuel** : le 1er de chaque mois, l'utilisateur principal de l'organisation reçoit un e-mail listant les pièces restées en retard (au moins 10 jours après l'échéance), avec un lien vers chaque souscription. Pas d'e-mail quand il n'y a rien à signaler. Les renouvellements déjà déposés et en attente de validation n'y figurent pas.

## Bon à savoir

- **Une pièce échue n'a aucune conséquence** : le contrat reste signé et les contributions continuent. C'est un indicateur, pas un blocage.
- Une souscription terminée n'est plus relancée et ne figure plus dans le récapitulatif ; son historique reste consultable.
- Le contributeur ne saisit jamais de date : c'est toi qui la fixes à l'acceptation.
- Les délais (7 jours avant, 7 jours après, 3 jours avant le récapitulatif) sont les mêmes pour toutes les cascades, pour l'instant.
- Un avenant ou une révision ne fait pas perdre l'historique. Une pièce que le modèle ne demande plus reste affichée, après les pièces demandées, tant qu'elle a des dépôts.
- Un nom de pièce qui contient un point (« Attestation RC. Pro ») peut empêcher son dépôt : évite-le dans les modèles.
- Tout utilisateur qui voit la cascade peut télécharger les pièces, y compris les anciennes versions.

## Questions fréquentes

::accordion
:::accordion-item{label="Le contributeur veut renouveler sa pièce plus de 7 jours à l'avance."}
Ce n'est pas possible pour l'instant : la page n'ouvre le dépôt d'une pièce qu'à partir de sa première relance, 7 jours avant l'échéance.
:::
:::accordion-item{label="J'ai saisi une mauvaise date à l'acceptation."}
Clique sur **Modifier l'échéance** sur la pièce, dans la souscription : les relances repartent de la nouvelle date.
:::
:::accordion-item{label="La pièce est échue et le contributeur n'a rien déposé."}
Rien n'est bloqué. Il reçoit une dernière relance 7 jours après l'échéance, et tu la retrouves dans le récapitulatif mensuel, à contacter directement s'il le faut.
:::
::
