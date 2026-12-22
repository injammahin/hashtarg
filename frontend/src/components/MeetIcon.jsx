import { FontAwesomeIcon as Fa } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'

// Brand marks for the meeting methods, matched on the method's name.
export default function MeetIcon({ via, s = 20 }) {
  if (/meet/i.test(via)) return (
    <svg className="mi" width={s * 1.15} height={s} viewBox="0 0 87.5 72" aria-hidden="true">
      <path fill="#00832d" d="M49.5 36l8.53 9.75 11.47 7.33 2-17.02-2-16.64-11.69 6.44z" /><path fill="#0066da" d="M0 51.5V66c0 3.315 2.685 6 6 6h14.5l3-10.96-3-9.54-9.95-3z" />
      <path fill="#e94235" d="M20.5 0L0 20.5l10.55 3 9.95-3 2.95-9.41z" /><path fill="#2684fc" d="M20.5 20.5H0v31h20.5z" />
      <path fill="#00ac47" d="M82.6 8.68L69.5 19.42v33.66l13.16 10.79c1.97 1.54 4.85.135 4.85-2.37V11c0-2.535-2.945-3.925-4.91-2.32zM49.5 36v15.5h-29V72h43c3.315 0 6-2.685 6-6V53.08z" />
      <path fill="#ffba00" d="M63.5 0h-43v20.5h29V36l20-16.57V6c0-3.315-2.685-6-6-6z" />
    </svg>
  )
  if (/zoom/i.test(via)) return (
    <svg className="mi" width={s} height={s} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="5.5" fill="#0b5cff" /><path fill="#fff" d="M4.5 8.200h7.600a2.400 2.400 0 0 1 2.400 2.400v5.200H6.900a2.400 2.400 0 0 1-2.400-2.400zM15.500 10.700l3.200-2.300c.4-.3.800-.1.800.4v6.400c0 .5-.4.700-.8.400l-3.200-2.300z" />
    </svg>
  )
  return /whatsapp/i.test(via) ? <Fa className="mi" icon={faWhatsapp} style={{ width: s * 1.1, height: s * 1.1, color: '#1fb955' }} /> : null
}
