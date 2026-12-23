'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Gift } from 'lucide-react'
import { portada } from '@/lib/recuerdos'

export function Portada({ onEmpezar }: { onEmpezar: () => void }) {
  return (
    <header className="flex min-h-svh flex-col items-center justify-center px-6 py-20 text-center">
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="rounded-full border border-dorado/30 bg-card/80 px-4 py-2 text-xs font-semibold text-foreground/80 shadow-sm backdrop-blur sm:text-sm"
      >
        {portada.etiqueta}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="mt-8 pb-2 text-6xl font-extrabold tracking-tight text-balance text-festivo sm:text-7xl md:text-8xl"
      >
        {portada.titulo}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
      >
        {portada.subtitulo}
      </motion.p>

      <motion.button
        type="button"
        onClick={onEmpezar}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-festivo px-8 py-4 text-base font-bold text-primary-foreground shadow-xl shadow-navidad/20 focus-visible:ring-4 focus-visible:ring-dorado/50 focus-visible:outline-none"
      >
        <Gift className="size-5" aria-hidden="true" />
        {portada.boton}
      </motion.button>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-14 text-dorado"
      >
        <ChevronDown className="size-6" />
      </motion.div>
    </header>
  )
}
