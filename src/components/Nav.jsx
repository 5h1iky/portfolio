import { useEffect, useState } from 'react'
import { hero, sections, contacts } from '../data/profile.js'
import Icon from './Icon.jsx'

/* MD3E 悬浮胶囊导航栏。
   菜单项仍由 src/data/profile.js 的 sections 自动生成，不需手动改这里。
   支持：滚动高亮当前区块、一键切换深/浅色模式（默认跟随系统）、移动端抽屉菜单。 */

const GITHUB = contacts.items?.find((c) => c.platform === 'GitHub')

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true,
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = sections.map((s) => s.id)
    const onScroll = () => {
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 112) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      /* 忽略隐私模式写入失败 */
    }
  }

  return (
    <header className="nav-drop pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`pointer-events-auto mx-auto flex h-14 max-w-[71rem] items-center gap-2 rounded-full px-3 transition-all duration-300 sm:h-[3.75rem] sm:px-4 ${
          scrolled || open
            ? 'bg-surface-container-high/90 border-outline-variant/60 border shadow-[0_8px_28px_-8px_rgb(0_0_0_/_0.32)] backdrop-blur-xl'
            : 'bg-surface-container/75 border-outline-variant/35 border backdrop-blur-lg'
        }`}
      >
        {/* 左侧品牌胶囊 */}
        <a
          href="#top"
          className="group m3-pill hover:bg-surface-container-highest inline-flex shrink-0 items-center gap-2.5 px-3 py-1.5"
        >
          <span className="bg-primary text-on-primary flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-90 group-hover:scale-110">
            <Icon name="sparkle" className="h-3.5 w-3.5" />
          </span>
          <span className="text-on-surface text-small font-bold tracking-tight">{hero.name}</span>
        </a>

        {/* 电脑端：MD3E 胶囊导航组 */}
        <nav
          className="bg-surface-container-low/80 mx-auto hidden items-center gap-1 rounded-full p-1 sm:flex"
          aria-label="页面导航"
        >
          {sections.map((item) => {
            const isActive = active === item.id || (!active && item.id === sections[0]?.id)
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`m3-pill text-small px-3.5 py-1.5 font-medium ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                {item.nav || item.title}
              </a>
            )
          })}
        </nav>

        {/* 右侧操作：深浅切换 + GitHub 胶囊 */}
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:ml-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? '切换到浅色模式' : '切换到深色模式'}
            title={isDark ? '切换到浅色模式' : '切换到深色模式'}
            className="m3-pill bg-surface-container-low text-on-surface-variant hover:bg-secondary-container hover:text-on-secondary-container flex h-9 w-9 items-center justify-center"
          >
            <Icon name={isDark ? 'sun' : 'moon'} className="h-4 w-4" />
          </button>

          {GITHUB ? (
            <a
              href={GITHUB.href}
              target="_blank"
              rel="noreferrer"
              className="m3-pill bg-secondary-container text-on-secondary-container hover:bg-primary-container hover:text-on-primary-container hidden shrink-0 items-center gap-1.5 px-3.5 py-2 text-small font-medium sm:inline-flex"
            >
              <Icon name="github" className="h-3.5 w-3.5" />
              <span className="num">{GITHUB.handle}</span>
            </a>
          ) : null}

          {/* 手机端菜单按钮 */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? '关闭菜单' : '打开菜单'}
            aria-expanded={open}
            className="m3-pill bg-surface-container-low text-on-surface hover:bg-primary-container hover:text-on-primary-container flex h-9 w-9 items-center justify-center sm:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 手机端：MD3E 圆角抽屉卡片 + 遮罩 */}
      {open ? (
        <>
          <div className="bg-surface-container-high/98 border-outline-variant/60 menu-in pointer-events-auto relative z-10 mx-auto mt-2.5 max-w-[71rem] rounded-[28px] border p-3 shadow-2xl backdrop-blur-xl sm:hidden">
            <nav className="flex flex-col gap-1">
              {sections.map((item) => {
                const isActive = active === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`m3-pill flex items-center justify-between px-4 py-3 text-small font-medium ${
                      isActive
                        ? 'bg-primary-container text-on-primary-container font-semibold'
                        : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                    }`}
                  >
                    {item.nav || item.title}
                    <Icon name="arrowRight" className="h-4 w-4 opacity-75" />
                  </a>
                )
              })}

              {GITHUB ? (
                <a
                  href={GITHUB.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="m3-pill bg-secondary-container/70 text-on-secondary-container mt-1 flex items-center justify-between px-4 py-3 text-small font-medium"
                >
                  <span className="flex items-center gap-2">
                    <Icon name="github" className="h-4 w-4" />
                    <span className="num">{GITHUB.handle}</span>
                  </span>
                  <Icon name="external" className="h-3.5 w-3.5 opacity-75" />
                </a>
              ) : null}
            </nav>
          </div>

          <div
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fade-in pointer-events-auto fixed inset-0 z-0 bg-black/50 backdrop-blur-sm sm:hidden"
          />
        </>
      ) : null}
    </header>
  )
}
