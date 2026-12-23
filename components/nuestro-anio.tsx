'use client'

import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { TelonBienvenida } from './telon-bienvenida'
import { musica, piePagina } from '@/lib/recuerdos'
import { Portada } from './portada'
import { Metricas } from './metricas'
import { LineaTiempo } from './linea-tiempo'
import { CartaSecreta } from './carta-secreta'
import { BotonMusica } from './boton-musica'
import { Destellos } from './destellos'

export function NuestroAnio() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const recorridoRef = useRef<HTMLDivElement>(null)
  const [sonando, setSonando] = useState(false)
  const [telonAbierto, setTelonAbierto] = useState(false)

  const reproducir = async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      await audio.play()
    } catch {
      setSonando(false)
    }
  }

  const toggleMusica = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) reproducir()
    else audio.pause()
  }

  const empezar = () => {
    if (audioRef.current?.paused) reproducir()
    recorridoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const abrirTelon = () => {
    reproducir()
    setTelonAbierto(true)
  }

  return (
    <>
      <AnimatePresence>
        {!telonAbierto && <TelonBienvenida key="telon" onAbrir={abrirTelon} />}
      </AnimatePresence>
      <Destellos />
      <audio
        ref={audioRef}
        src={musica.src}
        loop
        preload="auto"
        onPlay={() => setSonando(true)}
        onPause={() => setSonando(false)}
      />

      <main className="relative z-10 flex flex-col pb-16">
        <Portada onEmpezar={empezar} />
        <div ref={recorridoRef} className="flex scroll-mt-8 flex-col gap-20 pt-8">
          <Metricas />
          <LineaTiempo />
          <CartaSecreta />
        </div>
      </main>

      <footer className="relative z-10 px-6 pb-12 text-center text-sm text-muted-foreground">
        {piePagina}
      </footer>

      <BotonMusica sonando={sonando} onToggle={toggleMusica} titulo={musica.titulo} />
    </>
  )
}
