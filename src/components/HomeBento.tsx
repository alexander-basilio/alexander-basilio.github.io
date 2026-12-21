import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@/components/slab'
import { projects } from '@/data/projects'

/**
 * Home's showcase, desktop only (phones get HomeExplore).
 *
 * One piece of work leads: the first project with screenshots, shown large
 * and still so it can actually be read. The other pages sit beside it as a
 * quiet index - a name and one line each - instead of five more cards
 * competing with it. Nothing here moves on its own.
 *
 * The featured project and the index copy are read from src/data/, so
 * reordering projects.ts changes what leads.
 */

const featured = projects.find((p) => p.images?.length) ?? projects[0]
const shot = featured.images?.[0]

const INDEX = [
  { to: '/about', title: 'About', desc: 'Engineer by training, teacher by work.' },
  { to: '/experience', title: 'Experience', desc: 'Five years in Senior High School, plus college teaching.' },
  { to: '/teaching', title: 'Teaching', desc: 'What I bring to a classroom.' },
  {
    to: '/awards',
    title: 'Awards',
    desc: 'Teacher licensure exam passed in November 2026, plus recognition for teaching, coaching and scholarship.',
  },
]

export default function HomeBento() {
  return (
    <nav className="showcase" aria-label="Explore the portfolio">
      <Link to="/projects" className="showcase__feature">
        {shot && (
          <span className="showcase__shot">
            <img src={shot.src} alt={shot.alt} decoding="async" width={1280} height={800} />
          </span>
        )}
        <span className="showcase__caption">
          <span className="showcase__text">
            <h3 className="showcase__title">{featured.title}</h3>
            <span className="showcase__desc">{featured.desc}</span>
          </span>
          <span className="showcase__more">
            All {projects.length} projects
            <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
          </span>
        </span>
      </Link>

      <ul className="showcase__index" role="list">
        {INDEX.map(({ to, title, desc }) => (
          <li key={to}>
            <Link to={to} className="showcase__row">
              <span className="showcase__row-text">
                <h3 className="showcase__row-title">{title}</h3>
                <span className="showcase__row-desc">{desc}</span>
              </span>
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" className="showcase__arrow" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
