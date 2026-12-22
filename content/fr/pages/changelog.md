---
title: Journal des modifications — Cascade
description: "Le journal des évolutions et corrections apportées à l'application Cascade depuis le début du projet."
---

::page-header
---
headline: Changelog
title: Journal des modifications
narrow: true
description: Ce document retrace les évolutions et corrections apportées à l'application.
---
::

::page-prose
## 10 décembre 2026

### Souscription autonome : un lien à partager :changelog-tag{type="feature"}

Vos contributeurs peuvent maintenant souscrire seuls à un modèle gratuit, sans que vous ayez à les inviter. Activez un lien permanent sur le modèle et partagez-le : la personne saisit son adresse e-mail, reçoit un lien de validation, choisit sa structure, et sa souscription démarre aussitôt. Seules les adresses autorisées par l'une de vos structures contributrices peuvent souscrire, et l'écran « Demandes de souscription » vous permet de suivre les demandes en cours.

### Reçu fiscal annuel :changelog-tag{type="feature"}

Pour un don mensuel, plus besoin d'envoyer douze reçus par an : un modèle récurrent peut désormais émettre un seul reçu fiscal annuel par donateur. Envoyé à partir du 10 janvier, il récapitule tous les versements de l'année.

## 9 décembre 2026

### Statut de TVA de votre organisation :changelog-tag{type="feature"}

Franchise en base, activité exonérée ou TVA facturée : indiquez votre statut dans les paramètres de la cascade. Vos factures portent alors automatiquement la bonne mention légale, et la facture électronique en tient compte.

### Moyens de paiement autorisés par modèle :changelog-tag{type="feature"}

Chaque modèle de souscription précise maintenant les moyens de paiement qu'il accepte, en plus de son moyen par défaut. Seuls ceux-là sont proposés sur ses souscriptions.

### Réservation de salles : règles d'usage et ressource dans les contrats :changelog-tag{type="feature"}

Pour un type de ressources réservé à l'heure, fixez le pas des créneaux, les durées minimale et maximale et les plages d'ouverture : un créneau hors règles est refusé. Vos contrats peuvent aussi citer la ressource réservée (titre, surface, étage…), sans champ à remplir à la main.

### Prélèvement sans mandat : la contribution reste en prélèvement :changelog-tag{type="improvement"}

Quand un contributeur n'a pas encore signé son mandat SEPA au moment de la facture, sa contribution ne bascule plus en virement. Elle sera prélevée une fois le mandat signé, après un e-mail qui lui en annonce la date ; en attendant, la liste des contributions signale « Pas de mandat actif ».

### Contrats : les valeurs saisies toujours affichées comme du texte :changelog-tag{type="security"}

Les informations reportées dans un contrat, qu'elles soient saisies par vous ou par le contributeur, sont désormais toujours affichées telles quelles, sans jamais être interprétées comme du code.

### Changement de taux de TVA : paiements attendus recalculés :changelog-tag{type="fix"}

Quand le taux de TVA d'un modèle change, le montant attendu des contributions pas encore facturées est recalculé aussitôt : prélèvements et paiements correspondent au montant de la future facture.

### Modifier une souscription qui démarre en cours de période :changelog-tag{type="fix"}

Une souscription qui démarre en cours de mois se modifie de nouveau sans erreur : sa date de prise d'effet actuelle est conservée.

## 8 décembre 2026

### Réservation de salles : une ressource sur chaque souscription :changelog-tag{type="feature"}

Un modèle de souscription peut désormais être lié à un type de ressources (salles de réunion, postes de coworking…). Chaque souscription de ce modèle porte alors une ressource, choisie à la création ou indiquée dans une colonne « Ressource » de l'invitation en masse. La souscription garde une copie des caractéristiques de la ressource au moment du choix : les modifier ensuite ne change pas ce qui a été convenu. Changer de ressource peut déclencher un avenant. La liste des souscriptions gagne une colonne et un filtre « Ressource », et la page d'une ressource liste ses souscriptions.

### Plus de double réservation d'une même ressource :changelog-tag{type="feature"}

Une souscription qui ferait dépasser la disponibilité de sa ressource est refusée, avec la liste des souscriptions en conflit : une seule à la fois pour une ressource exclusive, jusqu'à N en même temps pour une capacité N. Des créneaux bout à bout (14 h–17 h puis 17 h–19 h) restent acceptés. Le contrôle vaut aussi pour l'invitation en masse et quand vous réduisez la disponibilité d'un type ou la capacité d'une ressource.

### Importer ses ressources depuis un fichier CSV :changelog-tag{type="feature"}

Pour ouvrir un lieu, créez toutes ses salles ou bureaux d'un coup : téléchargez le modèle CSV du type de ressources, remplissez-le puis importez-le. Chaque ligne est vérifiée avant l'import, et rien n'est créé tant qu'une ligne est en erreur. Jusqu'à 1 000 ressources par fichier.

### Personnes autorisées à souscrire pour un contributeur :changelog-tag{type="feature"}

Chaque contributeur peut porter une liste d'adresses e-mail ou de domaines (`@exemple.fr`) autorisés à souscrire en son nom, valable pour toutes ses souscriptions. Elle se remplit à la création de la souscription, sur sa page, par le contributeur lui-même sur sa page de signature, ou dans une colonne de l'invitation en masse. Elle servira au futur lien de réservation en libre-service.

### Formulaires, menu et paramètres repensés :changelog-tag{type="improvement"}

Les formulaires du modèle de souscription, de la souscription et des paramètres de la cascade adoptent une même présentation : barre fixe avec les étapes et le nombre de champs à remplir, cartes de choix illustrées d'exemples, bulles d'aide et confirmation avant de quitter un formulaire modifié. Certains libellés changent : « Par souscription », « Tarif unique », « Sans signature » et « Conditions » remplacent « Fixé par le gérant », « Fixé dans le modèle », « Adhésion simple » et « Adhésion sous conditions ». Le pays vient en premier dans les informations d'une organisation ou d'un contributeur. Dans le menu, le changement de cascade est plus visible, « Documents à valider » et « Écarts de contributions » sont toujours affichés avec leur nombre, et « Ma cascade » devient « Paramètres de la cascade », où la comptabilité s'active désormais d'un interrupteur.

## 7 décembre 2026

### Export « Liste des occupants » :changelog-tag{type="feature"}

L'écran Exports produit, pour un mois choisi, un fichier Excel des occupants de chaque cascade (un onglet par cascade) : coordonnées de facturation, dates, montants HT et TTC du mois et du mois précédent. Un code couleur signale les arrivées, les changements de montant et les départs. Utile quand la facturation se fait encore dans un autre logiciel.

## 6 décembre 2026

### Factures et avoirs émis inaltérables :changelog-tag{type="security"}

Une facture ou un avoir émis ne peut plus être modifié ni supprimé, comme l'exige la réglementation : une erreur se corrige par un avoir, puis une nouvelle facture. Le PDF est figé à l'émission, et le préfixe d'une cascade ne peut plus changer une fois qu'elle a facturé.

### Facture électronique avec Falco pour les organisations belges :changelog-tag{type="feature"}

Une organisation belge peut faire passer ses factures électroniques par Falco plutôt que par SuperPDP, et les envoyer aussi dans sa comptabilité Horus. Le destinataire est cherché dans l'annuaire Peppol avant l'envoi. Un filtre « Facture électronique » dans la liste des contributions retrouve les factures refusées, restées en PDF seul ou en anomalie, quel que soit l'opérateur.

## 4 décembre 2026

### Export comptable au format FEC :changelog-tag{type="feature"}

L'export des ventes propose le format FEC, lu par la plupart des logiciels comptables, à côté du fichier pour Pennylane. Il reprend les codes projet et budget. Les numéros de compte de produit et de TVA doivent désormais commencer par au moins 3 chiffres.

### Reste à encaisser sur la liste des souscriptions :changelog-tag{type="feature"}

Deux colonnes triables montrent, pour chaque souscription, le reste à encaisser hors taxes sur les contributions échues et le nombre de paiements incomplets. La colonne de montant passe en hors taxes.

### Listes : filtres, raccourcis de dates et onglets de vues :changelog-tag{type="feature"}

Les filtres se choisissent dans un menu « Filtrer » et s'affichent en puces faciles à retirer. Les dates proposent des raccourcis (30 prochains jours, ce mois-ci…). Contributions et souscriptions gagnent de nouveaux filtres et des onglets avec leur nombre (À facturer, Paiements échoués, À contre-signer…). Chaque carte « À faire » du tableau de bord ouvre la liste sur l'onglet correspondant.

## 3 décembre 2026

### Organisations établies en Espagne :changelog-tag{type="feature"}

L'Espagne est proposée partout où l'on choisit un pays : NIF et TVA espagnols contrôlés, IBAN espagnols et formes juridiques espagnoles. Une organisation espagnole facture en PDF, sans facture électronique pour l'instant.

### Pages et documents du contributeur en espagnol :changelog-tag{type="feature"}

Chaque organisation a désormais une langue, français ou espagnol. Pour une organisation en espagnol, tout ce que voit le contributeur suit cette langue : pages de signature et de mandat SEPA, contrats, factures, avoirs et e-mails. Les écrans du gérant restent en français.

## 1 décembre 2026

### Un tableau de bord pour la cascade :changelog-tag{type="feature"}

Le tableau de bord montre ce qui vous attend (contrats à contre-signer, contributions à facturer, paiements échoués…), où en est l'argent du mois (attendu, facturé, payé, reste à encaisser) et les souscriptions qui se terminent dans les 30 jours. Une alerte signale un compte Stripe ou des informations de facturation à compléter.

### Écarts de contributions :changelog-tag{type="feature"}

Une nouvelle page liste les contributions déjà facturées ou payées dont le montant ne correspond plus à la souscription, par exemple après un avenant rétroactif, avec l'origine de chaque écart. Un bouton crée la contribution qui le régularise, ou l'avoir s'il est négatif.

### Toujours la même cascade à la connexion :changelog-tag{type="fix"}

Un utilisateur rattaché à plusieurs cascades arrive toujours sur la plus ancienne, au lieu de l'une ou l'autre au hasard.

## 30 novembre 2026

### Code de routage pour la facture électronique :changelog-tag{type="feature"}

Une entreprise française qui reçoit ses factures électroniques sur un service précis peut indiquer son code de routage, choisi dans la liste de l'annuaire. Le gérant le renseigne sur la souscription, ou le contributeur avant de signer. La facture est alors adressée à ce service, et le code figure sur le PDF.

## 29 novembre 2026

### Plusieurs réservations d'un même contributeur sur un modèle ponctuel :changelog-tag{type="feature"}

Un même contributeur peut désormais avoir plusieurs souscriptions à un modèle ponctuel : deux événements dans le mois, deux réservations de salle à des dates différentes. Créez-les une à une ou par invitation en masse, où la même adresse peut figurer sur plusieurs lignes. Sur un modèle récurrent ou permanent, un contributeur déjà souscrit reste refusé, comme avant.

## 28 novembre 2026

### Facturation automatique : pas de factures du passé à l'activation :changelog-tag{type="fix"}

Activer « Facturer automatiquement … jours avant » sur un modèle existant ne facture plus d'un coup toutes ses anciennes contributions : seules celles datées à partir du jour de l'activation sont facturées automatiquement. Les plus anciennes restent à facturer à la main, comme avant.

## 27 novembre 2026

### Reçus fiscaux pour les dons :changelog-tag{type="feature"}

Cascade émet désormais les reçus fiscaux de vos donateurs. Indiquez dans les réglages de la cascade que votre organisation peut en délivrer et saisissez son objet statutaire, puis choisissez « Reçu fiscal » sur vos modèles de souscription à 0 % de TVA. Dès qu'une contribution est entièrement payée, le reçu numéroté part par e-mail au donateur avec son PDF, et vous le retrouvez dans la liste des contributions. Réservé aux organisations établies en France.

### Ressources : décrivez vos salles et vos équipements :changelog-tag{type="feature"}

Premier pas vers la réservation de salles : la nouvelle entrée « Ressources » du menu vous permet de décrire vos types de ressources (salles de réunion, postes de coworking…) et leurs caractéristiques (étage, surface, équipements…). Pour chaque type, choisissez sa disponibilité : illimitée, exclusive ou avec une capacité (une salle de 12 places, une autre de 40). Types et ressources s'archivent et se restaurent à tout moment.

### Créneaux à l'heure sur les modèles ponctuels :changelog-tag{type="feature"}

Un modèle ponctuel peut désormais se réserver « À l'heure » plutôt qu'à la journée : vous saisissez une date et une heure de début et de fin, sur un ou plusieurs jours. Le créneau apparaît avec ses heures dans la liste des souscriptions, sur le contrat et sur la facture.

### Montant fixé dans le modèle de souscription :changelog-tag{type="feature"}

Un modèle de souscription peut maintenant porter son propre prix : choisissez « Fixé dans le modèle » et indiquez un prix HT, ou activez « Gratuit ». Chaque nouvelle souscription reçoit ce prix, qu'elle soit créée par vous, par le contributeur ou par invitation en masse. Changer le prix du modèle ne vaut que pour les nouvelles souscriptions.

### Forme juridique, capital et registre sur vos factures :changelog-tag{type="feature"}

Vos factures portent désormais les mentions légales liées à votre forme juridique : la forme (SAS, association, ASBL…), le capital social, la ville du greffe (RCS) ou le tribunal de l'entreprise (RPM), et « En liquidation » le cas échéant. Renseignez-les dans la nouvelle section « Identité légale » des réglages de la cascade : Cascade ne demande que les mentions qui concernent votre pays et votre forme. Si votre organisation est déjà inscrite, elles vous seront demandées à la prochaine modification de vos réglages.

### Montant de TVA et communication structurée belge sur les factures :changelog-tag{type="feature"}

Chaque facture et chaque avoir indique désormais le montant de la TVA en euros, à côté de son taux, et un avoir rappelle la date de la facture qu'il corrige. Pour les organisations belges, une facture payable par virement demande une communication structurée (+++123/4567/89002+++), pour rapprocher plus facilement les paiements reçus.

### Confirmation du mandat SEPA par e-mail :changelog-tag{type="feature"}

Dès qu'un contributeur a signé son mandat de prélèvement SEPA, il reçoit un e-mail de confirmation avec le nom de votre organisation, votre identifiant créancier, la référence du mandat, les 4 derniers chiffres de son IBAN et la date de signature. Il garde ainsi une trace écrite de son mandat avant le premier prélèvement.

### Le contrat présenté comme sur le PDF pendant sa rédaction :changelog-tag{type="improvement"}

Quand vous rédigez un contrat, un avenant ou un modèle de contrat, votre texte est maintenant posé sur une feuille, avec au-dessus le bloc des parties (logo, représentant, SIRET, adresse) et en dessous les signatures, comme sur le PDF. Vous voyez ce que Cascade ajoute de lui-même et ce qu'il est inutile de répéter.

### Une souscription reste active jusqu'au soir de son dernier jour :changelog-tag{type="fix"}

Une souscription passait « Terminée » dès le matin de son dernier jour, alors que ce jour est compris. Elle reste désormais active jusqu'au soir, et modifiable ce jour-là.

## 25 novembre 2026

### Date du prélèvement annoncée dans l'e-mail de facture :changelog-tag{type="improvement"}

Pour une facture réglée par prélèvement SEPA, l'e-mail qui l'accompagne annonce désormais la date du prélèvement et la référence du mandat : le contributeur sait quand son compte sera débité sans avoir à ouvrir le PDF.

## 24 novembre 2026

### Une page claire quand le contrat à signer a été annulé :changelog-tag{type="improvement"}

Si une souscription est annulée après l'envoi du contrat ou de l'avenant, le lien de signature n'affiche plus une erreur « introuvable » : le contributeur voit que le document a été annulé et qu'il n'a rien à faire.

## 20 novembre 2026

### Prélèvement calé sur l'échéance de la facture :changelog-tag{type="feature"}

Le délai de prélèvement se règle maintenant par rapport à l'échéance de la facture : « Prélever … jours après l'échéance de la facture », un nombre négatif prélevant avant. Avec des conditions « 30 jours fin de mois », vos contributeurs ne sont plus prélevés avant la date annoncée sur leur facture. Le prélèvement fonctionne aussi avec la facturation manuelle, et un exemple de dates s'affiche sous le champ.

### Factures en prélèvement : mention du prélèvement et repli sur le virement :changelog-tag{type="feature"}

Une facture réglée par prélèvement indique désormais le montant et la date du prélèvement, les 4 derniers chiffres du compte, la référence du mandat et votre identifiant créancier, comme l'exige la réglementation. Si le contributeur n'a pas encore de mandat au moment de la facturation, la contribution passe en virement plutôt que de n'être jamais prélevée, et un avertissement le signale dans la liste des contributions.

## 19 novembre 2026

### Export comptable des ventes vers Pennylane :changelog-tag{type="feature"}

Plus besoin de ressaisir vos ventes dans Pennylane chaque mois : Cascade génère le fichier d'import à partir de vos factures. Renseignez une fois vos comptes comptables et vos codes analytiques dans les réglages, choisissez un compte et un code budget sur vos modèles de souscription, puis téléchargez l'export depuis le nouvel écran « Exports ». Avant le téléchargement, Cascade signale les informations manquantes avec un lien pour les corriger : vous importez toujours un fichier complet.

### Prélèvement SEPA : le contributeur donne son IBAN en ligne :changelog-tag{type="feature"}

Pour une souscription réglée par prélèvement, l'e-mail de signature du contrat contient désormais un bouton « Renseigner mon IBAN ». Le contributeur enregistre son mandat SEPA sur une page sécurisée, sans créer de compte, et un seul mandat sert pour toutes ses souscriptions auprès de votre organisation.

### Prélèvement automatique des contributions :changelog-tag{type="feature"}

Plus besoin de courir après les virements : chaque matin, Cascade prélève les contributions arrivées à échéance sur le compte du contributeur, au profit de votre compte Stripe. Le paiement passe tout seul à « Payé » ou « Échoué », et un prélèvement n'est jamais débité deux fois. En cas d'échec, rien n'est reprélevé automatiquement : vous gardez la main.

### Adhésion sous conditions :changelog-tag{type="feature"}

Un nouveau mode d'adhésion, entre le contrat et l'adhésion simple : le contributeur lit et signe vos conditions, et son adhésion est effective aussitôt, sans contre-signature de votre côté. Vous rédigez les conditions comme un contrat, avec les mêmes variables entre crochets.

### Facture électronique : envoi et suivi :changelog-tag{type="feature"}

Une fois votre organisation connectée à SuperPDP, chaque nouvelle facture lui est transmise automatiquement, en plus de l'e-mail avec le PDF. Une pastille à côté du numéro de facture indique où elle en est (émise, reçue, mise à disposition…), et une facture restée non transmise peut être renvoyée en un clic.

### Contributions : la période de prestation à la place de la date :changelog-tag{type="improvement"}

La colonne « Date » de la liste des contributions devient « Période de prestation » : vous voyez d'un coup d'œil la période facturée (« Octobre 2026 », « Semaine du 16 novembre 2026 »), avec les dates exactes quand elle n'est pas complète.

### Annuler une souscription en adhésion simple :changelog-tag{type="fix"}

Vous pouvez désormais annuler une souscription en adhésion simple même si ses contributions sont déjà créées : celles encore en attente sont supprimées avec elle. Une contribution déjà facturée ou payée empêche l'annulation, pour préserver votre historique comptable.

### Facturation en masse : les informations manquantes sont signalées :changelog-tag{type="fix"}

Plus de factures qui ne partent jamais : une contribution à laquelle il manque une information pour être facturée ne peut plus être cochée, et une icône vous indique quoi compléter.

## 16 novembre 2026

### Facture électronique : connexion à SuperPDP :changelog-tag{type="feature"}

Votre organisation peut autoriser Cascade à émettre ses factures en son nom auprès de SuperPDP, la plateforme agréée retenue. Cascade prend en charge l'abonnement : vous n'avez rien à souscrire. Un bloc « Facture électronique » dans les réglages de la Cascade lance la connexion et indique où elle en est. La connexion vaut pour toutes les Cascades de l'organisation. Une fois l'entreprise vérifiée par SuperPDP, Cascade contrôle qu'il s'agit bien de la vôtre (même SIREN ou numéro BCE), puis suit l'état de la connexion toutes les heures.

## 8 novembre 2026

### Contributions : rechercher par contributeur ou par modèle :changelog-tag{type="fix"}

Dans la liste des contributions, vous pouvez désormais chercher tout ou partie du nom d'un contributeur ou d'un modèle de souscription. Quand une recherche ou un filtre ne donne rien, toutes les listes de l'application affichent maintenant « Aucun résultat » au lieu du bouton de création.

## 4 novembre 2026

### Modèles de souscription : désactiver le prorata :changelog-tag{type="feature"}

Une souscription qui commence ou se termine en cours de période voit sa première et sa dernière contribution calculées au prorata des jours. Certaines coopératives veulent au contraire que toute période entamée soit due en entier. Une case « Prorata » apparaît donc dans l'étape « Récurrence » des modèles récurrents. Décochée, elle rend chaque période due au montant plein, y compris celles d'un avenant. Elle est cochée par défaut : les modèles existants gardent le prorata, et changer l'option ne modifie aucune contribution déjà créée.

### E-mail d'avoir :changelog-tag{type="fix"}

Un avoir était envoyé avec l'e-mail d'une facture, qui contenait une phrase de règlement incomplète (« attend votre règlement pour le . »). Le contributeur reçoit désormais un e-mail « Nouvel avoir », qui joint l'avoir et précise qu'aucun règlement n'est attendu. L'e-mail des factures ne change pas.

## 24 octobre 2026

### Connexion du compte Stripe :changelog-tag{type="feature"}

Première étape vers le prélèvement automatique : votre organisation peut connecter son propre compte Stripe depuis les réglages de la Cascade. Un bloc « Compte Stripe » indique où en est l'inscription et permet de la reprendre à tout moment, sans jamais créer de second compte. Le compte vaut pour toutes les Cascades de l'organisation, et son état se met à jour tout seul. Rien n'est prélevé pour l'instant, et Cascade reste utilisable sans compte Stripe.

### Moyen de paiement par défaut :changelog-tag{type="feature"}

Chaque modèle de souscription a désormais un moyen de paiement par défaut : virement, prélèvement, carte bancaire, espèces ou chèque. Il est repris à la création de chaque souscription et peut ensuite être modifié sur sa fiche. Les contributions générées l'utilisent, au lieu d'un virement systématique. Les modèles existants restent en virement.

### Prélèvement : date et préavis :changelog-tag{type="feature"}

Pour un prélèvement, vous indiquez combien de jours avant la date de contribution prélever. La facturation automatique doit être activée, et il faut au moins 2 jours entre la facture et le prélèvement. Si ce préavis est inférieur à 14 jours, un avertissement rappelle de le mentionner dans vos contrats, avec la nouvelle variable « Préavis de prélèvement (jours) ». Si une facture part en retard, la date de prélèvement est repoussée pour que le contributeur garde au moins 2 jours de préavis.

Vous pouvez préparer vos modèles en prélèvement même si votre compte Stripe n'est pas encore opérationnel : un message vous le signale. Aucun prélèvement n'est encore exécuté.

## 22 octobre 2026

### Facturation automatique :changelog-tag{type="feature"}

Plus besoin d'envoyer chaque facture à la main. Sur un modèle de souscription, indiquez « Facturer automatiquement … jours avant la date de contribution » (de 0 à 365) : chaque matin à 6 h, les factures à émettre sont créées et envoyées par courriel aux contributeurs. Par exemple, avec 5 jours, la contribution du 1er mars est facturée le 24 février. Une contribution n'est jamais facturée deux fois, et un oubli est rattrapé au passage suivant.

À noter : les modèles existants restent en facturation manuelle, les avoirs restent à envoyer à la main, et le délai compte les jours calendaires, pas les jours ouvrés. Une contribution à laquelle il manque une adresse de facturation ou un SIRET est ignorée, sans avertissement pour l'instant.

## 13 octobre 2026

### Factures : un numéro qui indique le mois :changelog-tag{type="feature"}

Suite aux retours de la démo du 22 juillet, le numéro de facture contient désormais l'année et le mois. La numérotation repart à 1 au début de chaque mois, pour chaque Cascade : avec une numérotation continue, le mois n'aurait été qu'un décor. Par exemple, `PREFIXE-F-26100001` est la première facture d'octobre 2026. C'est admis légalement, puisque chaque série est identifiée par son préfixe (Cascade, année et mois). Les factures déjà émises gardent leur ancien numéro : un numéro de facture ne se modifie jamais.

### Avoirs : facturer dans le bon ordre :changelog-tag{type="feature"}

Suite aux retours de la démo du 22 juillet, on ne facture plus un avoir avant la contribution qu'il corrige : un avoir lié à une contribution ne peut être facturé qu'une fois cette contribution facturée. Dans la liste des contributions, une icône à côté du montant de l'avoir rappelle la contribution qu'il corrige, et une infobulle explique ce qu'il faut faire quand elle n'est pas encore facturée. Un avoir saisi sans contribution d'origine peut, lui, être facturé librement, pour ne pas rester bloqué définitivement. Ces règles s'appliquent aussi à la facturation en masse.

### Contributions payées avant d'être facturées :changelog-tag{type="feature"}

Une contribution réglée avant l'émission de sa facture peut désormais être facturée ensuite : un paiement reçu en avance ne doit pas empêcher d'émettre la facture. Auparavant, certains de ces cas étaient bloqués à tort.

### Contributions : une liste centrée sur la période utile :changelog-tag{type="feature"}

Par défaut, la liste n'affiche que les contributions allant d'un mois avant à un mois après aujourd'hui. La période se modifie dans un calendrier, et « Effacer » retire toute restriction. Quand vous saisissez une recherche, cette période est ignorée, et le lien « Contributions » d'une souscription affiche tout l'historique de cette souscription : dans ces deux cas, vous cherchez quelque chose de précis que la période par défaut ne doit pas vous masquer. Un ancien numéro de facture reste ainsi toujours retrouvable.

### Contributions : une liste plus lisible :changelog-tag{type="improvement"}

Le mode de paiement et le type de création (automatique ou manuelle) s'affichent sous forme d'icônes, pour gagner de la largeur, avec leur libellé au survol. Le montant HT est aligné à droite, seul le nom du contributeur est cliquable (le nom du modèle apparaît dessous), et la date d'une facture s'affiche sous son numéro.

### Invitations : plus de doublons :changelog-tag{type="feature"}

Il était possible d'inviter deux fois le même contributeur sur le même modèle de souscription, sans aucun avertissement. Ce n'est plus possible, que ce soit à l'unité ou en masse. Le message « Le contributeur existe déjà sur ce mode de contribution » s'affiche s'il a déjà une souscription active ou en attente de signature. En revanche, un contributeur dont la souscription est terminée peut être invité de nouveau. Dans une invitation en masse, un courriel qui apparaît plusieurs fois dans le fichier est signalé, car deux lignes identiques créeraient le doublon que cette règle veut éviter.

### Avenants : pas de date d'effet dans le passé :changelog-tag{type="feature"}

Lors de la modification d'une souscription déjà signée par le contributeur, la liste des dates d'effet pouvait proposer, et l'application accepter, une date antérieure à la version modifiée. La date d'effet ne peut désormais plus être antérieure à la version actuelle (elle peut rester identique, pour ne changer que le montant), et la liste ne propose que des dates valides. Tant que le contributeur n'a pas signé, la souscription se modifie encore librement : il n'y a pas encore d'avenant à protéger.

### Modèles de souscription : plus d'erreur sur un avenant vide :changelog-tag{type="fix"}

Enregistrer un modèle dont l'avenant est vide provoquait une erreur : c'est corrigé. À noter : pour modifier une souscription déjà signée, le modèle doit contenir un avenant (un en-tête, un pied de page ou au moins un paragraphe). Sinon, un message vous invite à en définir un : un avenant vide n'aurait rien à faire signer.

## 16 septembre 2026

### Organisations :changelog-tag{type="fix"}

Quand un contributeur est invité, Cascade crée automatiquement un nom d'organisation pour lui. Le contributeur peut désormais corriger ce nom lui-même s'il ne lui convient pas.

## 15 septembre 2026

### Paiements :changelog-tag{type="fix"}

Un paiement enregistré manuellement ne peut plus dépasser le solde restant dû sur la contribution.

## 9 septembre 2026

### Factures :changelog-tag{type="feature"}

La date d'une facture est désormais celle de sa création, et non plus celle de la contribution concernée.

## 4 septembre 2026

### Invitations :changelog-tag{type="fix"}

Un bouton « Renvoyer l'invitation » est disponible pour les contrats qui attendent encore une signature.

### Contributions manuelles :changelog-tag{type="fix"}

Un paiement en attente est créé dès la création de la contribution.

### Factures :changelog-tag{type="fix"}

La mention française sur les pénalités de retard n'apparaît plus sur les factures des émetteurs belges.

### Signature déléguée :changelog-tag{type="fix"}

Le formulaire de pré-signature rempli par le contributeur propose maintenant une liste de pays.

## 30 août 2026

### Organisations : toutes les informations légales au même endroit :changelog-tag{type="feature"}

La raison sociale, le SIRET ou numéro BCE, le numéro de TVA, l'IBAN et l'adresse sont regroupés dans une « Organisation », rattachée à la Cascade. Auparavant, ces informations étaient portées séparément par chaque Cascade et par chaque contributeur. C'est aussi l'appartenance à l'Organisation qui détermine désormais qui peut faire quoi : elle remplace les rôles propres à chaque Cascade. Les données existantes ont été reprises automatiquement.

### Formulaires :changelog-tag{type="feature"}

La création d'une Cascade et celle d'une souscription ont été repensées autour de l'Organisation. On peut réutiliser un contributeur déjà connu, et le nom de son organisation s'affiche dans les écrans concernés.

### Factures et contrats :changelog-tag{type="feature"}

Les factures, les courriels de contrat et les PDF utilisent ces nouvelles informations.

## 25 août 2026

### Liste des souscriptions :changelog-tag{type="feature"}

Elle propose maintenant un lien vers les contributions de chaque souscription, une colonne « Montant » et un bouton « Signer ».

### Avenants :changelog-tag{type="feature"}

Les contributions déjà facturées sont conservées quand un avenant recrée les contributions à venir.

### Contrats :changelog-tag{type="feature"}

Le courriel « contrat en cours de signature » n'est envoyé que lorsqu'aucun document n'est demandé au contributeur.

### Fichiers :changelog-tag{type="feature"}

Un fichier déposé ne se retire plus qu'avec la croix prévue à cet effet, et non plus en cliquant par erreur sur le champ.

## 21 août 2026

### Paiements des contributions :changelog-tag{type="feature"}

Le statut d'une contribution (payée, en attente, etc.) est maintenant calculé à partir de ses paiements réels, ce qui n'était pas le cas auparavant. Un gérant peut enregistrer un paiement dans le tableau des contributions. Si le montant reçu dépasse ce qui était dû, le trop-perçu génère automatiquement une nouvelle contribution.

### Historique des versions :changelog-tag{type="feature"}

Une version d'une souscription peut être annulée ou modifiée depuis l'historique, tant que le contrat n'est pas entièrement signé.

## 20 août 2026

### Historique des versions :changelog-tag{type="feature"}

Une fenêtre liste les changements et le contrat de chaque version d'une souscription, pour comprendre ce qui a évolué et quand.

### Avenants :changelog-tag{type="feature"}

Un avenant peut être validé sans passer par la signature électronique.

### Mon compte :changelog-tag{type="feature"}

Une nouvelle page de réglages permet de modifier son profil, son mot de passe et le thème de l'interface (clair ou sombre).

## 17 août 2026

### Nouvelle interface :changelog-tag{type="feature"}

L'application passe entièrement sur la nouvelle interface, avec une nouvelle page de connexion. Elle est désormais servie à la racine du site, et les anciennes adresses redirigent automatiquement vers les nouvelles. Seul le panneau d'administration reste inchangé.

## 16 août 2026

### Cascades :changelog-tag{type="feature"}

Il est possible de créer une Cascade, de modifier ses réglages (le logo est conservé si vous ne le changez pas) et de passer d'une Cascade à l'autre depuis le tableau de bord. Le préfixe des factures est proposé automatiquement à partir du nom.

### IBAN :changelog-tag{type="feature"}

L'IBAN est vérifié selon les règles de chaque pays, avec un message d'erreur clair en cas de problème.

### Belgique :changelog-tag{type="feature"}

Le numéro BCE est pris en charge pour les Cascades et les contributeurs. Les champs IBAN, SIRET ou BCE et TVA sont saisis avec un format guidé.

## 15 août 2026

### Invitation en masse :changelog-tag{type="feature"}

Vous pouvez inviter plusieurs contributeurs d'un coup à partir d'un fichier Excel : un modèle est fourni, les lignes sont vérifiées avant l'envoi, puis les invitations partent en arrière-plan. La liste des souscriptions se met à jour une fois l'envoi terminé.

### Annulation :changelog-tag{type="feature"}

Une souscription peut être annulée depuis la nouvelle interface.

## 8 août 2026

### Souscriptions :changelog-tag{type="feature"}

Les pages de liste et de modification sont disponibles dans la nouvelle interface. Pour créer un avenant, un aperçu montre clairement les différences avec la version précédente.

### Documents du contributeur :changelog-tag{type="feature"}

Le gérant peut valider ou rejeter les documents déposés par le contributeur.

## 6 août 2026

### Création d'une souscription :changelog-tag{type="feature"}

Un parcours guidé permet de créer un contributeur puis de l'inviter.

### Signature du contrat :changelog-tag{type="feature"}

Le contributeur dispose d'une page pour lire son contrat, le signer et déposer ses documents. Il remplit lui-même les champs que le gérant lui a délégués. Le lien de signature expire 10 jours après la date de début.

## 3 août 2026

### Modèles de souscription :changelog-tag{type="feature"}

Liste, création pas à pas et modification sont disponibles dans la nouvelle interface.

### Éditeur de contrat :changelog-tag{type="feature"}

Il propose des barres d'outils, des commandes rapides en tapant `/`, et l'insertion ou la création de champs personnalisés en tapant `[`.

### Contributions :changelog-tag{type="feature"}

Le formulaire de création a été repensé, avec une recherche pour choisir la souscription et un champ de date plus tolérant.

## 7 juillet 2026

### Une nouvelle interface :changelog-tag{type="feature"}

Lancement de la refonte complète de l'interface de l'application. Elle démarre par les contributions : liste avec facturation groupée, création d'une contribution et création d'avoirs. Les en-têtes et pieds de tableau restent visibles quand on fait défiler la page.

## 30 juin 2026

### Souscriptions :changelog-tag{type="feature"}

Nouveau type « Permanent », pour les souscriptions à paiement unique et sans limite de durée.

## 25 juin 2026

### Factures et avoirs :changelog-tag{type="feature"}

Cascade peut maintenant générer les factures à partir des contributions, ainsi que les avoirs. Chaque facture est un PDF dont le numéro est construit sur le préfixe de la Cascade, et les informations de facturation sont figées au moment de l'émission.

### Envoi :changelog-tag{type="feature"}

La facture est envoyée par courriel au contributeur, et un lien permet de l'ouvrir depuis la liste des contributions.

### Contributions :changelog-tag{type="feature"}

On peut filtrer la liste selon le statut de facturation et rechercher une contribution par numéro de facture.

## 24 juin 2026

### Contributions manuelles :changelog-tag{type="feature"}

Vous pouvez créer une contribution à la main, en plus de celles générées automatiquement. Le montant TTC est masqué quand la TVA est nulle.

### Courriels :changelog-tag{type="feature"}

Les courriels envoyés par Cascade ont été refaits, avec un modèle dédié pour chaque type de message.

## 2 avril 2026

### Documents du contributeur :changelog-tag{type="feature"}

Ils apparaissent sur la page de modification de la souscription, avec le motif du rejet quand un document est refusé, et un bouton pour les télécharger.

### TVA :changelog-tag{type="feature"}

Le numéro de TVA devient facultatif.

## 12 mars 2026

### Contrats :changelog-tag{type="fix"}

Le logo qui manquait sur certains contrats est corrigé. Les avenants ont maintenant leur propre courriel, et une souscription peut avoir un montant de 0.

## 14 février 2026

### Souscriptions :changelog-tag{type="feature"}

Les différentes versions d'une même souscription sont regroupées, avec un historique plus clair. Il n'est plus possible de modifier une version périmée.

### Contributions automatiques :changelog-tag{type="feature"}

Cascade crée automatiquement les contributions à partir de la souscription, sans doublon. Pour une souscription sans date de fin, elles se renouvellent d'elles-mêmes. La liste des contributions est aussi disponible.

## 28 décembre 2025

### Avenants :changelog-tag{type="feature"}

Des options permettent de choisir la date de début de l'avenant.

### Contrats :changelog-tag{type="feature"}

La section des annexes est masquée quand elle est vide, et aucun contrat n'est généré tant que toutes les signatures ne sont pas réunies.

## 11 décembre 2025

### Facturation :changelog-tag{type="feature"}

Elle se lance depuis la liste des contributions. Le préfixe de la Cascade et le nom de la société peuvent être insérés dans le contrat.

### Administration :changelog-tag{type="feature"}

Les administrateurs peuvent se connecter en tant qu'un utilisateur, par exemple pour l'aider, et consulter sa dernière activité.

## 9 décembre 2025

### Vocabulaire :changelog-tag{type="improvement"}

Les termes sont alignés sur le glossaire du domaine : ce qui s'appelait « contribution » devient une « souscription », et les « transactions » deviennent des « contributions ». Les contributions sont masquées en production le temps de leur finalisation.

## 27 novembre 2025

### Souscriptions :changelog-tag{type="feature"}

Il est possible de créer une souscription sans contrat, ainsi qu'une contribution ponctuelle.

### Contributions à venir :changelog-tag{type="feature"}

Elles peuvent être créées manuellement (29 novembre) ou automatiquement (2 décembre).

### Contrats :changelog-tag{type="feature"}

La mention « Avenant » apparaît sur les avenants, un message d'invitation peut être ajouté au premier courriel, et la date de début est fixée au 1er du mois.

## 7 novembre 2025

### Contrats :changelog-tag{type="feature"}

Le numéro de contrat est généré automatiquement, l'envoi des courriels de contrat est corrigé, et un nouvel avenant est créé après chaque mise à jour.

## 5 octobre 2025

### Modèles de contribution :changelog-tag{type="feature"}

Ils se créent pas à pas, avec un formulaire d'avenant, et peuvent être modifiés ou supprimés. L'éditeur de contrat permet d'insérer des champs personnalisés.

## 14 mai 2025

### Courriels :changelog-tag{type="feature"}

Un courriel est envoyé à chaque étape du contrat, et les annexes sont fusionnées avec le PDF du contrat.

## 13 avril 2025

### Contrats :changelog-tag{type="feature"}

Un contrat peut être créé, puis généré en PDF.

### Signature :changelog-tag{type="feature"}

Le contrat se signe en ligne, avec des écrans d'attente entre chaque étape. Le gérant valide les documents du contributeur, puis signe à son tour en tant qu'auteur.

## 20 mars 2025

### Contributeurs :changelog-tag{type="feature"}

Les champs manquants dans leur fiche sont ajoutés, et l'éditeur de contrat est agrandi pour être plus confortable.

## 2 février 2025

### Contributeurs :changelog-tag{type="feature"}

Il est possible de créer un contributeur et d'obtenir un aperçu de son contrat.

## 23 janvier 2025

### Modes de contribution :changelog-tag{type="feature"}

Un formulaire et une liste permettent de les gérer, avec une désignation de facture obligatoire. La création d'une Cascade donne de meilleurs retours à l'utilisateur.

## 18 novembre 2024

### Cascade :changelog-tag{type="feature"}

Chaque Cascade devient un espace de travail : on peut la créer, la modifier, et l'on est redirigé au bon endroit après la mise à jour.

## 12 novembre 2024

### Administration :changelog-tag{type="feature"}

Premier panneau d'administration, création d'utilisateurs et page de connexion personnalisée.

## 3 novembre 2024

### Lancement :changelog-tag{type="feature"}

Début du projet.

::
