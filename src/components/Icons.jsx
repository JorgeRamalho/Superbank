// Conjunto de ícones SVG, logo e avatares gerados — tudo self-contained (sem assets externos).

export function Logo({ size = 34 }) {
  return (
    <svg
      className="brand-mark"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lg-brand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b6bff" />
          <stop offset="0.55" stopColor="#c04cfc" />
          <stop offset="1" stopColor="#f5c66b" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#11101f" />
      <rect width="64" height="64" rx="16" fill="url(#lg-brand)" opacity="0.14" />
      <path
        d="M44 22c0-5-5.4-8-12-8s-12 3-12 8c0 11 24 7 24 18 0 5-5.4 8-12 8s-12-3-12-8"
        stroke="url(#lg-brand)"
        strokeWidth="6.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

const i = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const Icon = {
  bolt: (p) => (
    <svg {...i} {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>
  ),
  card: (p) => (
    <svg {...i} {...p}><rect x="2" y="5" width="20" height="14" rx="3" /><path d="M2 10h20M6 15h4" /></svg>
  ),
  pig: (p) => (
    <svg {...i} {...p}><path d="M19 9a4 4 0 0 0-4-4H9a6 6 0 0 0-6 6 4 4 0 0 0 2 3.5V18h3v-2h4v2h3v-3a6 6 0 0 0 2-4Z" /><path d="M21 11h1M7 9h.01" /></svg>
  ),
  globe: (p) => (
    <svg {...i} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
  ),
  chart: (p) => (
    <svg {...i} {...p}><path d="M4 19V5M4 19h16M8 16l3-4 3 2 4-6" /></svg>
  ),
  phone: (p) => (
    <svg {...i} {...p}><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></svg>
  ),
  shield: (p) => (
    <svg {...i} {...p}><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" /><path d="m9 12 2 2 4-4" /></svg>
  ),
  lock: (p) => (
    <svg {...i} {...p}><rect x="4" y="10" width="16" height="11" rx="2.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
  ),
  bell: (p) => (
    <svg {...i} {...p}><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" /><path d="M10 19a2 2 0 0 0 4 0" /></svg>
  ),
  gift: (p) => (
    <svg {...i} {...p}><rect x="3" y="8" width="18" height="13" rx="2" /><path d="M3 12h18M12 8v13M12 8S10 3 7.5 4.5 9.5 8 12 8Zm0 0s2-5 4.5-3.5S14.5 8 12 8Z" /></svg>
  ),
  check: (p) => (
    <svg {...i} {...p}><path d="m5 12 5 5 9-11" /></svg>
  ),
  arrow: (p) => (
    <svg {...i} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  ),
  spark: (p) => (
    <svg {...i} {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /></svg>
  ),
  star: (p) => (
    <svg {...i} {...p} fill="currentColor" stroke="none"><path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.2l1-5.8L3.5 9.2l5.9-.9z" /></svg>
  ),
  coin: (p) => (
    <svg {...i} {...p}><circle cx="12" cy="12" r="8" /><path d="M12 8v8M9.5 10a2.5 2 0 0 1 5 0c0 2-5 2-5 4a2.5 2 0 0 0 5 0" /></svg>
  ),
  cash: (p) => (
    <svg {...i} {...p}><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 9v.01M18 15v.01" /></svg>
  ),
  fingerprint: (p) => (
    <svg {...i} {...p}><path d="M12 11v3M8 9a4 4 0 0 1 8 0v4a8 8 0 0 1-.5 3M5.5 13A7 7 0 0 1 12 4a7 7 0 0 1 4 1.3M9 18a10 10 0 0 0 1-4" /></svg>
  ),
  twitter: (p) => (
    <svg {...i} {...p}><path d="M4 4l16 16M20 4 4 20" /></svg>
  ),
  instagram: (p) => (
    <svg {...i} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></svg>
  ),
  linkedin: (p) => (
    <svg {...i} {...p}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 13v4" /></svg>
  ),
  menu: (p) => (
    <svg {...i} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
  ),
}

// Avatar SVG -> data URI (cores derivadas do nome). Sem rede.
const palettes = [
  ['#8b6bff', '#c04cfc'],
  ['#c04cfc', '#f5c66b'],
  ['#57e6bf', '#8b6bff'],
  ['#f5c66b', '#e0507a'],
  ['#5aa9ff', '#8b6bff'],
  ['#e0507a', '#c04cfc'],
]

export function avatar(name) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
  let h = 0
  for (let k = 0; k < name.length; k++) h = (h * 31 + name.charCodeAt(k)) >>> 0
  const [a, b] = palettes[h % palettes.length]
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/>
    </linearGradient></defs>
    <rect width='96' height='96' fill='#11101f'/>
    <rect width='96' height='96' fill='url(#g)' opacity='0.95'/>
    <text x='50%' y='50%' dy='0.35em' text-anchor='middle'
      font-family='Sora, Arial, sans-serif' font-size='40' font-weight='700'
      fill='white'>${initials}</text>
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
