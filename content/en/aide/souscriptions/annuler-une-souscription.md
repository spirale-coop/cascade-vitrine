---
title: "Cancel a subscription"
module: "Subscriptions"
moduleSlug: souscriptions
order: 1
actors: ["Manager"]
enBref: "Cancel a subscription as long as its contract is not signed by both parties: it is then permanently deleted, along with its contract."
where: "Subscriptions › (the contributor) › Cancel"
status: review
needs: ["creer-une-souscription"]
glossary: ["avenant", "contrat", "contributeur", "historique", "souscription", "version"]
video: ""
videoStatus: none
---

## Before you start

- You need a subscription whose contract is not yet signed by both parties (contributor and signer). A subscription without a contract (simple membership, or contract not yet created) can also be cancelled, subject to the conditions on contributions and direct debits given below. See [Create a subscription (invite a contributor)](/en/aide/souscriptions/creer-une-souscription).
- Once the contract is signed by both parties, the subscription can no longer be cancelled: the **Annuler** (Cancel) button no longer appears. To change its settings, make an amendment: see [Make an amendment](/en/aide/souscriptions/faire-un-avenant).

## Steps

### 1. Open the subscription

In the menu, go to **Souscriptions** (Subscriptions), then click the contributor's name. You land on their subscription's sheet, read-only (the latest version, if there are several).

![The list of subscriptions, with the name of the contributor to open](/aide/annuler-une-souscription/annuler-souscription-01-liste.png)

### 2. Find the Cancel button

When the subscription has only one version and no contract (the **Historique** (History) is then not displayed), the red **Annuler** (Cancel) button is at the top right of the sheet. It cancels this version. As soon as the **Historique** (History) is displayed, you cancel from the row of the version concerned (see below).

![The Annuler (Cancel) button at the top right of the sheet](/aide/annuler-une-souscription/annuler-souscription-02-bouton-fiche.png)

The **Historique** (History) block, under the sheet, offers an **Annuler** (Cancel) button on versions whose contract is not signed, subject to the conditions on contributions and direct debits. It is used to cancel a specific version. On an amendment not yet signed, the button is called **Retirer l'avenant** (Withdraw the amendment), with below it « Pas encore signé : vous pouvez retirer l'avenant, le contrat signé continue. » (Not yet signed: you can withdraw the amendment, the signed contract continues.): the **Retirer cet avenant ?** (Withdraw this amendment?) window recalls what it changes and states that the signed contract continues unchanged; its buttons are **Garder l'avenant** (Keep the amendment) and **Retirer l'avenant** (Withdraw the amendment). You then return to the previous version with the message « L'avenant a été retiré. Le contrat signé continue. » (The amendment has been withdrawn. The signed contract continues.) (see [View a subscription's version history](/en/aide/souscriptions/consulter-l-historique-des-versions)).

![The Annuler (Cancel) button of a version in the Historique (History) block](/aide/annuler-une-souscription/annuler-souscription-03-bouton-historique.png)

### 3. Confirm the cancellation

A window warns you: « Vous êtes sur le point d'annuler la signature du contrat de cette souscription. » (You are about to cancel the signature of this subscription's contract.) It specifies that all the subscription's data will be deleted. Click **Confirmer** (Confirm). The **Annuler** (Cancel) button of this window closes it without deleting anything.

![The confirmation window and its Confirmer (Confirm) button](/aide/annuler-une-souscription/annuler-souscription-04-confirmation.png)

You go back to the list of subscriptions, with the message « La souscription a bien été supprimée. » (The subscription has been deleted.)

![The list of subscriptions after the cancellation, with the confirmation message](/aide/annuler-une-souscription/annuler-souscription-05-resultat.png)

## What happens next?

- **What is deleted**: the cancelled version and its contract. If it was the only version, the subscription disappears entirely from the list. The contributor also disappears from your Cascade if they have no other subscription with you.
- **If there were other versions** (for example a withdrawn amendment): the previous versions are kept and the subscription stays in the list. You return to the previous version (the message is « La révision a bien été annulée. » (The revision has been cancelled.) for a revision), and no longer to the list.
- **Contributions**: for a model with a contract, no contribution is generated automatically before both parties have signed (see [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour)). In simple membership, cancellation is still possible even if contributions exist: pending contributions and their unpaid payments are deleted. It is not possible if a contribution is invoiced, paid or corrected by a credit note from another version.
- **Contributor**: no email is sent to inform them of the cancellation. Remember to let them know yourself if they had already received an invitation.

## Good to know

- Cancellation is permanent: nothing can be recovered. To start over, create a new subscription for this contributor.
- If a contribution is invoiced, paid or corrected by a credit note from another version, the **Annuler** (Cancel) button is unavailable.
- While a SEPA direct debit is in progress, cancellation is refused with the message « Un prélèvement est en cours sur cette souscription : elle ne peut pas être annulée avant son résultat. » (A direct debit is in progress on this subscription: it cannot be cancelled before its result.) The **Annuler** (Cancel) button in the History is then unavailable. Try again when the payment has changed to **Payé** (Paid) or **Échoué** (Failed).
- There is no cancel button once the contract is signed by both parties, whatever the date of the subscription.
- Cancelling is not the same as editing: to correct an amount or a date before the signature, use [Edit a subscription](/en/aide/souscriptions/modifier-une-souscription) instead.
- Contracts added without a signature are considered signed: their subscription can therefore no longer be cancelled. See [Add a contract without a signature (already signed on paper)](/en/aide/contrats-et-signature/ajouter-un-contrat-sans-signature).

## Frequently asked questions

::accordion
:::accordion-item{label="I don't see the Cancel button."}
The contract of this version may be signed by the contributor and the signer: in that case, make an amendment to change the settings. The button can also be unavailable if a contribution is invoiced, paid or corrected by a credit note from another version, or, in the History, if a direct debit is in progress.
:::
:::accordion-item{label="The contributor has already signed, but not the signer. Can I cancel?"}
Yes, subject to the conditions on contributions and direct debits: as long as the signer has not countersigned, the contract is not signed by both parties (see [Countersign a contract (signer)](/en/aide/contrats-et-signature/contresigner-un-contrat)).
:::
:::accordion-item{label="I cancelled by mistake."}
You need to recreate the subscription from scratch and send the invitation to the contributor again.
:::
::
