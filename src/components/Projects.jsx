import { projects, sections } from '../data/profile.js'
import ProjectCard from './ProjectCard.jsx'
import Reveal from './Reveal.jsx'
import { SectionShell, SectionHead, idOf } from './Section.jsx'

/* MD3E 作品列表区。内容全部来自 src/data/profile.js 的 projects 数组。 */

export default function Projects() {
  return (
    <SectionShell id={idOf(sections, 'projects', 'work')}>
      <SectionHead
        num="01"
        title="作品"
        aside={projects?.length ? `共 ${projects.length} 件` : ''}
      />

      {projects?.length ? (
        <div className="min-w-0 space-y-6 sm:space-y-7">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 70}>
              <ProjectCard project={p} num={String(i + 1).padStart(2, '0')} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="text-on-surface-variant m3-card px-6 py-8 text-small">
          还没有作品。去 src/data/profile.js 的 projects 里加一个吧。
        </p>
      )}
    </SectionShell>
  )
}
