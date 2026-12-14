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
        <m.span
          className="absolute inset-0 rounded-[20px] border-2 border-brand"
          animate={{ opacity: [0.15, 0.9, 0.15] }}
          transition={{ duration: STEP * 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute inset-[9%] grid place-items-center rounded-xl bg-brand">
          <img src={glyph} alt="" className="w-1/2" />
        </div>
      </m.div>
    </div>
  )
}
