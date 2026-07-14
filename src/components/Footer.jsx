import { Link } from 'react-router-dom'
import { NAV_ITEMS } from '../nav.js'
import { useLang } from '../i18n/index.jsx'
import { EU_BADGE } from '../i18n/euBadge.js'
import mark from '../assets/bridge-mark.png'

export default function Footer() {
  const { t, lang } = useLang()

  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('bridge:open-cookies'))
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <span className="brand brand--footer">
              <img src={mark} alt="" width="54" height="54" />
              <span className="brand__name">BRIDGE</span>
            </span>
            <p>{t.slogan}</p>
          </div>

          <nav className="footer__nav" aria-label={t.ui.menu}>
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link to={item.path}>{t.nav[item.id]}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__eu">
            <img
              className="footer__eu-badge"
              src={EU_BADGE[lang]}
              alt={t.ui.cofunded}
              width="240"
            />
            <p className="footer__disclaimer">{t.ui.disclaimer}</p>
            <p className="footer__ref">{t.ui.projectNo}</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>{t.ui.rights}</p>
          <ul className="footer__legal">
            <li>
              <button type="button" onClick={openCookieSettings}>
                {t.ui.cookiePrefs}
              </button>
            </li>
            <li>
              <Link to="/contacts">{t.nav.contacts}</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
