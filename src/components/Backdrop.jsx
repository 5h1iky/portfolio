import { useEffect } from 'react'

/* MD3E 氛围背景层（铺在最底下，固定不动）：
   ① Primary / Tertiary 双色调柔和极光光晕
   ② Material You 柔和点阵纹理
   ③ 极淡颗粒去塑料感
   仅动画 transform（GPU 合成），手机端与「减少动态效果」自动静止。 */

const ORBS = [
  {
    cls: 'orb-a',
    bg: 'radial-gradient(closest-side, color-mix(in oklab, var(--color-primary) 26%, transparent), transparent)',
    style: { top: '-14vh', left: '-6vw', width: '52vw', height: '52vw', minWidth: 440, minHeight: 440 },
  },
  {
    cls: 'orb-b',
    bg: 'radial-gradient(closest-side, color-mix(in oklab, var(--color-tertiary) 22%, transparent), transparent)',
    style: { top: '-6vh', right: '-10vw', width: '46vw', height: '46vw', minWidth: 400, minHeight: 400 },
  },
  {
    cls: 'orb-c',
    bg: 'radial-gradient(closest-side, color-mix(in oklab, var(--color-primary-container) 28%, transparent), transparent)',
    style: { top: '46vh', left: '24vw', width: '54vw', height: '44vw', minWidth: 440, minHeight: 340 },
  },
]

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

export default function Backdrop() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const noPointer = window.matchMedia('(hover: none)').matches
    if (reduce || noPointer) return undefined

    const root = document.documentElement
    let raf = 0
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0

    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2 * 24
      ty = (e.clientY / window.innerHeight - 0.5) * 2 * 16
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const tick = () => {
      cx += (tx - cx) * 0.06
      cy += (ty - cy) * 0.06
      root.style.setProperty('--mx', `${cx.toFixed(2)}px`)
      root.style.setProperty('--my', `${cy.toFixed(2)}px`)
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {ORBS.map((o) => (
        <div key={o.cls} className={`aurora-orb ${o.cls}`} style={{ background: o.bg, ...o.style }} />
      ))}
      <div className="dot-layer" />
      <div className="grain-layer absolute inset-0" style={{ '--grain-url': GRAIN }} />
    </div>
  )
}
