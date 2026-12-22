---
title: "Renew a supporting document every year"
module: "Subscription models"
moduleSlug: modeles-de-souscription
order: 9
actors: ["Manager", "Contributor"]
enBref: "Mark a supporting document as annual: you set its end date when you accept it, the contributor is reminded by email to upload the new version, and you approve it like a first upload."
where: "Subscription models › (the model) › Contract › Documents to provide › Annual; Subscriptions › (the contributor) › Supporting documents"
status: review
needs: ["definir-les-documents-justificatifs-demandes", "deposer-des-documents-justificatifs", "valider-ou-rejeter-des-documents-justificatifs"]
glossary: ["contrat", "contributeur", "documents-justificatifs", "echeance-d-une-piece", "gerant", "modele-de-souscription", "piece-annuelle", "renouvellement-d-une-piece", "souscription"]
video: ""
videoStatus: none
---

## Before you start

- You need a subscription model with the **Contrat** (Contract) membership method that already requests documents to provide: the **Annuelle** (Annual) box only exists with a contract. See [Define the supporting documents required](/en/aide/modeles-de-souscription/definir-les-documents-justificatifs-demandes).
- The documents are uploaded and approved as usual at signature: see [Upload supporting documents](/en/aide/documents-justificatifs/deposer-des-documents-justificatifs) and [Approve or reject supporting documents](/en/aide/documents-justificatifs/valider-ou-rejeter-des-documents-justificatifs).
- Only documents ticked **Annuelle** (Annual) have an expiry date and get reminders. The others stay one-off: uploaded once, with no end date or reminder.

## Steps

### 1. Mark the document as annual

In the menu, go to **Modèles de souscription** (Subscription models), open the model and go to the **Contrat** (Contract) step. In the **Pièces à fournir** (Documents to provide) section, tick **Annuelle** (Annual) to the right of the relevant document (an insurance certificate, for example). The box is greyed out as long as the document has no name. Click **Suivant** (Next) up to the **Avenants** (Amendments) step, then **Enregistrer les modifications** (Save changes).

If the document had already been accepted for ongoing subscriptions, Cascade gives them an expiry date: one year after their acceptance, but never before the day after the first reminder (that is, in 8 days at the earliest). A message confirms it: « Modifié(e). Une pièce déjà acceptée a reçu une échéance. » (Changed. A document already accepted has been given an expiry date.) The contributors concerned are reminded from the next day if the expiry date is near or past. Unticking **Annuelle** (Annual) does not remove the expiry dates: the document simply no longer gets reminders.

![The Annuelle (Annual) box to the right of a document to provide, in the model's Contrat (Contract) step](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-01-case-annuelle.png)

### 2. Set the expiry date when accepting the document

When the contributor uploads their document, it arrives in **Documents à valider** (Documents to approve), marked with the **Annuelle** (Annual) badge. Open the subscription, look at the file and choose **Accepté** (Accepted): a **Valable jusqu'au** (Valid until) field appears, required for an annual document. It is suggested at today's date one year from now; replace it with the document's actual end date (the one on the certificate, for example). The date must be later than today, and the contributor never enters it. Finish with **Confirmer** (Confirm).

![The Documents à valider (Documents to approve) list and the subscription to handle](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-02-documents-a-valider.png)

![The Valable jusqu'au (Valid until) field shown when an annual document is accepted](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-03-valable-jusquau.png)

### 3. Track the expiry date on the subscription

In **Souscriptions** (Subscriptions), open the contributor's subscription: the **Documents justificatifs** (Supporting documents) section shows, for each annual document, the **Annuelle** (Annual) badge, the state of the current document and its **Valable jusqu'au** (Valid until) date.

- **Bientôt échue** (Expiring soon): during the last week, up to and including the expiry day.
- **Échue** (Expired): from the day after the date shown. The date is inclusive: the document is valid for the whole of the day shown.
- **Échéance à renseigner** (Expiry date to fill in): the accepted annual document has no end date. Fill it in with the button described in the next step.

![An annual document flagged Bientôt échue (Expiring soon) on the subscription page](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-04-bientot-echue.png)

### 4. Correct the expiry date if needed

On the annual document, click **Modifier l'échéance** (Change the expiry date) (or **Renseigner l'échéance** (Fill in the expiry date) when it has no date). A window opens with the **Valable jusqu'au** (Valid until) field: enter the correct date, which must be later than today, then click **Enregistrer** (Save). The message « Échéance mise à jour. » (Expiry date updated.) is shown. Changing the date restarts the reminder cycle: the three emails will be sent again around the new date. Only the current document can be corrected.

![The Modifier l'échéance (Change the expiry date) button on an expired document](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-05-modifier-echeance.png)

![The expiry date correction window, with the Valable jusqu'au (Valid until) field](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-06-modale-echeance.png)

### 5. Approve the renewal

When the contributor uploads the new version, you receive the same email as for a first upload, and the subscription comes back into **Documents à valider** (Documents to approve), with the **Annuelle** (Annual) and **Renouvellement** (Renewal) badges. On the subscription page, this upload appears under **Dernier dépôt** (Latest upload) with the status **En attente** (Pending), while the previous document stays current. Proceed as usual: choose **Accepté** (Accepted) (with its new **Valable jusqu'au** (Valid until) date) or **Rejeté** (Rejected) (with a **Raison du rejet** (Reason for rejection)), then click **Confirmer** (Confirm).

![A renewal En attente (Pending) under the current document](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-07-renouvellement-attente.png)

### 6. Find the history

Under each document, the **Historique** (History) link (with the number of uploads) expands all the uploads, from the most recent to the oldest: status, end date, reason for any rejection, upload date, decision date and name of the person who decided. Each old version remains downloadable with **Télécharger** (Download).

![The expanded history of an annual document, with its three uploads](/aide/renouveler-chaque-annee-une-piece-justificative/pieces-annuelles-08-historique.png)

## What happens next?

- **The contributor's reminders**: by email, to the subscription's contact, once each, 7 days before the expiry date (« arrive bientôt à échéance » (is expiring soon)), on the expiry day, then 7 days after (« est échue » (has expired)). A single email per stage groups all the subscription's documents concerned. If a run was missed, only the latest stage reached is sent, never three emails at once. The times are in [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour).
- **Contributor's side**: the button in the email opens a page without an account, in the organization's language, titled « Vos pièces justificatives » (Your supporting documents). Each document shows its state there (« À renouveler au plus tard le… » (To renew no later than…), « Expirée, valable jusqu'au… » (Expired, valid until…), « À corriger » (To correct), « En cours de validation » (Being reviewed) or « À jour jusqu'au… » (Up to date until…)). They upload the new version (PDF, JPEG or PNG) of each document to renew, to correct or expired, then click **Envoyer les pièces** (Send the documents). The link is permanent, specific to the subscription; it only accepts an upload for a document from the first reminder onwards. See [Upload supporting documents](/en/aide/documents-justificatifs/deposer-des-documents-justificatifs).
- **If you reject a renewal**: the previous document stays current and the contributor receives the correction email with your reason and the renewal link. Reminders stop as long as a more recent upload exists.
- **The contract does not change**: it stays **Signé** (Signed), its number does not change and no contract email is sent again.
- **Monthly summary**: on the 1st of each month, the organization's main user receives an email listing the documents still overdue (at least 10 days after the expiry date), with a link to each subscription. No email when there is nothing to report. Renewals already uploaded and awaiting approval are not included.

## Good to know

- **An expired document has no consequence**: the contract stays signed and contributions continue. It is an indicator, not a block.
- An ended subscription is no longer reminded and no longer appears in the summary; its history remains available.
- The contributor never enters a date: you are the one who sets it on acceptance.
- The lead times (7 days before, 7 days after, 3 days before the summary) are the same for all Cascades, for now.
- An amendment or a revision does not lose the history. A document the model no longer requests stays displayed, after the requested documents, as long as it has uploads.
- A document name that contains a full stop (« Attestation RC. Pro ») can prevent it from being uploaded: avoid it in models.
- Any user who can see the Cascade can download the documents, including old versions.

## Frequently asked questions

::accordion
:::accordion-item{label="The contributor wants to renew their document more than 7 days in advance."}
This is not possible for now: the page only opens the upload of a document from its first reminder, 7 days before the expiry date.
:::
:::accordion-item{label="I entered the wrong date on acceptance."}
Click **Modifier l'échéance** (Change the expiry date) on the document, in the subscription: the reminders start again from the new date.
:::
:::accordion-item{label="The document has expired and the contributor has uploaded nothing."}
Nothing is blocked. They receive a last reminder 7 days after the expiry date, and you will find it in the monthly summary, to contact them directly if needed.
:::
::
