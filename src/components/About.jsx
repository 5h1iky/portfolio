import { about, sections } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import { SectionShell, SectionHead, idOf } from './Section.jsx'

/* MD3E Bento 关于区：左侧介绍与技能胶囊，右侧 osu! 数据卡片。 */

export default function About() {
  const s = about.osuStats

  return (
    <SectionShell id={idOf(sections, 'about', 'about')}>
      <SectionHead num="03" title={about.title} />

      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        {/* ── 左：个人简介与技能芯片 ── */}
        <Reveal className="m3-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-4">
            {about.paragraphs?.map((text) => (
              <p key={text} className="text-on-surface-variant text-base leading-relaxed">
                {text}
              </p>
            ))}
          </div>

          {about.skills?.length ? (
            <div className="mt-8">
              <h3 className="spec text-outline mb-3.5 font-semibold">在用的东西</h3>
              <ul className="flex flex-wrap gap-2">
                {about.skills.map((skill) => (
                  <li
                    key={skill}
                    className="bg-secondary-container/70 text-on-secondary-container num rounded-full px-3.5 py-1.5 text-xs font-semibold"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Reveal>

        {/* ── 右：osu! 真实成绩卡片 ── */}
        {s?.enabled && s.items?.length ? (
          <Reveal delay={100} className="m3-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="bg-tertiary-container text-on-tertiary-container spec rounded-full px-3.5 py-1 font-semibold">
                  osu! 数据
                </span>
                {s.href ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="m3-pill bg-surface-container-high text-primary hover:bg-primary-container hover:text-on-primary-container num px-3 py-1 text-xs font-semibold"
                  >
                    {s.handle} ↗
                  </a>
                ) : null}
              </div>

              <dl className="grid grid-cols-2 gap-2.5">
                {s.items.map((it) => (
                  <div
                    key={it.label}
                    className="bg-surface-container-low rounded-2xl px-4 py-3.5"
                  >
                    <dt className="spec text-outline">{it.label}</dt>
                    <dd className="num text-on-surface mt-1 text-lg font-bold tracking-tight">
                      {it.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="spec text-outline mt-5 leading-relaxed">
              取自 osu! 主页 · 核对于 {s.checked}
            </p>
          </Reveal>
        ) : null}
      </div>
    </SectionShell>
  )
}
