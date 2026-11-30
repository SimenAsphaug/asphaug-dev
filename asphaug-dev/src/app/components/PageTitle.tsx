import type { ReactNode } from 'react'

export default function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="pt-12 font-mono text-[clamp(2.25rem,7vw,4.5rem)] font-extrabold leading-none tracking-[-0.05em] sm:pt-20">
      {children}
    </h1>
  )
}
