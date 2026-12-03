---
title: "Features: contracts, invoicing, payments — Cascade"
description: "Contracts, contributions, invoicing, payments and oversight: the full breakdown of Cascade's modules and what becomes automated over time."
---

::page-header
---
h1: "Cascade features"
backTo: /
backLabel: Back
---
::

::feature-catalog
---
availableHeadline: Available today
inProgressHeadline: In progress
comingSoonHeadline: Coming soon
lots:
  - icon: i-lucide-layout-template
    title: Subscription models
    description: Define once the rules that will apply to every subscription derived from them.
    mockup: subscription-model
    features:
      - 'Recurrence: one-off (by the day or by the hour), monthly or permanent with no end date (weekly, quarterly and annual cycles coming soon)'
      - Amount set by the manager for each subscription, or in the model (price excl. VAT, or free)
      - Invoice sent by email (plain email notification coming soon)
      - Membership by contract, by agreeing to terms or simple, with a contract and amendment template
      - Tax receipt sent automatically once the donation is paid
    automation: A single model, applied automatically to every new subscription. Define as many different models as you need.
  - icon: i-lucide-file-signature
    title: Subscription & invitation
    description: Invite your subscribers from one of your models, following the rules you've configured.
    mockup: subscriptions
    features:
      - Subscription derived from a subscription model
      - Bulk invitation by importing an Excel file
      - Electronic signature and supporting documents collected at signature
      - Full version history
    automation: Bulk import to onboard large volumes of subscribers at once.
  - icon: i-lucide-file-check
    title: Contracting
    description: Generate the contract or terms and conditions arising from a subscription, and track their status through to signature.
    mockup: contracts
    features:
      - Contract generated from the subscription details, filled in by you or by the subscriber
      - 'Terms and conditions signed online instead of a contract: the contributor signs them alone, with no countersignature on your side'
      - 'Status tracking: invitation sent, to be signed by the contributor, documents to review, to countersign, signed'
      - Electronic signature
      - Signed contract archived and downloadable as PDF
    automation: "The contract is pre-filled from the model at subscription: you just review and send it."
  - icon: i-lucide-file-diff
    title: Amendments
    description: Detect changes on a subscription and generate the amendment to the affected contract.
    mockup: amendments
    features:
      - Automatic change detection (amount, dates, billing address…)
      - Amendment generation
      - Full version history
      - Notification to the contributor for signature
    automation: "Every change to a subscription under contract prepares the amendment, ready to review and send for signature. Coming soon: a change made from a subscription model will generate amendments in bulk."
  - icon: i-lucide-shield-check
    title: Documents to review
    description: Collect supporting documents at signature and track their review by the manager.
    mockup: documents
    features:
      - Requested documents configurable per subscription model
      - Documents collected at subscription signature
      - Accepted or rejected with reason by the manager
    automation: The contract waits until every required document is accepted before moving on to your countersignature.
  - icon: i-lucide-hand-coins
    title: Contributions
    description: Manage one-off or recurring contributions.
    mockup: contributions
    features:
      - Recurring contributions generated for each subscription, with correctly prorated amounts
      - SEPA direct debit triggered automatically on the due date
      - Manual contributions to handle special cases, without losing the subscription's context
      - Manual invoicing, one at a time or in bulk
      - Spotting and settling amount gaps after an amendment
    automation: A single operational cockpit for managing the collective's financial activity.
  - icon: i-lucide-receipt-text
    title: Invoicing
    description: Generate the invoices and credit notes arising from subscriptions and contributions, and track their status.
    mockup: invoices
    features:
      - Invoice generation from contributions
      - Credit note management
      - Legal numbering and full content (VAT, mandatory notices, IBAN…)
      - 'Statuses: to invoice, invoiced, partially paid, paid'
      - Accounting export ready for Pennylane (customer, revenue and VAT accounts, analytic codes)
    automation: Invoice issued and sent automatically before each due date, according to the lead time set in the model.
  - icon: i-lucide-line-chart
    title: Oversight
    description: Understand the collective's resources, contributions, and flows at a glance.
    mockup: pilotage
    status: in-progress
    features:
      - Dashboards by resource or occupant
      - Overview of contributions and payments
      - Data export
    automation: Automatic alerts on defined thresholds and periodic reports sent to the collective.
  - icon: i-lucide-credit-card
    title: Payments
    description: Track payments received, regardless of method, and match them to the corresponding invoices.
    mockup: payments
    status: in-progress
    features:
      - Automatic SEPA direct debit on the due date, into your Stripe account (available)
      - SEPA mandate signed online by the contributor, with no account needed (available)
      - 'Tracking by payment method (direct debit, bank transfer, card…)'
      - Invoice / payment reconciliation (coming soon)
      - Reminders in case of non-payment (coming soon)
    automation: Automatic payment reconciliation and scheduled reminders in case of late payment.
  - icon: i-lucide-box
    title: Resource booking
    description: Describe your rooms, desks and equipment, then let your occupants book them by the day or by the hour.
    mockup: resources
    status: in-progress
    features:
      - Resource types and their characteristics (floor, area, equipment…) (available)
      - Unlimited, exclusive or capacity-based availability (available)
      - Hourly time slots on one-off models (available)
      - Booking link for your occupants, open to authorized people only (coming soon)
      - No overlapping bookings on the same resource (coming soon)
    automation: Each booking becomes a subscription, with its resource and time slot, with no re-entry.
  - icon: i-lucide-plug
    title: API connections
    description: Sync accounting, payments, and e-invoicing with your existing tools.
    mockup: api-connections
    status: upcoming
    features:
      - Direct sync with accounting software (the Pennylane export is already available)
      - Payments synced with existing providers (direct debit through Stripe is already available)
      - E-invoicing compliant with regulatory requirements, through the approved platform SuperPDP (being activated)
    automation: Entries sync automatically with your existing tools, with no re-entry.
  - icon: i-lucide-heart-handshake
    title: Nonprofit mode
    description: Issue tax receipts, then collect online donations, tailored to nonprofit structures.
    mockup: nonprofit-mode
    status: in-progress
    features:
      - Automatic tax receipt generation (available)
      - Customizable public donation page (coming soon)
      - Donation and donor tracking (coming soon)
    automation: The numbered tax receipt is emailed automatically as soon as a contribution is fully paid.
  - icon: i-lucide-scale
    title: Regularization
    description: Provision costs whose real amount is only known after the fact, and regularize them automatically once the actual invoice arrives.
    mockup: fee-adjustments
    status: upcoming
    features:
      - Monthly provision split between contributors (e.g. pro rata to surface area)
      - Automatic regularization up or down once the real invoice is received
      - History of every provision and its regularization
    automation: As soon as a real invoice is entered, every provisioned contribution is automatically recalculated and regularized.
  - icon: i-lucide-network
    title: Federations and networks
    description: Connect the structures of a network (federation, committees, clubs), each with its own cascade, so that a single subscription feeds every membership fee.
    mockup: cross-entity
    status: upcoming
    features:
      - Network structures attached to the federation, each keeping its own cascade
      - 'Linked subscriptions: a license also creates the regional, departmental and club fees'
      - A single payment for the contributor, split between the structures
      - Each structure finds its share in its own contributions
    automation: A single subscription triggers the fees of the whole network, with no double entry.
  - icon: i-lucide-target
    title: Adaptive contribution
    description: Automatically adjust amounts charged to reach a collectively defined target, rather than a fixed rate set in advance.
    mockup: adaptive-target
    status: upcoming
    features:
      - Collective target defined by the group
      - Distribution automatically recalculated based on the number of contributors
      - Adjustable at any time, with no re-entry
    automation: Each contribution is automatically recalculated whenever a profile or the target changes.
  - icon: i-lucide-trending-up
    title: Rate indexation
    description: Automatically revalue amounts against a reference index, on a recurring schedule.
    mockup: indexation
    status: upcoming
    features:
      - Reference index configurable per subscription model (CPI, custom index…)
      - Automatic revaluation at the defined due date
      - History of every revision applied
    automation: Amounts are recalculated and applied automatically at each indexation due date, with no re-entry.
---
::

::cta
---
title: Do you manage a space or resources collectively?
description: Find out if Cascade can meet your needs.
ctaLabel: Book a call
---
::
