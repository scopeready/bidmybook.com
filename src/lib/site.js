// Site-wide constants. One place to change contact details and prices.
export const SITE_URL = 'https://www.bidmybook.com'
export const SITE_NAME = 'BidMyBook'
export const CONTACT_EMAIL = 'hello@bidmybook.com'
// The business that owns and runs BidMyBook, and its mailing address.
export const OPERATOR = 'ECOS Insurance Solutions'
export const MAIL_ADDRESS = '6760 Buckskin Ave, Las Vegas, NV 89108'
export const PRICES = { basic: 99, pro: 299, buyer: 79 }
// Founding-member offer. Set active to false to return to the standard prices above.
export const FOUNDING = { active: true, sellers: 25, listings: 25, basic: 0, pro: 99, buyer: 0, buyerMonths: 12, buyerCutoff: 'December 29, 2026' }
// What a new user pays today.
export const NOW = FOUNDING.active ? { basic: FOUNDING.basic, pro: FOUNDING.pro, buyer: FOUNDING.buyer } : PRICES
export const money = (n) => (n === 0 ? 'Free' : `$${n}`)
export const DEFAULT_TITLE = 'Sell Your Medicare or Insurance Book of Business | BidMyBook'
export const DEFAULT_DESCRIPTION =
  'Licensed agents sell Medicare, life and P&C books of business to other licensed agents. Anonymous listings, NDA before disclosure, flat fee, no commission.'
export const OG_IMAGE = SITE_URL + '/og.png'

// NIPR's free lookup: an agent's National Producer Number by name and state.
export const NPN_LOOKUP_URL = 'https://nipr.com/licensing-center/look-up-a-national-producer-number'

// Real buyer demand, counted from introduction requests and buyer registrations.
// Update the figures and the date together. Never estimate or round up.
export const DEMAND = {
  buyers: 9,
  states: ['Arizona', 'Connecticut', 'Georgia', 'Michigan', 'Ohio', 'Utah', 'Wisconsin'],
  lines: [['Medicare Advantage', 5], ['Medicare Supplement', 4], ['life insurance', 2], ['mixed life and Medicare', 2]],
  asOf: 'December 31, 2026',
}
// What other routes charge a seller. Each figure is from the provider's own page.
export const FEES_CHECKED = 'December 2026'
// Date of the terms a user agrees to. Recorded with each submission.
export const TERMS_VERSION = '2026-12-31'
