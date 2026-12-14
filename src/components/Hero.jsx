import { m } from 'framer-motion'
import NetworkDiagram from './NetworkDiagram.jsx'
import SearchForm from './SearchForm.jsx'
import SocietyMarquee from './SocietyMarquee.jsx'

const ease = [0.22, 1, 0.36, 1]
const stagger = { show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } }
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export default function Hero() {
  return (
    <section id="find-royalties" aria-labelledby="hero-title" className="mx-auto flex max-w-[1296px] flex-col px-6 lg:min-h-[calc(100svh-4rem)]">
      <div className="grid flex-1 items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_minmax(0,585px)] lg:gap-16">
        <m.div variants={stagger} initial="hidden" animate="show" className="max-w-[560px]">
          <m.h1
            id="hero-title"
            variants={fadeUp}
            className="text-[44px] leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[72px]"
          >
            Find royalties you’re{' '}
            <span className="inline-block">
              <m.span
                className="text-brand"
                initial={{ opacity: 0, filter: 'blur(8px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, delay: 0.55, ease }}
              >
                owed
              </m.span>
              .
            </span>
          </m.h1>

          <m.p variants={fadeUp} className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-muted sm:text-lg">
            Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100%
            ownership.
          </m.p>

          <m.div variants={fadeUp}>
            <SearchForm />
          </m.div>

          <m.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span>Label, publisher or manager?</span>
            <button className="rounded border border-line px-3 py-2 font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5">
              Book a demo
            </button>
          </m.div>
        </m.div>

        <div className="mx-auto hidden w-full max-w-[585px] md:block">
          <NetworkDiagram />
        </div>
      </div>

      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="border-t border-line pt-8 pb-10"
      >
        <p className="mb-5 text-xs font-medium tracking-[0.2em] text-muted uppercase">We reconcile across 200+ societies</p>
        <SocietyMarquee />
      </m.div>
    </section>
  )
}
