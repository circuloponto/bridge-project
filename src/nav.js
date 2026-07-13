import {
  Home,
  Target,
  Users,
  Compass,
  BarChart3,
  Handshake,
  Newspaper,
  Mail,
} from 'lucide-react'

/**
 * Site structure — ids double as the label keys in each locale's `nav` object.
 * Used by the router, the header (quick links + "+" ribbon + overlay menu)
 * and the footer.
 */
export const NAV_ITEMS = [
  { id: 'home', path: '/', icon: Home },
  { id: 'objectives', path: '/objectives', icon: Target },
  { id: 'target-groups', path: '/target-groups', icon: Users },
  { id: 'activities', path: '/activities', icon: Compass },
  { id: 'results', path: '/results', icon: BarChart3 },
  { id: 'partners', path: '/partners', icon: Handshake },
  { id: 'news', path: '/news', icon: Newspaper },
  { id: 'contacts', path: '/contacts', icon: Mail },
]

/** Items always visible in the header bar. */
export const QUICK_LINKS = ['home', 'objectives', 'news', 'contacts']

/** The rest live in the "+" ribbon (and in the full overlay menu). */
export const MORE_ITEMS = NAV_ITEMS.filter((item) => !QUICK_LINKS.includes(item.id))
