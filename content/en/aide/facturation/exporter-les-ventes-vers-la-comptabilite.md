---
title: "Export sales to accounting (accounting account, project code, budget code)"
module: "Invoicing"
moduleSlug: facturation
order: 2
actors: ["Manager"]
enBref: "Declare your chart of accounts once, link each subscription model to its account and budget code, then download the Excel file of a period's invoices, ready to import into your accounting software. Cascade first lists everything that blocks the export."
where: "Ma cascade (My Cascade) › Comptabilité de l’organisation (Organization accounting) ; Exports › Télécharger l'export (Download the export)"
status: valid
needs: ["modifier-les-reglages-de-la-cascade", "creer-un-modele-de-souscription", "facturer-des-contributions"]
glossary: ["avoir", "categorie-analytique", "code-budget", "code-projet", "compte-client", "compte-comptable", "export-comptable", "facture", "modele-de-souscription", "referentiel-comptable"]
video: ""
videoStatus: none
---

## Before you start

- You need invoices to export: the export covers the invoices issued by your Cascade, so only those of subscription models using the **Facture** (Invoice) sending method. See [Invoice contributions (one or several at a time)](/en/aide/facturation/facturer-des-contributions) and [Invoice automatically](/en/aide/facturation/facturer-automatiquement).
- Keep your chart of accounts at hand: numbers and labels of the revenue and VAT accounts, sales journal code, budget codes and project code. You only enter them once.
- Any member of your Organization can set up accounting and download the export: there is no separate role for now.

## Steps

### 1. Declare your accounting reference data

In the menu, go to **Ma cascade** (My Cascade), then open the **Comptabilité de l’organisation** (Organization accounting) section, below the billing information. It is collapsed as long as nothing is filled in, and shared by all the Cascades of your Organization: an account is entered only once, for all of them.

- **Code journal des ventes** (Sales journal code): the code of the sales journal in your accounting (**VT** by default, 10 characters at most).
- **Comptes comptables** (Accounting accounts): click **Ajouter un compte** (Add an account), then choose the **Type** (**Produit** (Revenue) or **TVA** (VAT)) and fill in the **Numéro** (Number) and the **Libellé** (Label). For a VAT account, the **Taux de TVA** (VAT rate) is required: you need one per rate you invoice (except the 0 % rate).
- **Catégories analytiques** (Analytical categories): click **Ajouter une catégorie** (Add a category), then choose the **Rôle** (Role) (**Projet** (Project) or **Budget**) and fill in the **Nom** (Name) and the **Code**. Categories with the Budget role are your budget codes (the nature of a service); those with the Project role are your project codes (a building).

Cascade refuses two accounts with the same number, two VAT accounts with the same rate and two categories of the same role with the same code. Click **Enregistrer** (Save) at the bottom of the page.

![The Organization accounting section in My Cascade: journal code, accounting accounts and analytical categories](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-01-referentiel.png)

### 2. Choose your Cascade's project code

In the **Comptabilité de la cascade** (Cascade accounting) section, below the name and the prefix, open the **Code projet de cette cascade** (This Cascade's project code) list and choose one of your categories with the Project role. Each Cascade has its own project code; it is carried over to all its invoices in the export. Click **Enregistrer** (Save).

The list is empty until you have saved at least one category with the Project role in the previous step: save first, then come back to fill it in.

![The This Cascade's project code list in the Cascade accounting section](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-02-code-projet.png)

### 3. Link each subscription model to an account and a budget code

Open your model in **Modèles de souscription** (Subscription models). In the **Mode d'envoi** (Sending method) block, with invoice sending, open the **Comptabilité** (Accounting) section and choose:

- **Compte comptable de produit** (Revenue accounting account): the account to which this model's invoices are posted (« number — label » list, Revenue-type accounts only);
- **Code budget** (Budget code): the category with the Budget role that qualifies the service (« code — name » list).

Each list is required as soon as your reference data contains at least one revenue account (respectively one category with the Budget role); otherwise it is hidden, with a link to the Cascade settings. Finish with **Créer le modèle de souscription** (Create the subscription model) (new model) or **Enregistrer les modifications** (Save changes). See [Create a subscription model](/en/aide/modeles-de-souscription/creer-un-modele-de-souscription) and [Edit a subscription model](/en/aide/modeles-de-souscription/modifier-un-modele-de-souscription).

The models you had before enabling accounting have neither an account nor a budget code: complete them before your first export.

![The Accounting section of a subscription model: revenue accounting account and budget code](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-03-modele.png)

### 4. Adjust a contribution or a customer account if needed

This step is optional: by default, everything is taken from the model and the contributor's name.

- **Contribution created by hand**: the **Comptabilité** (Accounting) section offers **Compte comptable** (Accounting account) and **Code budget** (Budget code), prefilled with those of the model. For a credit note, they take those of the corrected contribution. See [Create a contribution or credit note by hand](/en/aide/contributions/creer-une-contribution-ou-un-avoir).
- **Compte client** (Customer account): in the **Comptabilité** (Accounting) section of the subscription form, the **Compte client** field (the contributor's 411 account) is optional. Leave it empty: Cascade derives it from the contributor's name, without accents, in capitals, without legal form (SAS, SARL, Association…), with the first five characters padded with X. « Les Amis SARL » gives `411LESAM`. If another contributor of the Organization already has this account, the last character becomes a digit (`411STUDI`, then `411STUD1`…). The field only appears for a model with invoice sending, when your reference data contains at least one account. See [Create a subscription (invite a contributor)](/en/aide/souscriptions/creer-une-souscription) and [Edit a subscription](/en/aide/souscriptions/modifier-une-souscription).

![The Accounting section of a contribution created by hand: accounting account and budget code](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-04a-contribution.png)

![The Customer account field in the Accounting section of a subscription](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-04b-compte-client.png)

### 5. Choose what you export

In the menu, go to **Exports**. In the **Ventes** (Sales) section, set:

- **Fournisseur** (Provider): the accounting software that will receive the file (**Pennylane** for now);
- **Périmètre** (Scope): **Cette cascade** (This Cascade) or **Toute mon Organisation** (My whole Organization) (all its Cascades in a single file);
- **Du** (From) and **Au** (To): the period, applied to the invoice date. By default, the past month;
- **Seulement les factures pas encore exportées vers ce fournisseur** (Only invoices not yet exported to this provider): ticked by default, so you never import the same invoice twice.

With each change, Cascade shows the number of invoices concerned.

![The Exports screen: provider, scope, period and the box for invoices not yet exported](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-05-selection.png)

### 6. Fix the issues

If something is missing, a red box **Export impossible : corrigez les anomalies ci-dessous.** (Export impossible: fix the issues below.) lists what needs to be done, one line per invoice and per problem, with a **Corriger** (Fix) link to the screen concerned. The possible cases:

- the sales journal code is not filled in;
- the Cascade has no project code;
- the subscription model has no revenue accounting account or no budget code;
- no VAT account exists for the invoice's rate;
- the contributor has no customer account (for example a name reduced to « SAS », from which nothing can be derived), or the same customer account is shared with another contributor of the Organization.

As long as an issue remains, downloading is disabled: Cascade never produces a partial file. Fix, then come back to the screen: the list updates.

### 7. Download the export

Click **Télécharger l'export** (Download the export). You receive an Excel file named `ventes-pennylane-` followed by the start and end dates of the period (for example `ventes-pennylane-2026-10-01-2026-10-31.xlsx`).

![The Download the export button](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-07-telecharger.png)

## What happens next?

- **File content**: the headers are on the first row (Date, Code Journal, Numéro de compte, Libellé de compte, Libellé de pièce, Libellé de ligne, Numéro de pièce, Débit, Crédit, Famille de catégories, Catégorie, Code analytique, Numéro de ligne). Each invoice forms a balanced entry of four lines, three if its VAT is 0 %: the customer account as debit (amount incl. VAT), the VAT account as credit, then the revenue account as credit (amount excl. VAT), written twice, once with the budget code and once with the project code, under the same line number. The date is the invoice date, in dd/mm/yyyy format.
- **Credit notes**: a credit note is exported with positive amounts, debit and credit reversed, under its own entry number.
- **Tracking**: the invoices in the file are marked as exported to this provider. The export is added to the **Exports passés** (Past exports) list, at the bottom of the screen (Date, Author, Provider, Scope, Period, Invoices). Only the record is kept: the file itself is not stored.

![The Past exports list at the bottom of the Exports screen](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-08-exports-passes.png)

- In Pennylane, specify at import that the headers are on row 1.
- No email is sent.

## Good to know

- **An Organization export is blocked entirely** if one of its Cascades has no project code.
- **Nothing locks an invoice already exported.** To export a period again, untick **Seulement les factures pas encore exportées vers ce fournisseur** (Only invoices not yet exported to this provider). If you have changed an account, a code or a model in the meantime, the new file will differ from the one you imported: accounts and codes are read at the time of export, they are not frozen in the invoice.
- **An account or a category in use cannot be deleted.** It is in use as soon as a model, a contribution or a Cascade (as project code) chooses it, including in another Cascade of the Organization. An account in use cannot change type either, nor a category its role. The form tells you what uses it.
- **Once chosen, a Cascade's project code can be replaced but no longer removed**.
- **Correcting a model's account or budget code also corrects** the contributions that inherit from it, including those already invoiced if you export again. A contribution created by hand only keeps its own value if it differs from the model's.
- **The customer account** is assigned as soon as the subscription is ready: when it is created for a model without a contract, when the contract is signed otherwise. Once assigned, it no longer follows the contributor's name if they are renamed. You can replace it from the subscription: the new account applies to future exports, not to files already produced. For now, if the subscription can no longer be edited (one-off, ended, replaced by an amendment), the customer account can no longer be entered on it.
- **Failed download**: the file is marked as exported as soon as it is produced. If the download fails in your browser, run the export again with the « pas encore exportées » (not yet exported) box unticked.

## Frequently asked questions

::accordion
:::accordion-item{label="The Download the export button is greyed out."}
Either no invoice matches your selection (check the period, the scope and the « pas encore exportées » (not yet exported) box), or issues are displayed: fix them with the **Corriger** (Fix) links.
:::
:::accordion-item{label="I can't see the Accounting account and Budget code lists on my model."}
They only exist for a model using the **Facture** (Invoice) sending method, and only if your reference data contains at least one revenue account, respectively one category with the Budget role. First declare them in **Ma cascade** (My Cascade).
:::
:::accordion-item{label="I left some invoices out of an export."}
Run an export again on the same period with the « pas encore exportées » (not yet exported) box ticked: you only get the invoices that were missing.
:::
::
