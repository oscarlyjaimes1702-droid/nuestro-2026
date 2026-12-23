'use client'

import { motion } from 'framer-motion'
import { metricas } from '@/lib/recuerdos'

export function Metricas() {
  return (
    <section aria-label="Nuestro año en números" className="mx-auto w-full max-w-2xl px-6">
      <ul className="grid grid-cols-2 gap-4 sm:gap-6">
        {metricas.map((m, i) => (
          <motion.li
            key={m.texto}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col items-center gap-2 rounded-3xl bg-card px-4 py-8 text-center shadow-[0_8px_30px_-12px_rgba(196,30,58,0.18)]"
          >
            <span className="text-5xl font-extrabold tracking-tight text-navidad sm:text-6xl">
              {m.valor}
            </span>
            <span className="text-sm leading-snug font-medium text-muted-foreground">{m.texto}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
