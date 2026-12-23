'use client'

import { Music, Pause } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type Props = {
  sonando: boolean
  onToggle: () => void
  titulo: string
}

export function BotonMusica({ sonando, onToggle, titulo }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={sonando ? `Pausar música: ${titulo}` : `Reproducir música: ${titulo}`}
      aria-pressed={sonando}
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-festivo text-primary-foreground shadow-lg shadow-navidad/25 transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-dorado/50 focus-visible:outline-none active:scale-95"
    >
      {sonando && (
        <span className="absolute inset-0 animate-ping rounded-full bg-dorado/30" aria-hidden="true" />
      )}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={sonando ? 'pause' : 'play'}
          initial={{ opacity: 0, rotate: -30, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 30, scale: 0.6 }}
          transition={{ duration: 0.2 }}
          className="relative"
        >
          {sonando ? <Pause className="size-6" /> : <Music className="size-6" />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
