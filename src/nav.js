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
 * Single source of truth for the site structure.
 * Used by the router, the header (quick links + "+" dropdown + overlay menu)
 * and the footer.
 */
export const NAV_ITEMS = [
  { id: 'home', path: '/', label: 'Home', description: 'Start here', icon: Home },
  { id: 'objectives', path: '/objectives', label: 'Objectives', description: 'What we set out to change', icon: Target },
  { id: 'target-groups', path: '/target-groups', label: 'Target groups', description: 'Who the project serves', icon: Users },
  { id: 'activities', path: '/activities', label: 'Activities', description: 'How the work unfolds', icon: Compass },
  { id: 'results', path: '/results', label: 'Results', description: 'Outcomes and resources', icon: BarChart3 },
  { id: 'partners', path: '/partners', label: 'Partners', description: 'The consortium behind BRIDGE', icon: Handshake },
  { id: 'news', path: '/news', label: 'News', description: 'Latest from the project', icon: Newspaper },
  { id: 'contacts', path: '/contacts', label: 'Contacts', description: 'Talk to the team', icon: Mail },
]

/** Items always visible in the header bar. */
export const QUICK_LINKS = ['home', 'objectives', 'news', 'contacts']

/** The rest live in the "+" dropdown (and in the full overlay menu). */
export const MORE_ITEMS = NAV_ITEMS.filter((item) => !QUICK_LINKS.includes(item.id))
