import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

/** Floating back-to-top button; appears once the page has been scrolled. */
export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      className={`back-top${show ? ' is-visible' : ''}`}
      aria-label="Back to top"
      onClick={scrollTop}
      inert={!show}
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  )
}
