<script setup lang="ts">
// The cascade dashboard: the month's contributions (excl. VAT) and the "To do"
// cards. Text and figures live in i18n/locales/{fr,en}.json under
// mockups.pilotageMockup.<scenario>.
type Stat = { label: string, value: string }
type Todo = { count: string, label: string }

const { t, tm, rt } = useI18n()
const scenario = useFeatureScenario()
const data = computed(() => resolveI18nMessages<{ stats: Stat[], todo: Todo[] }>(tm(`mockups.pilotageMockup.${scenario.value}`), rt))
</script>

<template>
  <div class="w-full overflow-hidden rounded-xl border border-default bg-default shadow-2xl">
    <div class="flex items-center gap-1.5 border-b border-default bg-elevated/50 px-4 py-2.5">
      <span class="size-2.5 rounded-full bg-error/60" />
      <span class="size-2.5 rounded-full bg-warning/60" />
      <span class="size-2.5 rounded-full bg-success/60" />
      <span class="ml-3 text-xs text-dimmed">cascade.coop — {{ t('mockups.pilotageMockup.windowTitle') }}</span>
    </div>

    <div class="flex flex-col gap-4 p-4 sm:p-6">
      <p class="text-xs font-medium text-muted">{{ t('mockups.pilotageMockup.monthTitle') }}</p>
      <div class="-mt-2 grid grid-cols-2 gap-3">
        <div v-for="stat in data.stats" :key="stat.label" class="rounded-lg border border-default p-3">
          <p class="text-lg font-semibold text-highlighted">{{ stat.value }}</p>
          <p class="mt-1 text-xs text-muted">{{ stat.label }}</p>
        </div>
      </div>

      <div class="rounded-lg border border-default p-3">
        <p class="text-xs font-medium text-muted">{{ t('mockups.pilotageMockup.todoTitle') }}</p>
        <ul class="mt-2 flex flex-col gap-2">
          <li v-for="item in data.todo" :key="item.label" class="flex items-center gap-2 text-sm text-toned">
            <span class="flex h-6 min-w-6 items-center justify-center rounded-full bg-primary/10 px-1.5 text-xs font-semibold text-primary">{{ item.count }}</span>
            {{ item.label }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
