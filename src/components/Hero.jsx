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
    <section
      id="find-royalties"
      aria-labelledby="hero-title"
      className="mx-auto -mt-16 flex min-h-svh max-w-[1280px] flex-col px-6 pt-[76px] pb-[127px] md:pt-[121px] md:pb-[144px] lg:pt-[135px] lg:pb-[173px]"
    >
      <div className="flex flex-1 items-center">
        <div className="grid w-full items-start gap-10 md:grid-cols-2 lg:gap-[70px]">
          <m.div variants={stagger} initial="hidden" animate="show">
            <m.h1
              id="hero-title"
              variants={fadeUp}
              className="text-5xl leading-none font-extrabold tracking-[-0.025em] sm:text-6xl lg:text-[72px]"
            >
              Find royalties you’re{' '}
              <span className="whitespace-nowrap">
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

            <m.p
              variants={fadeUp}
              className="mt-6 max-w-[520px] text-base leading-relaxed text-muted sm:mt-7 sm:text-lg sm:leading-7"
            >
              Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100%
              ownership.
            </m.p>

            <m.div variants={fadeUp}>
              <SearchForm />
            </m.div>

            <m.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-2 text-sm text-muted sm:gap-3">
              <span>Label, publisher or manager?</span>
              <button className="rounded border border-edge px-2.5 py-[7px] text-[13px] font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5 sm:text-sm">
                Book a demo
              </button>
            </m.div>
          </m.div>

          <div className="hidden md:mt-2.5 md:block lg:mt-[7px]">
            <NetworkDiagram />
          </div>
        </div>
      </div>

      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="mt-10 border-t border-line pt-6"
      >
        <p className="mb-[18px] text-[11px] font-medium tracking-[0.2em] text-muted uppercase sm:mb-6">
          We reconcile across 200+ societies
        </p>
        <SocietyMarquee />
      </m.div>
    </section>
  )
}
