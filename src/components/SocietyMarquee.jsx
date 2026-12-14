import { societies } from '../data.js'

function LogoRow({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {societies.map((society) => (
        <li key={society.name} className="flex h-12 w-[147px] shrink-0 items-center justify-center sm:h-16 sm:w-[176px]">
          <img
            src={society.src}
            alt={hidden ? '' : `${society.name} logo`}
            style={{ '--h': `${society.height}px` }}
            className="h-[calc(var(--h)*0.72)] w-auto opacity-70 sm:h-(--h) transition-opacity duration-300 hover:opacity-100"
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
