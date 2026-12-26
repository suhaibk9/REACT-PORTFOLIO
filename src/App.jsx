//https://drive.google.com/file/d/1BOdLC9pFRG_UayZSad0XO36CHN-wKGBv/view?usp=sharing
import { useEffect } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { Navbar, Hero } from './components/organisms'
import {
  About,
  Experience,
  Projects,
  Education,
  Contact,
  Footer
} from './components/sections'
import './index.css'

function App() {
  useEffect(() => {
    // Scroll animation observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -60px 0px' }
    )

    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <ThemeProvider>
      {/* Hero backdrop */}
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="animated-bg" aria-hidden="true">
        <div className="bg-grid"></div>
        <div className="bg-glow"></div>
      </div>

      <Navbar />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  )
}

export default App
