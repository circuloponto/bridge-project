import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, Link } from 'react-router-dom'
import { ArrowUpRight, Check, Globe, Menu, Plus, X } from 'lucide-react'
import { NAV_ITEMS, QUICK_LINKS, MORE_ITEMS } from '../nav.js'
import { useLang } from '../i18n/index.jsx'
import { LANGS } from '../i18n/locales.js'
import mark from '../assets/bridge-mark.png'

const FOCUSABLE = 'a[href], button:not([disabled])'

function Brand({ tagline }) {
  return (
    <Link to="/" className="brand" aria-label="BRIDGE">
      <img src={mark} alt="" width="54" height="54" />
      <span className="brand__name">
        BRIDGE
        <span className="brand__tag">{tagline}</span>
      </span>
    </Link>
  )
}

/** Generic disclosure behaviour: closes on outside pointerdown and Escape. */
function useDisclosure() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return { open, setOpen, rootRef, buttonRef }
}

/** "+" disclosure: full-width horizontal ribbon with the remaining pages. */
function MoreRibbon() {
  const { t } = useLang()
  const { open, setOpen, rootRef, buttonRef } = useDisclosure()

  return (
    <li className="more" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={`more__toggle${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls="more-menu"
        aria-label={t.ui.moreSections}
        onClick={() => setOpen((v) => !v)}
      >
        <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
      </button>

      <ul id="more-menu" className="more__panel" inert={!open}>
        {MORE_ITEMS.map((item, i) => (
          <li key={item.id} style={{ '--stagger': `${i * 50}ms` }}>
            <NavLink to={item.path} className="more__link" onClick={() => setOpen(false)}>
              <span className="more__icon" aria-hidden="true">
                <item.icon size={19} strokeWidth={1.8} />
              </span>
              <span className="more__text">
                <span className="more__label">{t.nav[item.id]}</span>
              </span>
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  )
}

/** Language switcher dropdown. */
function LanguageSwitcher() {
  const { t, lang, setLang } = useLang()
  const { open, setOpen, rootRef, buttonRef } = useDisclosure()

  return (
    <div className="lang" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={`lang__toggle${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={t.ui.language}
        onClick={() => setOpen((v) => !v)}
      >
        <Globe size={16} strokeWidth={2} aria-hidden="true" />
        <span className="lang__code">{lang.toUpperCase()}</span>
      </button>

      <ul id="lang-menu" className="lang__panel" inert={!open}>
        {LANGS.map((l) => (
          <li key={l.code}>
            <button
              type="button"
              className="lang__option"
              aria-current={l.code === lang ? 'true' : undefined}
              lang={l.code}
              onClick={() => {
                setLang(l.code)
                setOpen(false)
              }}
            >
              <span className="lang__option-code" aria-hidden="true">
                {l.code.toUpperCase()}
              </span>
              {l.name}
              {l.code === lang && <Check size={15} aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const overlayRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Overlay: scroll lock, Esc to close, focus trap, focus restore */
  useEffect(() => {
    if (!open) return

    document.body.classList.add('no-scroll')
    const overlay = overlayRef.current
    const toggle = toggleRef.current
    overlay?.querySelector(FOCUSABLE)?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab' || !overlay) return
      const focusables = overlay.querySelectorAll(FOCUSABLE)
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('no-scroll')
      document.removeEventListener('keydown', onKeyDown)
      toggle?.focus()
    }
  }, [open])

  const quickItems = NAV_ITEMS.filter((item) => QUICK_LINKS.includes(item.id))

  /* Portaled to <body>: the header's backdrop-filter would otherwise become
     the containing block for position:fixed and pin the overlay to the top
     of the page instead of the viewport. */
  const overlay = createPortal(
    <div
      id="site-menu"
      ref={overlayRef}
      className={`menu-overlay${open ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={t.ui.menu}
      inert={!open}
    >
      <div className="container menu-overlay__inner">
        <div className="menu-overlay__top">
          <span className="brand" aria-hidden="true">
            <img src={mark} alt="" width="54" height="54" />
            <span className="brand__name">
              BRIDGE
              <span className="brand__tag">{t.ui.tagline}</span>
            </span>
          </span>
          <button type="button" className="menu-close" onClick={() => setOpen(false)}>
            <X size={18} aria-hidden="true" />
            <span>{t.ui.close}</span>
          </button>
        </div>

        <div className="menu-overlay__body">
          <nav aria-label={t.ui.allPages}>
            <ol className="menu-list">
              {NAV_ITEMS.map((item, i) => (
                <li key={item.id} style={{ '--stagger': `${i * 45}ms` }}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className="menu-list__link"
                    onClick={() => setOpen(false)}
                  >
                    <span className="menu-list__num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <item.icon
                      className="menu-list__icon"
                      size={22}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span className="menu-list__text">
                      <span className="menu-list__label">{t.nav[item.id]}</span>
                    </span>
                    <ArrowUpRight className="menu-list__arrow" size={20} aria-hidden="true" />
                  </NavLink>
                </li>
              ))}
            </ol>
          </nav>

          <aside className="menu-aside">
            <p className="menu-aside__title">{t.ui.aboutMenuTitle}</p>
            <p>{t.slogan}</p>
            <p className="menu-aside__title">{t.ui.getInTouchMenu}</p>
            <a href={`mailto:${t.contacts.email}`} className="menu-aside__mail">
              {t.contacts.email}
            </a>
            <p className="menu-aside__eu">{t.ui.cofunded}</p>
          </aside>
        </div>
      </div>
    </div>,
    document.body,
  )

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container site-header__bar">
        <Brand tagline={t.ui.tagline} />

        <nav className="quick-nav" aria-label={t.ui.menu}>
          <ul>
            {quickItems.map((item) => (
              <li key={item.id} className="quick-nav__item">
                <NavLink to={item.path} end={item.path === '/'} className="quick-nav__link">
                  {t.nav[item.id]}
                </NavLink>
              </li>
            ))}
            <MoreRibbon />
          </ul>
        </nav>

        <div className="site-header__actions">
          <LanguageSwitcher />
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={18} aria-hidden="true" />
            <span>{t.ui.menu}</span>
          </button>
        </div>
      </div>

      {overlay}
    </header>
  )
}
