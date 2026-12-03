import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const experimentsSchema = z.object({
  organization: z.string(),
  logo: z.string().optional(),
  kind: z.string().optional(),
  quote: z.string().optional(),
  url: z.string().optional()
})

const aideSchema = z.object({
  module: z.string(),
  moduleSlug: z.string(),
  order: z.number().default(0),
  actors: z.array(z.string()).default([]),
  enBref: z.string().default(''),
  where: z.string().default(''),
  status: z.enum(['draft', 'review', 'valid']).default('draft'),
  needs: z.array(z.string()).default([]),
  glossary: z.array(z.string()).default([]),
  video: z.string().default(''),
  videoStatus: z.enum(['none', 'script', 'todo', 'review', 'done']).default('none'),
  // Raw Markdown, kept for the .md version of the help (server/middleware/aide-markdown.ts).
  rawbody: z.string().default('')
})

export default defineContentConfig({
  collections: {
    pages_fr: defineCollection({
      type: 'page',
      source: { include: 'fr/pages/**', prefix: '' }
    }),
    pages_en: defineCollection({
      type: 'page',
      source: { include: 'en/pages/**', prefix: '' }
    }),
    aide_fr: defineCollection({
      type: 'page',
      source: { include: 'fr/aide/**', prefix: '/aide' },
      schema: aideSchema
    }),
    aide_en: defineCollection({
      type: 'page',
      source: { include: 'en/aide/**', prefix: '/aide' },
      schema: aideSchema
    }),
    experiments_fr: defineCollection({
      type: 'data',
      source: 'fr/experiments/**.md',
      schema: experimentsSchema
    }),
    experiments_en: defineCollection({
      type: 'data',
      source: 'en/experiments/**.md',
      schema: experimentsSchema
    })
  }
})
