---
title: "Annuler une souscription"
module: "Souscriptions"
moduleSlug: souscriptions
order: 1
actors: ["Gérant"]
enBref: "Annule une souscription tant que son contrat n'est pas signé par les deux parties : elle est alors supprimée définitivement, avec son contrat."
where: "Souscriptions › (le contributeur) › Annuler"
status: review
needs: ["creer-une-souscription"]
glossary: ["avenant", "contrat", "contributeur", "historique", "souscription", "version"]
video: ""
videoStatus: none
---

## Avant de commencer

- Il te faut une souscription dont le contrat n'est pas encore signé par les deux parties (contributeur et signataire). Une souscription sans contrat (adhésion simple, ou contrat pas encore créé) peut aussi être annulée, sous réserve des conditions liées aux contributions et aux prélèvements indiquées ci-dessous. Voir [Créer une souscription (inviter un contributeur)](/aide/souscriptions/creer-une-souscription).
- Une fois le contrat signé par les deux parties, la souscription ne peut plus être annulée : le bouton **Annuler** n'apparaît plus. Pour changer ses réglages, fais un avenant : voir [Faire un avenant](/aide/souscriptions/faire-un-avenant).

## Étapes

### 1. Ouvre la souscription

Dans le menu, va dans **Souscriptions**, puis clique sur le nom du contributeur. Tu arrives sur la fiche de sa souscription, en lecture seule (la dernière version, s'il y en a plusieurs).

![La liste des souscriptions, avec le nom du contributeur à ouvrir](/aide/annuler-une-souscription/annuler-souscription-01-liste.png)

### 2. Repère le bouton Annuler

Quand la souscription n'a qu'une version et pas de contrat (l'**Historique** n'est alors pas affiché), le bouton rouge **Annuler** est en haut à droite de la fiche. Il annule cette version. Dès que l'**Historique** est affiché, on annule depuis la ligne de la version concernée (voir plus bas).

![Le bouton Annuler en haut à droite de la fiche](/aide/annuler-une-souscription/annuler-souscription-02-bouton-fiche.png)

Le bloc **Historique**, sous la fiche, propose un bouton **Annuler** sur les versions dont le contrat n'est pas signé, sous réserve des conditions liées aux contributions et aux prélèvements. Il sert à annuler une version précise. Sur un avenant pas encore signé, le bouton s'appelle **Retirer l'avenant**, avec dessous « Pas encore signé : vous pouvez retirer l'avenant, le contrat signé continue. » : la fenêtre **Retirer cet avenant ?** rappelle ce qu'il change et précise que le contrat signé continue sans changement ; ses boutons sont **Garder l'avenant** et **Retirer l'avenant**. Tu reviens alors sur la version précédente avec le message « L'avenant a été retiré. Le contrat signé continue. » (voir [Consulter l'historique des versions d'une souscription](/aide/souscriptions/consulter-l-historique-des-versions)).

![Le bouton Annuler d'une version dans le bloc Historique](/aide/annuler-une-souscription/annuler-souscription-03-bouton-historique.png)

### 3. Confirme l'annulation

Une fenêtre te prévient : « Vous êtes sur le point d'annuler la signature du contrat de cette souscription. » Elle précise que toutes les données de la souscription seront supprimées. Clique sur **Confirmer**. Le bouton **Annuler** de cette fenêtre la ferme sans rien supprimer.

![La fenêtre de confirmation et son bouton Confirmer](/aide/annuler-une-souscription/annuler-souscription-04-confirmation.png)

Tu reviens à la liste des souscriptions, avec le message « La souscription a bien été supprimée. »

![La liste des souscriptions après l'annulation, avec le message de confirmation](/aide/annuler-une-souscription/annuler-souscription-05-resultat.png)

## Et ensuite ?

- **Ce qui est supprimé** : la version annulée et son contrat. Si c'était la seule version, la souscription disparaît entièrement de la liste. Le contributeur disparaît lui aussi de ta cascade s'il n'a aucune autre souscription chez toi.
- **S'il y avait d'autres versions** (par exemple un avenant retiré) : les versions précédentes sont conservées et la souscription reste dans la liste. Tu reviens sur la version précédente (le message est « La révision a bien été annulée. » pour une révision), et non plus sur la liste.
- **Contributions** : pour un modèle avec contrat, aucune contribution n'est générée automatiquement avant la signature des deux parties (voir [Ce que Cascade fait chaque jour](/aide/general/ce-que-cascade-fait-chaque-jour)). En adhésion simple, l'annulation reste possible même si des contributions existent : les contributions en attente et leurs paiements non réglés sont supprimés. Elle n'est pas possible si une contribution est facturée, payée ou corrigée par un avoir d'une autre version.
- **Contributeur** : aucun e-mail ne lui est envoyé pour l'informer de l'annulation. Pense à le prévenir toi-même s'il avait déjà reçu une invitation.

## Bon à savoir

- L'annulation est définitive : rien ne se récupère. Pour reprendre, crée une nouvelle souscription pour ce contributeur.
- Si une contribution est facturée, payée ou corrigée par un avoir d'une autre version, le bouton **Annuler** est indisponible.
- Tant qu'un prélèvement SEPA est en cours, l'annulation est refusée avec le message « Un prélèvement est en cours sur cette souscription : elle ne peut pas être annulée avant son résultat. » Le bouton **Annuler** de l'Historique est alors indisponible. Réessaie quand le paiement est passé à **Payé** ou **Échoué**.
- Il n'y a pas de bouton d'annulation une fois le contrat signé par les deux parties, quelle que soit la date de la souscription.
- Annuler n'est pas la même chose que modifier : pour corriger un montant ou une date avant la signature, utilise plutôt [Modifier une souscription](/aide/souscriptions/modifier-une-souscription).
- Les contrats ajoutés sans signature sont considérés comme signés : leur souscription ne peut donc plus être annulée. Voir [Ajouter un contrat sans signature (déjà signé sur papier)](/aide/contrats-et-signature/ajouter-un-contrat-sans-signature).

## Questions fréquentes

::accordion
:::accordion-item{label="Je ne vois pas le bouton Annuler."}
Le contrat de cette version est peut-être signé par le contributeur et le signataire : dans ce cas, fais un avenant pour changer les réglages. Le bouton peut aussi être indisponible si une contribution est facturée, payée ou corrigée par un avoir d'une autre version, ou, dans l'Historique, si un prélèvement est en cours.
:::
:::accordion-item{label="Le contributeur a déjà signé, mais pas le signataire. Puis-je annuler ?"}
Oui, sous réserve des conditions liées aux contributions et aux prélèvements : tant que le signataire n'a pas contresigné, le contrat n'est pas signé par les deux parties (voir [Contresigner un contrat (signataire)](/aide/contrats-et-signature/contresigner-un-contrat)).
:::
:::accordion-item{label="J'ai annulé par erreur."}
Il faut recréer la souscription depuis le début et renvoyer l'invitation au contributeur.
:::
::
