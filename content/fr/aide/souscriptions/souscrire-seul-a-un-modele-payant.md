---
title: "Souscrire seul à un modèle payant (paiement par carte)"
module: "Souscriptions"
moduleSlug: souscriptions
order: 9
actors: ["Contributeur", "Gérant"]
enBref: "Un contributeur s'inscrit seul depuis le lien public d'un modèle de souscription payant, puis règle par carte bancaire : tu n'interviens pas, et la souscription n'est créée qu'une fois le paiement confirmé."
where: "Lien de souscription autonome du modèle › Payer par carte"
status: review
needs: ["creer-un-modele-de-souscription", "connecter-le-compte-stripe", "choisir-le-moyen-de-paiement-par-defaut"]
glossary: ["compte-stripe", "contributeur", "contribution", "creneau", "delai-de-prelevement", "lien-permanent", "modele-de-souscription", "montant-fixe-par-le-gerant", "paiement", "permanente", "ponctuel", "recurrent", "ressource", "signataire", "souscription", "souscription-autonome"]
video: ""
videoStatus: none
---

## Avant de commencer

Ce qui suit se prépare côté gérant, une fois pour toutes :

- Le modèle de souscription doit être compatible avec la souscription autonome : montant **Fixé dans le modèle** et supérieur à 0 €, **Carte bancaire** parmi les moyens de paiement autorisés, un délai de prélèvement renseigné, adhésion **Sans signature** ou **Conditions**, et soit aucun type de ressources, soit un modèle ponctuel lié à un type de ressources non archivé. Voir [Créer un modèle de souscription](/aide/modeles-de-souscription/creer-un-modele-de-souscription) et [Choisir le moyen de paiement par défaut et le délai de prélèvement](/aide/modeles-de-souscription/choisir-le-moyen-de-paiement-par-defaut).
- Le compte Stripe de l'organisation doit être connecté et pouvoir encaisser par carte. Voir [Connecter le compte Stripe de l'organisation](/aide/paiements/connecter-le-compte-stripe).
- Sur la page du modèle, dans la carte **Souscription autonome**, clique sur **Activer la souscription autonome**. Si le modèle n'est pas compatible, la carte affiche **Ce modèle ne permet pas encore la souscription autonome** avec la raison. Copie ensuite l'adresse du lien et diffuse-la : elle ne contient rien de personnel. **Régénérer le lien** remplace l'adresse (l'ancienne cesse de fonctionner) et **Désactiver** la coupe.
- Pour qu'une ressource ou un créneau ne soit pas proposé à telle période, voir [Rendre une ressource indisponible sur une période](/aide/ressources/rendre-une-ressource-indisponible).

Les étapes suivantes sont celles du contributeur, qui n'a pas de compte : il passe uniquement par ce lien et par les e-mails qu'il reçoit.

## Étapes

### 1. Ouvre le lien du modèle

La page **Souscrire à** (suivi du nom du modèle) affiche le prix à payer, par exemple « 50,00 € TTC par mois » pour un modèle récurrent, ou « 50,00 € TTC » pour un modèle ponctuel ou permanent. Le formulaire complet est proposé directement.

Si tu es déjà contributeur, clique plutôt sur **Déjà contributeur ? Recevoir un lien par e-mail** : voir l'étape 2. Les modèles réservés à certains contributeurs ou gratuits n'affichent que la saisie de l'adresse e-mail.

### 2. Renseigne tes coordonnées et ta structure

Sous **Vos coordonnées**, saisis **Votre nom** et **Adresse e-mail** : ce sont ceux du signataire. Sous **Votre structure**, **Nom de la structure** reste facultatif : laisse-le vide pour reprendre ton nom.

Quand le mode d'envoi du modèle est la facture, Cascade demande aussi l'adresse de facturation : **Pays**, **Adresse**, **Code postal**, **Ville**, puis le numéro d'identification de la structure et **N° TVA** si elle en a un.

**Si ton adresse est déjà connue de Cascade** (tu es déjà contributeur), la page ne te fait pas payer tout de suite : elle te répond comme à toute autre adresse, **Vérifiez votre boîte mail**, et ce que tu as saisi sur toi-même est ignoré. Tu reçois un lien personnel, valable 24 heures. Il ouvre la page **Souscrire à** où tu choisis, sous **Pour quelle structure souscrivez-vous ?**, la structure concernée (une structure qui a déjà une souscription en cours à ce modèle est signalée par **Déjà une souscription en cours**). Si le modèle a des conditions, tu remplis leurs champs, tu lis le texte et tu coches **J’ai lu les conditions et je les accepte** : sans cela, le bouton de paiement reste grisé. Ensuite, continue à l'étape 3 ou 4.

### 3. Choisis la ressource et le créneau

Cette étape n'existe que pour un modèle lié à un type de ressources (une salle, un poste…). Les étapes se suivent : **Que souhaitez-vous réserver ?**, puis **Choisissez votre créneau**, puis **Vérifiez votre réservation**. Seuls les jours ou créneaux encore libres sont proposés, sans le motif de ceux qui ne le sont pas. Le récapitulatif permet de revenir avec **Modifier le créneau** ou **Changer de ressource**. Un créneau que quelqu'un d'autre est en train de payer n'est pas proposé non plus.

### 4. Clique sur Payer par carte

Le bouton final s'appelle **Payer par carte**. Sous le formulaire, un rappel indique « Paiement sécurisé par Stripe. Vous recevrez une confirmation par e-mail. » Le bouton se verrouille le temps de la redirection, pour qu'un second clic n'ouvre pas un deuxième paiement. Le prix et la date de début sont figés à ce moment-là : ce sont ceux que tu as vus, même si le paiement se termine après minuit.

### 5. Paie sur la page sécurisée de Stripe

Tu es envoyé sur une page de paiement par carte hébergée par Stripe. Elle reste ouverte 31 minutes. Sur un modèle récurrent, un texte te demande l'autorisation de débiter la carte aux échéances suivantes ; sur un modèle ponctuel ou permanent, la carte n'est pas conservée.

### 6. Retrouve la page de retour

Après le paiement, tu reviens sur Cascade. La page dépend de ce qui s'est passé :

- **Merci, votre souscription est confirmée** : la souscription est créée. La page rappelle le modèle, la structure, la ressource et le créneau, le montant reçu et la référence du paiement.
- **Paiement en cours de traitement** : la banque n'a pas encore confirmé. La page s'actualise toute seule toutes les 3 secondes, 10 fois, puis propose **Actualiser**.
- **Paiement annulé** ou **Le délai de paiement est dépassé** : la carte n'a pas été débitée et rien n'est enregistré. Le bouton **Recommencer** relance le parcours.
- **Paiement reçu, souscription non enregistrée** : le paiement est arrivé mais la souscription n'a pas pu être créée (voir « Bon à savoir »). La page donne le contact de l'organisation.

## Et ensuite ?

- **Souscription** : elle est créée au moment où le paiement est confirmé, et pas avant. Pour une adresse inconnue, Cascade crée à ce moment la structure contributrice, avec le signataire comme contact : son adresse est connue la fois suivante. Pour une adresse connue, la souscription est créée sur la structure choisie.
- **Paiement** : la première contribution est réglée par ce paiement par carte. Tu la retrouves dans [Consulter et filtrer les contributions](/aide/contributions/consulter-et-filtrer-les-contributions), et la souscription dans [Consulter et filtrer les souscriptions](/aide/souscriptions/consulter-et-filtrer-les-souscriptions).
- **E-mail** : le contributeur reçoit un e-mail de confirmation, qui rappelle le montant reçu et la référence du paiement.
- **Modèle récurrent** : la carte est gardée, et les contributions suivantes sont débitées sans que personne n'ait rien à faire, comme décrit dans [Encaisser par Stripe (prélèvement SEPA ou carte bancaire)](/aide/paiements/encaisser-par-stripe). Les contributions elles-mêmes sont créées comme les autres : voir [Générer automatiquement les contributions récurrentes](/aide/contributions/generer-automatiquement-les-contributions-recurrentes) et [Ce que Cascade fait chaque jour](/aide/general/ce-que-cascade-fait-chaque-jour).
- **Réservation** : le créneau apparaît dans l'occupation de la ressource, voir [Suivre l'occupation des ressources](/aide/ressources/suivre-l-occupation-des-ressources).

## Bon à savoir

- **Rien n'est enregistré avant le paiement.** Tant que la personne n'a pas payé, il n'y a ni souscription, ni contributeur, ni contribution.
- **Le créneau est retenu pendant le paiement**, environ 30 minutes : il n'est plus proposé à personne d'autre et ne peut plus être réservé, par le lien comme par toi. Annuler le paiement ne libère pas le créneau tout de suite : il se libère à la fin de ce délai.
- **Un paiement n'est jamais pris deux fois** : si la même adresse relance un paiement alors qu'un premier est déjà réglé, elle est renvoyée sur la page de retour du paiement réglé, et les pages de paiement ouvertes plus tôt sont fermées.
- **Paiement reçu mais souscription non enregistrée** : si un paiement réussit mais que la souscription ne peut plus être créée (créneau pris entre-temps, montant ou modèle modifié, structure qui n'est plus autorisée), rien n'est enregistré et l'équipe de Cascade est alertée. Il n'y a pas de remboursement automatique : il se fait à la main, à partir du contact de l'organisation affiché sur la page.
- **Aucun rapprochement avec une structure existante** pour une adresse inconnue : une nouvelle structure est créée, même si le même numéro d'identification existe déjà.
- **Carte devenue inutilisable** : si le compte Stripe ne peut plus encaisser par carte après l'activation, le lien reste actif mais le parcours payant affiche « La souscription n'est pas possible pour le moment, contactez » suivi de ta structure. La carte **Souscription autonome** du modèle affiche alors une alerte avec la raison.
- **Le prélèvement SEPA** n'est pas proposé dans ce parcours : le paiement se fait par carte seulement, pour l'instant.
- **Les demandes en cours** sont suivies dans **Souscriptions › Demandes de souscription**, à part des listes de souscriptions et de contributions.
- Le nombre d'envois du formulaire est limité par visiteur et par lien.

## Questions fréquentes

::accordion
:::accordion-item{label="Ma carte a été débitée mais la page dit que la souscription n'est pas enregistrée."}
Le paiement est bien arrivé mais la souscription n'a pas pu être créée : l'organisation te contacte pour te rembourser ou régulariser. L'adresse de contact est affichée sur la page.
:::
:::accordion-item{label="J'ai fermé la page de paiement sans payer."}
Rien n'a été débité ni enregistré. Rouvre le lien du modèle et recommence. Si ton adresse est déjà connue, le lien reçu par e-mail expire avec la page de paiement : redemande-en un depuis le lien du modèle.
:::
:::accordion-item{label="Le créneau que je voulais n'est plus proposé."}
Quelqu'un est probablement en train de le payer : il est retenu environ 30 minutes, puis de nouveau proposé s'il n'est pas payé.
:::
:::accordion-item{label="Je suis déjà contributeur : pourquoi dois-je passer par un e-mail ?"}
Pour t'identifier : Cascade ne te fait pas payer avant d'avoir vérifié ton adresse, puis tu choisis la structure concernée.
:::
::
