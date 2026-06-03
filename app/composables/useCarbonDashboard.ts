import carbonDashboardData from '~/data/carbon-dashboard.json'
import type { CarbonDashboardData, CarbonRecord, CarbonSection } from '~/types/carbon'

type CarbonSectionKey = Exclude<keyof CarbonDashboardData, 'meta' | 'targets'>

const sectionKeys: CarbonSectionKey[] = [
  'travel',
  'nciSuUsage',
  'energy',
  'cloudAndCompute',
  'procurement',
  'wasteAndWater'
]

export function useCarbonDashboard() {
  const data = carbonDashboardData as CarbonDashboardData

  const sections = computed(() => sectionKeys.map(key => ({
    key,
    ...data[key]
  })))

  const records = computed(() => sections.value.flatMap(section =>
    section.records.map(record => ({
      ...record,
      sectionKey: section.key,
      sectionTitle: section.title,
      sectionIcon: section.icon,
      kgCO2e: getRecordKgCO2e(record)
    }))
  ))

  const totalKgCO2e = computed(() => records.value.reduce((total, record) => total + record.kgCO2e, 0))

  const sectionSummaries = computed(() => sections.value.map((section) => {
    const kgCO2e = section.records.reduce((total, record) => total + getRecordKgCO2e(record), 0)
    const share = totalKgCO2e.value === 0 ? 0 : kgCO2e / totalKgCO2e.value

    return {
      ...section,
      kgCO2e,
      share,
      recordCount: section.records.length
    }
  }))

  const topRecords = computed(() =>
    [...records.value].sort((a, b) => b.kgCO2e - a.kgCO2e).slice(0, 8)
  )

  const targetProgress = computed(() => {
    const baseline = data.targets.baselineKgCO2e
    const target = data.targets.targetKgCO2e
    const current = totalKgCO2e.value
    const reductionNeeded = Math.max(baseline - target, 1)
    const reduced = Math.max(baseline - current, 0)

    return Math.min(Math.round((reduced / reductionNeeded) * 100), 100)
  })

  return {
    data,
    sections,
    records,
    sectionSummaries,
    topRecords,
    targetProgress,
    totalKgCO2e,
    formatKgCO2e,
    formatActivity
  }
}

export function getRecordKgCO2e(record: CarbonRecord) {
  return record.amount * record.emissionFactorKgCO2e
}

export function getSectionKgCO2e(section: CarbonSection) {
  return section.records.reduce((total, record) => total + getRecordKgCO2e(record), 0)
}

export function formatKgCO2e(value: number) {
  if (Math.abs(value) >= 1000) {
    return `${(value / 1000).toLocaleString('en-AU', { maximumFractionDigits: 1 })} tCO2e`
  }

  return `${value.toLocaleString('en-AU', { maximumFractionDigits: 0 })} kgCO2e`
}

export function formatActivity(record: Pick<CarbonRecord, 'amount' | 'unit'>) {
  return `${record.amount.toLocaleString('en-AU', { maximumFractionDigits: 2 })} ${record.unit}`
}
