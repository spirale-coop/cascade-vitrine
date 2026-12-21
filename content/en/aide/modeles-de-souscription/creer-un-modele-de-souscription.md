---
title: "Create a subscription model"
module: "Subscription models"
moduleSlug: modeles-de-souscription
order: 5
actors: ["Manager"]
enBref: "A subscription model groups the settings shared by several subscriptions: recurrence, sending method, payment method, receipt and, if needed, contract and amendments or conditions to accept. The form takes one step with Simple membership, two with Membership with conditions, three with a contract."
where: "Subscription models › Create a model"
status: review
needs: ["consulter-la-liste-des-modeles"]
glossary: ["modele-de-souscription", "section-informations-generales", "section-mode-d-adhesion", "section-mode-d-envoi", "section-montant-de-contribution", "section-moyen-de-paiement", "section-recu-de-contribution", "section-recurrence"]
video: ""
videoStatus: none
---

## Before you start

- If you want to offer payment by **Prélèvement SEPA** (SEPA direct debit), the organization's online payment account must be connected and operational (see [Connect the organization's Stripe account](/en/aide/paiements/connecter-le-compte-stripe)). Otherwise a warning is displayed in the form.
- If you want contributors to sign a contract or conditions, prepare the text: you write it in the form, with data that fills in by itself.
- Nothing is saved until you click the create button at the last step. You can go back with **Précédent** (Previous) without losing anything.

## Steps

### 1. Open the creation form

In the menu, go to **Modèles de souscription** (Subscription models), then click **Créer un modèle** (Create a model). The form opens on the **Configuration générale** (General configuration) step.

![The list of subscription models and the Créer un modèle (Create a model) button](/aide/creer-un-modele-de-souscription/creer-modele-souscription-01-ouvrir.png)

### 2. Fill in the general information

Give the model a **Nom** (Name), the one you will find in the lists and when creating a subscription. Choose the applicable **Taux de TVA** (VAT rate) (for example 20%).

![The model's general information](/aide/creer-un-modele-de-souscription/creer-modele-souscription-02-informations.png)

### 3. Choose the recurrence

In the recurrence section, three choices:

- **Récurrent** (Recurring): the contribution comes back at regular intervals. Then choose the cycle (**Mois** (Month) for now: **Semaine** (Week), **Trimestre** (Quarter) and **Année** (Year) are shown but greyed out) and, if you wish, a default end date for subscriptions. Leave checked or uncheck the **Prorata** (Pro rata) box: checked by default, it prorates the first and last periods by the number of days; unchecked, any period started is due in full.
- **Ponctuel** (One-time): a single contribution, on the subscription's start date.
- **Permanent**: a single contribution on the start date, with no planned end.

For **Permanent**, no additional field appears. For **Ponctuel** (One-time), a **Précision des dates** (Date precision) field is added, with two choices: **À la journée** (By the day) and **À l'heure** (By the hour).

![The Récurrent (Recurring) choice with its cycle and its default end date](/aide/creer-un-modele-de-souscription/creer-modele-souscription-03a-recurrent.png)

![The Ponctuel (One-time) choice and its Précision des dates (Date precision) field](/aide/creer-un-modele-de-souscription/creer-modele-souscription-03b-ponctuel.png)

### 4. Choose the contribution amount

Two options are offered. With **Fixé par le gérant** (Set by the manager) (the default choice), you enter the amount yourself when creating each subscription: nothing to set here. With **Fixé dans le modèle** (Set in the model), you fill in a **Prix HT** (Price excl. VAT) in the model: each subscription takes it over without being able to change it, and changing it later does not change existing subscriptions. **Fixé par le contributeur** (Set by the contributor) and **Adaptative** (Adaptive) are announced as "coming soon".

![The contribution amount options](/aide/creer-un-modele-de-souscription/creer-modele-souscription-04-montant.png)

### 5. Set the sending method

With **Facture** (Invoice), you fill in a **Désignation** (Invoice description) (the label that will appear on the invoice), the **Type d'opération** (Operation type), the **Délai de paiement** (Payment terms) and the number of days before the contribution date from which the invoice is created automatically. The **Email** option is announced as "coming soon" and cannot be chosen.

In the collapsible **Comptabilité** (Accounting) section, fill in the **Compte comptable de produit** (Revenue accounting account) and the **Code budget** (Budget code) when they are offered. The account is required as soon as the organization has at least one revenue-type account; the budget code is required as soon as it has at least one budget-role category. Otherwise, the corresponding fields are hidden and a link leads to the Cascade settings. A model without invoice sending has neither a revenue accounting account nor a budget code.

![The settings of the Facture (Invoice) sending method](/aide/creer-un-modele-de-souscription/creer-modele-souscription-05-mode-envoi.png)

### 6. Choose the default payment method

Five methods are offered: **Carte bancaire** (Bank card), **Virement SEPA** (SEPA transfer), **Prélèvement SEPA** (SEPA direct debit), **Espèces** (Cash) and **Chèque** (Cheque). The direct debit lead time field (**Prélever … jours après l'échéance de la facture** (Debit … days after the invoice due date)) is shown whatever the method chosen and is required for **Prélèvement SEPA**: a negative number debits before the due date, and an example of dates is shown under the field. With **Prélèvement SEPA**, at least 2 days are required between the invoice and the direct debit, automatic invoicing must be active, and a warning tells you when the notice period is shortened (between 2 and 13 days). Another warning is displayed if the online payment account is not operational. See [Choose the default payment method and the direct debit lead time](/en/aide/modeles-de-souscription/choisir-le-moyen-de-paiement-par-defaut).

![The Prélèvement SEPA (SEPA direct debit) payment method and its direct debit lead time](/aide/creer-un-modele-de-souscription/creer-modele-souscription-06-paiement.png)

### 7. Choose the contribution receipt

Only one type is available for now: the simple receipt (**Reçu fiscal** (Tax receipt) is shown but greyed out).

![The contribution receipt](/aide/creer-un-modele-de-souscription/creer-modele-souscription-07-recu.png)

### 8. Choose the membership method

- **Adhésion simple** (Simple membership): the contributor has nothing to sign. The form is complete, you can create the model.
- **Adhésion sous conditions** (Membership with conditions): the contributor accepts conditions by signing them online, without countersignature. A single step is added: **Conditions**, where you write the text. Click **Suivant** (Next).
- **Contrat** (Contract): the contributor signs a contract that your Cascade's signer countersigns. Two steps are added: **Contrat** and **Avenants** (Amendments). Click **Suivant** (Next).

![The Adhésion simple (Simple membership) method](/aide/creer-un-modele-de-souscription/creer-modele-souscription-08a-adhesion-simple.png)

![The Contrat (Contract) method, which adds two steps](/aide/creer-un-modele-de-souscription/creer-modele-souscription-08b-adhesion-contrat.png)

### 9. Prepare the contract documents

This step only concerns the **Contrat** (Contract) method. At the **Contrat** step, you can ask the contributor for supporting documents: the setting is detailed in [Define the supporting documents required](/en/aide/modeles-de-souscription/definir-les-documents-justificatifs-demandes). You can also attach annexes in PDF format, which will be added to the contract. With **Adhésion sous conditions** (Membership with conditions), there are no supporting documents or annexes to set up.

![The list of supporting documents](/aide/creer-un-modele-de-souscription/creer-modele-souscription-09-documents.png)

### 10. Add the signers

With the **Contrat** (Contract) method, in **Contact(s) signataire(s)** (Signer contact(s)), fill in the name and email address of each person who will sign for your organization. This setting does not exist with **Adhésion sous conditions** (Membership with conditions): there is no countersignature.

![The signer contacts](/aide/creer-un-modele-de-souscription/creer-modele-souscription-10-signataires.png)

### 11. Write the contract or the conditions

With the **Contrat** (Contract) method, write the contract text in the editor. With **Adhésion sous conditions** (Membership with conditions), the **Conditions** step only contains **Conditions à accepter** (Conditions to accept), where you write the text, and **Champs remplis par le contributeur** (Fields filled in by the contributor).

In both cases, type `[` (opening bracket) or click the **Données de publipostage** (Mail merge data) button to insert a piece of data that will be replaced for each subscription (contributor's name, amount, dates…). The details are in [Write the contract template (variables in square brackets)](/en/aide/modeles-de-souscription/rediger-le-modele-de-contrat).

![The menu of data to insert between square brackets](/aide/creer-un-modele-de-souscription/creer-modele-souscription-11a-crochet.png)

For information that does not exist yet, type its name after the bracket (for example `[Lieu`): the menu then offers **Nouveau champ** (New field), which creates the field and adds it to the text. This option appears neither in the menu that opens with `[` alone, nor in the one of the **Données de publipostage** (Mail merge data) button.

![Creating a new field](/aide/creer-un-modele-de-souscription/creer-modele-souscription-11b-nouveau-champ.png)

![A contract template filled with data between square brackets](/aide/creer-un-modele-de-souscription/creer-modele-souscription-11c-contrat-rempli.png)

A field can also be filled in by the contributor themselves at the time of signing.

![The fields filled in by the contributor](/aide/creer-un-modele-de-souscription/creer-modele-souscription-11d-champs-contributeur.png)

### 12. Set up the amendment template

This step only concerns the **Contrat** (Contract) method; there is no Avenants (Amendments) step with **Adhésion sous conditions** (Membership with conditions). Click **Suivant** (Next) to reach the **Avenants** step. The amendment template consists of a header, paragraphs that only appear if a specific change is made, and a footer. By default, it contains a mandatory **Paragraphe 1** (Paragraph 1): you write its text and choose the triggering value (for example **Date de fin** (End date) or **Montant HT** (Amount excl. VAT)) in **Le paragraphe s'affiche si l'une de ces valeurs est modifiée** (The paragraph is shown if one of these values is changed). The details are in [Set up the amendment template (conditional paragraphs)](/en/aide/modeles-de-souscription/configurer-le-modele-d-avenant).

![The Avenants (Amendments) step](/aide/creer-un-modele-de-souscription/creer-modele-souscription-12-avenants.png)

### 13. Create the model

Check your settings, then click **Créer le modèle de souscription** (Create the subscription model): at the bottom of the **Configuration générale** (General configuration) step with Simple membership, of the **Conditions** step with Membership with conditions, or of the **Avenants** (Amendments) step with Contract. If a field is incomplete, a message tells you which one to fix before continuing.

![The model creation button](/aide/creer-un-modele-de-souscription/creer-modele-souscription-13-creer.png)

## What happens next?

- The model appears in the list of subscription models. Nothing is sent to anyone.

![A model already present in the list](/aide/creer-un-modele-de-souscription/creer-modele-souscription-14-liste.png)

- You can now use it to create subscriptions: see [Create a subscription (invite a contributor)](/en/aide/souscriptions/creer-une-souscription).
- A subscription's contributions are created as soon as it is created with **Adhésion simple** (Simple membership), as soon as the contributor alone signs with **Adhésion sous conditions** (Membership with conditions), or as soon as the contract is signed by both parties with the **Contrat** (Contract) method: a single one on the start date for **Ponctuel** (One-time) and **Permanent**, the upcoming periods for **Récurrent** (Recurring), extended every morning when there is no end date. Times and rules: see [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour). See [Generate recurring contributions automatically](/en/aide/contributions/generer-automatiquement-les-contributions-recurrentes).
- If automatic invoicing is active, each contribution is invoiced and sent to the contributor the chosen number of days before its date; credit notes never are. See [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour). See [Invoice automatically](/en/aide/facturation/facturer-automatiquement).
- If the contract changes later, see [Make an amendment](/en/aide/souscriptions/faire-un-avenant).

## Good to know

- Models cannot be deleted or duplicated for now. You can, however, edit an existing model: see [Edit a subscription model](/en/aide/modeles-de-souscription/modifier-un-modele-de-souscription).
- When you change a setting (for example by switching from **Récurrent** (Recurring) to **Ponctuel** (One-time)), the fields that no longer apply are reset.
- A direct debit lead time of less than 2 days is refused. Between 2 and 13 days, the model is accepted but the shortened-notice warning is displayed.
- The steps are checked one after the other: you cannot move on to the next one while the previous one contains an error.

## Frequently asked questions

::accordion
:::accordion-item{label="Why don't I see the Contrat and Avenants steps?"}
They only appear if the membership method is **Contrat** (Contract). With **Adhésion simple** (Simple membership), the form has only one step. With **Adhésion sous conditions** (Membership with conditions), only the **Conditions** step is added, without Amendments.
:::
:::accordion-item{label="Why has my model generated no contributions?"}
A model alone generates nothing: you need to create subscriptions. With **Adhésion sous conditions** (Membership with conditions), contributions are created when the contributor signs; with the **Contrat** (Contract) method, they are only created when the contract is signed by both parties.
:::
:::accordion-item{label="Can I set the amount in the model?"}
Yes, with the **Fixé dans le modèle** (Set in the model) option: you fill in the **Prix HT** (Price excl. VAT) in the model. With **Fixé par le gérant** (Set by the manager), the amount is entered when creating each subscription.
:::
::
