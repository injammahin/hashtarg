export default function Logo({ light = false, className = '' }) {
  return (
    <svg viewBox="0 0 190 40" className={`h-8 w-auto ${className}`} aria-label="Hashtarg">
      <circle cx="20" cy="20" r="20" fill="#E07000" />
      <path d="M13 9h5v8.5c1.4-1.6 3.2-2.4 5.3-2.4 3.9 0 6.7 2.6 6.7 7.3V31h-5v-7.8c0-2.4-1.2-3.7-3.3-3.7-2.2 0-3.7 1.5-3.7 4.2V31h-5z" fill="#fff" />
      <text x="46" y="29" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="26" letterSpacing="-0.5" fill={light ? '#fff' : '#0A0A0A'}>ashtarg</text>
    </svg>
  )
}
