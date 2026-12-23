'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { carta } from '@/lib/recuerdos'

export function CartaSecreta() {
  const [abierta, setAbierta] = useState(false)

  return (
    <section aria-label="Carta final" className="mx-auto flex w-full max-w-xl flex-col items-center gap-8 px-6">
      <motion.button
        type="button"
        onClick={() => setAbierta((v) => !v)}
        aria-expanded={abierta}
        aria-controls="carta-secreta"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="rounded-full bg-festivo-pino px-8 py-4 text-base font-bold text-primary-foreground shadow-xl shadow-navidad/20 focus-visible:ring-4 focus-visible:ring-dorado/50 focus-visible:outline-none sm:px-10 sm:text-lg"
      >
        {abierta ? carta.botonCerrar : carta.botonAbrir}
      </motion.button>

      <AnimatePresence initial={false}>
        {abierta && (
          <motion.div
            id="carta-secreta"
            key="carta"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full overflow-hidden"
          >
            <motion.article
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col gap-5 rounded-[2rem] border border-dorado/40 bg-card p-7 shadow-[0_12px_50px_-20px_rgba(212,162,76,0.5)] sm:p-10"
            >
              <p className="text-lg font-bold text-foreground">{carta.saludo}</p>
              {carta.parrafos.map((p, i) => (
                <p key={i} className="leading-relaxed text-pretty text-foreground/80">
                  {p}
                </p>
              ))}
              <p className="mt-2 text-right text-xl font-bold text-navidad">{carta.firma}</p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
