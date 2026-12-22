---
title: "Make an amendment"
module: "Subscriptions"
moduleSlug: souscriptions
order: 6
actors: ["Manager"]
enBref: "Change what the contract governs on a subscription the contributor has already signed: Cascade creates a new version and generates an amendment, which you send for signature (or approve without signature). The contributor's information and the annual review are changed separately, without an amendment."
where: "Subscriptions › (the contributor) › Create an amendment"
status: review
needs: ["envoyer-un-contrat-en-signature", "configurer-le-modele-d-avenant"]
glossary: ["avenant", "contrat", "contributeur", "contribution", "date-de-fin", "date-de-prise-d-effet", "modele-d-avenant", "montant-ht", "signataire", "souscription", "version"]
video: ""
videoStatus: none
---

## Before you start

- The contributor must have **already signed** their contract (or a previous amendment). As long as they have not signed, editing the subscription changes it directly, without an amendment: see [Send a contract for signature](/en/aide/contrats-et-signature/envoyer-un-contrat-en-signature) and [Sign a contract (contributor)](/en/aide/contrats-et-signature/signer-un-contrat).
- The subscription model must have an amendment template, which says which changes the amendment formalizes. A change that no paragraph of the template covers is not refused: Cascade warns you and it is up to you to write it in the amendment (see step 4). See [Set up the amendment template (conditional paragraphs)](/en/aide/modeles-de-souscription/configurer-le-modele-d-avenant).
- You can only edit the latest version of the subscription, and only if it has not ended. A one-off subscription cannot be amended.

## Steps

### 1. Open the subscription

In the menu, go to **Souscriptions** (Subscriptions), then click the contributor's name. The page opens on the sheet of the latest version of the subscription, read-only, followed by the **Historique** (History) of its versions. On a signed subscription, the top bar offers three buttons: **Modifier le contributeur** (Edit the contributor) (identity and billing), **Modifier la souscription** (Edit the subscription) (the subscription's contact and the annual review: a box reminds you that these changes do not touch the contract and never create an amendment) and **Créer un avenant** (Create an amendment). Click **Créer un avenant** (Create an amendment). When an amendment is already awaiting signature, the button is called **Modifier l'avenant en cours** (Edit the pending amendment) (see "Good to know").

![The list of subscriptions, with the contributor's name to open](/aide/faire-un-avenant/faire-un-avenant-01-liste.png)

### 2. Change what changes

A box announces that the contract is signed and that your changes will create an amendment. The form offers only what can change through an amendment:

- the resource, the **Date de fin** (End date), the **Montant HT** (Amount excl. VAT) (the amount incl. VAT is recalculated), the **Moyen de paiement** (Payment method) and the fields of the **Contrat de souscription** (Subscription contract) section.

The contributor's information is no longer there: an amendment does not change it. It is corrected from **Modifier le contributeur** (Edit the contributor). The block of people authorized to subscribe is no longer in the forms either: it is edited on the sheet.

The date from which the amendment applies is no longer chosen here but at the next step (for an hourly model or one with no billing period, it stays in the form).

If the amendment template has no paragraph for a piece of data (the resource, the end date, the amount or a contract field), that data stays editable: a box at the top of the form names it, with a **Modifier le modèle de souscription** (Edit the subscription model) link, and a warning under the data says that the amendment text will not mention this change. If you have changed nothing, Cascade refuses: « Modifiez au moins une donnée pour faire un avenant. » (Change at least one piece of data to make an amendment.)

![The Prise d'effet (Effective date) field, with the list of period starts offered](/aide/faire-un-avenant/faire-un-avenant-02-prise-effet.png)

![A new Montant HT (Amount excl. VAT) entered, with its equivalent incl. VAT](/aide/faire-un-avenant/faire-un-avenant-03-montant.png)

### 3. Save and confirm

Click **Créer l'avenant** (Create the amendment). A **Créer un avenant avec ces changements ?** (Create an amendment with these changes?) window lists each change, whether or not a paragraph of the amendment template describes it: the field, its value before and its value after (a piece of data whose displayed value does not change is not listed). Above, **Le changement s'applique à partir de** (The change applies from) offers the start of the next period (next month for a monthly model). You cannot choose a date earlier than the effective date of the current version or after the end date; a past date is accepted with the warning **Cette date est passée** (This date is in the past). Click **Créer l'avenant** (Create the amendment) to confirm, or **Annuler** (Cancel) to go back to the form without saving anything.

![The confirmation window with the Montant HT (Amount excl. VAT) before and after](/aide/faire-un-avenant/faire-un-avenant-04-confirmation.png)

### 4. Review the amendment

After saving, you land on the **Avenant au contrat** (Contract amendment) page, followed by the contributor's name. The **Éléments modifiés** (Changed elements) block recalls the changes (field, before, after). Below, the **Texte de l'avenant** (Amendment text) is generated from the amendment template: the header, the paragraphs one of whose triggers has changed, then the footer. You can edit it freely before sending. If some changes are described by no paragraph, the **Le texte ne mentionne pas tous les changements** (The text does not mention all the changes) box reminds you of them: add them to the text, or to the amendment template for the next ones. At the top of the page, **Retirer l'avenant** (Withdraw the amendment) abandons the amendment (see "Good to know").

![The Éléments modifiés (Changed elements) block above the amendment text](/aide/faire-un-avenant/faire-un-avenant-05-elements-modifies.png)

### 5. Send the amendment for signature

Click **Envoyer en signature** (Send for signature), then confirm in the **Envoyer l'avenant en signature ?** (Send the amendment for signature?) window: the contributor receives an email with the amendment to sign. You go back to the list of subscriptions.

![The Envoyer en signature (Send for signature) and Valider sans signature (Approve without signature) buttons](/aide/faire-un-avenant/faire-un-avenant-06-envoyer.png)

![The send confirmation window](/aide/faire-un-avenant/faire-un-avenant-07-confirmer-envoi.png)

If the amendment is already signed elsewhere, for example on paper, click **Valider sans signature** (Approve without signature) instead and confirm in the **Considérer l'avenant comme déjà signé ?** (Treat the amendment as already signed?) window. The amendment is then considered signed by both parties, without any email being sent.

![The Valider sans signature (Approve without signature) confirmation window](/aide/faire-un-avenant/faire-un-avenant-08-sans-signature.png)

### 6. Follow the signature

Go back to **Souscriptions** (Subscriptions) and open the contributor: the amendment is a new row in the **Historique** (History), with its status (**À signer par le contributeur** (To be signed by the contributor), **À signer par le signataire** (To be signed by the signer), then **Signé le** (Signed on) followed by the date). Hover over the row to see the changed elements and open the document with **Voir l'avenant** (View the amendment).

![The history of a subscription whose amendment is awaiting the contributor's signature](/aide/faire-un-avenant/faire-un-avenant-09-historique.png)

## What happens next?

- **Contributor's signature**: they receive an email with a link to read and sign the amendment, with no account to create. See [Sign a contract (contributor)](/en/aide/contrats-et-signature/signer-un-contrat). If needed, send them a reminder: see [Resend the invitation to sign](/en/aide/contrats-et-signature/relancer-l-invitation-a-signer).
- **Countersignature**: once the contributor has signed, an email is sent to the model's signer to countersign. See [Countersign a contract (signer)](/en/aide/contrats-et-signature/contresigner-un-contrat).
- **When the amendment is signed on both sides**: the signed document is generated, and the signer, the Cascade's administrator and the contributor are notified by email. The uninvoiced automatic contributions from the effective date are deleted, then recreated with the new values. See [Generate recurring contributions automatically](/en/aide/contributions/generer-automatiquement-les-contributions-recurrentes).
- With **Valider sans signature** (Approve without signature), the same thing happens right away, without an email.
- Until it is signed, the subscription keeps producing its contributions with the old values (see [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour)).

## Good to know

- An amendment is created only if the contributor has already signed. As soon as they have signed, a change creates a new version, even if the signer has not yet countersigned.
- Contributions that have already been invoiced are never modified or deleted: only uninvoiced automatic contributions are replaced. Contributions created by hand are kept.
- The link received by the contributor is valid for 10 days from sending when the amendment's effective date has already passed, and until 10 days after the effective date when it is upcoming: a backdated amendment therefore always leaves 10 days to sign. The signer's link does not expire.
- The contributor's information (name, email, company name, address…) is not changed in the amendment: it is saved directly from **Modifier le contributeur** (Edit the contributor), without a version, and does not appear in the changed elements. **Modifier la souscription** (Edit the subscription) (contact and annual review) never creates an amendment either, and does not touch an amendment awaiting signature: if you change the signer while an amendment is pending, it keeps the old signer.
- **Correcting an amendment already sent**: as long as it is not signed, **Modifier l'avenant en cours** (Edit the pending amendment) opens the same form. A banner at the top of the sheet recalls the values that will apply once the amendment is signed (the old value struck through, then the new one). If you actually change a value, the previous amendment is replaced: its document is deleted, the link received by the contributor no longer works, the text is regenerated and you must send it for signature again. Saving without changing any value leaves it as it is.
- Once the amendment is sent, its text is frozen: editing the subscription afterwards does not rewrite it. To start over while it is not signed on both sides, click **Retirer l'avenant** (Withdraw the amendment) (on the amendment's row in the **Historique** (History), or at the top of the review page). The **Retirer cet avenant ?** (Withdraw this amendment?) window recalls what it changes, and states that the contributor will no longer be able to sign it and that the signed contract continues unchanged; click **Retirer l'avenant** (Withdraw the amendment), or **Garder l'avenant** (Keep the amendment). You return to the subscription with the message « L'avenant a été retiré. Le contrat signé continue. » (The amendment has been withdrawn. The signed contract continues.) Once signed, it can no longer be withdrawn. See [Cancel a subscription](/en/aide/souscriptions/annuler-une-souscription).
- If you leave the amendment page without sending it, the new version already exists: open the contributor and click **Créer l'avenant** (Create the amendment) in the **Historique** (History).
- The **Créer un avenant** (Create an amendment) button is always visible: when an amendment is not possible (subscription ended, a more recent version exists, one-off subscription, model without a contract signed by both parties, contract not yet signed), it is greyed out and its tooltip gives the reason. In that case, **Modifier la souscription** (Edit the subscription) opens the full form. For the details of the fields, see [Edit a subscription](/en/aide/souscriptions/modifier-une-souscription).
- To change the amount or the end date of several subscriptions of the same model in one go, see [Make amendments in bulk](/en/aide/souscriptions/faire-des-avenants-en-masse): each bulk amendment is identical to the one made here.
- Changing the payment method is not yet offered as a trigger in amendment templates: for now, it creates a new version but adds no paragraph.

## Frequently asked questions

::accordion
:::accordion-item{label="I edited the subscription, but no amendment was offered."}
The contributor probably has not signed their contract yet: as long as that is the case, the subscription is changed directly. Check the status in the **Historique** (History).
:::
:::accordion-item{label="The amendment does not mention a change I made."}
The amendment template has no paragraph for this data. Cascade flagged it in the form and on the review page: write the change in the amendment text, or add a paragraph to the template: see [Set up the amendment template (conditional paragraphs)](/en/aide/modeles-de-souscription/configurer-le-modele-d-avenant).
:::
:::accordion-item{label="I want to correct the contributor's address or name without an amendment."}
Use **Modifier le contributeur** (Edit the contributor) on the sheet: this information does not go through the amendment.
:::
:::accordion-item{label="I only changed the date or the payment method: what does the amendment contain?"}
Only the template's header and footer, because no paragraph is triggered. Review it before sending it.
:::
::
