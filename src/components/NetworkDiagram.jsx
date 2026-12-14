import { m } from 'framer-motion'
import glyph from '../assets/glyph.svg'
import { diagramNodes, pulseOrder } from '../data.js'
import Connector from './Connector.jsx'
import SocietyNode from './SocietyNode.jsx'
import { HEIGHT, RADIUS, STEP, TILE, WIDTH, percent } from './layout.js'

const center = { x: WIDTH / 2, y: HEIGHT / 2 }

function lineTo(node) {
  const side = node.x < center.x ? -1 : 1
  const x1 = center.x + side * (TILE / 2 + 2)
  const y1 = center.y + (node.y - center.y) * 0.3
  const dx = node.x - x1
  const dy = node.y - y1
  const distance = Math.hypot(dx, dy)
  const x2 = node.x - (dx / distance) * (RADIUS + 4)
  const y2 = node.y - (dy / distance) * (RADIUS + 4)
  return { x1, y1, x2, y2 }
}

export default function NetworkDiagram() {
  return (
    <div
      role="img"
      aria-label="Monetunes collecting royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC and 200+ collection societies worldwide"
      className="relative w-full select-none"
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}`, containerType: 'inline-size' }}
    >
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="absolute inset-0 size-full">
        {diagramNodes.map((node, i) => (
          <Connector key={node.id} line={lineTo(node)} index={i} delay={pulseOrder.indexOf(node.id) * STEP} />
        ))}
      </svg>

      {diagramNodes.map((node, i) => (
        <SocietyNode key={node.id} node={node} index={i} delay={pulseOrder.indexOf(node.id) * STEP} />
      ))}

      <m.div
        className="absolute"
        style={{
          left: percent(center.x - TILE / 2, WIDTH),
          top: percent(center.y - TILE / 2, HEIGHT),
          width: percent(TILE, WIDTH),
          height: percent(TILE, HEIGHT),
        }}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 160, damping: 18, delay: 0.25 }}
      >
        <m.div
          className="size-full rounded-2xl border-[3px] border-brand/80 p-[5%]"
          animate={{
            boxShadow: ['0 0 0 0 rgba(214,26,56,0)', '0 0 48px 0 rgba(214,26,56,0.28)', '0 0 0 0 rgba(214,26,56,0)'],
          }}
          transition={{ duration: STEP * 2, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        >
          <div className="grid size-full place-items-center rounded-xl bg-brand">
            <img src={glyph} alt="" className="w-[48%]" />
          </div>
        </m.div>
      </m.div>
    </div>
  )
}
