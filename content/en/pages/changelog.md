---
title: Release notes — Cascade
description: "The log of improvements and fixes made to the Cascade application since the start of the project."
---

::page-header
---
headline: Changelog
title: Release notes
narrow: true
description: This document tracks the improvements and fixes made to the application.
---
::

::page-prose
## 10 December 2026

### Self-service subscription: a link to share :changelog-tag{type="feature"}

Your contributors can now subscribe to a free model on their own, without you inviting them. Turn on a permanent link on the model and share it: the person enters their e-mail address, receives a validation link, picks their organization, and their subscription starts straight away. Only addresses authorized by one of your contributing organizations can subscribe, and the "Subscription requests" screen lets you follow requests in progress.

### Annual tax receipt :changelog-tag{type="feature"}

For a monthly donation, no more sending twelve receipts a year: a recurring model can now issue a single annual tax receipt per donor. Sent from 10 January, it lists all of the year's payments.

## 9 December 2026

### Your organization's VAT status :changelog-tag{type="feature"}

VAT exemption threshold, exempt activity or charging VAT: set your status in the cascade settings. Your invoices then carry the right legal notice automatically, and e-invoicing takes it into account.

### Payment methods allowed per model :changelog-tag{type="feature"}

Each subscription model now states the payment methods it accepts, on top of its default method. Only those are offered on its subscriptions.

### Room booking: usage rules and the resource in contracts :changelog-tag{type="feature"}

For a resource type booked by the hour, set the slot step, the minimum and maximum duration and the opening hours: a slot outside these rules is refused. Your contracts can also mention the booked resource (title, area, floor…), with no field to fill in by hand.

### Direct debit without a mandate: the contribution stays on direct debit :changelog-tag{type="improvement"}

When a contributor has not yet signed their SEPA mandate at invoicing time, their contribution no longer switches to bank transfer. It will be debited once the mandate is signed, after an e-mail announcing the date; meanwhile, the contributions list shows "No active mandate".

### Contracts: entered values always shown as plain text :changelog-tag{type="security"}

Information inserted in a contract, whether entered by you or by the contributor, is now always shown exactly as typed, never interpreted as code.

### VAT rate change: expected payments recalculated :changelog-tag{type="fix"}

When a model's VAT rate changes, the expected amount of contributions not yet invoiced is recalculated straight away: debits and payments match the amount of the upcoming invoice.

### Editing a subscription that starts mid-period :changelog-tag{type="fix"}

A subscription that starts mid-month can be edited again without an error: its current effective date is kept.

## 8 December 2026

### Room booking: a resource on each subscription :changelog-tag{type="feature"}

A subscription model can now be linked to a resource type (meeting rooms, coworking desks…). Each subscription of that model then carries a resource, chosen at creation or given in a "Resource" column of the bulk invitation. The subscription keeps a copy of the resource's characteristics at the time it was chosen: changing them later does not change what was agreed. Switching resources can trigger an amendment. The subscription list gains a "Resource" column and filter, and a resource's page lists its subscriptions.

### No more double booking of the same resource :changelog-tag{type="feature"}

A subscription that would exceed its resource's availability is refused, with the list of conflicting subscriptions: one at a time for an exclusive resource, up to N at once for a capacity of N. Back-to-back slots (2–5 pm then 5–7 pm) are still accepted. The check also applies to bulk invitations and when you reduce a type's availability or a resource's capacity.

### Import resources from a CSV file :changelog-tag{type="feature"}

To open a venue, create all its rooms or offices at once: download the resource type's CSV template, fill it in and import it. Each row is checked before the import, and nothing is created while a row has an error. Up to 1,000 resources per file.

### People authorized to subscribe for a contributor :changelog-tag{type="feature"}

Each contributor can carry a list of email addresses or domains (`@example.com`) authorized to subscribe on its behalf, valid for all its subscriptions. It is filled in when creating the subscription, on its page, by the contributor on their signing page, or in a bulk invitation column. It will be used by the upcoming self-service booking link.

### Redesigned forms, menu and settings :changelog-tag{type="improvement"}

The subscription model, subscription and cascade settings forms share one layout: a fixed bar with the steps and the number of fields left to fill in, choice cards with examples, help bubbles, and a confirmation before leaving a modified form. Some labels change: "Per subscription", "Single price", "No signature" and "Terms" replace "Set by the manager", "Set in the model", "Simple membership" and "Membership by agreeing to terms". The country now comes first in an organization's or contributor's details. In the menu, switching cascades is easier to spot, "Documents to review" and "Contribution gaps" always show with their count, and "My cascade" becomes "Cascade settings", where accounting is now turned on with a switch.

## 7 December 2026

### "Occupant list" export :changelog-tag{type="feature"}

For a chosen month, the Exports screen produces an Excel file of each cascade's occupants (one tab per cascade): billing details, dates, amounts excl. and incl. VAT for the month and the previous month. A colour code flags arrivals, amount changes and departures. Useful while invoicing still happens in another tool.

## 6 December 2026

### Issued invoices and credit notes can no longer be altered :changelog-tag{type="security"}

An issued invoice or credit note can no longer be edited or deleted, as regulations require: a mistake is corrected with a credit note, then a new invoice. The PDF is frozen at issue, and a cascade's prefix can no longer change once it has invoiced.

### E-invoicing through Falco for Belgian organizations :changelog-tag{type="feature"}

A Belgian organization can send its e-invoices through Falco instead of SuperPDP, and also pass them to its Horus accounting. The recipient is looked up in the Peppol directory before sending. An "E-invoice" filter in the contribution list finds invoices that were rejected, left as PDF only or flagged as an anomaly, whatever the operator.

## 4 December 2026

### Accounting export in FEC format :changelog-tag{type="feature"}

The sales export offers the FEC format, read by most accounting software, next to the Pennylane file. It includes project and budget codes. Revenue and VAT account numbers must now start with at least 3 digits.

### Amount still to collect in the subscription list :changelog-tag{type="feature"}

Two sortable columns show, for each subscription, the amount still to collect excl. VAT on due contributions and the number of incomplete payments. The amount column switches to excl. VAT.

### Lists: filters, date shortcuts and view tabs :changelog-tag{type="feature"}

Filters are picked from a "Filter" menu and shown as chips that are easy to remove. Dates offer shortcuts (next 30 days, this month…). Contributions and subscriptions gain new filters and tabs with their count (To invoice, Failed payments, To countersign…). Each "To do" card on the dashboard opens the list on the matching tab.

## 3 December 2026

### Organizations based in Spain :changelog-tag{type="feature"}

Spain is offered wherever a country is chosen: Spanish NIF and VAT numbers checked, Spanish IBANs and Spanish legal forms. A Spanish organization invoices as PDF, without e-invoicing for now.

### Contributor pages and documents in Spanish :changelog-tag{type="feature"}

Each organization now has a language, French or Spanish. For an organization in Spanish, everything the contributor sees follows that language: signing and SEPA mandate pages, contracts, invoices, credit notes and emails. The manager's screens stay in French.

## 1 December 2026

### A dashboard for the cascade :changelog-tag{type="feature"}

The dashboard shows what is waiting for you (contracts to countersign, contributions to invoice, failed payments…), where the month's money stands (expected, invoiced, paid, still to collect) and the subscriptions ending within 30 days. An alert flags a Stripe account or billing details to complete.

### Contribution gaps :changelog-tag{type="feature"}

A new page lists contributions already invoiced or paid whose amount no longer matches the subscription, for example after a backdated amendment, with the cause of each gap. A button creates the contribution that settles it, or the credit note if it is negative.

### Always the same cascade at sign-in :changelog-tag{type="fix"}

A user attached to several cascades always lands on the oldest one, instead of one or the other at random.

## 30 November 2026

### Routing code for e-invoicing :changelog-tag{type="feature"}

A French company that receives its e-invoices on a specific department can give its routing code, picked from the directory's list. The manager enters it on the subscription, or the contributor does before signing. The invoice is then sent to that department, and the code appears on the PDF.

## 29 November 2026

### Several bookings by the same contributor on a one-off model :changelog-tag{type="feature"}

The same contributor can now have several subscriptions to a one-off model: two events in the month, two room bookings on different dates. Create them one by one or through bulk invitation, where the same address can appear on several rows. On a recurring or permanent model, a contributor who is already subscribed is still refused, as before.

## 28 November 2026

### Automatic invoicing: no past invoices on activation :changelog-tag{type="fix"}

Turning on "Invoice automatically … days before" on an existing model no longer invoices all its past contributions at once: only those dated from the day of activation onwards are invoiced automatically. Older ones are still invoiced by hand, as before.

## 27 November 2026

### Tax receipts for donations :changelog-tag{type="feature"}

Cascade now issues tax receipts to your donors. State in the cascade settings that your organization can issue them and enter its statutory purpose, then choose "Tax receipt" on your subscription models at 0% VAT. As soon as a contribution is fully paid, the numbered receipt is e-mailed to the donor with its PDF, and you find it in the contributions list. Available to organizations based in France.

### Resources: describe your rooms and equipment :changelog-tag{type="feature"}

A first step towards room booking: the new "Resources" menu entry lets you describe your resource types (meeting rooms, coworking desks…) and their characteristics (floor, surface area, equipment…). For each type, choose its availability: unlimited, exclusive or with a capacity (one room for 12 people, another for 40). Types and resources can be archived and restored at any time.

### Hourly slots on one-off models :changelog-tag{type="feature"}

A one-off model can now be booked "By the hour" instead of by the day: you enter a start and end date and time, over one or several days. The slot shows with its times in the subscriptions list, on the contract and on the invoice.

### Price set in the subscription model :changelog-tag{type="feature"}

A subscription model can now carry its own price: choose "Set in the model" and enter a price excluding VAT, or turn on "Free". Every new subscription gets this price, whether it is created by you, by the contributor or through bulk invitation. Changing the model's price only applies to new subscriptions.

### Legal form, share capital and register on your invoices :changelog-tag{type="feature"}

Your invoices now carry the legal mentions tied to your legal form: the form (SAS, association, ASBL…), the share capital, the registry city (RCS) or the enterprise court (RPM), and "In liquidation" where relevant. Fill them in from the new "Legal identity" section of the cascade settings: Cascade only asks for the mentions that apply to your country and form. If your organization is already registered, you will be asked for them the next time you edit your settings.

### VAT amount and Belgian structured communication on invoices :changelog-tag{type="feature"}

Every invoice and credit note now shows the VAT amount in euros next to its rate, and a credit note recalls the date of the invoice it corrects. For Belgian organizations, an invoice paid by bank transfer asks for a structured communication (+++123/4567/89002+++), making incoming payments easier to match.

### SEPA mandate confirmation by e-mail :changelog-tag{type="feature"}

As soon as a contributor has signed their SEPA direct debit mandate, they receive a confirmation e-mail with your organization's name, your creditor identifier, the mandate reference, the last 4 digits of their IBAN and the signature date. They keep a written record of their mandate before the first debit.

### The contract shown as on the PDF while you write it :changelog-tag{type="improvement"}

When you write a contract, an amendment or a contract template, your text now sits on a sheet, with the parties block above it (logo, representative, SIRET, address) and the signatures below, as on the PDF. You see what Cascade adds by itself and what there is no need to repeat.

### A subscription stays active until the end of its last day :changelog-tag{type="fix"}

A subscription switched to "Ended" on the morning of its last day, although that day is included. It now stays active until the evening, and can still be edited that day.

## 25 November 2026

### Debit date announced in the invoice e-mail :changelog-tag{type="improvement"}

For an invoice paid by SEPA direct debit, the accompanying e-mail now announces the debit date and the mandate reference: the contributor knows when their account will be debited without opening the PDF.

## 24 November 2026

### A clear page when the contract to sign was cancelled :changelog-tag{type="improvement"}

If a subscription is cancelled after the contract or amendment was sent, the signature link no longer shows a "not found" error: the contributor sees that the document was cancelled and that there is nothing for them to do.

## 20 November 2026

### Direct debit aligned with the invoice due date :changelog-tag{type="feature"}

The direct debit delay is now set relative to the invoice due date: "Debit … days after the invoice due date", a negative number debiting before it. With "30 days end of month" terms, your contributors are no longer debited before the date stated on their invoice. Direct debit also works with manual invoicing, and an example of the dates shows under the field.

### Direct debit invoices: debit notice and fallback to bank transfer :changelog-tag{type="feature"}

An invoice paid by direct debit now states the debit amount and date, the last 4 digits of the account, the mandate reference and your creditor identifier, as regulations require. If the contributor has no mandate yet at invoicing time, the contribution switches to bank transfer rather than never being debited, and a warning flags it in the contributions list.

## 19 November 2026

### Sales accounting export to Pennylane :changelog-tag{type="feature"}

No more re-entering your sales in Pennylane every month: Cascade generates the import file from your invoices. Fill in your accounting accounts and analytic codes once in the settings, choose an account and a budget code on your subscription models, then download the export from the new "Exports" screen. Before the download, Cascade flags any missing information with a link to fix it: you always import a complete file.

### SEPA direct debit: contributors give their IBAN online :changelog-tag{type="feature"}

For a subscription paid by direct debit, the contract signature e-mail now includes an "Enter my IBAN" button. The contributor records their SEPA mandate on a secure page, without creating an account, and a single mandate covers all their subscriptions with your organization.

### Automatic direct debit of contributions :changelog-tag{type="feature"}

No more chasing bank transfers: every morning, Cascade debits the contributions that are due from the contributor's account, into your Stripe account. The payment switches to "Paid" or "Failed" by itself, and a debit is never taken twice. If a debit fails, nothing is retried automatically: you stay in control.

### Membership with terms :changelog-tag{type="feature"}

A new membership mode, between the contract and simple membership: the contributor reads and signs your terms, and their membership takes effect straight away, with no countersignature on your side. You write the terms like a contract, with the same bracketed variables.

### E-invoicing: sending and tracking :changelog-tag{type="feature"}

Once your organization is connected to SuperPDP, each new invoice is sent to it automatically, on top of the e-mail with the PDF. A badge next to the invoice number shows where it stands (issued, received, made available…), and an invoice that was not transmitted can be resent in one click.

### Contributions: the service period instead of the date :changelog-tag{type="improvement"}

The "Date" column of the contributions list becomes "Service period": you see at a glance the period invoiced ("October 2026", "Week of 16 November 2026"), with the exact dates when it is not complete.

### Cancelling a simple-membership subscription :changelog-tag{type="fix"}

You can now cancel a simple-membership subscription even if its contributions have already been created: those still pending are deleted with it. A contribution that has already been invoiced or paid prevents cancellation, to preserve your accounting history.

### Bulk invoicing: missing information is flagged :changelog-tag{type="fix"}

No more invoices that never go out: a contribution missing information needed for invoicing can no longer be ticked, and an icon tells you what to complete.

## 16 November 2026

### E-invoicing: connecting to SuperPDP :changelog-tag{type="feature"}

Your organization can authorize Cascade to issue its invoices on its behalf through SuperPDP, the approved platform we chose. Cascade covers the subscription: you have nothing to sign up for. An "E-invoicing" block in the Cascade settings starts the connection and shows where it stands. The connection applies to all of the organization's Cascades. Once SuperPDP has verified the company, Cascade checks that it is indeed yours (same SIREN or BCE number), then checks the connection status every hour.

## 8 November 2026

### Contributions: search by contributor or by model :changelog-tag{type="fix"}

In the contributions list, you can now search for all or part of a contributor's or subscription model's name. When a search or filter returns nothing, every list in the application now shows "No results" instead of the create button.

## 4 November 2026

### Subscription models: turning off proration :changelog-tag{type="feature"}

When a subscription starts or ends mid-period, its first and last contributions are prorated by the day. Some cooperatives want any started period to be due in full instead. A "Prorata" checkbox is therefore added to the "Recurrence" step of recurring models. Unticked, it makes each period due at the full amount, including those of an amendment. It is ticked by default: existing models keep proration, and changing the option does not alter any contribution already created.

### Credit note e-mail :changelog-tag{type="fix"}

A credit note was sent with an invoice e-mail, which contained an incomplete payment sentence ("awaits your payment by ."). The contributor now receives a "New credit note" e-mail, which attaches the credit note and states that no payment is expected. The invoice e-mail is unchanged.

## 24 October 2026

### Connecting your Stripe account :changelog-tag{type="feature"}

First step towards automatic direct debit: your organization can connect its own Stripe account from the Cascade settings. A "Stripe account" block shows where the sign-up stands and lets you resume it at any time, without ever creating a second account. The account applies to all of the organization's Cascades, and its status updates by itself. Nothing is debited yet, and Cascade remains usable without a Stripe account.

### Default payment method :changelog-tag{type="feature"}

Each subscription model now has a default payment method: bank transfer, direct debit, bank card, cash or cheque. It is copied when each subscription is created and can then be changed on its page. Generated contributions use it, instead of systematically being a bank transfer. Existing models stay on bank transfer.

### Direct debit: date and notice :changelog-tag{type="feature"}

For a direct debit, you state how many days before the contribution date to debit. Automatic invoicing must be enabled, and there must be at least 2 days between the invoice and the debit. If the notice is under 14 days, a warning reminds you to mention it in your contracts, using the new "Debit notice (days)" variable. If an invoice goes out late, the debit date is pushed back so the contributor keeps at least 2 days' notice.

You can prepare your direct debit models even if your Stripe account is not yet operational: a message flags it. No direct debit is executed yet.

## 22 October 2026

### Automatic invoicing :changelog-tag{type="feature"}

No more sending each invoice by hand. On a subscription model, enter "Invoice automatically … days before the contribution date" (from 0 to 365): every morning at 6 am, the invoices due are created and emailed to contributors. For example, with 5 days, the 1 March contribution is invoiced on 24 February. A contribution is never invoiced twice, and a missed one is caught up on the next run.

Please note: existing models stay on manual invoicing, credit notes still have to be sent by hand, and the delay counts calendar days, not working days. A contribution that is missing a billing address or a SIRET is skipped, with no warning for now.

## 13 October 2026

### Invoices: a number that shows the month :changelog-tag{type="feature"}

Following feedback from the 22 July demo, the invoice number now contains the year and the month. Numbering restarts at 1 at the beginning of each month, for each Cascade: with continuous numbering, the month would have been mere decoration. For example, `PREFIX-F-26100001` is the first invoice of October 2026. This is legally accepted, since each series is identified by its prefix (Cascade, year and month). Invoices already issued keep their old number: an invoice number is never changed.

### Credit notes: invoice in the right order :changelog-tag{type="feature"}

Following feedback from the 22 July demo, a credit note is no longer invoiced before the contribution it corrects: a credit note linked to a contribution can only be invoiced once that contribution has been invoiced. In the contributions list, an icon next to the credit note's amount points to the contribution it corrects, and a tooltip explains what to do when that contribution has not been invoiced yet. A credit note entered without an original contribution can be invoiced freely, so that it does not stay blocked for good. These rules also apply to bulk invoicing.

### Contributions paid before being invoiced :changelog-tag{type="feature"}

A contribution paid before its invoice was issued can now be invoiced afterwards: a payment received early must not prevent the invoice from being issued. Previously, some of these cases were wrongly blocked.

### Contributions: a list focused on the relevant period :changelog-tag{type="feature"}

By default, the list only shows contributions from one month before to one month after today. The period is changed in a calendar, and "Clear" removes any restriction. When you type a search, this period is ignored, and a subscription's "Contributions" link shows that subscription's whole history: in both cases you are looking for something specific that the default period should not hide from you. An old invoice number can therefore always be found.

### Contributions: a more readable list :changelog-tag{type="improvement"}

The payment method and the creation type (automatic or manual) are shown as icons, to save width, with their label on hover. The amount excluding VAT is right-aligned, only the contributor's name is clickable (the model name appears below it), and an invoice's date is shown under its number.

### Invitations: no more duplicates :changelog-tag{type="feature"}

It used to be possible to invite the same contributor twice on the same subscription model, without any warning. This is no longer possible, whether one at a time or in bulk. The message "The contributor already exists on this contribution model" is shown if they already have an active subscription or one awaiting signature. However, a contributor whose subscription has ended can be invited again. In a bulk invitation, an email that appears several times in the file is flagged, because two identical lines would create the duplicate this rule is meant to prevent.

### Amendments: no effective date in the past :changelog-tag{type="feature"}

When editing a subscription the contributor has already signed, the list of effective dates could offer, and the application could accept, a date earlier than the version being edited. The effective date can no longer be earlier than the current version (it can stay the same, to change only the amount), and the list only offers valid dates. As long as the contributor has not signed, the subscription can still be edited freely: there is no amendment to protect yet.

### Subscription models: no more error on an empty amendment :changelog-tag{type="fix"}

Saving a model whose amendment was empty caused an error: this is fixed. Please note: to edit a subscription that has already been signed, the model must contain an amendment (a header, a footer or at least one paragraph). Otherwise, a message asks you to define one: an empty amendment would have nothing to sign.

## 16 September 2026

### Organizations :changelog-tag{type="fix"}

When a contributor is invited, Cascade automatically creates an organization name for them. The contributor can now correct this name themselves if it does not suit them.

## 15 September 2026

### Payments :changelog-tag{type="fix"}

A manually recorded payment can no longer exceed the remaining balance due on the contribution.

## 9 September 2026

### Invoices :changelog-tag{type="feature"}

An invoice's date is now its creation date, rather than the date of the contribution it relates to.

## 4 September 2026

### Invitations :changelog-tag{type="fix"}

A "Resend invitation" button is available for contracts still awaiting a signature.

### Manual contributions :changelog-tag{type="fix"}

A pending payment is created as soon as the contribution is created.

### Invoices :changelog-tag{type="fix"}

The French mention about late payment penalties no longer appears on invoices from Belgian issuers.

### Delegated signature :changelog-tag{type="fix"}

The pre-signature form filled in by the contributor now offers a list of countries.

## 30 August 2026

### Organizations: all legal information in one place :changelog-tag{type="feature"}

The company name, SIRET or BCE number, VAT number, IBAN and address are grouped in an "Organization" attached to the Cascade. Previously, this information was held separately by each Cascade and each contributor. Membership of the Organization also now determines who can do what: it replaces the roles specific to each Cascade. Existing data was carried over automatically.

### Forms :changelog-tag{type="feature"}

Creating a Cascade and creating a subscription have been redesigned around the Organization. A contributor who is already known can be reused, and the name of their organization is shown on the relevant screens.

### Invoices and contracts :changelog-tag{type="feature"}

Invoices, contract emails and PDFs use this new information.

## 25 August 2026

### Subscriptions list :changelog-tag{type="feature"}

It now offers a link to each subscription's contributions, an "Amount" column and a "Sign" button.

### Amendments :changelog-tag{type="feature"}

Contributions that have already been invoiced are kept when an amendment recreates the upcoming contributions.

### Contracts :changelog-tag{type="feature"}

The "contract being signed" email is only sent when no document is requested from the contributor.

### Files :changelog-tag{type="feature"}

An uploaded file is now only removed with the cross provided for that purpose, and no longer by accidentally clicking the field.

## 21 August 2026

### Contribution payments :changelog-tag{type="feature"}

A contribution's status (paid, pending, etc.) is now calculated from its actual payments, which was not the case before. A manager can record a payment in the contributions table. If the amount received exceeds what was due, the overpayment automatically generates a new contribution.

### Version history :changelog-tag{type="feature"}

A subscription version can be cancelled or edited from the history, as long as the contract is not fully signed.

## 20 August 2026

### Version history :changelog-tag{type="feature"}

A window lists the changes and the contract of each version of a subscription, to understand what changed and when.

### Amendments :changelog-tag{type="feature"}

An amendment can be validated without going through electronic signature.

### My account :changelog-tag{type="feature"}

A new settings page lets you edit your profile, your password and the interface theme (light or dark).

## 17 August 2026

### New interface :changelog-tag{type="feature"}

The application moves entirely to the new interface, with a new login page. It is now served at the root of the site, and the old addresses automatically redirect to the new ones. Only the administration panel remains unchanged.

## 16 August 2026

### Cascades :changelog-tag{type="feature"}

You can now create a Cascade, edit its settings (the logo is kept if you do not change it) and switch from one Cascade to another from the dashboard. The invoice prefix is suggested automatically from the name.

### IBAN :changelog-tag{type="feature"}

The IBAN is checked against each country's rules, with a clear error message if something is wrong.

### Belgium :changelog-tag{type="feature"}

The BCE number is supported for Cascades and contributors. The IBAN, SIRET or BCE, and VAT fields are entered in a guided format.

## 15 August 2026

### Bulk invitation :changelog-tag{type="feature"}

You can invite several contributors at once from an Excel file: a template is provided, the rows are checked before sending, and the invitations are then sent in the background. The subscriptions list updates once sending is complete.

### Cancellation :changelog-tag{type="feature"}

A subscription can be cancelled from the new interface.

## 8 August 2026

### Subscriptions :changelog-tag{type="feature"}

The list and edit pages are available in the new interface. To create an amendment, a preview clearly shows the differences from the previous version.

### Contributor documents :changelog-tag{type="feature"}

The manager can approve or reject the documents uploaded by the contributor.

## 6 August 2026

### Creating a subscription :changelog-tag{type="feature"}

A guided flow lets you create a contributor and then invite them.

### Contract signature :changelog-tag{type="feature"}

The contributor has a page to read their contract, sign it and upload their documents. They fill in themselves the fields the manager has delegated to them. The signature link expires 10 days after the start date.

## 3 August 2026

### Subscription models :changelog-tag{type="feature"}

The list, step-by-step creation and editing are available in the new interface.

### Contract editor :changelog-tag{type="feature"}

It offers toolbars, quick commands by typing `/`, and the insertion or creation of custom fields by typing `[`.

### Contributions :changelog-tag{type="feature"}

The creation form has been redesigned, with a search to pick the subscription and a more forgiving date field.

## 7 July 2026

### A new interface :changelog-tag{type="feature"}

Launch of the complete redesign of the application's interface. It starts with contributions: a list with grouped invoicing, creating a contribution and creating credit notes. Table headers and footers stay visible when you scroll the page.

## 30 June 2026

### Subscriptions :changelog-tag{type="feature"}

New "Permanent" type, for one-off payment subscriptions with no time limit.

## 25 June 2026

### Invoices and credit notes :changelog-tag{type="feature"}

Cascade can now generate invoices from contributions, as well as credit notes. Each invoice is a PDF whose number is built on the Cascade's prefix, and the billing information is frozen at the time of issue.

### Sending :changelog-tag{type="feature"}

The invoice is emailed to the contributor, and a link lets you open it from the contributions list.

### Contributions :changelog-tag{type="feature"}

You can filter the list by invoicing status and search for a contribution by invoice number.

## 24 June 2026

### Manual contributions :changelog-tag{type="feature"}

You can create a contribution by hand, in addition to the automatically generated ones. The amount including VAT is hidden when VAT is zero.

### Emails :changelog-tag{type="feature"}

The emails sent by Cascade have been redone, with a dedicated template for each type of message.

## 2 April 2026

### Contributor documents :changelog-tag{type="feature"}

They appear on the subscription's edit page, with the reason for rejection when a document is refused, and a button to download them.

### VAT :changelog-tag{type="feature"}

The VAT number becomes optional.

## 12 March 2026

### Contracts :changelog-tag{type="fix"}

The logo missing on some contracts is fixed. Amendments now have their own email, and a subscription can have an amount of 0.

## 14 February 2026

### Subscriptions :changelog-tag{type="feature"}

The different versions of the same subscription are grouped together, with a clearer history. It is no longer possible to edit an outdated version.

### Automatic contributions :changelog-tag{type="feature"}

Cascade automatically creates contributions from the subscription, without duplicates. For a subscription with no end date, they renew themselves. The contributions list is also available.

## 28 December 2025

### Amendments :changelog-tag{type="feature"}

Options let you choose the amendment's start date.

### Contracts :changelog-tag{type="feature"}

The appendices section is hidden when it is empty, and no contract is generated until all signatures have been collected.

## 11 December 2025

### Invoicing :changelog-tag{type="feature"}

It is launched from the contributions list. The Cascade's prefix and the company name can be inserted into the contract.

### Administration :changelog-tag{type="feature"}

Administrators can log in as a user, for example to help them, and see their last activity.

## 9 December 2025

### Vocabulary :changelog-tag{type="improvement"}

Terms are aligned with the domain glossary: what used to be called a "contribution" becomes a "subscription", and "transactions" become "contributions". Contributions are hidden in production while they are being finalized.

## 27 November 2025

### Subscriptions :changelog-tag{type="feature"}

It is possible to create a subscription without a contract, as well as a one-off contribution.

### Upcoming contributions :changelog-tag{type="feature"}

They can be created manually (29 November) or automatically (2 December).

### Contracts :changelog-tag{type="feature"}

The "Amendment" label appears on amendments, an invitation message can be added to the first email, and the start date is set to the 1st of the month.

## 7 November 2025

### Contracts :changelog-tag{type="feature"}

The contract number is generated automatically, the sending of contract emails is fixed, and a new amendment is created after each update.

## 5 October 2025

### Contribution models :changelog-tag{type="feature"}

They are created step by step, with an amendment form, and can be edited or deleted. The contract editor lets you insert custom fields.

## 14 May 2025

### Emails :changelog-tag{type="feature"}

An email is sent at each step of the contract, and the appendices are merged into the contract PDF.

## 13 April 2025

### Contracts :changelog-tag{type="feature"}

A contract can be created, then generated as a PDF.

### Signature :changelog-tag{type="feature"}

The contract is signed online, with waiting screens between each step. The manager validates the contributor's documents, then signs in turn as the author.

## 20 March 2025

### Contributors :changelog-tag{type="feature"}

The missing fields in their record are added, and the contract editor is enlarged to be more comfortable.

## 2 February 2025

### Contributors :changelog-tag{type="feature"}

It is possible to create a contributor and get a preview of their contract.

## 23 January 2025

### Contribution modes :changelog-tag{type="feature"}

A form and a list let you manage them, with a mandatory invoice description. Creating a Cascade gives better feedback to the user.

## 18 November 2024

### Cascade :changelog-tag{type="feature"}

Each Cascade becomes a workspace: you can create it, edit it, and you are redirected to the right place after the update.

## 12 November 2024

### Administration :changelog-tag{type="feature"}

First administration panel, user creation and a custom login page.

## 3 November 2024

### Launch :changelog-tag{type="feature"}

Start of the project.

::
