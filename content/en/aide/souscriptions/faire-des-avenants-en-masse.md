---
title: "Make amendments in bulk"
module: "Subscriptions"
moduleSlug: souscriptions
order: 5
actors: ["Manager"]
enBref: "Apply the same change of amount and/or end date to all the subscriptions of a model in one go: each contributor receives their own amendment, without having to open the subscriptions one by one."
where: "Subscriptions › Bulk actions › Make amendments in bulk"
status: review
needs: ["faire-un-avenant", "configurer-le-modele-d-avenant"]
glossary: ["avenant", "avenant-en-masse", "contributeur", "date-de-fin", "date-de-prise-d-effet", "declencheur-d-un-paragraphe-d-avenant", "modele-d-avenant", "modele-de-souscription", "montant-ht", "souscription", "version"]
video: ""
videoStatus: none
---

## Before you start

- You need a recurring or permanent **subscription model** with a contract, whose **amendment template** is filled in, with a paragraph for each change you want to make: a paragraph triggered by the **Montant HT** (Amount excl. VAT) for a new amount, another triggered by the **Date de fin** (End date) for a new end date. See [Set up the amendment template (conditional paragraphs)](/en/aide/modeles-de-souscription/configurer-le-modele-d-avenant).
- The subscriptions concerned must have been signed by the contributor: it is the same rule as for [Make an amendment](/en/aide/souscriptions/faire-un-avenant), of which each bulk amendment is an exact copy (new version, same text, same sending). Subscriptions that cannot receive it are set aside at step 4, with their reason.
- A bulk amendment covers **a single model** at a time.

## Steps

### 1. Open the wizard

In the menu, go to **Souscriptions** (Subscriptions, the list of subscriptions), click **Actions en masse** (Bulk actions), then **Faire des avenants en masse** (Make amendments in bulk). The wizard opens with four steps at the top: **Modèle** (Model), **Modifications** (Changes), **Souscriptions** (Subscriptions) and **Avenant** (Amendment). You can leave it at any time with **Quitter** (Quit) (a confirmation is asked if you have already made choices) and go back with **Précédent** (Previous). Nothing is saved before the final click.

![The Actions en masse (Bulk actions) menu on the list of subscriptions](/aide/faire-des-avenants-en-masse/avenants-en-masse-01-menu.png)

### 2. Choose the model

At the **Modèle** (Model) step, choose the subscription model concerned among the cards offered. They recall the rhythm, signature and invoicing of each model. Only models that can receive a bulk amendment are offered. If there are none, the wizard tells you so and sends you to the list of subscription models. Then click **Suivant** (Next).

![The subscription model cards, with the chosen model](/aide/faire-des-avenants-en-masse/avenants-en-masse-02-modele.png)

### 3. Say what changes

At the **Modifications** (Changes) step, tick **Nouveau montant** (New amount), **Nouvelle date de fin** (New end date), or both: each subscription then receives a single amendment, which carries both changes.

- **Nouveau montant** (New amount): choose the **Type de variation** (Type of change) (**En pourcentage (%)** (As a percentage (%)) or **En euros (€)** (In euros (€))), then enter the **Variation du montant HT** (Change in the amount excl. VAT). It is a difference applied to the **Montant HT** (Amount excl. VAT) of each subscription, rounded to the cent: a negative number is a decrease (for example 3 for +3%, −2.5 for −2.5%), and 0 is refused. This card is not available if the amount is not set subscription by subscription (single price, free or adaptive amount): the wizard then explains it.
- **Nouvelle date de fin** (New end date): the same date for all subscriptions. It can be earlier than the current end, but not before the effective date. If it goes beyond the end of the model, a **Repousser aussi la fin du modèle** (Also push back the end of the model) box appears, ticked by default: untick it and the subscriptions whose new end would go beyond the model's will be set aside.
- **Date de prise d'effet** (Effective date): shared by both changes. It must be the first day of a period of the model (the 1st of the month for a monthly model, for example). By default, it is the start of the next period.

If the amendment template has no paragraph for a ticked change, an alert in the card tells you so, with a **Modifier le modèle de souscription** (Edit the subscription model) button, and **Suivant** (Next) stays blocked: without a paragraph, the amendment would not say what changes.

![The Nouveau montant (New amount) card, with a 3% change](/aide/faire-des-avenants-en-masse/avenants-en-masse-03a-montant.png)

![The Nouvelle date de fin (New end date) card, with the box to also push back the end of the model](/aide/faire-des-avenants-en-masse/avenants-en-masse-03b-date-fin.png)

![The alert when the amendment template has no paragraph for the end date](/aide/faire-des-avenants-en-masse/avenants-en-masse-03c-garde-fou.png)

### 4. Choose the subscriptions

At the **Souscriptions** (Subscriptions) step, all the subscriptions that can receive the amendment are ticked. For each one, the old value is struck through, followed by the new one; a **Fin avancée** (End brought forward) badge flags a new end date earlier than the current one. Untick those that should not be included. The search bar filters by contributor or by resource, and **Tout sélectionner** (Select all) follows the search: with an active search, it ticks or unticks all the matching subscriptions, on all pages. The counter (« 13 souscriptions sélectionnées » (13 subscriptions selected)) counts the whole selection.

![The list of ticked subscriptions, with the old and new value](/aide/faire-des-avenants-en-masse/avenants-en-masse-04a-souscriptions.png)

Below, **Ne peuvent pas recevoir cet avenant** (Cannot receive this amendment) lists the other subscriptions with their reason, and a link to each one (opened in a new tab, so as not to lose your input) to fix it: subscription ended, or ending before the effective date, contract not yet sent or not yet signed by the contributor, amendment already awaiting sending or signature, current version later than the effective date, new amount zero or negative, no change, end of the model exceeded, or resource already occupied over the new period.

![The list of subscriptions set aside, with their reason](/aide/faire-des-avenants-en-masse/avenants-en-masse-04b-exclues.png)

### 5. Review the amendment text

At the **Avenant** (Amendment) step, the text is split like the amendment template: the **En-tête** (Header), one block per paragraph concerned by the chosen changes, then the **Pied de page** (Footer). You edit the text of each block as usual, with the data in square brackets taking the values of each subscription. However, you cannot change what triggers a paragraph: the triggers stay those of the amendment template and are shown under each block (« Affiché si l'une de ces données change : Montant HT » (Shown if one of these data changes: Amount excl. VAT)).

A paragraph is included in a subscription's amendment only if its value changes for that subscription. Each block therefore shows « Repris dans N avenants sur M » (Included in N amendments out of M).

![The amendment text split into header, paragraphs and footer](/aide/faire-des-avenants-en-masse/avenants-en-masse-05-texte.png)

Below, **Aperçu** (Preview) shows the amendment as the contributor of your choice (**Aperçu pour** (Preview for)) will receive it, with their own values; it follows your input.

![The amendment preview for a contributor](/aide/faire-des-avenants-en-masse/avenants-en-masse-06-apercu.png)

### 6. Choose the signature and send

Under the preview, the **Signature** section offers two cards: **Signature électronique** (Electronic signature) (each contributor receives their amendment by email to sign it online) or **Déjà signés** (Already signed) (the amendments were signed outside Cascade: they are recorded as signed, without an email). Finally, click the button at the top right: **Envoyer les N avenants** (Send the N amendments) with the electronic signature, or **Enregistrer les N avenants** (Save the N amendments) with **Déjà signés** (Already signed) (in the singular, « l'avenant » (the amendment), if there is only one).

![The choice of signature](/aide/faire-des-avenants-en-masse/avenants-en-masse-07-signature.png)

![The Envoyer les 13 avenants (Send the 13 amendments) button, at the top right](/aide/faire-des-avenants-en-masse/avenants-en-masse-08-envoyer.png)

## What happens next?

- After confirmation, the amendments are sent in the background, one per subscription. You go back to the list of subscriptions, which shows « Les N avenants sont en cours d'envoi. » (The N amendments are being sent.).
- A subscription that can no longer receive the amendment in the meantime (for example because an amendment was made to it individually) is simply skipped: the others are sent.
- If the **Repousser aussi la fin du modèle** (Also push back the end of the model) box was ticked, the end of the model is pushed back at the time of sending.
- For each subscription, what follows is the same as in [Make an amendment](/en/aide/souscriptions/faire-un-avenant): the contributor receives an email to sign ([Sign a contract (contributor)](/en/aide/contrats-et-signature/signer-un-contrat)), then the signer countersigns ([Countersign a contract (signer)](/en/aide/contrats-et-signature/contresigner-un-contrat)). You can follow each amendment in the subscription's **Historique** (History) ([View a subscription's version history](/en/aide/souscriptions/consulter-l-historique-des-versions)), send a reminder ([Resend the invitation to sign](/en/aide/contrats-et-signature/relancer-l-invitation-a-signer)) or cancel it as long as it is not signed on both sides ([Cancel a subscription](/en/aide/souscriptions/annuler-une-souscription)), one by one.
- As long as an amendment is not signed, the subscription keeps producing its contributions with the old values. Once it is signed, the uninvoiced automatic contributions from the effective date are recreated with the new values: see [Generate recurring contributions automatically](/en/aide/contributions/generer-automatiquement-les-contributions-recurrentes).

## Good to know

- The text is frozen at the time of sending: if the amendment template is edited afterwards, the amendments already sent keep the text sent. If the amendment template is edited *while* you are filling in the wizard, sending is refused with the message « Le modèle d'avenant a été modifié depuis l'affichage du texte : rechargez la page pour repartir du modèle à jour. » (The amendment template has been edited since the text was displayed: reload the page to start again from the updated template.).
- If part of the selection has become ineligible at the time of sending, the subscriptions concerned are set aside without blocking the others; sending is refused only if none remain.
- « En attente de signature » (Awaiting signature) means not yet signed by the contributor: the contributor's signature is enough, without waiting for the countersignature, as for an amendment made individually.
- Input limits: a percentage change ranges from −99.99% to 1,000% (two decimals at most); a change in euros is limited to €1,000,000 in either direction.
- With a permanent model, which has no period, the effective date is free and defaults to today's date.
- For now, no notification warns you when an amendment could not be sent in the background: check that each expected subscription does appear with its amendment to sign.
- To create the subscriptions themselves in bulk, see [Invite several contributors in bulk](/en/aide/souscriptions/inviter-plusieurs-contributeurs-en-masse).

## Frequently asked questions

::accordion
:::accordion-item{label="A subscription does not appear in the list at step 4."}
Look for its name under **Ne peuvent pas recevoir cet avenant** (Cannot receive this amendment): the reason is written there, with a link to fix the subscription. Most often, its contract is not yet signed by the contributor or an amendment is already in progress.
:::
:::accordion-item{label="The « Nouveau montant » card is greyed out."}
The model's amount is not set subscription by subscription (single price, free or adaptive). A bulk amendment can change the amount only for models where each subscription has its own.
:::
:::accordion-item{label="The wizard refuses to move on and mentions a missing paragraph."}
The amendment template has no paragraph triggered by the chosen change. Complete it with the **Modifier le modèle de souscription** (Edit the subscription model) button, then restart the wizard: see [Set up the amendment template (conditional paragraphs)](/en/aide/modeles-de-souscription/configurer-le-modele-d-avenant).
:::
::
