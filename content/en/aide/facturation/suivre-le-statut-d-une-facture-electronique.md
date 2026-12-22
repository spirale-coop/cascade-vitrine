---
title: "Track the status of an e-invoice"
module: "Invoicing"
moduleSlug: facturation
order: 5
actors: ["Manager"]
enBref: "See where an invoice sent electronically stands, or declared to the authorities when its customer is a private individual or a foreign company, thanks to the badge next to its number, and resend it when sending failed for a reason unrelated to the invoice itself."
where: "Contributions › (the contribution) › N° facture (Invoice no.) › status badge"
status: review
needs: ["facturer-des-contributions", "modifier-les-reglages-de-la-cascade"]
glossary: ["avoir", "contribution", "facture", "organisation"]
video: ""
videoStatus: none
---

## Before you start

- Your organization must be connected to SuperPDP, the service through which Cascade sends invoices to the approved platform, and its state must be **Opérationnel** (Operational). See [Edit the Cascade settings (legal identity, IBAN, VAT, address, logo, prefix)](/en/aide/cascade-et-organisation/modifier-les-reglages-de-la-cascade). For now, this connection is not open in production: as long as no organization is connected, no badge appears.
- For invoices to private individuals and to companies in another country to be declared (see step 2), a French organization that charges VAT chooses its **Régime de déclaration de TVA** (VAT reporting regime) in the Cascade settings, next to its VAT status. An organization exempt from VAT has nothing to fill in.
- Only invoices issued *after* the connection are sent: connecting the organization does not send any invoice already created. See [Invoice contributions (one or several at a time)](/en/aide/facturation/facturer-des-contributions) and [Invoice automatically](/en/aide/facturation/facturer-automatiquement).

## Steps

### 1. Open the list of contributions

In the menu, go to **Contributions**. For each invoiced contribution, the **N° facture** (Invoice no.) column shows the invoice number (a link to its PDF), its date and, next to the date, a small badge when the invoice is being tracked. See [View and filter contributions](/en/aide/contributions/consulter-et-filtrer-les-contributions).

![The contributions list: Invoice no. column, with the badges next to the date](/aide/suivre-le-statut-d-une-facture-electronique/suivre-statut-facture-01-liste.png)

### 2. Spot the badge

The badge is an icon alone, whose colour shows the situation:

- **Grey** (send arrow): the invoice is on its way (submitted, issued, received by the platform).
- **Green** (check mark): the invoice has reached the recipient or has been processed (made available, taken in charge, approved, paid…).
- **Green** (building): **E-reporting**. The invoice was transmitted to SuperPDP to be declared to the authorities, because its customer is a private individual or a company in another country: the customer received nothing electronically and receives the PDF by email, as before. This badge replaces the transmission badges; if the declaration fails, you see the usual red badge.
- **Orange** (triangle): the invoice is **En litige** (Disputed) or **Suspendue** (Suspended).
- **Red** (cross): the invoice was rejected, refused or deemed inadmissible.
- **Orange** (document): **PDF uniquement** (PDF only), the invoice was not sent electronically (see step 5).
- **Red** (exclamation mark): **Anomalie** (Error) (see step 5).

With no badge, the invoice is not tracked: sending is still in progress, or the invoice was not sent to the platform (organization not connected at the time).

### 3. Hover over the badge

The tooltip gives the status name in bold, its meaning in one sentence, then, when they exist, the status date and the reason given by the platform.

![Tooltip of a « PDF uniquement » (PDF only) badge: status, meaning and reasons](/aide/suivre-le-statut-d-une-facture-electronique/suivre-statut-facture-03-infobulle-pdf-uniquement.png)

### 4. Read the status

For an organization in France, an invoice usually follows this path: **Déposée (validée)** (Submitted (validated)), **Émise par la plateforme** (Issued by the platform), **Reçue par la plateforme** (Received by the platform), then **Mise à disposition** (Made available). The recipient can then move it forward: **Prise en charge** (Taken in charge), **Approuvée** (Approved), **Approuvée partiellement** (Partially approved), **En litige** (Disputed), **Suspendue** (Suspended), **Complétée** (Completed), **Refusée** (Refused), **Paiement transmis** (Payment sent), **Encaissée** (Collected). **Rejetée** (Rejected) or **Irrecevable** (Inadmissible) indicate a refusal by the platform.

For an organization in Belgium, the statuses are those of the Peppol network: **Téléversée** (Uploaded), **Validée** (Validated), **Transmise** (Transmitted), **Accusé de réception** (Acknowledged), **Acceptée** (Accepted), or **Invalide** (Invalid) and **Rejetée** (Rejected) in case of refusal.

The badge only shows the most recent status, with no history.

To find the declared invoices, open the list's **Facture électronique** (E-invoice) filter and choose **E-reporting**.

### 5. Understand « PDF uniquement » and « Anomalie »

**PDF uniquement** (PDF only): the contributor did receive the PDF by email, but the invoice is not transmitted to the platform. The tooltip gives the reasons, for example:

- the invoice is at 0 % VAT without an exemption reason, or the seller has no VAT number;
- the customer is a private individual (or a company without a company number) and the invoice does not carry their email address;
- the Cascade does not yet have a VAT reporting regime in its settings: the invoice to private individuals or abroad is waiting;
- the invoice has no invoice description, or the Cascade has no invoice prefix set;
- the seller is not connected to SuperPDP, or the seller or buyer cannot be found in the company directory;
- the platform refused the buyer's address;
- it is a credit note whose original invoice was not transmitted, or an invoice cancelled by a credit note before it was sent.

When the reason comes from a piece of data on the invoice (VAT number, invoice description, customer's email…), the tooltip adds **Pour corriger : émettre un avoir puis une nouvelle facture** (To fix: issue a credit note, then a new invoice): an issued invoice never changes.

**Anomalie** (Error): sending failed for a reason Cascade cannot handle (unexpected refusal, SuperPDP unreachable after several attempts…). The tooltip does not give the cause, which the team reads on its side.

### 6. Resend the invoice if possible

When a new attempt can succeed, a second, blue badge, **Renvoi possible** (Resend possible), appears next to the first one. This is the case for an error, a seller not connected, a VAT reporting regime not filled in, a seller or buyer not found in the directory, or a buyer address refused by the platform (it is then recalculated on the new attempt).

![Blue « Renvoi possible » (Resend possible) badge next to the « PDF uniquement » (PDF only) badge](/aide/suivre-le-statut-d-une-facture-electronique/suivre-statut-facture-06a-renvoi-possible.png)

- For one invoice: click the **⋮** menu at the end of the row, then **Renvoyer à la Plateforme Agréée (PA)** (Resend to the approved platform).
- For several: tick the rows, then click **Renvoyer à la Plateforme Agréée (PA)**, followed in brackets by the number of invoices concerned. Invoices that cannot be resent are ignored.

![The row's ⋮ menu with the « Renvoyer à la Plateforme Agréée (PA) » (Resend to the approved platform) action](/aide/suivre-le-statut-d-une-facture-electronique/suivre-statut-facture-06b-menu-renvoyer.png)

A message confirms: **1 facture sera renvoyée à la plateforme** (1 invoice will be resent to the platform), or **N factures seront renvoyées à la plateforme** (N invoices will be resent to the platform). If nothing can be resent: **Aucune facture à renvoyer** (No invoice to resend).

![Confirmation message « 1 facture sera renvoyée à la plateforme » (1 invoice will be resent to the platform)](/aide/suivre-le-statut-d-une-facture-electronique/suivre-statut-facture-06c-confirmation-renvoi.png)

## What happens next?

- **Update**: Cascade checks the status of each sent invoice throughout the day, as long as the organization is operational (see [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour)). Reload the list to see a new status.
- **After a resend**: the invoice is put back in the queue, then tracked like the others. If the block persists, it goes back to **PDF uniquement** (PDF only) or **Anomalie** (Error).
- **After choosing the VAT reporting regime**: invoices left in **PDF uniquement** (PDF only) for lack of a regime go out by themselves as soon as you save the setting, without you resending them.
- **After a reconnection**: invoices left in « PDF uniquement » because the seller was not connected are resent automatically. Errors and addresses not found are not.
- Cascade sends no email or notification when a status changes or a sending fails.

## Good to know

- The contributor always receives the PDF by email, whatever happens to the electronic sending. See [Email the invoice to the contributor](/en/aide/facturation/envoyer-la-facture-par-e-mail).
- There is no catch-up: an invoice created before the organization was connected is never sent to the platform. The same goes for invoices to private individuals and abroad issued before Cascade declared them, except those that were waiting for a reconnection or for the regime to be chosen.
- A customer without a company number is considered a private individual, whatever their country.
- A declared invoice stays displayed as **E-reporting**: a later rejection by the authorities is not reported back in Cascade.
- An invoice refused because of a piece of data it contains cannot be resent: issue a credit note, then a new invoice.
- As soon as a credit note exists on an invoice that was not transmitted, it can no longer be resent.
- If the organization is disconnected from SuperPDP, status tracking stops until it is reconnected.

## Frequently asked questions

::accordion
:::accordion-item{label="Why doesn't my invoice have a badge?"}
Sending may still be in progress: reload the list in a few moments. Otherwise, it was issued while the organization was not connected to SuperPDP, or before it was connected: it is then never sent to the platform.
:::
:::accordion-item{label="Did the contributor receive their invoice?"}
Yes: the PDF goes out by email in all cases. The badge only concerns sending to the approved platform.
:::
:::accordion-item{label="My invoice is « PDF uniquement » and resending is not offered."}
The reason comes from the invoice's frozen data. Issue a credit note, then a new invoice with the correct information.
:::
::
