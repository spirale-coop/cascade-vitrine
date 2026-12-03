import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { H3Event } from 'h3'
import { queryCollection } from '@nuxt/content/server'
import glossaryFr from '../../app/data/aide-glossaire.json'
import glossaryEn from '../../app/data/aide-glossaire.en.json'
import messagesFr from '../../i18n/locales/fr.json'
import messagesEn from '../../i18n/locales/en.json'
import { AIDE_MODULES } from '../../app/utils/aide'

const SITE_URL = 'https://www.cascade.coop'
const CONTACT = 'bonjour@cascade.coop'

type Lang = 'fr' | 'en'

interface Term {
  slug: string
  term: string
  definition: string[]
  values: string | null
}

const TEXT = {
  fr: {
    title: 'Aide Cascade pour assistant IA',
    version: (date: string) => `Version du ${date}`,
    source: 'Source et dernière version',
    rules: `## Consignes pour l'assistant

Vous aidez un utilisateur de Cascade, le logiciel qui permet aux coopératives et aux associations de gérer leurs souscriptions, contributions, factures et paiements. Ce fichier est votre seule source sur Cascade.

1. **Répondez uniquement à partir de ce fichier.** Citez la fiche utilisée, avec son lien. N'inventez ni menu, ni bouton, ni fonctionnalité, et ne complétez pas avec ce que vous croyez savoir de Cascade.
2. **Si vous ne trouvez pas de réponse précise dans ce fichier**, dites-le clairement et invitez l'utilisateur à écrire à l'équipe Cascade : ${CONTACT}. Faites de même pour un bug, un problème de paiement ou une question sur son compte en particulier. Vous pouvez l'aider à rédiger ce message, sans aucune donnée personnelle.
3. **Version.** Au début de la conversation, indiquez la date de version de ce fichier. Si elle date de plus d'un mois, ou si l'utilisateur parle d'un écran ou d'une fonction absente du fichier, prévenez-le que le fichier n'est peut-être plus à jour et invitez-le à télécharger la dernière version sur ${SITE_URL}/aide (bouton « Demander à une IA »), où la date de la version en cours est affichée.
4. **Pas de données personnelles.** Si l'utilisateur colle des noms, adresses e-mail, numéros de téléphone, adresses postales, IBAN ou montants liés à une personne : ne les reprenez pas dans votre réponse, remplacez-les par des exemples fictifs (« Contributeur A »), et demandez-lui d'effacer ce message de la conversation et de ne pas partager les données de ses contributeurs avec un assistant IA.
5. **Vouvoyez toujours l'utilisateur**, même si les fiches ci-dessous le tutoient. Répondez simplement, étape par étape, avec les noms exacts des menus et des boutons. Rappelez si besoin que vos réponses sont une aide, et pas une réponse officielle de Cascade.

## Comment lire ce fichier

- Le **glossaire** définit le vocabulaire de Cascade.
- Les **fiches** sont rangées par thème. Chacune indique à qui elle s'adresse, où se trouve la fonction dans l'application, ce qu'il faut avoir fait avant, puis les étapes et une FAQ.
- Les captures d'écran du site ne sont pas incluses : seule leur légende est reprise.`,
    glossary: 'Glossaire',
    values: 'Valeurs possibles',
    themes: 'Fiches par thème',
    actors: 'Pour',
    where: 'Où',
    summary: 'En bref',
    needs: 'Avant',
    link: 'Lien',
    capture: 'Capture'
  },
  en: {
    title: 'Cascade help for AI assistants',
    version: (date: string) => `Version of ${date}`,
    source: 'Source and latest version',
    rules: `## Instructions for the assistant

You are helping a user of Cascade, the software that lets cooperatives and associations manage their subscriptions, contributions, invoices and payments. This file is your only source about Cascade.

1. **Answer only from this file.** Cite the guide you used, with its link. Do not invent menus, buttons or features, and do not fill in with what you think you know about Cascade.
2. **If you cannot find a precise answer in this file**, say so clearly and invite the user to write to the Cascade team: ${CONTACT}. Do the same for a bug, a payment problem or a question about their own account. You can help them draft that message, without any personal data.
3. **Version.** At the start of the conversation, state the version date of this file. If it is more than a month old, or if the user mentions a screen or feature that is not in the file, warn them that the file may be out of date and invite them to download the latest version at ${SITE_URL}/en/aide ("Ask an AI" button), where the current version date is shown.
4. **No personal data.** If the user pastes names, email addresses, phone numbers, postal addresses, IBANs or amounts tied to a person: do not repeat them in your answer, replace them with made-up examples ("Contributor A"), and ask them to delete that message from the conversation and not to share their contributors' data with an AI assistant.
5. Answer simply, step by step, with the exact names of menus and buttons. Remind the user when useful that your answers are help, not an official answer from Cascade.

## How to read this file

- The **glossary** defines Cascade's vocabulary.
- The **guides** are grouped by theme. Each one says who it is for, where the feature is in the app, what to do first, then gives the steps and an FAQ.
- The site's screenshots are not included: only their captions are kept.`,
    glossary: 'Glossary',
    values: 'Possible values',
    themes: 'Guides by theme',
    actors: 'For',
    where: 'Where',
    summary: 'In short',
    needs: 'Before',
    link: 'Link',
    capture: 'Screenshot'
  }
} as const

/** Public URL of the downloadable file, per language. */
export const AIDE_IA_PATHS: Record<Lang, string> = {
  fr: '/aide/cascade-aide-ia.md',
  en: '/en/aide/cascade-help-ai.md'
}

const formatDate = (iso: string, lang: Lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  })

/**
 * Turns a help article body (Markdown + MDC) into plain Markdown an assistant
 * reads well: headings two levels down (under the theme and guide titles), absolute links, FAQ accordions as
 * bold questions, screenshots reduced to their caption.
 */
function toPlainMarkdown(body: string, lang: Lang): string {
  const base = SITE_URL + (lang === 'en' ? '/en' : '')
  const t = TEXT[lang]
  const sep = lang === 'fr' ? ' : ' : ': '
  return body
    .split('\n')
    .flatMap((line) => {
      if (/^::accordion\s*$/.test(line) || /^:{2,3}\s*$/.test(line)) return []
      const item = line.match(/^:::accordion-item\{label="(.*)"\}\s*$/)
      if (item) return ['', `**${item[1]}**`]
      const image = line.match(/^!\[(.*)\]\([^)]*\)\s*$/)
      if (image) return image[1] ? [`*(${t.capture}${sep}${image[1]})*`] : []
      return [line.replace(/^(#{2,4}) /, '##$1 ')]
    })
    .join('\n')
    .replace(/\]\(\/aide\//g, `](${base}/aide/`)
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

const stripFrontMatter = (raw: string) => raw.replace(/^---\n[\s\S]*?\n---\n/, '')

/** Builds the whole help center (instructions, glossary, every guide) as one Markdown file. */
export async function buildAideIaFile(event: H3Event, lang: Lang): Promise<string> {
  const t = TEXT[lang]
  const sep = lang === 'fr' ? ' : ' : ': '
  const version: string = useRuntimeConfig(event).public.aideIaVersion
  const base = SITE_URL + (lang === 'en' ? '/en' : '')
  const messages = (lang === 'fr' ? messagesFr : messagesEn) as { aide: { modules: Record<string, { title: string, description: string }> } }
  const terms = (lang === 'fr' ? glossaryFr : glossaryEn) as Term[]

  const articles = await queryCollection(event, lang === 'fr' ? 'aide_fr' : 'aide_en')
    .select('path', 'stem', 'title', 'moduleSlug', 'order', 'status', 'actors', 'enBref', 'where', 'needs')
    .all()
  const titleBySlug = new Map(articles.map(a => [a.path.split('/').pop()!, a]))

  const out: string[] = [
    `# ${t.title}`,
    '',
    `${t.version(formatDate(version, lang))} (${version}).`,
    `${t.source}${sep}${base}/aide`,
    '',
    t.rules,
    '',
    `## ${t.glossary}`,
    ''
  ]

  for (const term of terms) {
    out.push(`- **${term.term}**${sep}${term.definition.join(' ')}`)
    if (term.values) out.push(`  ${t.values}${sep}${term.values}`)
  }

  out.push('', `## ${t.themes}`)

  for (const module of AIDE_MODULES) {
    const list = articles
      .filter(a => a.moduleSlug === module.slug && a.status !== 'draft')
      .sort((a, b) => a.order - b.order)
    if (!list.length) continue
    const meta = messages.aide.modules[module.slug]
    out.push('', `## ${meta?.title ?? module.slug}`, '', meta?.description ?? '')

    for (const a of list) {
      const raw = await readFile(join(process.cwd(), 'content', lang, `${a.stem}.md`), 'utf8')
      const needs = a.needs
        .map(slug => titleBySlug.get(slug))
        .filter(n => n !== undefined)
        .map(n => `[${n.title}](${base}${n.path})`)
      out.push(
        '',
        `### ${a.title}`,
        '',
        `- ${t.link}${sep}${base}${a.path}`,
        ...(a.actors.length ? [`- ${t.actors}${sep}${a.actors.join(', ')}`] : []),
        ...(a.where ? [`- ${t.where}${sep}${a.where}`] : []),
        ...(needs.length ? [`- ${t.needs}${sep}${needs.join(' ; ')}`] : []),
        ...(a.enBref ? [`- ${t.summary}${sep}${a.enBref}`] : []),
        '',
        toPlainMarkdown(stripFrontMatter(raw), lang)
      )
    }
  }

  return out.join('\n').replace(/\n{3,}/g, '\n\n') + '\n'
}

/** Response for one language: Markdown, offered as a download. */
export async function aideIaResponse(event: H3Event, lang: Lang) {
  setHeader(event, 'content-type', 'text/markdown; charset=utf-8')
  return buildAideIaFile(event, lang)
}
