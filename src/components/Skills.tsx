import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, CheckCircle2, Code2, Cpu, Search, Sparkles } from 'lucide-react'
import { resumeData } from '../data/resume'
import type { CertificationItem } from '../types/resume'

const normalizeCert = (item: string | CertificationItem): CertificationItem => {
  if (typeof item === 'string') {
    return { name: item, tier: 'Specialist', issuer: 'ServiceNow' }
  }
  return item
}

const tierBadgeStyles: Record<CertificationItem['tier'], string> = {
  Apex: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
  Community: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30',
  Specialist: 'bg-primary/12 text-primary border-primary/25',
  Core: 'bg-muted text-muted-foreground border-border',
}

export const Skills = () => {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLowerCase()

  const skillEntries = Object.entries(resumeData.skills)
    .map(([category, items]) => {
      const filteredItems = normalizedQuery
        ? items.filter(
            (s) =>
              s.toLowerCase().includes(normalizedQuery) ||
              category.toLowerCase().includes(normalizedQuery)
          )
        : items
      return [category, filteredItems] as const
    })
    .filter(([, items]) => items.length > 0)

  const certifications = resumeData.certifications.map(normalizeCert)

  return (
    <section id="skills" className="py-20 md:py-24 px-4 border-b border-border/60">
      <div className="max-w-6xl mx-auto">
        {/* Header + Quick Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary font-semibold mb-2">
              <Cpu size={14} />
              <span>Capabilities Matrix</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Technical Expertise
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-2xl">
              Platform architecture, Service Graph integrations, Now Experience UI Builder, GenAI AIOps, and full-stack automation.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. Wiz, CSDM, AI)..."
              aria-label="Filter technical skills"
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        {/* Skills Bento Grid */}
        {skillEntries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
            {skillEntries.map(([category, skills], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.05 }}
                className="p-6 bg-card/90 backdrop-blur border border-border/80 rounded-2xl hover:border-primary/40 transition-all shadow-xs flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-base font-bold font-heading flex items-center gap-2.5 text-foreground">
                    <span className="w-1.5 h-5 rounded-full bg-primary" />
                    {category}
                  </h3>
                  <span className="text-[11px] font-mono text-muted-foreground px-2 py-0.5 rounded-md bg-muted">
                    {skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1.5 rounded-lg bg-muted/75 hover:bg-primary hover:text-primary-foreground text-foreground/90 text-xs font-medium border border-border/70 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="p-10 text-center rounded-2xl border border-border bg-card/60 mb-20">
            <p className="text-sm text-muted-foreground">
              No skills matched &ldquo;{query}&rdquo;.{' '}
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-primary font-semibold hover:underline"
              >
                Reset filter
              </button>
            </p>
          </div>
        )}

        {/* Certifications & Community Recognition */}
        <div className="p-6 sm:p-10 rounded-3xl bg-card/70 border border-border/80 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary font-semibold mb-1.5">
                <Award size={14} />
                <span>Credentials &amp; Honors</span>
              </div>
              <h3 className="text-2xl font-bold font-heading tracking-tight">
                Certifications &amp; Community Recognition
              </h3>
            </div>
            <span className="text-xs font-mono text-muted-foreground px-3 py-1 rounded-full bg-muted border border-border self-start sm:self-auto">
              {certifications.length} Verified Credentials
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {certifications.map((cert, i) => {
              const Icon =
                cert.tier === 'Apex'
                  ? Award
                  : cert.tier === 'Community'
                  ? Sparkles
                  : cert.tier === 'Core'
                  ? Code2
                  : CheckCircle2

              return (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: i * 0.025 }}
                  className="p-4 rounded-xl bg-background/80 border border-border/80 hover:border-primary/40 transition-colors flex items-start gap-3"
                >
                  <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground leading-snug">
                      {cert.name}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider border ${
                          tierBadgeStyles[cert.tier]
                        }`}
                      >
                        {cert.tier}
                      </span>
                      {cert.issuer && (
                        <span className="text-[11px] text-muted-foreground truncate">
                          {cert.issuer}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
