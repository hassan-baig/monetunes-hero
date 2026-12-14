import { pulseOrder } from '../data.js'

export const WIDTH = 581
export const HEIGHT = 366
export const RADIUS = 53
export const TILE = 177
export const STEP = 0.8
export const CYCLE = STEP * pulseOrder.length

export const percent = (value, total) => `${(value / total) * 100}%`
