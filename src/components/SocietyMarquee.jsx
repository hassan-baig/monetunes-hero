import { societies } from '../data.js'

function LogoRow({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {societies.map((society) => (
        <li key={society.name} className="flex h-16 w-[120px] shrink-0 items-center justify-center sm:w-[172px]">
          <img
            src={society.src}
            alt={hidden ? '' : `${society.name} logo`}
            style={{ height: society.height }}
            className="w-auto opacity-60 transition-opacity duration-300 hover:opacity-100"
            loading="lazy"
          />
        </li>
      ))}
    </ul>
  )
}

export default function SocietyMarquee() {
  return (
    <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <LogoRow />
        <LogoRow hidden />
      </div>
    </div>
  )
}
