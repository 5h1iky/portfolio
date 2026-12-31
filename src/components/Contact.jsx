import { contacts, sections } from '../data/profile.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import { SectionShell, SectionHead, idOf } from './Section.jsx'

/* MD3E 联系方式 Bento 卡片 + 胶囊页脚。 */

function iconFor(platform) {
  if (platform.includes('GitHub')) return 'github'
  if (platform.includes('osu')) return 'gamepad'
  if (platform.includes('B站') || platform.includes('bilibili')) return 'music'
  return 'external'
}

const BADGE_TONES = [
  'bg-primary-container text-on-primary-container group-hover:bg-primary group-hover:text-on-primary',
  'bg-tertiary-container text-on-tertiary-container group-hover:bg-tertiary group-hover:text-on-tertiary',
  'bg-secondary-container text-on-secondary-container group-hover:bg-secondary group-hover:text-on-secondary',
]

export default function Contact() {
  const year = new Date().getFullYear()

  return (
    <>
      <SectionShell id={idOf(sections, 'contact', 'contact')}>
        <SectionHead num="04" title={contacts.title} />

        <Reveal>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
            {contacts.items?.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group m3-card hover:bg-surface-container-high flex h-full flex-col justify-between gap-5 p-6 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 group-hover:rounded-full ${
                        BADGE_TONES[i % BADGE_TONES.length]
                      }`}
                    >
                      <Icon name={iconFor(item.platform)} className="h-5 w-5" />
                    </span>

                    <span className="bg-surface-container-low text-on-surface-variant group-hover:bg-primary group-hover:text-on-primary flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200">
                      <Icon
                        name="arrowRight"
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>

                  <div>
                    <div className="text-on-surface text-base font-bold">{item.platform}</div>
                    <div className="num text-primary mt-0.5 truncate text-small font-semibold">
                      {item.handle}
                    </div>
                    {item.note ? (
                      <div className="text-on-surface-variant mt-2 text-small">{item.note}</div>
                    ) : null}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </SectionShell>

      {/* ── MD3E 胶囊页脚 ── */}
      <footer className="relative z-10 pb-10 pt-4">
        <div className="shell">
          <div className="m3-card flex flex-col items-center justify-between gap-3 px-6 py-4 sm:flex-row">
            <span className="spec text-on-surface-variant">
              {contacts.footerNote.replace('{year}', year)}
            </span>
            <a
              href="#top"
              className="m3-pill bg-surface-container-high text-on-surface hover:bg-primary-container hover:text-on-primary-container spec inline-flex items-center gap-1.5 px-4 py-2 font-semibold"
            >
              <span>回到顶部</span>
              <Icon name="arrowUp" className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
