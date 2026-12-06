import Header from './components/Header'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import site from './data/site.json'
import experience from './data/experience.json'
import projects from './data/projects.json'

export default function App() {
  return (
    <>
      <Header name={site.name} resume={site.links.resume} />
      <main>
        <Hero site={site} />
        <Experience jobs={experience} education={site.education} />
        <Projects projects={projects} />
      </main>
      <Contact links={site.links} />
    </>
  )
}
