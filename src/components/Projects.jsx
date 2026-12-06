import { useState } from 'react'
import ProjectCard from './ProjectCard'
import ProjectDialog from './ProjectDialog'
import styles from './Projects.module.css'

export default function Projects({ projects }) {
  const [openId, setOpenId] = useState(null)
  const openIndex = projects.findIndex((p) => p.id === openId)

  return (
    <section id="work" className="container">
      <div className="sectionHead">
        <h2>Projects</h2>
        <span>03 / TRAIN → SERVE · click a card to inspect</span>
      </div>
      <div className={styles.grid}>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={() => setOpenId(p.id)} />
        ))}
      </div>
      <ProjectDialog
        project={openIndex >= 0 ? projects[openIndex] : null}
        figNumber={openIndex + 1}
        onClose={() => setOpenId(null)}
      />
    </section>
  )
}
