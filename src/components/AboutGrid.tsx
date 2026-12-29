import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, SealCheck, GraduationCap } from '@/components/slab'
import { profile } from '@/data/profile'
import { skills as s, type Skill } from '@/data/skills'

/**
 * AboutGrid - the About view as a fixed viewport.
 *
 * One glass sheet, two columns: who you are on the left, your photo
 * on the right. Sized to the panel, so nothing here scrolls.
 *
 * The left column is a ladder, not a paragraph block: one display statement,
 * one line of context, then the four things you do - each carrying the marks
 * of the tools it is built with. The tools are the proof, so they are the
 * visual. The marks come from src/data/skills.ts.
 */

type Capability = {
  index: string
  title: string
  marks: Skill[]
}

const CAPABILITIES: Capability[] = [
  {
    index: '01',
    title: 'Science and research teacher',
    marks: [s.lab, s.imrad, s.apa, s.jamovi],
  },
  {
    index: '02',
    title: 'Programming teacher',
    marks: [s.java, s.js, s.cpp, s.html, s.css],
  },
  {
    index: '03',
    title: 'STEM coach',
    marks: [s.arduino, s.c, s.lab],
  },
  {
    index: '04',
    title: 'Course and lesson designer',
    marks: [s.lessons, s.imrad],
  },
]

export default function AboutGrid() {
  return (
    <section className="pgrid agrid" aria-labelledby="about-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">About</span>
        <h1 className="pgrid__title" id="about-title">
          {`Hi, I’m ${profile.firstName}.`}
        </h1>
        <p className="pgrid__lede">
          Computer Engineering graduate, STEM educator and competition coach.
        </p>
      </header>

      <div className="home__glass agrid__glass">
        <div className="agrid__copy">
          <p className="agrid__lead">
            I bring engineering into the classroom.
            <span> And a teacher’s patience into every project.</span>
          </p>

          <p className="agrid__note">
            I taught Senior High School science and research for five years at{' '}
            <strong>Tanza National Trade School</strong>, after teaching engineering and
            computing subjects at <strong>Cavite State University</strong>. My interest now is{' '}
            <strong>higher education</strong>: good instruction, and students who grow from it.
          </p>

          <ul className="agrid__caps" role="list">
            {CAPABILITIES.map((c) => (
              <li key={c.index} className="agrid__cap">
                <span className="agrid__cap-marks">
                  {c.marks.map((m, i) => (
                    <span
                      key={m.name}
                      className="agrid__mark"
                      style={{ '--i': c.marks.length - i } as CSSProperties}
                    >
                      <img src={m.icon} alt={m.name} loading="lazy" decoding="async" />
                    </span>
                  ))}
                </span>
                <span className="agrid__cap-title">{c.title}</span>
                <span className="agrid__cap-index" aria-hidden="true">
                  {c.index}
                </span>
              </li>
            ))}
          </ul>

          {/* One plate, two cells sharing a mark / title / meta anatomy. */}
          <div className="agrid__bar">
            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <SealCheck size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">LET Passer (TLED-ICT)</span>
                <span className="agrid__cell-meta">PRC · November 2026</span>
              </span>
            </span>

            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <MapPin size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">{profile.location}</span>
                <span className="agrid__cell-meta">Philippines · GMT+8</span>
              </span>
            </span>

            <Link className="agrid__cell agrid__cell--wide" to="/experience">
              <span className="agrid__cell-mark">
                <GraduationCap size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">BS Computer Engineering</span>
                <span className="agrid__cell-meta">Cavite State University · DOST JLSS scholar</span>
              </span>
              <ArrowUpRight className="agrid__cell-go" size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="agrid__portrait">
          <img
            src={profile.portraitSrc}
            alt={`Portrait of ${profile.name}`}
            loading="eager"
            decoding="async"
            width={860}
            height={1119}
          />
        </div>
      </div>
    </section>
  )
}
