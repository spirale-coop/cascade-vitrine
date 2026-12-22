---
title: "Manage resource types and their resources"
module: "Resources"
moduleSlug: ressources
order: 1
actors: ["Manager"]
enBref: "Describe what your contributors can book (rooms, desks, offices…): you create a resource type with its rules and characteristics, then add resources to it one by one or by CSV import."
where: "Configuration › Ressources (Resources)"
status: review
needs: []
glossary: ["caracteristique", "creneau", "flux-ical", "modele-de-souscription", "ressource", "type-de-ressources"]
video: ""
videoStatus: none
---

## Before you start

- You need to know whether your resources are booked by the day or by the hour, and how many bookings can take place at the same time: these two choices are made when the resource type is created.
- For a contributor to book a resource, the Subscription model must be linked to a resource type (**Ressources** (Resources) section of the model). See [Create a subscription model](/en/aide/modeles-de-souscription/creer-un-modele-de-souscription).

## Steps

### 1. Open the list of resources

In the menu, **Configuration** group, click **Ressources** (Resources). The list shows your resource types with their availability mode. The **Archivés** (Archived) tab shows the ones you have archived.

![The list of resources, with the Ressources (Resources) menu entry](/aide/gerer-les-types-de-ressources/ressources-01-liste.png)

### 2. Create a resource type

Click **Nouveau type de ressources** (New resource type) and fill in the form:

- **Nom** (Name): for example « Salles de réunion » (Meeting rooms). Two active types cannot have the same name (whatever the case).
- **Mode de disponibilité** (Availability mode):
  - **Illimitée** (Unlimited): as many simultaneous bookings as you like;
  - **Exclusive** (default choice): only one booking at a time, like a meeting room;
  - **Capacité N** (Capacity N): up to N bookings at the same time, N being a number characteristic specific to each resource, like a coworking space.
- **Précision des réservations** (Booking precision): by the day or by the hour.

![The name, availability mode and precision of a resource type](/aide/gerer-les-types-de-ressources/ressources-02-type.png)

### 3. Set the usage rules (hourly bookings)

This section only appears for an hourly type. Everything is optional; leave it empty to set no constraint.

- **Pas des créneaux** (Slot step): the start and end times of a slot fall on this step, counted from midnight (5 min, 10 min, 15 min, 20 min, 30 min, 1 h, 2 h, 3 h, 4 h, 6 h, 8 h, 12 h or 24 h).
- **Durée minimale** (Minimum duration) and **Durée maximale** (Maximum duration): they must be multiples of the step, and the maximum duration cannot be shorter than the minimum.
- **Plages réservables** (Bookable time ranges): the days and hours during which bookings can be made (**Ajouter une plage** (Add a range)). A slot must fit entirely within one of these ranges; a range ending at 00:00 runs to the end of the day. The start and end times must fall on the step. You can define up to 50 ranges.

![The Règles d'usage (Usage rules) section, with a bookable range to fill in](/aide/gerer-les-types-de-ressources/ressources-03-regles.png)

### 4. Define the characteristics

In **Caractéristiques** (Characteristics), click **Ajouter une caractéristique** (Add a characteristic) for each piece of information to fill in on each resource (floor, surface area, rent, equipment…). You can reorder them: this order is the order of the columns in the list of resources.

For each one, choose a **Libellé** (Label) and a **Type**:

- **Texte** (Text) (1,000 characters at most);
- **Nombre** (Number);
- **Sélecteur** (Selector): you enter the list of options (**Ajouter une option** (Add an option)), one of which will be chosen for each resource;
- **Oui/Non** (Yes/No);
- **Surface (m²)** (Surface area (m²));
- **Montant (€)** (Amount (€)).

Then tick, as needed:

- **Obligatoire** (Required): the value will have to be entered for each resource (a Yes/No characteristic is never required: « no » is an answer);
- **Afficher dans le choix de la ressource** (Show when choosing the resource): the value is shown when the resource is chosen in a subscription;
- **Sert de capacité** (Used as capacity) (**Capacité N** mode only, number characteristic): this is the number of possible simultaneous bookings. Only one characteristic serves as capacity and it is always required; in **Capacité N** mode, there must be exactly one.

You can also use these characteristics in [Write the contract template (variables in square brackets)](/en/aide/modeles-de-souscription/rediger-le-modele-de-contrat): each one becomes a variable offered in the editor.

Click **Créer le type de ressources** (Create the resource type). You land on the type's page, which shows its availability mode, its precision and its usage rules.

![A Surface characteristic, and the Créer le type de ressources (Create the resource type) button](/aide/gerer-les-types-de-ressources/ressources-04-caracteristiques.png)

### 5. Add resources

On the type's page, click **Ajouter une ressource** (Add a resource):

- **Titre** (Title) (255 characters at most): two active resources of the same type cannot have the same title.
- One field per characteristic of the type, with the label you defined.

Click **Créer la ressource** (Create the resource). It appears in the type's list, with its characteristics as columns.

![The type's page, with the Ajouter une ressource (Add a resource) button](/aide/gerer-les-types-de-ressources/ressources-05-page-type.png)

![The form of a resource](/aide/gerer-les-types-de-ressources/ressources-06-ressource.png)

![The resource created, in the type's list](/aide/gerer-les-types-de-ressources/ressources-06c-liste-ressources.png)

### 6. Or import them from a CSV file

To add many resources at once, click **Importer un CSV** (Import a CSV).

1. Download the CSV template: it contains the columns of this type (semicolon separator, it opens in Excel or LibreOffice).
2. Fill in one resource per row, then drop the file.
3. Cascade checks each row: as long as a row is rejected (title already taken, invalid value, duplicate title in the file), the import is blocked and the errors are listed.
4. When everything is valid, click **Importer N ressources** (Import N resources). The file is limited to 1,000 rows.

![The import page, with the Télécharger le modèle (Download the template) button](/aide/gerer-les-types-de-ressources/ressources-07-import.png)

### 7. Edit a resource

In the type's list, click the title of a resource: you land on its page. Change whatever you want, then click **Enregistrer les modifications** (Save changes).

This page also shows:

- the resource's **Flux iCal** (iCal feed): see « What happens next? »;
- the subscriptions that carry the resource (the 20 most recent, with a link to the filtered list if there are more).

![The page of a resource, with the Enregistrer les modifications (Save changes) button](/aide/gerer-les-types-de-ressources/ressources-08-modifier.png)

### 8. Reconfigure the type

On the type's page, click **Configurer** (Configure). You get the form from step 2 again, with **Enregistrer les modifications** (Save changes) to confirm. You can change everything, with the precautions described in « Good to know ».

![The Configurer (Configure) button on a type's page](/aide/gerer-les-types-de-ressources/ressources-10-configurer.png)

## What happens next?

- **Subscriptions**: a subscription model linked to this type asks the manager to choose a resource for each subscription. Once the resource is taken, it counts as occupied for the duration of the subscription, according to the type's availability mode.
- **The iCal feed** (types in **Exclusive** or **Capacité N** (Capacity N) mode): on a resource's page, **Activer le flux iCal** (Enable the iCal feed) creates a link to add in Google Calendar (« Autres agendas » (Other calendars) › « + » › « À partir de l'URL » (From URL)). It only shows the occupied periods and does not allow booking. Anyone who has the link can view it. **Régénérer le lien** (Regenerate the link) makes the old one useless; **Désactiver** (Disable) cuts the feed (re-enabling it gives another link). If the type switches to **Illimitée** (Unlimited), the link is kept but suspended.

![The enabled Flux iCal (iCal feed) of a resource](/aide/gerer-les-types-de-ressources/ressources-09-ical.png)

- **Archive**: on a type's page, **Archiver** (Archive) removes the type and all its resources from the lists; on a resource's page, **Archiver la ressource** (Archive the resource) removes only that resource. Archived items can be found in the **Archivés** (Archived) tab (types) or **Archivées** (Archived) tab (resources), with a button to restore them.
- **Occupancy**: the occupancy rate and revenue of your resources are tracked in the « Occupation des ressources » (Resource occupancy) screen, just after **Ressources** (Resources) in the menu: see [Track resource occupancy](/en/aide/ressources/suivre-l-occupation-des-ressources). From a type's page, the **Voir l'occupation** (See occupancy) button takes you there directly.

## Good to know

- **Reconfiguring a type affects all its resources**, archived ones included: a deleted characteristic or a changed characteristic type loses the values the resources had, except for conversions: Selector to Text (the values become the option labels), Text to Selector (the values that match an option are kept), Number, Surface area and Amount between each other (the displayed value is kept).
- **A change that would create overbooking is refused**: switching to **Exclusive** or **Capacité N** (Capacity N) mode, or lowering a resource's capacity, is impossible as long as current or upcoming subscriptions would exceed what remains available. The message lists the subscriptions concerned.
- **A type cannot go back to daily** as long as a subscription model linked to this type is hourly. Conversely, an hourly model cannot be linked to a daily type.
- **A type cannot be archived** as long as a model linked to it has an active self-service subscription: disable it first.
- **An archived resource frees its title**: if an active resource has taken the same title in the meantime, restoring is refused until you rename one of them. The same rule applies to the name of an archived type.
- **The resources of an archived type remain inaccessible** as long as the type is archived.
- **A subscription model that has already been used can no longer change resource type.**
- There is no permanent deletion: archiving is the only way to remove a type or a resource.
- To block a resource for a period (private hire, works), set an unavailability from its page: see [Make a resource unavailable for a period](/en/aide/ressources/rendre-une-ressource-indisponible).

## Frequently asked questions

::accordion
:::accordion-item{label="Which availability mode should I choose for a coworking space?"}
**Capacité N** (Capacity N): create a number characteristic, for example « Places » (Seats), and tick **Sert de capacité** (Used as capacity). Each space will state its number of seats.
:::
:::accordion-item{label="I want to remove a resource without losing its history. What should I do?"}
Archive it: past subscriptions and their history remain viewable, and you can restore it later.
:::
:::accordion-item{label="The iCal feed doesn't appear on my resource's page."}
It is only offered for types in **Exclusive** or **Capacité N** (Capacity N) mode. For an **Illimitée** (Unlimited) type, there is nothing to show in a calendar.
:::
::
