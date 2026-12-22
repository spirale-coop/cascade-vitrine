---
title: "Make a resource unavailable for a period"
module: "Resources"
moduleSlug: ressources
order: 2
actors: ["Manager"]
enBref: "Block an entire resource for a period (private hire, works…): no subscription can occupy it during that time, whether created by you or through the self-service subscription link."
where: "Configuration › Ressources (Resources) › (the type) › (the resource) › Indisponibilités (Unavailabilities)"
status: review
needs: ["gerer-les-types-de-ressources"]
glossary: ["creneau", "flux-ical", "indisponibilite", "ressource", "taux-d-occupation", "type-de-ressources"]
video: ""
videoStatus: none
---

## Before you start

- You need a resource in a type with **Exclusive** or **Capacité N** (Capacity N) availability. See [Manage resource types and their resources](/en/aide/ressources/gerer-les-types-de-ressources). On an **Illimitée** (Unlimited) type, no unavailability can be set (see « Good to know »).
- If subscriptions already occupy the resource over the desired period, they must first be cancelled or moved: an unavailability cannot be set on top of them (see « Good to know »).

## Steps

### 1. Open the resource's page

In the menu, **Configuration** group, click **Ressources** (Resources), open the type, then click the resource's title. Below the characteristics, the **Indisponibilités** (Unavailabilities) section lists the current or upcoming ones, with the period, the reason and an **En cours** (Current) or **À venir** (Upcoming) badge. With no unavailability, it shows « Aucune indisponibilité en cours ou à venir. » (No current or upcoming unavailability.).

![The Indisponibilités (Unavailabilities) section on a resource's page](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-01-section.png)

### 2. Click Ajouter une indisponibilité

Click **Ajouter une indisponibilité** (Add an unavailability). A window opens. It adapts to the precision of the resource type:

- **Daily type**: **Premier jour** (First day) and **Dernier jour (compris)** (Last day (included)). For a single day, enter the same date twice.
- **Hourly type**: **Début** (Start) and **Fin (exclue)** (End (excluded)), with the date and time. The resource is free from the end time. To block whole days, enter 00:00 as the start and 00:00 on the day after the last day.

The type's usage rules (slot step, durations, bookable ranges) do not apply here: you can block an entire week, night and day.

![The window of an hourly type: start and end with the time](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-02-fenetre-heure.png)

![The window of a daily type: first and last day](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-03-fenetre-jour.png)

### 3. Fill in the reason

The **Motif** (Reason) field is optional (255 characters at most). It is an internal note, visible to managers only: for example « Privatisation en discussion » (Private hire under discussion) or « Travaux » (Works). With no reason, the list shows « Sans motif » (No reason).

![The filled-in window, with the reason](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-05-saisie.png)

### 4. Fix any conflict

If the period overlaps a subscription of the resource, or another unavailability, Cascade refuses and tells you which ones: « Grande salle » est déjà occupée sur cette période : (« Grande salle » is already occupied over this period:) followed by the list (contributor and period for a subscription; « Indisponibilité – motif » (Unavailability – reason) and period for an unavailability). Contracts not yet signed count. Change the dates, or first cancel or move the subscriptions concerned.

![The refusal: the room is already occupied, with the list of subscriptions](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-04-conflit.png)

### 5. Click Ajouter

The final button is called **Ajouter** (Add) (**Enregistrer** (Save) when you edit an unavailability). A message « Indisponibilité ajoutée. » (Unavailability added.) confirms, and the unavailability appears in the list.

![The unavailability in the list, with its À venir (Upcoming) badge](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-06-liste.png)

### 6. Edit or delete an unavailability

On each row, the pencil opens the same window to edit it, and the bin deletes it after confirmation (**Supprimer cette indisponibilité ?** (Delete this unavailability?), then **Confirmer** (Confirm)). The resource can then be booked again over the period.

![The deletion confirmation](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-07-suppression.png)

Past unavailabilities are collapsed: click **Afficher les indisponibilités passées** (Show past unavailabilities) to see, correct or delete them.

## What happens next?

- **Subscriptions created by a manager**: the resource is refused over the period, with a message naming the unavailability and its reason. This applies to [Create a subscription (invite a contributor)](/en/aide/souscriptions/creer-une-souscription), [Edit a subscription](/en/aide/souscriptions/modifier-une-souscription), [Invite several contributors in bulk](/en/aide/souscriptions/inviter-plusieurs-contributeurs-en-masse), [Make an amendment](/en/aide/souscriptions/faire-un-avenant) and [Make amendments in bulk](/en/aide/souscriptions/faire-des-avenants-en-masse) (whose preview excludes the row at issue and gives the reason).
- **Self-service subscription** (see [Subscribe on your own to a paid model (card payment)](/en/aide/souscriptions/souscrire-seul-a-un-modele-payant)): a contributor who subscribes on their own through the link is no longer offered the days and slots concerned, and their final submission is refused if an unavailability was set in the meantime. They never see the reason.
- **iCal feed**: the unavailability appears in the calendar like the other occupied periods, « Occupé » (Busy), without a reason.
- **Occupancy rate**: the period is removed from what the resource offers, with no volume or revenue: works therefore do not lower the rate. See [Track resource occupancy](/en/aide/ressources/suivre-l-occupation-des-ressources).
- No email is sent and nothing is triggered: the period applies as soon as it is saved.

## Good to know

- **The whole resource is blocked**, including all the places of a resource in **Capacité N** (Capacity N) mode.
- **No overlap** with a subscription (unsigned contract included) or with another unavailability of the resource. End to end is allowed: to extend, edit the existing unavailability instead.
- **Subscription requests in progress** do not prevent setting it: it is the final submission of the request that will be refused.
- **Editing is only checked if the period gets longer.** Shortening the period or changing only the reason is always possible, even on an unavailability already in conflict.
- **Past dates are allowed**: you can add or correct a past unavailability, for example to correct occupancy rates after works.
- **An end date is required**: no unavailability without an end, and no recurrence (« every Monday morning »). An unavailability covers only one resource at a time.
- **Illimitée (Unlimited) type**: you cannot set an unavailability. If a type switches to Unlimited, its unavailabilities are kept but have no effect: a message says so and you can only delete them. They count again if the type goes back to Exclusive or Capacity N.
- **Archived resource**: its unavailabilities are kept, with no effect, and resume when it is restored. Nothing then checks the subscriptions created in the meantime.
- **The reason stays internal**: it is visible to managers only, never to the contributor nor in the iCal feed.
- There is no signal anywhere other than on the resource's page: the list of resources shows nothing.

## Frequently asked questions

::accordion
:::accordion-item{label="I need to close a room for works, but subscriptions are already planned."}
Cascade refuses to set the unavailability and lists the subscriptions at issue. Cancel them (see [Cancel a subscription](/en/aide/souscriptions/annuler-une-souscription)) or move them with an amendment, then set the unavailability.
:::
:::accordion-item{label="How do I block several days in a row on an hourly type?"}
Enter 00:00 as the start on the first day, and 00:00 as the end on the day after the last day.
:::
:::accordion-item{label="The Ajouter une indisponibilité button doesn't appear."}
The resource's type has **Illimitée** (Unlimited) availability: only deletions are possible.
:::
::
