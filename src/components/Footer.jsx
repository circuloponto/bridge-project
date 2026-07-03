import { Link } from 'react-router-dom'
import { NAV_ITEMS } from '../nav.js'
import mark from '../assets/bridge-mark.png'
import EuEmblem from './EuEmblem.jsx'

export default function Footer() {
  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('bridge:open-cookies'))
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <span className="brand brand--footer">
              <img src={mark} alt="" width="40" height="40" />
              <span className="brand__name">
                BRIDGE
                <span className="brand__tag">Supported Employment</span>
              </span>
            </span>
            <p>
              A European cooperation project building pathways to inclusive
              employment — for people, professionals, employers and policy.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__eu">
            <div className="footer__eu-flag">
              <EuEmblem title="Flag of the European Union" className="footer__emblem" />
              <p>
                <strong>Co-funded by</strong>
                <br />
                the European Union
              </p>
            </div>
            <p className="footer__disclaimer">
              Views and opinions expressed are those of the author(s) only and
              do not necessarily reflect those of the European Union or the
              granting authority. Neither the European Union nor the granting
              authority can be held responsible for them.
            </p>
            <p className="footer__ref">Project no. 2026-1-PT01-KA220-ADU-000000</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 BRIDGE Project. All rights reserved.</p>
          <ul className="footer__legal">
            <li>
              <button type="button" onClick={openCookieSettings}>
                Cookie preferences
              </button>
            </li>
            <li>
              <Link to="/contacts">Privacy &amp; contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
