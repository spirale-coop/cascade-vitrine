---
title: "Suivre l'occupation des ressources"
module: "Ressources"
moduleSlug: ressources
order: 3
actors: ["Gérant"]
enBref: "Vois quelles ressources sont occupées, sur quelles périodes et à quel taux, mois par mois, avec le revenu qu'elles rapportent. Tu peux comparer les types de ressources, puis descendre dans un type pour suivre chaque ressource."
where: "Occupation des ressources › (le type de ressources)"
status: review
needs: ["gerer-les-types-de-ressources", "creer-une-souscription"]
glossary: ["caracteristique", "creneau", "realise-engage", "ressource", "taux-d-occupation", "type-de-ressources", "volume"]
video: ""
videoStatus: none
---

## Avant de commencer

- Il te faut au moins un type de ressources, avec ses ressources. Sans type, l'écran te propose d'en créer un. Voir [Gérer les types de ressources et leurs ressources](/aide/ressources/gerer-les-types-de-ressources).
- Les chiffres viennent des souscriptions qui portent une ressource : une souscription occupe la ressource que tu lui as choisie. Voir [Créer une souscription (inviter un contributeur)](/aide/souscriptions/creer-une-souscription).
- Cet écran est réservé aux membres de ta cascade : les contributeurs n'y ont jamais accès.

## Étapes

### 1. Ouvre l'écran

Dans le menu, section Configuration, clique sur **Occupation des ressources**. L'écran s'ouvre sur la vue d'ensemble, tous types de ressources confondus.

![Le menu, avec Occupation des ressources](/aide/suivre-l-occupation-des-ressources/occupation-ressources-01-menu.png)

### 2. Choisis la période

En haut de l'écran, règle **Du mois de** et **Au mois de**. Par défaut, l'écran montre les 12 mois qui précèdent le mois en cours, le mois en cours et les 12 mois suivants. La période peut couvrir 60 mois au plus.

- Si tu choisis un mois de début après le mois de fin (ou l'inverse), l'autre date suit : tu obtiens un seul mois.
- Pour une année civile, choisis janvier puis décembre ; pour une année scolaire, septembre puis août.
- Clique sur **Période par défaut** pour revenir au réglage de départ. Le bouton est grisé quand tu y es déjà.

La période est conservée dans l'adresse de la page : tu peux la partager ou la remettre en favori, et elle reste la même quand tu ouvres un type.

![Les listes Du mois de et Au mois de, et le bouton Période par défaut](/aide/suivre-l-occupation-des-ressources/occupation-ressources-02-periode.png)

### 3. Lis la courbe des taux d'occupation

La courbe **Taux d'occupation mensuel par type** montre un point par mois et une ligne par type de ressources. La légende rappelle la base de calcul de chaque type, par exemple « Postes de coworking (places × jours, 7 j / 7) ».

- **Trait plein** : le réalisé, jusqu'à aujourd'hui.
- **Pointillés** : l'engagé, c'est-à-dire ce qui est déjà souscrit après aujourd'hui.
- Le mois en cours est un seul point, qui porte les deux. Une souscription sans date de fin compte comme engagée jusqu'au bout de la période affichée.
- Un type illimité n'a pas de ligne : il n'a pas de taux (voir l'étape 9).

Le taux est le rapport entre ce qui est occupé et ce qui est offert, mois par mois : une salle occupée 50 heures sur 200 heures réservables a un taux de 25 %. Le temps se compte en heures pour un type à l'heure, en jours pour un type à la journée.

![La courbe des taux d'occupation mensuels par type](/aide/suivre-l-occupation-des-ressources/occupation-ressources-03-courbe.png)

### 4. Compare les types dans le tableau « Par type »

Sous la courbe, le tableau **Par type** donne une ligne par type, sur toute la période choisie :

- **Base de calcul** : ce que le taux compte (par exemple « jours × ressources, 7 j / 7 » ou « heures sur plages réservables ») ;
- **Taux** ;
- **Volume**, avec son unité : heures réservées, jours occupés, places × heures ou places × jours ;
- **Souscriptions** et **Contributeurs** : le nombre de souscriptions et de contributeurs concernés. Une souscription compte une fois, même si elle a plusieurs versions ; un contributeur compte une fois, même s'il a plusieurs souscriptions ;
- **Revenu HT**.

Un type illimité apparaît avec « Pas de taux (illimité) ». Un type archivé n'apparaît que si la période recoupe son activité, avec le badge **Archivé**.

![Le tableau Par type, avec le nom d'un type à ouvrir](/aide/suivre-l-occupation-des-ressources/occupation-ressources-04-par-type.png)

### 5. Ouvre un type de ressources

Clique sur le nom d'un type dans le tableau. Sa page s'ouvre, avec un fil d'Ariane **Occupation des ressources** › le nom du type, et la même période.

Sous les listes de période, la ligne « Taux calculé sur : … » rappelle la base de calcul. Quatre tuiles résument la période :

- **Taux d'occupation** ;
- **Volume** ;
- **Revenu HT** ;
- **Revenu par m² et par mois**, seulement quand tu pondères par une surface (étape 6).

Deux courbes mensuelles suivent : le taux d'occupation, puis le **Revenu HT mensuel**. Cette seconde courbe est masquée quand le revenu est nul sur toute la période.

![Les tuiles de la page d'un type](/aide/suivre-l-occupation-des-ressources/occupation-ressources-05-tuiles.png)

### 6. Pondère par une surface

Par défaut, le taux compte le **Nombre de ressources** (ou la **Capacité** pour un type en mode capacité) : un bureau de 9 m² pèse autant qu'un bureau de 30 m². Pour mesurer l'occupation en surface, choisis une caractéristique de type Surface dans **Pondérer par**.

- Le taux devient « surface × jours » (ou « surface × heures »), et le volume s'exprime en « m² occupés en moyenne », avec les m² vacants.
- Les ressources dont la surface n'est pas renseignée sont exclues du calcul. Un avertissement du type « 13 / 14 renseignées » te le signale et mène à la liste des ressources du type, pour compléter.
- Cette liste n'est proposée que si le type a une caractéristique Surface et n'est pas illimité.

![La liste Pondérer par, avec la surface choisie](/aide/suivre-l-occupation-des-ressources/occupation-ressources-06-ponderer.png)

### 7. Découpe par une caractéristique

Dans **Découper par**, choisis une caractéristique de type Sélecteur ou Oui/Non du type (un étage, une orientation, la climatisation…). Les deux courbes affichent alors une ligne par valeur, par exemple une par étage. Les ressources sans valeur forment la ligne **Non renseigné**. Choisis **Aucun découpage** pour revenir à une seule ligne.

La liste n'apparaît que si le type a au moins une caractéristique de ce genre.

![Le découpage par étage, sur les deux courbes](/aide/suivre-l-occupation-des-ressources/occupation-ressources-07-decouper.png)

### 8. Compare les ressources dans le tableau « Par ressource »

En bas de la page, le tableau **Par ressource** donne une ligne par ressource : **Taux**, **Volume**, **Souscriptions** et **Revenu HT**. Les colonnes **Surface** et celle du découpage s'ajoutent quand tu les as choisies, ainsi que **€ / m² / mois** avec une surface.

- Clique sur l'en-tête d'une colonne pour trier. Par défaut, le tableau est trié par taux décroissant, et une valeur manquante passe toujours en dernier.
- Clique sur le titre d'une ressource pour ouvrir sa page de modification. Une ressource archivée n'a pas de lien : elle porte le badge **Archivée**.
- Une ressource n'est listée que si sa période d'offre recoupe la période choisie.

![Le tableau Par ressource](/aide/suivre-l-occupation-des-ressources/occupation-ressources-08-par-ressource.png)

### 9. Cas d'un type illimité

Un type illimité accepte autant de souscriptions que tu veux en même temps : il n'a donc pas de taux, seulement un volume (heures ou jours réservés). Sa page affiche « Type illimité : pas de taux, seulement des volumes », sans tuile ni colonne **Taux**, et sans liste **Pondérer par**.

![La page d'un type illimité, avec des volumes et sans taux](/aide/suivre-l-occupation-des-ressources/occupation-ressources-09-illimite.png)

## Et ensuite ?

Rien ne se déclenche : l'écran se contente de lire tes souscriptions. Les chiffres se mettent à jour dès que tu crées, modifies ou annules une souscription qui porte une ressource, ou que tu changes une ressource (voir [Gérer les types de ressources et leurs ressources](/aide/ressources/gerer-les-types-de-ressources)).

## Bon à savoir

- **Ce qui occupe une ressource** : une souscription occupe sa ressource de sa date de début à sa date de fin. À la journée, le jour de fin est compris ; à l'heure, la fin est exclue (une réservation de 14 h à 16 h libère la salle à 16 h). Une nouvelle version d'une souscription prend la suite de la précédente à sa date de début.
- **Qui occupe** : l'écran donne des totaux, jamais le nom des occupants. Pour retrouver une souscription, passe par la liste des souscriptions.
- **Une réservation hors des plages réservables ne compte pas** dans le taux ni dans le volume : seul le temps offert peut être occupé.
- **Les jours comptent 7 j / 7** pour un type à la journée, sans jour fermé : un lieu fermé le week-end ne peut pas atteindre 100 %.
- **Taux supérieur à 100 %** : possible quand plusieurs versions se chevauchent sur une même ressource. La courbe et les tableaux s'arrêtent à 100 % (une astérisque le signale) ; le taux réel s'affiche au survol.
- **Offre d'une ressource** : une ressource compte au taux de sa création à son archivage (ou à celui de son type). Si une souscription précède sa création, l'offre démarre à la première souscription.
- **Indisponibilités** : le temps pendant lequel une ressource est rendue indisponible sort de l'offre, sans volume ni revenu : des travaux ne font pas baisser le taux. Voir [Rendre une ressource indisponible sur une période](/aide/ressources/rendre-une-ressource-indisponible).
- **Revenu HT** : c'est la somme HT de toutes les contributions des souscriptions qui portent la ressource, payées ou non, avoirs et régularisations compris, rattachée au mois de la période de prestation. Il n'est pas proratisé : le revenu à venir est ce qui est déjà généré. Une réservation à l'heure est facturée au forfait, sans lien avec sa durée.
- **Valeurs d'aujourd'hui** : la capacité, la surface et les plages réservables ne sont pas conservées d'un mois à l'autre. Les modifier change aussi les taux des mois déjà écoulés.
- **Annuler ou supprimer une souscription** efface son occupation et son revenu de l'historique : les chiffres des mois passés peuvent changer.
- Cet écran se consulte seulement : il n'y a ni export ni réglage.

## Questions fréquentes

::accordion
:::accordion-item{label="Pourquoi le taux d'un type est-il plus bas que ce que je vois sur le terrain ?"}
Vérifie la base de calcul affichée sous le titre : pour un type à la journée, tous les jours comptent, week-ends compris. Vérifie aussi que les souscriptions concernées portent bien leur ressource.
:::
:::accordion-item{label="Pourquoi un type n'apparaît-il pas dans la vue d'ensemble ?"}
Un type archivé n'est listé que si la période choisie recoupe son activité. Élargis la période pour le retrouver.
:::
:::accordion-item{label="Comment mesurer l'occupation en m² plutôt qu'en nombre de bureaux ?"}
Ouvre le type, puis choisis une surface dans **Pondérer par**. Il faut que la caractéristique Surface existe sur le type et soit renseignée sur les ressources.
:::
::
