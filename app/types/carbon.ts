export type EmissionUnit
  = | 'kgCO2e'
    | 'kWh'
    | 'MWh'
    | 'km'
    | 'passenger-km'
    | 'SU'
    | 'AUD'
    | 'kg'
    | 'night'

export type CarbonRecord = {
  id: string
  label: string
  period: string
  amount: number
  unit: EmissionUnit
  emissionFactorKgCO2e: number
  source?: string
  notes?: string
  tags?: string[]
}

export type CarbonSection = {
  title: string
  description: string
  icon: string
  records: CarbonRecord[]
}

export type CarbonDashboardData = {
  meta: {
    organisation: string
    reportingPeriod: string
    currency: string
    methodology: string
  }
  targets: {
    baselineKgCO2e: number
    targetKgCO2e: number
    targetYear: number
  }
  travel: CarbonSection
  nciSuUsage: CarbonSection
  energy: CarbonSection
  cloudAndCompute: CarbonSection
  procurement: CarbonSection
  wasteAndWater: CarbonSection
}
