<script setup lang="ts">
const entries = [{
  label: 'Travel',
  keyName: 'travel.records',
  icon: 'i-lucide-plane',
  detail: 'Flights, rail, vehicles, accommodation, field work, and conference movement.'
}, {
  label: 'NCI SU usage',
  keyName: 'nciSuUsage.records',
  icon: 'i-lucide-server',
  detail: 'Raw Service Units by project, queue, model run, allocation, or reporting period.'
}, {
  label: 'Facilities energy',
  keyName: 'energy.records',
  icon: 'i-lucide-zap',
  detail: 'Electricity, gas, lab energy, office energy, meters, or tenancy allocations.'
}, {
  label: 'Other defaults',
  keyName: 'cloudAndCompute, procurement, wasteAndWater',
  icon: 'i-lucide-database',
  detail: 'Cloud/storage, equipment and services, waste streams, recycling, and water.'
}]
</script>

<template>
  <UCard>
    <template #header>
      <div>
        <p class="text-xs text-muted uppercase mb-1.5">
          Data entry points
        </p>
        <h2 class="text-xl font-semibold text-highlighted">
          Drop JSON into app/data/carbon-dashboard.json
        </h2>
      </div>
    </template>

    <div class="grid gap-3 sm:grid-cols-2">
      <div
        v-for="entry in entries"
        :key="entry.keyName"
        class="rounded-lg border border-default p-4"
      >
        <div class="flex items-center gap-2">
          <UIcon :name="entry.icon" class="size-4 text-primary" />
          <p class="font-medium text-highlighted">
            {{ entry.label }}
          </p>
        </div>
        <p class="mt-2 text-sm text-muted">
          {{ entry.detail }}
        </p>
        <code class="mt-3 inline-flex rounded-md bg-elevated px-2 py-1 text-xs text-highlighted">{{ entry.keyName }}</code>
      </div>
    </div>
  </UCard>
</template>
