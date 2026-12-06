import styles from './PipelineDiagram.module.css'

function Arrow() {
  return (
    <svg
      className={styles.arrow}
      aria-hidden="true"
      width="20"
      height="16"
      viewBox="0 0 20 16"
    >
      <path
        d="M2 8h14M11 3l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function PipelineDiagram({ steps, caption, figNumber }) {
  return (
    <figure className={styles.figure}>
      <ol className={styles.steps} aria-label="Pipeline stages, in order">
        {steps.map((step, i) => (
          <li key={step.title} className={styles.stepWrap}>
            <div
              className={`${styles.step} ${step.highlight ? styles.highlight : ''}`}
            >
              {step.title}
              <small>{step.detail}</small>
            </div>
            {i < steps.length - 1 && <Arrow />}
          </li>
        ))}
      </ol>
      <figcaption className={styles.caption}>
        fig {figNumber} · {caption}
      </figcaption>
    </figure>
  )
}
