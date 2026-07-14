import en from '../assets/EN_Co-fundedbytheEU_RGB_POS.png'
import pt from '../assets/PT_Co-fundedbytheEU_RGB_POS.png'
import bg from '../assets/BG_Co-fundedbytheEU_RGB_POS.png'
import ro from '../assets/RO_Co-fundedbytheEU_RGB_POS.png'

/**
 * Official "Co-funded by the European Union" badge per language.
 * The image already contains the emblem AND the localised wording.
 * Lithuanian not supplied yet — falls back to English.
 */
export const EU_BADGE = { en, pt, bg, ro, lt: en }
