import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import SectionHeader from './SectionHeader.jsx'

const CONTACT_EMAIL = 'info@bridge-project.eu'

/* lucide-react dropped brand icons, so LinkedIn ships inline */
function LinkedinIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </svg>
  )
}

export default function Contacts() {
  const ref = useReveal()
  const [sent, setSent] = useState(false)

  /* No backend yet: hand the message to the visitor's mail client. */
  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const subject = encodeURIComponent(`[BRIDGE website] ${data.get('subject')}`)
    const body = encodeURIComponent(
      `${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`,
    )
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contacts" ref={ref} className="section" aria-labelledby="contacts-title">
      <div className="container contacts">
        <div className="contacts__info">
          <SectionHeader
            index="08"
            kicker="Contacts"
            title={<span id="contacts-title">Talk to the team</span>}
            lead="Questions, partnership ideas or press enquiries — we answer every message."
          />

          <address className="contacts__list" data-reveal>
            <a className="contacts__item" href={`mailto:${CONTACT_EMAIL}`}>
              <span className="contacts__icon" aria-hidden="true">
                <Mail size={20} strokeWidth={1.8} />
              </span>
              {CONTACT_EMAIL}
            </a>
            <a className="contacts__item" href="tel:+351210000000">
              <span className="contacts__icon" aria-hidden="true">
                <Phone size={20} strokeWidth={1.8} />
              </span>
              +351 210 000 000
            </a>
            <p className="contacts__item">
              <span className="contacts__icon" aria-hidden="true">
                <MapPin size={20} strokeWidth={1.8} />
              </span>
              Rua do Exemplo 123, 1000-001 Lisboa, Portugal
            </p>
            <a
              className="contacts__item"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contacts__icon" aria-hidden="true">
                <LinkedinIcon />
              </span>
              Follow BRIDGE on LinkedIn
            </a>
          </address>
        </div>

        <form className="contact-form" data-reveal onSubmit={handleSubmit}>
          <h3 className="contact-form__title">Send us a message</h3>

          <div className="contact-form__row">
            <div className="field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" name="email" type="email" autoComplete="email" required />
            </div>
          </div>

          <div className="field">
            <label htmlFor="cf-subject">Subject</label>
            <input id="cf-subject" name="subject" type="text" required />
          </div>

          <div className="field">
            <label htmlFor="cf-message">Message</label>
            <textarea id="cf-message" name="message" rows="5" required></textarea>
          </div>

          <button type="submit" className="btn btn--primary">
            Send message
            <Send size={16} aria-hidden="true" />
          </button>

          <p role="status" className="contact-form__status">
            {sent ? 'Your email app should now open with the message ready to send.' : ''}
          </p>
        </form>
      </div>
    </section>
  )
}
