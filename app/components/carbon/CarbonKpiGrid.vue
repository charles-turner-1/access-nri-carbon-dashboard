<script setup lang="ts">
const {
  data,
  records,
  sectionSummaries,
  targetProgress,
  totalKgCO2e,
  formatKgCO2e
} = useCarbonDashboard()

const travel = computed(() => sectionSummaries.value.find(section => section.key === 'travel')?.kgCO2e ?? 0)
const nci = computed(() => sectionSummaries.value.find(section => section.key === 'nciSuUsage')?.kgCO2e ?? 0)
const energy = computed(() => sectionSummaries.value.find(section => section.key === 'energy')?.kgCO2e ?? 0)
</script>

<template>
  <UPageGrid class="lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-px">
    <UPageCard
      icon="i-lucide-leaf"
      title="Total footprint"
      variant="subtle"
      :ui="{ leading: 'p-2.5 rounded-full bg-primary/10 ring ring-inset ring-primary/25', title: 'font-normal text-muted text-xs uppercase' }"
      class="lg:rounded-none first:rounded-l-lg last:rounded-r-lg"
    >
      <div class="flex items-end justify-between gap-3">
        <span class="text-2xl font-semibold text-highlighted">{{ formatKgCO2e(totalKgCO2e) }}</span>
        <UBadge color="neutral" variant="subtle">
          {{ data.meta.reportingPeriod }}
        </UBadge>
      </div>
    </UPageCard>

    <UPageCard
      icon="i-lucide-plane"
      title="Travel"
      variant="subtle"
      :ui="{ leading: 'p-2.5 rounded-full bg-primary/10 ring ring-inset ring-primary/25', title: 'font-normal text-muted text-xs uppercase' }"
      class="lg:rounded-none first:rounded-l-lg last:rounded-r-lg"
    >
      <span class="text-2xl font-semibold text-highlighted">{{ formatKgCO2e(travel) }}</span>
    </UPageCard>

    <UPageCard
      icon="i-lucide-server"
      title="NCI SU usage"
      variant="subtle"
      :ui="{ leading: 'p-2.5 rounded-full bg-primary/10 ring ring-inset ring-primary/25', title: 'font-normal text-muted text-xs uppercase' }"
      class="lg:rounded-none first:rounded-l-lg last:rounded-r-lg"
    >
      <span class="text-2xl font-semibold text-highlighted">{{ formatKgCO2e(nci) }}</span>
    </UPageCard>

    <UPageCard
      icon="i-lucide-target"
      title="Target pathway"
      variant="subtle"
      :ui="{ leading: 'p-2.5 rounded-full bg-primary/10 ring ring-inset ring-primary/25', title: 'font-normal text-muted text-xs uppercase' }"
      class="lg:rounded-none first:rounded-l-lg last:rounded-r-lg"
    >
      <div class="space-y-2">
        <div class="flex items-center justify-between gap-3">
          <span class="text-2xl font-semibold text-highlighted">{{ targetProgress }}%</span>
          <span class="text-sm text-muted">to {{ data.targets.targetYear }}</span>
        </div>
        <UProgress :model-value="targetProgress" size="sm" />
      </div>
    </UPageCard>
  </UPageGrid>

  <div class="sr-only">
    Energy {{ formatKgCO2e(energy) }} across {{ records.length }} records.
  </div>
</template>
