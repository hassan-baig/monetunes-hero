import { m } from 'framer-motion'
import { calculatorLink } from '../data.js'

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="9" cy="9" r="5.5" />
      <path d="m13.2 13.2 3.3 3.3" strokeLinecap="round" />
    </svg>
  )
}

export default function SearchForm() {
  return (
    <form role="search" action={calculatorLink.href} className="mt-10 flex flex-col gap-3 sm:flex-row">
      <label className="flex h-12 w-full items-center gap-3 rounded border border-line bg-panel px-4 transition-colors focus-within:border-white/40 hover:border-white/20 sm:flex-1">
        <SearchIcon />
        <span className="sr-only">Artist name or Spotify link</span>
        <input
          name="q"
          required
          placeholder="Artist name or Spotify link"
          autoComplete="off"
          className="h-full w-full bg-transparent text-base outline-none placeholder:text-muted/80"
        />
      </label>
      <m.button
        type="submit"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        className="h-12 rounded bg-brand px-6 text-[15px] font-semibold shadow-[0_8px_24px_-12px_rgba(214,26,56,0.8)] transition-colors hover:bg-brand-hover"
      >
        Find my royalties
      </m.button>
    </form>
  )
}
