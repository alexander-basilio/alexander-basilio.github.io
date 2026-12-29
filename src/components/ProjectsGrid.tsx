import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, X, CursorClick, CheckCircle } from '@/components/slab'
import { projects, type Project, type ProjectCat } from '@/data/projects'
import { useIsPhone } from '@/hooks/useMediaQuery'

/**
 * Projects: one card per entry in src/data/projects.ts, each opening its
 * details in a near-fullscreen dialog. Entries with screenshots get a wide
 * card with a moving reel; the rest show their topics. The grid adds rows as
 * the list grows, so a new project is a data edit only.
 */

const FILTERS: { key: ProjectCat | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'software', label: 'Software' },
  { key: 'stem', label: 'STEM' },
  { key: 'teaching', label: 'Teaching' },
]

/** The icon tile, or the real marks stacked horizontally in its place. */
function Marks({ p }: { p: Project }) {
  if (!p.logos?.length) {
    return (
      <span className="bento__icon pf-icon">
        <p.Icon size={22} weight="fill" aria-hidden="true" />
      </span>
    )
  }
  return (
    <span className="bento__logos" aria-hidden="true">
      {p.logos.map((l) => (
        <span key={l.name} className="bento__logo">
          <img src={l.icon} alt="" width={22} height={22} decoding="async" />
        </span>
      ))}
    </span>
  )
}

function Preview({ p }: { p: Project }) {
  if (p.images?.length) {
    return (
      <span className="bento__media bento__reel" aria-hidden="true">
        <span className="bento__reel-track">
          {[...p.images, ...p.images].map((im, i) => (
            <span key={i} className="bento__shot">
              <img src={im.src} alt="" loading="lazy" decoding="async" />
            </span>
          ))}
        </span>
      </span>
    )
  }
  return (
    <span className="bento__media pf-tags" aria-hidden="true">
      {p.tags.map((t) => (
        <span key={t} className="bento__chip">{t}</span>
      ))}
    </span>
  )
}

/* ---------- Dialog ----------
   A backdrop, a close button in the corner, and the work. No panel, no
   header: ProjectDetail brings its own window. */
function ProjectModal({ project, onClose, children }: { project: Project; onClose: () => void; children: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div
      className="pmodal"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <button ref={closeRef} type="button" className="pmodal__close" onClick={onClose} aria-label="Close">
        <X size={18} weight="bold" />
      </button>
      <div className="pmodal__stage">{children}</div>
    </div>,
    document.body,
  )
}

/** What the dialog shows: the story on one side, the screenshots below. */
function ProjectDetail({ p }: { p: Project }) {
  return (
    <div className="ppanel ppanel--window">
      <div className="ppanel__bar">
        <span className="ppanel__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ppanel__url">
          <span className="ppanel__url-host">{p.title}</span>
        </span>
      </div>
      <div className="ppanel__scroll" tabIndex={0} role="region" aria-label={`${p.title} details`}>
        <article className="pf-detail">
          <header className="pf-detail__head">
            <span className="pgrid__eyebrow">{p.kicker}</span>
            <h2 className="pf-detail__title">{p.title}</h2>
            <p className="pf-detail__about">{p.about}</p>
            <ul className="tgrid__client-tags" role="list">
              {p.tags.map((t) => (
                <li key={t} className="tgrid__client-tag">{t}</li>
              ))}
            </ul>
            {p.link && (
              <a className="home__cta pf-detail__link" href={p.link.href} target="_blank" rel="noopener noreferrer">
                {p.link.label}
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            )}
          </header>
          <ul className="pf-detail__points" role="list">
            {p.points.map((pt) => (
              <li key={pt}>
                <CheckCircle size={20} weight="duotone" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          {p.images && (
            <div className="pf-detail__shots">
              {p.images.map((im) => (
                <img key={im.src} src={im.src} alt={im.alt} width={1280} height={800} loading="lazy" decoding="async" />
              ))}
            </div>
          )}
        </article>
      </div>
    </div>
  )
}

/* ---------- The page ---------- */

export default function ProjectsGrid() {
  const [open, setOpen] = useState<Project | null>(null)
  const phone = useIsPhone()
  const [cat, setCat] = useState<ProjectCat | 'all'>('all')
  const shown = projects.filter((p) => !phone || cat === 'all' || p.cat === cat)
  const triggerRef = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(null)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  return (
    <section className="pgrid pf-projects" aria-labelledby="projects-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Projects</span>
        <h1 className="pgrid__title" id="projects-title">
          Built for work, for class and for students.
        </h1>
        <p className="pgrid__lede">Apps I planned and directed, with AI writing the code, and the STEM work I have led. Open a card for the details.</p>
      </header>

      {phone && (
        <div className="pfilter" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className="pfilter__btn"
              aria-pressed={cat === f.key}
              onClick={() => setCat(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <div className="home__glass pgrid__glass">
        <span className="pgrid__hint" aria-hidden="true">
          <CursorClick size={14} weight="duotone" />
          Click a card to open it
        </span>
        <div className="bento bento--projects">
          {shown.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`bento__card bento__card--btn${p.images?.length ? ' bento__card--wide' : ''}`}
              onClick={(e) => {
                triggerRef.current = e.currentTarget
                setOpen(p)
              }}
              aria-haspopup="dialog"
            >
              <span className="bento__head">
                <Marks p={p} />
                <span className="bento__kicker">{p.kicker}</span>
                <span className="bento__title">{p.title}</span>
                <span className="bento__desc">{p.desc}</span>
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
              </span>
              <Preview p={p} />
            </button>
          ))}
        </div>
      </div>

      {open && (
        <ProjectModal project={open} onClose={close}>
          <ProjectDetail p={open} />
        </ProjectModal>
      )}
    </section>
  )
}
