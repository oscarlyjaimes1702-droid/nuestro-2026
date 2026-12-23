'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { cierre, recuerdos, type Tono } from '@/lib/recuerdos'
import { FotoRecuerdo, SinFoto } from './foto-recuerdo'

const tonos: Record<Tono, string> = {
  crema: 'from-tono-crema to-card',
  celeste: 'from-tono-celeste to-card',
  menta: 'from-tono-menta to-card',
  durazno: 'from-tono-durazno to-card',
}

export function LineaTiempo() {
  return (
    <section aria-label="Nuestro año mes a mes" className="mx-auto flex w-full max-w-md flex-col gap-8 px-6">
      {recuerdos.map((r) => (
        <motion.article
          key={r.mes}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`flex flex-col gap-5 rounded-[2rem] bg-gradient-to-b p-5 shadow-[0_10px_40px_-18px_rgba(43,42,51,0.25)] ring-1 ring-foreground/5 sm:p-6 ${tonos[r.tono]}`}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-extrabold tracking-[0.2em] text-foreground/80 uppercase">{r.mes}</h2>
            <span className="rounded-full bg-card px-3 py-1 text-xs font-semibold text-foreground/80 shadow-sm">
              {r.etiqueta}
            </span>
          </div>

          {r.foto ? <FotoRecuerdo src={r.foto} alt={`${r.titulo} — ${r.mes}`} /> : <SinFoto />}

          <div className="flex flex-col items-center gap-2 px-1 pb-1 text-center">
            <time className="text-xs font-semibold tracking-wide text-dorado">{r.fecha}</time>
            <h3 className="text-xl font-bold text-balance text-foreground">{r.titulo}</h3>
            <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground">{r.texto}</p>
          </div>
        </motion.article>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-3 py-6 text-center"
      >
        <Heart className="size-8 fill-navidad text-navidad" aria-hidden="true" />
        <h2 className="text-3xl font-extrabold text-balance text-festivo">{cierre.titulo}</h2>
        <p className="max-w-sm leading-relaxed text-pretty text-muted-foreground">{cierre.texto}</p>
      </motion.div>
    </section>
  )
}
