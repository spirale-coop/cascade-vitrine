<script setup lang="ts">
interface Rule {
  icon: string
  title: string
  price: string
  unit?: string
  description: string
}

withDefaults(defineProps<{
  headline?: string
  title?: string
  description?: string
  rules?: Rule[]
  formulaLabel?: string
  formula?: string
  note?: string
}>(), {
  rules: () => []
})
</script>

<template>
  <UPageSection :headline="headline" :title="title" :description="description">
    <template #top>
      <WaveDecoration side="left" />
      <WaveDecoration side="right" />
    </template>

    <div class="flex flex-col gap-6">
      <ul class="grid gap-6 lg:grid-cols-3">
        <li
          v-for="rule in rules"
          :key="rule.title"
          class="flex flex-col gap-4 rounded-xl border border-default bg-default p-6"
        >
          <div class="flex items-center gap-2">
            <UIcon :name="rule.icon" class="size-5 shrink-0 text-primary" />
            <h3 class="font-semibold text-highlighted">{{ rule.title }}</h3>
          </div>
          <p class="flex flex-wrap items-baseline gap-x-2">
            <span class="text-4xl font-bold tracking-tight text-primary">{{ rule.price }}</span>
            <span v-if="rule.unit" class="text-sm text-muted">{{ rule.unit }}</span>
          </p>
          <p class="text-sm text-pretty text-muted">{{ rule.description }}</p>
        </li>
      </ul>

      <div v-if="formula" class="rounded-xl border-2 border-primary bg-elevated/50 p-6 text-center">
        <p class="text-sm font-medium text-primary">{{ formulaLabel }}</p>
        <p class="mt-2 text-xl font-bold text-balance text-highlighted sm:text-2xl">{{ formula }}</p>
      </div>

      <p v-if="note" class="text-center text-sm text-pretty text-muted">{{ note }}</p>
    </div>
  </UPageSection>
</template>
