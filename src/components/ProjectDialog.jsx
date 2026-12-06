import { useEffect, useRef } from 'react'
import PipelineDiagram from './PipelineDiagram'
import styles from './ProjectDialog.module.css'

// Native <dialog>: focus trapping and Esc-to-close come from the browser.
export default function ProjectDialog({ project, figNumber, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  const closeOnBackdrop = (e) => {
    if (e.target === ref.current) onClose()
  }

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      onClose={onClose}
      onClick={closeOnBackdrop}
      aria-labelledby="project-dialog-title"
    >
      {project && (
        <article className={styles.panel}>
          <div className={styles.head}>
            <div>
              <div className="eyebrow">inspect › {project.eyebrow}</div>
              <h3 id="project-dialog-title" className={styles.title}>
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={onClose}
              aria-label="Close project details"
            >
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 14 14"
              >
                <path
                  d="M2 2l10 10M12 2L2 12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <p className={styles.body}>{project.body}</p>
          <div className={styles.metrics}>
            {project.metrics.map((m) => (
              <div key={m.label} className={styles.metric}>
                <div className={styles.metricLabel}>{m.label}</div>
                <div className={styles.metricValue}>{m.value}</div>
              </div>
            ))}
          </div>
          <PipelineDiagram
            steps={project.pipeline}
            caption={project.caption}
            figNumber={figNumber}
          />
          <div className={styles.foot}>
            {project.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
            <span className={styles.spacer} />
            {project.links.map((l) => (
              <a key={l.label} href={l.href} className={styles.link}>
                {l.label}
              </a>
            ))}
          </div>
        </article>
      )}
    </dialog>
  )
}
