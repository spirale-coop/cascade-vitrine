---
title: "Revise a subscription's amount every year"
module: "Contributions"
moduleSlug: contributions
order: 6
actors: ["Manager"]
enBref: "Change a recurring subscription's amount every year, according to an official index or a fixed rate, with an optional increase cap. Cascade calculates the revision, notifies the contributor with a letter and applies the new amount, without an amendment."
where: "Subscription models › (the model) › General configuration › Amount revision; Subscriptions › (the contributor) › Amount revision; Contributions › Revisions"
status: review
needs: ["creer-un-modele-de-souscription", "creer-une-souscription"]
glossary: ["avenant", "contrat", "contributeur", "contribution", "cycle-de-la-recurrence", "date-de-prise-d-effet", "date-de-revision", "delai-de-prevenance", "historique", "indice-officiel", "lettre-de-revision", "modele-de-souscription", "montant-ht", "plafond-de-hausse", "recurrent", "revision", "signataire", "souscription", "version"]
video: ""
videoStatus: none
---

## Before you start

- Revision only exists for a **recurring** subscription model whose amount is **Par souscription** (Per subscription) or **Tarif unique** (Single rate). See [Create a subscription model](/en/aide/modeles-de-souscription/creer-un-modele-de-souscription).
- The **Révisions** (Revisions) menu entry (in the Contributions group) only appears when at least one model of your Cascade has revision enabled.
- For an index-based revision, Cascade itself keeps the values of the IRL, ILC and ILAT indices up to date, from INSEE data: you have nothing to enter (see [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour)).

## Steps

### 1. Enable revision on the subscription model

In the menu, go to **Modèles de souscription** (Subscription models), open the model (or create one), and stay on the **Configuration générale** (General configuration) step. The **Révision du montant** (Amount revision) card appears below the amount, only if the model is recurring with an amount **Par souscription** (Per subscription) or **Tarif unique** (Single rate). Choose how the amount changes every year:

- **Aucune** (None) (default): the amount stays the same from one year to the next.
- **Indice** (Index): the amount follows an official index. Choose the **Indice** (Index): rent reference index (IRL), commercial rent index (ILC) or tertiary activities rent index (ILAT).
- **Taux fixe** (Fixed rate): the amount increases every year by the **Taux annuel** (Annual rate) you enter (from 0.01% to 100%).

Two settings complete the **Indice** (Index) and **Taux fixe** (Fixed rate) modes:

- **Délai de prévenance** (Notice period): the number of days between sending the letter to the contributor and the revision date, from 1 to 365 days (30 by default).
- **Plafond de hausse (facultatif)** (Increase cap (optional)): the maximum annual increase, from 0.01% to 100%. It applies to the index as well as to the fixed rate, and a decrease is never limited.

Save the model: **Créer le modèle** (Create the model) for a new model, **Enregistrer** (Save) for an existing model (see [Edit a subscription model](/en/aide/modeles-de-souscription/modifier-un-modele-de-souscription)). A change to these settings only applies to upcoming revisions, never to those already applied.

If the contract or the terms must mention the revision clause, the contract, terms and amendment templates offer the variables **Révision : indice** (Revision: index), **Révision : période de référence** (Revision: reference period), **Révision : valeur de référence** (Revision: reference value), **Révision : date** (Revision: date), **Révision : taux** (Revision: rate) and **Révision : plafond de hausse** (Revision: increase cap). Cascade does not insert any standard clause: see [Write the contract template (variables in square brackets)](/en/aide/modeles-de-souscription/rediger-le-modele-de-contrat).

![Révision du montant (Amount revision) card of a subscription model, with the Indice (Index) mode, the IRL index, the notice period and the increase cap](/aide/reviser-chaque-annee-le-montant/revision-montant-01-modele.png)

### 2. Set the revision for each subscription

In a subscription's form (at creation, or when reopening it from **Souscriptions** (Subscriptions)), the **Révision du montant** (Amount revision) section only appears if the model has a revision. It contains:

- **Révision activée** (Revision enabled): the toggle is on by default. Turn it off to exclude this subscription from the revision.
- **Date de révision** (Revision date): the start of period (for example « Avril 2027 » (April 2027) for a monthly recurrence) from which the new amount applies. At creation, Cascade suggests the first date from the anniversary of the subscription's start.
- **Indice de référence** (Reference index) (**Indice** (Index) mode only): the index period written in the contract, for example « T3 2026 » (Q3 2026). The list first shows the periods already published with their value (« T3 2026 — 148,06 »), then those not yet published (« T4 2026 (pas encore publié) » (Q4 2026 (not yet published))). The period must have ended at least one year before the revision date, because the revision compares this period with the same period one year later. At creation, Cascade suggests the latest index published at the start date.

When you reopen a subscription that has already been saved, the reference index is displayed as is. The **Repartir d'un nouvel indice de référence** (Start again from a new reference index) toggle lets you choose another one.

A **Révision à configurer** (Revision to configure) box warns you when the revision date (or the reference index, in **Indice** (Index) mode) is missing: without it, no revision is calculated or sent. This is the case for subscriptions already under way when you enable revision on their model: you have to fill them in one by one.

Changing only these settings applies in place, without an amendment, even after the contract has been signed. If you also change something else, it is the usual case: see [Edit a subscription](/en/aide/souscriptions/modifier-une-souscription) and [Make an amendment](/en/aide/souscriptions/faire-un-avenant).

![Révision du montant (Amount revision) section of a subscription: toggle, revision date, reference index](/aide/reviser-chaque-annee-le-montant/revision-montant-02a-souscription.png)

![List of index periods offered for the reference index, with their value](/aide/reviser-chaque-annee-le-montant/revision-montant-02b-indice-reference.png)

![Révision à configurer (Revision to configure) box on a subscription whose revision date and reference index are missing](/aide/reviser-chaque-annee-le-montant/revision-montant-02c-a-configurer.png)

### 3. Follow the revisions on the Révisions screen

In the menu, go to **Contributions**, then click **Révisions** (Revisions). A badge shows the number of pending revisions. The screen has three sections:

- **À venir** (Upcoming): a revision appears there 15 days before its letter is sent. For each subscription, the table gives the **Montant actuel HT** (Current amount excl. VAT), the **Nouveau montant HT** (New amount excl. VAT), the **Indice de référence** (Reference index) (or the fixed rate), the **Date d'effet** (Effective date) and the **Envoi de la lettre** (Letter sending). The **Plafond appliqué** (Cap applied) badge flags an increase limited by the model's cap, and **Reportée au …** (Postponed to …) a revision that has already been postponed.
- **À configurer** (To configure): the model's subscriptions without a revision date or without a reference index (« À renseigner : la date de révision » (To fill in: the revision date)). Click a row to open the subscription.
- **Historique** (History): all the revisions already decided (see "What happens next?").

What needs doing also appears in the « À faire » (To do) section of the dashboard: the upcoming revisions and the subscriptions to configure.

If the index has not been published yet, the revision is **En attente d'indice** (Awaiting index): it has no amount, and the column shows the expected index (« IRL T4 2026 attendu » (IRL Q4 2026 expected)). It applies as soon as the index is published, without ever going back in time.

![À venir (Upcoming) section of the Révisions (Revisions) screen: current and new amounts, reference index, Plafond appliqué (Cap applied) and En attente d'indice (Awaiting index) badges](/aide/reviser-chaque-annee-le-montant/revision-montant-03a-a-venir.png)

![À configurer (To configure) section: a subscription to fill in](/aide/reviser-chaque-annee-le-montant/revision-montant-03b-a-configurer.png)

![Historique (History) section: applied, abandoned and postponed revisions](/aide/reviser-chaque-annee-le-montant/revision-montant-03c-historique.png)

### 4. Postpone or abandon a revision (if needed)

If you do nothing, each upcoming revision is applied automatically. To step in, click **Reporter** (Postpone) at the end of the row. For several revisions, tick their rows, then click **Reporter la sélection** (Postpone the selection), or click **Reporter toutes les révisions à venir** (Postpone all upcoming revisions).

A **Report de la révision** (Postponement of the revision) (or **Report des révisions** (Postponement of the revisions)) window opens. In **Nouvelle date de révision** (New revision date), choose a start of period (« Février 2027 » (February 2027)) no later than one year after the revision date. A box announces the consequence, for example « La révision s'appliquera le … : 3 mois de hausse ne seront pas facturés. » (The revision will apply on …: 3 months of increase will not be invoiced.):

- **Postponement**: the revision applies later, with the same increase, from the new date. The elapsed months are not made up.
- **Abandonment**: the last choice in the list, exactly one year after the revision date, is followed by « — abandon de la révision de cette année » (— abandon this year's revision). The year's increase is lost: the amount does not change, and the next revision starts again one year later. Abandoning remains possible even before the new index is published.

Click **Reporter la révision** (Postpone the revision) (or **Reporter les révisions** (Postpone the revisions)) to confirm.

![Reporter (Postpone) button at the end of the row of an upcoming revision](/aide/reviser-chaque-annee-le-montant/revision-montant-04a-bouton-reporter.png)

![Report de la révision (Postponement of the revision) window: list of dates, with abandonment as the last choice](/aide/reviser-chaque-annee-le-montant/revision-montant-04b-liste-dates.png)

![Postponement to a later date: the box announces the months of increase not invoiced](/aide/reviser-chaque-annee-le-montant/revision-montant-04c-report.png)

![Abandonment of the year's revision: the box warns that the increase will not be made up](/aide/reviser-chaque-annee-le-montant/revision-montant-04d-abandon.png)

## What happens next?

- **Summary email**: when a revision enters the screen, you receive an email. It gives the number of revisions to apply, the first effective date, the first letter sending date and the number of revisions awaiting an index, without listing the subscriptions, with a **Voir les révisions** (See the revisions) link. It is sent only once per scheduled date, and again when a postponement opens a new window.
- **Automatic application**: without any action on your part, the revision is applied on the day its letter is sent, i.e. the revision date minus the notice period (see [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour)). Cascade creates a new version of the subscription with the new amount, **without an amendment**: there is nothing to sign, the version takes over the contract already signed (same number) or the terms already accepted. It replaces the future uninvoiced contributions, as for an amendment (see [Generate recurring contributions automatically](/en/aide/contributions/generer-automatiquement-les-contributions-recurrentes)). If the effective date has already passed at application (late revision), it is pushed back to the start of the period following the sending.
- **Calculation of the new amount excl. VAT**: in **Indice** (Index) mode, old amount × (new index ÷ reference index); in **Taux fixe** (Fixed rate) mode, old amount × (1 + rate). The result is rounded to the cent, then limited by the increase cap if there is one. The new amount can therefore be lower than the old one when the index falls.
- **Letter and email to the contributor**: Cascade sends an email titled « Révision du montant de votre contribution » (Revision of the amount of your contribution) to the contributor's contact, with the **revision letter** attached. This letter is a non-editable PDF, frozen at issue, drawn up in the name of the model's signer (or of the organization alone if there is none). It recalls the old and new amounts (excl. and incl. VAT), the effective date, the index or rate applied and any cap, and states that there is nothing to sign. The contributor has nothing to do.
- **History**: the **Historique** (History) section of the **Révisions** (Revisions) screen lists the revisions **Appliquée** (Applied), **Reportée** (Postponed), **Abandonnée** (Abandoned) and **Annulée** (Cancelled), with their dates and amounts. The **Télécharger la lettre** (Download the letter) link opens the letter. On the subscription page, the version created by the revision carries the **Révision** (Revision) badge and a **Voir la lettre de révision** (See the revision letter) button (see [View a subscription's version history](/en/aide/souscriptions/consulter-l-historique-des-versions)).

## Good to know

- **A revision is never retroactive**: it applies from its effective date, never to periods that have already elapsed or been invoiced.
- **Cancel a revision that has already been applied**: as long as the new version has not started and nothing has been invoiced on it, open the subscription and click **Annuler** (Cancel) on the row of this version in the **Historique** (History). Cascade asks for confirmation (« Vous êtes sur le point d'annuler cette révision. » (You are about to cancel this revision.)), deletes the version, and the previous version continues at its old amount. The letter remains available in the history, with the status **Annulée** (Cancelled). Cancelling counts as abandoning: the year's increase is lost. See [Cancel a subscription](/en/aide/souscriptions/annuler-une-souscription).
- A revision that has already been postponed can be postponed once more, later, as long as the new date is no more than one year after the original revision date. The original revision date does not move: neither does the following year's revision.
- A subscription that ends before the effective date is not revised, and an ended subscription is never "to configure".
- A revision is only calculated if the reference index and the new index are published. The values come from INSEE; Cascade administrators can complete or correct them in case of delay.

## Frequently asked questions

::accordion
:::accordion-item{label="I do not see Révisions in the menu."}
No subscription model of your Cascade has revision enabled yet. Open a recurring model whose amount is **Par souscription** (Per subscription) or **Tarif unique** (Single rate) and choose **Indice** (Index) or **Taux fixe** (Fixed rate) in **Révision du montant** (Amount revision).
:::
:::accordion-item{label="My subscription does not appear in « À venir »."}
A revision only enters it 15 days before its letter is sent. If it is in « À configurer » (To configure), fill in its revision date (and its reference index in **Indice** (Index) mode). Also check that **Révision activée** (Revision enabled) is ticked on the subscription.
:::
:::accordion-item{label="A revision is « En attente d'indice »: what should I do?"}
Nothing. It applies as soon as the expected index is published. If you prefer not to wait, you can postpone or abandon it right now.
:::
::
