<script setup lang="ts">
const { isNotificationsSlideoverOpen } = useDashboard()
const { data, records } = useCarbonDashboard()
</script>

<template>
  <UDashboardPanel id="home">
    <template #header>
      <UDashboardNavbar :title="`${data.meta.organisation} carbon dashboard`" :ui="{ right: 'gap-3' }">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <UTooltip text="Notifications" :shortcuts="['N']">
            <UButton
              color="neutral"
              variant="ghost"
              square
              @click="isNotificationsSlideoverOpen = true"
            >
              <UChip color="error" inset>
                <UIcon name="i-lucide-bell" class="size-5 shrink-0" />
              </UChip>
            </UButton>
          </UTooltip>
        </template>
      </UDashboardNavbar>

      <UDashboardToolbar>
        <template #left>
          <UBadge color="primary" variant="subtle" icon="i-lucide-calendar">
            {{ data.meta.reportingPeriod }}
          </UBadge>
          <UBadge color="neutral" variant="outline" icon="i-lucide-database">
            {{ records.length }} activity records
          </UBadge>
        </template>
      </UDashboardToolbar>
    </template>

    <template #body>
      <div class="space-y-6">
        <CarbonKpiGrid />

        <div class="grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
          <CarbonSectionBreakdown />
          <CarbonJsonEntryPoints />
        </div>

        <CarbonRecordsTable />
      </div>
    </template>
  </UDashboardPanel>
</template>
