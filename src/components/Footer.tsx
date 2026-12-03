import { useState } from 'react'
import { Mail, Phone, MapPin, Linkedin, Github, Globe, Check, Copy, Palette } from 'lucide-react'
import { resumeData } from '../data/resume'
import type { AccentTheme } from '../types/resume'

interface FooterProps {
  theme?: AccentTheme
  setTheme?: (theme: AccentTheme) => void
}

export const Footer = ({ theme, setTheme }: FooterProps) => {
  const [copiedEmail, setCopiedEmail] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.contact.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <footer id="contact" className="py-16 bg-background px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-border/70">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-primary/15 border border-primary/30 text-primary flex items-center justify-center font-mono text-xs font-bold">
                VS
              </span>
              <h3 className="font-bold font-heading text-lg tracking-tight">
                {resumeData.name}
              </h3>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              Senior ServiceNow Solution Architect &amp; Certified Technical Architect (CTA) with 14+ years delivering global CMDB, CSDM, ITOM, SecOps, UI Builder, and GenAI automation.
            </p>

            {setTheme && (
              <div className="pt-2">
                <div className="flex items-center gap-2 mb-2.5 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                  <Palette size={13} className="text-primary" /> Accent Palette
                </div>
                <div className="flex gap-2.5">
                  {(
                    [
                      { id: 'teal', cls: 'bg-teal-500', label: 'Teal Theme' },
                      { id: 'blue', cls: 'bg-blue-500', label: 'Blue Theme' },
                      { id: 'purple', cls: 'bg-purple-500', label: 'Purple Theme' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTheme(item.id)}
                      title={item.label}
                      aria-label={item.label}
                      className={`w-7 h-7 rounded-full ${item.cls} border-2 transition-transform ${
                        theme === item.id
                          ? 'border-foreground scale-110'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono font-semibold uppercase tracking-widest text-xs text-primary mb-4">
              Direct Contact
            </h4>

            <div className="flex items-center gap-2">
              <a
                href={`mailto:${resumeData.contact.email}`}
                className="flex-1 flex items-center gap-3 p-3 rounded-xl bg-card border border-border/80 hover:border-primary/40 text-sm text-foreground transition-colors min-w-0"
              >
                <Mail size={16} className="text-primary shrink-0" />
                <span className="truncate">{resumeData.contact.email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                title="Copy email address"
                aria-label="Copy email address"
                className="p-3 rounded-xl bg-card border border-border/80 hover:border-primary/40 text-muted-foreground hover:text-primary transition-colors shrink-0"
              >
                {copiedEmail ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
              </button>
            </div>

            <a
              href={`tel:${resumeData.contact.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/80 hover:border-primary/40 text-sm text-foreground transition-colors"
            >
              <Phone size={16} className="text-primary shrink-0" />
              <span>{resumeData.contact.phone}</span>
            </a>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(resumeData.contact.location)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/80 hover:border-primary/40 text-sm text-foreground transition-colors"
            >
              <MapPin size={16} className="text-primary shrink-0" />
              <span>{resumeData.contact.location}</span>
            </a>
          </div>

          {/* Social & Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono font-semibold uppercase tracking-widest text-xs text-primary mb-4">
              Connect
            </h4>
            <div className="flex flex-col gap-2.5">
              <a
                href={resumeData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/80 hover:border-primary/40 text-sm font-medium text-foreground transition-colors"
              >
                <Linkedin size={16} className="text-primary" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href={resumeData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/80 hover:border-primary/40 text-sm font-medium text-foreground transition-colors"
              >
                <Github size={16} className="text-primary" />
                <span>GitHub (vivek5239)</span>
              </a>
              {resumeData.contact.website && (
                <a
                  href={resumeData.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/80 hover:border-primary/40 text-sm font-medium text-foreground transition-colors"
                >
                  <Globe size={16} className="text-primary" />
                  <span>resume.viveksattanatha.uk</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {resumeData.name}. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Built with React, TypeScript, Tailwind CSS &amp; Self-hosted Docker
          </p>
        </div>
      </div>
    </footer>
  )
}
