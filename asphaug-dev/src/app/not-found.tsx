import Link from 'next/link'
import PageTitle from './components/PageTitle'

export default function NotFound() {
  return (
    <>
      <PageTitle>Page not found</PageTitle>
      <p className="mt-6 text-lg text-muted">
        That address doesn&apos;t exist. Go to the{' '}
        <Link href="/" className="text-accent underline underline-offset-4">
          home page
        </Link>
        .
      </p>
    </>
  )
}
