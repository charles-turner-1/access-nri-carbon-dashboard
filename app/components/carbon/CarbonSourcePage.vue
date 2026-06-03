<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import type { TableColumn } from '@nuxt/ui'
import type { CarbonDashboardData, CarbonRecord } from '~/types/carbon'

const props = defineProps<{
  sectionKey: Exclude<keyof CarbonDashboardData, 'meta' | 'targets'>
}>()

const { sectionSummaries, formatKgCO2e, formatActivity } = useCarbonDashboard()
const UBadge = resolveComponent('UBadge')

const section = computed(() => sectionSummaries.value.find(item => item.key === props.sectionKey))
const rows = computed(() => section.value?.records ?? [])

const columns: TableColumn<CarbonRecord>[] = [{
  accessorKey: 'label',
  header: 'Activity'
}, {
  accessorKey: 'amount',
  header: 'Activity data',
  cell: ({ row }) => formatActivity(row.original)
}, {
  accessorKey: 'emissionFactorKgCO2e',
  header: 'Factor',
  cell: ({ row }) => `${row.original.emissionFactorKgCO2e} kgCO2e/${row.original.unit}`
}, {
  accessorKey: 'tags',
  header: 'Tags',
  cell: ({ row }) => h('div', { class: 'flex flex-wrap gap-1' }, (row.original.tags ?? []).map(tag =>
    h(UBadge, { color: 'neutral', variant: 'subtle', size: 'sm' }, () => tag)
  ))
}, {
  accessorKey: 'emissions',
  header: () => h('div', { class: 'text-right' }, 'Emissions'),
  cell: ({ row }) => h('div', { class: 'text-right font-medium text-highlighted' }, formatKgCO2e(row.original.amount * row.original.emissionFactorKgCO2e))
}]
</script>

<template>
  <UDashboardPanel v-if="section" :id="String(section.key)">
    <template #header>
      <UDashboardNavbar :title="section.title">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="space-y-6">
        <UPageCard
          :icon="section.icon"
          :title="section.title"
          :description="section.description"
          variant="subtle"
        >
          <div class="mt-4 flex flex-wrap items-center gap-3">
            <UBadge color="primary" variant="subtle">
              {{ formatKgCO2e(section.kgCO2e) }}
            </UBadge>
            <UBadge color="neutral" variant="outline">
              {{ section.recordCount }} records
            </UBadge>
            <UBadge color="neutral" variant="outline">
              {{ Math.round(section.share * 100) }}% of current footprint
            </UBadge>
          </div>
        </UPageCard>

        <UCard :ui="{ body: 'p-0 sm:p-0' }">
          <template #header>
            <div>
              <p class="text-xs text-muted uppercase mb-1.5">
                JSON key
              </p>
              <h2 class="text-xl font-semibold text-highlighted">
                {{ section.key }}.records
              </h2>
            </div>
          </template>

          <UTable :data="rows" :columns="columns" />
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
