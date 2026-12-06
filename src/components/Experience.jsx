import styles from './Experience.module.css'

export default function Experience({ jobs, education }) {
  return (
    <section id="experience" className="container">
      <div className="sectionHead">
        <h2>Experience</h2>
        <span>02 / FEATURES · where the skills came from</span>
      </div>
      <ol className={styles.list}>
        {jobs.map((job) => (
          <li key={`${job.org}-${job.dates}`} className={styles.item}>
            <div className={styles.dates}>
              <span
                className={`${styles.dot} ${job.current ? styles.current : ''}`}
                aria-hidden="true"
              />
              {job.dates}
            </div>
            <div className={styles.body}>
              <h3 className={styles.role}>
                {job.role} <span className={styles.org}>· {job.org}</span>
              </h3>
              <div className={styles.place}>{job.place}</div>
              <p className={styles.summary}>{job.summary}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={styles.education}>Education · {education}</p>
    </section>
  )
}
