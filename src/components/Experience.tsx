import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, ChevronDown, ChevronsUpDown } from 'lucide-react'
import { resumeData } from '../data/resume'
import type { ExperienceItem } from '../types/resume'

type FocusFilter = 'All' | ExperienceItem['focus']

const FILTERS: FocusFilter[] = ['All', 'Architecture', 'ITOM & CMDB', 'Platform & Dev']

export const Experience = () => {
  const [filter, setFilter] = useState<FocusFilter>('All')
  const [expandedCompanies, setExpandedCompanies] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
    3: true,
  })

  const filtered = resumeData.experience
    .map((item, originalIndex) => ({ item, originalIndex }))
    .filter(({ item }) => filter === 'All' || item.focus === filter)

  const toggleIndex = (idx: number) => {
    setExpandedCompanies((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }))
  }

  const allExpanded = filtered.every(({ originalIndex }) => Boolean(expandedCompanies[originalIndex]))

  const handleToggleAll = () => {
    const nextState: Record<number, boolean> = { ...expandedCompanies }
    const target = !allExpanded
    filtered.forEach(({ originalIndex }) => {
      nextState[originalIndex] = target
    })
    setExpandedCompanies(nextState)
  }

  return (
    <section id="experience" className="py-20 md:py-24 px-4 bg-muted/25 border-b border-border/60">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary font-semibold mb-2">
              <Briefcase size={14} />
              <span>Career Timeline</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Professional Journey
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-2xl">
              14+ years delivering global ServiceNow architectures, CMDB/CSDM transformations, and custom enterprise workspaces.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex items-center gap-2 self-start md:self-auto px-3.5 py-2 rounded-xl bg-card border border-border hover:border-primary/40 text-xs font-semibold text-foreground transition-colors shadow-xs"
          >
            <ChevronsUpDown size={14} className="text-primary" />
            <span>{allExpanded ? 'Collapse All' : 'Expand All'}</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((tab) => {
            const count =
              tab === 'All'
                ? resumeData.experience.length
                : resumeData.experience.filter((e) => e.focus === tab).length
            const active = filter === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                  active
                    ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                    : 'bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {tab} <span className="opacity-75 ml-1">({count})</span>
              </button>
            )
          })}
        </div>

        {/* Timeline */}
        <div className="relative space-y-4 before:hidden sm:before:block before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-border">
          {filtered.map(({ item: job, originalIndex }) => {
            const isExpanded = Boolean(expandedCompanies[originalIndex])
            return (
              <motion.div
                key={`${job.company}-${job.period}`}
                layout="position"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3 }}
                className="relative sm:pl-12"
              >
                {/* Timeline node */}
                <span
                  className={`hidden sm:flex absolute left-[12px] top-6 w-4 h-4 rounded-full border-2 border-background transition-colors ${
                    originalIndex === 0
                      ? 'bg-primary ring-4 ring-primary/20'
                      : isExpanded
                      ? 'bg-primary'
                      : 'bg-muted-foreground/40'
                  }`}
                />

                <div
                  className={`rounded-2xl border bg-card/95 transition-all ${
                    isExpanded
                      ? 'border-primary/35 shadow-md shadow-black/5 dark:shadow-black/25'
                      : 'border-border/80 hover:border-primary/30'
                  }`}
                >
                  {/* Clickable Card Header */}
                  <button
                    type="button"
                    onClick={() => toggleIndex(originalIndex)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-4 min-w-0">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                          job.brandColor || 'from-primary to-primary/70'
                        } text-white font-heading font-bold text-sm flex items-center justify-center shrink-0 shadow-sm`}
                      >
                        {job.monogram}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base sm:text-lg font-bold font-heading text-foreground">
                            {job.title}
                          </h3>
                          <span className="px-2 py-0.5 rounded-md bg-muted text-muted-foreground text-[10px] font-mono uppercase tracking-wider border border-border/60">
                            {job.focus}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-primary mt-0.5">
                          {job.company}
                        </p>

                        {/* Compact highlight chips when collapsed */}
                        {!isExpanded && job.highlights && job.highlights.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-2.5">
                            {job.highlights.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded-md bg-muted/80 text-muted-foreground text-[11px] font-medium border border-border/50"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pl-16 sm:pl-0">
                      <span className="px-3 py-1 rounded-full bg-muted text-foreground/90 text-xs font-mono font-medium border border-border/70">
                        {job.period}
                      </span>
                      <span
                        className={`p-1.5 rounded-lg bg-muted/70 text-muted-foreground transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-primary' : ''
                        }`}
                      >
                        <ChevronDown size={16} />
                      </span>
                    </div>
                  </button>

                  {/* Expandable Responsibilities */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-2 border-t border-border/60">
                          {job.highlights && job.highlights.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mb-3.5 pt-2">
                              {job.highlights.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2.5 py-0.5 rounded-md bg-primary/10 text-primary text-[11px] font-medium border border-primary/20"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                            {job.responsibilities.map((task, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/80 shrink-0" />
                                <span>{task}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
