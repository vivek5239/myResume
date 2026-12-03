import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  Clock,
  Award,
  CheckCircle,
  Cloud,
  Sparkles,
  Layers,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react'
import { resumeData } from '../data/resume'
import { appConfig } from '../config'
import type { StatItem } from '../types/resume'

const iconMap: Record<string, typeof Clock> = {
  Clock,
  Award,
  CheckCircle,
  Cloud,
  Sparkles,
  Layers,
}

const StatCard = ({ stat }: { stat: StatItem }) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const Icon = iconMap[stat.icon] || Sparkles

  return (
    <button
      type="button"
      onClick={() => setIsFlipped((prev) => !prev)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      className="perspective-1000 h-32 w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
      aria-label={`${stat.label}: ${stat.value}. Click for details.`}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.55, type: 'spring', stiffness: 250, damping: 22 }}
        className="relative w-full h-full preserve-3d"
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden p-4 bg-card/90 backdrop-blur border border-border/80 rounded-2xl shadow-sm flex flex-col justify-between hover:border-primary/40 transition-colors">
          <div className="flex items-center justify-between">
            <div className={`p-2 rounded-xl bg-muted/80 ${stat.color}`}>
              <Icon size={18} />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              Flip
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold font-heading tracking-tight text-foreground">
              {stat.value}
            </div>
            <div className="text-xs font-medium text-muted-foreground truncate mt-0.5">
              {stat.label}
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden p-4 bg-primary text-primary-foreground rounded-2xl shadow-md flex items-center justify-center rotate-y-180">
          <p className="text-xs font-medium leading-relaxed line-clamp-4">
            {stat.description}
          </p>
        </div>
      </motion.div>
    </button>
  )
}

export const Hero = () => {
  const [activePillar, setActivePillar] = useState(0)

  const getPdfFilename = () => {
    if (appConfig.pdfDownloadName === 'auto') {
      const sanitized = resumeData.name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')
      return `${sanitized}_Resume.pdf`
    }
    return appConfig.pdfDownloadName
  }

  const pillars = resumeData.pillars || []

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-32 md:pb-24 px-4 overflow-hidden border-b border-border/60"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div className="absolute inset-0 bg-grid-surface opacity-45 pointer-events-none" />
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--primary), transparent 70%)' }}
      />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left column: Editorial intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status, Work Authorization & Location Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {resumeData.availability && (
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  {resumeData.availability}
                </span>
              )}
              {resumeData.workAuthorization && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                  <ShieldCheck size={13} />
                  {resumeData.workAuthorization}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/80 border border-border text-muted-foreground text-xs font-medium">
                <MapPin size={13} className="text-primary" />
                {resumeData.contact.location}
              </span>
            </div>

            {/* Heading */}
            <div>
              <h1 className="text-4xl sm:text-5xl xl:text-[3.2rem] font-bold tracking-tight leading-[1.1]">
                <span className="block text-foreground text-2xl sm:text-3xl font-semibold mb-1.5">
                  Hi, I&apos;m
                </span>
                <span className="gradient-text-primary">{resumeData.name}</span>
              </h1>
              <h2 className="text-lg sm:text-2xl font-semibold text-muted-foreground mt-3 font-heading">
                {resumeData.title}
              </h2>
            </div>

            {/* Executive tagline */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {resumeData.tagline || resumeData.summary[0]}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`${appConfig.userDataPath}/resume.pdf`}
                download={getPdfFilename()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-all glow-primary"
              >
                <FileText size={17} />
                <span>Download Resume</span>
              </a>
              <a
                href={`mailto:${resumeData.contact.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-card border border-border hover:border-primary/50 text-foreground text-sm font-semibold transition-all shadow-sm"
              >
                <Mail size={16} className="text-primary" />
                <span>Get in Touch</span>
              </a>
              <a
                href={resumeData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-muted/70 border border-border/80 hover:border-primary/50 text-foreground text-sm font-semibold transition-all"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} className="text-muted-foreground" />
              </a>
              <a
                href={resumeData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-muted/70 border border-border/80 hover:border-primary/50 text-foreground text-sm font-semibold transition-all"
              >
                <Github size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={14} className="text-muted-foreground" />
              </a>
            </div>

            {/* Interactive Focus Pillars (surfaces the updated 2026 summary cleanly) */}
            {pillars.length > 0 && (
              <div className="pt-4">
                <div className="bg-card/85 backdrop-blur border border-border/80 rounded-2xl p-4 sm:p-5 shadow-sm">
                  <div className="flex flex-wrap gap-2 mb-3.5">
                    {pillars.map((pillar, idx) => (
                      <button
                        key={pillar.title}
                        type="button"
                        onClick={() => setActivePillar(idx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                          activePillar === idx
                            ? 'bg-primary/15 text-primary border border-primary/30'
                            : 'bg-muted/60 text-muted-foreground hover:text-foreground border border-transparent'
                        }`}
                      >
                        <ChevronRight
                          size={13}
                          className={`transition-transform ${activePillar === idx ? 'rotate-90 text-primary' : ''}`}
                        />
                        {pillar.title}
                      </button>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {pillars[activePillar].description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {pillars[activePillar].tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-muted text-foreground/90 font-mono text-[11px] border border-border/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right column: Portrait Bento Card + 2x2 Stats + Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Profile Bento Card */}
            <div className="p-5 bg-card/90 backdrop-blur border border-border/80 rounded-3xl shadow-sm flex items-center gap-5">
              <div className="relative shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-primary/50 bg-muted glow-primary">
                  <img
                    src={resumeData.avatarUrl || '/images/MyPhoto.jpg'}
                    alt={resumeData.name}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement
                      img.onerror = null
                      img.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(resumeData.name)}&size=240&background=0d9488&color=fff`
                    }}
                  />
                </div>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-mono uppercase tracking-widest text-primary font-semibold">
                  Architect Profile
                </p>
                <p className="text-base font-bold font-heading text-foreground mt-0.5 truncate">
                  {resumeData.name}
                </p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Community Mega Sage &amp; 3× Rising Star (2022–2024). End-to-end ITOM, CMDB/CSDM, UI Builder &amp; GenAI AIOps.
                </p>
              </div>
            </div>

            {/* 2x2 Interactive Stat Bento Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {resumeData.stats.map((stat, i) => (
                <StatCard key={i} stat={stat} />
              ))}
            </div>

            {/* Badges Strip */}
            {appConfig.ui.showBadges && resumeData.badges.length > 0 && (
              <div className="p-4 bg-card/80 backdrop-blur border border-border/80 rounded-2xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    Verified ServiceNow Credentials
                  </span>
                  <a
                    href="#skills"
                    className="text-[11px] font-semibold text-primary hover:underline"
                  >
                    View all 14
                  </a>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {resumeData.badges.map((badge, i) => (
                    <div
                      key={i}
                      className="h-16 sm:h-20 rounded-xl bg-white/95 p-2 border border-border/70 flex items-center justify-center hover:scale-[1.03] transition-transform shadow-xs"
                    >
                      <img
                        src={badge}
                        alt={`ServiceNow credential badge ${i + 1}`}
                        className="h-full w-auto object-contain"
                        onError={(e) => {
                          ;(e.target as HTMLImageElement).style.display = 'none'
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
