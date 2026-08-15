import { ThemeProvider } from './context/ThemeContext'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Hackathon from './components/Hackathon'
import Contact from './components/Contact'
import AIAssistant from './components/AIAssistant'
import Footer from './components/Footer'

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen transition-colors duration-300">
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Education />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <Hackathon />
          <Contact />
        </main>
        <Footer />
        <AIAssistant />
      </div>
    </ThemeProvider>
  )
}
