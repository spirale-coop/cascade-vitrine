---
name: help-center-sync
description: Met à jour le centre d'aide du site vitrine (/aide et /en/aide) depuis la base Notion « Documentation plateforme » - fiches Fonctionnalités, glossaire, images, traduction anglaise, vérification et PR. À utiliser quand Paul demande de synchroniser, mettre à jour ou checker le centre d'aide / la doc Notion, ou de regarder s'il y a du neuf dans Notion pour l'aide.
---

# Synchroniser le centre d'aide depuis Notion

Le centre d'aide est généré à partir de Notion. Notion est la source : on ne réécrit jamais le contenu, on le convertit. Toute la synchro se termine par une PR (merger une PR déploie en production).

## Sources Notion

- Page racine « Documentation plateforme » (ancien nom « Lexique ») : https://app.notion.com/p/dans-les-branches/Documentation-plateforme-6c4361bf2325836cbf038158a4fb8246
- Base des fiches « Fonctionnalités » : `collection://6ca361bf-2325-82a3-bb93-07f05f1267a4`. Colonnes : FONCTION (titre), « Module 1 » (relation), Acteur, « En bref », « Où », « Rédaction » (statut), « Nécessite » (relation), Glossaire (relation), « Statut vidéo », « Vidéo ». Colonnes internes, jamais publiées : Storyboard, « Points à trancher », « Vérifiée sur le code au », « Runs ayant modifié ».
- Glossaire : `collection://898361bf-2325-83e2-872d-07e03cf8ab85` (« TERME 🇫🇷 », « Traduction 🇬🇧 », Nature, Statut, Technique, Définition, « Valeurs possibles », Parent, Fonctionnalités).
- Modules (id de la relation → nom → dossier) :

| id (32 hex) | Module | moduleSlug |
|---|---|---|
| 27e93c343cd64c1aaf6286083a4a2bb7 | Accès et compte | acces-et-compte |
| 55a68150306747b590f2ff60690bdd3d | Cascade et organisation | cascade-et-organisation |
| be25cdcb2fd34374bc0eb2b29b9a7581 | Contrats et signature | contrats-et-signature |
| b84823db0c2a4d0993257201dc5c96e0 | Contributions | contributions |
| 7b92de1004f94af3b83068acc6db6b9d | Documents justificatifs | documents-justificatifs |
| fc03ea4e6def4779a7bdaba16e172e16 | Facturation | facturation |
| a3f3662807b94816ad61ee47c6a67c65 | Modèles de souscription | modeles-de-souscription |
| a955db667f1b4aa78aa5bf179bc69f4f | Paiements | paiements |
| 9622309a55074bd6b38e745468ac1a2a | Souscriptions | souscriptions |
| 84a142b73fb4495a8361749c4ffdf2a1 | Administration plateforme | exclu (jamais publié) |
| 40f361bf23258035b030e89e856138c2 | Général | general |
| 43a361bf232581b8bf2eda9806b6df22 | Ressources | ressources |

Un module inconnu ou une fiche sans module : le signaler à Paul, ne pas inventer de dossier.

## Accès à Notion

1. **Connecteur Notion (préféré)** : outils `notion-query-data-sources`, `notion-fetch`, `notion-get-file-download-urls` (charger leurs schémas avec ToolSearch). `notion-fetch` donne `page_last_edited_at` (la base n'a pas de colonne de date de modification : fetcher chaque fiche, idéalement via 2 sous-agents). Images : jusqu'à fin novembre 2026, `notion-get-file-download-urls` renvoyait des URL S3 présignées (`prod-files-secure…`) téléchargeables avec curl ; depuis décembre il renvoie des liens `app.notion.com/signed/…` qui exigent une session Notion (curl → 400, navigateur non connecté → « User does not have access »). Il faut alors que Paul soit connecté à Notion dans le navigateur intégré. Le lien signé redirige vers `file.notion.com/f/…`, qui exige aussi les cookies (curl → 403) : on ne peut donc pas sortir les URL vers curl. Méthode vérifiée le 21 déc. 2026 : (a) lancer en arrière-plan un petit récepteur HTTP local sur 127.0.0.1 qui accepte un POST multipart et écrit chaque partie dans `<scratchpad>/img/<slug>/<nom>` (nom de champ `slug__nom`, noms validés par `^[A-Za-z0-9._-]+$`) ; (b) dans un onglet `app.notion.com` connecté, avec `javascript_tool`, construire chaque lien `https://app.notion.com/signed/` + encodeURIComponent(`attachment:<fileid>:<nom>`) + `?table=block&id=<blockid>&spaceId=<space>&cache=v2`, faire `fetch(url,{credentials:'include'})` → blob (8 en parallèle) ; (c) mettre les blobs dans un `<form method=POST enctype=multipart/form-data action=http://127.0.0.1:PORT>` via `DataTransfer` et `form.submit()` (la CSP de Notion bloque `fetch` vers localhost mais n'a pas de `form-action`). 168 images (68 Mo) passent en un envoi. Vérifier ensuite avec `file`, comparer avec `cmp` aux images existantes et ne copier que les nouvelles ou les modifiées.
2. **Navigateur intégré (repli)** : si le connecteur n'est pas autorisé, demander à Paul de se connecter à Notion dans le navigateur intégré, puis suivre [references/browser-fallback.md](references/browser-fallback.md). Limite connue : les images ne peuvent pas être téléchargées par ce chemin. Demander alors à Paul s'il autorise le connecteur ou s'il publie sans images (retirer les lignes `![…](/aide/…)` des fiches concernées et le dire dans la PR).

## Étapes

### 1. Repérer ce qui a changé

- Date de la dernière synchro : `git log -1 --format=%cI -- content/fr/aide`.
- Lister les fiches Notion avec leur statut « Rédaction » et la date de dernière modification de la page **et de ses blocs** (une page peut garder sa date alors que son contenu change). Comparer avec les fichiers de `content/fr/aide/` (titre dans le front matter).
- Classer : fiches nouvelles, fiches modifiées, fiches supprimées dans Notion, changements de statut, termes du glossaire modifiés. Repérer aussi les fiches publiées dont des images manquent dans `public/aide/<slug>/` (lancer `scripts/check.py`).
- Si Paul a seulement demandé « s'il y a du neuf » : faire ce point et demander avant de synchroniser.

### 2. Écrire les fiches FR

Fichier : `content/fr/aide/<moduleSlug>/<articleSlug>.md`.

- **Slug** : garder le slug existant quand le titre n'a pas changé. Nouvelle fiche : kebab-case ASCII du titre, parenthèse finale retirée, ~6 mots maximum, unique. Supprimer un fichier seulement si la fiche n'existe plus dans Notion (le signaler).
- **Front matter**, exactement ces clés, chaînes entre guillemets doubles :

```yaml
---
title: "<FONCTION>"
module: "<nom du module>"
moduleSlug: <moduleSlug>
order: <placeholder, recalculé à l'étape 4>
actors: ["Gérant"]        # [] si vide
enBref: "<En bref ou vide>"
where: "<Où ou vide>"
status: draft|review|valid  # À rédiger→draft, À relire→review, Validée→valid
needs: ["<articleSlug>", …]   # relation Nécessite, fiches exclues retirées
glossary: ["<termSlug>", …]   # seulement des slugs présents dans app/data/aide-glossaire.json
video: ""
videoStatus: none
---
```

- **Pas de vidéo pour l'instant** : toujours `video: ""` et `videoStatus: none`, ne rien télécharger (elles iront sur YouTube plus tard).
- **Corps** (vide pour une fiche sans contenu) : Markdown simple.
  - Garder les titres `##` / `###`. Gras `**…**`, italique `*…*`, code `` `…` ``. Callout ou citation → `> `.
  - Mention d'une autre fiche → `[Titre de la fiche cible](/aide/<moduleSlug>/<articleSlug>)`. Cible exclue (Administration plateforme) → titre en texte simple.
  - Image → `![légende](/aide/<articleSlug>/<nom-du-fichier>)`, ligne vide avant et après, le nom de fichier étant celui du fichier dans Notion. Télécharger chaque image dans `public/aide/<articleSlug>/<nom>` (vérifier avec `file` que c'est bien une image) et supprimer de ce dossier les images que la fiche n'utilise plus.
  - **Questions fréquentes** : obligatoirement en accordéon MDC (dans Notion : « **Question** » puis retour à la ligne et réponse) :

```
## Questions fréquentes

::accordion
:::accordion-item{label="Question sans guillemets doubles"}
Réponse en Markdown.
:::
::
```

  - Ne jamais modifier la rédaction. Seule exception : retirer un renvoi vers une colonne interne (ex. « voir « Points à trancher » ») et le signaler à Paul.

### 3. Mettre à jour le glossaire

`app/data/aide-glossaire.json` : tableau JSON indenté de 2 espaces, trié par terme (sans accents). Par terme : `slug` (kebab ASCII du terme FR ; sections en `section-…`), `term` (sans le préfixe « Section »), `en` (Traduction 🇬🇧 ou null), `nature` (Concept→concept, Section→section, Option→option, « Paramètre du modèle »→parametre, « Champ de souscription »→champ, vide→null, Placeholder ignoré), `definition` (une chaîne par puce, sans « • »), `values`, `parent` (slug ou null), `articles` (slugs des fiches publiées liées).

- Garder seulement les termes non « Technique », de Statut vide ou « Développé », avec une définition. C'est pour ça que des termes comme Export comptable, Code budget ou Objet statutaire n'apparaissent pas : ce n'est pas un oubli.
- Nettoyage léger (supprimer, jamais ajouter) : puces « Anciens noms », « Ancien nom », « ancienne spécification », « dans le code », « Aussi appelé », « Appelé « » ; « Un tenant opérationnel de la plateforme. » → « Un espace de travail sur la plateforme. » ; « Seul le HT est enregistré (en centimes) ; la TVA et le TTC sont calculés avec le taux du modèle. » → « La TVA et le TTC sont calculés à partir du taux du modèle. » ; retirer la phrase d'Organisation « Le numéro d'identification n'est pas unique… », la puce « Facturer automatiquement … jours avant la date de contribution » la phrase « Seule option opérationnelle aujourd'hui… » et la puce de Taux de TVA « Enregistré en centièmes de pourcentage (2000 = 20 %) ». Enlever le HTML et `\[ \]`.
- Reporter les mêmes `articles` (et tout terme ajouté ou retiré, traduit) dans `app/data/aide-glossaire.en.json` (même structure, sans clé `en`, `term` et `definition` en anglais).
- Signaler à Paul chaque terme ajouté, retiré ou dont la définition change.

### 4. Recalculer l'ordre

`python3 .claude/skills/help-center-sync/scripts/reorder.py` : numérote les fiches de chaque module par ordre alphabétique du titre FR et reporte le même `order` sur les fichiers anglais.

### 5. Traduire en anglais

Pour chaque fiche FR créée ou modifiée, écrire `content/en/aide/<moduleSlug>/<articleSlug>.md` en suivant [references/translation.md](references/translation.md). Au-delà de 4 fiches, répartir sur 2 ou 3 sous-agents (Agent, en arrière-plan), chacun avec sa liste de fichiers et le contenu de translation.md dans son brief.

### 6. Vérifier

- `python3 .claude/skills/help-center-sync/scripts/check.py` : jumeaux FR/EN cohérents, liens internes et images qui existent, slugs de glossaire valides, aucune colonne interne publiée. Corriger tout ce qu'il signale.
- Lancer le serveur (`preview_start` avec `cascade-vitrine`) et ouvrir une ou deux fiches modifiées en FR et en EN, plus `/aide` et `/aide/glossaire`.
- Lancer le build de production : `pnpm install --frozen-lockfile && pnpm generate` (même commande que le déploiement).

### 7. Livrer par PR

- Jamais de commit direct sur `main` : créer une branche `content/aide-sync-<date>`, la mettre à jour avec `origin/main`, commiter (synchro de l'aide séparée des autres changements), pousser et ouvrir la PR avec `gh pr create`.
- La description de la PR liste : fiches nouvelles, modifiées, supprimées ; changements du glossaire ; images manquantes ; tout ce qui a été signalé.
- **Ne merger que si Paul le demande** : le merge déploie en production.

## Ce qu'il faut dire à Paul à la fin

Un point court en français : ce qui a changé dans Notion, ce qui est publié, ce qui manque (images, fiches vides), les bizarreries repérées (renvoi interne, module inconnu, lien cassé) et le lien de la PR.
