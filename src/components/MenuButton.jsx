import { m } from 'framer-motion'

const transition = { duration: 0.25 }

export default function MenuButton({ open, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Close menu' : 'Open menu'}
      className="relative grid size-10 place-items-center"
    >
      <m.span
        className="absolute h-0.5 w-5 rounded-full bg-white"
        animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
        transition={transition}
      />
      <m.span
        className="absolute h-0.5 rounded-full bg-white"
        animate={open ? { rotate: -45, y: 0, x: 0, width: 20 } : { rotate: 0, y: 4, x: 3, width: 14 }}
        transition={transition}
      />
    </button>
  )
}
