import { m } from 'framer-motion'
import { APP, calculatorLink, navLinks } from '../data.js'

const list = { show: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }

export default function MobileMenu({ onClose }) {
  const links = [...navLinks, { ...calculatorLink, accent: true }]

  return (
    <m.nav
      id="mobile-menu"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'calc(100dvh - 4rem)' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden bg-ink lg:hidden"
    >
      <m.ul variants={list} initial="hidden" animate="show" className="flex flex-col gap-1 px-6 pt-4">
        {links.map((link) => (
          <m.li key={link.label} variants={item}>
            <a
              href={link.href}
              onClick={onClose}
              className={`block border-b border-line py-4 text-lg ${link.accent ? 'text-brand' : 'text-white'}`}
            >
              {link.label}
            </a>
          </m.li>
        ))}
        <m.li variants={item} className="mt-6 grid grid-cols-2 gap-3 font-semibold">
          <a href={`${APP}/login`} className="rounded-md border border-line py-3 text-center">
            Sign in
          </a>
          <button className="rounded-md bg-brand py-3">Book a demo</button>
        </m.li>
      </m.ul>
    </m.nav>
  )
}
