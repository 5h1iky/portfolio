import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import assetUrl from '../utils/assetUrl.js'

/* MD3E 截图横滑条 + 弹簧放大 Lightbox。
   保留面积守恒宽度计算与 crop 裁剪公式（仅裁缩略图，点开看完整原图）。 */

function widthRemFor(ratio) {
  const [w, h] = String(ratio)
    .split('/')
    .map((n) => parseFloat(n))
  const r = w && h ? w / h : 0.6
  return Math.min(20, Math.max(6, 10 * Math.sqrt(0.6 / Math.max(r, 0.2))))
}

export default function Screenshots({ shots }) {
  const [zoomed, setZoomed] = useState(null)
  const [closing, setClosing] = useState(false)
  const timer = useRef(0)

  const close = () => {
    if (!zoomed || closing) return
    setClosing(true)
    timer.current = window.setTimeout(() => {
      setZoomed(null)
      setClosing(false)
    }, 150)
  }

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    if (!zoomed) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomed])

  const items = shots?.items
  if (!items?.length) return null

  const srcOf = (file) => assetUrl(`${shots.dir}/${file}`)
  const ratio = shots.ratio || '16 / 9'
  const widthRem = widthRemFor(ratio)

  const ratioOf = (r) => {
    const [a, b] = String(r)
      .split('/')
      .map((n) => parseFloat(n))
    return a && b ? a / b : 16 / 9
  }
  const naturalRatio = ratioOf(ratio)

  const boxRatioOf = (s) => {
    const own = s.ratio ? ratioOf(s.ratio) : naturalRatio
    if (!s.crop) return own
    return own / s.crop
  }

  return (
    <div>
      <ul className="scrollbar-thin flex snap-x gap-3.5 overflow-x-auto pb-2">
        {items.map((s) => (
          <li key={s.file} className="shrink-0 snap-start" style={{ width: `${widthRem}rem` }}>
            <button
              type="button"
              onClick={() => setZoomed(s)}
              title={`放大：${s.alt}`}
              className="ring-outline-variant/50 hover:ring-primary group block w-full overflow-hidden rounded-2xl ring-1 transition-all duration-300 hover:-translate-y-0.5 hover:ring-2"
            >
              <img
                src={srcOf(s.file)}
                alt={s.alt}
                loading="lazy"
                decoding="async"
                className="w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                style={{ aspectRatio: boxRatioOf(s) }}
              />
            </button>
          </li>
        ))}
      </ul>

      <p className="spec text-outline mt-2.5">点图片可放大 · 左右滑动查看更多</p>

      {/* MD3E 放大查看层 */}
      {zoomed ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.alt}
          onClick={close}
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-black/85 p-4 backdrop-blur-md ${
            closing ? 'lb-out' : 'lb-in'
          }`}
        >
          <img
            src={srcOf(zoomed.file)}
            alt={zoomed.alt}
            className={`max-h-[84vh] w-auto max-w-full rounded-[24px] shadow-2xl ${
              closing ? 'lb-img-out' : 'lb-img-in'
            }`}
          />
          {zoomed.alt ? (
            <span className="bg-surface-container-high/95 text-on-surface rounded-full px-4 py-1.5 text-small font-medium backdrop-blur-md">
              {zoomed.alt}
            </span>
          ) : null}
          <button
            type="button"
            aria-label="关闭"
            onClick={close}
            className="m3-pill bg-surface-container-high text-on-surface hover:bg-primary-container hover:text-on-primary-container absolute top-5 right-5 flex h-11 w-11 items-center justify-center shadow-lg"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
