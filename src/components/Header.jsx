import styles from './Header.module.css'

const STAGES = [
  { n: '01', label: 'About', href: '#top' },
  { n: '02', label: 'Experience', href: '#experience' },
  { n: '03', label: 'Projects', href: '#work' },
  { n: '04', label: 'Contact', href: '#contact' },
]

export default function Header({ name, resume }) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand}>
          {name}
          <span className={styles.dot}>.</span>
        </a>
        <nav aria-label="Sections" className={styles.nav}>
          {STAGES.map((s) => (
            <a key={s.n} href={s.href} className={styles.stage}>
              <span className={styles.num}>{s.n}</span>
              {s.label}
            </a>
          ))}
        </nav>
        <a href={resume} className={styles.resume}>
          Resume PDF
        </a>
      </div>
    </header>
  )
}
