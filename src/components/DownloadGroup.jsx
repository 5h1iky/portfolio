import { useMemo, useState } from 'react'
import { downloads } from '../data/profile.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

/* MD3E 下载分组卡片：胶囊搜索栏 + MD3 分段排序按钮 + 圆角文件条目。 */

function linkFor(item) {
  if (!item?.file) return ''
  if (/^https?:\/\//.test(item.file)) return item.file
  if (!downloads.releaseBase) return ''
  return `${downloads.releaseBase}/${encodeURIComponent(item.file)}`
}

export default function DownloadGroup({ group: g }) {
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('default')

  const items = g.items || []

  const shown = useMemo(() => {
    const key = q.trim().toLowerCase()
    let list = key
      ? items.filter(
          (it) =>
            it.name.toLowerCase().includes(key) ||
            (it.date || '').includes(key) ||
            (it.note || '').toLowerCase().includes(key),
        )
      : items.slice()

    if (sort === 'date') {
      list.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
    } else if (sort === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN'))
    }
    return list
  }, [items, q, sort])

  return (
    <Reveal className="stagger m3-card p-5 sm:p-7">
      {/* ── 分组标题行 ── */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <h3 className="text-h3 text-on-surface font-extrabold">{g.group}</h3>
        <span className="bg-primary-container/70 text-on-primary-container spec rounded-full px-3 py-0.5 font-semibold">
          {shown.length}
          {q ? ` / ${items.length}` : ''} 项
        </span>
        {g.desc ? (
          <p className="text-on-surface-variant mt-1 w-full text-small">{g.desc}</p>
        ) : null}
      </div>

      {/* ── MD3E 搜索胶囊 + 分段排序按钮组 ── */}
      {items.length > 5 ? (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <label className="bg-surface-container-high focus-within:ring-primary flex h-11 flex-1 items-center gap-2.5 rounded-full px-4 transition-shadow duration-200 focus-within:ring-2 sm:max-w-72">
            <Icon name="search" className="text-on-surface-variant h-4 w-4 shrink-0" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="搜索关卡名或日期…"
              className="text-small text-on-surface placeholder:text-outline w-full min-w-0 bg-transparent outline-none"
              aria-label={`在「${g.group}」里搜索`}
            />
          </label>

          <div className="bg-surface-container-high flex shrink-0 items-center gap-1 rounded-full p-1">
            {[
              { k: 'default', label: '默认' },
              { k: 'date', label: '最新' },
              { k: 'name', label: '名称' },
            ].map((o) => (
              <button
                key={o.k}
                type="button"
                onClick={() => setSort(o.k)}
                aria-pressed={sort === o.k}
                className={`m3-pill spec px-3.5 py-1.5 font-semibold ${
                  sort === o.k
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* ── 文件列表（保留 minmax(0,1fr) 防止移动端长文件名撑宽页面）── */}
      {shown.length ? (
        <ul
          style={{ '--sd': '70ms' }}
          className="stagger mt-5 grid grid-cols-[minmax(0,1fr)] gap-2.5 sm:grid-cols-2"
        >
          {shown.map((it, i) => {
            const href = linkFor(it)
            const inner = (
              <>
                <span className="bg-surface-container-high text-on-surface-variant group-hover:bg-primary group-hover:text-on-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200">
                  <Icon name="download" className="h-3.5 w-3.5" />
                </span>
                <span className="text-small text-on-surface min-w-0 flex-1 truncate font-medium">
                  {it.name}
                </span>
                {it.note ? (
                  <span className="bg-primary-container/70 text-on-primary-container spec shrink-0 rounded-full px-2.5 py-0.5 font-semibold">
                    {it.note}
                  </span>
                ) : null}
                <span className="num text-outline hidden shrink-0 text-xs sm:inline">
                  {it.date}
                </span>
                <span className="num text-on-surface-variant w-16 shrink-0 text-right text-xs font-medium">
                  {it.size}
                </span>
              </>
            )

            const base =
              'group bg-surface-container-low flex min-w-0 items-center gap-3 rounded-2xl px-3.5 py-3 transition-all duration-200'
            const rowStyle = { '--sd': `${i * 20}ms` }

            return (
              <li key={it.name} style={rowStyle}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    title={`下载 ${it.name}`}
                    className={`${base} hover:bg-surface-container-high hover:rounded-3xl`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={`${base} opacity-55`} title="这一项还没有填下载地址">
                    {inner}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="bg-surface-container-low text-on-surface-variant mt-5 rounded-2xl px-5 py-6 text-small">
          没有匹配「{q}」的文件。
          <button
            type="button"
            onClick={() => setQ('')}
            className="text-primary ml-1.5 font-semibold underline underline-offset-2"
          >
            清空搜索
          </button>
        </p>
      )}

      {/* 部分收录曲目（纯文本芯片，不套 a/div 以免干扰文件行统计） */}
      {g.topics?.length ? (
        <div className="mt-6 pt-2">
          <h4 className="spec text-outline mb-3 font-semibold">部分收录曲目</h4>
          <ul className="flex flex-wrap gap-2">
            {g.topics.map((t) => (
              <li
                key={t}
                className="bg-surface-container-low text-on-surface-variant num rounded-full px-3 py-1 text-xs"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Reveal>
  )
}
