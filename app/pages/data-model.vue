<template>
  <UDashboardPanel id="data-model">
    <template #header>
      <UDashboardNavbar title="Data model">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="space-y-6">
        <CarbonJsonEntryPoints />

        <UCard>
          <template #header>
            <div>
              <p class="text-xs text-muted uppercase mb-1.5">
                Record shape
              </p>
              <h2 class="text-xl font-semibold text-highlighted">
                Activity data plus emission factor
              </h2>
            </div>
          </template>

          <pre class="overflow-auto rounded-lg bg-elevated p-4 text-sm"><code>{
  "id": "nci-project-a-gpu",
  "label": "NCI project A GPU queue",
  "period": "2026 Q2",
  "amount": 180000,
  "unit": "SU",
  "emissionFactorKgCO2e": 0.000044,
  "source": "Your approved factor reference",
  "notes": "Optional context",
  "tags": ["scope-3", "hpc", "nci"]
}</code></pre>
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
