import { useEffect, useRef } from 'react'

const easeOut = (t) => 1 - Math.pow(1 - t, 3)

/**
 * Animates a number (with optional suffix, e.g. "500+") from 0 when it
 * scrolls into view. Falls back to the static value under reduced motion.
 */
export default function CountUp({ value, duration = 1500 }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const match = String(value).match(/^(\d+)(.*)$/)
    if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const target = parseInt(match[1], 10)
    const suffix = match[2]
    let raf

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration)
          el.textContent = Math.round(easeOut(progress) * target) + suffix
          if (progress < 1) raf = requestAnimationFrame(tick)
        }
        el.textContent = `0${suffix}`
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )

    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      el.textContent = String(value)
    }
  }, [value, duration])

  return <span ref={ref}>{value}</span>
}
