import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, Link } from 'react-router-dom'
import { ArrowUpRight, Menu, Plus, X } from 'lucide-react'
import { NAV_ITEMS, QUICK_LINKS, MORE_ITEMS } from '../nav.js'
import mark from '../assets/bridge-mark.png'

const FOCUSABLE = 'a[href], button:not([disabled])'

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="BRIDGE — home">
      <img src={mark} alt="" width="38" height="38" />
      <span className="brand__name">
        BRIDGE
        <span className="brand__tag">Supported Employment</span>
      </span>
    </Link>
  )
}

/** "+" disclosure with the sections that don't fit the header bar. */
function MoreDropdown() {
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

  return (
    <li className="more" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={`more__toggle${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls="more-menu"
        aria-label="More sections"
        onClick={() => setOpen((v) => !v)}
      >
        <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
      </button>

      <ul id="more-menu" className="more__panel" inert={!open}>
        {MORE_ITEMS.map((item, i) => (
          <li key={item.id} style={{ '--stagger': `${i * 50}ms` }}>
            <NavLink
              to={item.path}
              className="more__link"
              onClick={() => setOpen(false)}
            >
              <span className="more__icon" aria-hidden="true">
                <item.icon size={19} strokeWidth={1.8} />
              </span>
              <span className="more__text">
                <span className="more__label">{item.label}</span>
                <span className="more__desc">{item.description}</span>
              </span>
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  )
}

export default function Header() {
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
      aria-label="Site menu"
      inert={!open}
    >
      <div className="container menu-overlay__inner">
        <div className="menu-overlay__top">
          <span className="brand" aria-hidden="true">
            <img src={mark} alt="" width="38" height="38" />
            <span className="brand__name">
              BRIDGE
              <span className="brand__tag">Supported Employment</span>
            </span>
          </span>
          <button type="button" className="menu-close" onClick={() => setOpen(false)}>
            <X size={18} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div className="menu-overlay__body">
          <nav aria-label="All pages">
            <ol className="menu-list">
              {NAV_ITEMS.map((item, i) => (
                <li key={item.id} style={{ '--stagger': `${i * 45}ms` }}>
                  <NavLink
                    to={item.path}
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
                      <span className="menu-list__label">{item.label}</span>
                      <span className="menu-list__desc">{item.description}</span>
                    </span>
                    <ArrowUpRight className="menu-list__arrow" size={20} aria-hidden="true" />
                  </NavLink>
                </li>
              ))}
            </ol>
          </nav>

          <aside className="menu-aside">
            <p className="menu-aside__title">About the project</p>
            <p>
              BRIDGE builds pathways to inclusive employment across Europe
              through the Supported Employment model.
            </p>
            <p className="menu-aside__title">Get in touch</p>
            <a href="mailto:info@bridge-project.eu" className="menu-aside__mail">
              info@bridge-project.eu
            </a>
            <p className="menu-aside__eu">Co-funded by the European Union</p>
          </aside>
        </div>
      </div>
    </div>,
    document.body,
  )

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container site-header__bar">
        <Brand />

        <nav className="quick-nav" aria-label="Primary">
          <ul>
            {quickItems.map((item) => (
              <li key={item.id} className="quick-nav__item">
                <NavLink to={item.path} end={item.path === '/'} className="quick-nav__link">
                  {item.label}
                </NavLink>
              </li>
            ))}
            <MoreDropdown />
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          <Menu size={18} aria-hidden="true" />
          <span>Menu</span>
        </button>
      </div>

      {overlay}
    </header>
  )
}
