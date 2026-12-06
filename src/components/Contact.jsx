import styles from './Contact.module.css'

export default function Contact({ links }) {
  const hasEmail = !links.email.startsWith('[')
  return (
    <section id="contact" className={styles.contact}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <div className="eyebrow">04 / MONITOR · get in touch</div>
          <h2 className={styles.title}>
            Hiring an ML engineer? I’d like to hear about it.
          </h2>
        </div>
        <div className={styles.actions}>
          <a href={links.resume} className={styles.primary}>
            Download resume
          </a>
          <a
            href={hasEmail ? `mailto:${links.email}` : '#contact'}
            className={styles.secondary}
          >
            {hasEmail ? links.email : 'Email'}
          </a>
          <a href={links.github} className={styles.secondary}>
            GitHub
          </a>
          <a href={links.linkedin} className={styles.secondary}>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
