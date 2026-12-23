import { Sparkle, Star } from 'lucide-react'

const destellos = Array.from({ length: 28 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1
  return {
    top: `${(r(1) * 100).toFixed(2)}%`,
    left: `${(r(2) * 100).toFixed(2)}%`,
    size: 8 + Math.round(r(3) * 10),
    dur: `${(4 + r(4) * 5).toFixed(2)}s`,
    delay: `${(r(5) * 6).toFixed(2)}s`,
    star: i % 3 === 0,
  }
})

export function Destellos() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {destellos.map((d, i) => {
        const Icon = d.star ? Star : Sparkle
        return (
          <Icon
            key={i}
            className="destello absolute fill-dorado text-dorado"
            style={
              {
                top: d.top,
                left: d.left,
                width: d.size,
                height: d.size,
                '--dur': d.dur,
                '--delay': d.delay,
              } as React.CSSProperties
            }
          />
        )
      })}
    </div>
  )
}
