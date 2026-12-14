import { m } from 'framer-motion'

const transition = { duration: 0.25 }
const line = 'absolute h-[1.5px] rounded-full bg-white/80'

export default function MenuButton({ open, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Close menu' : 'Open menu'}
      className="relative -mr-2 grid size-10 place-items-center"
    >
      <m.span
        className={line}
        animate={open ? { rotate: 45, y: 0, x: 0, width: 20 } : { rotate: 0, y: -5, x: 4, width: 12 }}
        transition={transition}
      />
      <m.span className={`${line} w-5`} animate={{ opacity: open ? 0 : 1 }} transition={transition} />
      <m.span
        className={line}
        animate={open ? { rotate: -45, y: 0, x: 0, width: 20 } : { rotate: 0, y: 5, x: -4.5, width: 11 }}
        transition={transition}
      />
    </button>
  )
}
