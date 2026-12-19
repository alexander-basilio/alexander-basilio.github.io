import { awards, topAward } from '@/data/awards'
import { profile } from '@/data/profile'

/**
 * Awards - the latest recognition beside the photo, the rest as a ledger.
 * Data: src/data/awards.ts. Styles: testimonials-grid.css (.tgrid), which
 * this page took over from the template's testimonials view.
 */
export default function AwardsGrid() {
  return (
    <section className="pgrid tgrid pf-awards" aria-labelledby="awards-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Awards</span>
        <h1 className="pgrid__title" id="awards-title">
          Recognized for teaching and coaching.
        </h1>
        <p className="pgrid__lede">Awards, licensure and the scholarship that got me started.</p>
      </header>

      <div className="home__glass tgrid__glass">
        <figure className="tgrid__reel">
          <div className="tgrid__stage">
            <img className="tgrid__cover-img" src={profile.portraitSrc} alt={`Portrait of ${profile.name}`} decoding="async" />
            <span className="tgrid__cover-shade" aria-hidden="true" />
            <figcaption className="tgrid__cover-meta">
              <topAward.Icon className="pf-awards__medal" size={40} weight="duotone" aria-hidden="true" />
              <span className="pf-awards__top">{topAward.title}</span>
              <span className="tgrid__cover-sub">{topAward.org} · {topAward.when}</span>
            </figcaption>
          </div>
        </figure>

        <div className="tgrid__ledger">
          <ul className="tgrid__clients" role="list">
            {awards.map((a, i) => (
              <li key={a.title} className="tgrid__client">
                <span className="tgrid__client-ghost" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="tgrid__client-mark" aria-hidden="true">
                  <a.Icon size={26} weight="duotone" />
                </span>
                <span className="tgrid__client-body">
                  <span className="tgrid__client-head">
                    <span className="tgrid__client-name">{a.title}</span>
                    <span className="tgrid__client-role">{a.when}</span>
                  </span>
                  <span className="pf-awards__org">{a.org}</span>
                  <span className="tgrid__client-daily">{a.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
