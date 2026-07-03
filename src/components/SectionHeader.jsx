/**
 * Shared section intro: kicker + title + optional lead,
 * with a giant ghost index number behind for visual rhythm.
 */
export default function SectionHeader({ index, kicker, title, lead, align = 'left' }) {
  return (
    <div className={`section-header section-header--${align}`} data-reveal>
      <span className="section-header__ghost" aria-hidden="true">
        {index}
      </span>
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {lead && <p className="section-header__lead">{lead}</p>}
    </div>
  )
}
