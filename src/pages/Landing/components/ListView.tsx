import { Link } from 'react-router-dom'
import { PROJECTS } from '@/data/projects'

interface ListViewProps {
  onOpen3d: () => void
}

function ArrowIcon() {
  return (
    <svg className="lv-arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function ListView({ onOpen3d }: ListViewProps) {
  return (
    <div className="lv">
      <header className="lv-header">
        <div className="lv-header-inner">
          <span className="lv-brand">Wonho Lee · Portfolio</span>
          <nav className="lv-contact" aria-label="Contact links">
            <a href="mailto:lwh970924@gmail.com">Email</a>
            <a href="https://github.com/pabang0620" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="lv-main">
        <section className="lv-intro">
          <p className="lv-eyebrow">Internal tools · 2023 - 2026</p>
          <h1 className="lv-title">Ten internal tools, rebuilt as one live demo</h1>
          <p className="lv-body">
            I built these as one of two engineers at a 150-person marketing agency, where 120 people used
            them every day - a no-code page builder, an internal CRM, an ad-performance dashboard, and more.
            The original code belongs to the company, so I rebuilt the tooling here with sample data.
          </p>
          <p className="lv-note">No login needed. Module UI text is in Korean, as the originals were.</p>
          <button type="button" className="lv-3d-btn" onClick={onOpen3d}>
            View in 3D
          </button>
        </section>

        <ol className="lv-list">
          {PROJECTS.map((project, index) => (
            <li key={project.key}>
              <Link className="lv-item" to={project.path}>
                <span className="lv-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="lv-text">
                  <span className="lv-name-row">
                    <span className="lv-name">{project.name}</span>
                    <span className="lv-tag">{project.tag}</span>
                  </span>
                  <span className="lv-desc">{project.description}</span>
                </span>
                <ArrowIcon />
              </Link>
            </li>
          ))}
        </ol>
      </main>
    </div>
  )
}
