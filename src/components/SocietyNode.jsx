import { m } from 'framer-motion'
import { CYCLE, HEIGHT, RADIUS, WIDTH, percent } from './layout.js'

export default function SocietyNode({ node, index, delay }) {
  return (
    <m.div
      className={`absolute grid place-items-center rounded-full border bg-panel ${
        node.label ? 'border-brand/35' : 'border-[#2a2a2a]'
      }`}
      style={{
        left: percent(node.x - RADIUS, WIDTH),
        top: percent(node.y - RADIUS, HEIGHT),
        width: percent(RADIUS * 2, WIDTH),
        height: percent(RADIUS * 2, HEIGHT),
      }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.35 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
    >
      <m.span
        className="absolute -inset-px rounded-full border border-brand shadow-[0_0_24px_-6px_rgba(214,26,56,0.55)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        transition={{ duration: CYCLE, times: [0, 0.19, 0.23, 0.36, 0.55], repeat: Infinity, delay: 1.2 + delay }}
      />
      {node.label ? (
        <span className="text-[clamp(12px,4.4cqw,26px)] font-bold tracking-tight text-brand">{node.label}</span>
      ) : (
        <img src={node.logo} alt="" style={{ width: percent(node.width, RADIUS * 2) }} />
      )}
    </m.div>
  )
}
