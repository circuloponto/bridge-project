import pt from './pt.js'
import en from './en.js'
import bg from './bg.js'
import ro from './ro.js'
import lt from './lt.js'

export const LOCALES = { pt, en, bg, ro, lt }
export const LANGS = Object.values(LOCALES).map(({ code, name }) => ({ code, name }))
