---
title: "Create contributions in bulk from a file"
module: "Contributions"
moduleSlug: contributions
order: 2
actors: ["Manager"]
enBref: "Create dozens of contributions at once from a CSV file: one row per subscription, with its amount excl. VAT, its date and its description. Handy for amounts that vary from one contributor to another (actual costs, keys, miscellaneous purchases)."
where: "Contributions › Create contributions in bulk"
status: review
needs: ["creer-une-souscription", "creer-une-contribution-ou-un-avoir"]
glossary: ["avoir", "contributeur", "contribution", "date-de-prise-d-effet", "designation", "modele-de-souscription", "montant-ht", "souscription"]
video: ""
videoStatus: none
---

## Before you start

- You need subscriptions that have already started (effective date today or in the past), all from the same subscription model: one import = one model. See [Create a subscription (invite a contributor)](/en/aide/souscriptions/creer-une-souscription).
- For a single contribution, use [Create a contribution or credit note by hand](/en/aide/contributions/creer-une-contribution-ou-un-avoir) instead: the rules are the same, only the input changes.
- A spreadsheet (Excel, LibreOffice…) to fill in the file.

## Steps

### 1. Open the bulk creation page

In the menu, go to **Contributions**, then click **Créer des contributions en masse** (Create contributions in bulk), next to **Créer une contribution** (Create a contribution). Only subscription models that have at least one subscription that can be offered are listed; if there are none, the page shows « Aucune souscription disponible » (No subscription available).

![The list of contributions and the Créer des contributions en masse (Create contributions in bulk) button](/aide/creer-des-contributions-en-masse/contributions-en-masse-01-ouvrir.png)

### 2. Choose the model and, if needed, the period

In **1. Réglages communs** (1. Common settings), choose the **Modèle de souscription** (Subscription model). For a recurring model, also choose the **Période** (Period) the contributions cover: it is the same for the whole file, so you need one import per period. Changing the model clears the period and the file already uploaded.

![The common settings: subscription model and period](/aide/creer-des-contributions-en-masse/contributions-en-masse-02-reglages.png)

### 3. Download the file template

In **2. Fichier des contributions** (2. Contributions file), click **Télécharger le modèle** (Download the template). You get a CSV file (semicolon separator, which opens directly in Excel or LibreOffice) with one row per subscription of the model and these columns:

- **Référence** (Reference): the subscription number, already filled in. Do not change it.
- **Contributeur** (Contributor): the name, to help you find your way. It is not used during the import.
- **Montant HT** (Amount excl. VAT): to fill in.
- **Date**: to fill in, in DD/MM/YYYY format (for example 31/12/2026).
- **Libellé** (Description): only for a model that invoices. It is prefilled with the model's description; change it if needed.

![The Télécharger le modèle (Download the template) button](/aide/creer-des-contributions-en-masse/contributions-en-masse-03-modele.png)

### 4. Complete the file

In your spreadsheet, fill in the **Montant HT** (Amount excl. VAT) and the **Date** of each contribution to create.

- A row without an amount is ignored: leave it empty rather than deleting it.
- The amount accepts a comma or a dot, with at most two decimals; the € symbol is tolerated. A negative amount creates a credit note.
- To create several contributions for the same subscription, duplicate its row and change the date (or the description).

Save the file in CSV format.

### 5. Upload the file

Drop your file in the area provided (only .csv files are accepted). The page reads and checks it straight away.

### 6. Read the check

In **3. Vérification des lignes** (3. Row check), the page counts the contributions to create, the ignored rows and the invalid rows.

- If there are errors, **Création bloquée : des lignes contiennent des erreurs** (Creation blocked: some rows contain errors) is shown, with each row's number and the reason. Correct the file, then upload it again: the check runs again by itself. As long as an error remains, nothing can be created.

![A rejected file: each row in error says why](/aide/creer-des-contributions-en-masse/contributions-en-masse-04-erreurs.png)

- If everything is valid, a green box announces the number of contributions ready to be created, their total excl. VAT, and the first and last date of the batch. Review these dates: a past date entered by mistake can send an invoice out as early as the next day on a model with automatic sending.

![The corrected file: total excl. VAT and batch dates announced](/aide/creer-des-contributions-en-masse/contributions-en-masse-05-verification.png)

### 7. Create the contributions

Click **Créer N contributions** (Create N contributions) (the button shows the number; before the check it is called **Créer les contributions** (Create the contributions)). You go back to the list of contributions with the message « N contributions créées. » (N contributions created.). The creation is "all or nothing": if something changed between the check and your click, nothing is created and the page tells you so.

![The Créer 4 contributions (Create 4 contributions) button](/aide/creer-des-contributions-en-masse/contributions-en-masse-06-creer.png)

![The list of contributions after creation, with the confirmation message](/aide/creer-des-contributions-en-masse/contributions-en-masse-07-liste.png)

## What happens next?

Each row becomes an ordinary manual contribution, exactly as with the single-contribution form (identified by the hand icon in the list):

- **Status**: **À facturer** (To invoice) if the model's sending method is Invoice, otherwise **Nouvelle** (New).
- **Expected payment**: for a positive contribution, a payment of the amount incl. VAT is expected on the row's date (or on the debit day). A credit note has no expected payment. You will record them with [Mark a contribution as paid](/en/aide/paiements/marquer-une-contribution-comme-payee).
- **Invoice**: the creation invoices nothing and sends no email. Afterwards, the contribution follows the usual flow: automatic invoicing if the model has an invoicing lead time (see [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour)), otherwise invoice it yourself from the list (see [Invoice contributions (one or several at a time)](/en/aide/facturation/facturer-des-contributions)).

## Good to know

- The file has at most 1,000 rows (rows without an amount count, completely empty rows do not).
- A row's amount cannot be zero, nor exceed €1,000,000 excl. VAT in absolute value (credit notes included).
- The date is required and cannot be earlier than the subscription's effective date. It is read day first: « 03/04/2026 » is 3 April, even if your spreadsheet is set to English. The form 2026-12-31 is also accepted; a date written any other way (« 15-janv ») is flagged, never guessed.
- An empty description takes the one of the subscription model; beyond 255 characters, it is refused. This limit now also applies to the single-contribution form.
- Two rows with the same subscription, same date and same description are refused (the second one is flagged), even if their amounts differ.
- The payment method is the subscription's. A SEPA direct debit or a card payment is refused if the model has no direct debit lead time.
- The accounting values (accounting account, budget code) are those of the subscription model: they cannot be changed in bulk.
- As with a contribution created by hand, a created contribution can be neither edited nor deleted. To correct a mistake, create a credit note.

## Frequently asked questions

::accordion
:::accordion-item{label="A subscription of my model is not in the file."}
Only subscriptions that have already started are offered, and for a subscription with several versions, only the most recent one. If a new version replaces it between downloading the template and the import, its row is refused: download the template again.
:::
:::accordion-item{label="I imported the same file twice."}
The contributions are created twice: no warning is given. Create credit notes to cancel the duplicates.
:::
:::accordion-item{label="My model has more than 1,000 subscriptions."}
The file template is then too long to be reimported as is: delete rows and do several imports.
:::
::
