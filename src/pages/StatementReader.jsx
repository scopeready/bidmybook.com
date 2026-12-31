import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Seo, Faq, PageHero } from '../components/ui'
import { openStatementReader, savedCode, forgetCode } from '../lib/paidTool'
import { estimateValue, fmtMoney } from '../lib/valuation'
import { faqLd, breadcrumbLd } from '../lib/head'
import { CONTACT_EMAIL, PRICES, NOW } from '../lib/site'

// Filled in once a valid access code unlocks the engine.
let LINES, FIELDS, BOOK_HEAD, readFile, rowsOf, analyze, summarize, bookRow, month, ymd
const setEngine = (e) => { ({ LINES, FIELDS, BOOK_HEAD, readFile, rowsOf, analyze, summarize, bookRow, month, ymd } = e) }

const FAQS = [
  { q: 'How do I get access?', a: `It comes with Seller Pro ($${NOW.pro}, one time). After you pay, we email you an access code that works for a year.` },
  { q: 'Are my commission statements uploaded?', a: 'No. Your browser opens the files on your own computer. The site does not receive or store the files, client names, Medicare numbers or policy numbers.' },
  { q: 'Which files can it read?', a: 'Excel (.xlsx and .xls) and CSV files downloaded from a carrier site. It cannot read PDFs. Most carrier sites offer an Excel or CSV download next to the PDF.' },
  { q: 'How many months of statements do I need?', a: 'At least 13, so the tool can see how many clients stayed for a full year. 24 is better. Include January, because some carriers pay the whole year for new clients in that month.' },
  { q: 'What does the buyer see?', a: 'Only the file you decide to send. It lists each client by a reference number with the carrier, product, state, policy year and pay. It has no names, birth dates, Medicare numbers or policy numbers.' },
]
const GROUP = (l) => (['MAPD', 'D-SNP', 'C-SNP', 'I-SNP', 'PDP'].includes(l) ? 'ma' : l === 'Medigap' ? 'ms' : /life|expense|Annuity/i.test(l) ? 'life' : 'pnc')
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const mon = (p) => `${MON[p % 12]} ${Math.floor(p / 12)}`
const pct = (x) => `${Math.round(x * 100)}%`
const n = (x) => x.toLocaleString('en-US')
const XLSX_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

function save(name, data, type) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([data], { type }))
  a.download = name
  document.body.append(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 60000)
}

function sampleFiles() {
  let s = 7
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  return [['Desert Health (sample)', 'MAPD', 140, 28.92, .985], ['Mesa Mutual (sample)', 'Medicare Supplement', 45, 14.5, .99], ['Basin Property (sample)', 'Personal Auto', 80, 13.2, .988]].map(([carrier, product, count, pay, stay]) => {
    const g = [['Commission Month', 'Policy Number', 'Client Name', 'Carrier', 'Product', 'Type', 'Commission', 'Effective Date', 'State']]
    for (let i = 0; i < count; i++) {
      const start = `0${1 + Math.floor(rnd() * 9)}/01/${2019 + Math.floor(rnd() * 6)}`
      for (let m = 0; m < 14; m++) {
        if (m && rnd() > stay) break
        g.push([ymd(2025 * 12 + 9 + m), product.slice(0, 2).toUpperCase() + (1000 + i), `Sample client ${i + 1}`, carrier, product, 'Renewal', pay, start, 'NV'])
      }
    }
    return readFile(`${carrier} statements`, [{ name: 'Sheet1', grid: g }])
  })
}

function buildBook(files) {
  const rows = files.flatMap((f, i) => (f.book || !f.tables.length ? [] : rowsOf(f, i)))
  const a = rows.length ? analyze(rows) : { members: [], carriers: [], warn: [], dropped: 0 }
  return { ...a, ...summarize([...files.filter((f) => f.book).flatMap((f) => f.book), ...a.members]) }
}

function totals(book) {
  const lines = Object.entries(book.lines).filter(([l, s]) => s.active && l !== 'Not identified')
  const sum = (k) => lines.reduce((t, [, s]) => t + s[k], 0)
  const had = Object.values(book.lines).reduce((t, s) => t + s.had, 0), kept = Object.values(book.lines).reduce((t, s) => t + s.kept, 0)
  const now = book.members.filter((m) => m.now && m.line !== 'Not identified')
  const share = (key) => {
    const by = {}
    now.forEach((m) => { const k = m[key]; if (k) by[k] = (by[k] || 0) + m.year })
    return Object.entries(by).sort((x, y) => y[1] - x[1])
  }
  const year = sum('year'), carriers = share('carrier'), ret = had >= 20 ? kept / had : null
  const groups = {}
  lines.forEach(([l, s]) => { groups[GROUP(l)] = (groups[GROUP(l)] || 0) + s.year })
  const est = Object.entries(groups).map(([type, commissions]) => estimateValue({ type, commissions, retention: ret == null ? 0 : ret * 100, carriers: carriers.length })).filter(Boolean)
  const py = now.map((m) => m.py).filter((x) => x != null)
  return { lines, year, active: sum('active'), had, ret, carriers, states: share('state'), groups, years: py.length ? py.reduce((s, x) => s + x, 0) / py.length : null, low: est.reduce((s, e) => s + e.low, 0), high: est.reduce((s, e) => s + e.high, 0) }
}

function prefill(t) {
  const g = Object.entries(t.groups).sort((a, b) => b[1] - a[1]), only = g.length === 1
  const productType = only ? { ma: 'Medicare Advantage', ms: 'Medicare Supplement', life: 'Life Insurance Only', pnc: 'P&C / Multi-Line' }[g[0][0]]
    : t.groups.pnc ? 'P&C / Multi-Line' : t.groups.life ? 'Life + Medicare' : t.groups.ms / t.year < .05 ? 'Medicare Advantage' : 'Medicare Advantage + Supplement'
  const mix = (list) => list.map(([k, v]) => [k, Math.round((v / t.year) * 100)]).filter(([, p]) => p > 0).map(([k, p]) => `${p}% ${k}`).join(', ')
  const f = {
    productType, clients: String(t.active), commissions: String(Math.round(t.year)), carriers: String(t.carriers.length),
    carrierMix: mix(t.carriers), planMix: mix(t.lines.map(([l, s]) => [l, s.year]).sort((a, b) => b[1] - a[1])),
  }
  if (t.ret != null) f.retention = String(Math.round(t.ret * 100))
  if (t.years != null) f.yearsInForce = String(Math.max(1, Math.round(t.years)))
  if (t.states.length) f.states = t.states.map(([s]) => s).join(', ')
  return f
}

function checks(book, t, files) {
  const c = [], one = (x, a, b) => (x === 1 ? a : b)
  const bad = files.filter((f) => f.problem || (f.stats && (f.stats.noMonth || f.stats.noLine))).length
  if (bad) c.push([`${bad} ${one(bad, 'file needs', 'files need')} your help`, 'Some or all of its payments are not counted. See the notes under Files.'])
  book.carriers.filter((x) => !x.has12).forEach((x) => c.push([`${x.carrier}: ${x.span} ${one(x.span, 'month', 'months')} of statements`, 'That is not enough to see how many clients stayed for a year. Add older statements if you have them.']))
  book.carriers.filter((x) => x.gap && x.gap !== 12).forEach((x) => c.push([`${x.carrier}: clients kept is measured over ${x.gap} months`, 'The statement from exactly 12 months earlier is missing.']))
  if (t.carriers[0] && t.carriers[0][1] / t.year > .5) c.push([`${t.carriers[0][0]} is ${pct(t.carriers[0][1] / t.year)} of your renewal income`, 'Buyers pay less when one carrier is more than half of the book.'])
  const est = book.members.filter((m) => m.now && m.est).length
  if (est) c.push([`${n(est)} ${one(est, 'renewal is', 'renewals are')} estimated`, 'These clients were paid once for the year, or have no monthly renewal yet. We used the average for the same carrier and product.'])
  const un = book.members.filter((m) => m.now && m.line === 'Not identified').length
  if (un) c.push([`${n(un)} ${one(un, 'client has', 'clients have')} no product`, 'They are left out. Pick the line of business in the file settings.'])
  book.warn.forEach((w) => c.push([w.split(': ')[0], w.split(': ').slice(1).join(': ')]))
  if (book.dropped) c.push([`${n(book.dropped)} repeated ${one(book.dropped, 'payment', 'payments')} skipped`, 'The same payment was in more than one file, so it was counted once.'])
  if (book.members.some((m) => m.flag === 'No pay on new enrollments')) c.push(['Some clients are on plans that may pay $0 on new 2027 sales', 'Buyers will ask whether the renewals continue. Get the answer from the carrier in writing.'])
  return c
}

export default function StatementReader() {
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const unlock = async (c, quiet) => {
    setBusy(true); setError('')
    try {
      const engine = await openStatementReader(c.trim())
      if (engine) { setEngine(engine); setOpen(true) }
      else { forgetCode(); setError(quiet ? 'Your access code has ended. Email us if you need a new one.' : 'That code did not work. Check it against the email we sent you.') }
    } catch { setError('We could not check the code. Check your connection and try again.') }
    setBusy(false)
  }
  useEffect(() => { const c = savedCode(); if (c) { setCode(c); unlock(c, true) } }, [])

  return (
    <>
      <Seo
        title="Commission Statement Reader for Insurance Agents | BidMyBook"
        description="Turn carrier commission statements into the numbers a buyer asks for: active clients, renewal income and retention. Your files are never uploaded."
        jsonLd={[faqLd(FAQS), breadcrumbLd([['Home', '/'], ['Commission statement reader', '/statement-reader']])]}
      />
      <PageHero art="reader" tag="Included with Seller Pro" title={<>Your statements, turned into <em>buyer numbers.</em></>}>
        Pick your carrier commission statements. You get your client count, renewal income, retention and a price range. Your files stay on your computer.
      </PageHero>
      <section className="section cream-section" style={{ paddingTop: 20 }}>
        <div className="container">
          {open ? <Reader /> : (
            <div className="val-card sr-lock">
              <h2 className="sr-sub">Have an access code?</h2>
              <form onSubmit={(e) => { e.preventDefault(); if (code.trim()) unlock(code) }}>
                <div className="form-group">
                  <label htmlFor="sr-code">Access code</label>
                  <input id="sr-code" value={code} onChange={(e) => setCode(e.target.value)} autoComplete="off" autoCapitalize="characters" spellCheck="false" placeholder="XXXXX-XXXXX-XXXXX-XXXXX" />
                </div>
                <button className="btn btn-dark" type="submit" disabled={busy || !code.trim()}>{busy ? 'Checking…' : 'Open the reader'}</button>
                <p className="sr-status" role="status" aria-live="polite">{error}</p>
              </form>
              <h2 className="sr-sub">What you get</h2>
              <ul className="sr-list">
                <li><b>Numbers a buyer will ask for</b>Active clients, renewals a year and how many clients stayed, by product and carrier.</li>
                <li><b>A price range for your book</b>Worked out product by product from what your carriers actually paid.</li>
                <li><b>A file you can hand to a buyer</b>One row per client, with no names or Medicare numbers.</li>
                <li><b>Your listing, filled in</b>The totals go straight into the listing form.</li>
              </ul>
              <div className="sr-actions" style={{ marginTop: 24 }}>
                <Link to="/sell?plan=pro" className="btn btn-gold">Get Seller Pro, ${NOW.pro}</Link>
                <Link to="/valuation" className="btn btn-outline-dark">Use the free calculator</Link>
              </div>
              <p className="form-fine">You pay after we approve your listing. Then we email your access code, and you can correct the listing with the reader's figures before it goes live. Questions? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            </div>
          )}
        </div>
      </section>

      <section className="section white-section">
        <div className="text-center">
          <div className="section-tag">Statement reader questions</div>
          <h2 className="section-h2">What happens to your files.</h2>
        </div>
        <Faq items={FAQS} />
      </section>
    </>
  )
}

function Reader() {
  const files = useRef([]), input = useRef(null), navigate = useNavigate()
  const [book, setBook] = useState(null)
  const [over, setOver] = useState(false)
  const [msg, setMsg] = useState('')
  const [saved, setSaved] = useState('')
  const [sample, setSample] = useState(false)
  const refresh = () => setBook(buildBook(files.current))

  const add = async (list) => {
    if (!list.length) return
    if (sample) { files.current = []; setSample(false) }
    setMsg('Reading your files…'); setSaved('')
    let XLSX
    try { XLSX = await import('xlsx') } catch { setMsg('The reader did not load. Check your connection and try again.'); return }
    for (const f of list) {
      if (/\.pdf$/i.test(f.name)) { files.current.push({ name: f.name, tables: [], problem: 'PDFs cannot be read. Download the Excel or CSV version from the carrier site.' }); continue }
      try {
        const w = XLSX.read(await f.arrayBuffer(), { type: 'array', raw: /\.(csv|txt)$/i.test(f.name) })
        files.current.push(readFile(f.name, w.SheetNames.map((s) => ({ name: s, grid: XLSX.utils.sheet_to_json(w.Sheets[s], { header: 1, raw: true, defval: '' }) }))))
      } catch { files.current.push({ name: f.name, tables: [], problem: 'This file could not be opened. If it has a password, remove it and try again.' }) }
    }
    refresh(); setMsg('')
  }
  const loadSample = () => { files.current = sampleFiles(); setSample(true); setSaved(''); setMsg('This is a made-up book, so you can see how it works. Choose your own files to replace it.'); refresh() }
  const change = (f, fn) => { fn(); f.problem = ''; f.open = true; refresh() }

  const tag = sample ? 'SAMPLE_' : ''
  const saveBook = async () => {
    const XLSX = await import('xlsx')
    const ws = XLSX.utils.aoa_to_sheet([['MEMBER DATA: ONE ROW PER CLIENT, NO NAMES'], ['Made from commission statements by the BidMyBook statement reader.'], [], BOOK_HEAD, ...book.members.map(bookRow)])
    ws['!cols'] = [10, 20, 24, 8, 16, 10, 10, 12, 14, 14, 14, 26, 14, 10].map((wch) => ({ wch }))
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Member Data')
    save(`${tag}Book_File_No_Names.xlsx`, XLSX.write(wb, { type: 'array', bookType: 'xlsx' }), XLSX_TYPE)
    setSaved('Saved the book file. This is the one to send to a buyer.')
  }
  const saveKey = () => {
    const q = (v) => { let s = String(v ?? ''); if (/^[=+\-@\t]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"` }
    const rows = [['Ref', 'Carrier', 'Member ID or name on the statement'], ...book.members.filter((m) => m.key !== m.ref).map((m) => [m.ref, m.carrier, m.key])]
    save(`${tag}PRIVATE_Key_Do_Not_Send.csv`, '\ufeff' + rows.map((r) => r.map(q).join(',')).join('\r\n'), 'text/csv')
    setSaved('Saved your private key. Keep it. Do not send it to anyone.')
  }

  const t = book && totals(book), show = t && t.active > 0
  return (
          <div className="val-card">
            <div
              className={`sr-drop ${over ? 'over' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
              onDrop={(e) => { e.preventDefault(); setOver(false); add([...e.dataTransfer.files]) }}
            >
              <button type="button" className="btn btn-gold" onClick={() => input.current.click()}>Choose statements</button>
              <input ref={input} type="file" multiple hidden accept=".xlsx,.xls,.xlsm,.csv,.txt,.pdf" aria-label="Commission statement files" onChange={(e) => { const l = [...e.target.files]; e.target.value = ''; add(l) }} />
              <p>Excel or CSV files, from every carrier. 24 months is best. 13 is the least that can show how many clients stayed for a year.</p>
              <button type="button" className="sr-link" onClick={loadSample}>Try it with a made-up book</button>
            </div>
            <p className="sr-status" role="status" aria-live="polite">{msg}</p>

            {show && (
              <>
                <div className="val-result">
                  <div className="vr-label">Estimated price range</div>
                  <div className="vr-range">{fmtMoney(t.low)} to {fmtMoney(t.high)}</div>
                  <div className="vr-note">Uses the same published multiples as our valuation calculator, applied to each product. It is a guide, not an appraisal.</div>
                </div>
                <div className="sr-stats">
                  <div><span>Active clients</span><strong>{n(t.active)}</strong></div>
                  <div><span>Renewals a year</span><strong>{fmtMoney(t.year)}</strong></div>
                  <div><span>Kept over 12 months</span><strong>{t.ret == null ? 'Not shown' : pct(t.ret)}</strong></div>
                  <div><span>Carriers</span><strong>{t.carriers.length}</strong></div>
                </div>

                <h2 className="sr-sub">By product</h2>
                <div className="table-scroll" tabIndex={0} role="region" aria-label="Table, scroll sideways to see all columns">
                  <table className="val-table sr-table" style={{ marginTop: 0 }}>
                    <thead><tr><th>Product</th><th className="sr-num">Active</th><th className="sr-num">Kept</th><th className="sr-num">Renewals a year</th></tr></thead>
                    <tbody>{t.lines.map(([l, s]) => <tr key={l}><td>{l}</td><td className="sr-num">{n(s.active)}</td><td className="sr-num">{s.had >= 20 ? pct(s.ret) : 'Not shown'}</td><td className="sr-num">{fmtMoney(s.year)}</td></tr>)}</tbody>
                  </table>
                </div>

                <h2 className="sr-sub">Next step</h2>
                <div className="sr-actions">
                  {!sample && <button type="button" className="btn btn-gold" onClick={() => navigate('/sell', { state: { prefill: prefill(t) } })}>Use these totals in my listing</button>}
                  <button type="button" className="btn btn-dark" onClick={saveBook}>Save the book file</button>
                  <button type="button" className="btn btn-outline-dark" onClick={saveKey}>Save my private key</button>
                </div>
                <p className="sr-status" role="status" aria-live="polite">{saved}</p>
                <p className="form-fine">The book file has no names or Medicare numbers. Send it only to a buyer you have approved, after the NDA. The private key shows which client each number is, so keep it to yourself.</p>

                {checks(book, t, files.current).length > 0 && (
                  <>
                    <h2 className="sr-sub">Check these first</h2>
                    <ul className="sr-list">{checks(book, t, files.current).map(([a, b]) => <li key={a}><b>{a}</b>{b}</li>)}</ul>
                  </>
                )}
              </>
            )}

            {book && files.current.length > 0 && (
              <>
                <h2 className="sr-sub">Files</h2>
                {files.current.map((f, i) => <FileRow key={f.name + i} f={f} change={change} remove={() => { files.current.splice(i, 1); refresh() }} />)}
              </>
            )}
          </div>
  )
}

function FileRow({ f, change, remove }) {
  const st = f.stats || {}, ms = [...(f.months || [])].sort((a, b) => a - b), t = f.tables && f.tables[0]
  const info = f.problem || (f.book ? `${n(f.book.length)} clients from a saved book file`
    : `${n(st.rows || 0)} payments${ms.length ? `, ${mon(ms[0])}${ms.length > 1 ? ` to ${mon(ms[ms.length - 1])}` : ''}` : ''}${f.found && f.found.size ? `, ${[...f.found].join(', ')}` : ''}`)
  const uid = f.name.replace(/\W/g, '')
  const box = (label, control) => <div className="form-group" key={label}><label htmlFor={uid + label}>{label}</label>{React.cloneElement(control, { id: uid + label })}</div>
  return (
    <div className="sr-file">
      <div className="sr-file-top">
        <b>{f.name}</b><span className={f.problem ? 'sr-bad' : ''}>{info}</span>
        <button type="button" className="sr-link" onClick={remove} aria-label={`Remove ${f.name}`}>Remove</button>
      </div>
      {st.noMonth > 0 && <p className="sr-bad">{n(st.noMonth)} payments have no month. Open the settings and enter the month this statement pays.</p>}
      {st.noLine > 0 && <p className="sr-bad">{n(st.noLine)} payments have no clear product. Open the settings and pick the line of business.</p>}
      {t && (
        <details open={!!f.open} onToggle={(e) => { f.open = e.currentTarget.open }}>
          <summary>Settings for this file</summary>
          <div className="sr-fix">
            {box('Month, if the file has none', <input type="month" defaultValue={f.month == null ? '' : ymd(f.month)} onChange={(e) => { const v = e.target.value; change(f, () => { f.month = month(v) }) }} />)}
            {box('Carrier', <input defaultValue={f.carrier} placeholder="Read from the file" onBlur={(e) => { const v = e.target.value.trim(); if (v !== f.carrier) change(f, () => { f.carrier = v }) }} />)}
            {box('Line of business', <select value={f.line} onChange={(e) => { const v = e.target.value; change(f, () => { f.line = v }) }}><option value="">Read from the file</option>{LINES.map((l) => <option key={l}>{l}</option>)}</select>)}
            {['amount', 'member', 'name', 'period', 'stmt', 'type', 'product', 'contract', 'eff'].map((k) => box(`${FIELDS[k][0]} column`, (
              <select value={t.map[k]} onChange={(e) => { const v = +e.target.value; change(f, () => { t.map[k] = v }) }}>
                <option value={-1}>None</option>{t.head.map((h, i) => <option key={i} value={i}>{h || `Column ${i + 1}`}</option>)}
              </select>
            )))}
          </div>
        </details>
      )}
    </div>
  )
}
