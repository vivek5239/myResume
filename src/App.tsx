import { useState, useEffect } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Appreciations } from './components/Appreciations'
import { Footer } from './components/Footer'
import { appConfig } from './config'
import { resumeData } from './data/resume'
import type { AccentTheme } from './types/resume'

function App() {
  const [darkMode, setDarkMode] = useState(appConfig.ui.defaultTheme !== 'light')
  const [theme, setTheme] = useState<AccentTheme>('teal')

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }

    root.classList.remove('theme-blue', 'theme-purple', 'theme-teal')
    root.classList.add(`theme-${theme}`)
  }, [darkMode, theme])

  const showAppreciations =
    appConfig.ui.showAppreciations && resumeData.appreciations.length > 0

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 selection:bg-primary/25 selection:text-foreground">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        theme={theme}
        setTheme={setTheme}
        showAppreciations={showAppreciations}
      />
      <main>
        <Hero />
        <Experience />
        <Skills />
        {showAppreciations && <Appreciations />}
      </main>
      <Footer theme={theme} setTheme={setTheme} />
    </div>
  )
}

export default App
