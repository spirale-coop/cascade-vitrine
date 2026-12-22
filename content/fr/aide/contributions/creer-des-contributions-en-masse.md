---
title: "Créer des contributions en masse depuis un fichier"
module: "Contributions"
moduleSlug: contributions
order: 2
actors: ["Gérant"]
enBref: "Crée en une seule fois des dizaines de contributions à partir d'un fichier CSV : une ligne par souscription, avec son montant HT, sa date et son libellé. Pratique pour des montants qui varient d'un contributeur à l'autre (frais au réel, clés, achats divers)."
where: "Contributions › Créer des contributions en masse"
status: review
needs: ["creer-une-souscription", "creer-une-contribution-ou-un-avoir"]
glossary: ["avoir", "contributeur", "contribution", "date-de-prise-d-effet", "designation", "modele-de-souscription", "montant-ht", "souscription"]
video: ""
videoStatus: none
---

## Avant de commencer

- Il te faut des souscriptions déjà démarrées (date de prise d'effet aujourd'hui ou passée), toutes du même modèle de souscription : un import = un modèle. Voir [Créer une souscription (inviter un contributeur)](/aide/souscriptions/creer-une-souscription).
- Pour une seule contribution, utilise plutôt [Créer une contribution ou un avoir à la main](/aide/contributions/creer-une-contribution-ou-un-avoir) : les règles sont les mêmes, seule la saisie change.
- Un tableur (Excel, LibreOffice…) pour remplir le fichier.

## Étapes

### 1. Ouvre la page de création en masse

Dans le menu, va dans **Contributions**, puis clique sur **Créer des contributions en masse**, à côté de **Créer une contribution**. Seuls les modèles de souscription qui ont au moins une souscription proposable sont listés ; s'il n'y en a aucun, la page affiche « Aucune souscription disponible ».

![La liste des contributions et le bouton Créer des contributions en masse](/aide/creer-des-contributions-en-masse/contributions-en-masse-01-ouvrir.png)

### 2. Choisis le modèle et, si besoin, la période

Dans **1. Réglages communs**, choisis le **Modèle de souscription**. Pour un modèle récurrent, choisis aussi la **Période** que couvrent les contributions : elle est la même pour tout le fichier, donc il faut un import par période. Changer de modèle vide la période et le fichier déjà déposé.

![Les réglages communs : modèle de souscription et période](/aide/creer-des-contributions-en-masse/contributions-en-masse-02-reglages.png)

### 3. Télécharge le modèle de fichier

Dans **2. Fichier des contributions**, clique sur **Télécharger le modèle**. Tu obtiens un fichier CSV (séparateur point-virgule, qui s'ouvre directement dans Excel ou LibreOffice) avec une ligne par souscription du modèle et ces colonnes :

- **Référence** : le numéro de la souscription, déjà rempli. Ne le modifie pas.
- **Contributeur** : le nom, pour te repérer. Il n'est pas utilisé à l'import.
- **Montant HT** : à remplir.
- **Date** : à remplir, au format JJ/MM/AAAA (par exemple 31/12/2026).
- **Libellé** : seulement pour un modèle qui facture. Il est prérempli avec le libellé du modèle ; change-le si besoin.

![Le bouton Télécharger le modèle](/aide/creer-des-contributions-en-masse/contributions-en-masse-03-modele.png)

### 4. Complète le fichier

Dans ton tableur, remplis le **Montant HT** et la **Date** de chaque contribution à créer.

- Une ligne sans montant est ignorée : laisse-la vide plutôt que de la supprimer.
- Le montant accepte la virgule ou le point, au plus deux décimales ; le symbole € est toléré. Un montant négatif crée un Avoir.
- Pour créer plusieurs contributions pour la même souscription, duplique sa ligne et change la date (ou le libellé).

Enregistre le fichier au format CSV.

### 5. Dépose le fichier

Dépose ton fichier dans la zone prévue (seuls les fichiers .csv sont acceptés). La page le lit et le vérifie aussitôt.

### 6. Lis la vérification

Dans **3. Vérification des lignes**, la page compte les contributions à créer, les lignes ignorées et les lignes invalides.

- S'il y a des erreurs, **Création bloquée : des lignes contiennent des erreurs** s'affiche, avec pour chaque ligne son numéro et la raison. Corrige le fichier puis dépose-le à nouveau : la vérification se relance toute seule. Tant qu'il reste une erreur, rien ne peut être créé.

![Un fichier refusé : chaque ligne en erreur dit pourquoi](/aide/creer-des-contributions-en-masse/contributions-en-masse-04-erreurs.png)

- Si tout est valide, un encadré vert annonce le nombre de contributions prêtes à être créées, leur total HT, et la première et la dernière date du lot. Relis ces dates : une date passée saisie par erreur peut faire partir une facture dès le lendemain sur un modèle à envoi automatique.

![Le fichier corrigé : total HT et date du lot annoncés](/aide/creer-des-contributions-en-masse/contributions-en-masse-05-verification.png)

### 7. Crée les contributions

Clique sur **Créer N contributions** (le bouton indique le nombre ; avant la vérification il s'appelle **Créer les contributions**). Tu reviens à la liste des contributions avec le message « N contributions créées. ». La création est « tout ou rien » : si quelque chose a changé entre la vérification et ton clic, rien n'est créé et la page te le dit.

![Le bouton Créer 4 contributions](/aide/creer-des-contributions-en-masse/contributions-en-masse-06-creer.png)

![La liste des contributions après la création, avec le message de confirmation](/aide/creer-des-contributions-en-masse/contributions-en-masse-07-liste.png)

## Et ensuite ?

Chaque ligne devient une contribution manuelle ordinaire, exactement comme avec le formulaire à l'unité (repérée par l'icône de la main dans la liste) :

- **Statut** : **À facturer** si le modèle est en mode d'envoi Facture, sinon **Nouvelle**.
- **Paiement attendu** : pour une contribution positive, un paiement du montant TTC est prévu à la date de la ligne (ou au jour du prélèvement). Un avoir n'a pas de paiement attendu. Tu les enregistreras avec [Marquer une contribution comme payée](/aide/paiements/marquer-une-contribution-comme-payee).
- **Facture** : la création ne facture rien et n'envoie aucun e-mail. Ensuite, la contribution suit le circuit habituel : facturation automatique si le modèle a un délai avant facturation (voir [Ce que Cascade fait chaque jour](/aide/general/ce-que-cascade-fait-chaque-jour)), sinon facture-la toi-même depuis la liste (voir [Facturer des contributions (une ou plusieurs à la fois)](/aide/facturation/facturer-des-contributions)).

## Bon à savoir

- Le fichier compte au plus 1 000 lignes (les lignes sans montant comptent, les lignes entièrement vides non).
- Le montant d'une ligne ne peut pas être nul, ni dépasser 1 000 000 € HT en valeur absolue (avoirs compris).
- La date est obligatoire et ne peut pas précéder la date de prise d'effet de la souscription. Elle se lit jour d'abord : « 03/04/2026 » est le 3 avril, même si ton tableur est réglé en anglais. L'écriture 2026-12-31 est acceptée aussi ; une date écrite autrement (« 15-janv ») est signalée, jamais devinée.
- Un libellé vide reprend celui du modèle de souscription ; au-delà de 255 caractères, il est refusé. Cette limite vaut maintenant aussi pour le formulaire à l'unité.
- Deux lignes de même souscription, même date et même libellé sont refusées (la seconde est signalée), même si leurs montants diffèrent.
- Le moyen de paiement est celui de la souscription. Un prélèvement SEPA ou un paiement par carte est refusé si le modèle n'a pas de délai de prélèvement.
- Les valeurs comptables (compte comptable, code budget) sont celles du modèle de souscription : on ne peut pas les changer en masse.
- Comme pour une contribution à la main, une contribution créée ne peut ni être modifiée ni être supprimée. Pour corriger une erreur, crée un avoir.

## Questions fréquentes

::accordion
:::accordion-item{label="Une souscription de mon modèle n'est pas dans le fichier."}
Seules les souscriptions déjà démarrées sont proposées, et pour une souscription à plusieurs versions, seule la plus récente. Si une nouvelle version la remplace entre le téléchargement du modèle et l'import, sa ligne est refusée : télécharge à nouveau le modèle.
:::
:::accordion-item{label="J'ai importé deux fois le même fichier."}
Les contributions sont créées deux fois : aucun avertissement n'est donné. Crée des avoirs pour annuler les doublons.
:::
:::accordion-item{label="Mon modèle a plus de 1 000 souscriptions."}
Le modèle de fichier est alors trop long pour être réimporté tel quel : supprime des lignes et fais plusieurs imports.
:::
::
