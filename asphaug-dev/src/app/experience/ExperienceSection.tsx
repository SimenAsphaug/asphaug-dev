import jobs from './jobs.json'

export default function ExperienceSection() {
  return (
    <ol>
      {jobs.map((job) => (
        <li
          key={`${job.title}-${job.duration}`}
          className="grid gap-x-8 gap-y-1 border-b border-rule py-5 first:pt-0 last:border-0 sm:grid-cols-9"
        >
          <p className="font-mono text-sm text-muted sm:col-span-2 sm:pt-0.5">
            {job.duration}
          </p>
          <div className="sm:col-span-4">
            <h3 className="font-semibold">{job.title}</h3>
            <p className="text-muted">
              {job.company}
              {job.location && <>, {job.location}</>}
            </p>
          </div>
          <p className="text-sm text-muted sm:col-span-3 sm:pt-0.5">
            {job.tags.join(', ')}
          </p>
        </li>
      ))}
    </ol>
  )
}
