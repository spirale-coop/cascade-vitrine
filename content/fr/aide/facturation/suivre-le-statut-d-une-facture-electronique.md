---
title: "Suivre le statut d'une facture électronique"
module: "Facturation"
moduleSlug: facturation
order: 5
actors: ["Gérant"]
enBref: "Vois où en est une facture envoyée par voie électronique, ou déclarée à l'administration quand son client est un particulier ou une entreprise étrangère, grâce à la pastille placée à côté de son numéro, et renvoie-la quand l'envoi a échoué pour une raison qui ne tient pas à la facture."
where: "Contributions › (la contribution) › N° facture › pastille de statut"
status: review
needs: ["facturer-des-contributions", "modifier-les-reglages-de-la-cascade"]
glossary: ["avoir", "contribution", "facture", "organisation"]
video: ""
videoStatus: none
---

## Avant de commencer

- Ton organisation doit être connectée à SuperPDP, le service par lequel Cascade envoie les factures à la plateforme agréée, et son état doit être **Opérationnel**. Voir [Modifier les réglages de la cascade (identité juridique, IBAN, TVA, adresse, logo, préfixe)](/aide/cascade-et-organisation/modifier-les-reglages-de-la-cascade). Pour l'instant, cette connexion n'est pas ouverte en production : tant qu'aucune organisation n'est connectée, aucune pastille n'apparaît.
- Pour que les factures aux particuliers et aux entreprises d'un autre pays soient déclarées (voir l'étape 2), une organisation française qui facture la TVA choisit son **Régime de déclaration de TVA** dans les réglages de la cascade, à côté de son statut de TVA. Une organisation en franchise de TVA n'a rien à renseigner.
- Seules les factures émises *après* la connexion sont envoyées : connecter l'organisation n'envoie aucune facture déjà créée. Voir [Facturer des contributions (une ou plusieurs à la fois)](/aide/facturation/facturer-des-contributions) et [Facturer automatiquement](/aide/facturation/facturer-automatiquement).

## Étapes

### 1. Ouvre la liste des contributions

Dans le menu, va dans **Contributions**. Pour chaque contribution facturée, la colonne **N° facture** affiche le numéro de la facture (un lien vers son PDF), sa date et, à côté de la date, une petite pastille quand la facture a un suivi. Voir [Consulter et filtrer les contributions](/aide/contributions/consulter-et-filtrer-les-contributions).

![Liste des contributions : colonne N° facture, avec les pastilles à côté de la date](/aide/suivre-le-statut-d-une-facture-electronique/suivre-statut-facture-01-liste.png)

### 2. Repère la pastille

La pastille est une icône seule, dont la couleur indique la situation :

- **Gris** (flèche d'envoi) : la facture est en route (déposée, émise, reçue par la plateforme).
- **Vert** (coche) : la facture est arrivée chez le destinataire ou a été traitée (mise à disposition, prise en charge, approuvée, payée…).
- **Vert** (bâtiment) : **E-reporting**. La facture a été transmise à SuperPDP pour être déclarée à l'administration, parce que son client est un particulier ou une entreprise d'un autre pays : il n'a rien reçu par voie électronique et reçoit son PDF par e-mail, comme avant. Cette pastille remplace celles de la transmission ; si la déclaration échoue, tu vois la pastille rouge habituelle.
- **Orange** (triangle) : la facture est **En litige** ou **Suspendue**.
- **Rouge** (croix) : la facture a été rejetée, refusée ou jugée irrecevable.
- **Orange** (document) : **PDF uniquement**, la facture n'est pas partie par voie électronique (voir l'étape 5).
- **Rouge** (point d'exclamation) : **Anomalie** (voir l'étape 5).

Sans pastille, la facture n'a pas de suivi : l'envoi est encore en cours, ou la facture n'a pas été envoyée à la plateforme (organisation non connectée à ce moment-là).

### 3. Survole la pastille

L'infobulle donne le nom du statut en gras, sa signification en une phrase, puis, quand elles existent, la date du statut et la raison fournie par la plateforme.

![Infobulle d'une pastille « PDF uniquement » : statut, signification et raisons](/aide/suivre-le-statut-d-une-facture-electronique/suivre-statut-facture-03-infobulle-pdf-uniquement.png)

### 4. Lis le statut

Pour une organisation en France, une facture suit en général ce chemin : **Déposée (validée)**, **Émise par la plateforme**, **Reçue par la plateforme**, puis **Mise à disposition**. Le destinataire peut ensuite la faire avancer : **Prise en charge**, **Approuvée**, **Approuvée partiellement**, **En litige**, **Suspendue**, **Complétée**, **Refusée**, **Paiement transmis**, **Encaissée**. **Rejetée** ou **Irrecevable** signalent un refus de la plateforme.

Pour une organisation en Belgique, les statuts sont ceux du réseau Peppol : **Téléversée**, **Validée**, **Transmise**, **Accusé de réception**, **Acceptée**, ou **Invalide** et **Rejetée** en cas de refus.

La pastille ne montre que le statut le plus récent, sans historique.

Pour retrouver les factures déclarées, ouvre le filtre **Facture électronique** de la liste et choisis **E-reporting**.

### 5. Comprends « PDF uniquement » et « Anomalie »

**PDF uniquement** : le contributeur a bien reçu le PDF par e-mail, mais la facture n'est pas transmise à la plateforme. L'infobulle en donne les raisons, par exemple :

- la facture est à 0 % de TVA sans motif d'exonération, ou le vendeur n'a pas de numéro de TVA ;
- le client est un particulier (ou une entreprise sans numéro d'entreprise) et la facture ne porte pas son adresse e-mail ;
- la cascade n'a pas encore de régime de déclaration de TVA dans ses réglages : la facture aux particuliers ou à l'étranger attend ;
- la facture n'a pas de désignation, ou la cascade n'a pas de préfixe de facture défini ;
- le vendeur n'est pas connecté à SuperPDP, ou le vendeur ou l'acheteur est introuvable dans l'annuaire des entreprises ;
- la plateforme a refusé l'adresse de l'acheteur ;
- c'est un avoir dont la facture d'origine n'a pas été transmise, ou une facture annulée par un avoir avant son envoi.

Quand la raison vient d'une donnée de la facture (numéro de TVA, désignation, e-mail du client…), l'infobulle ajoute **Pour corriger : émettre un avoir puis une nouvelle facture** : une facture émise ne change jamais.

**Anomalie** : l'envoi a échoué pour une raison que Cascade ne sait pas traiter (refus inattendu, SuperPDP injoignable après plusieurs essais…). L'infobulle ne donne pas la cause, que l'équipe lit de son côté.

### 6. Renvoie la facture si c'est possible

Quand un nouvel envoi peut aboutir, une seconde pastille bleue, **Renvoi possible**, apparaît à côté de la première. C'est le cas d'une anomalie, d'un vendeur non connecté, d'un régime de déclaration de TVA non renseigné, d'un vendeur ou d'un acheteur introuvable dans l'annuaire, ou d'une adresse d'acheteur refusée par la plateforme (elle est alors recalculée au nouvel envoi).

![Pastille bleue « Renvoi possible » à côté de la pastille « PDF uniquement »](/aide/suivre-le-statut-d-une-facture-electronique/suivre-statut-facture-06a-renvoi-possible.png)

- Pour une facture : clique sur le menu **⋮** au bout de la ligne, puis sur **Renvoyer à la Plateforme Agréée (PA)**.
- Pour plusieurs : coche les lignes, puis clique sur **Renvoyer à la Plateforme Agréée (PA)**, suivi entre parenthèses du nombre de factures concernées. Les factures qui ne peuvent pas être renvoyées sont ignorées.

![Menu ⋮ de la ligne avec l'action « Renvoyer à la Plateforme Agréée (PA) »](/aide/suivre-le-statut-d-une-facture-electronique/suivre-statut-facture-06b-menu-renvoyer.png)

Un message confirme : **1 facture sera renvoyée à la plateforme**, ou **N factures seront renvoyées à la plateforme**. Si rien ne peut être renvoyé : **Aucune facture à renvoyer**.

![Message de confirmation « 1 facture sera renvoyée à la plateforme »](/aide/suivre-le-statut-d-une-facture-electronique/suivre-statut-facture-06c-confirmation-renvoi.png)

## Et ensuite ?

- **Mise à jour** : Cascade relit le statut de chaque facture envoyée toute la journée, tant que l'organisation est opérationnelle (voir [Ce que Cascade fait chaque jour](/aide/general/ce-que-cascade-fait-chaque-jour)). Recharge la liste pour voir un nouveau statut.
- **Après un renvoi** : la facture est remise en file d'attente puis suivie comme les autres. Si le blocage persiste, elle revient en **PDF uniquement** ou en **Anomalie**.
- **Après le choix du régime de déclaration de TVA** : les factures restées en **PDF uniquement** faute de régime partent d'elles-mêmes dès que tu enregistres le réglage, sans renvoi de ta part.
- **Après une reconnexion** : les factures restées en « PDF uniquement » parce que le vendeur n'était pas connecté sont renvoyées d'elles-mêmes. Les anomalies et les adresses introuvables ne le sont pas.
- Cascade n'envoie aucun e-mail ni notification quand un statut change ou qu'un envoi échoue.

## Bon à savoir

- Le contributeur reçoit toujours le PDF par e-mail, quel que soit le sort de l'envoi électronique. Voir [Envoyer la facture par e-mail au contributeur](/aide/facturation/envoyer-la-facture-par-e-mail).
- Il n'y a pas de rattrapage : une facture créée avant la connexion de l'organisation n'est jamais envoyée à la plateforme. Il en va de même des factures aux particuliers et à l'étranger émises avant que Cascade les déclare, sauf celles qui attendaient une reconnexion ou le choix du régime.
- Un client sans numéro d'entreprise est considéré comme un particulier, quel que soit son pays.
- Une facture déclarée reste affichée **E-reporting** : un rejet ultérieur par l'administration n'est pas remonté dans Cascade.
- Une facture refusée pour une donnée qu'elle contient ne se renvoie pas : émets un avoir puis une nouvelle facture.
- Dès qu'un avoir existe sur une facture non transmise, elle ne peut plus être renvoyée.
- Si l'organisation est déconnectée de SuperPDP, le suivi des statuts s'arrête jusqu'à la reconnexion.

## Questions fréquentes

::accordion
:::accordion-item{label="Pourquoi ma facture n'a-t-elle pas de pastille ?"}
L'envoi est peut-être encore en cours : recharge la liste dans quelques instants. Sinon, elle a été émise alors que l'organisation n'était pas connectée à SuperPDP, ou avant sa connexion : elle n'est alors jamais envoyée à la plateforme.
:::
:::accordion-item{label="Le contributeur a-t-il bien reçu sa facture ?"}
Oui : le PDF part par e-mail dans tous les cas. La pastille ne concerne que l'envoi à la plateforme agréée.
:::
:::accordion-item{label="Ma facture est en « PDF uniquement » et le renvoi n'est pas proposé."}
La raison vient des données figées de la facture. Émets un avoir puis une nouvelle facture avec les bonnes informations.
:::
::
