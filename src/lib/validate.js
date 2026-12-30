// Checks for the fields people most often get wrong on the listing and buyer
// forms. Each returns a message to show, or '' when the value is fine.

// A license field must hold a number. "Texas" or "yes" can't be looked up.
export function licenseProblem(v) {
  const s = String(v || '').trim()
  if (!s) return ''
  const digits = s.replace(/\D/g, '')
  if (digits.length >= 4) return ''
  return 'Enter the number itself, for example 12345678. We can\u2019t look up a license from a state name.'
}

// US phone number: ten digits, with or without a leading 1.
export function phoneProblem(v) {
  const s = String(v || '').trim()
  if (!s) return ''
  const digits = s.replace(/\D/g, '')
  if (digits.length === 10 || (digits.length === 11 && digits[0] === '1')) return ''
  return 'Enter a ten-digit phone number, area code first.'
}

// A mix written with percentages ("80% MAPD, 10% Med Supp") should total 100.
// Text with no percentages is left alone.
export function mixProblem(v) {
  const parts = String(v || '').match(/\d+(?:\.\d+)?\s*%/g)
  if (!parts) return ''
  const sum = Math.round(parts.reduce((t, p) => t + parseFloat(p), 0) * 10) / 10
  if (sum >= 99 && sum <= 101) return ''
  if (sum < 99) return `These add up to ${sum}%. What makes up the other ${Math.round((100 - sum) * 10) / 10}%?`
  return `These add up to ${sum}%. The parts should total 100%.`
}

export function percentProblem(v) {
  const s = String(v || '').trim()
  if (!s) return ''
  const n = parseFloat(s)
  return n > 0 && n <= 100 ? '' : 'Enter a percentage between 1 and 100.'
}

// Whole-number fields (clients, carriers, years).
export function rangeProblem(v, min, max, what) {
  const s = String(v || '').trim()
  if (!s) return ''
  const n = parseFloat(s)
  if (!Number.isFinite(n) || n < min || n > max) return `Enter ${what} between ${min.toLocaleString('en-US')} and ${max.toLocaleString('en-US')}.`
  return ''
}

// Yearly renewals in dollars. A three-digit figure is a typo or "120" meant as thousands.
export function commissionsProblem(v) {
  const s = String(v || '').trim()
  if (!s) return ''
  const n = parseFloat(s)
  if (!Number.isFinite(n) || n < 1000) return 'Enter the yearly total in dollars, for example 128000.'
  return ''
}

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')

// Soft checks: these don't block the form, they ask the seller to look again.
export function perClientNote(commissions, clients) {
  const c = parseFloat(commissions), n = parseFloat(clients)
  if (!(c >= 1000) || !(n >= 1)) return ''
  const each = c / n
  if (each < 40) return `That works out to ${usd(each)} per client a year, which is low. If the renewal figure is monthly, enter the yearly total.`
  if (each > 3000) return `That works out to ${usd(each)} per client a year, which is high. Check the renewal figure and the client count.`
  return ''
}

export function priceNote(price, commissions) {
  const p = parseFloat(price), c = parseFloat(commissions)
  if (!(p > 0) || !(c >= 1000)) return ''
  const m = p / c
  if (m > 4) return `That is ${m.toFixed(1)} times your annual renewals. Most books sell for 1 to 3 times, so buyers may pass. Check the figure.`
  if (m < 0.5) return `That is ${m.toFixed(1)} times your annual renewals, well under the usual 1 to 3 times. Check the figure.`
  return ''
}
