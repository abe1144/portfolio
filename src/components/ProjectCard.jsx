import styles from './ProjectCard.module.css'

export default function ProjectCard({ project, onOpen }) {
  const [headline] = project.metrics
  return (
    <button
      type="button"
      className={styles.card}
      onClick={onOpen}
      aria-haspopup="dialog"
    >
      <span className={styles.eyebrow}>{project.eyebrow}</span>
      <span className={styles.title}>{project.title}</span>
      <span className={styles.summary}>{project.summary}</span>
      {headline && (
        <span className={styles.metric}>
          <span className={styles.metricLabel}>{headline.label}</span>
          <span className={styles.metricValue}>{headline.value}</span>
        </span>
      )}
      <span className={styles.footer}>
        <span className={styles.tags}>
          {project.tags.slice(0, 3).join(' · ')}
        </span>
        <span className={styles.cta}>Inspect →</span>
      </span>
    </button>
  )
}
