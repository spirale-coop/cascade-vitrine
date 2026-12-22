---
title: "Encaisser par Stripe (prélèvement SEPA ou carte bancaire)"
module: "Paiements"
moduleSlug: paiements
order: 2
actors: ["Gérant", "Contributeur"]
enBref: "Le contributeur enregistre une fois son IBAN ou sa carte, puis Cascade débite chaque contribution à sa date, sans que tu aies rien à faire. Tu suis les débits, tu interviens quand l'un échoue, et tu peux arrêter ou reprendre un mandat."
where: "Contributions › Débits ; Souscriptions › Liste des contributeurs › (le contributeur) › Mandat ; Lien reçu par e-mail › Mes informations bancaires"
status: review
needs: ["connecter-le-compte-stripe", "choisir-le-moyen-de-paiement-par-defaut"]
glossary: ["compte-stripe", "contributeur", "contribution", "debit", "delai-de-prelevement", "mandat", "moyen-de-paiement-par-defaut", "paiement", "souscription"]
video: ""
videoStatus: none
---

## Avant de commencer

- Le compte Stripe de l'organisation doit être connecté : voir [Connecter le compte Stripe de l'organisation](/aide/paiements/connecter-le-compte-stripe).
- Le modèle de souscription doit proposer **Prélèvement SEPA** (ou **Carte bancaire**) et avoir un délai de prélèvement : voir [Choisir le moyen de paiement par défaut et le délai de prélèvement](/aide/modeles-de-souscription/choisir-le-moyen-de-paiement-par-defaut).
- Le paiement par carte n'est pas encore ouvert à toutes les organisations : tant qu'il ne l'est pas, seul le prélèvement SEPA apparaît. Quand il l'est, la carte suit exactement le même parcours que le SEPA : cette fiche vaut pour les deux, et dit « débit » pour la carte là où l'écran dit « prélèvement » pour le SEPA.
- Le contributeur n'a pas de compte : tout se passe pour lui par des liens reçus par e-mail.

## Étapes

### 1. Fais enregistrer son moyen de paiement au contributeur

Tu n'as rien à saisir toi-même. Le contributeur reçoit le lien d'enregistrement de lui-même à la signature de son contrat : l'e-mail de contrat signé contient un encadré **Dernière étape : votre IBAN** (ou **Dernière étape : votre carte bancaire**). Voir [Signer un contrat (contributeur)](/aide/contrats-et-signature/signer-un-contrat).

Une exception : quand le contributeur s'inscrit seul sur un modèle payant récurrent, il enregistre sa carte en payant la première contribution, sans passer par ce lien : voir [Souscrire seul à un modèle payant (paiement par carte)](/aide/souscriptions/souscrire-seul-a-un-modele-payant).

Pour lui renvoyer ce lien, ou en demander un nouveau, ouvre le menu **⋮** de sa souscription dans **Souscriptions**, ou son bloc **Mandat** dans **Liste des contributeurs**, puis choisis **Demander un mandat SEPA** ou **Demander une carte** (**Demander un nouveau mandat SEPA** ou **Demander une nouvelle carte** s'il en a déjà un : le nouveau remplace l'ancien). Cette demande n'est proposée que si le contributeur a une adresse e-mail. Le lien reçu est valable 30 jours.

![Le bloc Mandat d'un contributeur sans mandat et le bouton Demander un mandat SEPA](/aide/encaisser-par-stripe/stripe-01-demander-mandat.png)

![La fenêtre de confirmation de la demande de mandat](/aide/encaisser-par-stripe/stripe-02-demande-fenetre.png)

### 2. Le contributeur enregistre son IBAN ou sa carte

Le lien ouvre la page **Mes informations bancaires**. Elle rappelle le créancier, l'adhésion, le montant et la prochaine échéance. Le contributeur clique sur **Renseigner mon IBAN** (**Enregistrer ma carte** pour une carte) : il saisit ses coordonnées sur la page sécurisée de Stripe, puis revient sur Cascade.

La page lui dit ensuite **Tout est en ordre** (ou **Mandat en cours de validation** / **Carte en cours d'enregistrement** : il n'a rien à faire, un e-mail suivra). Un mandat ou une carte déjà enregistré peut être remplacé avec **Enregistrer un nouveau mandat** ou **Enregistrer une autre carte**. Pour une carte, le texte d'autorisation de débit est affiché à l'enregistrement.

Si le lien a expiré, la page affiche **Ce lien a expiré** : le contributeur en demande un nouveau à son gestionnaire, c'est-à-dire à toi (étape 1).

### 3. Le contributeur confirme un débit que sa banque veut authentifier

Un débit de carte peut être suspendu parce que la banque exige une authentification forte. Le contributeur reçoit alors l'e-mail **Action requise : confirmez votre paiement**, qui précise que rien n'a été débité pour l'instant. Le bouton **Confirmer mon paiement** ouvre la page **Confirmez votre paiement de** (montant), puis la page sécurisée de Stripe où sa banque le guide (code reçu par SMS ou validation dans son application). Le lien est valable 30 jours.

Une fois réglé, la page dit **Merci, votre paiement est confirmé**. Si le paiement a déjà été réglé ou est en cours, elle dit **Ce paiement ne peut plus être confirmé ici** ; après 30 jours, **Ce lien n'est plus valide**.

### 4. Suis les débits dans la page Débits

Dans le menu, va dans **Contributions**, puis **Débits**. Cette entrée n'apparaît que si l'un de tes modèles propose un moyen encaissé par Stripe, ou si un débit est déjà parti. Un badge indique le nombre de débits à traiter.

![L'entrée Débits du menu, sous Contributions](/aide/encaisser-par-stripe/stripe-03-menu-debits.png)

Le tableau liste chaque débit parti chez Stripe : **Contributeur·ice**, **Contribution**, **Moyen**, **Demandé le**, **Statut**, **Résolu le** et **Détail**. Par défaut, le filtre **Statut** est sur **À traiter** : un échec pas encore rattrapé, un litige encore ouvert, ou un débit resté **Sans réponse de Stripe**. Retire-le pour voir tous les débits, ou choisis **En cours**, **Payé**, **Échoué** ou **Contesté**. Tu peux aussi filtrer par **Moyen de paiement**, **Modèle** et **Date de demande**, ou chercher un contributeur ou un numéro de facture.

![La page Débits, ici sans aucun débit parti](/aide/encaisser-par-stripe/stripe-04-page-debits.png)

La colonne **Statut** peut ajouter **Déclenché à la main** ou le statut du litige. La colonne **Détail** donne le motif de l'échec en français, son code et ce qu'il te reste à faire.

En haut de la page, l'encadré **Paiements dus que le prochain passage ne débitera pas** compte les paiements dus que Cascade ne débitera pas (contribution pas encore facturée, aucun mandat actif, carte expirée, montant hors limites…). Chaque motif est un bouton qui ouvre la liste à corriger. Les attentes normales (pas encore facturée, déjà payée…) sont regroupées dessous, sous **En attente**. Cascade n'envoie rien en masse depuis cet encadré.

### 5. Programme un débit à la main

Quand un débit a échoué, ou que la contribution est seulement partiellement payée, Cascade ne retente pas : il attend ta décision. Dans **Contributions**, ouvre le menu **⋮** en bout de ligne de la contribution et choisis **Déclencher le prélèvement**. Cette action n'est proposée que si rien d'autre ne bloquerait le débit (mandat actif, compte Stripe opérationnel, montant dans les limites).

La fenêtre **Déclencher le prélèvement ?** te donne la date : dans 2 jours, le préavis le plus court. Le débit part au passage automatique de ce jour-là. Le contributeur reçoit l'e-mail **Prélèvement de … programmé le …** (**Débit de … programmé le …** pour une carte), qui lui sert de préavis. S'il n'a pas d'adresse, la fenêtre te le dit et rien ne part vers lui. Clique sur **Confirmer**.

La contribution affiche alors **Débit déclenché à la main**.

### 6. Révoque ou rétablis un mandat

Pour arrêter les débits d'un contributeur, ouvre son bloc **Mandat** dans **Liste des contributeurs**, ou le menu **⋮** de sa souscription ou de sa contribution, et choisis **Révoquer le mandat**. La fenêtre **Révoquer le mandat ?** précise que les débits à venir sont arrêtés, qu'un débit déjà parti suit son cours, que rien n'est supprimé chez Stripe et que le contributeur est prévenu par e-mail (ou non, faute d'adresse). Clique sur **Confirmer**.

![Le bloc Mandat d'un contributeur dont le mandat SEPA est en ordre, avec les boutons Révoquer le mandat et Demander un nouveau mandat SEPA](/aide/encaisser-par-stripe/stripe-05-bloc-mandat.png)

![La fenêtre Révoquer le mandat ?](/aide/encaisser-par-stripe/stripe-06-revocation-fenetre.png)

Pour reprendre, choisis **Rétablir le mandat** et confirme dans la fenêtre **Rétablir le mandat ?**. Cascade interroge d'abord Stripe : si le mandat ou la carte n'y est plus valable, le rétablissement est refusé et tu dois demander un nouveau mandat (étape 1). Si un débit refusé est relancé, la fenêtre et le message de confirmation donnent sa date.

Le rétablissement n'est possible que pour un mandat révoqué par un gérant, ou une carte que la banque a refusée définitivement. Un mandat remplacé, déclaré invalide par la banque, une carte expirée, un moyen retiré chez Stripe ou un litige perdu ne se rétablissent pas : demande un nouveau mandat ou une nouvelle carte.

## Et ensuite ?

- **Débit à la date prévue** : chaque jour, Cascade demande à Stripe les débits arrivés à date. Le paiement passe **En cours**, puis **Payé** ou **Échoué** selon la réponse de la banque. Voir [Ce que Cascade fait chaque jour](/aide/general/ce-que-cascade-fait-chaque-jour). Un débit n'est jamais envoyé si la contribution n'est pas encore facturée ou est déjà payée, si un autre débit est en cours ou a échoué, si le compte Stripe n'est pas opérationnel, s'il n'y a pas de mandat actif, si la carte est expirée, ou si le montant est inférieur à 0,50 € ou supérieur au plafond du moyen (10 000 € en SEPA, 999 999,99 € par carte).
- **Facture et préavis** : la facture, ou la demande de paiement, sert de préavis au contributeur. Son e-mail annonce la date du débit. Voir [Envoyer la facture par e-mail au contributeur](/aide/facturation/envoyer-la-facture-par-e-mail).
- **Après l'enregistrement** : le contributeur reçoit **Mandat enregistré** (**Carte enregistrée**), avec la liste de ses prochains débits.
- **Après un échec** : rien ne repart tout seul. Le débit repart quand le contributeur enregistre un nouveau mandat ou une nouvelle carte, ou quand tu rétablis le mandat, au plus tôt 2 jours plus tard. Sinon, programme-le toi-même (étape 5) ou enregistre un paiement. Pour une carte refusée, le contributeur reçoit **Paiement par carte refusé**, avec un bouton **Enregistrer une autre carte**.
- **Mandat arrêté par Cascade** : si la banque ou Stripe met fin à un mandat (carte perdue ou volée, autorisation retirée, carte expirée, moyen supprimé chez Stripe, débit contesté), le contributeur reçoit **Votre mandat de prélèvement est révoqué** (ou **Votre carte bancaire est révoquée**) avec le motif, les montants qui **Reste à régler** et un bouton pour enregistrer un nouveau mandat. Ces restes ne sont pas prélevés tant qu'aucun nouveau mandat n'existe. Quand tu révoques toi-même, il reçoit **… a révoqué votre mandat de prélèvement**, sans bouton.
- **Après un rétablissement** : il reçoit **… a rétabli votre mandat**, avec la liste des débits qui vont partir et leurs dates.
- **Carte qui expire** : un e-mail l'invite chaque fois à enregistrer une nouvelle carte avant l'expiration.
- **Paiement saisi à la main** : si tu enregistres un paiement sur une contribution dont un débit est programmé, la fenêtre **Ajouter un paiement** t'avertit que ce débit sera annulé. Après l'enregistrement, le message te dit si le contributeur a été prévenu, et il reçoit **Prélèvement du … annulé : paiement reçu**. Voir [Marquer une contribution comme payée](/aide/paiements/marquer-une-contribution-comme-payee).
- **Rapprochement comptable** : le numéro de facture est repris dans la description du paiement chez Stripe, ce qui permet à Pennylane de le rapprocher de la facture. Voir [Exporter les ventes vers la comptabilité (compte comptable, code projet, code budget)](/aide/facturation/exporter-les-ventes-vers-la-comptabilite).

## Bon à savoir

- Un contributeur a au plus un mandat actif par moyen : un nouveau remplace l'ancien. Un même contributeur peut avoir à la fois un mandat SEPA et une carte, chacun servant les souscriptions réglées par son moyen.
- Les e-mails de ces événements partent au contributeur. Toi, tu suis les échecs, litiges et débits sans réponse dans la page **Débits**.
- Un débit de moins de 0,50 € n'est jamais envoyé.
- Le solde d'une contribution partiellement payée n'est jamais prélevé automatiquement : programme-le avec **Déclencher le prélèvement**. Même chose pour le reste après l'annulation d'un débit par un paiement saisi.
- Révoquer ou rétablir un mandat ne se fait pas pour une souscription terminée.
- Un litige (le contributeur conteste un débit auprès de sa banque) apparaît dans **Débits**. S'il est perdu, le mandat est arrêté.

## Questions fréquentes

::accordion
:::accordion-item{label="Le contributeur dit n'avoir plus son lien d'enregistrement."}
Renvoie-lui un lien avec **Demander un mandat SEPA** ou **Demander une carte** depuis le menu ⋮ de sa souscription ou son bloc **Mandat**. Le lien est valable 30 jours.
:::
:::accordion-item{label="Un débit a échoué : que faire ?"}
Ouvre **Contributions › Débits** : la colonne **Détail** donne le motif et l'étape suivante. Selon le cas, demande un nouveau mandat ou une nouvelle carte, ou programme le débit avec **Déclencher le prélèvement**, ou enregistre le paiement reçu autrement.
:::
:::accordion-item{label="Je ne vois pas l'entrée Débits dans le menu."}
Elle n'apparaît que si un modèle de ta cascade propose le prélèvement SEPA (ou la carte, quand elle est ouverte), ou si un débit est déjà parti.
:::
::
