import { pulseOrder } from '../data.js'

export const WIDTH = 585
export const HEIGHT = 370
export const RADIUS = 52
export const TILE = 140
export const STEP = 0.8
export const CYCLE = STEP * pulseOrder.length

export const percent = (value, total) => `${(value / total) * 100}%`
