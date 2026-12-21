---
title: "Spot and settle contribution discrepancies"
module: "Contributions"
moduleSlug: contributions
order: 5
actors: ["Manager"]
enBref: "Find the automatically created contributions whose amount no longer matches what the subscription provides for, often after a backdated amendment, and close each discrepancy with a top-up or a credit note in a few clicks."
where: "Contributions › Contribution discrepancies"
status: review
needs: ["faire-un-avenant", "generer-automatiquement-les-contributions-recurrentes"]
glossary: ["avenant", "avoir", "contributeur", "contribution", "date-de-prise-d-effet", "ecart", "facture", "montant-ht", "montant-theorique", "regularisation-d-ecart", "souscription", "version"]
video: ""
videoStatus: none
---

## Before you start

- A discrepancy only concerns contributions **created automatically** (see [Generate recurring contributions automatically](/en/aide/contributions/generer-automatiquement-les-contributions-recurrentes)). Contributions entered by hand and credit notes never appear there.
- It mostly arises from an amendment whose effective date is earlier than its signature: a contribution that has already been invoiced or paid is never recalculated, and the amendment does not regenerate past periods. See [Make an amendment](/en/aide/souscriptions/faire-un-avenant) and [Make amendments in bulk](/en/aide/souscriptions/faire-des-avenants-en-masse).
- The page opens for the current Cascade: change Cascade if needed (see [Change the current Cascade](/en/aide/acces-et-compte/changer-de-cascade-courante)).

## Steps

### 1. Open the Écarts de contributions page

In the menu, **Contributions** group, click **Écarts de contributions** (Contribution discrepancies). A badge shows the number of discrepancies to handle. When there are none, the entry is greyed out but stays clickable, and the page shows « Aucun écart » (No discrepancy).

![The menu, with the Écarts de contributions (Contribution discrepancies) entry and its badge](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-01-menu.png)

### 2. Read the table

Each row is an automatic contribution whose amount differs from what it should be. All amounts are **excluding VAT**:

- **Période** (Period): the contribution's service period.
- **N° facture** (Invoice no.): the invoice number, with its date. Clicking it opens the document in a new tab.
- **Contributeur** (Contributor): the contributor's name and the subscription model. Clicking it opens their subscription in a new tab.
- **Montant HT** (Amount excl. VAT): what was invoiced.
- **Théorique HT** (Theoretical excl. VAT): what Cascade would invoice today for this period, with the version of the subscription in force at that time, proration included.
- **Déjà régularisé HT** (Already settled excl. VAT): the sum of the settlements already created for this contribution.
- **Écart HT** (Discrepancy excl. VAT): theoretical − amount − already settled. A **positive** discrepancy (in orange, for example +40,00 €) is a sum the contributor still owes. A **negative** discrepancy (in blue, for example −60,00 €) is a sum owed to them.

Rows are sorted from the most recent period to the oldest; clicking the **Période** (Period) header reverses the order. The table shows 100 rows per page (50 or 200 to choose from).

![The table of discrepancies, with its amount columns](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-02-tableau.png)

### 3. Understand where a discrepancy comes from

Hover over (or select with the keyboard) the amount in the **Écart HT** (Discrepancy excl. VAT) column: a tooltip explains where the discrepancy comes from.

- **Amendment**: « Avenant signé le 16 octobre 2026, avec effet au 01 octobre 2026 : 180,00 € → 220,00 € » (Amendment signed on 16 October 2026, effective 1 October 2026: €180.00 → €220.00). For a subscription without a signed contract, the text says « Avenant enregistré le … » (Amendment recorded on …) instead.
- **Contract ended**: no version of the subscription covers the period any more (for example because an amendment brought the end of the contract forward). The theoretical amount is then €0, and the discrepancy is a credit note for the full amount.
- **Start- or end-of-period proration not applied**: the contribution for a period already under way was not prorated as the subscription provides.
- **Amount different from the subscription**: the invoiced amount is not the subscription's, with no amendment behind it.

![The tooltip of a discrepancy caused by an amendment signed after its effective date](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-03a-origine-avenant-signe.png)

![The tooltip of a discrepancy caused by a recorded amendment](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-03b-origine-avenant-enregistre.png)

### 4. Find a discrepancy (if needed)

- **Rechercher…** (Search…): type an invoice number, the name of the contributor's organization or the name of the subscription model.
- **Filtrer** (Filter) then **Fréquence** (Frequency): Semaine (Week), Mois (Month), Trimestre (Quarter) or Année (Year), depending on the model's recurrence.
- **Période** (Period): a date range, with shortcuts such as « Mois dernier » (Last month) or « Cette année » (This year). The filter applies to the service period.

![The Fréquence (Frequency) filter](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-04a-filtre-frequence.png)

![The Période (Period) filter](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-04b-filtre-periode.png)

### 5. Click Créer une contribution

At the far right of the row (scroll the table if needed), click **Créer une contribution** (Create a contribution). If the version of the subscription that should apply has not started yet, the button is replaced by « — »: the form only offers versions that have already started.

![The Créer une contribution (Create a contribution) button at the end of the row](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-05-bouton-creer.png)

### 6. Check the prefilled form

The creation form opens already filled in (see [Create a contribution or credit note by hand](/en/aide/contributions/creer-une-contribution-ou-un-avoir) for details of the fields):

- **Souscription** (Subscription): the version in force for the period of the discrepancy.
- **Date**: today's date.
- **Période** (Period): the period of the contribution to settle.
- **Montant HT** (Amount excl. VAT): the remaining discrepancy. A negative discrepancy gives a negative amount, hence a credit note.
- **Moyen de paiement** (Payment method), **Libellé facture** (Invoice description) and the rest: taken from the subscription and its model, as for any contribution created by hand. You can change them.

A box **Cette contribution régularise un écart** (This contribution settles a discrepancy) holds the required field **Contribution régularisée** (Settled contribution), already set to the row's contribution. You can change it to another contribution of the same subscription.

You can also change the amount, for example to settle only part of the discrepancy. The date, however, cannot be earlier than the subscription's effective date.

![The creation form, opened from a discrepancy](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-06a-formulaire.png)

![The « Cette contribution régularise un écart » (This contribution settles a discrepancy) box and the choice of the settled contribution](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-06b-contribution-regularisee.png)

![A positive discrepancy: a top-up of €40.00 excl. VAT, i.e. €48.00 incl. VAT](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-07a-montant-positif.png)

![A negative discrepancy: the prefilled amount is negative (−€60.00)](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-07b-montant-negatif.png)

### 7. Create the contribution

Click **Créer** (Create). You land on the page of the created contribution, titled « Régularisation du … » (Settlement of …), with a confirmation message. A **Corrige** (Corrects) section links to the settled contribution.

![The Créer (Create) button at the bottom of the form](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-08-creer.png)

![The page of the created settlement, with the Corrige (Corrects) section](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-09-contribution-creee.png)

## What happens next?

- **The discrepancy updates immediately**: it disappears when it is fully closed, and stays displayed with the remaining balance after a partial settlement (the **Déjà régularisé HT** (Already settled excl. VAT) column shows what has been done). The menu badge is recalculated at the same time.
- **The created contribution follows the rules of a contribution created by hand**: status **À facturer** (To invoice) if the model sends invoices, otherwise **Nouvelle** (New); for a top-up, a payment of the amount incl. VAT is expected. See [Create a contribution or credit note by hand](/en/aide/contributions/creer-une-contribution-ou-un-avoir) for invoicing and sending, [Invoice contributions (one or several at a time)](/en/aide/facturation/facturer-des-contributions) and [Invoice automatically](/en/aide/facturation/facturer-automatiquement).
- **The payment** for a top-up is recorded like the others: [Mark a contribution as paid](/en/aide/paiements/marquer-une-contribution-comme-payee).
- **Nothing is sent to the contributor** on creation, apart from the invoice or credit note when it goes out.

![The list of discrepancies after the settlement: the row has disappeared and the badge has gone from 7 to 6](/aide/reperer-et-regulariser-les-ecarts/ecarts-contributions-10-liste-apres.png)

## Good to know

- **Discrepancies are never stored**: the page calculates them each time it is displayed, based on the current state of the subscriptions and settlements. There is nothing to approve or close.
- **The theoretical amount follows the version in force for the period**, not the latest one: with two amendments (February then May), a February contribution is compared with the February version. An amendment version that has not been signed yet is not taken into account.
- **A settlement has no cap** and does not require the settled contribution to have already been issued, unlike an ordinary credit note (see [Create a contribution or credit note by hand](/en/aide/contributions/creer-une-contribution-ou-un-avoir)). Several successive settlements can close the same discrepancy.
- **A backdated amendment does not affect a contribution that has already been corrected**: if a credit note or a settlement is already linked to an uninvoiced contribution, it keeps its old amount and its period is not regenerated. Its discrepancy appears on this page.
- **An annual amount revision does not create a discrepancy**: it only applies from its effective date, never to past periods (see [Revise a subscription's amount every year](/en/aide/contributions/reviser-chaque-annee-le-montant)).
- **The menu badge is cached for 10 minutes**: the calculation is heavy and the badge is on every page. It is recalculated when the discrepancies page is opened and after each settlement. After an amendment, an invoicing or another manager's action, it may keep the old number for up to 10 minutes.

## Frequently asked questions

::accordion
:::accordion-item{label="I just made an amendment and the badge has not changed."}
It is updated at most 10 minutes later. Open the **Écarts de contributions** (Contribution discrepancies) page to force the calculation.
:::
:::accordion-item{label="My discrepancy is negative: what should I do?"}
The contribution was invoiced too high. Click **Créer une contribution** (Create a contribution): the amount is prefilled as a negative, which creates a credit note linked to the settled contribution.
:::
:::accordion-item{label="I only want to settle part of the discrepancy."}
Change the **Montant HT** (Amount excl. VAT) before clicking **Créer** (Create). The remaining discrepancy stays in the list, with the part already done in **Déjà régularisé HT** (Already settled excl. VAT).
:::
:::accordion-item{label="A missing contribution does not appear in the list."}
This page only shows automatically created contributions that already exist. A period that has never been invoiced has no discrepancy: it is generated normally.
:::
::
