import type { Metadata } from 'next'
import Image from 'next/image'
import PageTitle from '../components/PageTitle'
import projects from './projects.json'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Apps, games and platforms built by Simen Asphaug.',
}

export default function ProjectsPage() {
  return (
    <>
      <PageTitle>Projects</PageTitle>
      {projects.map((project) => (
        <article
          key={project.title}
          className="mt-16 grid gap-x-8 gap-y-6 border-t border-ink pt-6 lg:mt-24 lg:grid-cols-12"
        >
          <div className="flex items-center gap-4 lg:col-span-3 lg:flex-col lg:items-start">
            <Image
              src={project.logo}
              alt=""
              width={72}
              height={72}
              className="size-[72px] object-contain"
              unoptimized
            />
            <h2 className="font-mono text-2xl font-bold tracking-tight">
              {project.title}
            </h2>
          </div>
          <div className="lg:col-span-9">
            <p className="max-w-2xl text-lg leading-relaxed">{project.description}</p>
            {project.highlights && (
              <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {project.highlights.map((highlight) => (
                  <div key={highlight.title} className="border-t border-rule pt-3">
                    <dt className="font-semibold">{highlight.title}</dt>
                    <dd className="mt-1 leading-relaxed text-muted">{highlight.text}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="mt-8 font-mono text-sm leading-relaxed text-muted">
              {project.tech.join(', ')}
            </p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center bg-ink px-5 font-medium text-paper transition-colors hover:bg-accent"
            >
              Visit {project.title}
            </a>
          </div>
        </article>
      ))}
    </>
  )
}
