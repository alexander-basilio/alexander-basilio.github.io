import { Link } from 'react-router-dom'
import { SealCheck, CaretRight } from '@/components/slab'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import QuickMenu from './QuickMenu'

/**
 * Home on a phone, the parts the rail and the bento used to carry:
 *
 *   HomeProfile  avatar, name, verified mark, handle and the QuickMenu
 *                (theme + accessibility) - the rail's identity block, laid flat
 *   HomeStats    three proof facts (profile.stats), each named by a glyph so
 *                it reads at a glance
 *   HomeExplore  one shelf card per rail view in a snap row, then the
 *                newest project with its screenshot
 */

export function HomeProfile() {
  return (
    <header className="hprofile">
      <img className="hprofile__avatar" src={profile.avatarSrc} alt="" width={56} height={56} />
      <div className="hprofile__who">
        <span className="hprofile__name">
          {profile.name}
          <SealCheck size={16} weight="fill" className="hprofile__verified" aria-label={profile.verifiedLabel} />
        </span>
        <span className="hprofile__handle">
          {profile.handle} · {profile.role}
        </span>
      </div>
      <QuickMenu className="hprofile__menu" />
    </header>
  )
}

export function HomeStats() {
  return (
    <ul className="hstats" role="list">
      {profile.stats.map(({ value, label, Icon }, i) => (
        <li key={i}>
          <Icon className="hstats__icon" size={18} weight="duotone" aria-hidden="true" />
          <b className="hstats__value">{value}</b>
          <span className="hstats__label">{label}</span>
        </li>
      ))}
    </ul>
  )
}

const featured = projects[0]

const TILES = [
  { n: '01', label: 'Projects', to: '/projects', title: 'Things I have built', desc: 'Apps, websites and student STEM work.', img: '/shots/pos/order.webp' },
  // Real photos, cropped by `pos` so the subject stays in frame.
  { n: '02', label: 'Teaching', to: '/teaching', title: 'Plan. Teach. Mentor.', desc: 'Science, research and programming.', img: '/photos/teaching-class.jpg', pos: '50% 40%' },
  { n: '03', label: 'Experience', to: '/experience', title: 'Five years in the classroom', desc: 'Senior High School and college.', img: '/photos/experience-graduation.jpg', pos: '50% 62%' },
  { n: '04', label: 'Awards', to: '/awards', title: 'Outstanding Teacher 2026', desc: 'Awards, scholarship and licensure.', img: '/photos/awards-outstanding-teacher.jpg', pos: '42% 55%' },
  { n: '05', label: 'About', to: '/about', title: `Hi, I'm ${profile.firstName}.`, desc: 'Engineer by training, teacher by work.', img: profile.portraitSrc },
] as const

export function HomeExplore() {
  return (
    <>
      <div className="hsec">
        <h2 className="hsec__title">Explore</h2>
      </div>
      <ul className="htiles" role="list">
        {TILES.map((t) => (
          <li key={t.to}>
            <Link to={t.to} className="htile">
              <span className="htile__media">
                <img className="htile__img" src={t.img} alt="" loading="lazy" style={'pos' in t ? { objectPosition: t.pos } : undefined} />
              </span>
              <span className="htile__body">
                <span className="htile__n">{t.n} {t.label}</span>
                <span className="htile__title">{t.title}</span>
                <span className="htile__desc">{t.desc}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* A header that links carries its chevron on the title itself. */}
      <div className="hsec">
        <h2 className="hsec__title">
          <Link to="/projects" className="hsec__link">
            Featured project
            <CaretRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </h2>
      </div>
      <Link to="/projects" className="hproof">
        <span className="hproof__stage hproof__stage--shot">
          <img src={featured.images?.[0].src} alt="" loading="lazy" />
        </span>
        <span className="hproof__copy">
          <span className="hproof__title">{featured.title}: {featured.desc}</span>
          <span className="hproof__meta">{featured.kicker}</span>
        </span>
      </Link>
    </>
  )
}
