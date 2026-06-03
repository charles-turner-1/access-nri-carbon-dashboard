<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import type { TableColumn } from '@nuxt/ui'

type CarbonDashboardRecord = ReturnType<typeof useCarbonDashboard>['records']['value'][number]

const { topRecords, formatKgCO2e, formatActivity } = useCarbonDashboard()
const UBadge = resolveComponent('UBadge')

const columns: TableColumn<CarbonDashboardRecord>[] = [{
  accessorKey: 'label',
  header: 'Activity',
  cell: ({ row }) => h('div', { class: 'min-w-0' }, [
    h('p', { class: 'font-medium text-highlighted truncate' }, row.original.label),
    h('p', { class: 'text-sm text-muted truncate' }, row.original.source ?? 'Add a source or factor reference')
  ])
}, {
  accessorKey: 'sectionTitle',
  header: 'Bucket',
  cell: ({ row }) => h(UBadge, { variant: 'subtle', color: 'neutral' }, () => row.original.sectionTitle)
}, {
  accessorKey: 'amount',
  header: 'Activity data',
  cell: ({ row }) => formatActivity(row.original)
}, {
  accessorKey: 'emissionFactorKgCO2e',
  header: 'Factor',
  cell: ({ row }) => `${row.original.emissionFactorKgCO2e} kgCO2e/${row.original.unit}`
}, {
  accessorKey: 'kgCO2e',
  header: () => h('div', { class: 'text-right' }, 'Emissions'),
  cell: ({ row }) => h('div', { class: 'text-right font-medium text-highlighted' }, formatKgCO2e(row.original.kgCO2e))
}]
</script>

<template>
  <UCard :ui="{ body: 'p-0 sm:p-0' }">
    <template #header>
      <div>
        <p class="text-xs text-muted uppercase mb-1.5">
          Largest entries
        </p>
        <h2 class="text-xl font-semibold text-highlighted">
          Top activity records
        </h2>
      </div>
    </template>

    <UTable
      :data="topRecords"
      :columns="columns"
      :ui="{
        base: 'table-fixed border-separate border-spacing-0',
        thead: '[&>tr]:bg-elevated/50 [&>tr]:after:content-none',
        tbody: '[&>tr]:last:[&>td]:border-b-0',
        th: 'first:rounded-tl-lg last:rounded-tr-lg border-y border-default first:border-l last:border-r',
        td: 'border-b border-default'
      }"
    />
  </UCard>
</template>
