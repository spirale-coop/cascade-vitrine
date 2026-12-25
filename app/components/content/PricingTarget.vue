<script setup lang="ts">
const props = withDefaults(defineProps<{
  headline?: string
  title?: string
  description?: string
  targetLabel?: string
  /** `{volume}` is replaced by the volume at which the target is reached. */
  targetHint?: string
  chartLabel?: string
  upTo?: string
  /** Yearly amounts collected by all members, in euros, beyond the one that reaches the target. */
  volumes?: number[]
  note?: string
}>(), {
  targetHint: '',
  upTo: '',
  volumes: () => []
})

const { locale } = useI18n()

const format = (value: number, options: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat(locale.value === 'en' ? 'en-IE' : 'fr-FR', options).format(value)
const percent = (value: number) => format(value, { style: 'percent', maximumFractionDigits: 2 })
const millions = (value: number) =>
  locale.value === 'en' ? `€${Math.round(value / 1e6)}M` : `${Math.round(value / 1e6)}\u00A0M€`

const target = computed(() => format(PRICING.target, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }))
const reachedAt = millions(PRICING.target / PRICING.rate)

const steps = computed(() => [
  { label: props.upTo.replace('{volume}', reachedAt), rate: PRICING.rate },
  ...props.volumes.map(volume => ({ label: millions(volume), rate: rateForVolume(volume) }))
])
</script>

<template>
  <UPageSection :headline="headline" :title="title" :description="description">
    <div class="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div class="flex flex-col justify-center rounded-xl border-2 border-primary bg-elevated/50 p-6">
        <p class="text-sm font-medium text-primary">{{ targetLabel }}</p>
        <p class="mt-2 text-4xl font-bold tracking-tight text-highlighted sm:text-5xl">{{ target }}</p>
        <p class="mt-3 text-sm text-pretty text-muted">{{ targetHint.replace('{volume}', reachedAt) }}</p>
      </div>

      <div class="rounded-xl border border-default bg-default p-6">
        <p class="text-sm font-medium text-primary">{{ chartLabel }}</p>
        <ul class="mt-4 flex flex-col gap-4">
          <li v-for="step in steps" :key="step.label">
            <div class="flex items-baseline justify-between gap-4 text-sm">
              <span class="text-muted">{{ step.label }}</span>
              <span class="font-semibold text-highlighted">{{ percent(step.rate) }}</span>
            </div>
            <div class="mt-1.5 h-3 overflow-hidden rounded-full bg-accented" aria-hidden="true">
              <div class="h-full rounded-full bg-blue-500" :style="{ width: `${step.rate / PRICING.rate * 100}%` }" />
            </div>
          </li>
        </ul>
      </div>
    </div>
    <p v-if="note" class="text-center text-sm text-pretty text-muted">{{ note }}</p>
  </UPageSection>
</template>
