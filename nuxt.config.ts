import { readdirSync, readFileSync } from 'node:fs'
import { AIDE_MODULES } from './app/utils/aide'

/** The .md twin of every readable help page, to prerender (server/middleware/aide-markdown.ts). Nothing links to them, so the crawler would never find them. */
function aideMarkdownRoutes() {
  const routes: string[] = []
  for (const prefix of ['', '/en']) {
    const lang = prefix ? 'en' : 'fr'
    routes.push(`${prefix}/aide.md`, `${prefix}/aide/glossaire.md`, ...AIDE_MODULES.map(m => `${prefix}/aide/${m.slug}.md`))
    for (const file of readdirSync(`content/${lang}/aide`, { recursive: true, encoding: 'utf8' })) {
      if (file.endsWith('.md') && !/^status: draft$/m.test(readFileSync(`content/${lang}/aide/${file}`, 'utf8'))) {
        routes.push(`${prefix}/aide/${file}`)
      }
    }
  }
  return routes
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxt/content', '@nuxtjs/i18n'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ]
    }
  },
  runtimeConfig: {
    public: {
      // Shows the help center (/aide) button in the header and mobile menu.
      helpCenterLink: true,
      // Self-hosted Umami (cookieless audience measurement). Empty either value
      // to stop loading the script.
      umami: {
        scriptUrl: 'https://umami.cascade.coop/script.js',
        websiteId: 'b812c714-f47a-4fd0-a869-cb63133bde3c'
      }
    }
  },
  nitro: {
    // Not linked from any page, so the crawler would never find them.
    prerender: { routes: ['/sitemap.xml', ...aideMarkdownRoutes()] }
  },
  i18n: {
    locales: [
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' }
    ],
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    // The switcher in the header is the only way to change locale — don't
    // silently redirect visitors based on browser language.
    detectBrowserLanguage: false
  },
  content: {
    renderer: {
      // Markdown headings (the changelog) stay plain text: no "#" anchor link.
      anchorLinks: { h2: false, h3: false, h4: false }
    }
  },
  icon: {
    // Without this, Nuxt Icon only pre-bundles Nuxt UI's own default icons
    // and fetches every icon used in our own templates from the Iconify
    // API at runtime — a failure (offline, blocked, slow network) silently
    // breaks whatever layout depends on that icon rendering. Scanning and
    // bundling everything locally removes that runtime dependency.
    clientBundle: {
      scan: true,
      includeCustomCollections: true
    }
  }
})
