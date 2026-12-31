import { downloads, sections } from '../data/profile.js'
import DownloadGroup from './DownloadGroup.jsx'
import { SectionShell, SectionHead, idOf } from './Section.jsx'

/* MD3E 文件下载区。内容全部来自 src/data/profile.js 的 downloads。 */

export default function Downloads() {
  const groups = downloads.groups || []
  const total = groups.reduce((n, g) => n + (g.items?.length || 0), 0)

  return (
    <SectionShell id={idOf(sections, 'downloads', 'downloads')}>
      <SectionHead
        num="02"
        title={downloads.title}
        aside={total ? `共 ${total} 个文件` : ''}
      />

      {downloads.note ? (
        <p className="text-on-surface-variant -mt-4 mb-7 max-w-2xl text-small">{downloads.note}</p>
      ) : null}

      <div className="space-y-6 sm:space-y-7">
        {groups.map((g) => (
          <DownloadGroup key={g.group} group={g} />
        ))}
      </div>

      {downloads.footer ? (
        <p className="spec text-outline mt-6 px-2 leading-relaxed">{downloads.footer}</p>
      ) : null}
    </SectionShell>
  )
}
