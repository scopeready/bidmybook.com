// Valuation model — multiples of annual renewal commissions,
// adjusted for retention, client age, and carrier diversity.
export const BASE_MULTIPLES = {
  ms:    { label: 'Medicare Supplement', low: 1.8, high: 2.5 },
  ma:    { label: 'Medicare Advantage',  low: 1.2, high: 2.0 },
  life:  { label: 'Life Insurance',      low: 1.0, high: 1.8 },
  multi: { label: 'Multi-Line',          low: 1.3, high: 2.0 },
  pnc:   { label: 'P&C / Other',         low: 1.0, high: 1.5 },
}

export function estimateValue({ type = 'ma', commissions = 0, retention = 0, avgAge = 0, carriers = 0 }) {
  if (!commissions) return null
  const base = BASE_MULTIPLES[type] || BASE_MULTIPLES.multi
  let low = base.low
  let high = base.high

  if (retention >= 93) { low += 0.15; high += 0.15 }
  else if (retention >= 88) { low += 0.05 }
  else if (retention > 0 && retention < 85) { low -= 0.15; high -= 0.15 }

  if (avgAge >= 74) { low -= 0.15; high -= 0.15 }
  else if (avgAge >= 72) { low -= 0.1; high -= 0.1 }
  else if (avgAge > 0 && avgAge <= 67) { low += 0.1; high += 0.1 }

  if (carriers >= 3) { low += 0.05; high += 0.05 }
  else if (carriers === 1) { low -= 0.1; high -= 0.1 }

  low = Math.max(low, 0.5)
  high = Math.max(high, low + 0.2)

  return {
    low: Math.round((commissions * low) / 1000) * 1000,
    high: Math.round((commissions * high) / 1000) * 1000,
    multLow: low,
    multHigh: high,
  }
}

export const fmtMoney = (n) => (n == null ? '—' : '$' + Math.round(n).toLocaleString())
export const fmtMult = (price, commissions) =>
  price && commissions ? (price / commissions).toFixed(1) + '×' : null
