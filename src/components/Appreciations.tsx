import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as Dialog from '@radix-ui/react-dialog'
import { X, Maximize2, MessageSquareQuote, ChevronLeft, ChevronRight } from 'lucide-react'
import { resumeData } from '../data/resume'
import type { AppreciationItem } from '../types/resume'

type CategoryFilter = 'All' | AppreciationItem['category']

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Enterprise Leadership',
  'Community Recognition',
  'Client Feedback',
]

export const Appreciations = () => {
  const [category, setCategory] = useState<CategoryFilter>('All')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const items = resumeData.appreciations.filter(
    (item) => category === 'All' || item.category === category
  )

  const selectedItem = selectedIndex !== null ? items[selectedIndex] ?? null : null

  const goPrev = useCallback(() => {
    setSelectedIndex((idx) => (idx === null ? null : (idx - 1 + items.length) % items.length))
  }, [items.length])

  const goNext = useCallback(() => {
    setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % items.length))
  }, [items.length])

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex, goPrev, goNext])

  return (
    <section id="appreciations" className="py-20 md:py-24 px-4 bg-muted/25 border-b border-border/60">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary font-semibold mb-2">
              <MessageSquareQuote size={14} />
              <span>Endorsements &amp; Proof</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Professional Appreciations
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-2xl">
              Direct feedback from platform heads, enterprise architects, managers, and the global ServiceNow community.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((tab) => {
            const count =
              tab === 'All'
                ? resumeData.appreciations.length
                : resumeData.appreciations.filter((a) => a.category === tab).length
            const active = category === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setCategory(tab)
                  setSelectedIndex(null)
                }}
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

        {/* Uniform Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((app, i) => (
            <motion.button
              key={`${app.name}-${i}`}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setSelectedIndex(i)}
              className="group text-left rounded-2xl border border-border/80 bg-card/95 hover:border-primary/50 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {/* Framed preview area keeps bright documents visually balanced in dark mode */}
              <div className="relative p-3 bg-muted/60 border-b border-border/70">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white border border-border/50">
                  <img
                    src={app.image}
                    alt={`${app.name} appreciation`}
                    className="w-full h-full object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-background/95 text-foreground text-xs font-semibold shadow-lg">
                      <Maximize2 size={14} className="text-primary" />
                      View Full Note
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-mono uppercase tracking-wider mb-2">
                    {app.category}
                  </span>
                  <h4 className="font-heading font-bold text-base text-foreground leading-snug">
                    {app.name}
                  </h4>
                  <p className="text-xs font-medium text-primary mt-0.5">{app.title}</p>
                  {app.excerpt && (
                    <p className="text-xs text-muted-foreground leading-relaxed mt-2.5 line-clamp-2">
                      {app.excerpt}
                    </p>
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog.Root open={selectedItem !== null} onOpenChange={() => setSelectedIndex(null)}>
        <AnimatePresence>
          {selectedItem && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/85 z-[100] backdrop-blur-md"
                />
              </Dialog.Overlay>
              <Dialog.Content asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[94vw] max-w-5xl max-h-[90vh] z-[101] outline-none bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                >
                  {/* Modal Header */}
                  <div className="px-5 py-3.5 border-b border-border flex items-center justify-between gap-4 bg-card">
                    <div className="min-w-0">
                      <Dialog.Title className="font-heading font-bold text-base text-foreground truncate">
                        {selectedItem.name}
                      </Dialog.Title>
                      <Dialog.Description className="text-xs text-muted-foreground truncate">
                        {selectedItem.title}
                      </Dialog.Description>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {items.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={goPrev}
                            aria-label="Previous appreciation"
                            className="p-2 rounded-lg bg-muted hover:bg-accent text-foreground transition-colors"
                          >
                            <ChevronLeft size={18} />
                          </button>
                          <span className="text-xs font-mono text-muted-foreground px-1">
                            {(selectedIndex ?? 0) + 1} / {items.length}
                          </span>
                          <button
                            type="button"
                            onClick={goNext}
                            aria-label="Next appreciation"
                            className="p-2 rounded-lg bg-muted hover:bg-accent text-foreground transition-colors"
                          >
                            <ChevronRight size={18} />
                          </button>
                        </>
                      )}
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          aria-label="Close modal"
                          className="p-2 rounded-lg bg-muted hover:bg-accent text-foreground transition-colors ml-1"
                        >
                          <X size={18} />
                        </button>
                      </Dialog.Close>
                    </div>
                  </div>

                  {/* Image Container */}
                  <div className="p-4 bg-muted/40 flex-1 overflow-auto flex items-center justify-center">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.name}
                      className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-md bg-white"
                    />
                  </div>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </section>
  )
}
