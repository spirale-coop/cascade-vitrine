---
title: "Exporter les ventes vers la comptabilité (compte comptable, code projet, code budget)"
module: "Facturation"
moduleSlug: facturation
order: 2
actors: ["Gérant"]
enBref: "Déclare une fois ton plan comptable, rattache chaque modèle de souscription à son compte et à son code budget, puis télécharge le fichier des factures d'une période, prêt à importer dans le logiciel comptable : un fichier Excel pour Pennylane, ou un FEC pour tout autre logiciel. Tu peux aussi exporter les factures payées vers Pennylane, pour solder le compte client de chaque règlement. Cascade te liste d'abord tout ce qui bloque l'export."
where: "Ma cascade › Comptabilité de l’organisation ; Exports › Télécharger l'export"
status: review
needs: ["modifier-les-reglages-de-la-cascade", "creer-un-modele-de-souscription", "facturer-des-contributions"]
glossary: ["avoir", "categorie-analytique", "code-budget", "code-projet", "compte-client", "compte-comptable", "export-comptable", "facture", "modele-de-souscription", "referentiel-comptable"]
video: ""
videoStatus: none
---

## Avant de commencer

- Il te faut des factures à exporter : l'export reprend les factures émises par ta cascade, donc seulement celles des modèles de souscription en mode d'envoi **Facture**. Voir [Facturer des contributions (une ou plusieurs à la fois)](/aide/facturation/facturer-des-contributions) et [Facturer automatiquement](/aide/facturation/facturer-automatiquement).
- Pour l'export des factures payées (voir l'étape 5), il te faut en plus des paiements au statut **Payé** sur des factures : ceux que Cascade enregistre (prélèvement SEPA, carte) ou que tu saisis. Voir [Marquer une contribution comme payée](/aide/paiements/marquer-une-contribution-comme-payee) et [Encaisser par Stripe (prélèvement SEPA ou carte bancaire)](/aide/paiements/encaisser-par-stripe).
- Garde sous la main ton plan comptable : numéros et libellés des comptes de produit et de TVA (et, pour les factures payées, des comptes d'encaissement), code journal des ventes, code journal des règlements, codes budget et code projet. Tu ne les saisis qu'une fois.
- Tout membre de ton Organisation peut paramétrer la comptabilité et télécharger l'export : il n'y a pas de rôle séparé pour le moment.

## Étapes

### 1. Déclare ton référentiel comptable

Dans le menu, va dans **Ma cascade**, puis ouvre la section **Comptabilité de l’organisation**, sous les informations de facturation. Elle est repliée tant que rien n'y est renseigné, et partagée par toutes les cascades de ton Organisation : un compte ne se saisit qu'une fois, pour toutes.

- **Code journal des ventes** : le code du journal de ventes de ta comptabilité (**VT** par défaut, 10 caractères au plus).
- **Code journal des règlements** : le code du journal d'opérations diverses où sont enregistrés les règlements (par exemple **OD**). Il est facultatif, mais l'export des factures payées est bloqué tant qu'il manque.
- **Comptes comptables** : clique sur **Ajouter un compte**, puis choisis le **Type** (**Produit**, **TVA**, **Encaissement (Stripe)** ou **Encaissement (banque)**) et renseigne le **Numéro** et le **Libellé**. Le numéro doit commencer par au moins 3 chiffres, comme dans le plan comptable (par exemple `706100`) : un numéro comme `VENTES` est refusé avec le message « Le numéro de compte doit commencer par au moins 3 chiffres. ». Pour un compte de TVA, le **Taux de TVA** est obligatoire : il en faut un par taux que tu factures (hors taux à 0 %).
- **Catégories analytiques** : clique sur **Ajouter une catégorie**, puis choisis le **Rôle** (**Projet** ou **Budget**) et renseigne le **Nom** et le **Code**. Les catégories de rôle Budget sont tes codes budget (la nature d'une prestation) ; celles de rôle Projet sont tes codes projet (un bâtiment).

Les deux comptes d'encaissement servent seulement à l'export des factures payées : **Encaissement (Stripe)** pour les paiements par carte et par prélèvement SEPA, **Encaissement (banque)** pour les virements, chèques et espèces. Tu n'as besoin que de celui du canal que tu exportes, et tu ne peux en avoir qu'un de chaque.

Cascade refuse deux comptes de même numéro, deux comptes de TVA de même taux, deux comptes d'encaissement du même type et deux catégories d'un même rôle de même code. Clique sur **Enregistrer** en bas de page.

![Section Comptabilité de l’organisation dans Ma cascade : code journal, comptes comptables et catégories analytiques](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-01-referentiel.png)

### 2. Choisis le code projet de ta cascade

Dans la section **Comptabilité de la cascade**, sous le nom et le préfixe, ouvre la liste **Code projet de cette cascade** et choisis l'une de tes catégories de rôle Projet. Chaque cascade a son propre code projet ; il est repris sur toutes ses factures dans l'export. Clique sur **Enregistrer**.

La liste est vide tant que tu n'as pas enregistré au moins une catégorie de rôle Projet à l'étape précédente : enregistre d'abord, puis reviens la remplir.

![Liste Code projet de cette cascade dans la section Comptabilité de la cascade](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-02-code-projet.png)

### 3. Rattache chaque modèle de souscription à un compte et à un code budget

Ouvre ton modèle dans **Modèles de souscription**. Dans le bloc **Mode d'envoi**, avec l'envoi par facture, ouvre la section **Comptabilité** et choisis :

- **Compte comptable de produit** : le compte sur lequel les factures de ce modèle sont comptabilisées (liste « numéro — libellé », comptes de type Produit seulement) ;
- **Code budget** : la catégorie de rôle Budget qui qualifie la prestation (liste « code — nom »).

Chaque liste est obligatoire dès que ton référentiel contient au moins un compte de produit (respectivement une catégorie de rôle Budget) ; sinon elle est masquée, avec un lien vers les réglages de la cascade. Termine par **Créer le modèle de souscription** (nouveau modèle) ou **Enregistrer les modifications**. Voir [Créer un modèle de souscription](/aide/modeles-de-souscription/creer-un-modele-de-souscription) et [Modifier un modèle de souscription](/aide/modeles-de-souscription/modifier-un-modele-de-souscription).

Les modèles que tu avais avant d'activer la comptabilité n'ont ni compte ni code budget : complète-les avant ton premier export.

![Section Comptabilité d’un modèle de souscription : compte comptable de produit et code budget](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-03-modele.png)

### 4. Ajuste au besoin une contribution ou un compte client

Cette étape est facultative : par défaut, tout est repris du modèle et du nom du contributeur.

- **Contribution créée à la main** : la section **Comptabilité** propose **Compte comptable** et **Code budget**, préremplis avec ceux du modèle. Pour un avoir, ils reprennent ceux de la contribution corrigée. Voir [Créer une contribution ou un avoir à la main](/aide/contributions/creer-une-contribution-ou-un-avoir).
- **Compte client** : dans la section **Comptabilité** du formulaire de souscription, le champ **Compte client** (le compte 411 du contributeur) est facultatif. Laisse-le vide : Cascade le déduit du nom du contributeur, sans accents, en majuscules, sans forme juridique (SAS, SARL, Association…), avec les cinq premiers caractères complétés par des X. « Les Amis SARL » donne `411LESAM`. Si un autre contributeur de l'Organisation a déjà ce compte, le dernier caractère devient un chiffre (`411STUDI`, puis `411STUD1`…). Le champ n'apparaît que pour un modèle en envoi par facture, quand ton référentiel contient au moins un compte. Voir [Créer une souscription (inviter un contributeur)](/aide/souscriptions/creer-une-souscription) et [Modifier une souscription](/aide/souscriptions/modifier-une-souscription).

![Section Comptabilité d’une contribution créée à la main : compte comptable et code budget](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-04a-contribution.png)

![Champ Compte client dans la section Comptabilité d’une souscription](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-04b-compte-client.png)

### 5. Choisis ce que tu exportes

Dans le menu, va dans **Exports**. Dans la section **Nouvel export**, règle :

- **Fournisseur** : le fichier à produire. Choisis **Pennylane** si ton comptable l'utilise, sinon **FEC (tout logiciel)** pour les ventes, ou **Factures payées — Pennylane** pour les règlements (voir plus bas). Le FEC (fichier des écritures comptables) est le format standard des écritures comptables en France, que lisent la plupart des logiciels comptables ;
- **Périmètre** : **Cette cascade** ou **Toute mon Organisation** (toutes ses cascades dans un seul fichier) ;
- **Du** et **Au** : la période, appliquée à la date des factures. Par défaut, le mois écoulé ;
- **Opérations** (seulement pour **Factures payées — Pennylane**) : **Toutes les opérations** (par défaut), **Stripe uniquement (carte, prélèvement SEPA)** ou **Banque uniquement (virement, chèque, espèces)** ;
- **Seulement les factures pas encore exportées vers ce fournisseur** : cochée par défaut, pour ne jamais importer deux fois la même facture. Pour les factures payées, elle s'intitule **Seulement les paiements pas encore exportés vers ce fournisseur**.

À chaque changement, Cascade affiche le nombre de factures concernées (de paiements concernés pour les factures payées). La période des factures payées s'applique au jour où le règlement a été enregistré, à l'heure de Paris.

![Écran Exports : fournisseur, périmètre, période et case des factures pas encore exportées](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-05-selection.png)

### 6. Corrige les anomalies

Si quelque chose manque, un encadré rouge **Export impossible : corrigez les anomalies ci-dessous.** liste, une ligne par facture et par problème, ce qu'il faut faire, avec un lien **Corriger** vers l'écran concerné. Les cas possibles :

- le code journal des ventes n'est pas renseigné ;
- la cascade n'a pas de code projet ;
- le modèle de souscription n'a pas de compte comptable de produit ou de code budget ;
- aucun compte de TVA n'existe pour le taux de la facture ;
- le contributeur n'a pas de compte client (par exemple un nom réduit « SAS », dont on ne peut rien tirer), ou le même compte client est partagé avec un autre contributeur de l'Organisation ;
- pour les factures payées : le code journal des règlements n'est pas renseigné, ou le plan comptable n'a pas le compte d'encaissement du canal d'un paiement exporté (Stripe ou banque).

Tant qu'une anomalie subsiste, le téléchargement est désactivé : Cascade ne produit jamais de fichier partiel. Corrige, puis reviens sur l'écran : la liste se met à jour.

### 7. Télécharge l'export

Clique sur **Télécharger l'export**. Tu reçois un fichier nommé `ventes-` suivi du fournisseur, puis des dates de début et de fin de la période :

- pour **Pennylane**, un fichier Excel (par exemple `ventes-pennylane-2026-10-01-2026-10-31.xlsx`) ;
- pour **FEC (tout logiciel)**, un fichier texte (par exemple `ventes-fec-2026-10-01-2026-10-31.txt`) ;
- pour **Factures payées — Pennylane**, un fichier Excel nommé `factures-payees-pennylane-` suivi des dates de la période (par exemple `factures-payees-pennylane-2026-10-01-2026-10-31.xlsx`), avec `-stripe` ou `-bank` après `pennylane` quand tu as filtré les opérations.

![Bouton Télécharger l’export](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-07-telecharger.png)

## Et ensuite ?

- **Contenu du fichier Pennylane** : les en-têtes sont sur la première ligne (Date, Code Journal, Numéro de compte, Libellé de compte, Libellé de pièce, Libellé de ligne, Numéro de pièce, Débit, Crédit, Famille de catégories, Catégorie, Code analytique, Numéro de ligne). Chaque facture forme une pièce équilibrée de quatre lignes, trois si sa TVA est à 0 % : le compte client au débit (montant TTC), le compte de TVA au crédit, puis le compte de produit au crédit (montant HT), écrit deux fois, une fois avec le code budget et une fois avec le code projet, sous le même numéro de ligne. La date est celle de la facture, au format jj/mm/aaaa.
- **Contenu du fichier FEC** : un fichier texte dont les colonnes sont séparées par des tabulations. La première ligne porte les noms des 18 colonnes réglementaires du FEC (de JournalCode à Idevise), suivies de 4 colonnes d'analytique : CodeProjet, LibProjet, CodeBudget et LibBudget. Chaque facture forme une écriture équilibrée de trois lignes, deux si sa TVA est à 0 % : le compte client au débit (montant TTC), le compte de TVA au crédit, puis le compte de produit au crédit (montant HT), écrit une seule fois. Le code projet figure sur toutes les lignes de la facture, le code budget sur la seule ligne du compte de produit. Le client est écrit sur le compte collectif `411000`, avec son compte auxiliaire : les caractères qui suivent `411` dans son compte client (`411LESAM` donne le compte auxiliaire `LESAM`, au nom du client). Les dates sont au format aaaammjj (`20261015`), les montants avec une virgule et deux décimales (`120,00`), et le numéro d'écriture compte les factures du fichier, de 1 à la dernière.
- **Avoirs** : un avoir est exporté avec des montants positifs, débit et crédit inversés, sous son propre numéro de pièce.
- **Contenu du fichier des factures payées** : une écriture de deux lignes par paiement au statut **Payé** d'une facture (les avoirs, et les paiements sans facture comme les reçus fiscaux, n'en font pas partie). Le compte client est crédité du montant TTC du paiement, et le compte d'encaissement de son canal (**Encaissement (Stripe)** ou **Encaissement (banque)**) est débité du même montant, avec le code journal des règlements. Les deux lignes portent le code projet de la cascade ; le numéro de pièce est celui de la facture, et le libellé est « Règlement » suivi du numéro de facture puis de la référence saisie sur le paiement (numéro de chèque ou de virement) ou, à défaut, de l'identifiant Stripe, pour faciliter le rapprochement bancaire. Les en-têtes sont ceux du fichier des ventes, sans colonne de numéro de ligne.
- **Quand l'utiliser** : le comptable importe d'abord le fichier des ventes, puis, une dizaine de jours plus tard, celui des factures payées, qui solde le compte client de chaque facture réglée. Une facture réglée en deux fois produit deux écritures, chacune à la date de son paiement.
- **Suivi** : les factures du fichier sont marquées comme exportées vers ce fournisseur. L'export s'ajoute à la liste **Exports passés**, en bas de l'écran (Date, Auteur, Fournisseur, Périmètre, Période, Factures). Seule la trace est gardée : le fichier lui-même n'est pas conservé.

![Liste Exports passés en bas de l’écran Exports](/aide/exporter-les-ventes-vers-la-comptabilite/compta-export-08-exports-passes.png)

- Dans Pennylane, indique à l'import que les en-têtes sont sur la ligne 1.
- Aucun e-mail n'est envoyé.

## Bon à savoir

- **Un export d'Organisation est bloqué en entier** si l'une de ses cascades n'a pas de code projet.
- **Le filtre Opérations n'est pas gardé dans la liste Exports passés**, mais chaque paiement exporté reste marqué : un export **Banque uniquement** après un export **Stripe uniquement** de la même période ne reprend que les autres paiements.
- **Rien ne contrôle l'ordre des imports** : un paiement exporté avant le fichier des ventes de sa facture crédite un compte client qui n'a pas encore de débit. Un avoir émis après le paiement, un remboursement ou un litige Stripe n'annulent pas non plus un règlement déjà exporté. La date écrite pour un prélèvement est sa date de prélèvement prévue : elle peut tomber dans un mois déjà clôturé quand Stripe le confirme tard.
- **Pennylane, FEC et factures payées sont suivis séparément** : une facture déjà exportée vers Pennylane reste proposée pour un export FEC, et inversement. La case « pas encore exportées » vaut pour le fournisseur choisi.
- **Un compte client saisi à la main** passe dans le FEC selon sa forme : composé uniquement de chiffres (par exemple `41100023`), il est repris tel quel, sans compte auxiliaire ; sinon, ses chiffres de tête forment le compte collectif, complété par des zéros jusqu'à 6 chiffres, et le reste devient le compte auxiliaire.
- **Le fichier FEC est un extrait** du journal des ventes pour la période choisie, à importer dans ton logiciel comptable. Ce n'est pas le FEC complet de l'exercice que ton logiciel comptable remet à l'administration fiscale.
- **Rien ne verrouille une facture déjà exportée.** Pour exporter à nouveau une période, décoche **Seulement les factures pas encore exportées vers ce fournisseur**. Si tu as modifié entre-temps un compte, un code ou un modèle, le nouveau fichier sera différent de celui que tu avais importé : les comptes et codes sont lus au moment de l'export, ils ne sont pas figés dans la facture.
- **Un compte ou une catégorie utilisé ne peut pas être supprimé.** Il est utilisé dès qu'un modèle, une contribution ou une cascade (comme code projet) le choisit, y compris dans une autre cascade de l'Organisation. Un compte utilisé ne peut pas non plus changer de type, ni une catégorie de rôle. Le formulaire te dit ce qui l'utilise.
- **Une fois choisi, le code projet d'une cascade se remplace mais ne se retire plus**.
- **Corriger le compte ou le code budget d'un modèle corrige aussi** les contributions qui en héritent, y compris celles déjà facturées si tu ré-exportes. Une contribution créée à la main ne garde sa propre valeur que si elle diffère de celle du modèle.
- **Le compte client** est attribué dès que la souscription est prête : à sa création pour un modèle sans contrat, à la signature du contrat sinon. Une fois attribué, il ne suit plus le nom du contributeur s'il est renommé. Tu peux le remplacer depuis la souscription : le nouveau compte s'applique aux prochains exports, pas aux fichiers déjà produits. Pour l'instant, si la souscription n'est plus modifiable (ponctuelle, terminée, remplacée par un avenant), le compte client ne peut plus y être saisi.
- **Téléchargement échoué** : le fichier est marqué exporté dès qu'il est produit. Si le téléchargement échoue dans ton navigateur, relance l'export en décochant la case « pas encore exportées ».

## Questions fréquentes

::accordion
:::accordion-item{label="Le bouton Télécharger l'export est grisé."}
Soit aucune facture ne correspond à ta sélection (vérifie la période, le périmètre et la case « pas encore exportées »), soit des anomalies sont affichées : corrige-les avec les liens **Corriger**.
:::
:::accordion-item{label="Je ne vois pas les listes Compte comptable et Code budget sur mon modèle."}
Elles n'existent que pour un modèle en mode d'envoi **Facture**, et seulement si ton référentiel contient au moins un compte de produit, respectivement une catégorie de rôle Budget. Va d'abord les déclarer dans **Ma cascade**.
:::
:::accordion-item{label="Quel fournisseur choisir si mon comptable n'utilise pas Pennylane ?"}
Choisis **FEC (tout logiciel)**. Demande à ton comptable comment importer un FEC dans son logiciel : les colonnes d'analytique ajoutées après les 18 colonnes du FEC sont lues par certains logiciels et ignorées par les autres.
:::
:::accordion-item{label="J'ai oublié des factures dans un export."}
Relance un export sur la même période avec la case « pas encore exportées » cochée : tu n'obtiens que les factures qui manquaient.
:::
::
