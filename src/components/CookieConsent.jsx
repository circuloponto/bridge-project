import { useEffect, useState } from 'react'
import { Cookie } from 'lucide-react'

const STORAGE_KEY = 'bridge-cookie-consent'

function readConsent() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

/**
 * Cookie consent banner (GDPR-style).
 * Essential cookies are always on; analytics only after opt-in.
 * The saved choice lives in localStorage; the footer's
 * "Cookie preferences" button re-opens this banner at any time.
 */
export default function CookieConsent() {
  const [visible, setVisible] = useState(() => !readConsent())
  const [expanded, setExpanded] = useState(false)
  const [analytics, setAnalytics] = useState(() => Boolean(readConsent()?.analytics))

  useEffect(() => {
    const reopen = () => {
      setVisible(true)
      setExpanded(true)
    }
    window.addEventListener('bridge:open-cookies', reopen)
    return () => window.removeEventListener('bridge:open-cookies', reopen)
  }, [])

  const save = (choice) => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ essential: true, analytics: choice, date: new Date().toISOString() }),
    )
    setAnalytics(choice)
    setVisible(false)
    setExpanded(false)
  }

  if (!visible) return null

  return (
    <div
      className="cookie-banner"
      role="region"
      aria-label="Cookie consent"
      data-expanded={expanded || undefined}
    >
      <div className="cookie-banner__head">
        <span className="cookie-banner__icon" aria-hidden="true">
          <Cookie size={20} strokeWidth={1.8} />
        </span>
        <div>
          <p className="cookie-banner__title">Cookies on this site</p>
          <p className="cookie-banner__text">
            We use essential cookies to make the site work. With your consent,
            we would also use anonymous analytics to understand how the site is
            used. No cookies are set for marketing.
          </p>
        </div>
      </div>

      {expanded && (
        <ul className="cookie-banner__options">
          <li>
            <label className="switch">
              <input type="checkbox" checked disabled />
              <span className="switch__track" aria-hidden="true"></span>
              <span>
                <strong>Essential</strong> — required for the site to function.
                Always on.
              </span>
            </label>
          </li>
          <li>
            <label className="switch">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
              <span className="switch__track" aria-hidden="true"></span>
              <span>
                <strong>Analytics</strong> — anonymous usage statistics that
                help us improve the site.
              </span>
            </label>
          </li>
        </ul>
      )}

      <div className="cookie-banner__actions">
        {expanded ? (
          <button type="button" className="btn btn--primary btn--sm" onClick={() => save(analytics)}>
            Save preferences
          </button>
        ) : (
          <>
            <button type="button" className="btn btn--primary btn--sm" onClick={() => save(true)}>
              Accept all
            </button>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => save(false)}>
              Essential only
            </button>
            <button
              type="button"
              className="cookie-banner__customise"
              onClick={() => setExpanded(true)}
            >
              Customise
            </button>
          </>
        )}
      </div>
    </div>
  )
}
