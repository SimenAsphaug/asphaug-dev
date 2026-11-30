import type { Metadata } from 'next'
import PageTitle from '../components/PageTitle'
import { getLatestPosts } from '../lib/getPosts'
import PostsList from './PostsList'

export const metadata: Metadata = {
  title: 'Blog',
  description: "Thoughts, experiments, and things I've learned.",
}

export default function BlogPage() {
  const posts = getLatestPosts(1000)

  return (
    <>
      <PageTitle>Blog</PageTitle>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Thoughts, experiments, and things I&apos;ve learned, written for the
        curious, the builders, and ehhh... future me.
      </p>
      <div className="mt-16 border-t border-ink pt-8">
        <h2 className="sr-only">Posts</h2>
        <PostsList posts={posts} />
      </div>
    </>
  )
}
