import { m } from 'framer-motion'
import { CYCLE } from './layout.js'

export default function Connector({ line, index, delay }) {
  const length = Math.hypot(line.x2 - line.x1, line.y2 - line.y1)
  const pulse = length * 0.22

  return (
    <>
      <m.line
        {...line}
        stroke="#3a3a3a"
        strokeWidth="1.5"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 + index * 0.06, ease: 'easeOut' }}
      />
      <m.line
        {...line}
        stroke="#d61a38"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={`${pulse} ${length * 2}`}
        initial={{ strokeDashoffset: pulse }}
        animate={{ strokeDashoffset: [pulse, pulse, -length, -length] }}
        transition={{
          duration: CYCLE,
          times: [0, 0.001, 0.22, 1],
          ease: 'easeInOut',
          repeat: Infinity,
          delay: 1.2 + delay,
        }}
      />
    </>
  )
}
