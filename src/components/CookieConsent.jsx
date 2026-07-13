import { useEffect, useState } from 'react'
import { Cookie } from 'lucide-react'
import { useLang } from '../i18n/index.jsx'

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
  const { t } = useLang()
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
      aria-label={t.ui.cookie.title}
      data-expanded={expanded || undefined}
    >
      <div className="cookie-banner__head">
        <span className="cookie-banner__icon" aria-hidden="true">
          <Cookie size={20} strokeWidth={1.8} />
        </span>
        <div>
          <p className="cookie-banner__title">{t.ui.cookie.title}</p>
          <p className="cookie-banner__text">{t.ui.cookie.text}</p>
        </div>
      </div>

      {expanded && (
        <ul className="cookie-banner__options">
          <li>
            <label className="switch">
              <input type="checkbox" checked disabled />
              <span className="switch__track" aria-hidden="true"></span>
              <span>
                <strong>{t.ui.cookie.essential}</strong> — {t.ui.cookie.essentialDesc}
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
                <strong>{t.ui.cookie.analytics}</strong> — {t.ui.cookie.analyticsDesc}
              </span>
            </label>
          </li>
        </ul>
      )}

      <div className="cookie-banner__actions">
        {expanded ? (
          <button type="button" className="btn btn--primary btn--sm" onClick={() => save(analytics)}>
            {t.ui.cookie.save}
          </button>
        ) : (
          <>
            <button type="button" className="btn btn--primary btn--sm" onClick={() => save(true)}>
              {t.ui.cookie.acceptAll}
            </button>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => save(false)}>
              {t.ui.cookie.essentialOnly}
            </button>
            <button
              type="button"
              className="cookie-banner__customise"
              onClick={() => setExpanded(true)}
            >
              {t.ui.cookie.customise}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
