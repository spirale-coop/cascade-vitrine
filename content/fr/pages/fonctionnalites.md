---
title: "Fonctionnalités : contrats, facturation, paiements — Cascade"
description: "Contrats, contributions, facturation, paiements et pilotage : le détail des modules de Cascade et ce qui s'automatise progressivement."
---

::page-header
---
h1: "Les fonctionnalités de Cascade"
backTo: /
backLabel: Retour
---
::

::feature-catalog
---
availableHeadline: Disponible aujourd'hui
inProgressHeadline: En cours de développement
comingSoonHeadline: Bientôt disponible
lots:
  - icon: i-lucide-layout-template
    title: Modèles de souscription
    description: Définir une fois les règles qui s'appliqueront à toutes les souscriptions qui en découlent.
    mockup: subscription-model
    features:
      - 'Récurrence : ponctuelle (à la journée ou à l''heure), mensuelle ou permanente sans échéance (cycles hebdomadaire, trimestriel et annuel à venir)'
      - 'Montant par souscription ou tarif unique fixé dans le modèle (prix HT ou gratuit)'
      - Facture envoyée par e-mail (simple notification par e-mail à venir)
      - 'Signature d''un contrat, de conditions générales, ou adhésion sans signature, avec modèle de contrat et d''avenant'
      - Lien vers un type de ressources (salles, bureaux…) pour les réservations
      - Reçu fiscal envoyé automatiquement une fois le don payé
    automation: Un seul modèle, appliqué automatiquement à chaque nouvelle souscription. Définissez autant de modèles différents que vous souhaitez.
  - icon: i-lucide-file-signature
    title: Souscription & invitation
    description: Invitez vos souscripteurs à partir d'un de vos modèles, selon les règles que vous avez paramétrées.
    mockup: subscriptions
    features:
      - Souscription à partir d'un modèle de souscription
      - Invitation en masse par import d'un fichier Excel
      - Personnes autorisées à souscrire au nom d'un contributeur (adresses ou domaines)
      - Reste à encaisser et paiements incomplets de chaque souscription
      - Pages et documents du contributeur en français ou en espagnol
      - Signature électronique et pièces justificatives collectées à la signature
      - Historique complet des versions
    automation: Import en masse pour intégrer de gros volumes de souscripteurs d'un coup.
  - icon: i-lucide-file-check
    title: Contractualisation
    description: Générer le contrat ou les conditions générales qui découlent d'une souscription, et suivre leur statut jusqu'à la signature.
    mockup: contracts
    features:
      - Contrat généré à partir des informations de souscription remplies par vous ou par le souscripteur
      - 'Conditions générales à signer en ligne, à la place du contrat : le contributeur les signe seul, sans contre-signature de votre part'
      - 'Suivi des statuts : invitation envoyée, à signer par le contributeur, documents à valider, à contre-signer, signé'
      - Signature électronique
      - Contrat déjà signé sur papier ajouté sans signature électronique
      - Contrat signé archivé et téléchargeable en PDF
    automation: "Le contrat est prérempli depuis le modèle dès la souscription : il ne reste qu'à le relire et l'envoyer."
  - icon: i-lucide-file-diff
    title: Avenants
    description: Détecter les modifications sur une souscription et générer l'avenant au contrat concerné.
    mockup: amendments
    features:
      - Détection automatique des modifications (montant, dates, adresse de facturation…)
      - Génération de l'avenant
      - Historique de toutes les versions
      - Notification au contributeur pour signature
    automation: "Chaque modification d'une souscription sous contrat prépare l'avenant, à relire puis envoyer en signature. À venir : une modification depuis un modèle de souscription générera les avenants en masse."
  - icon: i-lucide-shield-check
    title: Documents à valider
    description: Collecter les pièces justificatives à la signature et suivre leur validation par le gestionnaire.
    mockup: documents
    features:
      - Pièces demandées configurables par modèle de souscription
      - Collecte des pièces à la signature de la souscription
      - Validation ou rejet motivé par le gestionnaire
    automation: Le contrat attend la validation de toutes les pièces requises avant de passer à votre contre-signature.
  - icon: i-lucide-hand-coins
    title: Contributions
    description: Gérer les contributions ponctuelles ou récurrentes.
    mockup: contributions
    features:
      - Contributions récurrentes générées pour chaque souscription, avec les bons montants proratisés
      - Prélèvement SEPA déclenché automatiquement à l'échéance
      - Ajout manuel d’une contribution pour gérer tous les cas particuliers en conservant le contexte de la souscription.
      - Lancement manuel de la facturation à l’unité ou en masse
      - Repérage et régularisation des écarts de montant après un avenant
      - 'Filtres et onglets de vues avec leur nombre : à facturer, paiements échoués, partiellement payées…'
    automation: Un cockpit opérationnel pour gérer l'activité financière du collectif.
  - icon: i-lucide-receipt-text
    title: Facturation
    description: Générer les factures et avoirs qui découlent des souscriptions et contributions, et suivre leur statut.
    mockup: invoices
    features:
      - Génération de factures depuis les contributions
      - Gestion des avoirs
      - Numérotation légale et contenu complet (TVA, forme juridique, mentions, IBAN…)
      - Factures et avoirs inaltérables une fois émis
      - 'Statuts : à facturer, facturée, partiellement payée, payée'
      - Export comptable pour Pennylane ou au format FEC (comptes clients, produits et TVA, codes analytiques)
      - Liste mensuelle des occupants en Excel, pour une facturation tenue dans un autre logiciel
    automation: Facture émise et envoyée automatiquement avant chaque échéance, selon le délai choisi dans le modèle.
  - icon: i-lucide-line-chart
    title: Pilotage
    description: Voir en un coup d'œil ce qui vous attend et où en est l'argent du mois.
    mockup: pilotage
    features:
      - 'À faire : contrats à envoyer ou à contre-signer, contributions à facturer, paiements échoués, mandats SEPA à renseigner…'
      - 'Contributions du mois : attendu, facturé, payé, reste à encaisser'
      - Souscriptions actives, à venir et celles qui se terminent dans les 30 jours
      - Alerte quand le compte Stripe ou les informations de facturation sont à compléter
    automation: Chaque carte « À faire » ouvre la liste déjà filtrée sur ce qu'elle compte.
  - icon: i-lucide-credit-card
    title: Paiements
    description: Suivre les paiements reçus, quel que soit le moyen, et les rattacher aux factures correspondantes.
    mockup: payments
    status: in-progress
    features:
      - Prélèvement SEPA automatique à l'échéance, sur votre compte Stripe (disponible)
      - Mandat SEPA signé en ligne par le contributeur, sans créer de compte (disponible)
      - 'Suivi par moyen de paiement (prélèvement, virement, carte…)'
      - Rapprochement facture / paiement (à venir)
      - Relances en cas d'impayé (à venir)
    automation: Rapprochement automatique des paiements et relances programmées en cas de retard.
  - icon: i-lucide-box
    title: Réservation des ressources
    description: Décrire vos salles, postes et équipements, puis les faire réserver par vos occupants, à la journée ou à l'heure.
    mockup: resources
    status: in-progress
    features:
      - Types de ressources et caractéristiques (étage, surface, équipements…), import par fichier CSV (disponible)
      - Disponibilité illimitée, exclusive ou avec une capacité (disponible)
      - Une ressource sur chaque souscription, à la journée ou à l'heure (disponible)
      - Réservations sans chevauchement sur une même ressource (disponible)
      - Lien de réservation en libre-service pour les personnes autorisées (à venir)
    automation: Chaque réservation devient une souscription, avec sa ressource et son créneau, sans ressaisie.
  - icon: i-lucide-plug
    title: Connexions API
    description: Synchroniser comptabilité, paiements et facturation électronique avec vos outils existants.
    mockup: api-connections
    status: upcoming
    features:
      - Synchronisation directe avec les logiciels comptables (les exports Pennylane et FEC sont déjà disponibles)
      - Paiements synchronisés avec les prestataires existants (le prélèvement via Stripe est déjà disponible)
      - Facturation électronique conforme aux obligations réglementaires, via SuperPDP ou Falco (en cours d'activation)
    automation: Les écritures se synchronisent automatiquement avec vos outils existants, sans ressaisie.
  - icon: i-lucide-heart-handshake
    title: Mode association
    description: Émettre des reçus fiscaux, puis collecter des dons en ligne, adaptés aux structures associatives.
    mockup: nonprofit-mode
    status: in-progress
    features:
      - Génération automatique des reçus fiscaux (disponible)
      - Page de don publique personnalisable (à venir)
      - Suivi des dons et des donateurs (à venir)
    automation: Le reçu fiscal numéroté part automatiquement par e-mail dès qu'une contribution est entièrement payée.
  - icon: i-lucide-scale
    title: Régulation
    description: Provisionner les frais dont le montant réel n'est connu qu'après coup, et les régulariser automatiquement à réception de la facture.
    mockup: fee-adjustments
    status: upcoming
    features:
      - Provision mensuelle répartie entre les contributeurs (par exemple au prorata de la surface)
      - Régularisation automatique à la hausse ou à la baisse à réception de la facture réelle
      - Historique de chaque provision et de sa régularisation
    automation: Dès qu'une facture réelle est renseignée, chaque contribution provisionnée est recalculée et régularisée automatiquement.
  - icon: i-lucide-network
    title: Fédérations et réseaux
    description: Relier les structures d'un réseau (fédération, comités, clubs), chacune avec sa cascade, pour qu'une seule souscription alimente toutes les cotisations.
    mockup: cross-entity
    status: upcoming
    features:
      - Structures du réseau rattachées à la fédération, chacune gardant sa propre cascade
      - 'Souscriptions liées : une licence crée aussi les cotisations régionale, départementale et du club'
      - Un seul paiement pour le contributeur, réparti entre les structures
      - Chaque structure retrouve sa part dans ses propres contributions
    automation: Une seule souscription déclenche les cotisations de tout le réseau, sans double saisie.
  - icon: i-lucide-target
    title: Contribution adaptative
    description: Ajuster automatiquement les montants prélevés pour atteindre un objectif défini collectivement, plutôt qu'un tarif figé décidé d'avance.
    mockup: adaptive-target
    status: upcoming
    features:
      - Objectif collectif défini par le collectif
      - Répartition recalculée automatiquement selon le nombre de contributeurs
      - Ajustement à tout moment, sans ressaisie
    automation: Chaque contribution se recalcule automatiquement dès qu'un profil ou l'objectif évolue.
  - icon: i-lucide-trending-up
    title: Indexation des tarifs
    description: Réévaluer automatiquement les montants selon un indice de référence, à échéance régulière.
    mockup: indexation
    status: upcoming
    features:
      - Indice de référence configurable par modèle de souscription (INSEE, ICC, indice personnalisé…)
      - Réévaluation automatique à l'échéance définie
      - Historique des révisions appliquées
    automation: Les montants sont recalculés et appliqués automatiquement à chaque échéance d'indexation, sans ressaisie.
---
::

::cta
---
title: Vous gérez un lieu ou des ressources collectivement ?
description: Découvrez si Cascade peut répondre à vos besoins.
ctaLabel: Réserver un échange
---
::
