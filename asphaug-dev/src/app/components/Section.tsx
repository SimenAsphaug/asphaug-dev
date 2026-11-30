import type { ReactNode } from 'react'

/** Ruled section: heading in a left rail, content in the main column. */
export default function Section({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="mt-20 grid gap-x-8 gap-y-6 border-t border-ink pt-5 lg:mt-28 lg:grid-cols-12">
      <h2 className="font-mono text-lg font-bold tracking-tight lg:col-span-3">
        {title}
      </h2>
      <div className="lg:col-span-9">{children}</div>
    </section>
  )
}
