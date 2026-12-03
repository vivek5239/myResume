import { useEffect, useState } from 'react'
import { Moon, Sun, Menu, X, Download } from 'lucide-react'
import { appConfig } from '../config'
import { resumeData } from '../data/resume'
import type { AccentTheme } from '../types/resume'

interface NavbarProps {
  darkMode: boolean
  setDarkMode: (value: boolean) => void
  theme: AccentTheme
  setTheme: (value: AccentTheme) => void
  showAppreciations?: boolean
}

const ACCENTS: { id: AccentTheme; label: string; dot: string }[] = [
  { id: 'teal', label: 'Teal accent', dot: 'bg-teal-500' },
  { id: 'blue', label: 'Blue accent', dot: 'bg-blue-500' },
  { id: 'purple', label: 'Purple accent', dot: 'bg-purple-500' },
]

export const Navbar = ({
  darkMode,
  setDarkMode,
  theme,
  setTheme,
  showAppreciations = true,
}: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  const navLinks = [
    { name: 'Overview', id: 'home', href: '#home' },
    { name: 'Experience', id: 'experience', href: '#experience' },
    { name: 'Skills', id: 'skills', href: '#skills' },
    ...(showAppreciations
      ? [{ name: 'Appreciations', id: 'appreciations', href: '#appreciations' }]
      : []),
    { name: 'Contact', id: 'contact', href: '#contact' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })

    const sectionIds = ['home', 'experience', 'skills', 'appreciations', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  const pdfFilename =
    appConfig.pdfDownloadName === 'auto'
      ? `${resumeData.name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')}_Resume.pdf`
      : appConfig.pdfDownloadName

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
      <nav
        aria-label="Primary"
        className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl border transition-all duration-300 ${
          scrolled
            ? 'bg-background/85 backdrop-blur-xl border-border/80 shadow-lg shadow-black/5 dark:shadow-black/30'
            : 'bg-background/65 backdrop-blur-md border-border/50'
        }`}
      >
        <div className="px-4 sm:px-5 h-14 flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 font-heading font-bold tracking-tight text-sm sm:text-base shrink-0"
          >
            <span className="w-8 h-8 rounded-xl bg-primary/15 border border-primary/30 text-primary flex items-center justify-center font-mono text-xs font-bold">
              VS
            </span>
            <span className="hidden sm:inline">VIVEK SATTANATHA</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1 bg-muted/60 p-1 rounded-xl border border-border/50">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-card text-foreground shadow-sm border border-border/60'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.name}
                </a>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Accent switcher */}
            <div
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-muted/60 border border-border/50"
              role="group"
              aria-label="Accent color theme"
            >
              {ACCENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTheme(item.id)}
                  aria-label={item.label}
                  title={item.label}
                  className={`w-3.5 h-3.5 rounded-full ${item.dot} transition-transform ${
                    theme === item.id
                      ? 'scale-110 ring-2 ring-offset-2 ring-offset-background ring-foreground/60'
                      : 'opacity-55 hover:opacity-100'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-xl border border-border/60 bg-muted/50 hover:bg-accent text-foreground transition-colors"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href={`${appConfig.userDataPath}/resume.pdf`}
              download={pdfFilename}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition-opacity shadow-sm"
            >
              <Download size={14} />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-xl border border-border/60 bg-muted/50 hover:bg-accent"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="md:hidden border-t border-border/70 px-4 py-3 space-y-1.5">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  activeSection === link.id
                    ? 'bg-primary/15 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-border/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-muted-foreground">Accent:</span>
                {ACCENTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTheme(item.id)}
                    aria-label={item.label}
                    className={`w-4 h-4 rounded-full ${item.dot} ${
                      theme === item.id ? 'ring-2 ring-offset-2 ring-offset-background ring-foreground/60' : 'opacity-60'
                    }`}
                  />
                ))}
              </div>
              <a
                href={`${appConfig.userDataPath}/resume.pdf`}
                download={pdfFilename}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold"
              >
                <Download size={13} /> PDF
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
