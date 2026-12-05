import About from "./components/About"
import Contact from "./components/Contact"
import Experience from "./components/Experience"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Nav from "./components/Nav"
import Notes from "./components/Notes"
import Work from "./components/Work"

export default function App() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Nav />
      <main id="content">
        <Hero />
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
