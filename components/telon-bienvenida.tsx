'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { bienvenida } from '@/lib/recuerdos'

const estrellas = Array.from({ length: 46 }, (_, i) => ({
  top: (i * 37.3) % 100,
  left: (i * 61.7 + 13) % 100,
  tamano: 1 + ((i * 7) % 3),
  retraso: (i % 9) * 0.45,
  duracion: 2.6 + (i % 5) * 0.6,
}))

type Props = {
  onAbrir: () => void
}

export function TelonBienvenida({ onAbrir }: Props) {
  return (
    <motion.section
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-bienvenida"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[60] overflow-y-auto bg-telon"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, color-mix(in oklab, var(--ambar) 9%, transparent) 0%, transparent 60%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        {estrellas.map((e, i) => (
          <span
            key={i}
            className="destello absolute rounded-full bg-ambar"
            style={
              {
                top: `${e.top}%`,
                left: `${e.left}%`,
                width: e.tamano,
                height: e.tamano,
                '--delay': `${e.retraso}s`,
                '--dur': `${e.duracion}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <motion.div
        initial="oculto"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } } }}
        className="relative mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center gap-8 px-6 py-16 text-center"
      >
        <motion.span
          variants={aparecer}
          className="rounded-full border border-ambar/40 bg-telon-caja px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-ambar uppercase sm:text-xs"
        >
          {bienvenida.etiqueta}
        </motion.span>

        <motion.h1
          id="titulo-bienvenida"
          variants={aparecer}
          className="text-5xl leading-tight font-extrabold tracking-tight text-balance text-telon-crema sm:text-6xl md:text-7xl"
        >
          {bienvenida.titulo}
        </motion.h1>

        <motion.div variants={aparecer} aria-hidden="true" className="flex w-full max-w-xs items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-azul/70 to-ambar/70" />
          <Heart className="size-4 fill-ambar text-ambar" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-azul/70 to-ambar/70" />
        </motion.div>

        <motion.div
          variants={aparecer}
          className="flex flex-col gap-5 rounded-3xl border border-telon-crema/10 bg-telon-caja/80 p-6 text-base leading-relaxed text-pretty text-telon-crema/85 backdrop-blur-sm sm:p-9"
        >
          {bienvenida.parrafos.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </motion.div>

        <motion.div variants={aparecer} className="flex flex-col items-center gap-4">
          <p className="text-sm text-telon-crema/50">{bienvenida.previoBoton}</p>
          <button
            type="button"
            onClick={onAbrir}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-ambar to-ambar-oscuro px-9 py-4 text-lg font-bold text-telon shadow-lg shadow-ambar/20 transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-ambar/40 focus-visible:outline-none active:scale-95"
          >
            {bienvenida.boton}
            <Heart className="size-5 fill-telon text-telon" aria-hidden="true" />
          </button>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

const aparecer = {
  oculto: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
} as const
