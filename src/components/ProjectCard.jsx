import Icon from './Icon.jsx'
import Screenshots from './Screenshots.jsx'

/* MD3E 表现力作品展示卡。
   所有字段仍由 src/data/profile.js 的 projects 数组提供，不需修改组件代码。 */

export default function ProjectCard({ project: p, num }) {
  const hasMeta = p.meta?.length || p.tags?.length
  const isActiveStatus = p.status === '持续维护'

  return (
    <article className="m3-card overflow-hidden p-5 sm:p-7 lg:p-8">
      {/* ── 标题行：方圆编号 + 大标题 + 副标题胶囊 + 状态胶囊 ── */}
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2 pb-5">
        {num ? (
          <span className="bg-surface-container-high text-primary spec inline-flex h-8 min-w-8 items-center justify-center rounded-xl px-2 font-bold">
            {num}
          </span>
        ) : null}

        <h3 className="text-h3 text-on-surface font-extrabold sm:text-[1.375rem]">{p.name}</h3>

        {p.subname ? (
          <span className="bg-surface-container-high text-on-surface-variant num rounded-full px-3 py-0.5 text-xs font-medium">
            {p.subname}
          </span>
        ) : null}

        {p.status ? (
          <span
            className={`ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 ${
              isActiveStatus
                ? 'bg-tertiary-container text-on-tertiary-container'
                : 'bg-secondary-container text-on-secondary-container'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isActiveStatus ? 'bg-tertiary' : 'bg-secondary'
              }`}
            />
            <span className="spec font-semibold">{p.status}</span>
          </span>
        ) : null}
      </header>

      {/* ── 主体：左 Bento 规格格 / 右叙述、亮点与操作胶囊 ── */}
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {hasMeta ? (
          <div className="flex flex-col gap-4 lg:col-span-4">
            {p.meta?.length ? (
              <dl className="grid grid-cols-2 gap-2">
                {p.meta.map((m) => (
                  <div
                    key={m.k}
                    className="bg-surface-container-low rounded-2xl px-3.5 py-2.5"
                  >
                    <dt className="spec text-outline">{m.k}</dt>
                    <dd className="num text-on-surface mt-0.5 truncate text-small font-semibold">
                      {m.v}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {p.tags?.length ? (
              <ul className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="bg-surface-container-high text-on-surface-variant num rounded-full px-2.5 py-1 text-xs font-medium"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}

        <div className={hasMeta ? 'lg:col-span-8' : 'lg:col-span-12'}>
          <p className="text-on-surface text-base leading-relaxed font-semibold">{p.summary}</p>

          {p.description ? (
            <p className="text-on-surface-variant mt-3 text-small leading-relaxed">
              {p.description}
            </p>
          ) : null}

          {p.highlights?.length ? (
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {p.highlights.map((h) => (
                <li
                  key={h}
                  className="bg-surface-container-low/80 text-on-surface-variant flex items-start gap-2.5 rounded-2xl px-3.5 py-2.5 text-small leading-relaxed"
                >
                  <span className="bg-primary/20 text-primary mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                    <span className="bg-primary h-1.5 w-1.5 rounded-full" />
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {p.links?.length ? (
            <div className="mt-6 flex flex-wrap items-start gap-x-2.5 gap-y-3">
              {p.links.map((l, idx) => {
                const icon =
                  l.icon ||
                  (/lanzou|pan\.|123pan|aliyundrive|quark|蓝奏|网盘/.test(l.href + l.label)
                    ? 'cloud'
                    : l.label.includes('下载') || l.label.includes('APK')
                      ? 'download'
                      : 'external')
                const isPrimary = idx === 0
                return (
                  <div key={l.href} className="flex flex-col items-start gap-1">
                    <a
                      href={l.href}
                      {...(l.href.startsWith('http')
                        ? { target: '_blank', rel: 'noreferrer' }
                        : {})}
                      className={`m3-pill inline-flex items-center gap-2 px-4 py-2 text-small font-semibold ${
                        isPrimary
                          ? 'bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary'
                          : 'bg-surface-container-high text-on-surface hover:bg-secondary-container hover:text-on-secondary-container'
                      }`}
                    >
                      <Icon name={icon} className="h-3.5 w-3.5 shrink-0" />
                      {l.label}
                    </a>
                    {l.note ? (
                      <span className="spec text-outline max-w-56 pl-1 leading-relaxed">
                        {l.note}
                      </span>
                    ) : null}
                  </div>
                )
              })}
            </div>
          ) : null}
        </div>
      </div>

      {/* ── 底部截图展示托盘 ── */}
      {p.shots?.items?.length ? (
        <div className="bg-surface-container-low mt-6 rounded-[24px] p-4 sm:mt-7 sm:p-5">
          <Screenshots shots={p.shots} />
        </div>
      ) : null}
    </article>
  )
}
