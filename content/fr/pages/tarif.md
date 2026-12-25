---
title: "Tarif : 200 € par an et 1,2 % à l'usage — Cascade"
description: "Un tarif qui appartient à celles et ceux qui le paient : une adhésion, une contribution à l'usage plafonnée et des frais bancaires au coût réel."
---

::page-header
---
h1: "Le tarif de Cascade"
backTo: /
backLabel: Retour
---
::

::pricing
---
headline: Tarif proposé pour 2027
title: "Un tarif qui appartient à celles et ceux qui le paient."
description: "Les organisations qui utilisent Cascade en sont membres. Chaque année, elles votent ensemble l'objectif à financer. Trois règles, les mêmes pour tout le monde."
rules:
  - icon: i-lucide-users-round
    title: Une adhésion annuelle
    price: "200 €"
    unit: par an
    description: "Pour devenir membre de l'association et participer à la gouvernance de Cascade."
  - icon: i-lucide-percent
    title: "Une contribution à l'usage"
    price: "1,2 %"
    unit: du montant encaissé
    description: "C'est un plafond : le taux baisse pour tous les membres dès que l'objectif voté est couvert."
  - icon: i-lucide-landmark
    title: Les frais bancaires à part
    price: Coût réel
    description: "0,35 € par prélèvement SEPA, 1,5 % + 0,25 € par paiement par carte. Refacturés sans marge."
formulaLabel: Coût annuel pour un membre
formula: "200 € + 1,2 % du montant encaissé + frais bancaires"
note: "Montants hors taxes. Chaque membre peut aussi choisir de contribuer à un taux supérieur pour soutenir le projet."
---
::

::pricing-simulator
---
headline: Simulateur
title: "Combien vous coûterait Cascade ?"
description: "Entrez vos montants : le coût se calcule tout de suite, frais bancaires compris."
labels:
  volume: Montant encaissé par an
  averagePayment: Paiement moyen par contributeur et par mois
  sepaShare: Part des paiements en prélèvement SEPA
  currentTitle: Votre solution actuelle
  currentHint: "Facultatif, pour comparer."
  currentRate: Taux
  currentFixed: Prix fixe par an
  hoursSaved: Temps gagné par contributeur et par mois
  hoursUnit: h
  reset: Réinitialiser
  total: Votre coût annuel avec Cascade
  ofVolume: du montant encaissé
  membership: Adhésion
  contribution: "Contribution à l'usage (1,2 %)"
  bankFees: Frais bancaires
  current: Votre solution actuelle
  cheaper: "de moins par an avec Cascade"
  dearer: "de plus par an avec Cascade"
  same: Le même coût avec Cascade
  timeTitle: Temps de gestion gagné
  perMonth: par mois
  timeHint: "Estimation pour environ {count} contributeurs, selon le temps gagné que vous indiquez."
note: "Montants hors taxes, sur une année pleine, avec un paiement par contributeur et par mois. Les frais bancaires de votre solution actuelle ne comptent que si vous les incluez dans son taux ou son prix fixe."
---
::

::pricing-examples
---
headline: Exemples
title: "Quelques ordres de grandeur."
description: "Le coût selon le montant encaissé via Cascade sur une année."
volumeLabel: Montant encaissé par an
contributionLabel: Adhésion + contribution
bankFeesLabel: Frais bancaires
totalLabel: Coût annuel
examples:
  - volume: "50 000 €"
    contribution: "800 €"
    bankFees: "≈ 190 €"
    total: "≈ 1 000 €"
    rate: "1,98 %"
  - volume: "200 000 €"
    contribution: "2 600 €"
    bankFees: "≈ 750 €"
    total: "≈ 3 400 €"
    rate: "1,68 %"
  - volume: "500 000 €"
    contribution: "6 200 €"
    bankFees: "≈ 1 900 €"
    total: "≈ 8 100 €"
    rate: "1,62 %"
  - volume: "1 000 000 €"
    contribution: "12 200 €"
    bankFees: "≈ 3 800 €"
    total: "≈ 16 000 €"
    rate: "1,60 %"
note: "Hypothèses : paiement moyen de 150 €, 90 % en prélèvement SEPA et 10 % par carte. Montants hors taxes."
---
::

::economic-model
---
headline: Comment le taux est fixé
title: "Les revenus suivent les besoins de l'outil, pas un objectif de profit."
description: "L'objectif à financer est réparti sur le montant encaissé par tous les membres. Plus nous sommes nombreux, moins le taux nécessaire est élevé."
principles:
  - icon: i-lucide-vote
    title: Un objectif voté par les membres
    description: "Il est voté chaque année en assemblée générale, à partir du budget estimé par l'équipe technique."
  - icon: i-lucide-hand-coins
    title: Une contribution à prix coûtant
    description: "Les contributions servent à couvrir cet objectif. Cascade ne prend pas de marge."
  - icon: i-lucide-gauge
    title: Un taux plafonné
    description: "Le plafond évite que les premiers membres portent seuls tout l'effort. Quand le taux nécessaire passe dessous, il baisse pour tout le monde."
---
::

::pricing-target
---
headline: Objectif 2027
title: "Une fois l'objectif atteint, le taux baisse pour tout le monde."
description: "L'objectif couvre une petite équipe, ses outils et une marge de sécurité. Quand les contributions le dépassent, le surplus ne devient pas un profit : il fait baisser le taux."
targetLabel: "L'objectif pour 2027"
targetHint: "Il est atteint quand les membres encaissent ensemble environ {volume} par an."
chartLabel: "Le taux, selon le montant encaissé par l'ensemble des membres"
upTo: "Jusqu'à {volume}"
volumes: [30000000, 40000000, 60000000]
note: "Calcul à objectif constant et sans autre financement. L'objectif est revoté chaque année."
---
::

::cta
---
title: Une projection pour votre organisation ?
description: "On la fait ensemble, avec vos montants et vos moyens de paiement."
ctaLabel: Réserver un échange
---
::
