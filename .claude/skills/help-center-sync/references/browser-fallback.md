# Lire Notion par le navigateur intégré (repli sans connecteur)

À utiliser seulement si le connecteur Notion n'est pas autorisé. Paul doit être connecté à Notion dans le navigateur intégré (ne jamais saisir d'identifiants à sa place).

1. Ouvrir la page racine avec `navigate`, attendre 3-4 s.
2. Avec `javascript_tool` sur l'onglet Notion, appeler l'API interne de Notion (cookies de la session) :
   - `POST /api/v3/loadCachedPageChunkV2` avec `{page:{id}, limit:100, cursor:{stack:[]}, verticalColumns:false}` → `recordMap.block` (les valeurs sont dans `v.value.value` ou `v.value`). La page porte `properties`, `content` (ids des blocs enfants), `last_edited_time`, `space_id`.
   - `POST /api/v3/syncRecordValuesMain` avec `{requests:[{pointer:{table:'collection', id}, version:-1}]}` → schéma des colonnes (`schema`: id court → nom). Même appel avec `table:'block'` pour lire le titre d'une page mentionnée.
   - `POST /api/v3/queryCollection?src=initial_load` avec `{source:{type:'collection', id, spaceId}, collectionView:{id: viewId, spaceId}, loader:{reducers:{collection_group_results:{type:'results', limit:1000}}, sort:[], searchQuery:'', userTimeZone:'Europe/Paris'}}` → toutes les lignes d'une base (glossaire : vue `a56361bf-2325-8236-8af0-08553f9e3b57`). Les ids de vue sont dans le bloc `collection_view` de la page racine (`view_ids`).
3. Pour détecter les changements, comparer `last_edited_time` de la page et le maximum de ses blocs avec la date de la dernière synchro.
4. Conversion des blocs : `sub_header` → `##`, `sub_sub_header` → `###`, `text` → paragraphe, `bulleted_list` → `- `, `numbered_list` → `1. `, `callout`/`quote` → `> `, `column_list`/`column` → enfants à la suite, `image` → `![légende](/aide/<slug>/<properties.title>)`. Texte enrichi : `properties.title` = liste de `[texte, [[format…]]]` avec `b` gras, `i` italique, `c` code, `a` lien, `p` mention de page (texte `‣`). Les identifiants de colonnes de la base des fiches : Acteur `>[;u`, Glossaire `FWJs`, Nécessite `[Vdz`, Module 1 `[_Xp`, En bref `` `EWz ``, Rédaction `cjem`, Où `zyma`.
5. Récupérer le contenu par lots de 3 fiches (sortie de `javascript_tool`) et l'écrire avec Write. `window.*` est perdu si l'onglet change de page : tout redéfinir dans chaque appel ou après une navigation.

Ce qui ne marche pas (testé le 13 nov. 2026) : télécharger les images. Un lien `<a download>` n'écrit rien sur le disque, l'envoi vers un serveur local est bloqué par la CSP de Notion (et un formulaire POST devient un GET), et les URL signées `file.notion.com` répondent 403 sans les cookies. Les images demandent le connecteur Notion.
