<script setup lang="ts">
interface Example {
  volume: string
  contribution: string
  bankFees: string
  total: string
  rate: string
}

withDefaults(defineProps<{
  headline?: string
  title?: string
  description?: string
  volumeLabel?: string
  contributionLabel?: string
  bankFeesLabel?: string
  totalLabel?: string
  examples?: Example[]
  note?: string
}>(), {
  examples: () => []
})
</script>

<template>
  <UPageSection :headline="headline" :title="title" :description="description">
    <div class="mx-auto w-full max-w-4xl">
      <!-- Below sm, each row becomes a card: four columns of amounts don't fit a phone. -->
      <table class="block w-full text-sm sm:table" role="table">
        <thead class="hidden sm:table-header-group" role="rowgroup">
          <tr class="border-b border-default text-muted" role="row">
            <th scope="col" role="columnheader" class="px-4 py-3 text-left font-medium">{{ volumeLabel }}</th>
            <th scope="col" role="columnheader" class="px-4 py-3 text-right font-medium">{{ contributionLabel }}</th>
            <th scope="col" role="columnheader" class="px-4 py-3 text-right font-medium">{{ bankFeesLabel }}</th>
            <th scope="col" role="columnheader" class="px-4 py-3 text-right font-medium">{{ totalLabel }}</th>
          </tr>
        </thead>
        <tbody class="flex flex-col gap-4 sm:table-row-group" role="rowgroup">
          <tr
            v-for="example in examples"
            :key="example.volume"
            role="row"
            class="block rounded-xl border border-default p-4 sm:table-row sm:rounded-none sm:border-x-0 sm:border-t-0"
          >
            <th scope="row" role="rowheader" class="flex items-baseline justify-between gap-4 py-1 text-left text-base font-semibold text-highlighted sm:table-cell sm:p-4">
              <span class="text-sm font-normal text-muted sm:hidden">{{ volumeLabel }}</span>
              {{ example.volume }}
            </th>
            <td role="cell" class="flex items-baseline justify-between gap-4 py-1 text-toned sm:table-cell sm:p-4 sm:text-right">
              <span class="text-muted sm:hidden">{{ contributionLabel }}</span>
              {{ example.contribution }}
            </td>
            <td role="cell" class="flex items-baseline justify-between gap-4 py-1 text-toned sm:table-cell sm:p-4 sm:text-right">
              <span class="text-muted sm:hidden">{{ bankFeesLabel }}</span>
              {{ example.bankFees }}
            </td>
            <td role="cell" class="flex items-baseline justify-between gap-4 py-1 sm:table-cell sm:p-4 sm:text-right">
              <span class="text-muted sm:hidden">{{ totalLabel }}</span>
              <span>
                <span class="text-base font-bold text-primary">{{ example.total }}</span>
                <span class="ml-2 text-muted">{{ example.rate }}</span>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="note" class="mt-6 text-center text-sm text-pretty text-muted">{{ note }}</p>
    </div>
  </UPageSection>
</template>
