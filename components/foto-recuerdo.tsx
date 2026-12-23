import { Heart } from 'lucide-react'

export function SinFoto() {
  return (
    <div className="flex aspect-square w-full items-center justify-center rounded-3xl bg-card/50 p-4 ring-1 ring-foreground/5">
      <div className="flex h-full w-full flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-dorado/50 p-6 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-card shadow-sm">
          <Heart className="size-6 fill-navidad/80 text-navidad" aria-hidden="true" />
        </span>
        <p className="text-sm font-semibold text-pretty text-foreground/70">Un recuerdo guardado en el corazón</p>
        <span className="h-px w-12 bg-dorado/50" aria-hidden="true" />
      </div>
    </div>
  )
}

export function FotoRecuerdo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-card/70 shadow-inner ring-1 ring-foreground/5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="h-full w-full object-contain" />
    </div>
  )
}
