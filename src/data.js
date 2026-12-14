const logos = import.meta.glob('./assets/societies/*.png', { eager: true, import: 'default' })
const logo = (name) => logos[`./assets/societies/${name}.png`]

export const SITE = 'https://www.monetunes.com'
export const APP = 'https://app.monetunes.com'

export const navLinks = [
  { label: 'Pricing', href: `${SITE}/pricing` },
  { label: 'Partners', href: `${SITE}/partners` },
  { label: 'How it works', href: `${SITE}/how-it-works` },
  { label: 'Use Cases', href: SITE, hasMenu: true },
  { label: 'Blog', href: `${SITE}/blog` },
]

export const calculatorLink = { label: 'Free Royalty Calculator', href: `${SITE}/free-royalty-calculator` }

export const diagramNodes = [
  { id: 'prs', name: 'PRS for Music', logo: logo('prs'), width: 42, x: 53, y: 53 },
  { id: 'gema', name: 'GEMA', logo: logo('gema'), width: 31, x: 53, y: 183 },
  { id: 'sacem', name: 'SACEM', logo: logo('sacem'), width: 55, x: 53, y: 313 },
  { id: 'ascap', name: 'ASCAP', logo: logo('ascap'), width: 61, x: 528, y: 53 },
  { id: 'jasrac', name: 'JASRAC', logo: logo('jasrac'), width: 61, x: 528, y: 183 },
  { id: 'more', name: '200+ more', label: '200+', x: 528, y: 313 },
]

export const pulseOrder = ['prs', 'jasrac', 'sacem', 'ascap', 'gema', 'more']

export const societies = [
  ['AACIMH', 'aacimh', 56],
  ['ABRAMUS', 'abramus', 40],
  ['ACAM', 'acam', 42],
  ['ACDAM', 'acdam', 35],
  ['ACUM', 'acum', 42],
  ['ADDAF', 'addaf', 41],
  ['AEI-GUATEMALA', 'aei-guatemala', 40],
  ['AGADU', 'agadu', 49],
  ['AKKA-LAA', 'akka-laa', 40],
  ['AKM', 'akm', 17],
  ['ALBAUTOR', 'albautor', 12],
  ['AMAR', 'amar', 25],
].map(([name, file, height]) => ({ name, src: logo(file), height }))
