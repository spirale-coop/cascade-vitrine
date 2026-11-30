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
glossary: ["adresse-de-facturation", "avoir", "contrat", "contribution", "date-de-fin", "delai-avant-facturation", "delai-de-prelevement", "facture", "recurrent", "souscription"]
video: ""
videoStatus: none
---

> Fiche de référence : les autres fiches renvoient ici plutôt que de répéter les horaires et les règles des passages automatiques.

## Avant de commencer

- Rien à faire : ces passages sont automatiques pour toutes les cascades. Certains ne concernent que les organisations connectées ou nécessitent l'activation d'une fonctionnalité.
- Les horaires sont ceux du serveur, en temps universel (UTC) : **5 h, 6 h et 7 h UTC** correspondent à **6 h, 7 h et 8 h à Paris en hiver**, et à **7 h, 8 h et 9 h en été**. Dans la suite, les heures indiquées sont en UTC.

## Chaque jour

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

### 6 h — Les factures arrivées à échéance sont émises et envoyées

Ce passage concerne les contributions dont le modèle de souscription est en mode d'envoi **Facture** avec la facturation automatique réglée (**Facturer automatiquement … jours avant la date de contribution**). Une contribution est facturée quand :

- elle est positive et n'a pas encore de facture ;
- son jour de facturation (sa date moins le nombre de jours du modèle) est aujourd'hui ou déjà passé.

La facture est datée du jour, son échéance suit le délai de paiement du modèle, et elle part aussitôt par e-mail au contributeur. Si ton organisation est connectée à SuperPDP, elle est aussi envoyée à la plateforme agréée ; l'e-mail part dans tous les cas. Voir [Facturer automatiquement](/aide/facturation/facturer-automatiquement) et [Envoyer la facture par e-mail au contributeur](/aide/facturation/envoyer-la-facture-par-e-mail).

- **Rattrapage** : une contribution dont le jour de facturation est déjà passé (souscription signée tard, contribution créée à la main, passage manqué) est facturée au passage suivant.
- **Avoirs** : ils ne sont jamais facturés automatiquement. Facture-les depuis la liste : voir [Facturer des contributions (une ou plusieurs à la fois)](/aide/facturation/facturer-des-contributions).
- **Données manquantes** : une contribution n'est pas facturée s'il manque l'adresse de facturation ou le SIRET de ton organisation, l'adresse de facturation du contributeur, ou le type d'opération. Elle reste en attente, sans message, et sera facturée au premier passage qui suit la correction. Voir [Modifier les réglages de la cascade (identité juridique, IBAN, TVA, adresse, logo, préfixe)](/aide/cascade-et-organisation/modifier-les-reglages-de-la-cascade).
- **Prélèvement SEPA** : la facture sert de préavis. Si la date de prélèvement prévue tombe moins de 2 jours après la facture, elle est repoussée à 2 jours après. Une fois le prélèvement automatique activé, le passage de 7 h demande les prélèvements éligibles arrivés à date. Voir [Choisir le moyen de paiement par défaut et le délai de prélèvement](/aide/modeles-de-souscription/choisir-le-moyen-de-paiement-par-defaut).

### 7 h — Les prélèvements arrivés à date sont demandés

Une fois le prélèvement automatique activé, Cascade demande chaque matin les prélèvements SEPA éligibles dont la date est arrivée ou passée. Le paiement passe **En cours**, puis **Payé** ou **Échoué** selon la réponse de la banque. La fonctionnalité est désactivée par défaut en production : tant qu'elle n'est pas activée, aucun prélèvement automatique ne part.

Un paiement n'est notamment pas prélevé si la contribution n'est pas encore facturée, est déjà payée ou partiellement payée, si un autre prélèvement est en cours ou a échoué, si le montant est inférieur à 0,50 € ou supérieur à 10 000 €, si le compte Stripe de l'organisation n'est pas opérationnel ou si le contributeur n'a pas de mandat SEPA actif. Après un échec, Cascade ne lance pas de nouveau prélèvement automatiquement : reprends la main, par exemple en enregistrant un paiement. Voir [Choisir le moyen de paiement par défaut et le délai de prélèvement](/aide/modeles-de-souscription/choisir-le-moyen-de-paiement-par-defaut).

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
- Les passages de 5 h et 6 h sont dans cet ordre exprès : une contribution créée à 5 h dont le jour de facturation est déjà arrivé est facturée dès 6 h, le même matin. Le passage des prélèvements suit à 7 h, lorsqu'il est activé.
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
