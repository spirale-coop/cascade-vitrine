---
title: "What Cascade does every day"
module: "General"
moduleSlug: general
order: 1
actors: ["Manager"]
enBref: "Cascade creates the upcoming contributions, issues the invoices and carries out other automatic checks. This page sets out the times, the rules and the activation conditions of these runs."
where: "Automatic (no screen)"
status: review
needs: []
glossary: ["adresse-de-facturation", "avoir", "contrat", "contribution", "date-de-fin", "delai-avant-facturation", "delai-de-prelevement", "facture", "indice-officiel", "recurrent", "souscription"]
video: ""
videoStatus: none
---

> Reference page: the other pages link here rather than repeating the times and rules of the automatic runs.

## Before you start

- Nothing to do: these runs are automatic for all Cascades. Some only concern connected organizations or require a feature to be enabled.
- The times are the server's, in universal time (UTC): **5, 6 and 7 a.m. UTC** correspond to **6, 7 and 8 a.m. in Paris in winter**, and to **7, 8 and 9 a.m. in summer**. In what follows, the times given are UTC (4:30 and 5:30 a.m. UTC: 5:30 and 6:30 a.m. in Paris in winter).

## Every day

### 4:30 a.m. — Official indices are updated

Cascade reads the indices published by INSEE (IRL, ILC and ILAT) again and completes its table shared by all Cascades. This run takes place before the revisions run, which waits for the latest published value. See [Revise a subscription's amount every year](/en/aide/contributions/reviser-chaque-annee-le-montant).

### 5 a.m. — Upcoming contributions are created

This run concerns **recurring subscriptions with no end date**. For each one, Cascade creates the contributions for the upcoming periods, up to 2 years ahead: each day, the horizon therefore moves forward by one day.

- The first period is prorated if the subscription starts partway through a period (on the 15th of the month for a monthly recurrence, for example).
- A period that has already been invoiced is never recreated.
- A subscription with a contract has no contributions until the contract is signed by both parties.
- For each positive contribution, a payment is expected on its date, with the subscription's payment method.

The other subscriptions do not go through this morning run: all their contributions are created at once, when the subscription is created (simple membership) or as soon as the contract is signed by both parties:

- **Recurring with an end date**: all the periods up to the end date, the last one prorated.
- **One-time** and **Permanent**: a single contribution, on the subscription's start date.

See [Generate recurring contributions automatically](/en/aide/contributions/generer-automatiquement-les-contributions-recurrentes).

### 5:30 a.m. — Amount revisions are applied

This run concerns subscriptions whose model has revision enabled. For each revision whose letter sending day has arrived (the revision date, or the postponement date, minus the notice period), Cascade creates the new version of the subscription and sends the revision letter to the contributor. It also sends, once per scheduled date, the summary email of upcoming revisions, and resends the letters that could not go out. A revision missed one day is applied on the next run. This run follows the 5 a.m. one, so that the new versions start from the contributions already created. See [Revise a subscription's amount every year](/en/aide/contributions/reviser-chaque-annee-le-montant).

### 6 a.m. — Invoices that have come due are issued and sent

This run concerns contributions whose subscription model has the sending method **Facture** (Invoice) with automatic invoicing set up (**Facturer automatiquement … jours avant la date de contribution** (Invoice automatically … days before the contribution date)). A contribution is invoiced when:

- it is positive and does not have an invoice yet;
- its invoicing day (its date minus the model's number of days) is today or already past.

The invoice is dated today, its due date follows the model's payment terms, and it goes out immediately by email to the contributor. If your organization is connected to SuperPDP, it is also sent to the approved platform; the email goes out in every case. See [Invoice automatically](/en/aide/facturation/facturer-automatiquement) and [Email the invoice to the contributor](/en/aide/facturation/envoyer-la-facture-par-e-mail).

- **Catch-up**: a contribution whose invoicing day has already passed (subscription signed late, contribution created by hand, missed run) is invoiced on the next run.
- **Credit notes**: they are never invoiced automatically. Invoice them from the list: see [Invoice contributions (one or several at a time)](/en/aide/facturation/facturer-des-contributions).
- **Missing data**: a contribution is not invoiced if your organization's billing address or SIRET, the contributor's billing address, or the operation type is missing. It stays pending, without any message, and will be invoiced on the first run after the correction. See [Edit the Cascade settings (legal identity, IBAN, VAT, address, logo, prefix)](/en/aide/cascade-et-organisation/modifier-les-reglages-de-la-cascade).
- **SEPA direct debit or card**: the invoice serves as advance notice. If the planned debit date falls less than 2 days after the invoice, it is pushed back to 2 days after. Once automatic direct debit is enabled, the 7 a.m. run requests the eligible debits that have come due. See [Choose the default payment method and the direct debit lead time](/en/aide/modeles-de-souscription/choisir-le-moyen-de-paiement-par-defaut).

### 9 a.m. — Annual documents to renew get reminders

This run concerns supporting documents ticked **Annuelle** (Annual) whose subscription is ongoing. For each current document, Cascade sends the contributor an email 7 days before the expiry date, on the expiry day, then 7 days after, each one only once and grouped by subscription. A missed run only sends the latest stage reached. On the 1st of each month, at the same time, the organization's main user receives the summary of documents still overdue (at least 10 days after the expiry date). See [Renew a supporting document every year](/en/aide/modeles-de-souscription/renouveler-chaque-annee-une-piece-justificative).

### 6:30 a.m. — Debits left without a response are checked again

A debit sent to Stripe whose response never reached Cascade stays **En cours** (In progress). Every morning, Cascade asks Stripe about these debits and takes over the result found (paid or failed). This run takes place before the debits run, so that a debit that is simply late does not block its contribution for one more day. A debit without an identifier at Stripe is not checked again: it remains to be handled on the **Débits** (Debits) page. See [Collect payments through Stripe (SEPA direct debit or bank card)](/en/aide/paiements/encaisser-par-stripe).

### 7 a.m. — Direct debits and debits that have come due are requested

Once automatic direct debit is enabled, Cascade asks Stripe every morning for the eligible SEPA direct debits and card debits whose date has arrived or passed. The payment changes to **En cours** (In progress), then **Payé** (Paid) or **Échoué** (Failed) depending on the bank's response. Each method has its own toggle: card debit is disabled by default. As long as a method is not enabled, nothing goes out automatically through that method.

In particular, a payment is not debited if the contribution is not invoiced yet (or if the payment request has not been sent yet), is already paid or partially paid, if another debit is in progress or has failed, if the amount is below €0.50 or above the method's ceiling (€10,000 by SEPA, €999,999.99 by card), if the organization's Stripe account is not operational, if the contributor has never recorded a mandate or has no active mandate for this method, or if their card has expired.

After a failure, Cascade does not retry the debit by itself. It goes out again when the contributor records a new mandate or a new card, or when the manager restores the mandate: 2 days later at the earliest, on the date announced to the contributor. Otherwise, take over: schedule the debit with **Déclencher le prélèvement** (Trigger the direct debit) or record a payment. See [Choose the default payment method and the direct debit lead time](/en/aide/modeles-de-souscription/choisir-le-moyen-de-paiement-par-defaut).

### 9 a.m. — Cards expiring soon are flagged

Once card payment is enabled, Cascade notifies each contributor whose saved card expires by the end of next month, with an email inviting them to save a new one. The email only goes out once per expiry date: a missed run is caught up the next day. See [Collect payments through Stripe (SEPA direct debit or bank card)](/en/aide/paiements/encaisser-par-stripe).

### Every hour — The SuperPDP connection is checked again

For each organization connected to SuperPDP, Cascade checks the connection status again: a connection that is **En vérification** (Under verification) can change to **Opérationnel** (Operational); if SuperPDP withdraws access, it changes to **Déconnecté** (Disconnected). This feature is hidden in production as long as no organization is connected.

### Every 15 minutes — The status of e-invoices is updated

For connected and operational organizations, Cascade regularly refreshes the status of the invoices sent to the approved platform: filed, issued, received, made available, rejected, disputed… It is shown in the badge next to the **N° facture** (Invoice no.). This check repeats throughout the day, not just at a fixed daily time.

### During the night — Abandoned files are deleted

A file uploaded by a contributor but never sent with their signature (a supporting document, for example) is deleted at the midnight (UTC) cleanup that follows its 24 hours: it therefore disappears between 24 and 48 hours after it was uploaded. See [Define the supporting documents required](/en/aide/modeles-de-souscription/definir-les-documents-justificatifs-demandes).

## What happens next?

- The contributions created appear in **Contributions**, with the status **À facturer** (To invoice) (sending method Invoice) or **Nouvelle** (New).
- Invoiced contributions change to **Facturée** (Invoiced), with their invoice number in the **N° facture** (Invoice no.) column.

## Good to know

- There is no button to launch these runs by hand. To invoice right away, invoice from the contributions list.
- The 5 a.m. and 6 a.m. runs are in this order on purpose: a contribution created at 5 a.m. whose invoicing day has already arrived is invoiced at 6 a.m., the same morning. The debits run follows at 7 a.m., when it is enabled, after the 6:30 a.m. check.
- A signed amendment replaces the uninvoiced automatic contributions from its effective date; contributions that have already been invoiced and those created by hand are kept. See [Make an amendment](/en/aide/souscriptions/faire-un-avenant).
- An issued invoice is never modified, even if an amendment later changes the amount.

## Frequently asked questions

::accordion
:::accordion-item{label="I created a subscription this morning, why are its contributions already there?"}
A subscription's contributions are created as soon as it is created (simple membership) or as soon as its contract is signed. The 5 a.m. run only extends the horizon of recurring subscriptions with no end date.
:::
:::accordion-item{label="A contribution should have been invoiced this morning, but it is still À facturer (To invoice)."}
Check that the model has automatic invoicing, that the contribution is not a credit note, and that the billing addresses, the SIRET and the operation type are filled in. Once corrected, it will go out on the next run, or right away if you invoice it from the list.
:::
:::accordion-item{label="Why do my contributions stop in 2 years?"}
For a subscription with no end date, Cascade creates the contributions 2 years ahead and extends this horizon every morning: there will always be some for the next 2 years.
:::
::
