import { useRef } from 'react'
import { hero, sections } from '../data/profile.js'
import Icon from './Icon.jsx'
import { idOf } from './Section.jsx'

/* MD3E 表现力 Bento 首屏（含开屏弹簧编排 + 逐字弹性入场 + 指针聚光 + 动态几何水印）。
   文字、最近在做、统计数据全部来自 src/data/profile.js 的 hero 对象。 */

// 三张统计卡各自使用不同的 MD3E Tonal 容器角色，形成活泼而克制的色阶节奏
const STAT_STYLES = [
  {
    card: 'bg-primary-container/55 border-primary/25 hover:border-primary/50',
    label: 'text-on-primary-container/80',
    value: 'text-on-primary-container',
    note: 'text-on-primary-container/75',
    badge: 'bg-primary/20',
  },
  {
    card: 'bg-secondary-container/65 border-secondary/25 hover:border-secondary/50',
    label: 'text-on-secondary-container/80',
    value: 'text-on-secondary-container',
    note: 'text-on-secondary-container/75',
    badge: 'bg-secondary/20',
  },
  {
    card: 'bg-tertiary-container/55 border-tertiary/25 hover:border-tertiary/50',
    label: 'text-on-tertiary-container/80',
    value: 'text-on-tertiary-container',
    note: 'text-on-tertiary-container/75',
    badge: 'bg-tertiary/20',
  },
]

export default function Hero() {
  const stageRef = useRef(null)

  // 轻量指针跟随聚光：仅更新卡片自身的 CSS 变量，不触发 React 重渲染
  const onStageMove = (e) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--hx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--hy', `${e.clientY - rect.top}px`)
  }

  const chars = Array.from(hero.name || '')

  return (
    <section
      id={idOf(sections, 'hero', 'top')}
      className="relative z-10 scroll-mt-24 pt-24 pb-6 sm:pt-32 sm:pb-10"
    >
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          {/* ── 左侧主舞台：表现力 Bento 卡片 ── */}
          <div
            ref={stageRef}
            onMouseMove={onStageMove}
            className="group/stage m3-card m3-pop relative overflow-hidden p-7 sm:p-10 lg:col-span-7"
            style={{ animationDelay: '40ms' }}
          >
            {/* 柔和指针聚光（hover 时浮现） */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/stage:opacity-100"
              style={{
                background:
                  'radial-gradient(420px circle at var(--hx, 50%) var(--hy, 40%), color-mix(in oklab, var(--color-primary) 16%, transparent), transparent 65%)',
              }}
            />

            {/* MD3E 标志性动态花瓣几何水印（缓慢旋转呼吸） */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              className="scallop-float text-primary/14 pointer-events-none absolute -top-14 -right-14 h-56 w-56 sm:h-68 sm:w-68"
              fill="currentColor"
            >
              <path d="M120 22c14 0 21 15 34 20s29-4 39 6 1 26 6 39 20 20 20 33-15 21-20 34 4 29-6 39-26 1-39 6-20 20-34 20-21-15-34-20-29 4-39-6-1-26-6-39-20-20-20-34 15-21 20-33-4-29 6-39 26-1 39-6 20-20 34-20Z" />
            </svg>

            <div className="relative">
              {hero.label ? (
                <div
                  className="bg-tertiary-container text-on-tertiary-container m3-pop mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5"
                  style={{ animationDelay: '100ms' }}
                >
                  <Icon
                    name="sparkle"
                    className="sparkle-pop h-3.5 w-3.5 shrink-0"
                    style={{ animationDelay: '220ms' }}
                  />
                  <span className="spec font-semibold">{hero.label}</span>
                </div>
              ) : null}

              {/* 逐字弹簧升起 + 柔光流转大标题
                  ⚠️ leading-[1.14] 与 pb-1 保留下伸字母（y）空间，防止 overflow-hidden 裁切 */}
              <h1
                aria-label={hero.name}
                className="text-display leading-[1.14] font-extrabold tracking-[-0.035em]"
              >
                <span className="inline-flex overflow-hidden pb-1">
                  {chars.map((ch, idx) => (
                    <span
                      key={`${ch}-${idx}`}
                      aria-hidden="true"
                      className="char-spring title-expressive cursor-default"
                      style={{ animationDelay: `${150 + idx * 45}ms` }}
                    >
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  ))}
                </span>
              </h1>

              {hero.intro ? (
                <p
                  className="text-on-surface-variant rise mt-4 max-w-xl text-base leading-relaxed sm:text-[1.0625rem]"
                  style={{ animationDelay: '340ms' }}
                >
                  {hero.intro}
                </p>
              ) : null}

              {hero.buttons?.length ? (
                <div
                  className="rise mt-8 flex flex-wrap items-center gap-3"
                  style={{ animationDelay: '430ms' }}
                >
                  {hero.buttons.map((btn) => (
                    <a
                      key={btn.href}
                      href={btn.href}
                      {...(btn.href.startsWith('http')
                        ? { target: '_blank', rel: 'noreferrer' }
                        : {})}
                      className={
                        btn.style === 'primary'
                          ? 'group m3-pill bg-primary text-on-primary inline-flex items-center gap-2 px-6 py-3 text-small font-semibold shadow-sm hover:brightness-105'
                          : 'group m3-pill bg-secondary-container text-on-secondary-container hover:bg-primary-container hover:text-on-primary-container inline-flex items-center gap-2 px-6 py-3 text-small font-semibold'
                      }
                    >
                      <span>{btn.label}</span>
                      <Icon
                        name={btn.style === 'primary' ? 'arrowRight' : 'download'}
                        className="h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1"
                      />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* ── 右侧状态卡：最近在做 ── */}
          {hero.now?.length ? (
            <div
              className="m3-card m3-pop flex flex-col justify-between p-6 sm:p-7 lg:col-span-5"
              style={{ animationDelay: '150ms' }}
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="live-ping bg-primary absolute inline-flex h-full w-full rounded-full" />
                      <span className="bg-primary relative inline-flex h-2.5 w-2.5 rounded-full" />
                    </span>
                    <span className="text-on-surface text-small font-bold">最近在做</span>
                  </div>
                  <span className="bg-surface-container-high text-on-surface-variant spec rounded-full px-2.5 py-1">
                    ACTIVE
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {hero.now.map((item, idx) => (
                    <li
                      key={item.text}
                      className="rise"
                      style={{ animationDelay: `${260 + idx * 75}ms` }}
                    >
                      <a
                        href={item.href || '#work'}
                        className="group bg-surface-container-low hover:bg-surface-container-high flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition-all duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] hover:-translate-y-0.5 hover:rounded-3xl"
                      >
                        <span className="text-on-surface text-small truncate font-semibold">
                          {item.text}
                        </span>
                        <span className="flex shrink-0 items-center gap-2.5">
                          {item.note ? (
                            <span className="bg-primary-container/80 text-on-primary-container spec rounded-full px-2.5 py-0.5 font-semibold">
                              {item.note}
                            </span>
                          ) : null}
                          <span className="bg-surface-container-highest text-on-surface-variant group-hover:bg-primary group-hover:text-on-primary flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-0.5 group-hover:scale-110">
                            <Icon name="arrowRight" className="h-3.5 w-3.5" />
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {hero.statsChecked ? (
                <p className="spec text-outline mt-5 text-right">
                  数据核对于 {hero.statsChecked}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* ── 底部三格 MD3E Bento 统计卡 ── */}
        {hero.stats?.length ? (
          <dl className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-3 sm:gap-5">
            {hero.stats.map((s, i) => {
              const st = STAT_STYLES[i % STAT_STYLES.length]
              return (
                <div
                  key={s.label}
                  className={`group m3-pop relative overflow-hidden rounded-[28px] border p-6 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:scale-[1.015] ${st.card}`}
                  style={{ animationDelay: `${260 + i * 95}ms` }}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-5 -bottom-5 h-20 w-20 rounded-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-125 group-hover:rounded-2xl group-hover:rotate-45 ${st.badge}`}
                  />
                  <dt className={`spec font-semibold ${st.label}`}>{s.label}</dt>
                  <dd
                    className={`num mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl ${st.value}`}
                  >
                    {s.value}
                  </dd>
                  <dd className={`mt-1.5 text-small font-medium ${st.note}`}>{s.note}</dd>
                </div>
              )
            })}
          </dl>
        ) : null}
      </div>
    </section>
  )
}
