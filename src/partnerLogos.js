import consultis from './assets/logo_P1_CONSULTIS.jpg'
import aeips from './assets/Logo_P2_AEIPS.svg?raw'
import rumo from './assets/logo_P3_RUMO.jpg'
import bist from './assets/logo_P4_BIST.jpg'
import vrc from './assets/logo_P5_VRC.png'
import hao from './assets/logo_P6_HAO.png'

/**
 * Partner logos, in the same order as the `partners` array in every locale.
 * Raster logos carry a `src` (rendered as <img>); the AEIPS SVG is imported as
 * raw markup and inlined, which scales far more reliably than <img src=".svg">.
 * `h` is the rendered height in px — tuned per logo so they read at a similar
 * visual weight despite different built-in whitespace and proportions.
 */
export const PARTNER_LOGOS = [
  { src: consultis, h: 78 },
  { svg: aeips, h: 52 },
  { src: rumo, h: 74 },
  { src: bist, h: 74 },
  { src: vrc, h: 80 },
  { src: hao, h: 58 },
]
