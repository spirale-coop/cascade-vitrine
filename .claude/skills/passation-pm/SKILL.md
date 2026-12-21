---
name: passation-pm
description: Rédige une fiche de passation design → PM dans Notion pour un écran prototypé dans cascade-v5 (captures HD avant/après, vue d'ensemble, questions numérotées). À utiliser quand Paul demande de documenter un prototype pour le PM, de faire une passation, une fiche Notion d'un redesign, ou d'ajouter des captures à une fiche existante.
---

# Fiche de passation design → PM

Une passation dit **ce qui change à l'écran et pourquoi**, pas comment c'est codé : la spec fonctionnelle part de là. Vocabulaire produit (cascade, modèle de souscription, contribution, contributeur), pas de schéma de données.

Modèles à suivre (lire l'un d'eux avant d'écrire) :
- Formulaire de création d'une souscription : https://app.notion.com/p/425361bf232580f2a361f7f64c953711
- Formulaire du modèle de souscription : https://app.notion.com/p/425361bf232580498fcbd6e405b854ba
- Paramètres de la Cascade : https://app.notion.com/p/425361bf23258051a1e4e90aa7c8512e
- Section Contributeurs : https://app.notion.com/p/42f361bf23258044866de67b8e19e438
- Règles d'écriture : https://app.notion.com/p/425361bf232580be9216eb9e6ad06da2

## 1. Préparer

- Fetch la page Notion cible (souvent une tâche vide de la base « Tâches »). Si elle a déjà du contenu, demander avant de le remplacer.
- Relire ce qui a été décidé dans la conversation : la fiche décrit l'état final, pas les allers-retours. Un essai abandonné se mentionne en une ligne (« essayé puis retiré »).
- Repérer les fichiers du prototype touchés (pour l'encadré code) et où il vit : `~/Projects/cascade-v5/cascade-today` (port 8003) ou la branche `design/redesign-novembre`.

## 2. Captures

Toujours en HD avec le script, jamais avec la capture du navigateur intégré (800 px, illisible).

```bash
node .claude/skills/passation-pm/scripts/shoot.mjs shots.json <dossier> http://localhost:8003
```

- `shots.json` : liste de `{ name, url, width: 1440, height: 900–1000, actions }`. `url` peut être un chemin (`/contributors/42`). Pour cadrer une section : `{"scrollTo": "Identité", "exact": true, "offset": 130}`. Voir l'en-tête du script pour les autres actions.
- Le script se connecte en paul@spirale et masque le Guide de démarrage et les barres de debug.
- Choisir des données de démo parlantes (un contributeur avec mandat, des montants dus…). Une capture par idée, 4 à 8 au total.
- **Lire chaque capture** (Read) avant de l'envoyer : cadrage, widget parasite, section coupée.
- **Captures « avant »** : si l'ancien écran n'existe plus, rebasculer temporairement le code. Le prototype n'est pas sous git : sauvegarder le fichier dans `~/Projects/cascade-v5/backups/` et vérifier la copie (`cmp`) avant de toucher quoi que ce soit, puis restaurer et revérifier (`cmp`) juste après. Pas de `for f in $VAR` en zsh.

## 3. Envoyer les images

Pour chaque fichier : `notion-create-file-upload` (filename), puis

```bash
.claude/skills/passation-pm/scripts/upload.sh <file_upload_id> <fichier.png> <jeton>
```

Le jeton est la valeur de `upload_headers.authorization` sans « Bearer ». Les uploads expirent vite : créer et envoyer dans la foulée. Dans la page : `<image source="file-upload://<file_upload_id>">Légende</image>`.

## 4. Structure de la fiche

Dans cet ordre, en Notion-flavored Markdown :

1. **Encadré gris 🎨** : « Passation du product designer au product manager. Même démarche et mêmes composants que … » (mentions des passations liées) + lien UX writing.
2. **Encadré bleu 💻** : où est le code du prototype (branche ou copie locale non publiée) et fichiers principaux.
3. **## Contexte** : paragraphes en gras d'amorce — Pour qui, Objectif du chantier (le problème utilisateur), Périmètre, Prototype (date, données de démo, origine des « avant »), Comment lire ce document.
4. **## Vue d'ensemble** : tableau `# | Changement | Où`.
5. **## Composants communs** : ce qui est repris des autres passations, et tout composant partagé modifié (il touche d'autres écrans : le dire).
6. **Une section par écran** : capture(s), puis puces « ce qui change » avec l'intention. Avant/après en `<columns>` à 50/50. Renvoyer aux questions (« voir question 3 »).
7. **## Ce que ça apporte** si le chantier crée quelque chose de nouveau.
8. **## Questions à trancher** : « Numérotées pour y répondre en commentaire. », groupées sous des amorces en gras (Règles métier, Comportement de l'interface, Données et serveur…). Une question = un point précis à décider.
9. **## Hors périmètre et pistes suivantes** : ce qui n'est pas fait, les limites du prototype (données simulées, boutons sans effet, validations serveur non reprises).

## 5. Écriture

- Vouvoiement dans les textes produit cités ; pas d'écriture inclusive (« contributeur », pas « contributeur·ice »).
- Phrases courtes, une idée par puce. Les libellés d'écran entre « ».
- Adresses, domaines et noms de fichiers dans `<code>`, sinon Notion en fait des liens.
- Ne pas modifier les propriétés de la tâche (État, Sujet…) sans demande.

## 6. Vérifier

- Fetch la page : chaque `file-upload://` doit être devenu un `notion-file-block://`. Sinon, l'upload a échoué : le refaire.
- Remettre la fenêtre du navigateur intégré à sa taille si elle a été changée.
- Dire à Paul ce qui n'a pas pu être montré et toute modification temporaire faite pour les captures « avant ».
