// Valuation model: a multiple of annual renewal commissions, adjusted for
// retention, client age and carrier diversity. Base ranges follow published
// industry estimates (sources are cited on /guides/medicare-book-of-business-valuation).
export const BASE_MULTIPLES = {
  ma:    { label: 'Medicare Advantage',  low: 1.5, high: 2.5, note: 'Renewals continue while the member stays enrolled and the agent stays licensed, appointed and certified. Annual plan changes are the main risk.' },
  ms:    { label: 'Medicare Supplement', low: 1.5, high: 2.5, note: 'Clients rarely switch, but many carriers reduce commissions after year six to ten. Fewer published figures exist for Supplement-only books, and some buyers price them below Medicare Advantage.' },
  life:  { label: 'Life Insurance',      low: 1.0, high: 2.0, note: 'Driven by persistency and how much of the income is true renewal versus first-year commission.' },
  multi: { label: 'Multi-Line (Medicare + Life)', low: 1.3, high: 2.3, note: 'Valued line by line. Cross-sell potential helps, complexity slows diligence.' },
  pnc:   { label: 'P&C / Other',         low: 1.5, high: 3.0, note: 'Usually quoted as a multiple of annual commission revenue. Larger agencies are valued on EBITDA instead.' },
}

export function estimateValue({ type = 'ma', commissions = 0, retention = 0, avgAge = 0, carriers = 0 }) {
  if (!commissions) return null
  const base = BASE_MULTIPLES[type] || BASE_MULTIPLES.multi
  let low = base.low
  let high = base.high

  if (retention >= 93) { low += 0.15; high += 0.15 }
  else if (retention >= 88) { low += 0.05 }
  else if (retention > 0 && retention < 85) { low -= 0.2; high -= 0.2 }

  if (avgAge >= 76) { low -= 0.2; high -= 0.2 }
  else if (avgAge >= 73) { low -= 0.1; high -= 0.1 }
  else if (avgAge > 0 && avgAge <= 68) { low += 0.1; high += 0.1 }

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

export const fmtMoney = (n) => (n == null ? '—' : '$' + Math.round(n).toLocaleString('en-US'))
export const fmtMult = (price, commissions) =>
  price && commissions ? (price / commissions).toFixed(1) + '×' : null
