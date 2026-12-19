import type React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, FolderOpen, User, Briefcase, Medal, Stack, Trophy, SealCheck, type Icon } from '@/components/slab'
import { projectShots } from '@/data/projects'
import { jobs, schools } from '@/data/experience'
import { awards, topAward } from '@/data/awards'
import { services } from '@/data/teaching'
import { profile } from '@/data/profile'

/**
 * Home's showcase: one card per page, each previewing what that page holds.
 * Everything here is read from src/data/, so a new project or award shows up
 * without touching this file.
 *
 * Motion is transform-only on a clipped inner track, so a card never adds
 * height and Home stays a single viewport.
 */

const AWARD_CARDS = [{ ...topAward, note: '' }, ...awards]
const PLACES = [...jobs.map((j) => j.place), ...schools.map((s) => s.name)]
const TOPICS = jobs.flatMap((j) => j.tags)

function CardHead({
  Icon,
  title,
  desc,
}: {
  Icon: Icon
  title: string
  desc: string
}) {
  return (
    <header className="bento__head">
      <span className="bento__label">
        <span className="bento__icon">
          <Icon size={20} weight="fill" aria-hidden="true" />
        </span>
        <h3 className="bento__title">{title}</h3>
      </span>
      <p className="bento__desc">{desc}</p>
      <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
    </header>
  )
}

export default function HomeBento() {
  const rows = [PLACES, TOPICS]

  return (
    <nav className="bento" aria-label="Explore the portfolio">
      {/* Projects: the project screenshots drift upward on a looped track. */}
      <Link to="/projects" className="bento__card bento__card--projects">
        <CardHead Icon={FolderOpen} title="Projects" desc="Apps, websites and student STEM work, from a working POS to Arduino labs." />
        <div className="bento__media bento__reel" aria-hidden="true">
          <div className="bento__reel-track">
            {[...projectShots, ...projectShots].map((src, i) => (
              <span key={i} className="bento__shot">
                <img src={src} alt="" loading="lazy" decoding="async" />
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* About: the photo, as a print. */}
      <Link to="/about" className="bento__card bento__card--about">
        <CardHead Icon={User} title="About" desc="Engineer by training, teacher by work." />
        <div className="bento__media bento__fan" aria-hidden="true">
          <span className="bento__photo bento__photo--solo" style={{ ['--i' as string]: 1 }}>
            <img src={profile.portraitSrc} alt="" loading="lazy" decoding="async" />
          </span>
        </div>
      </Link>

      {/* Experience: where I have worked and studied, and what I taught, in
          two rows scrolling against each other. */}
      <Link to="/experience" className="bento__card bento__card--ai">
        <CardHead Icon={Briefcase} title="Experience" desc="Five years in Senior High School, plus college teaching." />
        <div className="bento__media bento__chips" aria-hidden="true">
          {rows.map((row, r) => (
            <div key={r} className="bento__chip-row" data-dir={r ? 'right' : 'left'}>
              <div className="bento__chip-track">
                {[...row, ...row].map((label, i) => (
                  <span key={`${label}-${i}`} className="bento__chip">
                    {label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Link>

      {/* Credentials: the badge that matters, on its plate. */}
      <Link to="/awards" className="bento__card bento__card--creds">
        <CardHead Icon={Medal} title="Credentials" desc="Passed the teacher licensure exam in November 2026." />
        <div className="bento__media bento__badge" aria-hidden="true">
          <span className="bento__badge-ring">
            <SealCheck size={64} weight="duotone" color="#E0620A" />
          </span>
          <span className="bento__badge-tag">
            <SealCheck size={14} weight="fill" />
            LET Passer · TLED-ICT
          </span>
        </div>
      </Link>

      {/* Teaching: the five areas as a compact index. */}
      <Link to="/teaching" className="bento__card bento__card--services">
        <CardHead Icon={Stack} title="Teaching" desc="What I bring to a classroom." />
        <ul className="bento__media bento__offers" role="list">
          {services.map(({ Icon, title, note }, i) => (
            <li key={title} className="bento__offer" style={{ '--i': i } as React.CSSProperties}>
              <span className="bento__offer-tile">
                <Icon size={15} weight="duotone" aria-hidden="true" />
              </span>
              <span className="bento__offer-text">
                <span className="bento__offer-title">{title}</span>
                <span className="bento__offer-note">{note}</span>
              </span>
              <span className="bento__offer-num" aria-hidden="true">
                0{i + 1}
              </span>
            </li>
          ))}
        </ul>
      </Link>

      {/* Awards: cards drifting up a clipped column. */}
      <Link to="/awards" className="bento__card bento__card--quotes">
        <CardHead Icon={Trophy} title="Awards" desc="Recognition for teaching, coaching and scholarship." />
        <div className="bento__media bento__reviews" aria-hidden="true">
          <div className="bento__reviews-track">
            {[...AWARD_CARDS, ...AWARD_CARDS].map((a, i) => (
              <span key={i} className="bento__review">
                <span className="bento__review-top">
                  <a.Icon size={16} weight="fill" />
                  <b>{a.title}</b>
                </span>
                <span className="bento__review-role">{a.org}</span>
                <span className="bento__review-work">{a.when}</span>
              </span>
            ))}
          </div>
        </div>
      </Link>
    </nav>
  )
}
