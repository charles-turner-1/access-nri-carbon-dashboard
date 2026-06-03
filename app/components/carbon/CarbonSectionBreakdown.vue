<script setup lang="ts">
const { sectionSummaries, formatKgCO2e } = useCarbonDashboard()
</script>

<template>
  <UCard :ui="{ body: 'space-y-5' }">
    <template #header>
      <div class="flex items-center justify-between gap-3">
        <div>
          <p class="text-xs text-muted uppercase mb-1.5">
            Emissions by source
          </p>
          <h2 class="text-xl font-semibold text-highlighted">
            Default reporting buckets
          </h2>
        </div>
        <UBadge color="neutral" variant="subtle">
          JSON backed
        </UBadge>
      </div>
    </template>

    <div
      v-for="section in sectionSummaries"
      :key="section.key"
      class="grid gap-3 md:grid-cols-[minmax(0,1fr)_11rem] md:items-center"
    >
      <div class="min-w-0">
        <div class="flex items-center gap-2">
          <UIcon :name="section.icon" class="size-4 text-primary" />
          <p class="font-medium text-highlighted">
            {{ section.title }}
          </p>
          <UBadge color="neutral" variant="outline" size="sm">
            {{ section.recordCount }}
          </UBadge>
        </div>
        <p class="text-sm text-muted truncate">
          {{ section.description }}
        </p>
      </div>

      <div class="space-y-1">
        <div class="flex items-center justify-between gap-3 text-sm">
          <span class="text-muted">{{ Math.round(section.share * 100) }}%</span>
          <span class="font-medium text-highlighted">{{ formatKgCO2e(section.kgCO2e) }}</span>
        </div>
        <UProgress :model-value="section.share * 100" size="sm" />
      </div>
    </div>
  </UCard>
</template>
