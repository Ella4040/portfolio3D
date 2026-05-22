import { useState, useEffect } from 'react'
import './styles/globals.css'
import Navbar from './components/Layout/Navbar'
import Hero from './components/Sections/Hero'
import About from './components/Sections/About'
import Skills from './components/Sections/Skills'
import Services from './components/Sections/Services'
import Projects from './components/Sections/Projects'
import Contact from './components/Sections/Contact'
import Footer from './components/Layout/Footer'
import ParticlesBackground from './components/Layout/ParticlesBackground'
import ScrollProgress from './components/UI/ScrollProgress'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simuler un temps de chargement pour les assets 
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-dark flex items-center justify-center">
        <div className="relative">
          <div className="w-24 h-24 border-4 border-transparent border-t-primary rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-gradient text-xl font-bold">Ella DOSSOU</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      <ParticlesBackground />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App