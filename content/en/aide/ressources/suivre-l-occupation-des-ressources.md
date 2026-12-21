---
title: "Track resource occupancy"
module: "Resources"
moduleSlug: ressources
order: 3
actors: ["Manager"]
enBref: "See which resources are occupied, over which periods and at what rate, month by month, with the revenue they bring in. You can compare resource types, then drill down into a type to follow each resource."
where: "Occupation des ressources (Resource occupancy) › (the resource type)"
status: review
needs: ["gerer-les-types-de-ressources", "creer-une-souscription"]
glossary: ["caracteristique", "creneau", "realise-engage", "ressource", "taux-d-occupation", "type-de-ressources", "volume"]
video: ""
videoStatus: none
---

## Before you start

- You need at least one resource type, with its resources. With no type, the screen offers to create one. See [Manage resource types and their resources](/en/aide/ressources/gerer-les-types-de-ressources).
- The figures come from the subscriptions that carry a resource: a subscription occupies the resource you chose for it. See [Create a subscription (invite a contributor)](/en/aide/souscriptions/creer-une-souscription).
- This screen is reserved for the members of your Cascade: contributors never have access to it.

## Steps

### 1. Open the screen

In the menu, Configuration section, click **Occupation des ressources** (Resource occupancy). The screen opens on the overview, all resource types combined.

![The menu, with Occupation des ressources (Resource occupancy)](/aide/suivre-l-occupation-des-ressources/occupation-ressources-01-menu.png)

### 2. Choose the period

At the top of the screen, set **Du mois de** (From the month of) and **Au mois de** (To the month of). By default, the screen shows the 12 months before the current month, the current month and the 12 following months. The period can cover 60 months at most.

- If you choose a start month after the end month (or the reverse), the other date follows: you get a single month.
- For a calendar year, choose January then December; for a school year, September then August.
- Click **Période par défaut** (Default period) to go back to the initial setting. The button is greyed out when you are already there.

The period is kept in the page address: you can share it or bookmark it, and it stays the same when you open a type.

![The Du mois de (From the month of) and Au mois de (To the month of) lists, and the Période par défaut (Default period) button](/aide/suivre-l-occupation-des-ressources/occupation-ressources-02-periode.png)

### 3. Read the occupancy rate chart

The **Taux d'occupation mensuel par type** (Monthly occupancy rate by type) chart shows one point per month and one line per resource type. The legend gives the calculation basis of each type, for example « Postes de coworking (places × jours, 7 j / 7) » (Coworking desks (places × days, 7 days a week)).

- **Solid line**: the actual, up to today.
- **Dotted line**: the committed, that is, what has already been subscribed after today.
- The current month is a single point, which carries both. A subscription with no end date counts as committed until the end of the displayed period.
- An unlimited type has no line: it has no rate (see step 9).

The rate is the ratio between what is occupied and what is offered, month by month: a room occupied 50 hours out of 200 bookable hours has a rate of 25%. Time is counted in hours for an hourly type, in days for a daily type.

![The chart of monthly occupancy rates by type](/aide/suivre-l-occupation-des-ressources/occupation-ressources-03-courbe.png)

### 4. Compare types in the « Par type » table

Below the chart, the **Par type** (By type) table gives one row per type, over the whole chosen period:

- **Base de calcul** (Calculation basis): what the rate counts (for example « jours × ressources, 7 j / 7 » (days × resources, 7 days a week) or « heures sur plages réservables » (hours over bookable ranges));
- **Taux** (Rate);
- **Volume**, with its unit: hours booked, days occupied, places × hours or places × days;
- **Souscriptions** (Subscriptions) and **Contributeurs** (Contributors): the number of subscriptions and contributors concerned. A subscription counts once, even if it has several versions; a contributor counts once, even if they have several subscriptions;
- **Revenu HT** (Revenue excl. VAT).

An unlimited type appears with « Pas de taux (illimité) » (No rate (unlimited)). An archived type only appears if the period overlaps its activity, with the **Archivé** (Archived) badge.

![The Par type (By type) table, with the name of a type to open](/aide/suivre-l-occupation-des-ressources/occupation-ressources-04-par-type.png)

### 5. Open a resource type

Click the name of a type in the table. Its page opens, with a breadcrumb **Occupation des ressources** (Resource occupancy) › the type's name, and the same period.

Below the period lists, the line « Taux calculé sur : … » (Rate calculated on: …) gives the calculation basis. Four tiles summarise the period:

- **Taux d'occupation** (Occupancy rate);
- **Volume**;
- **Revenu HT** (Revenue excl. VAT);
- **Revenu par m² et par mois** (Revenue per m² per month), only when you weight by a surface area (step 6).

Two monthly charts follow: the occupancy rate, then the **Revenu HT mensuel** (Monthly revenue excl. VAT). This second chart is hidden when revenue is zero over the whole period.

![The tiles of a type's page](/aide/suivre-l-occupation-des-ressources/occupation-ressources-05-tuiles.png)

### 6. Weight by a surface area

By default, the rate counts the **Nombre de ressources** (Number of resources) (or the **Capacité** (Capacity) for a type in capacity mode): a 9 m² office weighs as much as a 30 m² office. To measure occupancy by surface area, choose a Surface characteristic in **Pondérer par** (Weight by).

- The rate becomes « surface × jours » (surface × days) (or « surface × heures » (surface × hours)), and the volume is expressed in « m² occupés en moyenne » (m² occupied on average), with the vacant m².
- Resources whose surface area is not filled in are excluded from the calculation. A warning such as « 13 / 14 renseignées » (13 / 14 filled in) tells you so and leads to the type's list of resources, so you can complete it.
- This list is only offered if the type has a Surface characteristic and is not unlimited.

![The Pondérer par (Weight by) list, with the surface area chosen](/aide/suivre-l-occupation-des-ressources/occupation-ressources-06-ponderer.png)

### 7. Break down by a characteristic

In **Découper par** (Break down by), choose a Selector or Yes/No characteristic of the type (a floor, an orientation, air conditioning…). Both charts then show one line per value, for example one per floor. Resources with no value form the **Non renseigné** (Not filled in) line. Choose **Aucun découpage** (No breakdown) to go back to a single line.

The list only appears if the type has at least one characteristic of this kind.

![The breakdown by floor, on both charts](/aide/suivre-l-occupation-des-ressources/occupation-ressources-07-decouper.png)

### 8. Compare resources in the « Par ressource » table

At the bottom of the page, the **Par ressource** (By resource) table gives one row per resource: **Taux** (Rate), **Volume**, **Souscriptions** (Subscriptions) and **Revenu HT** (Revenue excl. VAT). The **Surface** column and the breakdown column are added when you have chosen them, as well as **€ / m² / mois** (€ / m² / month) with a surface area.

- Click a column header to sort. By default, the table is sorted by descending rate, and a missing value always goes last.
- Click the title of a resource to open its edit page. An archived resource has no link: it carries the **Archivée** (Archived) badge.
- A resource is only listed if its offer period overlaps the chosen period.

![The Par ressource (By resource) table](/aide/suivre-l-occupation-des-ressources/occupation-ressources-08-par-ressource.png)

### 9. The case of an unlimited type

An unlimited type accepts as many subscriptions as you want at the same time: it therefore has no rate, only a volume (hours or days booked). Its page shows « Type illimité : pas de taux, seulement des volumes » (Unlimited type: no rate, only volumes), with no **Taux** (Rate) tile or column, and no **Pondérer par** (Weight by) list.

![The page of an unlimited type, with volumes and no rate](/aide/suivre-l-occupation-des-ressources/occupation-ressources-09-illimite.png)

## What happens next?

Nothing is triggered: the screen only reads your subscriptions. The figures update as soon as you create, edit or cancel a subscription that carries a resource, or change a resource (see [Manage resource types and their resources](/en/aide/ressources/gerer-les-types-de-ressources)).

## Good to know

- **What occupies a resource**: a subscription occupies its resource from its start date to its end date. By the day, the end day is included; by the hour, the end is excluded (a booking from 2 p.m. to 4 p.m. frees the room at 4 p.m.). A new version of a subscription takes over from the previous one on its start date.
- **Who occupies**: the screen gives totals, never the names of the occupants. To find a subscription, go through the list of subscriptions.
- **A booking outside the bookable ranges does not count** in the rate or the volume: only the time offered can be occupied.
- **Days count 7 days a week** for a daily type, with no closed day: a place closed at weekends cannot reach 100%.
- **Rate above 100%**: possible when several versions overlap on the same resource. The chart and the tables stop at 100% (an asterisk indicates it); the actual rate is shown on hover.
- **A resource's offer**: a resource counts in the rate from its creation to its archiving (or that of its type). If a subscription precedes its creation, the offer starts at the first subscription.
- **Unavailabilities**: the time during which a resource is made unavailable is removed from the offer, with no volume or revenue: works do not lower the rate. See [Make a resource unavailable for a period](/en/aide/ressources/rendre-une-ressource-indisponible).
- **Revenue excl. VAT**: this is the sum excl. VAT of all contributions of the subscriptions that carry the resource, paid or not, credit notes and adjustments included, attached to the month of the service period. It is not prorated: upcoming revenue is what has already been generated. An hourly booking is invoiced at a flat rate, regardless of its duration.
- **Today's values**: capacity, surface area and bookable ranges are not kept from one month to the next. Changing them also changes the rates of months already past.
- **Cancelling or deleting a subscription** erases its occupancy and revenue from the history: the figures of past months may change.
- This screen is view-only: there is no export and no setting.

## Frequently asked questions

::accordion
:::accordion-item{label="Why is a type's rate lower than what I see on the ground?"}
Check the calculation basis shown below the title: for a daily type, every day counts, weekends included. Also check that the subscriptions concerned do carry their resource.
:::
:::accordion-item{label="Why doesn't a type appear in the overview?"}
An archived type is only listed if the chosen period overlaps its activity. Widen the period to find it.
:::
:::accordion-item{label="How do I measure occupancy in m² rather than in number of offices?"}
Open the type, then choose a surface area in **Pondérer par** (Weight by). The Surface characteristic must exist on the type and be filled in on the resources.
:::
::
