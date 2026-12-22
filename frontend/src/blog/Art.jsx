// Cover artwork, drawn as light vector graphics. Each one illustrates its article.
const A = '#e8a000', L = '#ffc94d', I = '#2a2419', S = '#e6d6b3', W = '#fff'
const seq = n => Array.from({ length: n }, (_, i) => i)
const line = pts => pts.map(([x, y], i) => i ? `C${(pts[i - 1][0] + x) / 2} ${pts[i - 1][1]} ${(pts[i - 1][0] + x) / 2} ${y} ${x} ${y}` : `M${x} ${y}`).join('')

const ART = {
  rule: ['#fdf4e0', <>{seq(9).map(i => <g key={i} transform={`translate(${96 + i * 58} ${330 - i * 24})`}><path d={`M0 0 200-62v132L0 132z`} fill={i === 5 ? A : W} stroke={i === 5 ? A : '#d9c697'} strokeWidth="1.500" />{i === 8 && <path d="M28 26l96-30M28 52l66-20" stroke={S} strokeWidth="7" />}</g>)}</>],
  visuals: ['#f8f3e9', <><g fill={W} stroke="#e2d3b0" strokeWidth="1.500"><path d="M90 80h270v180H90zM384 80h326v180H384zM90 284h400v200H90zM514 284h196v200H514z" /></g>
    <path d="M120 118h70" stroke={S} strokeWidth="8" /><path d="M120 168h140" stroke={I} strokeWidth="24" /><path d="M120 216h90" stroke={A} strokeWidth="8" />
    <path d={line([[410, 214], [470, 196], [530, 206], [590, 160], [640, 168], [686, 112]])} fill="none" stroke={A} strokeWidth="4" /><circle cx="686" cy="112" r="8" fill={A} />
    {[330, 250, 190, 140, 96].map((w, i) => <rect key={i} x="120" y={312 + i * 31} width={w} height="17" fill={i ? S : A} />)}
    {seq(16).map(i => <rect key={i} x={538 + i % 4 * 38} y={308 + Math.floor(i / 4) * 39} width="32" height="33" fill={[S, '#f3e8cf', L, '#f3e8cf', S][(i * 7 + 2) % 5]} />)}</>],
  story: ['#fffaf0', <>{seq(150).map(i => { const c = i % 15, r = Math.floor(i / 15), q = Math.sin(i * 127.1) * 43758.5, n = q - Math.floor(q), e = Math.max(0, 1 - c / 9); return <rect key={i} x={70 + c * 46 + (n - .5) * 60 * e} y={74 + r * 43 + (n - .5) * 90 * e} width="30" height="20" fill={n > .8 ? '#f4d48d' : '#efe3c8'} opacity={.35 + .65 * (1 - c / 15)} transform={`rotate(${(n - .5) * 70 * e} ${85 + c * 46} ${84 + r * 43})`} /> })}
    <path d={line([[300, 430], [400, 392], [480, 400], [570, 292], [650, 250], [740, 110]])} fill="none" stroke={A} strokeWidth="6" /><circle cx="740" cy="110" r="22" fill={A} opacity=".2" /><circle cx="740" cy="110" r="11" fill={A} /></>],
  pitch: ['#f4b22c', <>{seq(9).map(i => <circle key={i} cx="540" cy="280" r={40 + i * 46} fill="none" stroke={W} strokeOpacity={.95 - i * .09} strokeWidth="2" />)}<circle cx="540" cy="280" r="40" fill={W} /><circle cx="540" cy="280" r="13" fill={I} />
    <path d="M40 500C190 480 330 420 526 288" fill="none" stroke={I} strokeWidth="5" /><path d="M40 500c60-6 110-16 160-30" stroke={I} strokeWidth="5" strokeDasharray="2 14" /></>],
  tools: ['#f7efdf', <><path d="M110 110h380v250H110z" fill={W} stroke="#dcc794" strokeWidth="1.500" /><path d="M310 200h380v250H310z" fill={W} stroke="#dcc794" strokeWidth="1.500" /><path d="M310 200h180v160H310z" fill={A} />
    <path d="M144 152h120M144 180h84M560 380h96M560 408h64" stroke={S} strokeWidth="9" /><path d="M144 326v-40M168 326v-66M192 326v-52M216 326v-92" stroke={S} strokeWidth="13" /><path d="M620 236a46 46 0 1 0 46 46h-46z" fill={S} /><path d="M632 224v46h46a46 46 0 0 0-46-46z" fill={L} /><path d="M382 280h36M400 262v36" stroke={W} strokeWidth="6" /></>],
  colour: ['#faf6ee', <>{seq(96).map(i => { const c = i % 12, r = Math.floor(i / 12), hot = i === 56; return <rect key={i} x={52 + c * 59} y={46 + r * 59} width="51" height="51" fill={hot ? A : ['#efe8da', '#e7decb', '#f3eee3', '#ded3bc'][(c * 5 + r * 3) % 4]} /> })}<path d="M514 272h71v71h-71z" fill="none" stroke={A} strokeWidth="2" /></>],
}
const KEYS = Object.keys(ART)
export default function Art({ k, seed = '' }) {
  const [bg, art] = ART[k] || ART[KEYS[[...seed].reduce((n, c) => n + c.charCodeAt(0), 0) % KEYS.length]]
  return <svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" style={{ background: bg }} aria-hidden="true">{art}</svg>
}
