import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'
import { useLang } from '../i18n/index.jsx'
import SectionHeader from './SectionHeader.jsx'

export default function Contacts() {
  const { t } = useLang()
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
    window.location.href = `mailto:${t.contacts.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contacts" ref={ref} className="section" aria-labelledby="contacts-title">
      <div className="container contacts">
        <div className="contacts__info">
          <SectionHeader
            index="08"
            kicker={t.nav.contacts}
            title={<span id="contacts-title">{t.nav.contacts}</span>}
          />

          <address className="contacts__list" data-reveal>
            <a className="contacts__item" href={`mailto:${t.contacts.email}`}>
              <span className="contacts__icon" aria-hidden="true">
                <Mail size={20} strokeWidth={1.8} />
              </span>
              {t.contacts.email}
            </a>
            <p className="contacts__item">
              <span className="contacts__icon" aria-hidden="true">
                <MapPin size={20} strokeWidth={1.8} />
              </span>
              {t.contacts.address}
            </p>
            <p className="contacts__item">
              <span className="contacts__icon" aria-hidden="true">
                <Phone size={20} strokeWidth={1.8} />
              </span>
              <span>
                {t.contacts.phoneLabel}{' '}
                <a href={`tel:${t.contacts.phones[0].replace(/\s/g, '')}`}>
                  {t.contacts.phones[0]}
                </a>
                {'; '}
                <a href={`tel:${t.contacts.phones[1].replace(/\s/g, '')}`}>
                  {t.contacts.phones[1]}
                </a>
              </span>
            </p>
          </address>
        </div>

        <form className="contact-form" data-reveal onSubmit={handleSubmit}>
          <h3 className="contact-form__title">{t.ui.form.title}</h3>

          <div className="contact-form__row">
            <div className="field">
              <label htmlFor="cf-name">{t.ui.form.name}</label>
              <input id="cf-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="cf-email">{t.ui.form.email}</label>
              <input id="cf-email" name="email" type="email" autoComplete="email" required />
            </div>
          </div>

          <div className="field">
            <label htmlFor="cf-subject">{t.ui.form.subject}</label>
            <input id="cf-subject" name="subject" type="text" required />
          </div>

          <div className="field">
            <label htmlFor="cf-message">{t.ui.form.message}</label>
            <textarea id="cf-message" name="message" rows="5" required></textarea>
          </div>

          <button type="submit" className="btn btn--primary">
            {t.ui.form.send}
            <Send size={16} aria-hidden="true" />
          </button>

          <p role="status" className="contact-form__status">
            {sent ? t.ui.form.sent : ''}
          </p>
        </form>
      </div>
    </section>
  )
}
