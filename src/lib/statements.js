// Reads carrier commission statements in the browser. Nothing here makes a network call.
// The masked book file it produces is also read by the buyer-side Excel model, so keep BOOK_HEAD in step with it.
/* Statement reading and book math. Runs only in the browser. No network calls. */
const LINES = ['MAPD','D-SNP','C-SNP','I-SNP','PDP','Medigap','Personal home & auto','Small commercial P&C','Group benefits','ACA / individual health','Private dental / vision','Term life renewals','Whole / universal life','Final expense','Annuity trails'];
const FIELDS = {
  member: ['Member or policy ID', ['medicareid','medicare id','mbi','member hic','grpnbr','customer id','customer number','memberid#','member id','memberid','member number','medicare number','aarp member id / exchange id','seniorid','policy number','policynumber','policy no','policy #','policy','certificate','contract number','subscriber id','client id','client reference #','ref']],
  name: ['Client name', ['member name','grpname','customer name','senior name','insured name','insured','client name','client','policyholder','subscriber','name']],
  last: ['Last name', ['member last name','last name','senln']],
  first: ['First name', ['member first name','first name','senfn']],
  period: ['Month paid for', ['coverage period','payment period','billing month','txnduedt','commission month','commission period','period','coverage month','due date','month']],
  stmt: ['Statement date', ['statement date','commrundt','pay month','pay date','paid date','payment date','check date','transaction date','date']],
  amount: ['Commission amount', ['paidamount','payee amount','commission amount','commission','payment','amount','commission paid','comm amount','net commission','agent commission','paid','earned']],
  type: ['New or renewal', ['commission action','frstyrrnwl','commission type','transtype','sales event','type of payment','payment type name','transaction type','comm type','type','comment','description']],
  product: ['Product or line', ['plan type','plan group name','plan group','planname','plan name','product type','line of business','lob','product','prodcode','coverage','line','policy type','plan','blkbuscd']],
  contract: ['Contract or plan number', ['plan code','plan number','plan id','contract']],
  pbp: ['Plan part of the number', ['pbp']],
  carrier: ['Carrier', ['carrier','company','insurer','carrier name']],
  state: ['State', ['member state','home state','state','st']],
  eff: ['Policy start date', ['original effective date','effdate','effective date','seneffdate','issue date','policy effective date','start date','inception date']],
  term: ['End date', ['term date','termination date','cancel date']],
  premium: ['Premium', ['premium','annual premium','totalpremium','written premium']]
};
const norm = s => String(s ?? '').replace(/[\u00a0\s]+/g, ' ').trim();
const low = s => norm(s).toLowerCase();
function num(v) {
  if (typeof v === 'number') return isFinite(v) ? v : null;
  let s = norm(v); if (!s) return null;
  const neg = /^\(.*\)$/.test(s) || /^-|-$/.test(s) || /\$-/.test(s);
  s = s.replace(/[()$,\s-]/g, ''); if (!/^\d*\.?\d+$/.test(s)) return null;
  return neg ? -parseFloat(s) : parseFloat(s);
}
const MON = {jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
function month(v) { /* -> months since year 0, or null */
  if (v == null || v === '') return null;
  const mk = (y, m) => (y >= 2000 && y <= 2060 && m >= 1 && m <= 12) ? y * 12 + m - 1 : null;
  if (v instanceof Date) return mk(v.getUTCFullYear(), v.getUTCMonth() + 1);
  const s = norm(v); let m;
  if (/^\d{6}$/.test(s)) return mk(+s.slice(0, 4), +s.slice(4));
  if (/^\d{8}$/.test(s) && +s.slice(0, 4) > 1999) return mk(+s.slice(0, 4), +s.slice(4, 6));
  if (/^\d{5}(\.\d+)?$/.test(s)) { const d = new Date(Date.UTC(1899, 11, 30) + parseFloat(s) * 864e5); return mk(d.getUTCFullYear(), d.getUTCMonth() + 1); }
  if ((m = s.match(/^(\d{4})[-/](\d{1,2})/))) return mk(+m[1], +m[2]);
  if ((m = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{2,4})/))) return mk(+m[3] < 100 ? 2000 + +m[3] : +m[3], +m[1]);
  if ((m = s.match(/^(\d{1,2})[-/](\d{4})$/))) return mk(+m[2], +m[1]);
  if ((m = s.match(/([a-z]{3})[a-z]*\.?[ ,-]*(?:\d{1,2}[ ,]+)?(\d{4}|\d{2})$/i)) && MON[m[1].toLowerCase()]) return mk(+m[2] < 100 ? 2000 + +m[2] : +m[2], MON[m[1].toLowerCase()]);
  return null;
}
const ymd = p => p == null ? '' : `${Math.floor(p / 12)}-${String(p % 12 + 1).padStart(2, '0')}`;
function fileMonth(n) {
  let m;
  if ((m = n.match(/(20\d\d)[-_](\d\d)[-_]\d\d/))) return month(`${m[1]}-${m[2]}-01`);
  if ((m = n.match(/(?:^|[_ -])(\d\d)[-_](\d\d)[-_](20\d\d)/))) return month(`${m[3]}-${m[1]}-01`);
  if ((m = n.match(/(?:^|[_ -])(\d\d)(\d\d)(20\d\d)(?=[_. -])/)) && +m[1] < 13) return month(`${m[3]}-${m[1]}-01`);
  if ((m = n.match(/([A-Za-z]{3,9})_(\d\d)(\d{4})(?=[_.])/)) && MON[m[1].slice(0, 3).toLowerCase()]) return month(`${m[3]}-${m[2]}-01`);
  if ((m = n.match(/([A-Za-z]{3,9})_(\d\d)(\d\d)(\d\d)(?=[_.])/)) && MON[m[1].slice(0, 3).toLowerCase()]) return month(`20${m[4]}-${m[2]}-01`);
  if ((m = n.match(/([A-Za-z]{3})[a-z]*[-_ ]?(20\d\d)/)) && MON[m[1].toLowerCase()]) return month(`${m[2]}-${MON[m[1].toLowerCase()]}-01`);
  return null;
}
function lineOf(t, contract) {
  const s = ` ${low(t)} `, c = norm(contract).toUpperCase();
  const exact = LINES.find(l => l.toLowerCase() === low(t)); if (exact) return exact;
  if (/med ?-?sup|supplement|medigap/.test(s)) return 'Medigap';
  if (/d-?snp|dual/.test(s)) return 'D-SNP';
  if (/c-?snp|chronic/.test(s)) return 'C-SNP';
  if (/i-?e?-?snp|institution/.test(s)) return 'I-SNP';
  if (/part ?d|\bpdp\b|prescription drug|silverscript|value script/.test(s) || /^S\d{4}/.test(c)) return 'PDP';
  if (/\bmapd?\b|advantage|\bhmo\b|\bppo\b|gold plus|\bmer\b|\bmep\b/.test(s) || /^[HR]\d{4}/.test(c)) return 'MAPD';
  if (/annuit/.test(s)) return 'Annuity trails';
  if (/final expense|burial/.test(s)) return 'Final expense';
  if (/\bterm\b/.test(s)) return 'Term life renewals';
  if (/whole life|universal|\bi?ul\b|\bwl\b|\blife\b/.test(s)) return 'Whole / universal life';
  if (/dental|vision|\bdvh\b/.test(s)) return 'Private dental / vision';
  if (/group|employee benefit|small employer/.test(s)) return 'Group benefits';
  if (/\baca\b|marketplace|exchange|individual health|\bifp\b/.test(s)) return 'ACA / individual health';
  if (/commercial|\bbop\b|general liab|workers|\bgl\b/.test(s)) return 'Small commercial P&C';
  if (/auto|home|renters|umbrella|dwelling|personal/.test(s)) return 'Personal home & auto';
  return null;
}
const CARRIERS = [[/humana|^s5884|^h5216|^h6622|^h5619|^h0028|^h7617/i,'Humana'],[/united|uhc|aarp|^h0609|^h1889|^s5921|^h2001/i,'UnitedHealthcare'],[/aetna|silverscript|cvs|^h5521/i,'Aetna'],[/wellcare|centene/i,'Wellcare'],[/alignment|^h5296|^h9686/i,'Alignment'],[/\bscan\b/i,'SCAN'],[/healthspring|cigna/i,'HealthSpring'],[/anthem|elevance/i,'Anthem'],[/champion/i,'Champion'],[/select ?health/i,'SelectHealth'],[/mutual of omaha/i,'Mutual of Omaha']];
const carrierOf = t => { const s = norm(t); for (const [r, n] of CARRIERS) if (r.test(s)) return n; return null; };

function findHeader(grid) {
  let best = null;
  const all = new Set(Object.values(FIELDS).flatMap(f => f[1]));
  grid.slice(0, 40).forEach((r, i) => { const n = r.filter(c => all.has(low(c))).length; if (n >= 3 && (!best || n > best.n)) best = {i, n}; });
  return best;
}
function autoMap(head, body) { /* first name on the list whose column holds something */
  const h = head.map(low), map = {};
  for (const [f, [, names]] of Object.entries(FIELDS)) { map[f] = -1; for (const n of names) { const k = h.indexOf(n); if (k >= 0 && body.slice(0, 60).some(r => norm(r[k]))) { map[f] = k; break; } } }
  return map;
}
/* sheets: [{name, grid}] -> file record */
function readFile(name, sheets) {
  const f = {name, tables: [], month: fileMonth(name), line: '', carrier: '', problem: ''};
  for (const s of sheets) {
    if (s.name === 'Member Data' && low(s.grid[3]?.[0]) === 'ref') return {name, book: readBook(s.grid)};
    if (/^(activity|hra|bonus)/i.test(s.name)) continue; /* one-time bonus sheets */
    const h = findHeader(s.grid); if (!h) continue;
    const head = s.grid[h.i].map(norm), body = s.grid.slice(h.i + 1).filter(r => r.some(c => norm(c)));
    const map = autoMap(head, body);
    /* an amount column that is empty or text is the wrong one: try the next name on the list */
    if (map.amount >= 0) { const hl = head.map(low); for (const n of FIELDS.amount[1]) { const k = hl.indexOf(n); if (k >= 0 && body.slice(0, 40).some(r => num(r[k]) != null)) { map.amount = k; break; } } }
    /* a period column with no readable months is dropped */
    for (const k of ['period', 'stmt']) if (map[k] >= 0 && !body.slice(0, 40).some(r => month(r[map[k]]) != null)) map[k] = -1;
    f.tables.push({sheet: s.name, head, body, map, title: s.grid.slice(0, h.i).flat().map(norm).join(' ')});
  }
  if (!f.tables.length) f.problem = 'No commission table found in this file.';
  return f;
}
function rowsOf(f, fi) {
  const out = []; f.stats = {rows: 0, noMonth: 0, noLine: 0, zero: 0, noMember: 0}; f.months = new Set(); f.found = new Set();
  for (const t of f.tables || []) {
    const m = t.map, g = (r, k) => m[k] >= 0 ? r[m[k]] : '';
    if (m.amount < 0) { f.problem = 'Pick the commission amount column.'; continue; }
    for (const r of t.body) {
      const amount = num(g(r, 'amount')); if (amount == null) continue;
      let id = norm(g(r, 'member')); const nm = norm(g(r, 'name')) || [norm(g(r, 'last')), norm(g(r, 'first'))].filter(Boolean).join(', ');
      if (/\*/.test(id)) id = nm ? '' : id;
      if (!id && !nm) { continue; }
      if (/^(sub)?total|^grand/i.test(id || nm)) continue;
      f.stats.rows++;
      const contract = [norm(g(r, 'contract')), norm(g(r, 'pbp'))].filter(Boolean).join('-').replace(/_/g, '-');
      const ptxt = norm(g(r, 'product'));
      const line = f.line || lineOf(ptxt, contract);
      const carrier = f.carrier || carrierOf(g(r, 'carrier')) || norm(g(r, 'carrier')) || carrierOf(ptxt) || carrierOf(contract) || carrierOf(t.title) || carrierOf(f.name) || (t.head.includes('Legacy Member ID') ? 'Aetna' : t.head.includes('CommRunDt') ? 'Humana' : /AARP/.test(t.head.join()) ? 'UnitedHealthcare' : '') || 'Unnamed carrier';
      const p = month(g(r, 'period')) ?? month(g(r, 'stmt')) ?? f.month;
      if (p == null) { f.stats.noMonth++; continue; }
      if (!line) f.stats.noLine++;
      if (!amount) { f.stats.zero++; }
      if (/\bhra\b/i.test(norm(g(r, 'type')))) continue; /* health-assessment bonus, not commission */
      const tt = low([g(r, 'type'), m.type >= 0 ? '' : ptxt].join(' '));
      let type = 'renewal';
      if (amount < 0 || /charge ?back|disenroll|recoup|reversal/.test(tt)) type = 'chargeback';
      else if (/renew|^r$|trail/.test(tt)) type = 'renewal';
      else if (/initial|first|\bnew\b|iccom|rescom|^f$|2nd half|true ?up/.test(tt)) type = 'first';
      f.months.add(p); f.found.add(carrier);
      out.push({f: fi, carrier, line: line || 'Not identified', id: low(id), nm: low(nm), key: '', plan: contract, state: norm(g(r, 'state')).toUpperCase().slice(0, 2), p, type, amount, eff: month(g(r, 'eff')), term: month(g(r, 'term')), premium: num(g(r, 'premium'))});
    }
  }
  if (!f.stats.rows && !f.problem) f.problem = 'No payment rows could be read.';
  return out;
}
/* the same statement uploaded twice, or two exports that overlap, is counted once */
function dedupe(rows) {
  const by = new Map(), out = [];
  rows.forEach(r => { const k = [r.carrier, r.id || r.nm, r.p, r.type, r.amount.toFixed(2), r.plan].join('|'); if (!by.has(k)) by.set(k, new Map()); const m = by.get(k); if (!m.has(r.f)) m.set(r.f, []); m.get(r.f).push(r); });
  let dropped = 0;
  for (const m of by.values()) { const best = [...m.values()].sort((a, b) => b.length - a.length)[0]; out.push(...best); for (const a of m.values()) if (a !== best) dropped += a.length; }
  return {rows: out, dropped};
}
/* Humana 2027 Producer Partnership Plan, pages 19-30: AZ, CA, NV and UT only */
const NOPAY = {'H5216-281':'NV','H6622-056':'NV','H7617-070':'NV*','H0028-074':'AZ','H5216-265':'AZ','H5216-371':'AZ','H2463-001':'AZ*','H4461-056':'AZ*','H7617-051':'AZ*','H5619-016':'CA','H5619-021':'CA','H5525-074':'CA*','H5216-471':'UT','H5216-048':'UT','H5216-430':'UT*','H7617-016':'UT*','H7617-025':'UT*'};
const PAY = {ok: 'Not checked yet', nopay: 'No pay on new enrollments', check: 'Check plan number'};
function payFlag(m) {
  if (m.line === 'PDP') return PAY.nopay;
  if (m.carrier !== 'Humana' || !['MAPD','D-SNP','C-SNP','I-SNP'].includes(m.line)) return PAY.ok;
  const x = m.plan.toUpperCase().match(/([HRS]\d{4})-?(\d{3})?/); if (!x) return PAY.check;
  if (x[2]) return NOPAY[`${x[1]}-${x[2]}`] ? PAY.nopay : PAY.ok;
  return Object.keys(NOPAY).some(k => k.startsWith(x[1])) ? PAY.check : PAY.ok;
}
const med = a => { const b = [...a].sort((x, y) => x - y); return b.length ? (b.length % 2 ? b[(b.length - 1) / 2] : (b[b.length / 2 - 1] + b[b.length / 2]) / 2) : 0; };
function analyze(raw) {
  const {rows, dropped} = dedupe(raw), groups = new Map(), members = [], warn = [];
  /* join rows that carry an ID to rows that carry only a name */
  const nameToId = new Map(); rows.forEach(r => { if (r.id && r.nm) nameToId.set(r.carrier + r.nm, r.id); });
  /* carriers sometimes change ID formats: two IDs with one name are one client if they never share a file */
  const same = new Map(), ids = new Map();
  rows.forEach(r => { if (!r.id || !r.nm) return; const k = r.carrier + '|' + r.nm; if (!ids.has(k)) ids.set(k, new Map()); const m = ids.get(k); if (!m.has(r.id)) m.set(r.id, new Set()); m.get(r.id).add(r.f); });
  for (const [k, m] of ids) { if (m.size < 2) continue; const c = k.split('|')[0], L = [...m]; const used = new Set(); if (L.every(([, f]) => [...f].every(x => !used.has(x) && used.add(x)))) L.slice(1).forEach(([id]) => same.set(c + id, L[0][0])); }
  rows.forEach(r => { if (same.has(r.carrier + r.id)) r.id = same.get(r.carrier + r.id); });
  rows.forEach(r => { r.key = r.id || nameToId.get(r.carrier + r.nm) || r.nm; const g = r.carrier; if (!groups.has(g)) groups.set(g, []); groups.get(g).push(r); });
  const carriers = [];
  for (const [carrier, rs] of groups) {
    const paid = rs.filter(r => r.amount > 0), cnt = new Map(); paid.forEach(r => cnt.set(r.p, (cnt.get(r.p) || 0) + 1));
    if (!paid.length) { warn.push(`${carrier}: every amount is $0.00. This looks like a report, not a pay statement.`); continue; }
    const seq = [...cnt].sort((a, b) => a[0] - b[0]);
    /* a month far smaller than the months around it is only partly loaded; a book that simply grew is not */
    const full = seq.filter(([, n], i) => { const near = [seq[i - 1], seq[i + 1]].filter(Boolean).map(x => x[1]); return !near.length || n >= .35 * Math.min(...near); }).map(([p]) => p), asOf = full[full.length - 1];
    const mm = new Map(); rs.forEach(r => { if (!mm.has(r.key)) mm.set(r.key, []); mm.get(r.key).push(r); });
    const span = full.length;
    const per = [...mm.values()].map(a => new Set(a.filter(r => r.amount > 0 && r.type === 'renewal' && r.p > asOf - 12).map(r => r.p)).size).filter(Boolean);
    const monthly = span < 4 ? !rs.some(r => /P&C|home|life|Annuity|expense/i.test(r.line)) : med(per) >= Math.min(4, span / 2);
    const gap = monthly ? [12, 13, 11].find(g => full.includes(asOf - g)) : full[0] <= asOf - 23 ? 12 : undefined, has12 = gap != null;
    for (const [key, a] of mm) {
      a.sort((x, y) => x.p - y.p);
      const known = a.filter(r => r.p <= asOf), last = known[known.length - 1] || a[0], L = [...a].reverse().find(r => r.line !== 'Not identified') || last;
      const ren = new Map(), fy = new Map(), pay = new Map(); a.forEach(r => { if (r.type === 'renewal' && r.amount > 0) { if (!pay.has(r.p)) pay.set(r.p, []); pay.get(r.p).push(r.amount); } if (r.type === 'renewal' || (r.type === 'chargeback' && ren.has(r.p))) ren.set(r.p, (ren.get(r.p) || 0) + r.amount); else if (r.type === 'first') fy.set(r.p, (fy.get(r.p) || 0) + r.amount); });
      const back = a.filter(r => r.type === 'chargeback'), term = a.map(r => r.term).filter(x => x != null).pop();
      const active = P => {
        if (term != null && term < P && !(ren.get(P) > 0)) return false;
        if (!monthly) { for (let q = P - 11; q <= P; q++) if ((ren.get(q) || 0) + (fy.get(q) || 0) > 0) return true; return false; }
        if (ren.get(P) > 0.005) return true;
        const y = Math.floor(P / 12) * 12; let s = 0, any = false;
        for (const [q, v] of fy) if (q >= y && q <= P) { s += v; any = true; }
        back.forEach(r => { if (r.p >= y && r.p <= P) s += r.amount; });
        const latest = Math.max(...[...fy.keys()].filter(q => q <= P), -1), rn = Math.max(...[...ren.keys()].filter(q => q <= P), -1);
        return any && s > 0.005 && rn <= latest;
      };
      /* the same payment twice in one month is a repeat, not a higher rate */
      const rate = p => { const v = pay.get(p) || []; return v.length > 1 && v.every(x => Math.abs(x - v[0]) < .011) ? v[0] : ren.get(p); };
      const now = active(asOf), then = has12 ? active(asOf - gap) : null;
      const rp = [...ren].filter(([p, v]) => p <= asOf && v > 0).sort((x, y) => y[0] - x[0]);
      const year = monthly ? med(rp.slice(0, 3).map(x => rate(x[0]))) * 12 : rp.filter(([p]) => p > asOf - 12).reduce((s, x) => s + x[1], 0);
      const t12 = r => r.p > asOf - 12 && r.p <= asOf;
      const eff = Math.min(...a.map(r => r.eff).filter(x => x != null));
      members.push({key, carrier, line: L.line, plan: last.plan || L.plan, state: last.state, eff: isFinite(eff) ? eff : null, now, then, year, est: false,
        first: a.filter(r => r.type === 'first' && t12(r)).reduce((s, r) => s + r.amount, 0), back: a.filter(r => r.amount < 0 && t12(r)).reduce((s, r) => s + r.amount, 0), asOf, paid12: a.filter(t12).reduce((s, r) => s + r.amount, 0)});
    }
    carriers.push({carrier, asOf, span, has12, gap, monthly, first: full[0]});
  }
  /* a catch-up payment for several months at once is not the monthly rate */
  const cap = l => l === 'PDP' ? 5.5 * 12 : ['MAPD','D-SNP','C-SNP','I-SNP'].includes(l) ? 37.6 * 12 : Infinity;
  members.forEach(m => { if (m.year > cap(m.line)) m.year = 0; });
  /* members still in their first year have no renewal yet: use the average for the same carrier and line */
  members.forEach(m => { if (m.now && !m.year) { const p = members.filter(x => x.now && x.year && !x.est && x.line === m.line); const q = p.filter(x => x.carrier === m.carrier); const s = q.length ? q : p; if (s.length) { m.year = s.reduce((t, x) => t + x.year, 0) / s.length; m.est = true; } else m.est = true; } m.flag = payFlag(m); m.py = m.eff == null ? null : Math.floor((m.asOf - m.eff) / 12) + 1; });
  members.sort((a, b) => a.line.localeCompare(b.line) || a.carrier.localeCompare(b.carrier) || (a.key < b.key ? -1 : 1));
  members.forEach((m, i) => m.ref = 'M' + String(i + 1).padStart(4, '0'));
  return {...summarize(members), carriers, warn, dropped};
}
function summarize(members) {
  const lines = {};
  for (const l of [...LINES, 'Not identified']) {
    const a = members.filter(m => m.line === l); if (!a.length) continue;
    const now = a.filter(m => m.now), then = a.filter(m => m.then), kept = then.filter(m => m.now), year = now.reduce((s, m) => s + m.year, 0);
    const by = {}; now.forEach(m => by[m.carrier] = (by[m.carrier] || 0) + m.year);
    const py = now.map(m => m.py).filter(x => x != null);
    lines[l] = {active: now.length, had: then.length, kept: kept.length, ret: then.length ? kept.length / then.length : null, year, each: now.length ? year / now.length : 0, est: now.filter(m => m.est).length, first: a.reduce((s, m) => s + m.first, 0), back: a.reduce((s, m) => s + m.back, 0), top: year ? Math.max(...Object.values(by), 0) / year : 0, py: py.length ? py.reduce((s, x) => s + x, 0) / py.length : null};
  }
  return {members, lines};
}
/* the masked file this tool saves can be read back in */
function readBook(grid) {
  return grid.slice(4).filter(r => norm(r[0]) && low(r[0]) !== 'example').map(r => ({ref: norm(r[0]), key: norm(r[0]), carrier: norm(r[1]), line: LINES.includes(norm(r[2])) ? norm(r[2]) : 'Not identified', state: norm(r[3]), plan: norm(r[4]), py: num(r[5]), now: low(r[6]) === 'y', then: low(r[7]) === 'y' ? true : low(r[7]) === 'n' ? false : null, year: num(r[8]) || 0, first: num(r[9]) || 0, back: num(r[10]) || 0, flag: norm(r[11]) || PAY.ok, est: low(r[12]) === 'y', asOf: month(r[13])}));
}
const bookRow = m => [m.ref, m.carrier, m.line, m.state, m.plan, m.py ?? '', m.now ? 'Y' : 'N', m.then == null ? '' : m.then ? 'Y' : 'N', Math.round(m.year * 100) / 100, Math.round(m.first * 100) / 100, Math.round(m.back * 100) / 100, m.flag, m.est ? 'Y' : 'N', ymd(m.asOf)];
const BOOK_HEAD = ['Ref','Carrier','Line','State','Plan number','Policy year','Active now','Active 12 months ago','Yearly renewal','First-year pay, last 12 mo','Chargebacks, last 12 mo','2027 pay on new sales','Renewal is an estimate','As of'];

export { LINES, FIELDS, PAY, BOOK_HEAD, readFile, rowsOf, analyze, summarize, bookRow, month, ymd }
