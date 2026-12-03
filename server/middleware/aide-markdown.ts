import { queryCollection } from '@nuxt/content/server'
import fr from '../../i18n/locales/fr.json'
import en from '../../i18n/locales/en.json'
import glossaryFr from '../../app/data/aide-glossaire.json'
import glossaryEn from '../../app/data/aide-glossaire.en.json'
import { AIDE_MODULES } from '../../app/utils/aide'

const SITE = 'https://www.cascade.coop'

type Lang = 'fr' | 'en'

const messages = { fr, en }
const glossaries = { fr: glossaryFr, en: glossaryEn } as Record<Lang, { slug: string, term: string, definition: string[], values: string | null, articles: string[] }[]>

// Labels with no equivalent in the i18n files.
const labels = {
  fr: {
    intro: 'Aide de Cascade (cascade.coop), écrite pour les gérants. Chaque page du centre d\'aide existe aussi en Markdown : il suffit d\'ajouter `.md` à son adresse. Pour répondre à une question, ouvre le thème concerné, puis l\'article.',
    topics: 'Thèmes', actors: 'Pour', where: 'Où', topic: 'Thème', source: 'Version web', home: 'Accueil de l\'aide', values: 'Valeurs possibles', see: 'Voir'
  },
  en: {
    intro: 'Cascade help (cascade.coop), written for managers. Every page of the help center also exists as Markdown: just add `.md` to its address. To answer a question, open the relevant topic, then the article.',
    topics: 'Topics', actors: 'For', where: 'Where', topic: 'Topic', source: 'Web version', home: 'Help home', values: 'Possible values', see: 'See'
  }
}

interface Article { path: string, title: string, moduleSlug: string, order: number, status: string, actors: string[], enBref: string, where: string }

const link = (lang: Lang, path: string, text: string) => `[${text}](${SITE}${lang === 'en' ? '/en' : ''}${path}.md)`

/** Body of an article, turned into plain Markdown an agent can follow: absolute links (.md for help pages), absolute image URLs, no MDC accordions. */
function toPlainMarkdown(md: string) {
  return md
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/^:{2,3}accordion-item\{label="(.*)"\}[ \t]*$/gm, '### $1')
    .replace(/^:{2,3}(?:accordion)?[ \t]*$/gm, '')
    .replace(/\]\((\/[^)\s]*)\)/g, (_, href: string) => {
      const [path] = href.split('#')
      // Help pages get their .md twin; anything with a file extension (images) keeps its URL.
      return /^(\/en)?\/aide(\/[^.]*)?$/.test(path!) ? `](${SITE}${path}.md)` : `](${SITE}${href})`
    })
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/** Images have no alt text in French: the step heading above them describes them well enough for an agent. */
function altFromHeadings(md: string) {
  let heading = ''
  return md.split('\n').map((line) => {
    heading = line.match(/^#+\s+(.*)/)?.[1]?.replace(/[[\]]/g, '') ?? heading
    return line.replace(/!\[\]\(/g, `![${heading}](`)
  }).join('\n')
}

export default defineEventHandler(async (event) => {
  const match = getRequestURL(event).pathname.match(/^(\/en)?\/aide(?:\/(.+))?\.md$/)
  if (!match) return

  const lang: Lang = match[1] ? 'en' : 'fr'
  const [first, second, ...extra] = (match[2] ?? '').split('/').filter(Boolean)
  const t = messages[lang].aide
  const l = labels[lang]
  const collection = `aide_${lang}` as const
  const notFound = () => createError({ statusCode: 404, statusMessage: 'Not found' })
  if (extra.length) throw notFound()

  const articles = (await queryCollection(event, collection)
    .select('path', 'title', 'moduleSlug', 'order', 'status', 'actors', 'enBref', 'where')
    .all() as Article[])
    .filter(a => a.status !== 'draft')
    .sort((a, b) => a.order - b.order)

  const moduleTitle = (slug: string) => (t.modules as Record<string, { title: string }>)[slug]!.title
  const articleItem = (a: Article) => `- ${link(lang, a.path, a.title)}${a.enBref ? ` — ${a.enBref}` : ''}`
  const themeSection = (slug: string, heading: string) => {
    const list = articles.filter(a => a.moduleSlug === slug)
    return list.length ? `${heading} ${link(lang, `/aide/${slug}`, moduleTitle(slug))}\n\n${(t.modules as Record<string, { description: string }>)[slug]!.description}\n\n${list.map(articleItem).join('\n')}` : ''
  }

  let canonical = '/aide'
  let markdown: string

  if (!first) {
    markdown = [
      `# ${t.hub.title}`,
      l.intro,
      `- ${link(lang, '/aide/glossaire', t.glossary.title)} — ${t.glossary.description}`,
      `## ${l.topics}`,
      AIDE_MODULES.map(m => themeSection(m.slug, '###')).filter(Boolean).join('\n\n')
    ].join('\n\n')
  }
  else if (first === 'glossaire' && !second) {
    canonical = '/aide/glossaire'
    const bySlug = new Map(articles.map(a => [a.path.split('/').pop(), a]))
    const terms = [...glossaries[lang]].sort((a, b) => a.term.localeCompare(b.term, lang))
    markdown = [
      `# ${t.glossary.title}`,
      t.glossary.description,
      ...terms.map((term) => {
        const see = term.articles.map(s => bySlug.get(s)).filter((a): a is Article => !!a).map(a => link(lang, a.path, a.title))
        return [
          `## ${term.term}`,
          term.definition.join('\n\n'),
          term.values ? `**${l.values}:** ${term.values}` : '',
          see.length ? `**${l.see}:** ${see.join(' · ')}` : ''
        ].filter(Boolean).join('\n\n')
      })
    ].join('\n\n')
  }
  else if (first && !second) {
    // Not a theme: leave it to the other routes (e.g. /aide/cascade-aide-ia.md, the single file for AI assistants).
    if (!AIDE_MODULES.some(m => m.slug === first)) return
    canonical = `/aide/${first}`
    markdown =`# ${moduleTitle(first)}\n\n${(t.modules as Record<string, { description: string }>)[first]!.description}\n\n${articles.filter(a => a.moduleSlug === first).map(articleItem).join('\n')}\n\n${link(lang, '/aide', l.home)}`
  }
  else {
    canonical = `/aide/${first}/${second}`
    // Same fallback as the HTML page: an English page missing in English is served in French.
    const page = await queryCollection(event, collection).path(canonical).first()
      ?? (lang === 'en' ? await queryCollection(event, 'aide_fr').path(canonical).first() : null)
    if (!page || page.status === 'draft') throw notFound()

    const terms = glossaries[lang].filter(g => page.glossary.includes(g.slug))
    markdown = [
      `# ${page.title}`,
      page.enBref ? `> **${t.article.summary}:** ${page.enBref}` : '',
      [
        page.actors.length ? `**${l.actors}:** ${page.actors.join(', ')}` : '',
        page.where ? `**${l.where}:** ${page.where}` : '',
        `**${l.topic}:** ${link(lang, `/aide/${page.moduleSlug}`, moduleTitle(page.moduleSlug))}`
      ].filter(Boolean).join(' · '),
      toPlainMarkdown(altFromHeadings(page.rawbody)),
      terms.length ? `## ${t.article.related}\n\n${terms.map(g => `- **${g.term}** — ${g.definition[0]}`).join('\n')}\n` : '',
      link(lang, '/aide', l.home)
    ].filter(Boolean).join('\n\n')
  }

  markdown += `\n\n---\n${l.source}: ${SITE}${lang === 'en' ? '/en' : ''}${canonical}\n`

  setHeader(event, 'content-type', 'text/markdown; charset=utf-8')
  return markdown
})
