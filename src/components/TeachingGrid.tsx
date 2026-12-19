import type { CSSProperties } from 'react'
import { CheckCircle } from '@/components/slab'
import Autopilot, { TOOLS } from '@/components/Autopilot'
import { services, stages } from '@/data/teaching'
import type { Skill } from '@/data/skills'

/**
 * TeachingGrid - the Teaching page on one glass sheet.
 *
 * Three bands: how I work in three steps (dark plate), the five areas I
 * teach or support, and a student research project drawn as a live flow.
 * The words live in src/data/teaching.ts; the flow is in Autopilot.tsx.
 */

/** The tool marks, stacked horizontally on white tiles (same as Projects). */
function Marks({ logos }: { logos: Skill[] }) {
  return (
    <span className="bento__logos" aria-hidden="true">
      {logos.map((l) => (
        <span key={l.name} className="bento__logo">
          <img src={l.icon} alt="" width={22} height={22} decoding="async" />
        </span>
      ))}
    </span>
  )
}

/* ---------- The page ---------- */

export default function TeachingGrid() {
  return (
    <section className="pgrid sgrid" aria-labelledby="teaching-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Teaching</span>
        <h1 className="pgrid__title" id="teaching-title">
          Science, research and code, taught by doing.
        </h1>
        <p className="pgrid__lede">
          What I teach, how I plan for it, and how I support students beyond the lesson.
        </p>
      </header>

      <div className="home__glass sgrid__glass">
        {/* One dark plate, the headline on the left, the three stages wired
            in order on the right with a signal running them. */}
        <div className="sgrid__method" aria-labelledby="method-title">
          <div className="sgrid__method-copy">
            <span className="sgrid__method-eyebrow">How I work</span>
            <h2 className="sgrid__method-title" id="method-title">
              Plan. Teach. Mentor.
              <br />
              <span>In that order.</span>
            </h2>
            <p className="sgrid__method-sub">
              A clear plan, hands-on lessons, and support for every kind of learner.
            </p>
          </div>

          <ol className="sgrid__stages" role="list">
            {stages.map((s, i) => {
              const StageIcon = s.Icon
              return (
                <li key={s.index} className="sgrid__stage" style={{ '--i': i } as CSSProperties}>
                  <span className="sgrid__stage-ghost" aria-hidden="true">{s.index}</span>
                  <span className="sgrid__stage-icon" aria-hidden="true">
                    <StageIcon size={22} weight="duotone" />
                  </span>
                  <h3 className="sgrid__stage-label">{s.label}.</h3>
                  <p className="sgrid__stage-body">{s.body}</p>
                  <ul className="sgrid__stage-chips" role="list" aria-label={`${s.label} touches`}>
                    {s.chips.map((c) => (
                      <li key={c} className="sgrid__stage-chip">{c}</li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ol>
        </div>

        {/* Five cards, each carrying the marks of what it is built with. */}
        <div className="sgrid__offers">
          <div className="sgrid__offers-head">
            <h2 className="sgrid__offers-title">What I bring to a classroom.</h2>
            <p className="sgrid__offers-sub">Senior High School and college.</p>
          </div>
          <ul className="bento sgrid__services" role="list">
            {services.map((s) => (
              <li key={s.title} className="bento__card sgrid__service">
                <span className="bento__head">
                  <span className="sgrid__service-top">
                    <Marks logos={s.logos} />
                    <span className="sgrid__service-index" aria-hidden="true">{s.index} / {String(services.length).padStart(2, '0')}</span>
                  </span>
                  <span className="bento__title">{s.title}</span>
                  <span className="bento__desc">{s.description}</span>
                </span>
                <span className="sgrid__chip" aria-hidden="true">{s.chip}</span>
                <ul className="sgrid__bullets" role="list">
                  {s.bullets.map((b) => (
                    <li key={b} className="sgrid__bullet">
                      <CheckCircle size={15} weight="duotone" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        {/* The live workflow. Its caption and the tool chips sit in a header
            above the window, so the canvas gets the whole glass width. */}
        <div className="sgrid__flow">
          <header className="sgrid__flow-head">
            <div className="sgrid__flow-copy">
              <span className="sgrid__flow-eyebrow">Research, step by step</span>
              <h2 className="sgrid__flow-title">From a question to a finding.</h2>
              <p className="sgrid__flow-sub">
                The path I guide students through in a research project, including the parts where they try again.
              </p>
            </div>
            <ul className="sgrid__flow-tools" role="list" aria-label="Formats and tools used in research">
              {TOOLS.map(({ Icon: ToolIcon, label }) => (
                <li key={label} className="sgrid__flow-tool">
                  <ToolIcon size={14} weight="duotone" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </header>
          <div className="sgrid__flow-main">
            <Autopilot compact maxScale={1.08} />
          </div>
        </div>
      </div>
    </section>
  )
}
