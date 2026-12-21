---
title: "Subscribe on your own to a paid model (card payment)"
module: "Subscriptions"
moduleSlug: souscriptions
order: 9
actors: ["Contributor", "Manager"]
enBref: "A contributor signs up on their own from the public link of a paid subscription model, then pays by bank card: you do not step in, and the subscription is only created once the payment is confirmed."
where: "Model's self-service subscription link › Payer par carte (Pay by card)"
status: review
needs: ["creer-un-modele-de-souscription", "connecter-le-compte-stripe", "choisir-le-moyen-de-paiement-par-defaut"]
glossary: ["compte-stripe", "contributeur", "contribution", "creneau", "delai-de-prelevement", "lien-permanent", "modele-de-souscription", "montant-fixe-par-le-gerant", "paiement", "permanente", "ponctuel", "recurrent", "ressource", "signataire", "souscription", "souscription-autonome"]
video: ""
videoStatus: none
---

## Before you start

The following is prepared on the manager's side, once and for all:

- The subscription model must be compatible with self-service subscription: amount **Fixé dans le modèle** (Set in the model) and greater than €0, **Carte bancaire** (Bank card) among the authorized payment methods, a direct debit lead time filled in, membership **Sans signature** (Without signature) or **Conditions** (Terms), and either no resource type, or a one-off model linked to a non-archived resource type. See [Create a subscription model](/en/aide/modeles-de-souscription/creer-un-modele-de-souscription) and [Choose the default payment method and the direct debit lead time](/en/aide/modeles-de-souscription/choisir-le-moyen-de-paiement-par-defaut).
- The organization's Stripe account must be connected and able to collect card payments. See [Connect the organization's Stripe account](/en/aide/paiements/connecter-le-compte-stripe).
- On the model's page, in the **Souscription autonome** (Self-service subscription) card, click **Activer la souscription autonome** (Enable self-service subscription). If the model is not compatible, the card shows **Ce modèle ne permet pas encore la souscription autonome** (This model does not yet allow self-service subscription) with the reason. Then copy the link address and share it: it contains nothing personal. **Régénérer le lien** (Regenerate the link) replaces the address (the old one stops working) and **Désactiver** (Disable) cuts it off.
- To keep a resource or a slot from being offered for a given period, see [Make a resource unavailable for a period](/en/aide/ressources/rendre-une-ressource-indisponible).

The following steps are the contributor's, who has no account: they only go through this link and the emails they receive.

## Steps

### 1. Open the model's link

The **Souscrire à** (Subscribe to) page (followed by the model's name) shows the price to pay, for example « 50,00 € TTC par mois » (€50.00 incl. VAT per month) for a recurring model, or « 50,00 € TTC » (€50.00 incl. VAT) for a one-off or permanent model. The full form is offered directly.

If you are already a contributor, click **Déjà contributeur ? Recevoir un lien par e-mail** (Already a contributor? Receive a link by email) instead: see step 2. Models reserved for certain contributors, or free ones, only show the email address field.

### 2. Fill in your details and your organization

Under **Vos coordonnées** (Your details), enter **Votre nom** (Your name) and **Adresse e-mail** (Email address): these are the signer's. Under **Votre structure** (Your organization), **Nom de la structure** (Organization name) is optional: leave it empty to use your name.

When the model's sending method is the invoice, Cascade also asks for the billing address: **Pays** (Country), **Adresse** (Address), **Code postal** (Postcode), **Ville** (City), then the organization's identification number and **N° TVA** (VAT number) if it has one.

**If your address is already known to Cascade** (you are already a contributor), the page does not make you pay right away: it answers you as it would any other address, **Vérifiez votre boîte mail** (Check your mailbox), and what you entered about yourself is ignored. You receive a personal link, valid for 24 hours. It opens the **Souscrire à** (Subscribe to) page where you choose, under **Pour quelle structure souscrivez-vous ?** (Which organization are you subscribing for?), the organization concerned (an organization that already has a current subscription to this model is flagged with **Déjà une souscription en cours** (Already a current subscription)). If the model has terms, you fill in their fields, read the text and tick **J’ai lu les conditions et je les accepte** (I have read and accept the terms): without this, the payment button stays greyed out. Then continue to step 3 or 4.

### 3. Choose the resource and the slot

This step only exists for a model linked to a resource type (a room, a desk…). The steps follow one another: **Que souhaitez-vous réserver ?** (What would you like to book?), then **Choisissez votre créneau** (Choose your slot), then **Vérifiez votre réservation** (Check your booking). Only the days or slots still free are offered, without the reason for those that are not. The summary lets you go back with **Modifier le créneau** (Change the slot) or **Changer de ressource** (Change resource). A slot that someone else is in the middle of paying for is not offered either.

### 4. Click Payer par carte

The final button is called **Payer par carte** (Pay by card). Below the form, a reminder states « Paiement sécurisé par Stripe. Vous recevrez une confirmation par e-mail. » (Payment secured by Stripe. You will receive a confirmation by email.) The button locks during the redirection, so that a second click does not open a second payment. The price and the start date are fixed at that moment: they are the ones you saw, even if the payment is completed after midnight.

### 5. Pay on Stripe's secure page

You are sent to a card payment page hosted by Stripe. It stays open for 31 minutes. On a recurring model, a text asks for your authorization to debit the card on the following due dates; on a one-off or permanent model, the card is not kept.

### 6. Find the return page

After the payment, you come back to Cascade. The page depends on what happened:

- **Merci, votre souscription est confirmée** (Thank you, your subscription is confirmed): the subscription is created. The page shows the model, the organization, the resource and the slot, the amount received and the payment reference.
- **Paiement en cours de traitement** (Payment being processed): the bank has not confirmed yet. The page refreshes by itself every 3 seconds, 10 times, then offers **Actualiser** (Refresh).
- **Paiement annulé** (Payment cancelled) or **Le délai de paiement est dépassé** (The payment time limit has passed): the card was not debited and nothing is recorded. The **Recommencer** (Start again) button restarts the process.
- **Paiement reçu, souscription non enregistrée** (Payment received, subscription not recorded): the payment arrived but the subscription could not be created (see « Good to know »). The page gives the organization's contact details.

## What happens next?

- **Subscription**: it is created when the payment is confirmed, and not before. For an unknown address, Cascade creates the contributing organization at that moment, with the signer as contact: their address is known the next time. For a known address, the subscription is created on the chosen organization.
- **Payment**: the first contribution is settled by this card payment. You can find it in [View and filter contributions](/en/aide/contributions/consulter-et-filtrer-les-contributions), and the subscription in [View and filter subscriptions](/en/aide/souscriptions/consulter-et-filtrer-les-souscriptions).
- **Email**: the contributor receives a confirmation email, which states the amount received and the payment reference.
- **Recurring model**: the card is kept, and the following contributions are debited without anyone having to do anything, as described in [Collect payments through Stripe (SEPA direct debit or bank card)](/en/aide/paiements/encaisser-par-stripe). The contributions themselves are created like the others: see [Generate recurring contributions automatically](/en/aide/contributions/generer-automatiquement-les-contributions-recurrentes) and [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour).
- **Booking**: the slot appears in the resource's occupancy, see [Track resource occupancy](/en/aide/ressources/suivre-l-occupation-des-ressources).

## Good to know

- **Nothing is recorded before payment.** As long as the person has not paid, there is no subscription, no contributor and no contribution.
- **The slot is held during payment**, for about 30 minutes: it is no longer offered to anyone else and can no longer be booked, through the link or by you. Cancelling the payment does not free the slot right away: it is freed at the end of this time.
- **A payment is never taken twice**: if the same address restarts a payment while a first one has already been settled, it is sent back to the return page of the settled payment, and the payment pages opened earlier are closed.
- **Payment received but subscription not recorded**: if a payment succeeds but the subscription can no longer be created (slot taken in the meantime, amount or model changed, organization no longer authorized), nothing is recorded and the Cascade team is alerted. There is no automatic refund: it is done by hand, using the organization's contact details shown on the page.
- **No matching with an existing organization** for an unknown address: a new organization is created, even if the same identification number already exists.
- **Card no longer usable**: if the Stripe account can no longer collect card payments after enabling, the link stays active but the paid path shows « La souscription n'est pas possible pour le moment, contactez » (Subscription is not possible at the moment, contact) followed by your organization. The model's **Souscription autonome** (Self-service subscription) card then shows an alert with the reason.
- **SEPA direct debit** is not offered in this path: payment is by card only, for now.
- **Requests in progress** are followed in **Souscriptions › Demandes de souscription** (Subscriptions › Subscription requests), separately from the lists of subscriptions and contributions.
- The number of form submissions is limited per visitor and per link.

## Frequently asked questions

::accordion
:::accordion-item{label="My card was debited but the page says the subscription is not recorded."}
The payment did arrive but the subscription could not be created: the organization will contact you to refund you or sort it out. The contact address is shown on the page.
:::
:::accordion-item{label="I closed the payment page without paying."}
Nothing was debited or recorded. Reopen the model's link and start again. If your address is already known, the link received by email expires with the payment page: request a new one from the model's link.
:::
:::accordion-item{label="The slot I wanted is no longer offered."}
Someone is probably paying for it: it is held for about 30 minutes, then offered again if it is not paid.
:::
:::accordion-item{label="I am already a contributor: why do I have to go through an email?"}
To identify you: Cascade does not make you pay before checking your address, then you choose the organization concerned.
:::
::
