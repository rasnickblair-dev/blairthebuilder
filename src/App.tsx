import './index.css'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Partnerships from './components/Partnerships'
import FeaturedWork from './components/FeaturedWork'
import Experience from './components/Experience'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Partnerships />
        <FeaturedWork />
        <Experience />
        <Contact />
      </main>
    </>
  )
}

export default App
