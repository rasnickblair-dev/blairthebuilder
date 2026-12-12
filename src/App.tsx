import { useEffect } from "react"
import About from "./components/About"
import Contact from "./components/Contact"
import Experience from "./components/Experience"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import HowIBuild from "./components/HowIBuild"
import Nav from "./components/Nav"
import Notes from "./components/Notes"
import Work from "./components/Work"

export default function App() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id || id.startsWith("note-")) return
    const target = document.getElementById(id)
    if (!target) return
    const top = target.getBoundingClientRect().top
    if (top < 0 || top > window.innerHeight * 0.5) target.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Nav />
      <main id="content">
        <Hero />
        <HowIBuild />
        <About />
        <Work />
        <Experience />
        <Notes />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
