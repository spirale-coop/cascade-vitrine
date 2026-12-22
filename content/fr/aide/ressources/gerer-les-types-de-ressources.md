---
title: "Gérer les types de ressources et leurs ressources"
module: "Ressources"
moduleSlug: ressources
order: 1
actors: ["Gérant"]
enBref: "Décris ce que tes contributeurs peuvent réserver (salles, postes, bureaux…) : tu crées un type de ressources avec ses règles et ses caractéristiques, puis tu y ajoutes les ressources une à une ou par import CSV."
where: "Configuration › Ressources"
status: review
needs: []
glossary: ["caracteristique", "creneau", "flux-ical", "modele-de-souscription", "ressource", "type-de-ressources"]
video: ""
videoStatus: none
---

## Avant de commencer

- Il faut savoir si tes ressources se réservent à la journée ou à l'heure, et combien de réservations peuvent avoir lieu en même temps : ces deux choix se font à la création du type de ressources.
- Pour qu'un contributeur réserve une ressource, le Modèle de souscription doit être lié à un type de ressources (section **Ressources** du modèle). Voir [Créer un modèle de souscription](/aide/modeles-de-souscription/creer-un-modele-de-souscription).

## Étapes

### 1. Ouvre la liste des ressources

Dans le menu, groupe **Configuration**, clique sur **Ressources**. La liste montre tes types de ressources avec leur mode de disponibilité. L'onglet **Archivés** affiche ceux que tu as archivés.

![La liste des ressources, avec l'entrée Ressources du menu](/aide/gerer-les-types-de-ressources/ressources-01-liste.png)

### 2. Crée un type de ressources

Clique sur **Nouveau type de ressources** et remplis le formulaire :

- **Nom** : par exemple « Salles de réunion ». Deux types actifs ne peuvent pas porter le même nom (majuscules ou non).
- **Mode de disponibilité** :
  - **Illimitée** : autant de réservations simultanées que voulu ;
  - **Exclusive** (choix par défaut) : une seule réservation à la fois, comme une salle de réunion ;
  - **Capacité N** : jusqu'à N réservations en même temps, N étant une caractéristique de type nombre propre à chaque ressource, comme un espace de coworking.
- **Précision des réservations** : à la journée ou à l'heure.

![Le nom, le mode de disponibilité et la précision d'un type de ressources](/aide/gerer-les-types-de-ressources/ressources-02-type.png)

### 3. Fixe les règles d'usage (réservations à l'heure)

Cette section n'apparaît que pour un type à l'heure. Tout est facultatif ; laisse vide pour ne rien contraindre.

- **Pas des créneaux** : les heures de début et de fin d'un créneau tombent sur ce pas, depuis minuit (5 min, 10 min, 15 min, 20 min, 30 min, 1 h, 2 h, 3 h, 4 h, 6 h, 8 h, 12 h ou 24 h).
- **Durée minimale** et **Durée maximale** : elles doivent être des multiples du pas, et la durée maximale ne peut pas être plus petite que la minimale.
- **Plages réservables** : les jours et les heures pendant lesquels on peut réserver (**Ajouter une plage**). Un créneau doit tenir entièrement dans l'une de ces plages ; une plage qui finit à 00:00 va jusqu'à la fin de la journée. Les heures de début et de fin doivent tomber sur le pas. Tu peux définir jusqu'à 50 plages.

![La section Règles d'usage, avec une plage réservable à compléter](/aide/gerer-les-types-de-ressources/ressources-03-regles.png)

### 4. Définis les caractéristiques

Dans **Caractéristiques**, clique sur **Ajouter une caractéristique** pour chaque information à renseigner sur chaque ressource (étage, surface, loyer, équipement…). Tu peux les réordonner : cet ordre est celui des colonnes de la liste des ressources.

Pour chacune, choisis un **Libellé** et un **Type** :

- **Texte** (1 000 caractères au plus) ;
- **Nombre** ;
- **Sélecteur** : tu saisis la liste des options (**Ajouter une option**), l'une d'elles se choisira pour chaque ressource ;
- **Oui/Non** ;
- **Surface (m²)** ;
- **Montant (€)**.

Puis coche, selon le besoin :

- **Obligatoire** : la valeur devra être saisie pour chaque ressource (une caractéristique Oui/Non n'est jamais obligatoire : « non » est une réponse) ;
- **Afficher dans le choix de la ressource** : la valeur est rappelée quand on choisit la ressource dans une souscription ;
- **Sert de capacité** (mode **Capacité N** uniquement, caractéristique de type nombre) : c'est le nombre de réservations simultanées possibles. Une seule caractéristique sert de capacité et elle est toujours obligatoire ; en mode **Capacité N**, il en faut exactement une.

Tu peux aussi utiliser ces caractéristiques dans le [Rédiger le modèle de contrat (variables entre crochets)](/aide/modeles-de-souscription/rediger-le-modele-de-contrat) : chacune devient une variable proposée dans l'éditeur.

Clique sur **Créer le type de ressources**. Tu arrives sur la page du type, qui rappelle son mode de disponibilité, sa précision et ses règles d'usage.

![Une caractéristique de type Surface, et le bouton Créer le type de ressources](/aide/gerer-les-types-de-ressources/ressources-04-caracteristiques.png)

### 5. Ajoute des ressources

Sur la page du type, clique sur **Ajouter une ressource** :

- **Titre** (255 caractères au plus) : deux ressources actives d'un même type ne peuvent pas porter le même titre.
- Une zone par caractéristique du type, avec le libellé que tu as défini.

Clique sur **Créer la ressource**. Elle apparaît dans la liste du type, avec ses caractéristiques en colonnes.

![La page du type, avec le bouton Ajouter une ressource](/aide/gerer-les-types-de-ressources/ressources-05-page-type.png)

![Le formulaire d'une ressource](/aide/gerer-les-types-de-ressources/ressources-06-ressource.png)

![La ressource créée dans la liste du type](/aide/gerer-les-types-de-ressources/ressources-06c-liste-ressources.png)

### 6. Ou importe-les depuis un fichier CSV

Pour ajouter beaucoup de ressources d'un coup, clique sur **Importer un CSV**.

1. Télécharge le modèle CSV : il contient les colonnes de ce type (séparateur point-virgule, il s'ouvre dans Excel ou LibreOffice).
2. Complète une ressource par ligne, puis dépose le fichier.
3. Cascade vérifie chaque ligne : tant qu'une ligne est refusée (titre déjà pris, valeur invalide, titre en double dans le fichier), l'import est bloqué et les erreurs sont listées.
4. Quand tout est valide, clique sur **Importer N ressources**. Le fichier est limité à 1 000 lignes.

![La page d'import, avec le bouton Télécharger le modèle](/aide/gerer-les-types-de-ressources/ressources-07-import.png)

### 7. Modifie une ressource

Dans la liste du type, clique sur le titre d'une ressource : tu arrives sur sa page. Change ce que tu veux, puis clique sur **Enregistrer les modifications**.

Cette page affiche aussi :

- le **Flux iCal** de la ressource : voir « Et ensuite ? » ;
- les souscriptions qui portent la ressource (les 20 plus récentes, avec un lien vers la liste filtrée si elles sont plus nombreuses).

![La page d'une ressource, avec le bouton Enregistrer les modifications](/aide/gerer-les-types-de-ressources/ressources-08-modifier.png)

### 8. Reconfigure le type

Sur la page du type, clique sur **Configurer**. Tu retrouves le formulaire de l'étape 2, avec **Enregistrer les modifications** pour valider. Tu peux tout changer, avec les précautions décrites dans « Bon à savoir ».

![Le bouton Configurer sur la page d'un type](/aide/gerer-les-types-de-ressources/ressources-10-configurer.png)

## Et ensuite ?

- **Les souscriptions** : un modèle de souscription lié à ce type propose au gérant de choisir une ressource pour chaque souscription. Une fois la ressource prise, elle compte comme occupée sur la durée de la souscription, selon le mode de disponibilité du type.
- **Le flux iCal** (types en mode **Exclusive** ou **Capacité N**) : sur la page d'une ressource, **Activer le flux iCal** crée un lien à ajouter dans Google Agenda (« Autres agendas » › « + » › « À partir de l'URL »). Il montre seulement les périodes occupées et ne permet pas de réserver. Toute personne qui détient le lien peut le consulter. **Régénérer le lien** rend l'ancien inutile ; **Désactiver** coupe le flux (une réactivation donne un autre lien). Si le type passe en **Illimitée**, le lien est conservé mais suspendu.

![Le Flux iCal activé d'une ressource](/aide/gerer-les-types-de-ressources/ressources-09-ical.png)

- **Archiver** : sur la page d'un type, **Archiver** retire le type et toutes ses ressources des listes ; sur la page d'une ressource, **Archiver la ressource** ne retire qu'elle. Les éléments archivés se retrouvent dans l'onglet **Archivés** (types) ou **Archivées** (ressources), avec un bouton pour les restaurer.
- **L'occupation** : le taux d'occupation et les revenus de tes ressources se suivent dans l'écran « Occupation des ressources », juste après **Ressources** dans le menu : voir [Suivre l'occupation des ressources](/aide/ressources/suivre-l-occupation-des-ressources). Depuis la page d'un type, le bouton **Voir l'occupation** y mène directement.

## Bon à savoir

- **Reconfigurer un type touche toutes ses ressources**, archivées comprises : une caractéristique supprimée ou un type de caractéristique changé fait perdre les valeurs que les ressources avaient, sauf conversions : Sélecteur vers Texte (les valeurs deviennent les libellés des options), Texte vers Sélecteur (les valeurs qui correspondent à une option sont gardées), Nombre, Surface et Montant entre eux (la valeur affichée est conservée).
- **Un changement qui créerait un surbooking est refusé** : passer en mode **Exclusive** ou **Capacité N**, ou baisser la capacité d'une ressource, est impossible tant que des souscriptions en cours ou à venir dépasseraient ce qui reste disponible. Le message liste les souscriptions concernées.
- **Un type ne repasse pas à la journée** tant qu'un modèle de souscription lié à ce type est à l'heure. Inversement, un modèle à l'heure ne peut pas être lié à un type à la journée.
- **Un type ne s'archive pas** tant qu'un modèle qui lui est lié a une souscription autonome active : désactive-la d'abord.
- **Une ressource archivée libère son titre** : si une ressource active porte entre-temps le même titre, la restauration est refusée jusqu'à ce que tu en renommes une. Même règle pour le nom d'un type archivé.
- **Les ressources d'un type archivé restent inaccessibles** tant que le type est archivé.
- **Un modèle de souscription déjà utilisé ne peut plus changer de type de ressources.**
- Il n'y a pas de suppression définitive : l'archivage est le seul moyen de retirer un type ou une ressource.
- Pour bloquer une ressource sur une période (privatisation, travaux), pose une indisponibilité depuis sa page : voir [Rendre une ressource indisponible sur une période](/aide/ressources/rendre-une-ressource-indisponible).

## Questions fréquentes

::accordion
:::accordion-item{label="Quel mode de disponibilité choisir pour un espace de coworking ?"}
**Capacité N** : crée une caractéristique de type nombre, par exemple « Places », et coche **Sert de capacité**. Chaque espace indiquera son nombre de places.
:::
:::accordion-item{label="Je veux retirer une ressource sans perdre son historique, que faire ?"}
Archive-la : les souscriptions passées et leur historique restent consultables, et tu peux la restaurer plus tard.
:::
:::accordion-item{label="Le flux iCal n'apparaît pas sur la page de ma ressource."}
Il n'est proposé que pour les types en mode **Exclusive** ou **Capacité N**. Pour un type **Illimitée**, il n'y a rien à afficher dans un agenda.
:::
::
