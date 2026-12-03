<script setup lang="ts">
/**
 * "Ask an AI" button of the help hub: explains how to give the whole help
 * center (one Markdown file, built with the site) to any AI assistant.
 */
const { t, locale } = useI18n()
const version = useRuntimeConfig().public.aideIaVersion as string

const file = computed(() => locale.value === 'en' ? '/en/aide/cascade-help-ai.md' : '/aide/cascade-aide-ia.md')
// The URL stays stable; the saved file carries its version, e.g. cascade-aide-ia-2026-12-03.md.
const fileName = computed(() => file.value.split('/').pop()!.replace(/\.md$/, `-${version}.md`))
const versionLabel = computed(() =>
  new Date(`${version}T12:00:00Z`).toLocaleDateString(locale.value === 'en' ? 'en-GB' : 'fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  })
)

const open = ref(false)
const copied = ref(false)

async function copyPrompt() {
  try {
    await navigator.clipboard.writeText(t('aide.ia.prompt'))
    copied.value = true
    setTimeout(() => (copied.value = false), 2500)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <UModal
    v-model:open="open"
    :title="t('aide.ia.title')"
    :description="t('aide.ia.description')"
    :ui="{ content: 'sm:max-w-xl' }"
  >
    <UButton
      :label="t('aide.ia.button')"
      icon="i-lucide-sparkles"
      color="neutral"
      size="lg"
      data-umami-event="aide-ia-ouvrir"
    />

    <template #body>
      <ol class="space-y-4">
        <li v-for="n in 3" :key="n" class="flex gap-3">
          <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
            {{ n }}
          </span>
          <div class="min-w-0 text-sm text-toned">
            <p class="font-medium text-highlighted">
              {{ t(`aide.ia.steps.${n}.title`) }}
            </p>
            <p class="mt-0.5 text-pretty">
              {{ t(`aide.ia.steps.${n}.text`) }}
            </p>

            <div v-if="n === 1" class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
              <UButton
                :to="file"
                external
                :download="fileName"
                :label="t('aide.ia.download')"
                icon="i-lucide-download"
                data-umami-event="aide-ia-telecharger"
              />
              <span class="text-xs text-muted">
                {{ t('aide.ia.version', { date: versionLabel }) }}
              </span>
            </div>

            <template v-if="n === 3">
              <blockquote class="mt-3 rounded-md border border-default bg-elevated/50 p-3 text-xs text-muted">
                {{ t('aide.ia.prompt') }}
              </blockquote>
              <UButton
                :label="copied ? t('aide.ia.copied') : t('aide.ia.copy')"
                :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
                color="neutral"
                variant="outline"
                size="sm"
                class="mt-2"
                data-umami-event="aide-ia-copier-question"
                @click="copyPrompt"
              />
            </template>
          </div>
        </li>
      </ol>

      <UAlert
        class="mt-6"
        color="warning"
        variant="subtle"
        icon="i-lucide-shield-alert"
        :title="t('aide.ia.privacyTitle')"
        :description="t('aide.ia.privacy')"
      />

      <p class="mt-4 text-xs text-pretty text-muted">
        {{ t('aide.ia.disclaimer') }}
        <ULink to="mailto:bonjour@cascade.coop" class="font-medium text-primary">bonjour@cascade.coop</ULink>.
      </p>
    </template>
  </UModal>
</template>
