import { skillList } from '@/data/skills'

/**
 * The skills strip on Home. The list comes from src/data/skills.ts.
 *
 * It holds still: a wrapped row on desktop, a row you swipe yourself on
 * phones (see showcase.css). It used to loop forever, which made the names
 * hard to read and gave visitors no way to stop it. The class names keep
 * their old "marquee" prefix so the existing styles still apply.
 */
export default function ToolsMarquee() {
  return (
    <section className="tools-marquee" aria-label="Skills and tools" data-reveal>
      <ul className="tools-marquee__track" role="list">
        {skillList.map((skill) => (
          <li key={skill.name} className="tools-marquee__item">
            {/* display: contents on desktop, a rounded app-icon tile on phones */}
            <span className="tools-marquee__tile">
              <img className="tools-marquee__img" src={skill.icon} alt="" loading="lazy" decoding="async" width={20} height={20} />
            </span>
            <span className="tools-marquee__label">{skill.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
