import { execSync } from 'node:child_process'

/**
 * Date (YYYY-MM-DD) of the last commit touching the help center content or the
 * AI file's instructions: the "version" of the file given to AI assistants.
 * Falls back to today outside a git checkout.
 */
function aideIaVersion(): string {
  const today = new Date().toISOString().slice(0, 10)
  try {
    return execSync(
      'git log -1 --format=%cs -- content/fr/aide content/en/aide app/data/aide-glossaire.json app/data/aide-glossaire.en.json server/utils/aideIa.ts',
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
    ).trim() || today
  } catch {
    return today
  }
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
      // Version date of the help file for AI assistants (/aide, "Ask an AI").
      aideIaVersion: aideIaVersion(),
      // Self-hosted Umami (cookieless audience measurement). Empty either value
      // to stop loading the script.
      umami: {
        scriptUrl: 'https://umami.cascade.coop/script.js',
        websiteId: 'b812c714-f47a-4fd0-a869-cb63133bde3c'
      }
    }
  },
  nitro: {
    // Not linked from any page (or only as downloads), so the crawler would never find them.
    prerender: { routes: ['/sitemap.xml', '/aide/cascade-aide-ia.md', '/en/aide/cascade-help-ai.md'] }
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
