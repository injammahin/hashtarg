import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, LabelList, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Icon from '../components/Icon'
import { useContent } from '../content/content'
import { db, fmtTime } from '../booking/store'
import { ST, Badge, short } from './Bookings'
import { ask } from './Confirm'

const AMB = 'var(--c1)', C4 = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)'], DAY = 864e5
const HUE = { pending: C4[0], confirmed: C4[2], completed: C4[1], cancelled: 'var(--c0)' } // colour follows the status everywhere
const tick = { fontSize: 13, fill: 'var(--mut)' }
const Tip = ({ active, payload, label, unit = 'requests' }) => active && payload?.length ? <div className="tip"><small>{payload[0].payload.full || label || payload[0].name}</small><b>{payload[0].value} {unit}</b></div> : null
const Card = ({ t, sub, k = 0, className = '', children }) => <motion.section className={`panel card2 ${className}`} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .08 * k, ease: [.16, 1, .3, 1] }}><header><h2>{t}</h2>{sub && <p>{sub}</p>}</header>{children}</motion.section>

function Donut({ data, unit, anim, center }) {
  const total = data.reduce((a, d) => a + d.v, 0)
  return <div className="donut"><div><ResponsiveContainer width="100%" height={210}><PieChart>
    <Pie data={total ? data.filter(d => d.v) : [{ n: 'None', v: 1, c: 'var(--grid)' }]} dataKey="v" nameKey="n" innerRadius={68} outerRadius={96} paddingAngle={total ? 2 : 0} cornerRadius={3} startAngle={90} endAngle={-270} stroke="none" isAnimationActive={anim} animationBegin={250} animationDuration={1300}>{(total ? data.filter(d => d.v) : [{ c: 'var(--grid)', n: 0 }]).map(d => <Cell key={d.n} fill={d.c} />)}</Pie>
    {total > 0 && <Tooltip content={<Tip unit={unit} />} />}</PieChart></ResponsiveContainer><p><b>{total}</b>{center}</p></div>
    <ul>{data.map(d => <li key={d.n}><i style={{ background: d.c }} />{d.n}<b>{d.v}</b><small>{total ? Math.round(d.v / total * 100) : 0}%</small></li>)}</ul></div>
}

export default function Dashboard({ list, quotes = [], open, go }) {
  const { work, services, reviews, posts } = useContent(), [days, setDays] = useState(30), anim = !useReducedMotion()
  const d = useMemo(() => {
    const now = Date.now(), end = new Date().setHours(24, 0, 0, 0), from = end - days * DAY, step = days > 100 ? 28 : days > 60 ? 7 : 3, n = Math.ceil(days / step)
    const inR = (b, a, z) => { const t = +new Date(b.created); return t >= a && t < z }
    const cur = list.filter(b => inR(b, from, end)), prev = list.filter(b => inR(b, from - days * DAY, from))
    const bins = Array.from({ length: n }, (_, i) => { const a = end - (n - i) * step * DAY, z = a + step * DAY, l = cur.filter(b => inR(b, a, z)), f = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
      return { l: f(a), full: step > 1 ? `${f(a)} to ${f(z - 1)}` : f(a), v: l.length, ok: l.filter(b => b.status === 'confirmed' || b.status === 'completed').length, cl: new Set(l.map(b => b.email)).size } })
    const good = l => l.length ? Math.round(l.filter(b => b.status === 'confirmed' || b.status === 'completed').length / l.length * 100) : 0
    const up = list.filter(b => +new Date(b.start) > now && b.status !== 'cancelled').sort((a, b) => a.start < b.start ? -1 : 1)
    const heat = [1, 2, 3, 4, 5, 6, 0].map(w => [[0, 12], [12, 15], [15, 18], [18, 24]].map(([a, z]) => cur.filter(b => { const t = new Date(b.start), h = t.getHours(); return t.getDay() === w && h >= a && h < z }).length))
    return { cur, prev, bins, up, heat, hot: Math.max(1, ...heat.flat()), rate: [good(cur), good(prev)], cl: [new Set(cur.map(b => b.email)).size, new Set(prev.map(b => b.email)).size], next: Array.from({ length: 7 }, (_, i) => ({ l: i, v: up.filter(b => { const t = +new Date(b.start), a = new Date().setHours(0, 0, 0, 0) + i * DAY; return t >= a && t < a + DAY }).length })) }
  }, [list, days])
  const sample = list.some(b => b.sample), diff = (a, b, s = '') => a - b === 0 ? 'No change from the previous period' : `${a > b ? '+' : ''}${a - b}${s} from the previous period`
  const demand = services.map(s => ({ n: s.cat, v: d.cur.filter(b => b.services.includes(s.cat)).length })).sort((a, b) => b.v - a.v)
  const kpis = [['Consultation requests', d.cur.length, diff(d.cur.length, d.prev.length), 'v', d.bins], ['Confirmation rate', d.rate[0] + '%', diff(...d.rate, ' points'), 'ok', d.bins], ['Individual clients', d.cl[0], diff(...d.cl), 'cl', d.bins], ['Upcoming consultations', d.up.length, `${d.next.reduce((a, x) => a + x.v, 0)} in the next 7 days`, 'v', d.next]]
  const pend = list.filter(b => b.status === 'pending').length, enq = quotes.filter(q => q.kind === 'enquiry'), quo = quotes.filter(q => q.kind !== 'enquiry')
  // Totals of what is stored now, each linked to the page where it is managed.
  const sum = [['quotes', 'Quotation requests', quo.length, `${quo.filter(q => q.status === 'new').length} awaiting a reply`, 'brief'], ['quotes', 'Enquiries', enq.length, `${enq.filter(q => q.status === 'new').length} awaiting a reply`, 'mail'],
    ['bookings', 'Bookings', list.length, `${pend} awaiting confirmation`, 'call'], ['services', 'Services', services.filter(s => !s.own).length, (o => o ? `And ${o} separate ${o === 1 ? 'service' : 'services'}` : 'Each with its own page')(services.filter(s => s.own).length), 'build'], ['portfolio', 'Projects', work.length, `${reviews.length} client reviews`, 'image'], ['blog', 'Articles', (posts || []).length, 'Published on the blog', 'doc']]

  return <div className="dash">
    <div className="osum">{sum.map(([k, l, v, s, i], n) => <motion.button key={l} type="button" onClick={() => go(k)} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, delay: .04 * n, ease: [.16, 1, .3, 1] }}><span className="tile"><Icon n={i} s={20} /></span><span><small>{l}</small><b>{v}</b><em>{s}</em></span><Icon n="arrow" s={16} /></motion.button>)}</div>
    <div className="top"><div><h2>Consultation activity</h2><p>{pend ? <>{pend} {pend === 1 ? 'request is' : 'requests are'} awaiting confirmation. <button onClick={() => go('bookings')}>Review requests</button></> : 'No requests are awaiting confirmation.'}</p></div>
      <div className="seg" role="group" aria-label="Period">{[[30, '30 days'], [90, '90 days'], [364, '12 months']].map(([n, l]) => <button key={n} aria-pressed={days === n} onClick={() => setDays(n)}>{l}</button>)}</div></div>
    {sample ? <p className="note">The dashboard includes sample bookings for demonstration. <button onClick={async () => await ask({ title: 'Remove the sample data?', text: 'All sample bookings will be deleted. Real bookings are kept.', yes: 'Remove' }) && db.removeSamples()}>Remove sample data</button></p>
      : !list.length && <p className="note">There are no bookings yet, so the charts are empty. <button onClick={() => db.addSamples(services.map(s => s.cat))}>Add sample data to preview them</button></p>}
    <div className="kpis">{kpis.map(([l, v, s, key, data], k) => <Card key={l} t={l} k={k}><div className="kv"><b>{v}</b><div className="spark" aria-hidden="true"><ResponsiveContainer width="100%" height={46}><AreaChart data={data} margin={{ top: 3, bottom: 1, left: 0, right: 0 }}><Area type="monotone" dataKey={key} stroke={AMB} strokeWidth={2} fill={AMB} fillOpacity={.12} dot={false} isAnimationActive={anim} animationDuration={1400} animationBegin={200 + k * 120} /></AreaChart></ResponsiveContainer></div></div><small>{s}</small></Card>)}</div>
    <div className="g21">
      <Card k={3} t="Requests over time" sub={`New consultation requests in ${days > 100 ? 'four-week' : days > 60 ? 'one-week' : 'three-day'} periods`}><ResponsiveContainer width="100%" height={280}><AreaChart key={days} data={d.bins} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
        <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={AMB} stopOpacity=".34" /><stop offset="1" stopColor={AMB} stopOpacity=".02" /></linearGradient></defs>
        <CartesianGrid vertical={false} stroke="var(--grid)" /><XAxis dataKey="l" tick={tick} tickLine={false} axisLine={{ stroke: 'var(--fld)' }} minTickGap={42} /><YAxis allowDecimals={false} tick={tick} tickLine={false} axisLine={false} />
        <Tooltip content={<Tip />} cursor={{ stroke: 'var(--mut)', strokeWidth: 1 }} /><Area type="monotone" dataKey="v" stroke={AMB} strokeWidth={2} fill="url(#ag)" activeDot={{ r: 5, stroke: 'var(--sf)', strokeWidth: 2 }} isAnimationActive={anim} animationDuration={1700} animationEasing="ease-out" /></AreaChart></ResponsiveContainer></Card>
      <Card k={4} t="Booking status" sub="Requests received in this period"><Donut key={days} anim={anim} unit="bookings" center="bookings" data={Object.entries(ST).map(([s, n]) => ({ n, v: d.cur.filter(b => b.status === s).length, c: HUE[s] }))} /></Card>
    </div>
    <div className="trio">
      <Card k={5} t="Demand by service" sub="A request can include several services"><ResponsiveContainer width="100%" height={230}><BarChart key={days} data={demand} layout="vertical" margin={{ left: 6, right: 34, top: 4, bottom: 4 }}><XAxis type="number" hide /><YAxis type="category" dataKey="n" width={96} tick={{ ...tick, fontSize: 14, fill: 'var(--body)' }} tickLine={false} axisLine={false} /><Tooltip content={<Tip />} cursor={{ fill: 'var(--hov)' }} />
        <Bar dataKey="v" fill={AMB} radius={[0, 4, 4, 0]} barSize={18} isAnimationActive={anim} animationDuration={1300} animationBegin={300}><LabelList dataKey="v" position="right" fill="var(--ink)" fontSize={14} /></Bar></BarChart></ResponsiveContainer></Card>
      <Card k={6} t="Preferred meeting times" sub="Requested consultations by weekday"><div className="heat"><span />{['Before 12', '12 to 3', '3 to 6', 'After 6'].map(h => <small key={h}>{h}</small>)}{d.heat.map((r, w) => [<small key={w}>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][w]}</small>, ...r.map((v, c) => <motion.i key={w + '-' + c + days} title={`${v} consultations`} initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .5 + (w + c) * .045, duration: .45 }} style={{ background: v ? `color-mix(in oklab, var(--h1) ${Math.round(v / d.hot * 100)}%, var(--h0))` : 'var(--soft)', color: v / d.hot > .55 ? 'var(--hhi)' : 'var(--hlo)' }}>{v || ''}</motion.i>)])}</div></Card>
      <Card k={7} t="Published portfolio" sub={`${work.length} projects and ${reviews.length} reviews on the website`}><Donut anim={anim} unit="projects" center="projects" data={services.map((s, i) => ({ n: s.cat, v: work.filter(w => w.c === s.cat).length, c: C4[i % 4] }))} /></Card>
    </div>
    <Card k={8} t="Next consultations" className="nxt">{d.up.length ? <ul>{d.up.slice(0, 5).map(b => <li key={b.id}><button onClick={() => open(b.id)}><span className="ini">{b.name[0]}</span><span><b>{b.name}</b><small>{b.services.join(', ')}</small></span><span><b>{short(b.start)}</b><small>{fmtTime(b.start)} by {b.via}</small></span><Badge s={b.status} /><Icon n="arrow" s={18} /></button></li>)}</ul> : <p className="empty">No consultations are scheduled.</p>}</Card>
  </div>
}
