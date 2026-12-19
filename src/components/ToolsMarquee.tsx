import { skillList } from '@/data/skills'

/**
 * The skills strip on Home. The list comes from src/data/skills.ts and is
 * rendered twice so the CSS loop (-50%) has no visible seam. The moving track
 * is hidden from screen readers, which get the plain list below it.
 */
const doubled = [...skillList, ...skillList]

export default function ToolsMarquee() {
  return (
    <section className="tools-marquee" aria-label="Skills and tools" data-reveal>
      <div className="tools-marquee__track" aria-hidden="true">
        {doubled.map((skill, i) => (
          <div key={`${skill.name}-${i}`} className="tools-marquee__item">
            {/* display: contents on desktop, a rounded app-icon tile on phones */}
            <span className="tools-marquee__tile">
              <img className="tools-marquee__img" src={skill.icon} alt="" loading="lazy" decoding="async" width={20} height={20} />
            </span>
            <span className="tools-marquee__label">{skill.name}</span>
          </div>
        ))}
      </div>
      <ul className="sr-only">
        {skillList.map((s) => (
          <li key={s.name}>{s.name}</li>
        ))}
      </ul>
    </section>
  )
}
