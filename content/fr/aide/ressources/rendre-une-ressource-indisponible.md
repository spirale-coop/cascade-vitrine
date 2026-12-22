---
title: "Rendre une ressource indisponible sur une période"
module: "Ressources"
moduleSlug: ressources
order: 2
actors: ["Gérant"]
enBref: "Bloque une ressource entière sur une période (privatisation, travaux…) : aucune souscription ne peut l'occuper pendant ce temps, ni par toi ni par le lien de souscription autonome."
where: "Configuration › Ressources › (le type) › (la ressource) › Indisponibilités"
status: review
needs: ["gerer-les-types-de-ressources"]
glossary: ["creneau", "flux-ical", "indisponibilite", "ressource", "taux-d-occupation", "type-de-ressources"]
video: ""
videoStatus: none
---

## Avant de commencer

- Il te faut une ressource dans un type à disponibilité **Exclusive** ou **Capacité N**. Voir [Gérer les types de ressources et leurs ressources](/aide/ressources/gerer-les-types-de-ressources). Sur un type **Illimitée**, on ne peut pas poser d'indisponibilité (voir « Bon à savoir »).
- Si des souscriptions occupent déjà la ressource sur la période voulue, elles doivent d'abord être annulées ou déplacées : une indisponibilité ne se pose pas par-dessus (voir « Bon à savoir »).

## Étapes

### 1. Ouvre la page de la ressource

Dans le menu, groupe **Configuration**, clique sur **Ressources**, ouvre le type, puis clique sur le titre de la ressource. Sous les caractéristiques, la section **Indisponibilités** liste celles qui sont en cours ou à venir, avec la période, le motif et une pastille **En cours** ou **À venir**. Sans indisponibilité, elle affiche « Aucune indisponibilité en cours ou à venir. ».

![La section Indisponibilités sur la page d'une ressource](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-01-section.png)

### 2. Clique sur Ajouter une indisponibilité

Une fenêtre s'ouvre. Elle s'adapte à la précision du type de ressources :

- **Type à la journée** : **Premier jour** et **Dernier jour (compris)**. Pour un seul jour, saisis deux fois la même date.
- **Type à l'heure** : **Début** et **Fin (exclue)**, avec la date et l'heure. La ressource est libre dès l'heure de fin. Pour bloquer des journées entières, saisis 00:00 comme début et 00:00 le lendemain du dernier jour.

Les règles d'usage du type (pas des créneaux, durées, plages réservables) ne s'appliquent pas ici : tu peux bloquer une semaine entière, de nuit comme de jour.

![La fenêtre d'un type à l'heure : début et fin avec l'heure](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-02-fenetre-heure.png)

![La fenêtre d'un type à la journée : premier et dernier jour](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-03-fenetre-jour.png)

### 3. Renseigne le motif

Le champ **Motif** est facultatif (255 caractères au plus). C'est une note interne, visible des gérants seulement : par exemple « Privatisation en discussion » ou « Travaux ». Sans motif, la liste affiche « Sans motif ».

![La fenêtre remplie, avec le motif](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-05-saisie.png)

### 4. Corrige un éventuel conflit

Si la période recoupe une souscription de la ressource, ou une autre indisponibilité, Cascade refuse et te dit lesquelles : « Grande salle » est déjà occupée sur cette période : suivi de la liste (contributeur et période pour une souscription ; « Indisponibilité – motif » et période pour une indisponibilité). Les contrats pas encore signés comptent. Change les dates, ou annule ou déplace d'abord les souscriptions concernées.

![Le refus : la salle est déjà occupée, avec la liste des souscriptions](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-04-conflit.png)

### 5. Clique sur Ajouter

Le bouton final s'appelle **Ajouter** (**Enregistrer** quand tu modifies une indisponibilité). Un message « Indisponibilité ajoutée. » confirme et l'indisponibilité apparaît dans la liste.

![L'indisponibilité dans la liste, avec sa pastille À venir](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-06-liste.png)

### 6. Modifie ou supprime une indisponibilité

Sur chaque ligne, le crayon ouvre la même fenêtre pour la modifier, et la corbeille la supprime après confirmation (**Supprimer cette indisponibilité ?**, puis **Confirmer**). La ressource redevient alors réservable sur la période.

![La confirmation de suppression](/aide/rendre-une-ressource-indisponible/indisponibilites-ressource-07-suppression.png)

Les indisponibilités passées sont repliées : clique sur **Afficher les indisponibilités passées** pour les voir, les corriger ou les supprimer.

## Et ensuite ?

- **Souscriptions créées par un gérant** : la ressource est refusée sur la période, avec un message qui nomme l'indisponibilité et son motif. Cela vaut pour [Créer une souscription (inviter un contributeur)](/aide/souscriptions/creer-une-souscription), [Modifier une souscription](/aide/souscriptions/modifier-une-souscription), [Inviter plusieurs contributeurs en masse](/aide/souscriptions/inviter-plusieurs-contributeurs-en-masse), [Faire un avenant](/aide/souscriptions/faire-un-avenant) et [Faire des avenants en masse](/aide/souscriptions/faire-des-avenants-en-masse) (dont l'aperçu exclut la ligne en cause et en donne la raison).
- **Souscription autonome** (voir [Souscrire seul à un modèle payant (paiement par carte)](/aide/souscriptions/souscrire-seul-a-un-modele-payant)) : un contributeur qui souscrit seul par le lien ne se voit plus proposer les jours et créneaux concernés, et son envoi final est refusé si une indisponibilité a été posée entre-temps. Il ne voit jamais le motif.
- **Flux iCal** : l'indisponibilité apparaît dans l'agenda comme les autres périodes occupées, « Occupé », sans motif.
- **Taux d'occupation** : la période sort de ce que la ressource offre, sans volume ni revenu : des travaux ne font donc pas baisser le taux. Voir [Suivre l'occupation des ressources](/aide/ressources/suivre-l-occupation-des-ressources).
- Aucun e-mail n'est envoyé et rien ne se déclenche : la période s'applique dès l'enregistrement.

## Bon à savoir

- **Toute la ressource est bloquée**, y compris toutes les places d'une ressource en mode **Capacité N**.
- **Pas de chevauchement** avec une souscription (contrat non signé compris) ni avec une autre indisponibilité de la ressource. Bout à bout, c'est permis : pour prolonger, modifie plutôt l'indisponibilité existante.
- **Les demandes de souscription en cours** n'empêchent pas la pose : c'est l'envoi final de la demande qui sera refusé.
- **La modification n'est contrôlée que si la période s'allonge.** Réduire la période ou ne changer que le motif est toujours possible, même sur une indisponibilité déjà en conflit.
- **Les dates passées sont permises** : tu peux ajouter ou corriger une indisponibilité passée, par exemple pour corriger les taux d'occupation après des travaux.
- **Une date de fin est obligatoire** : pas d'indisponibilité sans fin, ni de récurrence (« tous les lundis matin »). Une indisponibilité porte sur une seule ressource à la fois.
- **Type Illimitée** : tu ne peux pas poser d'indisponibilité. Si un type passe en Illimitée, ses indisponibilités sont conservées sans effet : un message l'indique et tu peux seulement les supprimer. Elles comptent de nouveau si le type redevient Exclusive ou Capacité N.
- **Ressource archivée** : ses indisponibilités sont conservées, sans effet, et reprennent à sa restauration. Rien ne vérifie alors les souscriptions créées entre-temps.
- **Le motif reste interne** : il est visible des gérants seulement, jamais du contributeur ni dans le flux iCal.
- Il n'y a pas de signal ailleurs que sur la page de la ressource : la liste des ressources n'affiche rien.

## Questions fréquentes

::accordion
:::accordion-item{label="Je dois fermer une salle pour des travaux, mais des souscriptions sont déjà prévues."}
Cascade refuse la pose et liste les souscriptions en cause. Annule-les (voir [Annuler une souscription](/aide/souscriptions/annuler-une-souscription)) ou déplace-les par un avenant, puis pose l'indisponibilité.
:::
:::accordion-item{label="Comment bloquer plusieurs jours d'affilée sur un type à l'heure ?"}
Saisis 00:00 comme début le premier jour, et 00:00 comme fin le lendemain du dernier jour.
:::
:::accordion-item{label="Le bouton Ajouter une indisponibilité n'apparaît pas."}
Le type de la ressource est en disponibilité **Illimitée** : seules les suppressions sont possibles.
:::
::
