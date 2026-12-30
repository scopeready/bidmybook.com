// Site-wide constants. One place to change contact details and prices.
export const SITE_URL = 'https://www.bidmybook.com'
export const SITE_NAME = 'BidMyBook'
export const CONTACT_EMAIL = 'hello@bidmybook.com'
export const PRICES = { basic: 99, pro: 299, buyer: 79 }
// Founding-member offer. Set active to false to return to the standard prices above.
export const FOUNDING = { active: true, sellers: 25, listings: 25, basic: 0, pro: 99, buyer: 0, buyerMonths: 12, buyerCutoff: 'December 29, 2026' }
// What a new user pays today.
export const NOW = FOUNDING.active ? { basic: FOUNDING.basic, pro: FOUNDING.pro, buyer: FOUNDING.buyer } : PRICES
export const money = (n) => (n === 0 ? 'Free' : `$${n}`)
export const DEFAULT_TITLE = 'BidMyBook | Buy and Sell Medicare & Insurance Books of Business'
export const DEFAULT_DESCRIPTION =
  'BidMyBook is a marketplace where licensed agents sell Medicare, life and P&C books of business to other licensed agents. Anonymous listings, NDA before disclosure, flat listing fee and no commission.'
export const OG_IMAGE = SITE_URL + '/og.png'

// NIPR's free lookup: an agent's National Producer Number by name and state.
export const NPN_LOOKUP_URL = 'https://nipr.com/licensing-center/look-up-a-national-producer-number'
