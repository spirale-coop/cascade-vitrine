---
title: "Faire un avenant"
module: "Souscriptions"
moduleSlug: souscriptions
order: 6
actors: ["Gérant"]
enBref: "Modifie ce que le contrat encadre sur une souscription que le contributeur a déjà signée : Cascade crée une nouvelle version et génère un avenant, que tu envoies en signature (ou valides sans signature). Les informations du contributeur et la révision annuelle se changent à part, sans avenant."
where: "Souscriptions › (le contributeur) › Créer un avenant"
status: review
needs: ["envoyer-un-contrat-en-signature", "configurer-le-modele-d-avenant"]
glossary: ["avenant", "contrat", "contributeur", "contribution", "date-de-fin", "date-de-prise-d-effet", "modele-d-avenant", "montant-ht", "signataire", "souscription", "version"]
video: ""
videoStatus: none
---

## Avant de commencer

- Le contributeur doit avoir **déjà signé** son contrat (ou un avenant précédent). Tant qu'il n'a pas signé, modifier la souscription la change directement, sans avenant : voir [Envoyer un contrat en signature](/aide/contrats-et-signature/envoyer-un-contrat-en-signature) et [Signer un contrat (contributeur)](/aide/contrats-et-signature/signer-un-contrat).
- Le modèle de souscription doit avoir un modèle d'avenant, qui dit quels changements l'avenant formalise. Un changement que le modèle ne couvre par aucun paragraphe n'est pas refusé : Cascade te prévient et c'est à toi de l'écrire dans l'avenant (voir l'étape 4). Voir [Configurer le modèle d'avenant (paragraphes conditionnels)](/aide/modeles-de-souscription/configurer-le-modele-d-avenant).
- Tu ne peux modifier que la dernière version de la souscription, et seulement si elle n'est pas terminée. Une souscription ponctuelle ne peut pas faire l'objet d'un avenant.

## Étapes

### 1. Ouvre la souscription

Dans le menu, va dans **Souscriptions**, puis clique sur le nom du contributeur. La page s'ouvre sur la fiche de la dernière version de la souscription, en lecture seule, suivie de l'**Historique** de ses versions. Sur une souscription signée, la barre du haut propose trois boutons : **Modifier le contributeur** (identité et facturation), **Modifier la souscription** (le contact de la souscription et la révision annuelle : un encadré rappelle que ces modifications ne touchent pas au contrat et ne créent jamais d'avenant) et **Créer un avenant**. Clique sur **Créer un avenant**. Quand un avenant attend déjà la signature, le bouton s'appelle **Modifier l'avenant en cours** (voir « Bon à savoir »).

![La liste des souscriptions, avec le nom du contributeur à ouvrir](/aide/faire-un-avenant/faire-un-avenant-01-liste.png)

### 2. Modifie ce qui change

Un encadré annonce que le contrat est signé et que tes modifications créeront un avenant. Le formulaire ne propose que ce qui peut changer par avenant :

- la ressource, la **Date de fin**, le **Montant HT** (le montant TTC se recalcule), le **Moyen de paiement** et les champs de la section **Contrat de souscription**.

Les informations du contributeur n'y figurent plus : un avenant ne les change pas. Elles se corrigent depuis **Modifier le contributeur**. Le bloc des personnes autorisées à souscrire n'est plus dans les formulaires non plus : il se modifie sur la fiche.

La date à partir de laquelle l'avenant s'applique ne se choisit plus ici mais à l'étape suivante (pour un modèle à l'heure ou sans période de facturation, elle reste dans le formulaire).

Si le modèle d'avenant n'a pas de paragraphe pour une donnée (la ressource, la date de fin, le montant ou un champ du contrat), cette donnée reste modifiable : un encadré en haut du formulaire la nomme, avec un lien **Modifier le modèle de souscription**, et un avertissement sous la donnée prévient que le texte de l'avenant ne mentionnera pas ce changement. Si tu n'as rien changé, Cascade refuse : « Modifiez au moins une donnée pour faire un avenant. »

![Le champ Prise d'effet, avec la liste des débuts de période proposés](/aide/faire-un-avenant/faire-un-avenant-02-prise-effet.png)

![Un nouveau Montant HT saisi, avec son équivalent TTC](/aide/faire-un-avenant/faire-un-avenant-03-montant.png)

### 3. Enregistre et confirme

Clique sur **Créer l'avenant**. Une fenêtre **Créer un avenant avec ces changements ?** liste chaque changement, qu'un paragraphe du modèle d'avenant le décrive ou non : le champ, sa valeur avant et sa valeur après (une donnée dont la valeur affichée ne change pas n'y figure pas). Au-dessus, **Le changement s'applique à partir de** propose le début de la période suivante (le mois prochain pour un modèle mensuel). Tu ne peux pas choisir une date antérieure à la prise d'effet de la version actuelle ni après la date de fin ; une date passée est acceptée avec l'avertissement **Cette date est passée**. Clique sur **Créer l'avenant** pour confirmer, ou sur **Annuler** pour revenir au formulaire sans rien enregistrer.

![La fenêtre de confirmation avec le Montant HT avant et après](/aide/faire-un-avenant/faire-un-avenant-04-confirmation.png)

### 4. Relis l'avenant

Après l'enregistrement, tu arrives sur la page **Avenant au contrat**, suivie du nom du contributeur. Le bloc **Éléments modifiés** rappelle les changements (champ, avant, après). En dessous, le **Texte de l'avenant** est généré à partir du modèle d'avenant : l'en-tête, les paragraphes dont un déclencheur a changé, puis le pied de page. Tu peux le modifier librement avant l'envoi. Si certains changements ne sont décrits par aucun paragraphe, l'encadré **Le texte ne mentionne pas tous les changements** te les rappelle : ajoute-les dans le texte, ou dans le modèle d'avenant pour les prochains. En haut de la page, **Retirer l'avenant** abandonne l'avenant (voir « Bon à savoir »).

![Le bloc Éléments modifiés au-dessus du texte de l'avenant](/aide/faire-un-avenant/faire-un-avenant-05-elements-modifies.png)

### 5. Envoie l'avenant en signature

Clique sur **Envoyer en signature**, puis confirme dans la fenêtre **Envoyer l'avenant en signature ?** : le contributeur reçoit un e-mail avec l'avenant à signer. Tu reviens à la liste des souscriptions.

![Les boutons Envoyer en signature et Valider sans signature](/aide/faire-un-avenant/faire-un-avenant-06-envoyer.png)

![La fenêtre de confirmation de l'envoi](/aide/faire-un-avenant/faire-un-avenant-07-confirmer-envoi.png)

Si l'avenant est déjà signé par ailleurs, par exemple sur papier, clique plutôt sur **Valider sans signature** et confirme dans la fenêtre **Considérer l'avenant comme déjà signé ?**. L'avenant est alors considéré comme signé par les deux parties, sans qu'aucun e-mail ne soit envoyé.

![La fenêtre de confirmation de Valider sans signature](/aide/faire-un-avenant/faire-un-avenant-08-sans-signature.png)

### 6. Suis la signature

Retourne dans **Souscriptions** et ouvre le contributeur : l'avenant est une nouvelle ligne de l'**Historique**, avec son statut (**À signer par le contributeur**, **À signer par le signataire**, puis **Signé le** suivi de la date). Survole la ligne pour voir les éléments modifiés et ouvrir le document avec **Voir l'avenant**.

![L'historique d'une souscription dont l'avenant attend la signature du contributeur](/aide/faire-un-avenant/faire-un-avenant-09-historique.png)

## Et ensuite ?

- **Signature du contributeur** : il reçoit un e-mail avec un lien pour lire et signer l'avenant, sans compte à créer. Voir [Signer un contrat (contributeur)](/aide/contrats-et-signature/signer-un-contrat). Si besoin, relance-le : voir [Relancer l'invitation à signer](/aide/contrats-et-signature/relancer-l-invitation-a-signer).
- **Contre-signature** : une fois le contributeur passé, un e-mail est envoyé au signataire du modèle pour contresigner. Voir [Contresigner un contrat (signataire)](/aide/contrats-et-signature/contresigner-un-contrat).
- **Quand l'avenant est signé des deux côtés** : le document signé est généré, et le signataire, l'administrateur de la cascade et le contributeur sont prévenus par e-mail. Les contributions automatiques non facturées à partir de la prise d'effet sont supprimées, puis recréées avec les nouvelles valeurs. Voir [Générer automatiquement les contributions récurrentes](/aide/contributions/generer-automatiquement-les-contributions-recurrentes).
- Avec **Valider sans signature**, la même chose se produit tout de suite, sans e-mail.
- Jusqu'à la signature, la souscription continue de produire ses contributions avec les anciennes valeurs (voir [Ce que Cascade fait chaque jour](/aide/general/ce-que-cascade-fait-chaque-jour)).

## Bon à savoir

- Un avenant est créé uniquement si le contributeur a déjà signé. Dès qu'il a signé, une modification crée une nouvelle version, même si le signataire n'a pas encore contresigné.
- Les contributions déjà facturées ne sont jamais modifiées ni supprimées : seules les contributions automatiques non facturées sont remplacées. Les contributions créées à la main sont conservées.
- Le lien reçu par le contributeur est valable 10 jours à partir de l'envoi quand la prise d'effet de l'avenant est déjà passée, et jusqu'à 10 jours après la prise d'effet quand elle est à venir : un avenant à effet rétroactif laisse donc toujours 10 jours pour signer. Le lien du signataire n'expire pas.
- Les informations du contributeur (nom, e-mail, raison sociale, adresse…) ne se modifient pas dans l'avenant : elles sont enregistrées directement depuis **Modifier le contributeur**, sans version, et n'apparaissent pas dans les éléments modifiés. **Modifier la souscription** (contact et révision annuelle) ne crée jamais d'avenant non plus, et ne touche pas à un avenant en attente de signature : si tu changes le signataire alors qu'un avenant attend, celui-ci garde l'ancien signataire.
- **Corriger un avenant déjà envoyé** : tant qu'il n'est pas signé, **Modifier l'avenant en cours** ouvre le même formulaire. Un bandeau en haut de la fiche rappelle les valeurs qui s'appliqueront une fois l'avenant signé (l'ancienne valeur barrée, puis la nouvelle). Si tu changes vraiment une valeur, l'avenant précédent est remplacé : son document est supprimé, le lien reçu par le contributeur ne fonctionne plus, le texte est régénéré et tu dois le renvoyer en signature. Un enregistrement qui ne change aucune valeur le laisse tel quel.
- Une fois l'avenant envoyé, son texte est figé : modifier ensuite la souscription ne le réécrit pas. Pour repartir de zéro tant qu'il n'est pas signé des deux côtés, clique sur **Retirer l'avenant** (sur la ligne de l'avenant dans l'**Historique**, ou en haut de la page de relecture). La fenêtre **Retirer cet avenant ?** rappelle ce qu'il change, précise que le contributeur ne pourra plus le signer et que le contrat signé continue sans changement ; clique sur **Retirer l'avenant**, ou sur **Garder l'avenant**. Tu reviens sur la souscription avec le message « L'avenant a été retiré. Le contrat signé continue. » Une fois signé, il ne peut plus être retiré. Voir [Annuler une souscription](/aide/souscriptions/annuler-une-souscription).
- Si tu quittes la page de l'avenant sans l'envoyer, la nouvelle version existe déjà : ouvre le contributeur et clique sur **Créer l'avenant** dans l'**Historique**.
- Le bouton **Créer un avenant** est toujours visible : quand l'avenant n'est pas possible (souscription terminée, version plus récente existante, souscription ponctuelle, modèle sans contrat signé par les deux parties, contrat pas encore signé), il est grisé et son infobulle donne la raison. Dans ce cas, **Modifier la souscription** ouvre le formulaire complet. Pour le détail des champs, voir [Modifier une souscription](/aide/souscriptions/modifier-une-souscription).
- Pour changer le montant ou la date de fin de plusieurs souscriptions d'un même modèle en une fois, voir [Faire des avenants en masse](/aide/souscriptions/faire-des-avenants-en-masse) : chaque avenant en masse est identique à celui fait ici.
- Le changement de moyen de paiement n'est pas encore proposé comme déclencheur dans les modèles d'avenant : pour l'instant, il crée une nouvelle version mais n'ajoute pas de paragraphe.

## Questions fréquentes

::accordion
:::accordion-item{label="J'ai modifié la souscription, mais aucun avenant n'a été proposé."}
Le contributeur n'a probablement pas encore signé son contrat : tant que c'est le cas, la souscription est modifiée directement. Vérifie le statut dans l'**Historique**.
:::
:::accordion-item{label="L'avenant ne mentionne pas un changement que j'ai fait."}
Le modèle d'avenant n'a pas de paragraphe pour cette donnée. Cascade te l'a signalé dans le formulaire et sur la page de relecture : écris le changement dans le texte de l'avenant, ou ajoute un paragraphe au modèle : voir [Configurer le modèle d'avenant (paragraphes conditionnels)](/aide/modeles-de-souscription/configurer-le-modele-d-avenant).
:::
:::accordion-item{label="Je veux corriger l'adresse ou le nom du contributeur sans avenant."}
Utilise **Modifier le contributeur** sur la fiche : ces informations ne passent pas par l'avenant.
:::
:::accordion-item{label="Je n'ai changé que la date ou le moyen de paiement : que contient l'avenant ?"}
Seulement l'en-tête et le pied de page du modèle, car aucun paragraphe n'est déclenché. Relis-le avant de l'envoyer.
:::
::
