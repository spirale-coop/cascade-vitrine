---
title: "Collect payments through Stripe (SEPA direct debit or bank card)"
module: "Payments"
moduleSlug: paiements
order: 2
actors: ["Manager", "Contributor"]
enBref: "The contributor saves their IBAN or card once, then Cascade debits each contribution on its date, without you having to do anything. You follow the debits, step in when one fails, and can stop or resume a mandate."
where: "Contributions › Débits (Debits) ; Subscriptions › Liste des contributeurs (List of contributors) › (the contributor) › Mandat (Mandate) ; Link received by email › Mes informations bancaires (My bank details)"
status: review
needs: ["connecter-le-compte-stripe", "choisir-le-moyen-de-paiement-par-defaut"]
glossary: ["compte-stripe", "contributeur", "contribution", "debit", "delai-de-prelevement", "mandat", "moyen-de-paiement-par-defaut", "paiement", "souscription"]
video: ""
videoStatus: none
---

## Before you start

- The organization's Stripe account must be connected: see [Connect the organization's Stripe account](/en/aide/paiements/connecter-le-compte-stripe).
- The subscription model must offer **Prélèvement SEPA** (SEPA direct debit) (or **Carte bancaire** (Bank card)) and have a direct debit lead time: see [Choose the default payment method and the direct debit lead time](/en/aide/modeles-de-souscription/choisir-le-moyen-de-paiement-par-defaut).
- Card payment is not yet open to all organizations: until it is, only SEPA direct debit appears. When it is, the card follows exactly the same path as SEPA: this article covers both, and says « debit » for the card where the screen says « prélèvement » (direct debit) for SEPA.
- The contributor has no account: everything happens for them through links received by email.

## Steps

### 1. Have the contributor save their payment method

You have nothing to enter yourself. The contributor receives the saving link automatically when they sign their contract: the signed-contract email contains a box **Dernière étape : votre IBAN** (Last step: your IBAN) (or **Dernière étape : votre carte bancaire** (Last step: your bank card)). See [Sign a contract (contributor)](/en/aide/contrats-et-signature/signer-un-contrat).

One exception: when the contributor signs up on their own to a recurring paid model, they save their card when paying the first contribution, without going through this link: see [Subscribe on your own to a paid model (card payment)](/en/aide/souscriptions/souscrire-seul-a-un-modele-payant).

To send them this link again, or request a new one, open the **⋮** menu of their subscription in **Souscriptions** (Subscriptions), or their **Mandat** (Mandate) block in **Liste des contributeurs** (List of contributors), then choose **Demander un mandat SEPA** (Request a SEPA mandate) or **Demander une carte** (Request a card) (**Demander un nouveau mandat SEPA** (Request a new SEPA mandate) or **Demander une nouvelle carte** (Request a new card) if they already have one: the new one replaces the old one). This request is only offered if the contributor has an email address. The link received is valid for 30 days.

![The Mandat (Mandate) block of a contributor without a mandate and the Demander un mandat SEPA (Request a SEPA mandate) button](/aide/encaisser-par-stripe/stripe-01-demander-mandat.png)

![The confirmation window of the mandate request](/aide/encaisser-par-stripe/stripe-02-demande-fenetre.png)

### 2. The contributor saves their IBAN or card

The link opens the **Mes informations bancaires** (My bank details) page. It shows the creditor, the membership, the amount and the next due date. The contributor clicks **Renseigner mon IBAN** (Enter my IBAN) (**Enregistrer ma carte** (Save my card) for a card): they enter their details on Stripe's secure page, then come back to Cascade.

The page then tells them **Tout est en ordre** (Everything is in order) (or **Mandat en cours de validation** (Mandate being validated) / **Carte en cours d'enregistrement** (Card being saved): they have nothing to do, an email will follow). A mandate or card already saved can be replaced with **Enregistrer un nouveau mandat** (Save a new mandate) or **Enregistrer une autre carte** (Save another card). For a card, the debit authorization text is shown when saving.

If the link has expired, the page shows **Ce lien a expiré** (This link has expired): the contributor asks their manager, that is, you, for a new one (step 1).

### 3. The contributor confirms a debit their bank wants to authenticate

A card debit can be put on hold because the bank requires strong authentication. The contributor then receives the email **Action requise : confirmez votre paiement** (Action required: confirm your payment), which states that nothing has been debited for now. The **Confirmer mon paiement** (Confirm my payment) button opens the **Confirmez votre paiement de** (Confirm your payment of) (amount) page, then Stripe's secure page where their bank guides them (code received by text message or approval in their app). The link is valid for 30 days.

Once settled, the page says **Merci, votre paiement est confirmé** (Thank you, your payment is confirmed). If the payment has already been settled or is in progress, it says **Ce paiement ne peut plus être confirmé ici** (This payment can no longer be confirmed here); after 30 days, **Ce lien n'est plus valide** (This link is no longer valid).

### 4. Follow the debits on the Débits page

In the menu, go to **Contributions**, then **Débits** (Debits). This entry only appears if one of your models offers a method collected through Stripe, or if a debit has already gone out. A badge shows the number of debits to handle.

![The Débits (Debits) menu entry, under Contributions](/aide/encaisser-par-stripe/stripe-03-menu-debits.png)

The table lists each debit sent to Stripe: **Contributeur·ice** (Contributor), **Contribution**, **Moyen** (Method), **Demandé le** (Requested on), **Statut** (Status), **Résolu le** (Resolved on) and **Détail** (Detail). By default, the **Statut** (Status) filter is set to **À traiter** (To handle): a failure not yet recovered, a dispute still open, or a debit left **Sans réponse de Stripe** (No response from Stripe). Remove it to see all debits, or choose **En cours** (In progress), **Payé** (Paid), **Échoué** (Failed) or **Contesté** (Disputed). You can also filter by **Moyen de paiement** (Payment method), **Modèle** (Model) and **Date de demande** (Request date), or search for a contributor or an invoice number.

![The Débits (Debits) page, here with no debit sent](/aide/encaisser-par-stripe/stripe-04-page-debits.png)

The **Statut** (Status) column can add **Déclenché à la main** (Triggered by hand) or the dispute status. The **Détail** (Detail) column gives the reason for the failure in French, its code and what you still need to do.

At the top of the page, the box **Paiements dus que le prochain passage ne débitera pas** (Payments due that the next run will not debit) counts the payments due that Cascade will not debit (contribution not yet invoiced, no active mandate, expired card, amount out of limits…). Each reason is a button that opens the list to correct. Normal waits (not yet invoiced, already paid…) are grouped below, under **En attente** (Pending). Cascade sends nothing in bulk from this box.

### 5. Schedule a debit by hand

When a debit has failed, or the contribution is only partially paid, Cascade does not retry: it waits for your decision. In **Contributions**, open the **⋮** menu at the end of the contribution's row and choose **Déclencher le prélèvement** (Trigger the direct debit). This action is only offered if nothing else would block the debit (active mandate, operational Stripe account, amount within limits).

The **Déclencher le prélèvement ?** (Trigger the direct debit?) window gives you the date: in 2 days, the shortest notice. The debit goes out at the automatic run on that day. The contributor receives the email **Prélèvement de … programmé le …** (Direct debit of … scheduled on …) (**Débit de … programmé le …** (Debit of … scheduled on …) for a card), which serves as their notice. If they have no address, the window tells you so and nothing goes out to them. Click **Confirmer** (Confirm).

The contribution then shows **Débit déclenché à la main** (Debit triggered by hand).

### 6. Revoke or restore a mandate

To stop a contributor's debits, open their **Mandat** (Mandate) block in **Liste des contributeurs** (List of contributors), or the **⋮** menu of their subscription or contribution, and choose **Révoquer le mandat** (Revoke the mandate). The **Révoquer le mandat ?** (Revoke the mandate?) window states that upcoming debits are stopped, that a debit already sent continues, that nothing is deleted at Stripe and that the contributor is notified by email (or not, if they have no address). Click **Confirmer** (Confirm).

![The Mandat (Mandate) block of a contributor whose SEPA mandate is in order, with the Révoquer le mandat (Revoke the mandate) and Demander un nouveau mandat SEPA (Request a new SEPA mandate) buttons](/aide/encaisser-par-stripe/stripe-05-bloc-mandat.png)

![The Révoquer le mandat ? (Revoke the mandate?) window](/aide/encaisser-par-stripe/stripe-06-revocation-fenetre.png)

To resume, choose **Rétablir le mandat** (Restore the mandate) and confirm in the **Rétablir le mandat ?** (Restore the mandate?) window. Cascade first checks with Stripe: if the mandate or card is no longer valid there, restoring is refused and you must request a new mandate (step 1). If a refused debit is relaunched, the window and the confirmation message give its date.

Restoring is only possible for a mandate revoked by a manager, or a card that the bank has permanently refused. A replaced mandate, one declared invalid by the bank, an expired card, a method removed at Stripe or a lost dispute cannot be restored: request a new mandate or a new card.

## What happens next?

- **Debit on the scheduled date**: every day, Cascade asks Stripe for the debits that have fallen due. The payment changes to **En cours** (In progress), then **Payé** (Paid) or **Échoué** (Failed) depending on the bank's response. See [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour). A debit is never sent if the contribution is not yet invoiced or is already paid, if another debit is in progress or has failed, if the Stripe account is not operational, if there is no active mandate, if the card has expired, or if the amount is below €0.50 or above the method's ceiling (€10,000 by SEPA, €999,999.99 by card).
- **Invoice and notice**: the invoice, or the payment request, serves as notice to the contributor. Its email announces the debit date. See [Email the invoice to the contributor](/en/aide/facturation/envoyer-la-facture-par-e-mail).
- **After saving**: the contributor receives **Mandat enregistré** (Mandate saved) (**Carte enregistrée** (Card saved)), with the list of their upcoming debits.
- **After a failure**: nothing goes out again on its own. The debit goes out again when the contributor saves a new mandate or a new card, or when you restore the mandate, 2 days later at the earliest. Otherwise, schedule it yourself (step 5) or record a payment. For a refused card, the contributor receives **Paiement par carte refusé** (Card payment refused), with an **Enregistrer une autre carte** (Save another card) button.
- **Mandate stopped by Cascade**: if the bank or Stripe ends a mandate (lost or stolen card, authorization withdrawn, expired card, method deleted at Stripe, disputed debit), the contributor receives **Votre mandat de prélèvement est révoqué** (Your direct debit mandate is revoked) (or **Votre carte bancaire est révoquée** (Your bank card is revoked)) with the reason, the amounts that **Reste à régler** (Remain to be paid) and a button to save a new mandate. These remaining amounts are not debited as long as no new mandate exists. When you revoke it yourself, they receive **… a révoqué votre mandat de prélèvement** (… has revoked your direct debit mandate), with no button.
- **After a restoration**: they receive **… a rétabli votre mandat** (… has restored your mandate), with the list of debits that will go out and their dates.
- **Expiring card**: an email invites them each time to save a new card before it expires.
- **Payment entered by hand**: if you record a payment on a contribution for which a debit is scheduled, the **Ajouter un paiement** (Add a payment) window warns you that this debit will be cancelled. After saving, the message tells you whether the contributor has been notified, and they receive **Prélèvement du … annulé : paiement reçu** (Direct debit of … cancelled: payment received). See [Mark a contribution as paid](/en/aide/paiements/marquer-une-contribution-comme-payee).
- **Accounting reconciliation**: the invoice number is included in the payment description at Stripe, which lets Pennylane match it to the invoice. See [Export sales to accounting (accounting account, project code, budget code)](/en/aide/facturation/exporter-les-ventes-vers-la-comptabilite).

## Good to know

- A contributor has at most one active mandate per method: a new one replaces the old one. The same contributor can have both a SEPA mandate and a card, each serving the subscriptions paid by its method.
- The emails for these events go to the contributor. You follow failures, disputes and unanswered debits on the **Débits** (Debits) page.
- A debit of less than €0.50 is never sent.
- The balance of a partially paid contribution is never debited automatically: schedule it with **Déclencher le prélèvement** (Trigger the direct debit). The same goes for the remainder after a debit is cancelled by a payment entered by hand.
- A mandate cannot be revoked or restored for an ended subscription.
- A dispute (the contributor contests a debit with their bank) appears in **Débits** (Debits). If it is lost, the mandate is stopped.

## Frequently asked questions

::accordion
:::accordion-item{label="The contributor says they no longer have their saving link."}
Send them a new link with **Demander un mandat SEPA** (Request a SEPA mandate) or **Demander une carte** (Request a card) from the ⋮ menu of their subscription or their **Mandat** (Mandate) block. The link is valid for 30 days.
:::
:::accordion-item{label="A debit failed: what should I do?"}
Open **Contributions › Débits** (Debits): the **Détail** (Detail) column gives the reason and the next step. Depending on the case, request a new mandate or a new card, or schedule the debit with **Déclencher le prélèvement** (Trigger the direct debit), or record the payment received another way.
:::
:::accordion-item{label="I can't see the Débits entry in the menu."}
It only appears if a model of your Cascade offers SEPA direct debit (or the card, once it is open), or if a debit has already gone out.
:::
::
