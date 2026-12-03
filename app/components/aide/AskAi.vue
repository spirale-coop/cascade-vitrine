<script setup lang="ts">
/**
 * "Ask an AI" button of the help hub: a short how-to for asking any AI
 * assistant, which reads the help center in Markdown (/aide.md, see
 * server/middleware/aide-markdown.ts) from the starter message.
 */
const { t } = useI18n()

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

            <template v-if="n === 1">
              <blockquote class="mt-3 rounded-md border border-default bg-elevated/50 p-3 text-xs text-muted">
                {{ t('aide.ia.prompt') }}
              </blockquote>
              <UButton
                :label="copied ? t('aide.ia.copied') : t('aide.ia.copy')"
                :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
                class="mt-3"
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
