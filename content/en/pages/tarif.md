---
title: "Pricing: €200 a year plus 1.2% of usage — Cascade"
description: "Pricing that belongs to the people who pay it: a membership fee, a capped usage contribution, and bank fees at actual cost."
---

::page-header
---
h1: "Cascade pricing"
backTo: /
backLabel: Back
---
::

::pricing
---
headline: Proposed pricing for 2027
title: "Pricing that belongs to the people who pay it."
description: "The organizations that use Cascade are its members. Every year, they vote together on the target to fund. Three rules, the same for everyone."
rules:
  - icon: i-lucide-users-round
    title: An annual membership
    price: "€200"
    unit: per year
    description: "To become a member of the association and take part in governing Cascade."
  - icon: i-lucide-percent
    title: A usage contribution
    price: "1.2%"
    unit: of the amount collected
    description: "This is a cap: the rate goes down for all members as soon as the voted target is covered."
  - icon: i-lucide-landmark
    title: Bank fees kept separate
    price: Actual cost
    description: "€0.35 per SEPA direct debit, 1.5% + €0.25 per card payment. Passed on with no markup."
formulaLabel: Annual cost for a member
formula: "€200 + 1.2% of the amount collected + bank fees"
note: "Amounts exclude tax. Members can also choose to contribute at a higher rate to support the project."
---
::

::pricing-simulator
---
headline: Simulator
title: "What would Cascade cost you?"
description: "Enter your amounts and see the cost right away, bank fees included."
labels:
  volume: Amount collected per year
  averagePayment: Average payment per contributor per month
  sepaShare: Share of payments by SEPA direct debit
  currentTitle: Your current solution
  currentHint: "Optional, to compare."
  currentRate: Rate
  currentFixed: Fixed yearly price
  hoursSaved: Time saved per contributor per month
  hoursUnit: h
  reset: Reset
  total: Your annual cost with Cascade
  ofVolume: of the amount collected
  membership: Membership
  contribution: "Usage contribution (1.2%)"
  bankFees: Bank fees
  current: Your current solution
  cheaper: "less per year with Cascade"
  dearer: "more per year with Cascade"
  same: The same cost with Cascade
  timeTitle: Admin time saved
  perMonth: per month
  timeHint: "Estimate for about {count} contributors, based on the time saved you enter."
note: "Amounts exclude tax, over a full year, with one payment per contributor per month. Your current solution's bank fees only count if you include them in its rate or fixed price."
---
::

::pricing-examples
---
headline: Examples
title: "Some rough figures."
description: "The cost based on the amount collected through Cascade over a year."
volumeLabel: Amount collected per year
contributionLabel: Membership + contribution
bankFeesLabel: Bank fees
totalLabel: Annual cost
examples:
  - volume: "€50,000"
    contribution: "€800"
    bankFees: "≈ €190"
    total: "≈ €1,000"
    rate: "1.98%"
  - volume: "€200,000"
    contribution: "€2,600"
    bankFees: "≈ €750"
    total: "≈ €3,400"
    rate: "1.68%"
  - volume: "€500,000"
    contribution: "€6,200"
    bankFees: "≈ €1,900"
    total: "≈ €8,100"
    rate: "1.62%"
  - volume: "€1,000,000"
    contribution: "€12,200"
    bankFees: "≈ €3,800"
    total: "≈ €16,000"
    rate: "1.60%"
note: "Assumptions: average payment of €150, 90% by SEPA direct debit and 10% by card. Amounts exclude tax."
---
::

::economic-model
---
headline: How the rate is set
title: "Revenue follows what the tool needs, not a profit target."
description: "The target to fund is spread over the amount collected by all members. The more of us there are, the lower the rate we need."
principles:
  - icon: i-lucide-vote
    title: A target voted by members
    description: "It is voted every year at the general assembly, based on the budget estimated by the technical team."
  - icon: i-lucide-hand-coins
    title: A contribution at cost
    description: "Contributions go towards covering that target. Cascade takes no margin."
  - icon: i-lucide-gauge
    title: A capped rate
    description: "The cap keeps the first members from carrying the whole effort alone. When the rate needed falls below it, it goes down for everyone."
---
::

::pricing-target
---
headline: 2027 target
title: "Once the target is reached, the rate goes down for everyone."
description: "The target covers a small team, its tools and a safety margin. When contributions exceed it, the surplus doesn't become profit: it lowers the rate."
targetLabel: "The target for 2027"
targetHint: "It is reached when members together collect about {volume} a year."
chartLabel: "The rate, based on the amount collected by all members"
upTo: "Up to {volume}"
volumes: [30000000, 40000000, 60000000]
note: "Calculated with a constant target and no other funding. The target is voted again every year."
---
::

::cta
---
title: Want a projection for your organization?
description: "We'll work it out together, with your amounts and payment methods."
ctaLabel: Book a call
---
::
