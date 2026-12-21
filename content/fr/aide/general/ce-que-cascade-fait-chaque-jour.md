---
title: "Ce que Cascade fait chaque jour"
module: "Général"
moduleSlug: general
order: 1
actors: ["Gérant"]
enBref: "Cascade crée les contributions à venir, émet les factures et effectue d'autres vérifications automatiques. Cette fiche présente les horaires, les règles et les conditions d'activation de ces passages."
where: "Automatique (aucun écran)"
status: review
needs: []
glossary: ["adresse-de-facturation", "avoir", "contrat", "contribution", "date-de-fin", "delai-avant-facturation", "delai-de-prelevement", "facture", "indice-officiel", "recurrent", "souscription"]
video: ""
videoStatus: none
---

> Fiche de référence : les autres fiches renvoient ici plutôt que de répéter les horaires et les règles des passages automatiques.

## Avant de commencer

- Rien à faire : ces passages sont automatiques pour toutes les cascades. Certains ne concernent que les organisations connectées ou nécessitent l'activation d'une fonctionnalité.
- Les horaires sont ceux du serveur, en temps universel (UTC) : **5 h, 6 h et 7 h UTC** correspondent à **6 h, 7 h et 8 h à Paris en hiver**, et à **7 h, 8 h et 9 h en été**. Dans la suite, les heures indiquées sont en UTC (4 h 30 et 5 h 30 UTC : 5 h 30 et 6 h 30 à Paris en hiver).

## Chaque jour

### 4 h 30 — Les indices officiels sont mis à jour

Cascade relit les indices publiés par l'INSEE (IRL, ILC et ILAT) et complète sa table commune à toutes les cascades. Ce passage a lieu avant celui des révisions, qui attendent la dernière valeur publiée. Voir [Réviser chaque année le montant d'une souscription](/aide/contributions/reviser-chaque-annee-le-montant).

### 5 h — Les contributions à venir sont créées

Ce passage concerne les souscriptions **récurrentes sans date de fin**. Pour chacune, Cascade crée les contributions des périodes à venir, jusqu'à 2 ans à l'avance : chaque jour, l'horizon avance donc d'un jour.

- La première période est calculée au prorata si la souscription démarre en cours de période (le 15 du mois pour une récurrence mensuelle, par exemple).
- Une période déjà facturée n'est jamais recréée.
- Une souscription avec contrat n'a aucune contribution tant que le contrat n'est pas signé par les deux parties.
- Pour chaque contribution positive, un paiement est attendu à sa date, avec le moyen de paiement de la souscription.

Les autres souscriptions ne passent pas par ce rendez-vous du matin : leurs contributions sont toutes créées d'un coup, à la création de la souscription (adhésion simple) ou dès que le contrat est signé par les deux parties :

- **Récurrent avec une date de fin** : toutes les périodes jusqu'à la date de fin, la dernière au prorata.
- **Ponctuel** et **Permanent** : une seule contribution, à la date de début de la souscription.

Voir [Générer automatiquement les contributions récurrentes](/aide/contributions/generer-automatiquement-les-contributions-recurrentes).

### 5 h 30 — Les révisions de montant sont appliquées

Ce passage concerne les souscriptions dont le modèle a une révision activée. Pour chaque révision dont le jour d'envoi de la lettre est arrivé (la date de révision, ou la date de report, moins le délai de prévenance), Cascade crée la nouvelle version de la souscription et envoie la lettre de révision au contributeur. Il envoie aussi, une fois par date prévue, l'e-mail de synthèse des révisions à venir, et renvoie les lettres qui n'ont pas pu partir. Une révision manquée un jour est appliquée au passage suivant. Ce passage suit celui de 5 h, pour que les nouvelles versions repartent des contributions déjà créées. Voir [Réviser chaque année le montant d'une souscription](/aide/contributions/reviser-chaque-annee-le-montant).

### 6 h — Les factures arrivées à échéance sont émises et envoyées

Ce passage concerne les contributions dont le modèle de souscription est en mode d'envoi **Facture** avec la facturation automatique réglée (**Facturer automatiquement … jours avant la date de contribution**). Une contribution est facturée quand :

- elle est positive et n'a pas encore de facture ;
- son jour de facturation (sa date moins le nombre de jours du modèle) est aujourd'hui ou déjà passé.

La facture est datée du jour, son échéance suit le délai de paiement du modèle, et elle part aussitôt par e-mail au contributeur. Si ton organisation est connectée à SuperPDP, elle est aussi envoyée à la plateforme agréée ; l'e-mail part dans tous les cas. Voir [Facturer automatiquement](/aide/facturation/facturer-automatiquement) et [Envoyer la facture par e-mail au contributeur](/aide/facturation/envoyer-la-facture-par-e-mail).

- **Rattrapage** : une contribution dont le jour de facturation est déjà passé (souscription signée tard, contribution créée à la main, passage manqué) est facturée au passage suivant.
- **Avoirs** : ils ne sont jamais facturés automatiquement. Facture-les depuis la liste : voir [Facturer des contributions (une ou plusieurs à la fois)](/aide/facturation/facturer-des-contributions).
- **Données manquantes** : une contribution n'est pas facturée s'il manque l'adresse de facturation ou le SIRET de ton organisation, l'adresse de facturation du contributeur, ou le type d'opération. Elle reste en attente, sans message, et sera facturée au premier passage qui suit la correction. Voir [Modifier les réglages de la cascade (identité juridique, IBAN, TVA, adresse, logo, préfixe)](/aide/cascade-et-organisation/modifier-les-reglages-de-la-cascade).
- **Prélèvement SEPA ou carte** : la facture sert de préavis. Si la date de prélèvement prévue tombe moins de 2 jours après la facture, elle est repoussée à 2 jours après. Une fois le prélèvement automatique activé, le passage de 7 h demande les débits éligibles arrivés à date. Voir [Choisir le moyen de paiement par défaut et le délai de prélèvement](/aide/modeles-de-souscription/choisir-le-moyen-de-paiement-par-defaut).

### 9 h — Les pièces annuelles à renouveler sont relancées

Ce passage concerne les pièces justificatives cochées **Annuelle** dont la souscription est en cours. Pour chaque pièce en vigueur, Cascade envoie au contributeur un e-mail 7 jours avant l'échéance, le jour de l'échéance, puis 7 jours après, chacun une seule fois et regroupé par souscription. Un passage manqué n'envoie que l'étape la plus tardive atteinte. Le 1er de chaque mois, au même horaire, l'utilisateur principal de l'organisation reçoit le récapitulatif des pièces restées en retard (au moins 10 jours après l'échéance). Voir [Renouveler chaque année une pièce justificative](/aide/modeles-de-souscription/renouveler-chaque-annee-une-piece-justificative).

### 6 h 30 — Les débits restés sans réponse sont relus

Un débit parti chez Stripe dont la réponse n'est jamais arrivée à Cascade reste **En cours**. Chaque matin, Cascade interroge Stripe sur ces débits et reprend le résultat trouvé (payé ou échoué). Ce passage a lieu avant celui des débits, pour qu'un débit simplement en retard ne bloque pas sa contribution un jour de plus. Un débit sans identifiant chez Stripe n'est pas relu : il reste à traiter dans la page **Débits**. Voir [Encaisser par Stripe (prélèvement SEPA ou carte bancaire)](/aide/paiements/encaisser-par-stripe).

### 7 h — Les prélèvements et débits arrivés à date sont demandés

Une fois le prélèvement automatique activé, Cascade demande chaque matin à Stripe les prélèvements SEPA et les débits de carte éligibles dont la date est arrivée ou passée. Le paiement passe **En cours**, puis **Payé** ou **Échoué** selon la réponse de la banque. Chaque moyen a son propre interrupteur : le débit par carte est désactivé par défaut. Tant qu'un moyen n'est pas activé, rien ne part automatiquement par ce moyen.

Un paiement n'est notamment pas débité si la contribution n'est pas encore facturée (ou si la demande de paiement n'est pas encore envoyée), est déjà payée ou partiellement payée, si un autre débit est en cours ou a échoué, si le montant est inférieur à 0,50 € ou supérieur au plafond du moyen (10 000 € en SEPA, 999 999,99 € par carte), si le compte Stripe de l'organisation n'est pas opérationnel, si le contributeur n'a jamais enregistré de mandat ou n'a pas de mandat actif pour ce moyen, ou si sa carte est expirée.

Après un échec, Cascade ne retente pas le débit tout seul. Il repart quand le contributeur enregistre un nouveau mandat ou une nouvelle carte, ou quand le gérant rétablit le mandat : au plus tôt 2 jours plus tard, à la date annoncée au contributeur. Sinon, reprends la main : programme le débit avec **Déclencher le prélèvement** ou enregistre un paiement. Voir [Choisir le moyen de paiement par défaut et le délai de prélèvement](/aide/modeles-de-souscription/choisir-le-moyen-de-paiement-par-defaut).

### 9 h — Les cartes qui expirent bientôt sont signalées

Une fois le paiement par carte activé, Cascade prévient chaque contributeur dont la carte enregistrée expire d'ici la fin du mois prochain, par un e-mail qui l'invite à en enregistrer une nouvelle. L'e-mail ne part qu'une fois par date d'expiration : un passage manqué est rattrapé le lendemain. Voir [Encaisser par Stripe (prélèvement SEPA ou carte bancaire)](/aide/paiements/encaisser-par-stripe).

### Toutes les heures — La connexion à SuperPDP est relue

Pour chaque organisation connectée à SuperPDP, Cascade relit l'état de la connexion : une connexion **En vérification** peut passer à **Opérationnel** ; si SuperPDP retire l'accès, elle passe à **Déconnecté**. Cette fonctionnalité est masquée en production tant qu'aucune organisation n'est connectée.

### Toutes les 15 minutes — Le statut des factures électroniques est mis à jour

Pour les organisations connectées et opérationnelles, Cascade actualise régulièrement le statut des factures envoyées à la plateforme agréée : déposée, émise, reçue, mise à disposition, refusée, en litige… Il est visible dans la pastille à côté du **N° facture**. Cette vérification se répète toute la journée, pas seulement à une heure quotidienne fixe.

### Dans la nuit — Les fichiers abandonnés sont supprimés

Un fichier déposé par un contributeur mais jamais envoyé avec sa signature (un document justificatif, par exemple) est supprimé au nettoyage de minuit (UTC) qui suit ses 24 heures : il disparaît donc entre 24 et 48 heures après son dépôt. Voir [Définir les documents justificatifs demandés](/aide/modeles-de-souscription/definir-les-documents-justificatifs-demandes).

## Et ensuite ?

- Les contributions créées apparaissent dans **Contributions**, au statut **À facturer** (mode d'envoi Facture) ou **Nouvelle**.
- Les contributions facturées passent à **Facturée**, avec leur numéro de facture dans la colonne **N° facture**.

## Bon à savoir

- Il n'y a pas de bouton pour lancer ces passages à la main. Pour facturer tout de suite, facture depuis la liste des contributions.
- Les passages de 5 h et 6 h sont dans cet ordre exprès : une contribution créée à 5 h dont le jour de facturation est déjà arrivé est facturée dès 6 h, le même matin. Le passage des débits suit à 7 h, lorsqu'il est activé, après la relecture de 6 h 30.
- Un avenant signé remplace les contributions automatiques non facturées à partir de sa date de prise d'effet ; les contributions déjà facturées et celles créées à la main sont conservées. Voir [Faire un avenant](/aide/souscriptions/faire-un-avenant).
- Une facture émise n'est jamais modifiée, même si un avenant change ensuite le montant.

## Questions fréquentes

::accordion
:::accordion-item{label="J'ai créé une souscription ce matin, pourquoi ses contributions sont-elles déjà là ?"}
Les contributions d'une souscription sont créées dès sa création (adhésion simple) ou dès la signature de son contrat. Le passage de 5 h ne fait que prolonger l'horizon des souscriptions récurrentes sans date de fin.
:::
:::accordion-item{label="Une contribution aurait dû être facturée ce matin, mais elle est toujours À facturer."}
Vérifie que le modèle a bien la facturation automatique, que la contribution n'est pas un avoir, et que les adresses de facturation, le SIRET et le type d'opération sont renseignés. Une fois corrigé, elle partira au prochain passage, ou tout de suite si tu la factures depuis la liste.
:::
:::accordion-item{label="Pourquoi mes contributions s'arrêtent-elles dans 2 ans ?"}
Pour une souscription sans date de fin, Cascade crée les contributions 2 ans à l'avance et prolonge cet horizon chaque matin : il y en aura toujours pour les 2 prochaines années.
:::
::
