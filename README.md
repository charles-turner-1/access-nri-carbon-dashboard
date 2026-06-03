# Carbon Dashboard

Nuxt UI dashboard skeleton for carbon, energy, travel, and NCI Service Unit usage reporting.

## Data entry points

Drop replacement JSON into:

- `app/data/carbon-dashboard.json`

The expected shape is documented in `app/types/carbon.ts`. The dashboard calculates totals from `amount * emissionFactorKgCO2e`, so you can start with raw activity data and tune factors as your methodology matures.

## Setup

```bash
pnpm install
pnpm dev
```

The Nuxt UI dashboard template this skeleton follows is `nuxt-ui-templates/dashboard`.
