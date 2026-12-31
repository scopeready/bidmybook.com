import React from 'react'

// Coded illustrations. Everything here is drawn in SVG so it stays sharp on any
// screen and adds almost nothing to page weight. Figures are examples, and the
// hero scene says so in its caption.

const G = '#c9962a'
const PANEL = '#15171c'
const LINE = 'rgba(255,255,255,.14)'
const DIM = 'rgba(255,255,255,.58)'
const TEXT = 'rgba(255,255,255,.92)'

function ShieldCheck({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={G} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 1.5 3 4.2v5.3c0 4.3 2.9 7.6 7 9 4.1-1.4 7-4.7 7-9V4.2L10 1.5Z" />
      <path d="m6.8 10 2.3 2.3 4.2-4.6" />
    </g>
  )
}

function Lock({ x, y, color = DIM }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="6.5" width="12" height="9" rx="2" />
      <path d="M3.8 6.5V4.6a3.2 3.2 0 0 1 6.4 0v1.9" />
    </g>
  )
}

function Check({ x, y, color = G, w = 1.8 }) {
  return <path d={`M${x} ${y} l4 4 l7.5 -8.5`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
}

// ── HOME HERO: the tagline as a three-part scene ──
const OFFERS = [['$162,000', 274], ['$170,000', 332], ['$178,500', 390]]

export function HeroScene() {
  return (
    <figure className="hero-scene">
      <svg
        className="art hs" viewBox="0 0 520 560" role="img"
        aria-label="Illustration of a sale. An anonymous example listing for a Medicare Supplement book with $85,000 a year in renewals receives three example offers from licensed buyers. The seller accepts $178,500, pays a $99 listing fee and no commission. All figures are made up."
      >
        <g className="hs-book">
          <text x="20" y="22" className="art-cap">Your book</text>
          <rect x="20" y="36" width="330" height="192" rx="10" fill={PANEL} stroke="rgba(201,150,42,.45)" />
          <text x="40" y="64" className="art-tag">Example listing</text>
          <text x="40" y="92" className="art-serif" fontSize="22" fill={TEXT}>Medicare Supplement</text>
          <text x="40" y="113" fontSize="12.5" fill={DIM}>Ohio · 310 clients · 6 carriers</text>
          <line x1="40" y1="128" x2="330" y2="128" stroke={LINE} />
          <text x="40" y="158" className="art-serif" fontSize="21" fill={G}>$85,000</text>
          <text x="40" y="175" fontSize="10.5" fill={DIM}>renewals a year</text>
          <text x="162" y="158" className="art-serif" fontSize="21" fill={G}>92%</text>
          <text x="162" y="175" fontSize="10.5" fill={DIM}>retention</text>
          <text x="252" y="158" className="art-serif" fontSize="21" fill={G}>2.1×</text>
          <text x="252" y="175" fontSize="10.5" fill={DIM}>asking multiple</text>
          <Lock x={40} y={192} />
          <text x="62" y="206" fontSize="11.5" fill={DIM}>Seller and clients hidden until you approve</text>
        </g>

        <path className="hs-wire" d="M100 228V415M100 299H170M100 357H170M100 415H170" fill="none" stroke="rgba(201,150,42,.5)" strokeWidth="1.2" strokeDasharray="3 5" />

        <text x="170" y="262" className="art-cap hs-wire">Their bids</text>
        {OFFERS.map(([amount, y], i) => (
          <g key={amount} className={`hs-bid hs-bid${i + 1}`}>
            <rect x="170" y={y} width="330" height="50" rx="8" fill={PANEL} stroke={LINE} />
            <ShieldCheck x={184} y={y + 15} />
            <text x="216" y={y + 22} fontSize="12.5" fill={TEXT}>Licensed buyer</text>
            <text x="216" y={y + 38} fontSize="10.5" fill={DIM}>License checked · NDA signed</text>
            <text x="484" y={y + 32} textAnchor="end" className="art-serif" fontSize="19" fill={TEXT}>{amount}</text>
          </g>
        ))}
        <g className="hs-win">
          <rect x="170" y="390" width="330" height="50" rx="8" fill="rgba(201,150,42,.1)" stroke={G} strokeWidth="1.6" />
          <path d="M335 440V486" stroke={G} strokeWidth="1.6" />
        </g>

        <g className="hs-pay">
          <text x="20" y="476" className="art-cap">Your payday</text>
          <rect x="20" y="486" width="480" height="62" rx="10" fill={G} />
          <text x="42" y="515" fontSize="10.5" fill="#3a2c08" style={{ letterSpacing: '1.2px', textTransform: 'uppercase', fontWeight: 700 }}>Example sale price</text>
          <text x="42" y="538" className="art-serif" fontSize="23" fill="#0a0a0a">$178,500</text>
          <text x="478" y="514" textAnchor="end" fontSize="12" fill="#1c1503">Listing fee $99, paid once</text>
          <text x="478" y="533" textAnchor="end" fontSize="12" fill="#1c1503" fontWeight="700">Commission to BidMyBook $0</text>
        </g>
      </svg>
      <figcaption>An illustration with made-up numbers. Buyers you approve make their offers to you directly. BidMyBook does not run an auction.</figcaption>
    </figure>
  )
}

// ── PAGE HEADER ILLUSTRATIONS ──
function Stage({ i = 0, children }) {
  return <g className="pa-in" style={{ animationDelay: `${0.15 + i * 0.18}s` }}>{children}</g>
}

function SellArt() {
  const fields = [['Renewals a year', '$85,000', 70], ['Retention', '92%', 116], ['Clients', '310', 162], ['Your name', 'Your agency', 208]]
  return (
    <>
      <Stage>
        <rect x="6" y="28" width="178" height="244" rx="10" fill={PANEL} stroke={LINE} />
        <text x="22" y="52" className="art-tag">What you enter</text>
        {fields.map(([label, value, y]) => (
          <g key={label}>
            <text x="22" y={y + 4} fontSize="9.5" fill={DIM}>{label}</text>
            <rect x="22" y={y + 10} width="146" height="24" rx="4" fill="none" stroke={LINE} />
            <text x="31" y={y + 26.5} fontSize="12" fill={TEXT}>{value}</text>
          </g>
        ))}
      </Stage>
      <Stage i={1}>
        <path d="M194 150H230m-8-7 8 7-8 7" fill="none" stroke={G} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </Stage>
      <Stage i={2}>
        <rect x="242" y="14" width="192" height="272" rx="10" fill={PANEL} stroke="rgba(201,150,42,.55)" />
        <text x="260" y="40" className="art-tag" fill={G}>What buyers see</text>
        <text x="260" y="78" className="art-serif" fontSize="25" fill={G}>$85,000</text>
        <text x="260" y="95" fontSize="10.5" fill={DIM}>renewals a year</text>
        <line x1="260" y1="110" x2="416" y2="110" stroke={LINE} />
        <text x="260" y="138" className="art-serif" fontSize="19" fill={TEXT}>92%</text>
        <text x="260" y="154" fontSize="10.5" fill={DIM}>retention</text>
        <text x="346" y="138" className="art-serif" fontSize="19" fill={TEXT}>310</text>
        <text x="346" y="154" fontSize="10.5" fill={DIM}>clients</text>
        <line x1="260" y1="172" x2="416" y2="172" stroke={LINE} />
        <Lock x={260} y={190} color={G} />
        <text x="282" y="203" fontSize="11" fill={TEXT}>Name hidden</text>
        <rect x="260" y="220" width="112" height="9" rx="4.5" fill="rgba(255,255,255,.13)" />
        <rect x="260" y="238" width="76" height="9" rx="4.5" fill="rgba(255,255,255,.13)" />
        <rect x="260" y="256" width="132" height="9" rx="4.5" fill="rgba(255,255,255,.13)" />
      </Stage>
    </>
  )
}

function BuyersArt() {
  const chips = [['Ohio', 6, 62], ['Medicare Supplement', 76, 150], ['$50k+ renewals', 234, 124]]
  const rows = [
    ['Medicare Supplement · Ohio', '$85,000 renewals · 92% retention', '2.1×', 76, true],
    ['Medicare Advantage · Ohio', '$140,000 renewals · 89% retention', '1.9×', 148, false],
    ['Life + Medicare · Ohio', '$62,000 renewals · 94% retention', '1.8×', 220, false],
  ]
  return (
    <>
      <Stage>
        <text x="6" y="18" className="art-tag">Your alert</text>
        {chips.map(([label, x, w]) => (
          <g key={label}>
            <rect x={x} y="28" width={w} height="26" rx="13" fill="rgba(201,150,42,.1)" stroke="rgba(201,150,42,.6)" />
            <text x={x + w / 2} y="45.5" textAnchor="middle" fontSize="11.5" fill={G}>{label}</text>
          </g>
        ))}
      </Stage>
      {rows.map(([title, sub, mult, y, match], i) => (
        <Stage key={title} i={i + 1}>
          <rect x="6" y={y} width="428" height="60" rx="9" fill={PANEL} stroke={match ? G : LINE} strokeWidth={match ? 1.5 : 1} />
          <text x="24" y={y + 26} fontSize="13.5" fill={TEXT}>{title}</text>
          <text x="24" y={y + 44} fontSize="11" fill={DIM}>{sub}</text>
          <text x="416" y={y + 38} textAnchor="end" className="art-serif" fontSize="21" fill={match ? G : TEXT}>{mult}</text>
          {match && (
            <g>
              <rect x="256" y={y + 12} width="82" height="20" rx="10" fill={G} />
              <text x="297" y={y + 25.8} textAnchor="middle" fontSize="9.5" fill="#0a0a0a" fontWeight="700" style={{ letterSpacing: '1px' }}>NEW MATCH</text>
            </g>
          )}
        </Stage>
      ))}
    </>
  )
}

function ValuationArt() {
  const ticks = [['1.0×', 30], ['1.5×', 125], ['2.0×', 220], ['2.5×', 315], ['3.0×', 410]]
  return (
    <>
      <Stage>
        <text x="30" y="34" className="art-tag">Price as a multiple of yearly renewals</text>
        <line x1="30" y1="120" x2="410" y2="120" stroke="rgba(255,255,255,.3)" strokeWidth="1.5" />
        {ticks.map(([label, x]) => (
          <g key={label}>
            <line x1={x} y1="113" x2={x} y2="127" stroke="rgba(255,255,255,.4)" strokeWidth="1.5" />
            <text x={x} y="150" textAnchor="middle" fontSize="11.5" fill={DIM}>{label}</text>
          </g>
        ))}
      </Stage>
      <Stage i={1}>
        <rect x="125" y="106" width="190" height="28" rx="5" fill="rgba(201,150,42,.2)" stroke={G} />
        <text x="220" y="92" textAnchor="middle" fontSize="11.5" fill={G}>Typical range for Medicare books</text>
      </Stage>
      <Stage i={2}>
        <path d="M239 128V196" stroke={G} strokeWidth="1.5" strokeDasharray="3 4" />
        <circle cx="239" cy="120" r="8" fill={G} stroke="#0a0a0a" strokeWidth="2.5" className="pa-pulse" />
        <rect x="119" y="196" width="240" height="84" rx="10" fill={PANEL} stroke="rgba(201,150,42,.55)" />
        <text x="239" y="222" textAnchor="middle" fontSize="12" fill={DIM}>$85,000 in renewals × 2.1</text>
        <text x="239" y="259" textAnchor="middle" className="art-serif" fontSize="30" fill={G}>$178,500</text>
      </Stage>
    </>
  )
}

function PricingArt() {
  const rows = [['Listing fee, paid once', '$99', 92], ['Success fee', '$0', 132], ['Commission on your sale', '0%', 172]]
  return (
    <>
      <Stage>
        <path d="M96 10H344V274l-15.5 12-15.5-12-15.5 12-15.5-12-15.5 12-15.5-12-15.5 12-15.5-12-15.5 12-15.5-12-15.5 12-15.5-12-15.5 12-15.5-12-15.5 12L96 274Z" fill={PANEL} stroke={LINE} />
        <text x="118" y="42" className="art-tag">What a sale costs you</text>
        <line x1="118" y1="58" x2="322" y2="58" stroke={LINE} strokeDasharray="2 4" />
      </Stage>
      {rows.map(([label, amount, y], i) => (
        <Stage key={label} i={i + 1}>
          <text x="118" y={y} fontSize="12.5" fill={TEXT}>{label}</text>
          <text x="322" y={y} textAnchor="end" className="art-serif" fontSize="17" fill={TEXT}>{amount}</text>
        </Stage>
      ))}
      <Stage i={4}>
        <line x1="118" y1="196" x2="322" y2="196" stroke={LINE} strokeDasharray="2 4" />
        <text x="118" y="236" fontSize="12.5" fill={DIM}>You keep</text>
        <text x="322" y="242" textAnchor="end" className="art-serif" fontSize="34" fill={G}>100%</text>
      </Stage>
    </>
  )
}

function AboutArt() {
  return (
    <>
      <Stage i={1}>
        <path d="M128 150H184M256 150H312" stroke="rgba(201,150,42,.6)" strokeWidth="1.4" strokeDasharray="3 5" />
      </Stage>
      <Stage>
        <circle cx="76" cy="150" r="52" fill={PANEL} stroke={LINE} />
        <text x="76" y="147" textAnchor="middle" className="art-serif" fontSize="17" fill={TEXT}>Seller</text>
        <text x="76" y="165" textAnchor="middle" fontSize="9.5" fill={DIM}>licensed agent</text>
        <circle cx="364" cy="150" r="52" fill={PANEL} stroke={LINE} />
        <text x="364" y="147" textAnchor="middle" className="art-serif" fontSize="17" fill={TEXT}>Buyer</text>
        <text x="364" y="165" textAnchor="middle" fontSize="9.5" fill={DIM}>licensed agent</text>
      </Stage>
      <Stage i={2}>
        <rect x="184" y="88" width="72" height="124" rx="7" fill={PANEL} stroke={G} strokeWidth="1.5" />
        <text x="220" y="116" textAnchor="middle" className="art-serif" fontSize="17" fill={G}>NDA</text>
        <rect x="198" y="130" width="44" height="5" rx="2.5" fill="rgba(255,255,255,.16)" />
        <rect x="198" y="142" width="34" height="5" rx="2.5" fill="rgba(255,255,255,.16)" />
        <rect x="198" y="154" width="40" height="5" rx="2.5" fill="rgba(255,255,255,.16)" />
        <circle cx="220" cy="186" r="12" fill="rgba(201,150,42,.16)" stroke={G} />
        <Check x={214} y={186} />
        <text x="220" y="240" textAnchor="middle" fontSize="11" fill={DIM}>signed before any names</text>
        <text x="220" y="256" textAnchor="middle" fontSize="11" fill={DIM}>or documents are shared</text>
      </Stage>
    </>
  )
}

function StepsArt() {
  const steps = [['List', 'anonymously', 52], ['Introduce', 'NDA signed', 164], ['Agree', 'your terms', 276], ['Transfer', 'agent of record', 388]]
  return (
    <>
      <Stage>
        <path d="M52 130H388" stroke="rgba(201,150,42,.5)" strokeWidth="1.4" strokeDasharray="3 5" />
      </Stage>
      {steps.map(([title, sub, x], i) => (
        <Stage key={title} i={i + 1}>
          <circle cx={x} cy="130" r="27" fill={i === 3 ? G : PANEL} stroke={G} strokeWidth="1.6" />
          {i === 3
            ? <Check x={x - 8} y={131} color="#0a0a0a" w={2.4} />
            : <text x={x} y="137.5" textAnchor="middle" className="art-serif" fontSize="20" fill={G}>{i + 1}</text>}
          <text x={x} y="186" textAnchor="middle" className="art-serif" fontSize="16" fill={TEXT}>{title}</text>
          <text x={x} y="204" textAnchor="middle" fontSize="10.5" fill={DIM}>{sub}</text>
        </Stage>
      ))}
    </>
  )
}

function GuidesArt() {
  const items = ['Twelve months of statements', 'Retention, year by year', 'Carrier contracts', 'Agent-of-record rules', 'Transition plan']
  return (
    <>
      <Stage>
        <rect x="140" y="14" width="236" height="252" rx="9" fill="none" stroke={LINE} transform="rotate(5 258 140)" />
        <rect x="122" y="20" width="236" height="252" rx="9" fill="#101216" stroke={LINE} transform="rotate(2 240 146)" />
      </Stage>
      <Stage i={1}>
        <rect x="100" y="26" width="240" height="256" rx="9" fill={PANEL} stroke="rgba(201,150,42,.55)" />
        <text x="122" y="54" className="art-tag" fill={G}>Due diligence checklist</text>
        <line x1="122" y1="68" x2="318" y2="68" stroke={LINE} />
      </Stage>
      {items.map((label, i) => {
        const y = 86 + i * 38
        const done = i < 3
        return (
          <Stage key={label} i={i + 2}>
            <rect x="122" y={y} width="18" height="18" rx="4" fill={done ? 'rgba(201,150,42,.16)' : 'none'} stroke={done ? G : 'rgba(255,255,255,.3)'} />
            {done && <Check x={125.5} y={y + 9.5} w={1.7} />}
            <text x="150" y={y + 13.5} fontSize="12" fill={done ? TEXT : DIM}>{label}</text>
          </Stage>
        )
      })}
    </>
  )
}

function ReaderArt() {
  const results = [['Renewals a year', '$85,000', 34], ['Retention', '92%', 112], ['Largest carrier', '38% of book', 190]]
  return (
    <>
      <Stage>
        <rect x="6" y="20" width="184" height="260" rx="9" fill={PANEL} stroke={LINE} />
        <text x="22" y="46" className="art-tag">Commission statement</text>
        <line x1="22" y1="58" x2="174" y2="58" stroke={LINE} />
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={i}>
            <rect x="22" y={72 + i * 22} width={54 + (i % 3) * 12} height="7" rx="3.5" fill="rgba(255,255,255,.15)" />
            <rect x="106" y={72 + i * 22} width="24" height="7" rx="3.5" fill="rgba(255,255,255,.1)" />
            <rect x="142" y={72 + i * 22} width="32" height="7" rx="3.5" fill="rgba(201,150,42,.4)" />
          </g>
        ))}
        <g className="pa-scan">
          <rect x="10" y="62" width="176" height="20" fill="rgba(201,150,42,.13)" />
          <line x1="10" y1="82" x2="186" y2="82" stroke={G} strokeWidth="1.5" />
        </g>
      </Stage>
      <Stage i={1}>
        <path d="M200 150H232m-8-7 8 7-8 7" fill="none" stroke={G} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </Stage>
      {results.map(([label, value, y], i) => (
        <Stage key={label} i={i + 2}>
          <rect x="244" y={y} width="190" height="64" rx="9" fill={PANEL} stroke="rgba(201,150,42,.55)" />
          <text x="262" y={y + 24} fontSize="10.5" fill={DIM}>{label}</text>
          <text x="262" y={y + 49} className="art-serif" fontSize="21" fill={G}>{value}</text>
        </Stage>
      ))}
    </>
  )
}

const PAGE_ART = {
  sell: [SellArt, 'What you enter on the left; the anonymous listing buyers see on the right, with your name hidden.'],
  buyers: [BuyersArt, 'A buyer alert for Ohio Medicare Supplement books and three example listings, one marked as a new match.'],
  valuation: [ValuationArt, 'A scale of price multiples from 1.0 to 3.0 times yearly renewals, with the typical Medicare range of 1.5 to 2.5 shaded and an example at 2.1 times.'],
  pricing: [PricingArt, 'A receipt: listing fee $99 paid once, success fee $0, commission 0%, you keep 100%.'],
  about: [AboutArt, 'A seller and a buyer, both licensed agents, joined by a signed NDA.'],
  steps: [StepsArt, 'Four steps: list anonymously, introduce after an NDA, agree terms, transfer agent of record.'],
  guides: [GuidesArt, 'A due diligence checklist: statements, retention, carrier contracts, agent-of-record rules, transition plan.'],
  reader: [ReaderArt, 'A commission statement being read into three figures: renewals a year, retention and largest carrier.'],
}

export function PageArt({ name }) {
  const entry = PAGE_ART[name]
  if (!entry) return null
  const [Art, label] = entry
  return (
    <svg className="art page-art" viewBox="0 0 440 300" role="img" aria-label={label}>
      <Art />
    </svg>
  )
}

// ── PHOTO SLOTS ──
// Any image placed in src/photos with a slot name (see src/photos/README.md)
// is picked up at build time. A slot with no file renders nothing.
const FILES = import.meta.glob('../photos/*.{webp,avif,jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' })
const PHOTOS = {}
for (const [file, url] of Object.entries(FILES)) PHOTOS[file.split('/').pop().replace(/\.\w+$/, '')] = url

export function hasPhoto(name) { return Boolean(PHOTOS[name]) }

export function Photo({ name, className = '', eager = false }) {
  if (!PHOTOS[name]) return null
  return (
    <img
      className={`photo ${className}`} src={PHOTOS[name]} alt=""
      loading={eager ? 'eager' : 'lazy'} decoding="async" fetchpriority={eager ? 'high' : undefined}
    />
  )
}
