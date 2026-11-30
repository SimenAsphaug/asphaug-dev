import Image from 'next/image'
import projects from './projects.json'

export default function ProjectsPage() {
  return (
    <main className="bg-[#0e1117] text-[#d1d5db] px-6 py-30 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-10">Projects</h1>
        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#161b22] p-6 rounded-xl shadow-sm border border-[#1f2937] transform transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:bg-[#1a1f27]"
            >
              <div className="flex items-center gap-3 mb-3">
                <Image
                  src={project.logo}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-lg object-contain"
                  unoptimized
                />
                <h2 className="text-xl font-semibold text-white">
                  {project.title}
                </h2>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-3xl mb-4">
                {project.description}
              </p>
              {project.highlights && (
                <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 border-t border-[#1f2937] pt-5 mb-6">
                  {project.highlights.map((highlight) => (
                    <div key={highlight.title}>
                      <dt className="text-sm font-semibold text-slate-200 mb-1">
                        {highlight.title}
                      </dt>
                      <dd className="text-sm text-slate-400 leading-relaxed">
                        {highlight.text}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs bg-[#1e293b] text-sky-400 px-2 py-1 rounded-md font-medium transition-colors duration-300 hover:bg-sky-500 hover:text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-sky-400 hover:underline transition-colors duration-300 hover:text-sky-500"
              >
                View project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
