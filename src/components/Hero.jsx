import { useTypewriter } from '../hooks/useTypewriter'
import styles from './Hero.module.css'

export default function Hero({ site }) {
  const typed = useTypewriter(site.typedPhrases)
  const facts = [
    { k: 'based in', v: site.location },
    { k: 'experience', v: '4 yrs DS, banking' },
    { k: 'looking for', v: site.lookingFor },
    {
      k: 'code',
      v: <a href={site.links.github}>github/abe1144</a>,
    },
  ]

  return (
    <section id="top" className={`container ${styles.hero}`}>
      <div className={styles.copy}>
        <div className="eyebrow">
          01 / INGEST · {site.name}, {site.role}
        </div>
        <h1 className={styles.title}>
          <span className="visually-hidden">
            {site.typedPrefix} {site.typedPhrases.join(', ')}
          </span>
          <span aria-hidden="true">
            {site.typedPrefix} <span className={styles.typed}>{typed}</span>
            <span className={styles.caret}>▍</span>
          </span>
        </h1>
        <p className={styles.intro}>{site.intro}</p>
      </div>
      <dl className={styles.facts}>
        {facts.map((f) => (
          <div key={f.k} className={styles.fact}>
            <dt>{f.k}</dt>
            <dd>{f.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
