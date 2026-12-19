import { Briefcase, CheckCircle, GraduationCap } from '@/components/slab'
import { jobs, schools } from '@/data/experience'

/** Experience - jobs as a timeline, then education. Data: src/data/experience.ts */
export default function ExperienceGrid() {
  return (
    <section className="pgrid pf-exp" aria-labelledby="experience-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Experience</span>
        <h1 className="pgrid__title" id="experience-title">
          From college lectures to high school labs.
        </h1>
        <p className="pgrid__lede">Where I have taught, what I did there, and where I studied.</p>
      </header>

      <div className="home__glass pf-exp__glass">
        <h2 className="pf-exp__label">
          <Briefcase size={18} weight="fill" aria-hidden="true" />
          Work
        </h2>
        <ol className="pf-exp__jobs" role="list">
          {jobs.map((j) => (
            <li key={j.place} className="pf-job">
              <div className="pf-job__side">
                <span className="pf-job__when">{j.when}</span>
                <span className="pf-job__where">{j.where}</span>
              </div>
              <div className="pf-job__main">
                <h3 className="pf-job__role">{j.role}</h3>
                <p className="pf-job__place">{j.place}</p>
                <ul className="pf-job__points" role="list">
                  {j.points.map((p) => (
                    <li key={p}>
                      <CheckCircle size={17} weight="duotone" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <ul className="tgrid__client-tags" role="list" aria-label="Subjects and areas">
                  {j.tags.map((t) => (
                    <li key={t} className="tgrid__client-tag">{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="pf-exp__label">
          <GraduationCap size={18} weight="fill" aria-hidden="true" />
          Education
        </h2>
        <ul className="pf-exp__schools" role="list">
          {schools.map((s) => (
            <li key={s.name} className="pf-school">
              <span className="pf-job__when">{s.when}</span>
              <h3 className="pf-job__role">{s.what}</h3>
              <p className="pf-job__place">{s.name}</p>
              <p className="pf-job__where">{s.where}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
