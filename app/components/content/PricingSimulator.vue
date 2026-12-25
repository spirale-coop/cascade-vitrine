<script setup lang="ts">
interface Labels {
  volume: string
  averagePayment: string
  sepaShare: string
  currentTitle: string
  currentHint: string
  currentRate: string
  currentFixed: string
  hoursSaved: string
  hoursUnit: string
  reset: string
  total: string
  ofVolume: string
  membership: string
  contribution: string
  bankFees: string
  current: string
  cheaper: string
  dearer: string
  same: string
  timeTitle: string
  perMonth: string
  timeHint: string
}

defineProps<{
  headline?: string
  title?: string
  description?: string
  labels: Labels
  note?: string
}>()

const DEFAULTS: PricingInput = {
  volume: 200000,
  averagePayment: 150,
  sepaShare: 90,
  hoursSaved: 0.5,
  currentRate: 0,
  currentFixed: 0
}

const { locale } = useI18n()
const input = reactive({ ...DEFAULTS })
const result = computed(() => simulatePricing(input))

const format = (value: number, options: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat(locale.value === 'en' ? 'en-IE' : 'fr-FR', options).format(value)
const euros = (value: number) => format(value, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
const percent = (value: number) => format(value, { style: 'percent', maximumFractionDigits: 2 })
const integer = (value: number) => format(value, { maximumFractionDigits: 0 })

const parts = computed(() => [
  { key: 'membership' as const, value: result.value.membership, color: 'bg-slate-400' },
  { key: 'contribution' as const, value: result.value.contribution, color: 'bg-blue-500' },
  { key: 'bankFees' as const, value: result.value.bankFees, color: 'bg-amber-400' }
])

/** Both bars share one scale, so their lengths compare. */
const scale = computed(() => Math.max(result.value.total, result.value.current))
const width = (value: number) => `${value / scale.value * 100}%`

const difference = computed(() => Math.round(result.value.total - result.value.current))
</script>

<template>
  <UPageSection id="simulateur" :headline="headline" :title="title" :description="description">
    <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <form class="flex flex-col gap-5 rounded-xl border border-default bg-default p-6" @submit.prevent>
        <UFormField :label="labels.volume" name="volume">
          <UInput id="sim-volume" v-model.number="input.volume" type="number" inputmode="decimal" min="0" step="10000" size="xl" class="w-full">
            <template #trailing><span class="text-sm text-muted">€</span></template>
          </UInput>
        </UFormField>
        <UFormField :label="labels.averagePayment" name="averagePayment">
          <UInput id="sim-payment" v-model.number="input.averagePayment" type="number" inputmode="decimal" min="0" step="5" size="xl" class="w-full">
            <template #trailing><span class="text-sm text-muted">€</span></template>
          </UInput>
        </UFormField>
        <UFormField :label="labels.sepaShare" name="sepaShare">
          <UInput id="sim-sepa" v-model.number="input.sepaShare" type="number" inputmode="decimal" min="0" max="100" step="5" size="xl" class="w-full">
            <template #trailing><span class="text-sm text-muted">%</span></template>
          </UInput>
        </UFormField>
        <UFormField :label="labels.hoursSaved" name="hoursSaved">
          <UInput id="sim-hours" v-model.number="input.hoursSaved" type="number" inputmode="decimal" min="0" step="0.25" size="xl" class="w-full">
            <template #trailing><span class="text-sm text-muted">{{ labels.hoursUnit }}</span></template>
          </UInput>
        </UFormField>

        <fieldset class="flex flex-col gap-3 border-t border-default pt-5">
          <legend class="float-left text-sm font-semibold text-highlighted">{{ labels.currentTitle }}</legend>
          <p class="text-sm text-muted">{{ labels.currentHint }}</p>
          <div class="grid grid-cols-2 items-end gap-4">
            <UFormField :label="labels.currentRate" name="currentRate">
              <UInput id="sim-current-rate" v-model.number="input.currentRate" type="number" inputmode="decimal" min="0" step="0.1" size="xl" class="w-full">
                <template #trailing><span class="text-sm text-muted">%</span></template>
              </UInput>
            </UFormField>
            <UFormField :label="labels.currentFixed" name="currentFixed">
              <UInput id="sim-current-fixed" v-model.number="input.currentFixed" type="number" inputmode="decimal" min="0" step="50" size="xl" class="w-full">
                <template #trailing><span class="text-sm text-muted">€</span></template>
              </UInput>
            </UFormField>
          </div>
        </fieldset>

        <UButton type="button" color="neutral" variant="subtle" icon="i-lucide-rotate-ccw" class="self-start" @click="Object.assign(input, DEFAULTS)">
          {{ labels.reset }}
        </UButton>
      </form>

      <div class="flex flex-col gap-6">
        <div class="rounded-xl border-2 border-primary bg-elevated/50 p-6">
          <div aria-live="polite">
            <p class="text-sm font-medium text-primary">{{ labels.total }}</p>
            <p class="mt-2 flex flex-wrap items-baseline gap-x-3">
              <span class="text-4xl font-bold tracking-tight text-highlighted sm:text-5xl">{{ euros(result.total) }}</span>
              <span class="text-sm text-muted">{{ percent(result.share) }} {{ labels.ofVolume }}</span>
            </p>
          </div>

          <div class="mt-6 flex h-4 overflow-hidden rounded-full bg-accented" aria-hidden="true">
            <div v-for="part in parts" :key="part.key" :class="part.color" :style="{ width: width(part.value) }" />
          </div>
          <dl class="mt-4 flex flex-col gap-2 text-sm">
            <div v-for="part in parts" :key="part.key" class="flex items-center gap-2">
              <span class="size-3 shrink-0 rounded-sm" :class="part.color" aria-hidden="true" />
              <dt class="text-muted">{{ labels[part.key] }}</dt>
              <dd class="ml-auto font-medium text-highlighted">{{ euros(part.value) }}</dd>
            </div>
          </dl>

          <div v-if="result.current > 0" class="mt-6 border-t border-default pt-6">
            <div class="flex items-baseline justify-between gap-4 text-sm">
              <span class="text-muted">{{ labels.current }}</span>
              <span class="font-medium text-highlighted">{{ euros(result.current) }}</span>
            </div>
            <div class="mt-2 h-4 overflow-hidden rounded-full bg-accented" aria-hidden="true">
              <div class="h-full bg-slate-500" :style="{ width: width(result.current) }" />
            </div>
            <p class="mt-3 text-sm font-semibold text-highlighted">
              <template v-if="difference === 0">{{ labels.same }}</template>
              <template v-else>{{ euros(Math.abs(difference)) }} {{ difference < 0 ? labels.cheaper : labels.dearer }}</template>
            </p>
          </div>
        </div>

        <div class="rounded-xl border border-default bg-default p-6">
          <p class="text-sm font-medium text-primary">{{ labels.timeTitle }}</p>
          <p class="mt-2 flex flex-wrap items-baseline gap-x-2">
            <span class="text-3xl font-bold tracking-tight text-highlighted">≈ {{ integer(result.hoursPerMonth) }} h</span>
            <span class="text-sm text-muted">{{ labels.perMonth }}</span>
          </p>
          <p class="mt-2 text-sm text-pretty text-muted">{{ labels.timeHint.replace('{count}', integer(result.contributors)) }}</p>
        </div>
      </div>
    </div>
    <p v-if="note" class="text-center text-sm text-pretty text-muted">{{ note }}</p>
  </UPageSection>
</template>
