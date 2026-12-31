/* MD3E 区块外壳与表现力标头。 */

import Reveal from './Reveal.jsx'

export function idOf(sections, type, fallback) {
  const hit = sections?.find((s) => s.type === type)
  if (!hit) {
    console.warn(`[profile.js] sections 里没有 type "${type}"，区块 id 退回 "${fallback}"`)
    return fallback
  }
  return hit.id
}

export function SectionShell({ id, children, className = '' }) {
  return (
    <section id={id} className={`shell relative z-10 scroll-mt-24 py-14 sm:py-20 ${className}`}>
      {children}
    </section>
  )
}

/* MD3E 表现力区块标头：
   圆润方圆徽章（Squircle）编号 + 粗体表现力标题 + 胶囊统计标签。 */
export function SectionHead({ num, title, aside }) {
  return (
    <Reveal className="mb-8 sm:mb-10">
      <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
        <span className="badge-pop bg-primary-container text-on-primary-container spec inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl font-bold">
          {num}
        </span>
        <h2 className="text-h2 text-on-surface font-extrabold tracking-tight">{title}</h2>
        {aside ? (
          <span className="bg-surface-container-high text-on-surface-variant spec ml-auto inline-flex shrink-0 items-center rounded-full px-3.5 py-1.5 font-medium">
            {aside}
          </span>
        ) : null}
      </div>
    </Reveal>
  )
}
